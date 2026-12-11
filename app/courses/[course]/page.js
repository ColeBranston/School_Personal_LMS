import Link from "next/link";
import { notFound } from "next/navigation";
import { getCourses, getCourse, getQuizzes, getConcepts, getModuleGroups, getPostMidtermFinal } from "@/lib/vault";
import { ScoreChip, CourseProgress } from "@/components/ProgressBadge";

export const dynamicParams = false;
export function generateStaticParams() {
  return getCourses().map((c) => ({ course: c.slug }));
}

export async function generateMetadata({ params }) {
  const c = getCourse((await params).course);
  return { title: c ? `${c.code} · ${c.title}` : "Course" };
}

export default async function CoursePage({ params }) {
  const course = getCourse((await params).course);
  if (!course) notFound();
  const quizzes = getQuizzes(course.slug);
  const post = getPostMidtermFinal(course.slug);
  const ids = [...Object.keys(quizzes.modules), ...(quizzes.final.length ? ["final"] : []), ...(post ? ["final-post"] : [])];
  const concepts = getConcepts(course.slug);

  return (
    <div className="page">
      <nav className="crumbs">
        <Link href="/">Courses</Link> / {course.code}
      </nav>
      <h1>
        <span className="h-code">{course.code}</span> {course.title}
      </h1>
      <CourseProgress course={course.slug} ids={ids} />

      {getModuleGroups(course).map((g) => (
        <section key={g.id}>
          <h2 className={`section-h term-${g.id}`}>
            {g.label} ({g.modules.length})
          </h2>
          <ol className="module-list">
            {g.modules.map((m) => (
              <li key={m.slug}>
                <Link href={`/courses/${course.slug}/${m.slug}`} className={`module-row term-row-${g.id}`}>
                  <span className="module-num">{m.number || "•"}</span>
                  <span className="module-title">{m.title}</span>
                  <ScoreChip course={course.slug} id={m.slug} hasQuiz={!!quizzes.modules[m.slug]?.length} />
                </Link>
              </li>
            ))}
          </ol>
        </section>
      ))}

      <h2 className="section-h">Final</h2>
      <ol className="module-list">
        <li>
          <Link href={`/courses/${course.slug}/final`} className="module-row final-row">
            <span className="module-num">★</span>
            <span className="module-title">Final test{quizzes.final.length ? ` · ${quizzes.final.length} questions` : ""}</span>
            <ScoreChip course={course.slug} id="final" hasQuiz={quizzes.final.length > 0} />
          </Link>
        </li>
        {post && (
          <li>
            <Link href={`/courses/${course.slug}/final-post`} className="module-row final-row">
              <span className="module-num">★</span>
              <span className="module-title">Final exam: after-midterm content · {post.size} questions</span>
              <ScoreChip course={course.slug} id="final-post" hasQuiz />
            </Link>
          </li>
        )}
      </ol>

      {concepts.length > 0 && (
        <>
          <h2 className="section-h">Concept index ({concepts.length})</h2>
          <div className="concept-cloud">
            {concepts.map((c) => (
              <Link key={c.slug} href={`/courses/${course.slug}/concepts/${c.slug}`}>
                {c.name}
              </Link>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
