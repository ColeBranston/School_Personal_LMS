// Quiz results live in this browser's localStorage. Everything degrades to
// "no progress yet" if storage is blocked.
const KEY = "y3t1-lms:progress";

export function readProgress() {
  try {
    return JSON.parse(localStorage.getItem(KEY) ?? "{}");
  } catch {
    return {};
  }
}

export function saveResult(course, id, score, total) {
  try {
    const all = readProgress();
    const prev = all[course]?.[id];
    all[course] = {
      ...all[course],
      [id]: { score, total, best: Math.max(score, prev?.best ?? 0), attempts: (prev?.attempts ?? 0) + 1, at: Date.now() },
    };
    localStorage.setItem(KEY, JSON.stringify(all));
    window.dispatchEvent(new Event("lms-progress"));
  } catch {}
}

export function resetCourse(course) {
  try {
    const all = readProgress();
    delete all[course];
    localStorage.setItem(KEY, JSON.stringify(all));
    window.dispatchEvent(new Event("lms-progress"));
  } catch {}
}
