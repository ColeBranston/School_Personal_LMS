The **system design activities** are the steps that turn the analysis model into a system design model (see [[System Design]]):

1. **Define [[Design Goals]]**
2. **Define subsystems** ([[Subsystem Decomposition]]), refined through:
   - [[Hardware-Software Mapping|Map subsystems to hardware/software platform]]
   - Manage [[Persistent Data|persistent data]]
   - Define [[Access Control Policies|access control policies]]
   - Select a [[Global Control Flow|global control flow]]
   - Describe [[Boundary Conditions|boundary conditions]]
3. **Implement subsystems**, iterating with subsystem definition

*System design activities; each refinement activity feeds back into the subsystem definition (slide 5)*

```mermaid
flowchart LR
    dg(["Define design goals"]) --> ds(["Define subsystems"])
    ds --> impl(["Implement subsystems"])
    impl --> ds
    subgraph refine["Refinement activities"]
        direction TB
        map(["Map subsystems to hardware/software platform"])
        pers(["Manage persistent data"])
        acc(["Define access control policies"])
        ctrl(["Select a global control flow"])
        bound(["Describe boundary conditions"])
    end
    ds --> refine
    refine --> ds
```

The result is written up in the [[System Design Document]].
