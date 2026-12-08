A **reduction** proves a new language undecidable by way of one already known to be undecidable.

**To show a language X is undecidable:**
1. Assume a decider for X
2. Use it to build a decider for a language already known to be undecidable
3. Contradiction

In Lecture 16, A_TM was reduced to HALT: a decider for [[Halting Problem|HALT]] would yield a decider for [[Acceptance Problem|A_TM]]. **So HALT is at least as hard as A_TM.**

> [!warning] Direction matters
> Build a decider for the **known** undecidable language *from* a decider for the **new** one. Going the other way proves nothing: using A_TM to solve X only says X is no harder than A_TM.

> [!question] Unreachable code (Lecture 16, slide 14)
> REACH = {⟨P, x, n⟩ : program P on input x reaches line n}. Dead-code warnings ask this question. Is REACH decidable? Reduce from HALT.
>
> Answer: **undecidable.** Assume R decides REACH. Given ⟨M, w⟩, write a program P that simulates M on w and puts one extra line n *after* the simulation, so P reaches line n exactly when M halts on w. Running R on ⟨P, x, n⟩ then decides HALT, which is impossible. So dead-code warnings can only ever be approximations.

> [!question] REJECT (slide 30, additional)
> REJECT = {⟨M, w⟩ : M rejects w}. Is REJECT decidable? Use a reduction.
>
> Answer: **undecidable.** Assume R decides REJECT. Given ⟨M, w⟩, build M′ = M with its accept and reject outcomes swapped (M′ rejects where M accepts and vice versa; loops stay loops). Then M accepts w ⟺ M′ rejects w, so running R on ⟨M′, w⟩ decides A_TM. Contradiction.

Lecture 19 uses the same idea with a time bound: **polynomial-time reductions** for NP-completeness.
