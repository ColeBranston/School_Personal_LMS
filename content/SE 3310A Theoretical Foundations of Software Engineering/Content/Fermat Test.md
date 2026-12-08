The **Fermat test** checks whether n is prime by testing **Fermat's little theorem** for a random base.

> [!note] Theorem 1 — Fermat's little theorem
> If p is prime and 1 ≤ a < p, then **aᵖ⁻¹ mod p = 1**. We call a the **base**.

**A prime passes this check for every base.**

**The test (Lecture 22, slide 10).** To test n, pick a base a at random from 1 to n − 1 and compute aⁿ⁻¹ mod n ([[Modular Exponentiation]]).
- **aⁿ⁻¹ mod n ≠ 1: say composite.** By Fermat, this is **always right**
- **aⁿ⁻¹ mod n = 1: say prime.** This **can be wrong**

**One-sided error: only the answer *prime* can be wrong.**

> [!question] Run the test (slide 11)
> Base a = 2, on n = 7 and n = 15. (2¹⁴ = 16384.)
>
> Answer: **n = 7:** 2⁶ mod 7 = 64 mod 7 = 1 → says **prime** ✓. **n = 15:** 2¹⁴ mod 15 = 16384 mod 15 = **4** (15 · 1092 = 16380) → says **composite** ✓

> [!question] The number 341 = 11 · 31 (slide 12)
> Given 2³⁴⁰ mod 341 = 1 and 3³⁴⁰ mod 341 = 56.
>
> Answer: **base 2 says prime: wrong**, since 341 is composite (2 is a "liar" for 341). **Base 3 says composite: right.** A different base catches it.

> [!question] The number 561 = 3 · 11 · 17 (slide 14)
> a⁵⁶⁰ mod 561 = 1 for every base a sharing no factor with 561: 320 of the 560 bases. How likely is one round to say prime?
>
> Answer: **320/560 = 4/7 ≈ 0.57.** (The other 240 bases share a factor with 561, so their power can't be 1.) Numbers like this are **Carmichael numbers**: they fool most bases, so the Fermat test's error is **not** bounded by 1/3 on every input. That's why it doesn't put PRIMES in BPP on its own. The [[Miller-Rabin Test]] fixes this.

> [!question] Why is *composite* always right? (slide 34)
> Answer: if n were prime, Fermat's little theorem forces aⁿ⁻¹ mod n = 1 for every base. Getting anything else **proves** n isn't prime.
