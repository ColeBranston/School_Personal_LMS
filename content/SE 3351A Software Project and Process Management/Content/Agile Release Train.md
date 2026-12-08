An **Agile Release Train (ART)** is a **long-lived team of Agile teams**, typically **50–125 people** in **5–12 teams**, that plans, develops and delivers solutions together on a **synchronized, iterative cadence**. It's the core of [[SAFe]].

ARTs align multiple teams around a **common mission**, improve collaboration, speed up delivery, and resolve cross-team bottlenecks, making large-scale agile more predictable. They run on fixed-length [[Planning Interval|Planning Intervals]] (PIs) of planning, iteration execution, system demos and Inspect & Adapt (Lecture 13, slide 16; source: agilevelocity.com).

*Anatomy of an ART (SAFe deck, slide 15)*

```mermaid
flowchart TB
    subgraph roles["TRAIN-LEVEL ROLES"]
        rte["Release Train Engineer"]
        pm["Product Management"]
        sa["System Architect"]
        bo["Business Owners"]
    end
    subgraph teams["AGILE TEAMS · each with a Product Owner and a Scrum Master/Team Coach"]
        t1["Team 1<br>5–11 people"]
        t2["Team 2"]
        t3["Team 3"]
        t4["Team 4"]
        t5["Team 5"]
    end
    sys["System team<br>Integration, tools"]
    shared["Shared services<br>Security · UX research · data · compliance"]
    roles --> teams
    sys --- teams
    shared --- teams
```

**Who does what on the train (slide 16)**

| Role | Responsibility |
|---|---|
| **Release Train Engineer (RTE)** | Servant leader and **chief Scrum Master/Team Coach** of the train; runs ART events |
| **Product Management** | Owns the vision, roadmap and **ART backlog of features** |
| **System Architect** | Technical direction, architectural runway and enablers |
| **Business Owners** | Accountable for outcomes; **assign business value** to PI objectives |
| **Product Owner** (per team) | Owns the team backlog; accepts stories |
| **Scrum Master / Team Coach** (per team) | Coaches the team; facilitates team events |

**Key events (Lecture 13, slide 17):** [[PI Planning]] (every 8–12 weeks) · ART Sync / coordination · **System Demo** (every iteration) · **Inspect & Adapt** (end of PI) · **Innovation & Planning (IP) iteration**.
