> [!note] Definition 1 — SUBSET-SUM (Lecture 17)
> SUBSET-SUM is the set of pairs ⟨S, t⟩ such that some numbers in the list S add up to t.

Each number in S is used at most once. Examples: with S = (3, 7, 5), t = 8 is a **yes** (3 + 5 = 8) and t = 6 is a **no**.

**A decider: try every subset of S.** It always halts, so SUBSET-SUM is [[Turing-decidable Language|decidable]], but slowly.

> [!question] Try them all (Lecture 17, slide 6)
> S has 100 numbers, and the decider tries every subset. How many subsets are there? At a billion subsets per second, how long does it take?
>
> Answer: **2¹⁰⁰ ≈ 1.27 × 10³⁰ subsets.** At 10⁹ per second that's about 1.27 × 10²¹ seconds, or roughly **4 × 10¹³ years**, thousands of times the age of the universe.
>
> **Decidable is not the same as feasible.**

**Where it sits**

| Fact | Why | Note |
|---|---|---|
| in [[Class EXP\|EXP]] | brute force: at most 2ⁿ subsets, each summed in polynomial time | Lecture 17 |
| in NP | an NTM guesses take/leave for each number, then checks the sum | [[Nondeterministic Time Classes]] |
| in NP (verifier view) | the certificate is the subset; checking it is fast | [[Verifier]], Lecture 18 |
| in [[Class P\|P]]? | **unknown**: no polynomial algorithm is known | [[P versus NP]] |
