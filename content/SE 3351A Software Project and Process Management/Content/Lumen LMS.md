**Lumen** is a fictional **AI-powered learning management system** used in the course to apply [[Team Topologies]] (and later [[Disciplined Agile]]) to one realistic product.

**Meet Lumen (slide 11).** Differentiators: an **AI tutor** in every lesson · **adaptive paths** (personal next steps) · **offline mobile** (learn anywhere) · **AI authoring** (faster course creation) · **digital badges** (verifiable credentials). About **9 teams and 60–70 people**, roughly one Agile Release Train in [[SAFe]] terms. **2 customer segments:** universities and corporate academies.

*Lumen's team map, with the interactions from slide 24 (slides 12 and 24)*

```mermaid
flowchart TB
    subgraph SA["STREAM-ALIGNED"]
        lj["Learner journey<br>Enroll, learn, mobile"]
        ca["Course authoring<br>AI-assisted creation"]
        as["Assessment<br>Quizzes and badges"]
        ins["Insights<br>Learning dashboards"]
    end
    subgraph SE["SUBSYSTEM + ENABLING"]
        tut["AI tutor engine"]
        adp["Adaptive engine"]
        inc["Inclusive design<br>Enabling team"]
    end
    subgraph PL["PLATFORM"]
        plat["Learning platform<br>Identity · content · learning events · CI/CD"]
    end
    lj <-->|"Collaboration → XaaS"| tut
    ca -->|"XaaS"| tut
    ins <-->|"Collaboration (time-boxed)"| adp
    SA -->|"XaaS"| plat
    inc -.->|"Facilitating"| lj
    inc -.->|"Facilitating"| ca
```

Each team: **5–9 people**, cross-functional, able to release its own changes independently.

**Stream-aligned teams own journeys (slide 14).** Each is named after a **user journey, not a technology layer**, and measured by **outcomes** (what users get), not output like story points.

| Team | Users | Owns end to end | Outcome metric |
|---|---|---|---|
| Learner journey | Students | Catalogue, enrolment, lesson player, offline mobile, "Ask the tutor" panel | Weekly active learners, completion rate |
| Course authoring | Instructors, designers | Course builder, AI quiz and summary generation, content import | Time to publish a course |
| Assessment | Students, instructors | Quizzes, assignments, grading, rubrics, digital badges | Grading turnaround, badges claimed |
| Insights | Instructors, admins | Dashboards, early alerts for at-risk learners, reports | At-risk learners reached early |

**Complicated-subsystem teams hide deep specialism (slide 17)**

| AI tutor engine | Adaptive engine |
|---|---|
| Prompt and model management · retrieval over course material · guardrails (stay on course content) · evaluations for accuracy and integrity | Knowledge-tracing models of mastery · next-activity recommendations · model monitoring and retraining · bias and fairness checks |
| API `POST /tutor/answer` | API `GET /next-best-activity` |

Both need specialists (ML engineers, data scientists, AI safety evaluators) who would overload any stream team. Each exposes a small, versioned API. **They own the engine; stream teams own the user experience built on it.**

**The platform** is the [[Thinnest Viable Platform]]: identity, content, events (xAPI), integrations (LTI), delivery (CI/CD).

**The enabling team: coach, then step away (slide 23).** Inclusive design is 3–4 accessibility and learning-design specialists. They work with **one team at a time for about 6 weeks**: **assess** the team's flows against WCAG 2.2 and UDL → **coach** by pairing on real backlog items (not workshops alone) → **automate** accessibility checks in the team's pipeline → **step away** to the next team. Success means the team no longer needs them for routine accessibility work.

**Who interacts with whom, and how (slide 24)**

| Teams | Mode | Why, and for how long |
|---|---|---|
| Learner journey ↔ AI tutor engine | Collaboration → XaaS | Design the in-lesson tutor together for one PI, then consume the API |
| Course authoring → AI tutor engine | X-as-a-Service | Quiz generation reuses the same engine |
| Insights ↔ Adaptive engine | Collaboration (time-boxed) | Build the early-alert model together, then hand over a scoring API |
| All stream teams → Learning platform | X-as-a-Service | Identity, content, events and pipelines, all self-service |
| Inclusive design → Learner journey, Authoring | Facilitating | About 6 weeks each, then step away |

*Interactions evolve over time: Learner journey ↔ AI tutor engine (slide 26)*

```mermaid
timeline
    PI 1 : Discover tutor behaviour together : shared backlog items
    PI 2 : Draft and test the API : first learners in a pilot
    PI 3 : API stable and versioned : tutor team works on its own roadmap
    PI 4+ : Course authoring reuses the API for quiz generation
```

**One feature, traced across the teams (slide 28).** *Upload a lecture video → get a practice quiz.*

```mermaid
flowchart LR
    ca["Course authoring<br>owns the feature: upload to reviewed quiz"]
    plat["Learning platform<br>supplies the transcript (self-service)"]
    tut["AI tutor engine<br>generates questions via API, with safety checks"]
    as["Assessment<br>quiz format is a published team API"]
    inc["Inclusive design<br>coaches on accessible quiz markup"]
    plat --> ca
    tut --> ca
    as --> ca
    inc -.-> ca
```

**1 owning team, 0 hand-off queues.** Everything else it needs is a service or a published API, so nobody waits in another team's queue. **This is the inverse Conway maneuver paying off.**

**Signals that the design needs to change (slide 30)**

| Signal | Typical response |
|---|---|
| The AI team becomes a queue | Move user-facing work back into stream teams; keep the engine API-first |
| The platform team passes ~10 people | Split it, e.g. developer platform and learning-data platform |
| A stream team serves two very different users | Split by journey, e.g. a new integrations team for institutions |
| Enabling work never ends | Pair more, automate checks, and set an exit date |

**Team designs are not permanent.** Review the team map every planning interval or two.

**Lumen with Disciplined Agile.** Each team chooses its own life cycle; see [[DA Life Cycles]].
