**PRIMES** = {⟨n⟩ : n is a prime number, written in binary}.

A **composite** number is an integer greater than 1 that is not prime, such as 91 = 7 · 13. **Cryptography needs large random primes, hundreds of digits long.** How can a computer test a 300-digit number?

> [!question] Trial division (Lecture 22, slide 6)
> n has 300 digits. Trial division tries every divisor from 2 up to √n. About how many divisions?
>
> Answer: n ≈ 10³⁰⁰, so √n ≈ **10¹⁵⁰ divisions**. Hopeless. The input is only ~1000 bits long, so this is exponential in the input length.

> [!note] Theorem 2
> **PRIMES ∈ BPP and PRIMES ∈ P.**
> - In BPP: the [[Miller-Rabin Test]]
> - In P: the **AKS test** of Agrawal, Kayal and Saxena (2002), which is never wrong

**In practice Miller–Rabin is used**, because it is much faster. PRIMES was known to be in BPP for **over 20 years** before it was shown to be in P ([[BPP versus P]]).

Tools: [[Modular Exponentiation]] · [[Fermat Test]] · [[Miller-Rabin Test]].
