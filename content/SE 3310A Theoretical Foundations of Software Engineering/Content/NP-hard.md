> [!note] Definition 1 — NP-hard
> A language B is **NP-hard** if A ≤ₚ B for every language A ∈ NP.

**NP-hard: at least as hard as everything in NP.** Unlike [[NP-complete]], there is **no requirement that B ∈ NP** ([[Polynomial-time Reduction]]).

**To show B is NP-hard:** reduce one known NP-hard problem to it. Every NP language reaches B through it, by chaining reductions.

> [!question] True or False (Lecture 20, slide 7)
> 1. Every NP-complete language is NP-hard.
> 2. Every NP-hard language is in NP.
> 3. If some NP-hard language is in P, then P = NP.
> 4. If A ≤ₚ B and A is NP-hard, then B is NP-hard.
>
> Answers: **1. True.** NP-complete = NP-hard *and* in NP. **2. False.** [[Acceptance Problem|A_TM]] is NP-hard but undecidable, so not in NP. **3. True.** Every NP language reduces to it in polynomial time, then gets solved in polynomial time. **4. True.** Every C ∈ NP has C ≤ₚ A ≤ₚ B; chain the two reductions.

**Beyond NP (slide 8).** Some NP-hard problems are **not in NP**:
- problems that ask for a **best** answer, such as the shortest route through many cities ([[Traveling Salesman Problem]], [[Optimization Problem]])
- some **undecidable** languages ([[SAT to ATM Reduction|A_TM]])

**NP-hard does not mean in NP.**
