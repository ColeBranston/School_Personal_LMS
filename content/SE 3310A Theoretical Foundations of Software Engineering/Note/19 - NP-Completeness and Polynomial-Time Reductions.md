---
source: SE3310A_Lecture19_Nov23_NP_Completeness.pdf
tags: [SE3310A, TheoreticalFoundations, Complexity, NP, NPComplete]
---

# Lecture 19 — NP-Completeness and Polynomial-Time Reductions

Monday, November 23. Three blocks: **FACTOR** (a problem in NP), **polynomial-time reductions**, and **NP-completeness with the Cook–Levin theorem**. The deck leaves its exercises for class, so the answers here are worked out, not copied from slides.

> [!info]- Slide index — where each section comes from
> | Section of this note | Slides in the deck |
> |---|---|
> | *Outline and recap* | 2 Today · 3 Recall: Lecture 18 · 4 True or False |
> | **FACTOR: A Problem in NP** | 5 *part divider* · 6 Factoring · 7 By Hand |
> | ⤷ `FACTOR` | 8 FACTOR as a Language · 9 In FACTOR? · 10 Find the Factor · 11 A Verifier · 12 Certificates · 13 Input Length · 14 Trial Division · 15 Factoring in Practice · 16 Shor's Algorithm |
> | **Polynomial-Time Reductions** | 17 *part divider* · 18 A Question about NP · 19 One Problem via Another 📊 · 20 PAL via EQUAL |
> | ⤷ `3COLOR to 4COLOR Reduction` | 21 Using 4COLOR · 22 One Direction · 23 The Other Way · 24 No New Vertex · 25 The Extra Work · 26 One More Color · 30 Two Colors |
> | ⤷ `Polynomial-time Reduction` | 27 Polynomial-Time Reduction · 28 Why Polynomial? · 29 What Follows? · 31 Chaining |
> | **NP-Completeness** | 32 *part divider* |
> | ⤷ `NP-complete` | 33 NP-Complete · 34 The Picture · 35 A Fast Solver · 36 If P ≠ NP |
> | ⤷ `SAT` | 37 CNF · 38 CNF or Not? · 39 Clauses · 40 Satisfying Assignments · 41 SAT · 42 SAT Is in NP · 43 Brute Force · 44 SAT in Practice · 45 Packages |
> | ⤷ `Cook-Levin Theorem` | 46 The Cook–Levin Theorem · 47 The Idea of the Proof · 48 The Table Size · 49 Why It Matters |
> | ⤷ Proving a Problem NP-Complete | 50 Which Direction? · 51 4COLOR · 52 Writing the Reduction · 58 Spot the Problem |
> | ⤷ `SAT to 3SAT Reduction` | 53 3SAT · 54 Split a Clause · 55 Why It Works · 56 Other Lengths · 57 3SAT Is NP-Complete |
> | *Exercises and review* | 59 True or False · 60–61 Additional Exercises · 62 Review Questions · 64 Summary |

## FACTOR: A Problem in NP

Every integer n > 1 is a product of primes in exactly one way. **Multiplying is easy; factoring seems hard.** By hand: 19 · 23 = 437 is quick, but 391 = 17 · 23 takes a search.

![[FACTOR]]

## Polynomial-Time Reductions

**The question:** is there a hardest problem in NP, one at least as hard as every other?

*Solving A with one call to a solver for B (slide 19)*

```mermaid
flowchart LR
    w["w"] --> build["build x from w"]
    subgraph alg["algorithm for A"]
        build -->|x| solver["solver for B"]
        solver --> use["use the answer"]
    end
    use --> ans["yes / no"]
```

If the extra work is polynomial, A is **no harder than B**. Example: decide PAL with one call to EQUAL by reversing w, which is polynomial work.

![[3COLOR to 4COLOR Reduction]]

![[Polynomial-time Reduction]]

> [!question] Slides 28, 29 and 31
> - **Why polynomial?** Otherwise the reduction could solve A itself by brute force and prove nothing about B
> - **4COLOR in n⁵ steps:** then 3COLOR takes about (n + 1)⁵ plus O(n²), still polynomial
> - **If 3COLOR ∉ P:** then 4COLOR ∉ P either
> - **Chaining n² then m³:** m ≤ n², so the total is n² + (n²)³ = **O(n⁶)**

## NP-Completeness

![[NP-complete]]

> [!question] Slides 35 and 36
> - **A polynomial algorithm for one NP-complete B** gives **P = NP**
> - **If P ≠ NP**, no NP-complete problem is in P

![[SAT]]

![[Cook-Levin Theorem]]

### Proving a Problem NP-Complete

```
SATsolve(phi):
  x <- an input for X, built from phi in polynomial time
  return Xsolve(x)
```

Explain two things: ϕ ∈ SAT exactly when x ∈ X, **in both directions**, and building x takes **polynomial time**.

> [!question] Slides 50, 51 and 58
> - **Which direction?** SAT ≤ₚ X. Reduce the known problem to the new one
> - **4COLOR is NP-complete:** it is in NP (certificate: a coloring), and 3COLOR ≤ₚ 4COLOR
> - **Spot the problem:** a "reduction" that tries every assignment, then calls Xsolve on a fixed yes or no input, is always right but takes **2ᵏ steps**, so it does **not** show SAT ≤ₚ X

![[SAT to 3SAT Reduction]]

## Exercises

> [!question] True or false (slide 59)
> 1. Every language in NP reduces to SAT. **True**
> 2. If SAT ∈ P, then P = NP. **True**
> 3. To show X is NP-complete, show X ≤ₚ SAT. **False**, it is SAT ≤ₚ X (and X ∈ NP)
> 4. FACTOR is known to be NP-complete. **False**

> [!question] Additional exercises (slides 60–61)
> - **3COLOR ≤ₚ SAT:** for each vertex v, the clause (r_v ∨ g_v ∨ b_v). For each edge uv, the clauses (¬r_u ∨ ¬r_v), (¬g_u ∨ ¬g_v), (¬b_u ∨ ¬b_v)
> - **Why FACTOR ≤ₚ SAT:** FACTOR ∈ NP, and by Cook–Levin everything in NP reduces to SAT

## Summary

- **FACTOR ∈ NP:** a factor is its own certificate
- **A ≤ₚ B:** decide A with one call to B plus polynomial work
- **NP-complete:** in NP, and every NP language reduces to it
- **Cook–Levin:** SAT is NP-complete. For a new problem, reduce a known one to it
