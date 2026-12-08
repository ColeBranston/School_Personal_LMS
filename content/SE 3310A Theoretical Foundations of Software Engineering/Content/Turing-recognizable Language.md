> [!note] Definition 1 — Turing-recognizable
> Some [[Turing Machine]] recognizes L. Also called **recursively enumerable**.

A language is **Turing-recognizable** if at least one TM accepts exactly its strings. On strings outside L, that machine is allowed to reject *or loop forever* ([[Recognizing vs Deciding]]). It's an adjective about the language: "some machine does the job."

| | s ∈ L | s ∉ L |
|---|---|---|
| M recognizes L | accept | reject or loop |
| M decides L | accept | reject |

*Outside L: silence allowed (recognize), or a verdict required (decide).*

- Every [[Turing-decidable Language]] is recognizable, because a decider is a recognizer that never uses the loop option
- The converse fails: [[Acceptance Problem|A_TM]] is recognizable (by the [[Universal Turing Machine]]) but not decidable ([[Undecidability of ATM|Lecture 15]])
- **Not closed under complement:** A_TM is recognizable, but $\overline{A_{TM}}$ is not ([[Complement of ATM is Not Recognizable|Lecture 16]])
- L is decidable **exactly when both L and $\overline{L}$ are recognizable** (Lecture 16)
