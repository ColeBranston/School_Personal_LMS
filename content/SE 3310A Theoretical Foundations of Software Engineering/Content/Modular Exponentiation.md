**a mod n** is the remainder when a is divided by n. 17 mod 5 = 2 · 64 mod 7 = 1 · 15 mod 5 = 0. So **n divides a exactly when a mod n = 0**.

**Modular exponentiation** computes aᵏ mod n by **repeated squaring**: square, take the remainder after each step, so numbers never grow past n². That takes about log₂ k squarings, so it's polynomial in the number of digits, even for 300-digit n.

> [!question] Powers (Lecture 22, slide 8)
> 1. 2⁴ mod 5 = 16 mod 5 = **1**
> 2. 3⁴ mod 5 = 81 mod 5 = **1**
> 3. 2⁶ mod 7 = 64 mod 7 = **1**
> 4. 3⁶ mod 7 = 729 mod 7 = **1** (7 · 104 = 728)
>
> Every answer is 1: that's [[Fermat Test|Fermat's little theorem]] at work (5 and 7 are prime).

> [!question] Squaring (slide 13)
> Compute 2¹⁶ mod 17 with four squarings.
>
> Answer: 2² = **4** → 4² = **16** → 16² = 256 mod 17 = **1** (17 · 15 = 255) → 1² = **1**. So 2¹⁶ mod 17 = **1**.

> [!question] 3¹⁶ mod 17 (slide 33, additional)
> Answer: 3² = 9 → 9² = 81 mod 17 = **13** → 13² = 169 mod 17 = **16** → 16² = 256 mod 17 = **1**. So 3¹⁶ mod 17 = 1, and **17 passes the Fermat test with base 3** (as it must: 17 is prime).
