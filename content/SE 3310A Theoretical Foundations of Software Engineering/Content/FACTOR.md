**FACTOR** = {⟨n, b⟩ : n has a factor f with 1 < f < b}. It turns factoring into a yes/no question. Trying different values of b finds the smallest factor.

- **In NP:** the certificate is the factor f. V checks that 1 < f < b and that f divides n. For a d-digit n the division takes about O(d²) steps
- **Trial division is not polynomial.** The input length is about **d digits**, not n, and there can be about 10ᵈ values of f to try
- **No polynomial-time algorithm is known.** RSA relies on that. A quantum computer could do it ([[Shor's Algorithm]])
- FACTOR is **not known to be** [[NP-complete]]

> [!question] In FACTOR? (Lecture 19, slides 9–12)
> - ⟨91, 10⟩ **yes** (7) · ⟨91, 7⟩ **no** (7 is not less than 7) · ⟨97, 50⟩ **no** (97 is prime) · ⟨221, 14⟩ **yes** (13)
> - For w = ⟨91, 10⟩, V accepts f = 7 only. 13 is too big, 1 is too small, and 3 does not divide 91
> - Smallest factor of a d-digit n: **binary search on b**, so O(d) questions. For 221 it is 13
