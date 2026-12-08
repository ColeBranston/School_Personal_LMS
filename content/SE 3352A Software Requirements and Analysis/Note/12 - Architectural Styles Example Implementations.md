---
source: 12_ArchitecturalStylesExampleImplementations.pptx
tags: [SE3352A, SystemDesign, ArchitecturalStyles]
---

# Architectural Styles: Example Implementations (one LMS, six styles)

> [!info]- Slide index — where each section comes from
> | Section of this note | Slides in the deck |
> |---|---|
> | *Getting started* | 1 Six styles, one LMS, in JavaScript · 2 Run every style from one project · 3 One LMS, six architectural styles |
> | **01 · Repository** | 4 Four LMS tools, one shared store 📊 · 5 Rules live in the store; tools only use it · 6 Activity: Reverse Engineering – Repository |
> | **02 · MVC** | 7 One course model, three views 📊 · 8 The model notifies; it never draws · 9 Activity – MVC |
> | **03 · Client/server** | 10 Thin clients, one LMS server 📊 · 11 Security is decided on the server · 12 Activity – Client-Server |
> | **04 · Peer-to-peer** | 13 Students share a lecture recording directly 📊 · 14 Every peer is a server and a client · 15 Activity – Peer-to-Peer |
> | **05 · Multi-tier** | 16 Course registration in three closed tiers 📊 · 17 Format at the top, rules in the middle · 18 Activity – Multi-tier |
> | **06 · Pipe and filter** | 19 A grade export through stream filters 📊 · 20 Filters know only their input format · 21 Activity – Pipe-Filter |
> | **Summary** | 22 What each demo shows about design goals |
> | **Reverse-engineering activity** | 6 · 9 · 12 · 15 · 18 · 21 *(same activity for each style)* |

Every style from [[11 - Architectural Styles]] is implemented for the **same small Learning Management System** (courses, students, submissions, grades). Since the domain stays fixed, the differences between folders are differences in architecture, not in the problem.

## Getting Started

```bash
unzip lms-architecture-patterns.zip && cd lms-patterns
npm run all        # every demo, in lecture order
npm run mvc        # or one style at a time:
                   #  repository | mvc | client-server
                   #  p2p | multi-tier | pipe-filter
npm test           # 6 tests, Node's built-in runner
```

- Requires **Node.js 18+**, with no packages to install (only built-ins: http, net, streams, crypto, fs, node:test).
- Each file has a header comment listing the design goals the style helps and costs.

| Folder | Style | LMS scenario |
|---|---|---|
| `01-repository` | [[Repository Architecture\|Repository]] | Grading tools share one store |
| `02-mvc` | [[Model-View-Controller\|MVC]] | Enrollment with capacity and waitlist |
| `03-client-server` | [[Client-Server Architecture\|Client/server]] | HTTP server, student and instructor clients |
| `04-peer-to-peer` | [[Peer-to-Peer Architecture\|Peer-to-peer]] | Students share a lecture recording |
| `05-multi-tier` | [[Multi-Tier Architecture\|Multi-tier]] | Course registration in three tiers |
| `06-pipe-and-filter` | [[Pipe and Filter Architecture\|Pipe and filter]] | Grade export through stream filters |

## 01 · Repository: four LMS tools, one shared store

*The tools (dashed subsystems) never call each other; they only share the repository (slide 4)*

```mermaid
flowchart LR
    gb["Gradebook"] -.-> repo[("LmsRepository<br>Students, courses, submissions and integrity rules")]
    pc["Plagiarism checker"] -.-> repo
    an["Analytics"] -.-> repo
    no["Notifications"] -.-> repo
```

- **Helps:** add a tool without touching the others; rules are checked once for all.
- **Costs:** every tool depends on the record shapes; one store has to scale.
- Files: `LmsRepository.js` · `subsystems.js` · `demo.js`

```js
// LmsRepository.js: integrity rules in ONE place
updateSubmission(id, changes) {
  if (changes.grade != null &&
      (changes.grade < 0 || changes.grade > 100)) {
    throw new Error('Grade must be between 0 and 100');
  }
  ...
}

// subsystems.js: a tool knows only the repository
export class Gradebook {
  constructor(repo) { this.repo = repo; }
  grade(id, grade) { this.repo.updateSubmission(id, { grade }); }
}
```

- **Point out:** no subsystem imports another. The demo's grade of 140 is rejected by the store. `findSubmissions` returns copies, so tools can't get around the rules by mutating records.
- **Try it:** add a `LateSubmissionTracker` without editing any class.

## 02 · MVC: one course model, three views

*EnrollmentController turns "enroll Amira" into a model call; CourseModel notifies its three subscribed views (slide 7)*

```mermaid
flowchart LR
    ctrl["EnrollmentController"] --> model["CourseModel<br>Capacity, waitlist, notify()"]
    model --> rv["RosterView"]
    model --> cv["CapacityView"]
    model --> av["ActivityFeedView"]
```

- **Helps:** rules are tested with no UI; new views need no model change.
- **Costs:** every view hears every change; more parts to wire.

```js
// CourseModel.js: rules and notify, no UI code
enroll(student) {
  if (this.enrolled.length < this.capacity) {
    this.enrolled.push(student);
    this.#notify({ type: 'enrolled', student });
  } else {
    this.waitlist.push(student);
    this.#notify({ type: 'waitlisted', student });
  }
}

// demo.js: views subscribe; the controller takes input
model.subscribe(new RosterView());
controller.handle('enroll Amira');
```

- **Point out:** the model never names a view class. Dropping a student promotes the waitlist.
- **Try it:** add a `SmartwatchView`. Which files did you change? *(Expected: one new view class plus one `subscribe` line in `demo.js`. The model is untouched, which shows extensibility.)*

## 03 · Client/server: thin clients, one LMS server

*Three thin clients send HTTP requests with a bearer token to one server (slide 10)*

```mermaid
flowchart LR
    a["Amira's laptop: submits"] -->|"HTTP + bearer token"| srv["server.js<br>Authentication, roles, courses, submissions and grades"]
    b["Ben's phone: views grades"] -->|"HTTP + bearer token"| srv
    p["Prof's browser: grades"] -->|"HTTP + bearer token"| srv
```

- **Helps:** security and consistency in one place; fix a bug once.
- **Costs:** server load grows with clients; if the server is down, everyone is down (the demo stops the server at the end and every client stops working).

```js
// server.js: every request is authenticated here
const user = USERS[(req.headers.authorization || '')
  .replace('Bearer ', '')];
if (!user) return reply(401, { error: 'Not signed in' });

['PUT', /^\/submissions\/(\d+)\/grade$/, (user, [id], body) => {
  if (user.role !== 'instructor')
    return [403, { error: 'Only instructors grade' }];
  ...
}],

// client.js: a thin client only makes requests
grade(id, grade) {
  return this.#request('PUT', `/submissions/${id}/grade`, { grade });
}
```

- **Point out:** Ben's client can call `grade()`, but the server refuses it. (Tokens are hard-coded for the demo; a real LMS would use single sign-on.)
- **Try it:** add an instructor-only course-average endpoint (`GET /courses/:code/average`). The check belongs on the server, not the client.

## 04 · Peer-to-peer: students share a lecture recording directly

*Step 1: Chen downloads from two peers (slide 13)*

```mermaid
flowchart LR
    amira["Amira<br>Has parts 1–3"] --> chen["Chen<br>Starts empty"]
    ben["Ben<br>Has parts 4–6"] --> chen
```

*Step 2: Amira leaves, and Dana still gets everything (slide 13)*

```mermaid
flowchart LR
    amira2["Amira<br>Offline"]
    chen2["Chen<br>Now a source"] --> dana["Dana<br>Gets all 6"]
    ben2["Ben<br>Has parts 4–6"] --> dana
```

- **Helps:** each new peer adds capacity; no single point of failure.
- **Costs:** data comes from other machines, so it must be verified.
- Each `StudyPeer` is a TCP server and a client at the same time.

```js
// Server role: answer requests for chunks this peer holds
if (msg.type === 'have') reply = { chunks: [...this.#chunks.keys()] };
else if (msg.type === 'get') reply = {
  index: msg.index, data: this.#chunks.get(msg.index) ?? null };

// Client role: fetch each missing chunk from a peer that has it
for (const { index } of this.manifest) {
  if (this.#chunks.has(index)) continue;
  const source = sources.find((s) => s.chunks.has(index));
  const { data } = await request(source.addr, { type: 'get', index });
  this.#verify(index, data);     // check the SHA-256 hash
  this.#chunks.set(index, data); // now this peer serves it too
}
```

- **Point out:** one line turns a downloader into a source: the `set()` call.
- **Try it:** give a peer a corrupted chunk. What stops it spreading? *(Expected: `#verify` compares each chunk with the hash in the published manifest and throws, so a corrupted chunk is never stored or served.)*

## 05 · Multi-tier: course registration in three closed tiers

*Each tier only gets the tier directly below it, so the page can't reach the store and skip the rules (slide 16)*

```mermaid
flowchart TD
    ui["Interface<br>RegistrationPage: input format, output text"] --> app["Application logic<br>RegistrationService: prerequisites, capacity, waitlist"]
    app --> st["Storage<br>InMemoryStore or JsonFileStore"]
```

- **Helps:** the demo swaps storage with no change above it.
- **Costs:** every request passes through every layer.
- Folders: `presentation/` · `application/` · `storage/` · `demo.js`

```js
// presentation: checks FORMAT, calls only the service
if (!STUDENT_ID.test(studentId)) return this.out('✗ invalid ID');
const result = this.service.register(studentId, courseCode);

// application: business RULES, calls only the store
const missing = course.prerequisites.filter((p) => !done.has(p));
if (missing.length) return { ok: false, reason: '...' };
if (enrolled.length < course.capacity) {
  this.store.saveEnrollments(courseCode, [...enrolled, studentId]);
}

// demo.js: each tier gets only the tier below it
const page = new RegistrationPage(new RegistrationService(store));
```

- **Point out:** the same scenario runs on two storage tiers with identical output.
- **Try it:** add a 5-course limit per student. Which tier do you edit? *(Expected: only the application tier, `RegistrationService`, plus maybe a storage method to count a student's courses.)*

## 06 · Pipe and filter: a grade export through stream filters

*Two pipelines that share filters; the second adds one new filter (slide 19)*

```mermaid
flowchart LR
    subgraph p1["Pipeline 1: grade distribution for the instructor"]
        direction LR
        a1["split"] --> b1["parse"] --> c1["drop invalid"] --> d1["letter"] --> e1["count"] --> f1["chart"]
    end
    subgraph p2["Pipeline 2: anonymized export"]
        direction LR
        a2["split"] --> b2["parse"] --> c2["drop invalid"] --> d2["letter"] --> e2["anonymize (new)"] --> f2["csv"]
    end
```

- **Helps:** filters are reused and recombined; a new filter needs no edits.
- **Costs:** bad rows must be handled inside a filter, or the pipeline stops. (The CSV has two bad rows, a blank score and "abc"; `drop invalid` removes them so later filters never see them.)
- Files: `filters.js` · `data/grades.csv` · `demo.js`

```js
// filters.js: each filter is an independent Transform stream
export function toLetterGrade() {
  return filter(function (rec, _enc, done) {
    this.push({ ...rec, letter: letter(rec.score) });
    done();
  });
}

// demo.js: stream.pipeline() makes the pipes
await pipeline(input(), splitLines(), parseCsv(), dropInvalidScores(),
  toLetterGrade(), countByLetter(), toBarChart(), toConsole());

await pipeline(input(), splitLines(), parseCsv(), dropInvalidScores(),
  toLetterGrade(), anonymize(), toCsv(), toConsole());
```

- **Point out:** pipeline 2 reuses four filters unchanged.
- **Try it:** add a filter that keeps only failing students. *(Expected: a five-line filter that pushes only records with letter F, inserted after `toLetterGrade`. No other filter changes.)*

## Summary: what each demo shows about design goals

| Style | Buys | Costs |
|---|---|---|
| Repository | New tools without touching others | All tools depend on record shapes |
| MVC | Many views of one model; testable rules | Every view hears every change |
| Client/server | Security and consistency in one place | Server down, every client down |
| Peer-to-peer | Capacity grows; survives a peer leaving | Data from peers must be verified |
| Multi-tier | Swap storage with no change above | Every request crosses every layer |
| Pipe and filter | Reuse and recombine filters | Bad rows can stop the pipeline |

There is no best architecture, only trade-offs between design goals. *(Prompt: add one more row to each column from your own reading of the code.)*

## Reverse-Engineering Activity (repeated for each style)

> [!question] Reverse engineering the design and enhancement
> For each style's code:
> 1. Draw a proper [[UML Component Diagram|component diagram]] based on the code.
> 2. Draw a class diagram based on the code.
> 3. Draw an activity diagram or sequence diagram describing the demo.
> 4. Make one enhancement to the design and explain why it'd be better.

## Notes to Self
- Get `lms-architecture-patterns.zip` and run `npm run all` to try the demos.
