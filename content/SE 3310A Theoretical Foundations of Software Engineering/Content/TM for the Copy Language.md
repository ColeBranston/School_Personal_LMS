A [[Turing Machine]] recognizing L = {w#w : w ∈ {0, 1}\*} — the [[Copy Language]] with a delimiter. {ww} is not regular and not even context-free ([[Non-context-freeness of ww]]): no DFA, regular expression, CFG or PDA. A TM recognizes it comfortably — the first concrete demonstration that the outermost ring is strictly larger than context-free.

> [!note] The delimiter is an honest simplification
> # marks the middle so the machine needn't find it. The delimiter-free {ww} is also TM-recognizable, with more bookkeeping (statement only).

**Strategy**
1. Move back and forth across the tape to matching positions on either side of the #
2. If the symbols don't match, or no # is found, reject (and halt)
3. Keep track of comparisons already made by **crossing out** symbols — replace each with X ([[Crossing-off Strategy]])
4. When every symbol left of the # is crossed out, check for uncrossed symbols on the right: any → reject, otherwise accept

*Computation flow on s = 011000#011000, head in brackets (slide 40)*

```
[0] 1  1  0  0  0  #  0  1  1  0  0  0  ⊔ …   begin
 X [1] 1  0  0  0  #  0  1  1  0  0  0  ⊔ …   cross out
 X  1  1  0  0  0  # [X] 1  1  0  0  0  ⊔ …   cross matching position
[X] 1  1  0  0  0  #  X  1  1  0  0  0  ⊔ …   find last position
 X [X] 1  0  0  0  #  X  1  1  0  0  0  ⊔ …   cross out next
                     ⋮
 X  X  X  X  X  X  #  X  X  X  X  X  X [⊔] …   accept
```

Each row is one configuration snapshot; the dots hide the repetitive walks across the middle. In the final row both sides are fully crossed and the head has walked off onto ⊔.

*The machine, in full — nine states (slide 42)*

```mermaid
flowchart LR
    start["start"] --> q0(("q0"))
    q0 -->|"0 → X, R"| s0(("s0"))
    q0 -->|"1 → X, R"| s1(("s1"))
    s0 -->|"0 → 0, R<br>1 → 1, R"| s0
    s1 -->|"0 → 0, R<br>1 → 1, R"| s1
    s0 -->|"# → #, R"| c0(("c0"))
    s1 -->|"# → #, R"| c1(("c1"))
    c0 -->|"X → X, R"| c0
    c1 -->|"X → X, R"| c1
    c0 -->|"0 → X, L"| q3(("q3"))
    c1 -->|"1 → X, L"| q3
    q3 -->|"X → X, L"| q3
    q3 -->|"# → #, L"| q4(("q4"))
    q4 -->|"0 → 0, L<br>1 → 1, L"| q4
    q4 -->|"X → X, R"| q0
    q0 -->|"# → #, R"| q7(("q7"))
    q7 -->|"X → X, R"| q7
    q7 -->|"⊔ → ⊔, R"| qacc((("qacc")))
    style start fill:none,stroke:none
```

**State roles**
- **q₀** dispatches on the next uncrossed left symbol
- **s₀, s₁** carry it rightward to the #; **c₀, c₁** skip crossed cells and demand the matching symbol
- **q₃, q₄** make the return trip; **q₇** audits the right side; **q_acc** accepts
- **Two parallel rails** (s₀, c₀ vs. s₁, c₁): the finite control remembers exactly one symbol, in its state. The tape remembers everything else
- Rejection is a missing transition. Nine states, about twenty transitions: unbounded comparison bought with strictly finite control

### Trace on 01#01

One row per return to the leftmost uncrossed symbol, then the audit:

| step | state | tape |
|---|---|---|
| 0 | q₀ | [0] 1 # 0 1 ⊔ |
| 7 | q₀ | X [1] # X 1 ⊔ |
| 14 | q₀ | X X [#] X X ⊔ |
| 15 | q₇ | X X # [X] X ⊔ |
| 17 | q₇ | X X # X X [⊔] |
| 18 | q_acc | accept |

- Rounds of seven steps: cross on the left, walk, cross the partner, walk back
- At step 14 the left side is exhausted: q₀ reads # and hands over to the audit, which walks all Xs to the blank — eighteen steps

### More runs

| Input | Verdict | Where / why |
|---|---|---|
| 10#10 | accept, 18 steps | two rounds (1 rail first, then the 0 rail), handover, audit — the mirror image of 01#01 |
| 01#00 | reject at step 10 | the second round carries a remembered 1 into c₁, which stands on the final 0 and demands a 1. No transition. The dying configuration names the exact disagreement: c₁ ("I am carrying a 1") against tape symbol 0 |
| 0#1 | reject | c₀ stands on 1 while demanding 0 — the **mismatch guard** |
| 0# | reject | c₀ walks to the blank with nothing to match — the **right-too-short guard** |
| #0 | reject | q₀ reads # at once, hands over to q₇, which finds an uncrossed 0 — the **right-too-long guard** |
| ## | reject | q₇ reads the second #; no transition handles it — a # inside w is not permitted |
| # | accept | this is w#w for w = ε: q₀ → q₇ → blank. The edge case the design gets for free |

Every rejection is a missing transition, each one a deliberate guard. (Verified by simulation on every string over {0, 1, #} up to length seven.)
