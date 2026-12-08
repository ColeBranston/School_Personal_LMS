**SAT** = {⟨ϕ⟩ : ϕ is a CNF formula with at least one satisfying assignment}.

- **Literal:** xᵢ or ¬xᵢ. **Clause:** an OR of literals. **CNF:** an AND of clauses, e.g. (x₁ ∨ ¬x₂) ∧ (x₂ ∨ x₃)
- An assignment **satisfies** ϕ when **every clause contains a true literal**
- **In NP:** the certificate is an assignment. V checks each clause, in time linear in the formula
- **Brute force:** k variables give 2ᵏ assignments, so SAT ∈ EXP
- **In practice:** hard in the worst case, but SAT solvers often handle millions of clauses

SAT is [[NP-complete]] by the [[Cook-Levin Theorem]]. See also [[3SAT]].

> [!question] CNF or not? (Lecture 19, slide 38)
> 1. (x₁ ∨ ¬x₂) ∧ (¬x₁ ∨ x₃ ∨ x₄) **yes**
> 2. (x₁ ∧ x₂) ∨ x₃ **no**, an OR on the outside
> 3. (x₁) ∧ (¬x₂) **yes**, one-literal clauses
> 4. ¬(x₁ ∨ x₂) **no**, negates a whole clause

> [!question] Write the clauses (slides 39 and 45)
> - At least one of x₁, x₂, x₃, and not both x₁ and x₂: **(x₁ ∨ x₂ ∨ x₃) ∧ (¬x₁ ∨ ¬x₂)**
> - Install A; A needs B or C; not both B and C: **(A) ∧ (¬A ∨ B ∨ C) ∧ (¬B ∨ ¬C)**
