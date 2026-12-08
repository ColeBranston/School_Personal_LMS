> [!note] Definition 6 — EXP
> EXP = ⋃ₖ≥₀ DTIME(2^(nᵏ))

**EXP** is the set of languages decided in exponential time by a deterministic Turing machine ([[DTIME]]).

**[[Class P|P]] ⊆ EXP**, because nᵏ ≤ 2^(nᵏ). Every polynomial bound is also an exponential bound. (The slide draws P as a ring inside EXP. In fact **P ≠ EXP** is known: the containment is strict.)

> [!question] Brute force (Lecture 17, slide 41)
> Show that [[SUBSET-SUM]] ∈ EXP. Hint: an input of length n holds at most n numbers.
>
> Answer: S has at most n numbers, so at most **2ⁿ subsets**. Summing one subset and comparing it with t takes polynomial time, say p(n). Trying them all takes 2ⁿ · p(n) steps, which is O(2^(n²)) since p(n) ≤ 2ⁿ for large n. So SUBSET-SUM ∈ DTIME(2^(n²)) ⊆ EXP.
