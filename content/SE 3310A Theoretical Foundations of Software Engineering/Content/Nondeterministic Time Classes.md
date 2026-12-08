> [!note] Definition 9 — NTIME, NP, NEXP
> NTIME(t(n)) is the set of languages decided by some [[Nondeterministic Turing Machine|NTM]] in O(t(n)) steps.
>
> NP = ⋃ₖ≥₀ NTIME(nᵏ)  ·  NEXP = ⋃ₖ≥₀ NTIME(2^(nᵏ))

**NP is the set of languages decided in polynomial time by an NTM.** These are the nondeterministic counterparts of [[DTIME]], [[Class P|P]] and [[Class EXP|EXP]]. Lecture 18 gives an equivalent definition through checking alone ([[NP via Verifiers]]).

### Guess and check

An NTM for [[SUBSET-SUM]]:
1. For each number in S, branch: **take it or leave it**
2. Add up the numbers taken. Accept if the sum is t

Every branch takes polynomial time, so **SUBSET-SUM ∈ NP**. *Nondeterminism guesses; each branch only checks.*

> [!question] The guessing tree (Lecture 17, slide 52)
> Run the SUBSET-SUM machine on S = (3, 7, 5), t = 8. How many branches are there? Which accept?
>
> Answer: **2³ = 8 branches**, one per subset. Only **take 3, leave 7, take 5** accepts (3 + 5 = 8). The other sums are 0, 3, 7, 5, 10, 12 and 15.

> [!question] P inside NP (slide 53)
> Why is every language in P also in NP?
>
> Answer: a deterministic TM is an NTM that never offers a choice. Its run is a tree with one branch, so the same polynomial bound holds. **P ⊆ NP.**

> [!question] Branches (slide 54)
> Each step of an NTM offers at most 2 choices. At most how many branches can a run of 10 steps have? Of 100?
>
> Answer: **2¹⁰ = 1,024** and **2¹⁰⁰ ≈ 1.27 × 10³⁰**.

### Removing nondeterminism

A deterministic machine can simulate an NTM by **trying every branch**. With 2 choices per step, t steps give at most 2ᵗ branches, so polynomial nondeterministic time costs at most exponential deterministic time: **NP ⊆ EXP**. Lecture 5 did the same for NFAs, at a cost in states ([[Subset Construction]]).

**As far as we know, removing guesses costs exponential time.**

> [!question] Simulate N (slide 56)
> A deterministic machine replays each branch of the second-to-last machine N on 0110 from the start. How many steps in all?
>
> Answer: the three branches take 3, 5 and 4 steps ([[Nondeterministic Turing Machine]]), so **12 steps** in all, against N's own running time of 5.

> [!question] Second-to-last, deterministically (slide 60, additional)
> Can a deterministic machine decide the second-to-last language as fast as N?
>
> Answer: **yes, up to a constant.** Walk right to the blank, step back twice, and check for a 1: about n + 3 steps, O(n), the same as N. Here nondeterminism buys nothing. It's for problems like SUBSET-SUM that the gap appears to be exponential.

### The classes so far

*Nested classes (Lecture 17, slide 57)*

```mermaid
flowchart TB
    subgraph NEXP["NEXP"]
        subgraph EXP["EXP"]
            subgraph NP["NP"]
                P["P"]
            end
        end
    end
```

**P ⊆ NP ⊆ EXP ⊆ NEXP.** Known: **P ≠ EXP**. Open: **is P = NP?** ([[P versus NP]], Lecture 18)
