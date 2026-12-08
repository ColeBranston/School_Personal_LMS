// Validates quizzes/*.json against the synced notes: module keys must match
// a lecture note, and every answer index must point at an option.
import fs from "node:fs";
import path from "node:path";

const slugify = (s) => s.toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
const courses = Object.fromEntries(
  fs.readdirSync("content").map((dir) => {
    const code = dir.match(/^([A-Z]+\s*\d+[A-Z]?)/)?.[1] ?? dir;
    const noteDir = path.join("content", dir, "Note");
    const mods = fs.existsSync(noteDir) ? fs.readdirSync(noteDir).map((f) => slugify(f.replace(/\.md$/, ""))) : [];
    return [slugify(code), mods];
  }),
);

let errors = 0;
const fail = (msg) => (errors++, console.error("✗ " + msg));
for (const file of fs.readdirSync("quizzes").filter((f) => f.endsWith(".json"))) {
  const course = file.replace(/\.json$/, "");
  const data = JSON.parse(fs.readFileSync(path.join("quizzes", file), "utf8"));
  if (!courses[course]) fail(`${file}: no course with slug "${course}"`);
  const check = (where, qs) =>
    qs.forEach((q, i) => {
      if (!q.q || !Array.isArray(q.options) || q.options.length < 2) fail(`${where}[${i}] malformed`);
      else if (!Number.isInteger(q.answer) || q.answer < 0 || q.answer >= q.options.length) fail(`${where}[${i}] answer out of range`);
    });
  for (const [mod, qs] of Object.entries(data.modules ?? {})) {
    if (courses[course] && !courses[course].includes(mod)) fail(`${file}: module "${mod}" has no matching note`);
    check(`${course}/${mod}`, qs);
  }
  check(`${course}/final`, data.final ?? []);
  const n = Object.values(data.modules ?? {}).reduce((a, q) => a + q.length, 0);
  console.log(`${file}: ${Object.keys(data.modules ?? {}).length} module quizzes, ${n} questions, final ${data.final?.length ?? 0}`);
}
process.exit(errors ? 1 : 0);
