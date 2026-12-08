**Hardware/software mapping** (mapping subsystems to hardware/software platforms) is the [[System Design Activities|system design activity]] that decides where each subsystem runs. Many systems run on more than one machine and depend on an intranet or the Internet.

Decisions to make:
- the **number of machines** (virtual or physical),
- the **environment** on each machine (OS, DBMS, …),
- **which machine** each subsystem is deployed to,
- the **means of communication** between machines and between subsystems.

These decisions are shown in a [[UML Deployment Diagram]].

> [!note] Mapping can trigger refinement
> Allocating subsystems to nodes often exposes new needs. In [[MyTrip]], it showed the need for a communication subsystem between the two nodes.
