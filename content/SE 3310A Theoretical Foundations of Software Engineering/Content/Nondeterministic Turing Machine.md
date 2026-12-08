A **nondeterministic Turing machine (NTM)** may offer several moves for the same state and symbol. Each choice starts a branch, so **the run on an input is a tree of branches**. It has the same tape and the same kind of rules as a [[Turing Machine]], but a choice of moves.

*Two moves on the same symbol: on a 1, the machine may stay in q or move to p (Lecture 17, slide 44)*

```mermaid
flowchart LR
    q(("q")) -->|"1 → 1, R"| q
    q -->|"1 → 1, R"| p(("p"))
```

**Recall: branching in automata.** An [[Non-deterministic Finite Automaton|NFA]] accepts if at least one branch accepts (Lecture 4), and removing the branching may cost 2ᵏ states ([[Subset Construction]], Lecture 5). **For automata, branching added no power, only a cost.** For time, the cost is the whole question. See [[Non-determinism]].

> [!note] Definition 7 — NTM decider
> An NTM N **decides** a language L if, on every input w, **every branch halts**, and w ∈ L exactly when **at least one branch accepts**.

So w ∉ L exactly when every branch rejects. **One accepting branch is enough; rejecting needs all of them.**

### Example: second-to-last

*N accepts strings whose second-to-last symbol is 1 (Lecture 17, slide 46)*

```mermaid
flowchart LR
    q0(("q0")) -->|"0 → 0, R<br>1 → 1, R"| q0
    q0 -->|"1 → 1, R"| q1(("q1"))
    q1 -->|"0 → 0, R<br>1 → 1, R"| q2(("q2"))
    q2 -->|"⊔ → ⊔, R"| qa((("qa")))
```

N accepts the same language as the NFA of Lecture 4. **On each 1, N may guess: "this is the second-to-last symbol."** It then checks that exactly one symbol follows.

> [!question] The branches on 0110 (slide 47)
> Follow every branch of N on 0110. Which branches accept, and after how many steps? Does N accept?
>
> | Branch | What happens | Steps | Result |
> |---|---|---|---|
> | guess at the first 1 (position 2) | q1 reads 1 → q2, then q2 reads 0: no rule | 3 | reject |
> | guess at the second 1 (position 3) | q1 reads 0 → q2, q2 reads ⊔ → qa | 5 | **accept** |
> | never guess | q0 walks all 4 symbols, then reads ⊔: no rule | 4 | reject |
>
> One branch accepts, so **N accepts 0110**. Its second-to-last symbol is indeed 1.

> [!note] Definition 8 — NTM running time
> The running time of an NTM decider is f(n): the largest number of steps on **any branch**, over all inputs of length n.

**Time is the longest branch, not the total work.** A deterministic run is a single line, and its length is the running time. A nondeterministic run is a tree, and its running time is the **depth** of the tree (slide 48).

> [!question] Timing N (slide 49)
> Answer: **f(n) = n + 1, so O(n).** The longest branch guesses at the second-to-last position: n − 2 steps walking in q0, the guess step on the 1, one step in q1, and the final step on the blank (n + 1 in total). The never-guess branch takes n.

The classes defined by NTM time are in [[Nondeterministic Time Classes]].
