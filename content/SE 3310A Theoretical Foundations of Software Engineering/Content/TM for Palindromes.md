A [[Turing Machine]] deciding PAL = {w ∈ {0,1}\* : w reads the same forwards and backwards} ([[Palindrome Language]]). 0110, 010 and ε are in PAL; 0100 is not.

**Strategy: each round erases the first and the last symbol.**
1. Erase the first symbol and *carry* it (in the state) to the end of the input
2. Compare it with the last symbol: if they match, erase it; if not, reject
3. Walk back to the start and repeat

Erased cells become blanks, so the input shrinks from both ends.

*The machine: p0/c0 carry a 0, p1/c1 carry a 1, b walks back (Lecture 17, slide 13)*

```mermaid
flowchart LR
    start["start"] --> q0(("q0"))
    q0 -->|"0 → ⊔, R"| p0(("p0"))
    q0 -->|"1 → ⊔, R"| p1(("p1"))
    q0 -->|"⊔ → ⊔, R"| qa((("qa")))
    p0 -->|"0 → 0, R<br>1 → 1, R"| p0
    p0 -->|"⊔ → ⊔, L"| c0(("c0"))
    p1 -->|"0 → 0, R<br>1 → 1, R"| p1
    p1 -->|"⊔ → ⊔, L"| c1(("c1"))
    c0 -->|"⊔ → ⊔, R"| qa
    c1 -->|"⊔ → ⊔, R"| qa
    c0 -->|"0 → ⊔, L"| b(("b"))
    c1 -->|"1 → ⊔, L"| b
    b -->|"0 → 0, L<br>1 → 1, L"| b
    b -->|"⊔ → ⊔, R"| q0
    style start fill:none,stroke:none
```

- **q0 on ⊔:** nothing is left, so every pair matched (even length). Accept
- **c0 / c1 on ⊔:** the symbol just erased was the middle one (odd length). Accept
- **c0 reading 1, or c1 reading 0:** a mismatch. No rule applies, so the machine rejects

> [!question] Run the machine (slide 14)
> Run it on 010 and on 0100. How many steps, and does it accept?
>
> Answer:
> - **010: 10 steps, accept.** Round 1 (7 steps): erase 0, p0 walks over 1 and 0, hits ⊔, c0 erases the last 0, b walks back over 1, hits ⊔. Round 2 (3 steps): q0 erases 1, p1 hits ⊔, c1 reads ⊔ and goes to qa
> - **0100: 12 steps, reject.** Round 1 (9 steps) matches the outer 0s, leaving 10. Then q0 erases 1 (→ p1), p1 walks over 0, hits ⊔, and c1 reads **0**: no rule, so it rejects

> [!question] One round (slide 15)
> In one round, m symbols are left (m ≥ 2). How many steps does the round take?
>
> Answer: **2m + 1.** Erase the first symbol (1), walk over the other m − 1 (m − 1), turn at the blank (1), erase the last (1), walk back over the m − 2 survivors (m − 2), turn at the blank (1).

> [!question] Total steps (slide 16)
> A palindrome of length 8: rounds start with 8, 6, 4 and 2 symbols, and one last step finds nothing left. How many steps in all?
>
> Answer: 17 + 13 + 9 + 5 + 1 = **45**. In general the worst case is **f(n) = (n + 1)(n + 2)/2** (n = 8: 9 · 10 / 2 = 45 ✓).

> [!question] Double the input (slide 17)
> When n doubles, by about what factor does the running time grow?
>
> Answer: about **4×**. f(n) ≈ n²/2, and (2n)² = 4n². The machine is quadratic: **O(n²)** ([[Big-O Notation]]). So PAL ∈ DTIME(n²) ⊆ [[Class P|P]].
