> [!note] Definition 3 — Big-O
> f(n) = O(g(n)) if there are constants c > 0 and n₀ such that f(n) ≤ c · g(n) for every n ≥ n₀.

**f grows no faster than g, up to a constant factor.**

**Why not exact counts?** The [[TM for Palindromes|palindrome machine]] takes f(n) = (n + 1)(n + 2)/2 steps, but that number reflects design choices. Another palindrome machine might take n² + 7n steps, or 3n². All of them grow like n², and that's the part we keep. **Keep the growth rate, drop the details.**

**Pictured (slide 21).** Plotted together, f(n) = (n + 1)(n + 2)/2 and 3n² meet at n = 1. From n₀ = 1 onward, f stays below c · g.

**A proof.** Claim: (n + 1)(n + 2)/2 = O(n²). For n ≥ 1, both n and 1 are at most n², so

(n² + 3n + 2)/2 ≤ (n² + 3n² + 2n²)/2 = 3n²

So c = 3 and n₀ = 1 work. **To prove a Big-O claim, exhibit c and n₀.**

> [!question] Find c and n₀ (slide 23)
> 1. 5n + 20 = O(n): for n ≥ 1, 5n + 20 ≤ 5n + 20n = 25n, so **c = 25, n₀ = 1** (or c = 6, n₀ = 20)
> 2. 2n² + 10n = O(n²): for n ≥ 1, 10n ≤ 10n², so 2n² + 10n ≤ 12n², giving **c = 12, n₀ = 1**

> [!question] Prove it (slide 24)
> n log₂ n = O(n²). For n ≥ 1, log₂ n ≤ n, so n log₂ n ≤ n · n = n². **c = 1, n₀ = 1.**

> [!question] True or False (slide 25)
> 1. n² = O(n³): **True** (c = 1, n₀ = 1)
> 2. n³ = O(n²): **False**, since n³ / n² = n eventually beats any constant c
> 3. 2ⁿ⁺¹ = O(2ⁿ): **True**, because 2ⁿ⁺¹ = 2 · 2ⁿ, so c = 2
> 4. 4ⁿ = O(2ⁿ): **False**, because 4ⁿ / 2ⁿ = 2ⁿ is unbounded

**Simplify: keep the fastest-growing term, drop constant factors.** Log bases differ by a constant factor, so the base can be dropped.

> [!question] Simplify (slide 26)
> 1. 7n³ + 2n² + 9 = **O(n³)**
> 2. n log₂ n + 5n = **O(n log n)**
> 3. 2ⁿ + n⁵⁰ = **O(2ⁿ)**, since the exponential eventually dominates any polynomial
> 4. 3 log₂ n + 100 = **O(log n)**

> [!question] Order by growth (slide 27)
> From slowest to fastest: **log n < n log n < n¹·⁵ < n² < 2ⁿ < 3ⁿ**

**Common running times (examples on an ordinary computer)**

| Name | Big-O | Example |
|---|---|---|
| constant | O(1) | last bit of a number |
| logarithmic | O(log n) | binary search |
| linear | O(n) | smallest item |
| linearithmic | O(n log n) | merge sort |
| quadratic | O(n²) | bubble sort |
| polynomial | O(nᵏ), k fixed | |
| exponential | O(2ⁿᵏ) | trying every subset |

> [!question] Count the loops (slide 29)
> Each loop body takes one step.
> ```python
> for i in range(n):        # (1)
>     for j in range(n):
>         x += 1
>
> i = n                     # (2)
> while i > 1:
>     i = i // 2
>
> for i in range(n):        # (3)
>     for j in range(i):
>         x += 1
> ```
> Answers: **(1) O(n²)**, n · n. **(2) O(log n)**, since halving reaches 1 after about log₂ n steps. **(3) O(n²)**, since 0 + 1 + ⋯ + (n − 1) = n(n − 1)/2. The triangle is still quadratic.

> [!question] Which is faster? (slide 30)
> A takes 100n² steps, B takes 2ⁿ.
>
> Answer: at **n = 10**, A takes 10,000 and B takes 1,024, so **B is faster**. At **n = 20**, A takes 40,000 and B takes 1,048,576, so **A is faster**. Big-O is about large n: the exponential always loses eventually.

Growth rate is the basis of the complexity classes [[DTIME]], [[Class P|P]] and [[Class EXP|EXP]].
