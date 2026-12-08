**[[SAT]] ≤ₚ [[3SAT]]**: rewrite each clause into clauses of **exactly three literals**, with new variables for long clauses.

| Clause | Becomes |
|---|---|
| (a) | (a ∨ a ∨ a) |
| (a ∨ b) | (a ∨ b ∨ b) |
| (a ∨ b ∨ c) | unchanged |
| (a ∨ b ∨ c ∨ d) | (a ∨ b ∨ z) ∧ (¬z ∨ c ∨ d) |
| (a ∨ b ∨ c ∨ d ∨ e) | (a ∨ b ∨ z₁) ∧ (¬z₁ ∨ c ∨ z₂) ∧ (¬z₂ ∨ d ∨ e) |

The short-clause rows assume a literal may repeat in a clause.

**Why the split works**
- **Original true ⇒ new true:** if a or b is true, set z = false. If c or d is true, set z = true
- **New true ⇒ original true:** z is true or false. If z is true, then c or d must be true. If z is false, then a or b must be

**Polynomial time**, and 3SAT ∈ NP (the certificate is an assignment), so **3SAT is [[NP-complete]]**.
