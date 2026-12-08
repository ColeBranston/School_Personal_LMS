**Shor's algorithm** (Peter Shor, 1994): in polynomial time, a quantum computer can
- **factor integers**, so **FACTOR ∈ [[Class BQP|BQP]]**
- find x with gˣ mod p = h, the **discrete logarithm**

**The best known classical algorithms for both are slower than any polynomial.** FACTOR is also in NP (a factor is a certificate), but it isn't known to be in P, and it isn't known (or believed) to be [[NP-complete]].

**Why it matters:** RSA and much of today's public-key cryptography rely on factoring (or discrete logs) being hard. A large enough quantum computer would break them.

> [!question] What does Shor's algorithm do? (Lecture 22, slide 34)
> It **factors integers** (and computes discrete logarithms) in **polynomial time on a quantum computer**.
