import Link from "next/link";
import { notFound } from "next/navigation";
import { getCourses, getCourse, getQuizzes } from "@/lib/vault";
import Quiz from "@/components/Quiz";

export const dynamicParams = false;
export function generateStaticParams() {
  return getCourses().map((c) => ({ course: c.slug }));
}

export async function generateMetadata({ params }) {
  const c = getCourse((await params).course);
  return { title: c ? `Final test · ${c.code}` : "Final test" };
}

export default async function FinalPage({ params }) {
  const course = getCourse((await params).course);
  if (!course) notFound();
  const questions = getQuizzes(course.slug).final;

  return (
    <div className="page article">
      <nav className="crumbs">
        <Link href="/">Courses</Link> / <Link href={`/courses/${course.slug}`}>{course.code}</Link> / Final test
      </nav>
      <h1>
        <span className="h-code">{course.code}</span> Final test
      </h1>
      <p className="lead">
        Covers every module. Questions and options are shuffled each attempt, and answers are only revealed when you submit — treat it like the
        real exam.
      </p>
      <Quiz course={course.slug} id="final" title="Final test" questions={questions} mode="exam" />
    </div>
  );
}
