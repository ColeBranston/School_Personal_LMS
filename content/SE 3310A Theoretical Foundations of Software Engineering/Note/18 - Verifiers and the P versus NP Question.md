---
source: SE3310A_Lecture18_Nov18_P_versus_NP.pdf
tags: [SE3310A, TheoreticalFoundations, Complexity, NP, PvsNP]
---

# Lecture 18 — Verifiers and the P versus NP Question

Wednesday, November 18. Lecture 17 defined NP through NTMs that guess and then check. Today defines it through **checking alone**. Three blocks: **finding versus checking**, **verifiers and NP** (with 3COLOR as a second example), and **the P versus NP question**. The deck leaves its exercises for class, so the answers here are worked out, not copied from slides.

> [!info]- Slide index — where each section comes from
> | Section of this note | Slides in the deck |
> |---|---|
> | *Outline* | 2 Today · 3 Recall: Lecture 17 |
> | **Finding versus Checking** | 4 *part divider* |
> | ⤷ Check a Claim / Find a Subset | 5 Exercise: Check a Claim · 6 Exercise: Find a Subset |
> | **Verifiers and NP** | |
> | ⤷ `Verifier` | 7 Verifiers · 8 Two Promises · 9 Exercise: A Verifier · 10 Exercise: No Certificate · 11 Exercise: Broken Verifiers |
> | ⤷ `3COLOR` | 12 Graph Coloring 📊 · 13 Exercise: Check a Coloring 📊 · 14 Exercise: Repair It · 15 Exercise: Four Vertices 📊 · 16 Exercise: Exam Timetable 📊 · 33 Additional Exercise (3COLOR ∈ EXP) |
> | ⤷ `NP via Verifiers` | 17 NP Through Verifiers · 18 Two Views, One Class 📊 · 19 Exercise: Back to the Tree · 20 Exercise: Verifier to NTM · 21 Exercise: A Verifier for PAL |
> | **The P versus NP Question** | 22 *part divider* |
> | ⤷ `P versus NP` | 23 Two Kinds of Easy · 24 The Question 📊 · 25 Exercise: Which Side? · 26 The Million-Dollar Question · 27 If P = NP · 28 Exercise: Decide, Then Find · 29 If P ≠ NP · 30 Exercise: In NP? |
> | ⤷ True or False | 31 Exercise: True or False |
> | ⤷ Additional Exercise: HAMPATH | 32 Additional Exercise |
> | *Review Questions* | 34 Review Questions |
> | **Logistics** | 35 Logistics |
> | *Summary* | 36 Summary |

## Finding versus Checking

S = (31, 14, 47, 22, 38, 9, 26, 17).

> [!question] Check a claim (slide 5)
> 1. Some numbers in S add up to 103: 22 + 38 + 26 + 17. **True.** 22 + 38 = 60, + 26 = 86, + 17 = 103 ✓
> 2. Some numbers in S add up to 100: 31 + 47 + 17. **This certificate fails:** 31 + 47 + 17 = 95. (The claim may still be true, e.g. 47 + 22 + 31 = 100, but *this* certificate doesn't show it)

> [!question] Find a subset (slide 6)
> Find numbers in S that add up to 101.
>
> One answer: **31 + 14 + 47 + 9 = 101.** Finding it took a search; checking it takes four additions.
>
> **Checking took seconds. Finding took a search.**

## Verifiers and NP

![[Verifier]]

![[3COLOR]]

![[NP via Verifiers]]

## The P versus NP Question

![[P versus NP]]

### True or False

> [!question] Slide 31
> 1. If P = NP, then SUBSET-SUM can be decided in polynomial time.
> 2. Checking a certificate for SUBSET-SUM takes exponential time.
> 3. It is known that P ≠ NP.
> 4. When w ∉ L, a verifier rejects every certificate.
>
> Answers: **1. True.** SUBSET-SUM ∈ NP = P. **2. False.** One pass and a sum is polynomial. **3. False.** It's open; most researchers *believe* it. **4. True.** That's the "never fooled" promise.

### Additional Exercise: HAMPATH

> [!question] Slide 32: does a graph have a path that visits every vertex exactly once? Give a certificate and a polynomial-time verifier.
> **Certificate:** the vertices in path order, v₁, v₂, …, vₖ. **Verifier:** check that every vertex appears exactly once (k = number of vertices, no repeats) and that each consecutive pair vᵢ–vᵢ₊₁ is an edge. That's O(k²) with a simple scan, so polynomial and **HAMPATH ∈ NP**.

## Review Questions

> [!question] Slide 34
> 1. What is a certificate?
> 2. What is NP, in terms of verifiers?
> 3. Why is P ⊆ NP?
>
> Answers: **1.** A string c that convinces a verifier V that w ∈ L. Some c exists exactly when w ∈ L, and it's what an NTM would have guessed. **2.** The languages with a polynomial-time verifier. **3.** A polynomial decider is a verifier that ignores the certificate. (Equivalently, a deterministic TM is an NTM with no choices.)

## Logistics

| When | What |
|---|---|
| Fri Nov 20 (tutorial) | **Assignment 4 taken up. Assignment 5 released** |
| Mon Nov 23 | Lecture 19: NP-completeness and polynomial-time reductions |

## Summary

- A **verifier** checks a certificate. **NP:** the languages with polynomial-time verifiers
- Guessing a certificate (an NTM) and checking one (a verifier) give the same NP
- **P ⊆ NP.** Whether P = NP is open, with a million-dollar prize

## Notes to Self

- For "is X in NP?": name the **certificate**, then say what V checks and why it's polynomial
- Test a verifier against **both** promises: it can be convinced (members) and never fooled (non-members)
- A wrong certificate doesn't mean w ∉ L. Only "no certificate works" does
- Lecture 19 (Nov 23): NP-completeness. Reductions return, now with a polynomial time bound ([[Reduction]])
