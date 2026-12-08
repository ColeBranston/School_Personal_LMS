**Coupling** is the number of dependencies **between** two subsystems. It is one of the two driving factors of design at both the system (high) and object (low) level; the other is [[Cohesion]].

- **Loosely coupled** subsystems are relatively independent, so a change to one has little impact on the other.
- **Strongly (tightly) coupled** subsystems: a change to one is likely to affect the other.
- **Goal: minimize coupling.** Keep subsystems as loosely coupled as reasonable, so errors or future changes in one subsystem have little impact on the others.

> [!tip] Analogy
> **Loose coupling** is a relay race: runners only interact at the baton hand-off. **Tight coupling** is a three-legged race: everyone's legs are tied together, so one stumble brings everyone down.

*Reducing coupling by putting a Storage subsystem in front of the Database (slide 34)*

```mermaid
flowchart TD
    subgraph alt1["Alternative 1: direct access to the Database subsystem (high coupling)"]
        rm1["ResourceManagement"] -.-> db1["Database"]
        im1["IncidentManagement"] -.-> db1
        mm1["MapManagement"] -.-> db1
    end
    subgraph alt2["Alternative 2: indirect access through a Storage subsystem (lower coupling)"]
        rm2["ResourceManagement"] -.-> st["Storage"]
        im2["IncidentManagement"] -.-> st
        mm2["MapManagement"] -.-> st
        st -.-> db2["Database"]
    end
```

In Alternative 2, a change to the database only affects Storage, not all three subsystems.
