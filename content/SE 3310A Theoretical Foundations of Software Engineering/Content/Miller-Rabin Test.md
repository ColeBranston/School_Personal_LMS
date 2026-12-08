The **Miller–Rabin test** (Miller 1976, Rabin 1980) is a sharper version of the [[Fermat Test]] with a random base:
- **n prime:** every base passes
- **n odd and composite, Carmichael numbers included:** **at most 1/4** of the bases pass
- Even numbers are checked directly

**On every input: wrong with probability at most 1/4.** Like Fermat, the error is one-sided: *composite* is always right. So **[[PRIMES]] ∈ [[Class BPP|BPP]].**

> [!question] Twenty rounds (Lecture 22, slide 16)
> n is composite; each round picks a new random base. Chance all 20 rounds say prime?
>
> Answer: at most **(1/4)²⁰ = 2⁻⁴⁰ ≈ 9.1 × 10⁻¹³**.

> [!question] Error at most 1/1000 (slide 32, additional)
> Answer: (1/4)ᵏ ≤ 1/1000 needs 4ᵏ ≥ 1000. 4⁵ = 1024, so **5 rounds**.

**In practice** Miller–Rabin is used over the deterministic AKS test, because it's much faster.
