A **Planning Interval (PI)** is a fixed timebox, **8–12 weeks**, during which an [[Agile Release Train]] delivers continuous value toward its PI objectives. (Called a Program Increment before SAFe 6.0.)

*Inside a PI (slide 20)*

```mermaid
flowchart LR
    pip["PI Planning"] --> i1["Iteration 1"] --> i2["Iteration 2"] --> i3["Iteration 3"] --> i4["Iteration 4"] --> ip["IP iteration<br>Inspect & Adapt · innovation and hackathons · PI Planning preparation"]
    i1 -.-> d1(["System demo"])
    i2 -.-> d2(["System demo"])
    i3 -.-> d3(["System demo"])
    i4 -.-> d4(["System demo"])
```

It starts with [[PI Planning]], runs several **two-week iterations** with a **System Demo** after each, and ends with an **Innovation and Planning (IP) iteration** containing **Inspect & Adapt** and preparation for the next PI Planning.

**Develop on cadence; release on demand.**

**Team events and ART events (slide 23)**

| Team events | ART events |
|---|---|
| Iteration Planning | ART Sync: Coach Sync + PO Sync |
| Team Sync (daily) | System Demo (each iteration) |
| Backlog Refinement | Inspect & Adapt (end of PI) |
| Iteration Review | |
| Iteration Retrospective | |
