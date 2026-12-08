**Disciplined Agile Delivery (DAD)** is the team-level core of [[Disciplined Agile]]: the roles, phases and **process goals** a delivery team works with.

**Roles on a DAD team (slide 14)**

| Primary role | Does |
|---|---|
| **Stakeholder** | Anyone affected by the solution |
| **Product Owner** | Represents stakeholders; prioritizes work |
| **Team Member** | Produces the solution |
| **Team Lead** | Servant leader for the team |
| **Architecture Owner** | Guides architecture decisions |

**Secondary roles** (mainly at scale or in complex contexts): Specialist · Domain Expert · Technical Expert · Independent Tester · Integrator.

**Phases and milestones (slides 15–19)**

```mermaid
flowchart LR
    inc["Inception<br>Agree the vision and plan<br>Days to a few weeks"] --> con["Construction<br>Build a consumable solution incrementally<br>Most of the effort"]
    con --> tra["Transition<br>Release into production<br>Hours to days, ideally"]
    inc -.- m1(["Stakeholder vision"])
    con -.- m2(["Proven architecture"])
    con -.- m3(["Continued viability"])
    con -.- m4(["Sufficient functionality"])
    tra -.- m5(["Production ready"])
    tra -.- m6(["Delighted stakeholders"])
```

- **Inception:** a short, sufficient start, typically a few days to a few weeks, to agree that the initiative makes sense. **Ends with the stakeholder vision milestone**
- **Risk-value life cycle:** tackle the riskiest work early; milestones check that risk is falling

**Goal-driven, not prescriptive (slide 22).** Where Scrum prescribes a Product Backlog, DAD says: *during Construction you have the goal of addressing changing stakeholder needs, and here are several ways to do it.* Process goals are grouped by phase, plus ongoing goals. A selection (the full set is in the DA Browser):

| Inception | Construction | Transition | Ongoing |
|---|---|---|---|
| Form initial team | Prove architecture early | Ensure production readiness | Grow team members |
| Develop common vision | Address changing stakeholder needs | Deploy the solution | Coordinate activities |
| Explore scope | Produce a potentially consumable solution | | Address risk |
| Identify architecture strategy | Improve quality | | Evolve WoW |
| Plan the release | Accelerate value delivery | | Leverage and enhance existing infrastructure |
| Secure funding | | | Govern delivery team |

Teams pick a life cycle to work in: [[DA Life Cycles]].
