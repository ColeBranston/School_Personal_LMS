import Link from "next/link";
import { getCourses, getQuizzes } from "@/lib/vault";
import { CourseProgress } from "@/components/ProgressBadge";

export default function Home() {
  const courses = getCourses();
  return (
    <div className="page">
      <h1>Your courses</h1>
      <p className="lead">Notes are split into modules, one per lecture. Each module ends with a quiz, and each course has a final test.</p>
      <div className="course-grid">
        {courses.map((c) => {
          const quizzes = getQuizzes(c.slug);
          const ids = [...Object.keys(quizzes.modules), ...(quizzes.final.length ? ["final"] : [])];
          const quizCount = Object.values(quizzes.modules).reduce((n, q) => n + q.length, 0) + quizzes.final.length;
          return (
            <Link key={c.slug} href={`/courses/${c.slug}`} className="course-card">
              <span className="course-code">{c.code}</span>
              <span className="course-title">{c.title}</span>
              <span className="course-stats">
                {c.modules.length} modules · {quizCount ? `${quizCount} quiz questions` : "notes only"}
              </span>
              <CourseProgress course={c.slug} ids={ids} />
            </Link>
          );
        })}
      </div>
    </div>
  );
}
