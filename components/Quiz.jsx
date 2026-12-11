"use client";
import { useEffect, useMemo, useState } from "react";
import { saveResult } from "@/lib/progress";

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// Each question: { q, options: string[], answer: index, explain? }
// mode "practice": feedback right after each pick. mode "exam": feedback after submitting.
// perModule: draw this many questions from each module (q.mod) per attempt.
function draw(questions, randomize, perModule) {
  if (!perModule) return questions.map((q, i) => ({ ...q, key: i }));
  const byMod = {};
  questions.forEach((q, i) => (byMod[q.mod] ??= []).push({ ...q, key: i }));
  return Object.values(byMod).flatMap((qs) => (randomize ? shuffle(qs) : qs).slice(0, perModule));
}

function prepare(questions, randomize, perModule) {
  const qs = draw(questions, randomize, perModule).map((q) => ({
    ...q,
    order: randomize && !q.fixedOrder ? shuffle(q.options.map((_, k) => k)) : q.options.map((_, k) => k),
  }));
  return randomize ? shuffle(qs) : qs;
}

export default function Quiz({ course, id, title, questions, mode = "practice", passMark = 0.7, perModule = 0 }) {
  const [round, setRound] = useState(0);
  const [items, setItems] = useState(() => prepare(questions, false, perModule));
  const [picks, setPicks] = useState({});
  const [submitted, setSubmitted] = useState(false);

  // Shuffle only on the client so server and client HTML match.
  useEffect(() => {
    setItems(prepare(questions, true, perModule));
  }, [questions, round, perModule]);

  const answered = Object.keys(picks).length;
  const score = useMemo(
    () => items.reduce((n, q) => n + (picks[q.key] === q.answer ? 1 : 0), 0),
    [items, picks],
  );
  const done = mode === "practice" ? answered === items.length : submitted;

  useEffect(() => {
    if (done && items.length) saveResult(course, id, score, items.length);
    // Save once per completed attempt.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [done]);

  function pick(q, optionIndex) {
    if (mode === "practice" && picks[q.key] !== undefined) return;
    if (submitted) return;
    setPicks((p) => ({ ...p, [q.key]: optionIndex }));
  }

  function retake() {
    setPicks({});
    setSubmitted(false);
    setRound((r) => r + 1);
    document.getElementById(`quiz-${id}`)?.scrollIntoView({ behavior: "smooth" });
  }

  if (!questions.length) {
    return (
      <section className="quiz quiz-empty" id={`quiz-${id}`}>
        <h2>{title}</h2>
        <p>No quiz has been written for this module yet.</p>
      </section>
    );
  }

  const pct = Math.round((score / items.length) * 100);
  const reveal = (q) => (mode === "practice" ? picks[q.key] !== undefined : submitted);

  return (
    <section className="quiz" id={`quiz-${id}`}>
      <header className="quiz-head">
        <h2>{title}</h2>
        <span className="quiz-meta">
          {items.length} questions · {mode === "exam" ? "answers shown after you submit" : "instant feedback"}
        </span>
      </header>

      <ol className="questions">
        {items.map((q, n) => {
          const shown = reveal(q);
          const chosen = picks[q.key];
          return (
            <li key={`${round}-${q.key}`} className={`question ${shown ? (chosen === q.answer ? "is-right" : "is-wrong") : ""}`}>
              <p className="q-text">
                <span className="q-num">{n + 1}.</span> {q.q}
              </p>
              <div className="options" role="radiogroup" aria-label={`Question ${n + 1}`}>
                {q.order.map((k) => {
                  const state = shown
                    ? k === q.answer
                      ? "correct"
                      : k === chosen
                        ? "incorrect"
                        : "dim"
                    : k === chosen
                      ? "selected"
                      : "";
                  return (
                    <button
                      key={k}
                      type="button"
                      role="radio"
                      aria-checked={k === chosen}
                      className={`option ${state}`}
                      onClick={() => pick(q, k)}
                      disabled={shown}
                    >
                      {q.options[k]}
                    </button>
                  );
                })}
              </div>
              {shown && q.explain && (
                <p className="explain">
                  <strong>{chosen === q.answer ? "Correct." : "Not quite."}</strong> {q.explain}
                </p>
              )}
            </li>
          );
        })}
      </ol>

      {mode === "exam" && !submitted && (
        <div className="quiz-actions">
          <button className="btn primary" disabled={answered < items.length} onClick={() => setSubmitted(true)}>
            Submit test ({answered}/{items.length} answered)
          </button>
        </div>
      )}

      {done && (
        <div className={`result ${score / items.length >= passMark ? "pass" : "fail"}`}>
          <div className="result-score">
            {score}/{items.length} <span>({pct}%)</span>
          </div>
          <p>
            {score / items.length >= passMark
              ? "Nice — you've got this module."
              : `Below ${Math.round(passMark * 100)}%. Re-read the sections tied to the questions you missed, then retake.`}
          </p>
          <button className="btn" onClick={retake}>
            Retake (reshuffled)
          </button>
        </div>
      )}
    </section>
  );
}
