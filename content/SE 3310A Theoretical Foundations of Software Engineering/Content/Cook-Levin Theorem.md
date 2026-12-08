**Cook–Levin theorem:** **[[SAT]] is [[NP-complete]].** Stephen Cook (1971) and, independently, Leonid Levin (1973). It was the first language shown to be NP-complete.

**Idea of the proof.** Take any A ∈ NP with a polynomial-time [[Verifier]] V. For each w, build a CNF formula ϕ_w describing a run of V as a **table (time × tape)**. ϕ_w is satisfiable **exactly when some certificate makes V accept**. So every problem in NP reduces to SAT.

**Why ϕ_w is polynomial size:** V runs at most nᵏ steps, so it uses at most nᵏ cells. The table has about nᵏ × nᵏ = **n²ᵏ** entries, each needing a constant number of clauses.

**Why it matters.** To show a new X is NP-complete, you no longer need every NP problem:
1. show **X ∈ NP**
2. reduce **SAT, or any known NP-complete problem, to X** ([[Polynomial-time Reduction]])
