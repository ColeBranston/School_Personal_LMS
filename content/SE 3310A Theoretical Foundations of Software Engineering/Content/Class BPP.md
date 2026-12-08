> [!note] Definition 3 — BPP
> A language L is in **BPP** if some [[Probabilistic Turing Machine|probabilistic Turing machine]] decides L in polynomial time and, **on every input**, gives the wrong answer with probability **at most 1/3**.

**Bounded-error probabilistic polynomial time** (Sipser, Definition 10.4). Example: [[Polynomial Identity Testing]].

> [!question] A better machine (Lecture 21, slide 54)
> Every branch halts in polynomial time. On inputs in L, M accepts with probability 3/4; on inputs not in L, with probability 1/4. Does it show L ∈ BPP?
>
> Answer: **yes.** The error is 1/4 on every input, which is ≤ 1/3.

> [!question] One coin (slide 55)
> M ignores its input, flips one coin, and accepts on heads.
>
> Answer: error **1/2 on every input** (wrong on heads for non-members, on tails for members). That's **not** ≤ 1/3, so not good enough for BPP. Error 1/2 is no better than guessing.

> [!question] Majority vote (slide 58)
> Wrong with probability 1/3 per run, independently. Run 3 times, output the majority.
>
> Answer: the majority is wrong when **at least 2 of 3** runs are: 3 · (1/3)² · (2/3) + (1/3)³ = 6/27 + 1/27 = **7/27 ≈ 0.26**, lower than 1/3.

**Amplification (slide 59).** Run a BPP machine k times and output the majority answer. **The error drops exponentially in k.** If k is polynomial, so is the total time (Sipser, Lemma 10.5). **Any fixed error bound below 1/2 gives the same BPP.**

> [!question] Error 0.4 (slide 60)
> Majority of 5 runs, each wrong with probability at most 0.4.
>
> Answer: wrong when **3 or more** are wrong: 10(0.4)³(0.6)² + 5(0.4)⁴(0.6) + (0.4)⁵ = 0.2304 + 0.0768 + 0.0102 ≈ **0.317**. Below 1/3 already, and it keeps falling with more runs.

*P is inside BPP (slide 61)*

```mermaid
flowchart LR
    subgraph BPP["BPP"]
        P["P"]
    end
```

A deterministic machine is a probabilistic machine that **never flips a coin**. Its error is 0. **Is P = BPP?** See [[BPP versus P]].

**Related classes:** [[Class P|P]] ⊆ BPP ⊆ [[Class BQP|BQP]] ⊆ [[Class EXP|EXP]].
