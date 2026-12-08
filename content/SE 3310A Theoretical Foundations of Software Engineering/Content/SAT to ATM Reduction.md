The **SAT ≤ₚ A_TM reduction** shows that the [[Acceptance Problem|acceptance problem]] A_TM = {⟨M, w⟩ : M is a TM that accepts w} is [[NP-hard]], even though it is undecidable.

**A machine for SAT (slide 7).** M = "On input ⟨ϕ⟩, a CNF formula: (1) try every assignment of the variables of ϕ; (2) if one satisfies ϕ, accept, otherwise reject." With n variables that's up to 2ⁿ assignments. **M accepts ⟨ϕ⟩ exactly when ϕ is satisfiable.**

*The reduction (slide 8)*

```
SATsolve(ϕ):
  return ATMsolve(⟨M, ⟨ϕ⟩⟩)
```

The **same M for every ϕ**. A decider for A_TM would decide SAT.

> [!question] Both directions (slide 9)
> Answer: **ϕ satisfiable** → M finds a satisfying assignment and accepts ⟨ϕ⟩ → ⟨M, ⟨ϕ⟩⟩ ∈ A_TM → SATsolve says yes. **ϕ unsatisfiable** → M tries every assignment and rejects (M always halts) → ⟨M, ⟨ϕ⟩⟩ ∉ A_TM → SATsolve says no.

> [!question] How long? (slide 10)
> M may take 2ⁿ steps. Does SATsolve run in polynomial time, apart from the call?
>
> Answer: **yes.** SATsolve **never runs M**. It only writes down ⟨M, ⟨ϕ⟩⟩: a fixed description of M plus a copy of ϕ, which is linear in |ϕ|. M's running time only matters to whoever answers the A_TM question.

> [!question] Running M (slide 11)
> ϕ has 60 variables and no satisfying assignment. How many assignments does M try? At 10⁹ per second, how long?
>
> Answer: all **2⁶⁰ ≈ 1.15 × 10¹⁸** assignments, which takes 1.15 × 10⁹ seconds, about **36.5 years**.

> [!question] Why not run U? (slide 12)
> U recognizes A_TM. Why not let SATsolve run U on ⟨M, ⟨ϕ⟩⟩?
>
> Answer: [[Universal Turing Machine|U]] **simulates** M, so it takes as long as M: up to 2ⁿ steps. That's exponential, not polynomial. (Here M always halts, so U would give the right answer, just too slowly.) A reduction may only spend polynomial time **before the call**.

> [!question] Another machine (slide 13)
> Build M_ϕ: ignore the input, and try every assignment of ϕ. Then ask ATMsolve whether M_ϕ accepts the empty string. Correct reduction?
>
> Answer: **yes.** M_ϕ accepts ε ⟺ ϕ is satisfiable, and writing ⟨M_ϕ, ε⟩ just hard-codes ϕ into the machine description: polynomial time. It differs only in where ϕ goes (inside the machine instead of on the input).

> [!note] Theorem 1
> A_TM is NP-hard. Take any A ∈ NP. A ≤ₚ SAT by Cook–Levin, and SAT ≤ₚ A_TM. Chain the two: A ≤ₚ A_TM.

*A_TM lies outside NP, but every NP language reduces to it (slide 15)*

```mermaid
flowchart LR
    subgraph EXP["EXP"]
        subgraph NP["NP"]
            P["P"]
        end
    end
    NP -- "≤ₚ" --> ATM(("A_TM"))
```

A_TM is undecidable (Lecture 15), and NP ⊆ EXP (Lecture 17): every NP language is decided in exponential time. **A_TM is NP-hard and lies outside NP.**

> [!question] Is SAT easy now? (slide 16)
> Answer: **no.** SAT ≤ₚ A_TM only says SAT is **no harder than** A_TM. A_TM has no decider at all, so this gives no algorithm for SAT, fast or slow.

> [!question] Halting too (slide 17)
> Change M so that the same idea shows SAT ≤ₚ HALT.
>
> Answer: M′ = "On input ⟨ϕ⟩: try every assignment. If one satisfies ϕ, **accept** (halt). Otherwise **loop forever**." Then M′ halts on ⟨ϕ⟩ ⟺ ϕ is satisfiable, and SATsolve(ϕ) = HALTsolve(⟨M′, ⟨ϕ⟩⟩). So [[Halting Problem|HALT]] is NP-hard too.
