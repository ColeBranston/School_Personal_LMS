> [!note] Definition 2 — 3COLOR (Lecture 18)
> The graphs whose vertices can each get one of 3 colors, so that every edge joins two different colors.

**Exam scheduling** is the motivating example: courses are vertices, an edge means a shared student, and colors are time slots. A valid 3-coloring is a clash-free timetable with 3 slots.

*The example graph (Lecture 18, slide 12): a hexagon A–B–C–D–E–F with the inner triangle A–C–E*

```mermaid
flowchart TB
    A((A)) --- F((F))
    A --- B((B))
    A --- C((C))
    A --- E((E))
    F --- E
    B --- C
    C --- E
    E --- D((D))
    D --- C
```

Edges: A–F · A–B · A–C · A–E · F–E · B–C · C–E · E–D · D–C (9 edges).

**3COLOR ∈ NP.** A certificate is a coloring; **checking a coloring looks at each edge once.** Finding one may mean trying up to 3ᵏ colorings for k vertices, which puts 3COLOR in [[Class EXP|EXP]] (3ᵏ ≤ 2^(2k), times a polynomial check). Whether it's in [[Class P|P]] is not known ([[P versus NP]]).

> [!question] Check a coloring (slide 13)
> Colors: A = 1, B = 3, C = 2, D = 2, E = 3, F = 2. Is it a valid 3-coloring? Check every edge.
>
> | Edge | A–F | A–B | A–C | A–E | F–E | B–C | C–E | E–D | **D–C** |
> |---|---|---|---|---|---|---|---|---|---|
> | Colors | 1–2 | 1–3 | 1–2 | 1–3 | 2–3 | 3–2 | 2–3 | 3–2 | **2–2** ✗ |
>
> **Not valid:** C and D are joined and both colored 2.

> [!question] Repair it (slide 14)
> Change one vertex's color to make the coloring valid. Is the graph in 3COLOR?
>
> Answer: **recolor D to 1.** D's neighbours are C (2) and E (3), so 1 is free. Every edge now joins different colors, so **the graph is in 3COLOR**, with the repaired coloring as its certificate.

> [!question] Four vertices (slide 15)
> Vertices 1–4 drawn as a square with both diagonals. Is it in 3COLOR? What would a certificate be?
>
> ```mermaid
> flowchart LR
>     v1((1)) --- v2((2))
>     v2 --- v3((3))
>     v3 --- v4((4))
>     v4 --- v1
>     v1 --- v3
>     v2 --- v4
> ```
>
> Answer: **No.** Every pair of vertices is joined (K₄), so all four need different colors, which takes 4. A certificate would be a valid coloring, and **none exists**. That's exactly what "w ∉ L" looks like for a [[Verifier]]: no certificate is accepted.

> [!question] Exam timetable (slide 16)
> Five courses; an edge means a shared student. Schedule the exams in 3 time slots. Could 2 slots work?
>
> ```mermaid
> flowchart LR
>     A((A)) --- B((B))
>     A --- C((C))
>     B --- C
>     B --- D((D))
>     C --- E((E))
>     D --- E
> ```
>
> Answer: **3 slots work:** A = 1, B = 2, C = 3, D = 1, E = 2 (each edge checks out). **2 slots can't work:** A, B and C form a triangle, so they need three different slots.
