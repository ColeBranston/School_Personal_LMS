A [[Turing Machine]] for L = {0ⁿ1ⁿ : n ≥ 0} — no stack and no delimiter, one comparison, pairing by [[Crossing-off Strategy|crossing out]] with two working symbols X (a matched 0) and Y (a matched 1).

**Strategy — one pair per round**
1. Cross the leftmost 0 (write X), walk right past 0s and Ys to the leftmost 1, cross it (write Y), walk back
2. Repeat until the leftmost uncrossed symbol is no longer a 0
3. **Audit:** from there, only Ys may remain before the blank. Accept on the blank

The audit is where wrong *shapes* die, not just wrong counts: a surviving 0 or a stray 1 in the wrong place has no transition.

*The machine: q0 dispatches, q1 carries the crossing rightward, q2 returns, q3 audits; the direct q0 edge accepts ε (Lecture 11, slide 30)*

```mermaid
flowchart LR
    start["start"] --> q0(("q0"))
    q0 -->|"0 → X, R"| q1(("q1"))
    q1 -->|"0 → 0, R<br>Y → Y, R"| q1
    q1 -->|"1 → Y, L"| q2(("q2"))
    q2 -->|"0 → 0, L<br>Y → Y, L"| q2
    q2 -->|"X → X, R"| q0
    q0 -->|"Y → Y, R"| q3(("q3"))
    q3 -->|"Y → Y, R"| q3
    q3 -->|"⊔ → ⊔, R"| qacc((("qacc")))
    q0 -->|"⊔ → ⊔, R"| qacc
    style start fill:none,stroke:none
```

The same machine as a table (Lecture 13, slide 28; F = {q_acc}, — = no transition, i.e. reject):

| δ | 0 | 1 | X | Y | ⊔ |
|---|---|---|---|---|---|
| q₀ | (q₁, X, R) | — | — | (q₃, Y, R) | (q_acc, ⊔, R) |
| q₁ | (q₁, 0, R) | (q₂, Y, L) | — | (q₁, Y, R) | — |
| q₂ | (q₂, 0, L) | — | (q₀, X, R) | (q₂, Y, L) | — |
| q₃ | — | — | — | (q₃, Y, R) | (q_acc, ⊔, R) |

### Trace on 0011

One row per return to q₀, then the audit (head in brackets):

| step | state | tape |
|---|---|---|
| 0 | q₀ | [0] 0 1 1 ⊔ |
| 5 | q₀ | X [0] Y 1 ⊔ |
| 10 | q₀ | X X [Y] Y ⊔ |
| 11 | q₃ | X X Y [Y] ⊔ |
| 12 | q₃ | X X Y Y [⊔] |
| 13 | q_acc | accept |

Two rounds of five steps each, then the audit walks the Ys to the blank — thirteen steps in all.

### Four rejections — where each input dies

| Input | Dies in | Why |
|---|---|---|
| 10 | q₀ reading 1 | at once: a string may not begin with 1 |
| 001 | q₁ reading ⊔ | still searching for a 1 to match the second 0 |
| 011 | q₃ reading 1 | the audit found a second 1 with no 0 left |
| 0101 | q₃ reading 0 | after the 0s ran out, an uncrossed 0 surfaced out of place — the *order* violation is caught, not only the counts |

The audit state earns its keep in the last two.

**It always halts.** Every pass crosses one 0 and one 1, so the number of passes is bounded by the input length — on this machine a run never loops, so it **decides** {0ⁿ1ⁿ} ([[Recognizing vs Deciding]], Lecture 13). Three sample runs: 0011 accepts; 001 rejects (q₁ meets the blank); ε accepts (q₀ reads the blank immediately — ε = 0⁰1⁰).

> [!note] One language, three verdicts
> {0ⁿ1ⁿ} has now met every machine of the course: no DFA recognizes it ([[Non-regularity of 0n1n|Lecture 7]], pumping lemma) · a PDA does, pairing by push and pop ([[PDA for 0n1n|Lecture 9]]) · a TM does, pairing by crossing out (Lecture 11).
