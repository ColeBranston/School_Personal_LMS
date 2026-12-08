**Nexus** (Ken Schwaber / Scrum.org, first released 2015) is **Scrum for roughly 3–9 teams on one product, built around integration**. It's the most minimal of the scaling frameworks: an exoskeleton around [[Scrum]].

*Teams around a Nexus Integration Team (slide 17)*

```mermaid
flowchart LR
    nit(("Nexus<br>Integration Team"))
    t1["T1"] --- nit
    t2["T2"] --- nit
    t3["T3"] --- nit
    t4["T4"] --- nit
    t5["T5"] --- nit
```

- **Scale:** roughly 3–9 Scrum teams, one product, one Product Backlog
- **New role: the Nexus Integration Team (NIT):** the Product Owner, a Scrum Master and members from the teams
- **Accountable for:** an **Integrated Increment every Sprint**
- **Bigger:** **Nexus+** links several Nexuses

**Nexus events, artifacts and commitments (slides 18–23)**

| Event | Purpose |
|---|---|
| **Cross-Team Refinement** | Surfaces and removes **dependencies** |
| **Nexus Sprint Planning** | Coordinates all teams and sets the **Nexus Sprint Goal**; each team then plans its own Sprint Backlog |
| **Nexus Daily Scrum** | Focuses on **integration issues** |
| **Nexus Sprint Review** | The whole Integrated Increment is reviewed. **Replaces team reviews** |
| **Nexus Sprint Retrospective** | Complements team retrospectives |

| Artifact | → Commitment |
|---|---|
| Product Backlog | Product Goal |
| Nexus Sprint Backlog | Nexus Sprint Goal |
| Integrated Increment | Definition of Done |

Nexus events are **appended to, placed around, or replace** regular Scrum events.

**The focus: find and remove dependencies early, and integrate at least every Sprint.**

**Typical risk:** it stops at the product level (leadership role isn't prescribed). Low org change. See [[Agile Scaling Frameworks]].
