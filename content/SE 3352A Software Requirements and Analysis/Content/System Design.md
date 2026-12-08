**System design** is the transformation of the analysis model into a **system design model**. It sits between [[Requirements Analysis]] and object (detailed) design, and decides how the system is split into parts and how those parts talk to each other.

Three core activities:
1. **Identify [[Design Goals]]**: pick and prioritize the qualities the system should optimize.
2. **Design the initial [[Subsystem Decomposition]]**: break the system into smaller parts based on the use case and analysis models, using a standard [[Architectural Style]] as the starting point.
3. **Refine the decomposition** to address the design goals. The first cut rarely satisfies all of them, so developers keep refining until it does.

The full set of activities is in [[System Design Activities]].

*What system design takes from analysis and hands to object design (slide 7)*

```mermaid
flowchart TD
    A(["Analysis"])
    SD(["System design"])
    OD(["Object design"])
    nfr["nonfunctional requirements"]
    dyn["dynamic model"]
    aom["analysis object model"]
    dg["design goals"]
    sdec["subsystem decomposition"]
    odm["object design model"]
    A --> dyn
    A --> aom
    nfr --> SD
    dyn --> SD
    aom --> SD
    SD --> dg
    SD --> sdec
    dg --> OD
    sdec --> OD
    aom --> OD
    OD --> odm
    SD -.-> A
    OD -.-> A
```

> [!warning] Check against slide 7
> Several of the slide's arrows cross each other. I read the two curved arrows on the left as iteration back to Analysis (dashed here), and the long arrow into Object design as coming from the analysis object model. Check both against the slide.

> [!tip] Analogy: a house floor plan
> An architect places walls, doors and windows to meet functional constraints ("kitchen near the dining room") and non-functional ones ("minimize walking, maximize daylight"), without knowing how each room will be furnished. System design does the same: it divides the whole into simpler components and interfaces, taking both kinds of requirements into account.
