**Conway's Law** (Melvin Conway, 1968, paraphrased): **organizations design systems that mirror their own communication structure.** Team boundaries become architecture boundaries.

*Three layer teams produce a three-layer system (Lecture 13, slide 7)*

```mermaid
flowchart LR
    subgraph TEAMS
        ui["UI team"]
        api["API team"]
        data["Data team"]
    end
    subgraph SYSTEM
        uil["UI layer"]
        apil["API layer"]
        db[("Database")]
    end
    ui --> uil
    api --> apil
    data --> db
```

A front-end team, a back-end team and a database team produce a three-layer architecture, with **hand-offs at every layer**.

**Inverse Conway maneuver:** flip it. **Shape teams around the architecture and value flow you want.** This is the starting point of [[Team Topologies]].
