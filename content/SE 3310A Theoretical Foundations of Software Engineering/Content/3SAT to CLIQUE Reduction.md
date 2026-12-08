The **3SAT ≤ₚ CLIQUE reduction** builds, from a 3CNF formula ϕ, a graph G and number k in polynomial time, so that **ϕ is satisfiable exactly when G has a k-clique**. With CLIQUE ∈ NP, this shows [[CLIQUE]] is [[NP-complete]].

**The plan (slide 19)**
1. CLIQUE ∈ NP: the verifier (k vertices, all pairs joined)
2. [[3SAT]] ≤ₚ CLIQUE: from ϕ, build ⟨G, k⟩ in polynomial time

**The construction (slide 20).** From a 3CNF formula ϕ with m clauses:
1. **Three vertices per clause**, one for each literal
2. **Join two vertices** when they are in **different clauses** and are **not a variable and its negation**
3. **k = m**

ϕ = (x₁ ∨ x₂ ∨ ¬x₃) ∧ (¬x₁ ∨ x₂ ∨ x₃) ∧ (x₁ ∨ ¬x₂ ∨ x₃)

> [!question] Build the graph (slide 21): which pairs in different clauses are **not** joined?
> The contradictory pairs:
> - x₁ (clause 1) and ¬x₁ (clause 2)
> - ¬x₁ (clause 2) and x₁ (clause 3)
> - x₂ (clause 1) and ¬x₂ (clause 3)
> - x₂ (clause 2) and ¬x₂ (clause 3)
> - ¬x₃ (clause 1) and x₃ (clause 2)
> - ¬x₃ (clause 1) and x₃ (clause 3)
>
> That's 6 of the 27 cross-clause pairs, so G has 21 edges.

*G for this ϕ, with the 3-clique of slide 23 drawn thick (slides 21–23)*

```mermaid
flowchart LR
    subgraph c1["clause 1"]
        a1["x₁"]
        a2["x₂"]
        a3["¬x₃"]
    end
    subgraph c2["clause 2"]
        b1["¬x₁"]
        b2["x₂"]
        b3["x₃"]
    end
    subgraph c3["clause 3"]
        d1["x₁"]
        d2["¬x₂"]
        d3["x₃"]
    end
    a3 === b1
    a3 === d2
    b1 === d2
    a1 --- b2
    a1 --- b3
    a1 --- d1
    a1 --- d2
    a1 --- d3
    a2 --- b1
    a2 --- b2
    a2 --- b3
    a2 --- d1
    a2 --- d3
    a3 --- b2
    b2 --- d1
    b2 --- d3
    b3 --- d1
    b3 --- d2
    b3 --- d3
    b1 --- d3
    a3 --- d1
```

*Thick edges: the clique marked on slide 23. 21 edges in all (3 thick, 18 thin): every cross-clause pair except the 6 above.*

> [!question] To a clique (slide 22)
> x₁ = x₂ = x₃ = true satisfies ϕ. Take one true literal from each clause. Do the three vertices form a 3-clique?
>
> Answer: **yes.** E.g. x₁ (clause 1), x₂ (clause 2), x₁ (clause 3). They're in different clauses, and true literals are never a variable and its negation, so all three pairs are joined.

> [!question] To an assignment (slide 23)
> The marked vertices ¬x₃ (clause 1), ¬x₁ (clause 2), ¬x₂ (clause 3) form a 3-clique. Make their literals true.
>
> Answer: **x₁ = x₂ = x₃ = false.** Clause 1 is true by ¬x₃, clause 2 by ¬x₁, clause 3 by ¬x₂, so it **satisfies ϕ**.

**Proof: formula → clique (slide 24).** Suppose an assignment satisfies ϕ. Pick one true literal in each clause: m vertices. They lie in different clauses, and two true literals are never a variable and its negation, so every two are joined. **A satisfying assignment gives an m-clique.**

**Proof: clique → formula (slide 25).** Suppose G has an m-clique. No edge joins two vertices of one clause, so the clique has **exactly one vertex per clause**. None is a variable with its negation, so all of them can be made true together. **An m-clique gives a satisfying assignment.**

> [!question] How big is G? (slide 26)
> A 3CNF formula has 10 clauses.
>
> Answer: **30 vertices.** Pairs in different clauses: C(30, 2) − 10 · C(3, 2) = 435 − 30 = **405** (or 3 · 3 · C(10, 2) = 9 · 45 = 405). Polynomial in the formula's size.

*In pseudocode (slide 27)*

```
3SATsolve(ϕ):
  G <- three vertices per clause, joined across
       clauses unless a variable meets its negation
  k <- the number of clauses of ϕ
  return CLIQUEsolve(⟨G, k⟩)
```

3m vertices and fewer than (3m)² pairs to check: polynomial time. **One call, with polynomial work before it.**

> [!note] Theorem 3
> CLIQUE is NP-complete. CLIQUE ∈ NP, 3SAT ≤ₚ CLIQUE, and 3SAT is NP-complete. So every language in NP reduces to CLIQUE, through 3SAT.

> [!question] True or False (slide 29)
> 1. If CLIQUE ∈ P, then 3SAT ∈ P.
> 2. The reduction must find a satisfying assignment of ϕ to build G.
> 3. Two vertices from the same clause are never joined.
> 4. Building G takes time exponential in the number of clauses.
>
> Answers: **1. True.** Build G, then run the polynomial CLIQUE decider. **2. False.** It only reads the literals; finding an assignment is exactly the hard part it avoids. **3. True.** Rule 2 only joins across clauses. **4. False.** 3m vertices, under 9m² pairs: polynomial.

> [!question] Independent set (slide 30, additional)
> An independent set is a set of vertices with no two joined. Using CLIQUEsolve, decide whether G has one of size k.
>
> Answer: build the **complement graph** Ḡ (same vertices; join u, v exactly when G does *not*). A set is independent in G ⟺ it's a clique in Ḡ. Return CLIQUEsolve(⟨Ḡ, k⟩). Building Ḡ checks n² pairs: polynomial.

> [!question] Exactly three? (slide 31, additional)
> Does the construction need exactly three literals in each clause?
>
> Answer: **no.** One vertex per literal works for clauses of any length, and both proofs go through unchanged. So the same construction even shows SAT ≤ₚ CLIQUE for CNF formulas. Three per clause just keeps the count simple (3m vertices).
