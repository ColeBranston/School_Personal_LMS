**3SAT** = {⟨ϕ⟩ : ϕ is a satisfiable 3CNF formula}.

- A **literal** is a variable or a negated variable (x, ¬x)
- A **CNF formula** is an AND of clauses, each clause an OR of literals
- A **3CNF formula** has **exactly three literals in each clause**
- **SAT** = {⟨ϕ⟩ : ϕ is a satisfiable Boolean formula}. *Satisfiable* means some assignment of true/false to the variables makes ϕ true

**Cook–Levin theorem:** SAT is [[NP-complete]]. Lecture 19 showed **SAT ≤ₚ 3SAT** by rewriting each clause into clauses of three literals, so **3SAT is NP-complete** too.

**A certificate** for both is a satisfying assignment: plug it in and evaluate, in polynomial time. **Brute force** tries all 2ⁿ assignments for n variables.

3SAT is the usual starting point for new NP-completeness proofs, e.g. [[3SAT to CLIQUE Reduction]].
