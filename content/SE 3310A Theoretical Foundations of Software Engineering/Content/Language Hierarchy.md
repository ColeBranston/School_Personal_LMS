The **language hierarchy** is the course's map: five nested rings, each one strictly containing the ring inside it.

**Regular ⊂ context-free ⊂ decidable ⊂ recognizable ⊂ all languages.**

*The rings and the machine that defines each one (Lecture 14, slide 11)*

```mermaid
flowchart TB
    subgraph ALL["All languages — every set of strings"]
        subgraph REC["Recognizable — Turing machines"]
            subgraph DEC["Decidable — deciders"]
                subgraph CF["Context-free — pushdown automata"]
                    REG["Regular — finite automata"]
                end
            end
        end
    end
```

This refines the [[Chomsky Hierarchy]]. Its top ring (recursively enumerable = [[Turing-recognizable Language|recognizable]]) splits into [[Turing-decidable Language|decidable]] and recognizable-but-not-decidable, and a region outside every machine is added.

**Placing languages (Lecture 14, slides 12–13).** Find the innermost ring that contains each language. A, C and D are over {0, 1}.

| | Language | Innermost ring | Why there | Why not a smaller ring |
|---|---|---|---|---|
| A | Σ\* | Regular | one-state DFA that accepts everything | (innermost already) |
| B | {0ⁿ1ⁿ : n ≥ 0} | Context-free | [[CFG for 0n1n]], [[PDA for 0n1n]] | not regular ([[Non-regularity of 0n1n]]) |
| C | palindromes | Context-free | CFG / PDA ([[Palindrome Language]]) | not regular (pump 0ᵖ10ᵖ) |
| D | {w#w} | Decidable | a TM crosses off matching symbols and always halts ([[TM for the Copy Language]]) | not context-free, by the same argument as [[Non-context-freeness of ww]] |
| E | {aⁱbⁱcⁱ : i ≥ 0} | Decidable | [[Crossing-off Strategy]], always halts | not context-free ([[Non-context-freeness of anbncn]]) |

**The outer rings (Lecture 14, slide 17).** "Recognizable, not decidable" and "not even recognizable" have no examples yet. Lectures 15 and 16 fill them in.

*The completed map: an example in every region (Lecture 15 slide 51, Lecture 16 slide 28)*

```mermaid
flowchart TB
    subgraph ALL["All languages"]
        x1["co-A_TM · co-HALT<br>not even recognizable"]
        subgraph REC["Recognizable"]
            x2["A_TM · HALT<br>recognizable by U, not decidable"]
            subgraph DEC["Decidable"]
                x3["w#w · aⁱbⁱcⁱ"]
                subgraph CF["Context-free"]
                    x4["0ⁿ1ⁿ · palindromes"]
                    subgraph REG["Regular"]
                        x5["Σ*"]
                    end
                end
            end
        end
    end
```

| Region | Example | Where it was shown |
|---|---|---|
| Recognizable, not decidable | [[Acceptance Problem\|A_TM]], [[Halting Problem\|HALT]] | [[Undecidability of ATM]] (L15), [[Halting Problem]] (L16) |
| Not recognizable | $\overline{A_{TM}}$, $\overline{\text{HALT}}$ | [[Complement of ATM is Not Recognizable]] (L16) |

Every region of the map now has a real example. **From Lecture 17 on, the course stays inside the decidable ring and asks how fast.**
