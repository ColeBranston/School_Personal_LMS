The **Chomsky hierarchy** is a ladder of language classes, each strictly containing the one below it. Every level has two kinds of description: a **machine** that *recognizes* strings, and an **expression or grammar** that *generates* them.

*The hierarchy as nested classes (Lecture 8, slide 6)*

```mermaid
flowchart TB
    subgraph RE["RECURSIVELY-ENUMERABLE (Turing machines)"]
        subgraph CS["CONTEXT-SENSITIVE (beyond scope)"]
            subgraph CF["CONTEXT-FREE (CFGs, PDAs)"]
                REG["REGULAR (DFAs, NFAs, REs)"]
            end
        end
    end
```

| Language class | Automaton-based (recognizes) | Expression-based (generates) |
|---|---|---|
| Regular | DFA / NFA | Regular expression |
| Context-free | [[Pushdown Automaton]] (Lecture 9) | [[Context-free Grammar]] (Lecture 8) |
| Context-sensitive | Linear bounded automaton *(not studied)* | Context-sensitive grammar *(not studied)* |
| Recursively enumerable | [[Turing Machine]] (Lecture 11) | Unrestricted grammar *(not studied)* |

**Reading the table**
- Each row is one level of descriptive power
- For the first row the two columns are equivalent — that was [[Kleene's Theorem]] (Lecture 6). For the second row, [[Equivalence of PDAs and CFGs]] (Lecture 9) is the analogue
- The rows are **strictly nested**: {0ⁿ1ⁿ} lives in the context-free row but, by [[Non-regularity of 0n1n|Lecture 7]], not in the regular one — so REG ⊂ CFL ([[Regular Languages are Context-free]])

**What each class can do (Lecture 10, slide 37)**

| Language class | Counting languages | String-copy languages |
|---|---|---|
| Regular | can't count unbounded | can't copy unbounded |
| Context-free | two blocks: aⁿbⁿ — not three ([[Non-context-freeness of anbncn]]) | can't copy forwards ([[Non-context-freeness of ww]]); can do wwᴿ |
| Context-sensitive | any fixed number of blocks: aⁿbⁿcⁿ, aⁿbⁿcⁿdⁿ, … | any fixed number of copies: ww, www, … |
| Recursively enumerable | no further restriction (Turing machines) | no further restriction |

- Row by row, the two columns measure the same two skills: **unbounded counting** and **unbounded copying**
- Context-free's two abilities — two synchronized blocks and the mirrored copy wwᴿ — are both stack discipline in disguise; Lecture 10 proved that row's ceilings, not just asserted them
- {aⁿbⁿcⁿ} is now pinned between rows two and three; a Turing machine handles it by [[Crossing-off Strategy|crossing out]] (Lecture 11)

**Names for the top ring (Lecture 13).** "Recursively enumerable" is the classical name for **Turing-recognizable**; the **decidable** ("recursive") languages form a ring inside it — see [[Recognizing vs Deciding]]. Lecture 14 draws the full map: [[Language Hierarchy]].
