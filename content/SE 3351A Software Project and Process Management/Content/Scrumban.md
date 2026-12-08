**Scrumban** is a *hybrid*: [[Scrum Framework|Scrum]]'s structure and rhythm combined with [[Kanban]]'s flow. Introduced by **Corey Ladas** (*Scrumban*, 2009) as a transition path from Scrum to Kanban — but many teams found the hybrid was what they needed and stayed. Popular with teams mixing planned product work and unplanned requests (maintenance, platform teams).

| Keeps from Scrum | Adds from Kanban |
|---|---|
| A prioritized backlog | A board with WIP limits |
| Regular planning and reviews | Pulling work, not assigning it |
| Retrospectives | Flow metrics like cycle time |
| A cross-functional team | Planning on demand |

**The mechanics that make it work**

| Mechanic | How |
|---|---|
| **Planning on demand** | Plan when the Ready queue drops below a set level (triggered by the board, not the calendar) |
| **WIP limits** | Cap each stage instead of committing a sprint's worth |
| **Pull, don't assign** | People take the top Ready item when they have capacity |
| **Optional iterations** | Keep a review and retro cadence (often 2 weeks) even with flow |
| **Freeze and triage** | Near a deadline, stop starting new work and cut low-value items |
| **Flexible roles** | Keep the roles that help, e.g. a [[Product Owner]] |

*Moving from Scrum to Scrumban, one step at a time (slide 17)*

```mermaid
flowchart LR
    s1["1 · Map your real workflow<br>split 'In progress' into actual stages"] --> s2["2 · Add WIP limits<br>start near team size, tighten over time"]
    s2 --> s3["3 · Switch to pull<br>finish and unblock before starting new"]
    s3 --> s4["4 · Plan on demand<br>refill Ready when it hits its threshold"]
    s4 --> s5["5 · Measure, then decide<br>track cycle time; keep or drop sprint boundary"]
```
