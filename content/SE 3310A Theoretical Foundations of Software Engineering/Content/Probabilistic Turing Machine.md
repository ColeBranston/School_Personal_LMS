> [!note] Definition 2 — Probabilistic Turing machine
> A [[Nondeterministic Turing Machine|nondeterministic Turing machine]] in which each choice step has two moves, each taken with probability 1/2.

**Coin flips (slide 43).** A nondeterministic machine may have several possible moves at a step. A probabilistic machine **flips a fair coin** to pick one of two moves. **Each run follows one path, chosen by coin flips.**

- A branch with k coin flips has probability **2⁻ᵏ**
- **Pr[M accepts w]** = the sum over the accepting branches
- (Sipser, Definition 10.3)

*M's run on every input (Lecture 21, slide 45)*

```mermaid
flowchart TD
    f1["flip"] -- "H" --> acc1(["accept"])
    f1 -- "T" --> f2["flip"]
    f2 -- "H" --> acc2(["accept"])
    f2 -- "T" --> rej(["reject"])
```

> [!question] Two coins (slide 45)
> Answer: **Pr[M accepts w] = 1/2 + 1/4 = 3/4.** The H branch has one flip (1/2); the T-then-H branch has two (1/4).

The class of languages these machines decide quickly, with bounded error, is [[Class BPP|BPP]].
