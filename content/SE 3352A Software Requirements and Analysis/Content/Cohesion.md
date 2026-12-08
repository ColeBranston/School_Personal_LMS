**Cohesion** is the number of dependencies **within** a subsystem. It is the counterpart of [[Coupling]].

- **High cohesion**: the subsystem's objects are related to each other and do similar tasks.
- **Low cohesion**: the subsystem holds a number of unrelated objects.
- **Goal: maximize cohesion.** A good decomposition produces highly cohesive subsystems.

> [!tip] Analogy
> **High cohesion** is a coffee maker: every part serves one job. **Low cohesion** is a curio cabinet: a random collection of unrelated things kept in one place.

### Example: decision tracking system

*Low cohesion: Criterion, Option and DesignProblem have no relationship with SubTask, ActionItem and Task, yet they share one subsystem. Figure 6-7 (slide 39)*

```mermaid
classDiagram
    direction TB
    note "All classes sit inside one DecisionSubsystem"
    Criterion "*" -- "*" Option : assesses
    Criterion "*" -- DesignProblem
    Option "*" -- DesignProblem : solvableBy
    Option "*" -- Decision : based-on
    DesignProblem -- Decision : resolvedBy
    Decision -- Task : implementedBy
    SubTask <|-- ActionItem
    SubTask <|-- Task
    Task o-- "*" SubTask : subtasks
```

*Higher cohesion: the same classes split into RationaleSubsystem and PlanningSubsystem, joined by one interface. Figure 6-8 (slide 40)*

```mermaid
flowchart TB
    subgraph rat["RationaleSubsystem"]
        crit["Criterion"] ---|assesses| opt["Option"]
        crit --- dp["DesignProblem"]
        opt ---|solvableBy| dp
        opt ---|based-on| dec["Decision"]
        dp ---|resolvedBy| dec
    end
    subgraph plan["PlanningSubsystem"]
        st["SubTask"]
        ai["ActionItem"] -->|is a| st
        task["Task"] -->|is a| st
        task ---|subtasks| st
    end
    dec -->|"implementedBy (via interface)"| task
```

Both new subsystems are more cohesive and simpler than the original DecisionSubsystem. The trade-off is a new interface between Task and Decision.
