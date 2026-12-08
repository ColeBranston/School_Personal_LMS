> [!note] Definition 5 — P
> P = ⋃ₖ≥₀ DTIME(nᵏ)

**P** is the set of languages decided in polynomial time by a deterministic Turing machine ([[DTIME]]). **These are the problems we call efficiently solvable.**

**Why growth matters (Lecture 17, slide 31).** At 10⁹ steps per second:

| n | n² steps | n³ steps | 2ⁿ steps |
|---|---|---|---|
| 10 | 0.1 µs | 1 µs | 1 µs |
| 50 | 2.5 µs | 125 µs | 13 days |
| 100 | 10 µs | 1 ms | 4 × 10¹³ years |

4 × 10¹³ years is about 2,900 times the age of the universe. **Polynomial time stays in reach; exponential time does not.**

> [!question] A faster computer (slide 32)
> A new computer is 1,000 times faster. In the same time, how much larger an input can it handle with an n² algorithm? With a 2ⁿ algorithm?
>
> Answer: **n² gives about 31.6× larger input** (√1000), since (31.6n)² ≈ 1000n². **2ⁿ gives only about 10 more items** (log₂ 1000 ≈ 10), since 2ⁿ⁺¹⁰ ≈ 1000 · 2ⁿ. Faster hardware barely helps exponential algorithms.

**Why polynomial? (slide 36)**
1. **Composition:** polynomially many calls to a polynomial subroutine stay polynomial
2. **The model:** Turing machines and ordinary computers simulate each other with polynomial slowdown
3. **Practice:** polynomial algorithms usually scale; exponential ones don't

So **P doesn't depend on the machine.**

> [!question] Polynomial or not? (slide 37). Polynomial means at most c · nᵏ for one fixed k.
> 1. n¹⁰⁰: **yes** (k = 100), even though it's impractical
> 2. 2^(log₂ n): **yes**, because it equals n
> 3. n^(log₂ n): **no**. The exponent grows with n, so no fixed k bounds it
> 4. 1.01ⁿ: **no**. It's exponential, just with a small base

> [!question] Composition (slide 38)
> A takes O(n²) steps of its own and calls a subroutine B n times, each call O(n³). Is A polynomial?
>
> Answer: **yes.** n² + n · n³ = O(n⁴).

> [!question] In P? (slide 39)
> 1. PAL: **yes**, O(n²) by the [[TM for Palindromes|palindrome machine]]
> 2. Lists of numbers in sorted order: **yes**. One pass compares each neighbouring pair
> 3. [[SUBSET-SUM]]: **not known.** The obvious decider is exponential, and no polynomial algorithm is known. That's the heart of [[P versus NP]]
