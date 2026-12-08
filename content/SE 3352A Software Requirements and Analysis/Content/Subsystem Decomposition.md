**Subsystem decomposition** (defining subsystems) splits the system into [[Subsystem|subsystems]]. The initial decomposition should come from the **functional requirements**.

**Heuristics for grouping objects into subsystems:**
- Put objects identified in one use case into the same subsystem.
- Create a dedicated subsystem for objects that move data between subsystems.
- Minimize the number of associations crossing subsystem boundaries (low [[Coupling]]).
- All objects in the same subsystem should be functionally related (high [[Cohesion]]).

**The decomposition keeps changing** as new issues are addressed:
- several subsystems are merged into one,
- a complex subsystem is split into parts,
- subsystems are added for new functionality.

> [!tip] Some placements are obvious, others are decisions
> When a class could go in more than one subsystem, weigh coupling, cohesion and the other [[Design Goals]]. See the [[MyTrip]] walkthrough in lecture 09.
