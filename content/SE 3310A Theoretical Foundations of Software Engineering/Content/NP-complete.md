A language B is **NP-complete** if **B ∈ NP** and **A ≤ₚ B for every A ∈ NP**. In other words: **NP-complete = [[NP-hard]] and in NP.** These are the hardest problems inside NP.

*NP, P, NP-complete and NP-hard, if P ≠ NP (Lecture 20, slide 6)*

```mermaid
flowchart LR
    subgraph NPbox["NP"]
        P["P"]
        NPC["NP-complete"]
    end
    subgraph NPH["NP-hard"]
        NPHout["NP-hard languages<br>outside NP"]
    end
    NPC -.-|"NP-complete is also NP-hard"| NPHout
```

> [!note] The picture
> NP-complete is the **overlap** of NP and NP-hard. The slide draws P inside NP, separate from NP-complete, which holds only **if P ≠ NP**.

**Lecture 19 recap (Lecture 20, slide 3)**
- **SAT is NP-complete** (Cook–Levin theorem), and so is [[3SAT]], by SAT ≤ₚ 3SAT
- **To show X is NP-complete:** (1) X ∈ NP, and (2) a known NP-complete problem ≤ₚ X ([[Polynomial-time Reduction]])

**Two NP-complete problems always reduce to each other.** If A and B are both NP-complete, then A ∈ NP and B is NP-hard, so A ≤ₚ B; and the same the other way round.

**Known NP-complete so far:** SAT · [[3SAT]] · [[CLIQUE]] (Lecture 20) · TOUR ([[Traveling Salesman Problem]]) and KNAPSACK ([[Knapsack Problem]]), both stated without proof in Lecture 21.
