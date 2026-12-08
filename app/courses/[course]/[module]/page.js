import { Fragment } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getCourses, getModule, getQuizzes, getModuleGroups, renderNote } from "@/lib/vault";
import Markdown from "@/components/Markdown";
import Quiz from "@/components/Quiz";

export const dynamicParams = false;
export function generateStaticParams() {
  return getCourses().flatMap((c) => c.modules.map((m) => ({ course: c.slug, module: m.slug })));
}

export async function generateMetadata({ params }) {
  const p = await params;
  const hit = getModule(p.course, p.module);
  return { title: hit ? `${hit.mod.title} · ${hit.course.code}` : "Module" };
}

export default async function ModulePage({ params }) {
  const p = await params;
  const hit = getModule(p.course, p.module);
  if (!hit) notFound();
  const { course, mod } = hit;
  const idx = course.modules.findIndex((m) => m.slug === mod.slug);
  const prev = course.modules[idx - 1];
  const next = course.modules[idx + 1];
  const groups = getModuleGroups(course);
  const group = groups.find((g) => g.modules.includes(mod));
  const questions = getQuizzes(course.slug).modules[mod.slug] ?? [];

  return (
    <div className="with-sidebar">
      <aside className="sidebar">
        <Link href={`/courses/${course.slug}`} className="sidebar-course">
          {course.code}
        </Link>
        <ol>
          {groups.map((g) => (
            <Fragment key={g.id}>
              <li className={`sidebar-term term-${g.id}`}>{g.label}</li>
              {g.modules.map((m) => (
                <li key={m.slug}>
                  <Link href={`/courses/${course.slug}/${m.slug}`} className={m.slug === mod.slug ? "active" : ""}>
                    <span className="module-num">{m.number}</span> {m.title}
                  </Link>
                </li>
              ))}
            </Fragment>
          ))}
          <li>
            <Link href={`/courses/${course.slug}/final`}>
              <span className="module-num">★</span> Final test
            </Link>
          </li>
        </ol>
      </aside>

      <article className="page article">
        <nav className="crumbs">
          <Link href="/">Courses</Link> / <Link href={`/courses/${course.slug}`}>{course.code}</Link> / Module {mod.number}
          {group && group.id !== "all" && <span className={`chip term-chip-${group.id}`}>{group.label}</span>}
        </nav>
        {questions.length > 0 && (
          <a href={`#quiz-${mod.slug}`} className="jump-quiz">
            Jump to quiz ↓
          </a>
        )}
        <Markdown source={renderNote(mod.file)} />

        <Quiz course={course.slug} id={mod.slug} title={`Module ${mod.number} quiz`} questions={questions} mode="practice" />

        <nav className="pager">
          {prev ? <Link href={`/courses/${course.slug}/${prev.slug}`}>← {prev.title}</Link> : <span />}
          {next ? (
            <Link href={`/courses/${course.slug}/${next.slug}`}>{next.title} →</Link>
          ) : (
            <Link href={`/courses/${course.slug}/final`}>Final test →</Link>
          )}
        </nav>
      </article>
    </div>
  );
}
