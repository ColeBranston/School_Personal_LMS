// Reads the Obsidian notes synced into ./content and turns them into
// plain markdown the app can render: embeds are inlined, wiki-links become
// app links, and callouts become HTML blocks.
import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

const CONTENT_DIR = path.join(process.cwd(), "content");
const MAX_EMBED_DEPTH = 4;

// Last unit number covered before each course's midterm, by course slug.
// Higher-numbered units are listed as after the midterm.
const MIDTERM_LAST_UNIT = {
  "ece-4436a": 2,
  "se-3309a": 6,
  "se-3310a": 8, // notes: scope ends at Lecture 8 (CFGs); PDAs are final-only
  "se-3316a": 4,
  "se-3351a": 11,
  "se-3352a": 6,
};

// Splits a course's modules into labelled before/after-midterm groups.
export function getModuleGroups(course) {
  const last = MIDTERM_LAST_UNIT[course.slug];
  if (last === undefined) return [{ id: "all", label: "Modules", modules: course.modules }];
  // A midterm review lecture is before-midterm material whatever its number.
  const before = (m) => Number(m.number) <= last || /midterm review/i.test(m.title);
  return [
    { id: "before", label: "Before midterm", modules: course.modules.filter(before) },
    { id: "after", label: "After midterm", modules: course.modules.filter((m) => !before(m)) },
  ].filter((g) => g.modules.length > 0);
}

export function slugify(s) {
  return s
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function walkMd(dir) {
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) return walkMd(p);
    return e.name.endsWith(".md") ? [p] : [];
  });
}

let cache;
function load() {
  if (cache) return cache;
  const courses = fs
    .readdirSync(CONTENT_DIR, { withFileTypes: true })
    .filter((e) => e.isDirectory())
    .map((e) => {
      const dir = path.join(CONTENT_DIR, e.name);
      const m = e.name.match(/^([A-Z]+\s*\d+[A-Z]?)\s+(.*)$/);
      const code = m ? m[1] : e.name;
      const noteDir = path.join(dir, "Note");
      const modules = fs.existsSync(noteDir)
        ? fs
            .readdirSync(noteDir)
            .filter((f) => f.endsWith(".md"))
            .sort()
            .map((f) => {
              const name = f.replace(/\.md$/, "");
              const nm = name.match(/^(\d+)\s*-\s*(.*)$/);
              return {
                slug: slugify(name),
                number: nm ? nm[1] : "",
                title: nm ? nm[2] : name,
                file: path.join(noteDir, f),
              };
            })
        : [];
      return { slug: slugify(code), code, title: m ? m[2] : e.name, dir, modules };
    })
    .sort((a, b) => a.code.localeCompare(b.code));

  // Every note in the term, by basename (case-insensitive), for resolving
  // [[links]] and ![[embeds]]. Concept pages win over lecture notes.
  const index = new Map();
  for (const course of courses) {
    for (const file of walkMd(course.dir)) {
      const key = path.basename(file, ".md").toLowerCase();
      const entry = { file, course: course.slug, name: path.basename(file, ".md") };
      const existing = index.get(key);
      if (!existing || (existing.file.includes(`${path.sep}Note${path.sep}`) && !file.includes(`${path.sep}Note${path.sep}`))) {
        index.set(key, entry);
      }
    }
    // Aliases from frontmatter also resolve.
    for (const file of walkMd(path.join(course.dir, "Content"))) {
      const { data } = matter(fs.readFileSync(file, "utf8"));
      for (const alias of [].concat(data.aliases ?? [])) {
        const key = String(alias).toLowerCase();
        if (!index.has(key)) index.set(key, { file, course: course.slug, name: path.basename(file, ".md") });
      }
    }
  }
  cache = { courses, index };
  return cache;
}

export function getCourses() {
  return load().courses;
}

export function getCourse(slug) {
  return load().courses.find((c) => c.slug === slug);
}

export function getModule(courseSlug, moduleSlug) {
  const course = getCourse(courseSlug);
  const mod = course?.modules.find((m) => m.slug === moduleSlug);
  return mod ? { course, mod } : null;
}

export function resolveNote(name) {
  return load().index.get(name.trim().toLowerCase()) ?? null;
}

function readBody(file) {
  return matter(fs.readFileSync(file, "utf8").replace(/\r\n?/g, "\n")).content;
}

function parseTarget(inner) {
  // "Name#Heading|alias" (pipes may be escaped inside tables)
  const [target, alias] = inner.split(/\\?\|/);
  const [name] = target.split("#");
  return { name: name.trim(), alias: alias?.trim() };
}

function demoteHeadings(md, by) {
  if (by <= 0) return md;
  let inFence = false;
  return md
    .split("\n")
    .map((line) => {
      if (/^\s*(```|~~~)/.test(line)) inFence = !inFence;
      if (inFence) return line;
      return line.replace(/^(#{1,6})(\s)/, (_, h, s) => "#".repeat(Math.min(6, h.length + by)) + s);
    })
    .join("\n");
}

function expandEmbeds(md, depth, seen) {
  return md.replace(/!\[\[([^\]]+)\]\]/g, (_, inner) => {
    const { name, alias } = parseTarget(inner);
    if (/\.(png|jpe?g|gif|svg|webp)$/i.test(name)) {
      return `![${alias ?? name}](/vault-images/${encodeURIComponent(name)})`;
    }
    const hit = resolveNote(name);
    if (!hit) return `*(missing note: ${name})*`;
    if (depth >= MAX_EMBED_DEPTH || seen.has(hit.file)) return `[[${name}]]`;
    const body = expandEmbeds(readBody(hit.file), depth + 1, new Set([...seen, hit.file]));
    return `\n<section class="concept" id="${slugify(hit.name)}">\n\n${demoteHeadings(body.trim(), 1)}\n\n</section>\n`;
  });
}

function linkify(md) {
  return md.replace(/\[\[([^\]]+)\]\]/g, (_, inner) => {
    const { name, alias } = parseTarget(inner);
    const hit = resolveNote(name);
    const label = alias ?? name;
    if (!hit) return label;
    return `[${label}](/courses/${hit.course}/concepts/${encodeURIComponent(slugify(hit.name))})`;
  });
}

const CALLOUT_ICONS = {
  note: "✎", info: "ℹ", tip: "💡", warning: "⚠", question: "?", example: "▸",
  quote: "❝", important: "!", success: "✓",
};

// > [!type]- Title   (- = folded, + = open-foldable)
function convertCallouts(md) {
  const lines = md.split("\n");
  const out = [];
  let inFence = false;
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    if (/^\s*(```|~~~)/.test(line)) inFence = !inFence;
    const m = !inFence && line.match(/^>\s*\[!(\w+)\]([+-]?)\s*(.*)$/);
    if (!m) {
      out.push(line);
      continue;
    }
    const type = m[1].toLowerCase();
    const fold = m[2];
    const title = m[3] || type[0].toUpperCase() + type.slice(1);
    const body = [];
    while (i + 1 < lines.length && /^>/.test(lines[i + 1])) {
      body.push(lines[++i].replace(/^>\s?/, ""));
    }
    const icon = CALLOUT_ICONS[type] ?? "•";
    const inner = convertCallouts(body.join("\n"));
    const titleHtml = `<span class="callout-icon">${icon}</span> ${escapeHtml(title)}`;
    if (fold) {
      out.push(
        `<details class="callout callout-${type}"${fold === "+" ? " open" : ""}>`,
        `<summary class="callout-title">${titleHtml}</summary>`,
        "",
        inner,
        "",
        "</details>",
      );
    } else {
      out.push(`<div class="callout callout-${type}">`, `<div class="callout-title">${titleHtml}</div>`, "", inner, "", "</div>");
    }
  }
  return out.join("\n");
}

function escapeHtml(s) {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

// "$100,000" is money, not the start of inline math.
function escapeCurrency(md) {
  let inFence = false;
  return md
    .split("\n")
    .map((line) => {
      if (/^\s*(```|~~~)/.test(line)) inFence = !inFence;
      return inFence ? line : line.replace(/(^|[^\\$])\$(?=\d)/g, "$1\\$");
    })
    .join("\n");
}

export function renderNote(file) {
  const body = readBody(file);
  const expanded = expandEmbeds(body, 0, new Set([file]));
  return convertCallouts(linkify(escapeCurrency(expanded)));
}

export function getConcepts(courseSlug) {
  const course = getCourse(courseSlug);
  if (!course) return [];
  return walkMd(path.join(course.dir, "Content"))
    .map((file) => ({ name: path.basename(file, ".md"), slug: slugify(path.basename(file, ".md")), file }))
    .sort((a, b) => a.name.localeCompare(b.name));
}

export function getConcept(courseSlug, conceptSlug) {
  return getConcepts(courseSlug).find((c) => c.slug === conceptSlug) ?? null;
}

// Post-midterm final: questions from every after-midterm module quiz, tagged
// with their module, and how many to draw from each module per attempt.
export function getPostMidtermFinal(courseSlug) {
  const course = getCourse(courseSlug);
  if (!course) return null;
  const after = getModuleGroups(course).find((g) => g.id === "after");
  if (!after) return null;
  const quizzes = getQuizzes(courseSlug).modules;
  const mods = after.modules.filter((m) => quizzes[m.slug]?.length);
  const questions = mods.flatMap((m) => quizzes[m.slug].map((q) => ({ ...q, mod: m.slug })));
  if (!questions.length) return null;
  const perModule = Math.max(3, Math.ceil(40 / mods.length));
  const size = mods.reduce((n, m) => n + Math.min(perModule, quizzes[m.slug].length), 0);
  return { modules: mods, questions, perModule, size };
}

export function getQuizzes(courseSlug) {
  const file = path.join(process.cwd(), "quizzes", `${courseSlug}.json`);
  if (!fs.existsSync(file)) return { modules: {}, final: [] };
  return JSON.parse(fs.readFileSync(file, "utf8"));
}
