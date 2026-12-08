> [!note] Definition 1 — Verifier (Lecture 18)
> A **verifier** for a language L is an algorithm V such that
> L = {w : V accepts ⟨w, c⟩ for some string c}.
> The string c is a **certificate** for w.

A **polynomial-time verifier** runs in time polynomial in the length of **w**, so the certificate it uses has to be short too.

**Finding versus checking.** Checking a claimed answer can be much easier than finding one. With S = (31, 14, 47, 22, 38, 9, 26, 17), checking "22 + 38 + 26 + 17 = 103" takes seconds, while finding a subset that sums to 101 takes a search (slides 5–6). A verifier formalizes *checking*.

**Two promises**

| | |
|---|---|
| w ∈ L | **some** certificate c makes V accept ⟨w, c⟩ |
| w ∉ L | **no** certificate does |

**A verifier can be convinced, but never fooled.**

> [!question] A verifier for SUBSET-SUM (slide 9)
> For w = ⟨S, t⟩: what is a certificate? What does V check? How long does it take?
>
> Answer: the certificate is **the subset**, given as positions in S. V checks that each position is valid and used at most once, then that the chosen numbers add up to t. That's **one pass over S plus a sum: polynomial time** (linear in the input, up to arithmetic). See [[SUBSET-SUM]].

> [!question] No certificate (slide 10)
> ⟨(3, 7, 5), 6⟩ is not in SUBSET-SUM. Why does V reject every certificate?
>
> Answer: the possible subset sums are 0, 3, 5, 7, 8, 10, 12 and 15, and **none equals 6**. Every certificate names some subset, so every one fails the sum check. Nothing can fool V.

> [!question] Broken verifiers (slide 11)
> Which promise fails, and on what input?
> 1. **V₁ accepts if the numbers in c add up to t** (without checking that they come from S). The **"never fooled"** promise fails: on ⟨(3, 7, 5), 6⟩, the certificate c = (6) is accepted although the pair is not in the language
> 2. **V₂ checks everything, but allows at most two numbers in c.** The **"can be convinced"** promise fails: ⟨(1, 2, 3), 6⟩ is in the language (1 + 2 + 3), but the only witness has three numbers, so V₂ rejects every certificate

Verifiers give the second definition of NP: [[NP via Verifiers]].
