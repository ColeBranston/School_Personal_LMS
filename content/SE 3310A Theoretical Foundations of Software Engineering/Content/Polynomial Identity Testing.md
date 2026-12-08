**Polynomial identity testing:** two programs compute polynomials p(x) and q(x), each of degree at most d. **Are they the same polynomial?** **Evaluate at a random point instead of expanding.**

**The test (Lecture 21, slide 46):** pick r at random from 1, 2, …, 3d. If p(r) ≠ q(r), say **different**. Otherwise, say **same**.

> [!question] Run the test (slide 47)
> p(x) = x² + 1, q(x) = (x + 1)² − 2x, r = 5.
>
> Answer: p(5) = 26, q(5) = 36 − 10 = 26, so it says **same**. **Correct:** q expands to x² + 2x + 1 − 2x = x² + 1.

> [!question] Many variables (slide 48)
> How many terms does (x₁ + y₁)(x₂ + y₂)⋯(x₃₀ + y₃₀) have once expanded? How many multiplications does one evaluation take?
>
> Answer: **2³⁰ ≈ 1.07 × 10⁹ terms** (choose x or y from each factor). Evaluating at a point takes 30 additions and just **29 multiplications**. That's why evaluating beats expanding.

> [!question] Wrong answers (slide 49)
> Answer: **only when p ≠ q** and r happens to be a **root of p − q**. If p = q the test always says same (one-sided error). p − q is a nonzero polynomial of degree ≤ d, so it has at most d roots among the 3d choices: **error ≤ d/3d = 1/3.**

> [!question] Fooled? (slide 50)
> p(x) = (x − 1)(x − 2)(x − 3) + x, q(x) = x, d = 3, r from 1 to 9.
>
> Answer: p − q = (x − 1)(x − 2)(x − 3) has roots 1, 2, 3, all in range. **Pr[says same] = 3/9 = 1/3**, exactly the worst case.

> [!question] Too few choices (slide 51)
> Answer: from 1 to d, **every** choice could be a root (as in slide 50 with d = 3), so the error could be 1. Picking from 3d caps it at 1/3.

> [!question] Often better (slide 52)
> p(x) = x³, q(x) = x.
>
> Answer: p − q = x(x − 1)(x + 1) has roots 0, 1, −1. Only **1** is in range, so **Pr[same] = 1/9**.

> [!question] Repeat the test (slide 56)
> 20 runs, fresh r each time; say different if any run says different.
>
> Answer: if p = q, never wrong. If p ≠ q, wrong only if **all 20** runs hit a root: at most **(1/3)²⁰ ≈ 2.9 × 10⁻¹⁰**.

> [!question] How many runs? (slide 57)
> Answer: (1/3)ᵏ < 10⁻⁶ needs k > 6 / log₁₀ 3 ≈ 12.6, so **13 runs**.

> [!question] Picking from 1 to 100d (slide 64, additional)
> Answer: at most d roots among 100d choices: **error ≤ 1/100**.

**In BPP, but not known to be in P (Lecture 22, slide 20).** For a formula built from +, − and ×, asking whether it's the **zero polynomial**: expanding can produce exponentially many terms, but evaluating at random values answers in polynomial time with error at most 1/3. See [[Class BPP]] and [[BPP versus P]].
