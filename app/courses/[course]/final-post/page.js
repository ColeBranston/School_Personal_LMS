import Link from "next/link";
import { notFound } from "next/navigation";
import { getCourses, getCourse, getPostMidtermFinal } from "@/lib/vault";
import Quiz from "@/components/Quiz";

export const dynamicParams = false;
export function generateStaticParams() {
  return getCourses()
    .filter((c) => getPostMidtermFinal(c.slug))
    .map((c) => ({ course: c.slug }));
}

export async function generateMetadata({ params }) {
  const c = getCourse((await params).course);
  return { title: c ? `After-midterm final · ${c.code}` : "After-midterm final" };
}

export default async function PostMidtermFinalPage({ params }) {
  const course = getCourse((await params).course);
  const post = course && getPostMidtermFinal(course.slug);
  if (!post) notFound();
  const first = post.modules[0].number;
  const last = post.modules[post.modules.length - 1].number;

  return (
    <div className="page article">
      <nav className="crumbs">
        <Link href="/">Courses</Link> / <Link href={`/courses/${course.slug}`}>{course.code}</Link> / After-midterm final
      </nav>
      <h1>
        <span className="h-code">{course.code}</span> Final exam: after-midterm content
      </h1>
      <p className="lead">
        Covers every module after the midterm (units {Number(first)}–{Number(last)}, {post.modules.length} modules). Each attempt draws up to{" "}
        {post.perModule} questions from each module, out of {post.questions.length} in total, so retakes give you different questions. Answers
        are only revealed when you submit.
      </p>
      <Quiz
        course={course.slug}
        id="final-post"
        title="After-midterm final"
        questions={post.questions}
        mode="exam"
        perModule={post.perModule}
      />
    </div>
  );
}
