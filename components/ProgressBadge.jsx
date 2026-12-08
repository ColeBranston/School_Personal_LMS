"use client";
import { useEffect, useState } from "react";
import { readProgress, resetCourse } from "@/lib/progress";

function useProgress(course) {
  const [data, setData] = useState({});
  useEffect(() => {
    const sync = () => setData(readProgress()[course] ?? {});
    sync();
    window.addEventListener("lms-progress", sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener("lms-progress", sync);
      window.removeEventListener("storage", sync);
    };
  }, [course]);
  return data;
}

// Best score for one quiz, e.g. on a module row.
export function ScoreChip({ course, id, hasQuiz }) {
  const r = useProgress(course)[id];
  if (!hasQuiz) return <span className="chip muted">notes only</span>;
  if (!r) return <span className="chip">not taken</span>;
  const pct = Math.round((r.best / r.total) * 100);
  return <span className={`chip ${pct >= 70 ? "good" : "warn"}`}>best {pct}%</span>;
}

// Overall bar for a course: share of quizzes passed (≥70% best).
export function CourseProgress({ course, ids }) {
  const data = useProgress(course);
  if (!ids.length) return null;
  const passed = ids.filter((id) => data[id] && data[id].best / data[id].total >= 0.7).length;
  const pct = Math.round((passed / ids.length) * 100);
  return (
    <div className="course-progress">
      <div className="bar" aria-label={`${pct}% of quizzes passed`}>
        <span style={{ width: `${pct}%` }} />
      </div>
      <span className="bar-label">
        {passed}/{ids.length} quizzes passed
      </span>
      {Object.keys(data).length > 0 && (
        <button className="link-btn" onClick={() => resetCourse(course)}>
          reset
        </button>
      )}
    </div>
  );
}
