---
source: SE3310A_Lecture20_Nov25_NP_Hard.pdf
tags: [SE3310A, TheoreticalFoundations, Complexity, NP, NPComplete]
---

# Lecture 20 — NP-Hard Problems and CLIQUE

Wednesday, November 25. Lecture 19 showed SAT and 3SAT are NP-complete. Today: **NP-hard** problems, the **CLIQUE** problem, and the reduction **3SAT ≤ₚ CLIQUE**, which makes a graph problem NP-complete. The deck leaves its exercises for class, so the answers here are worked out, not copied from slides.

> [!info]- Slide index — where each section comes from
> | Section of this note | Slides in the deck |
> |---|---|
> | *Outline and recap* | 2 Today · 3 Recall: Lecture 19 |
> | **NP-Hard Problems** | 4 *part divider* |
> | ⤷ `Polynomial-time Reduction` | 3 Recall: Lecture 19 · 19 The Plan |
> | ⤷ `NP-hard` | 5 NP-Hard · 7 Exercise: True or False · 8 Beyond NP |
> | ⤷ `NP-complete` | 3 Recall: Lecture 19 · 6 NP-Complete, Again 📊 |
> | **The CLIQUE Problem** | 9 *part divider* |
> | ⤷ `CLIQUE` | 10 Cliques 📊 · 11 Exercise: Largest Clique 📊 · 12 The Language CLIQUE · 13 A Verifier for CLIQUE · 14 Exercise: Certificates · 15 Exercise: Proving No · 16 Exercise: Brute Force |
> | **3SAT ≤ₚ CLIQUE** | 17 *part divider* |
> | ⤷ `3SAT` | 18 Recall: 3SAT |
> | ⤷ `3SAT to CLIQUE Reduction` | 19 The Plan · 20 The Construction · 21 Exercise: Build the Graph 📊 · 22 Exercise: To a Clique 📊 · 23 Exercise: To an Assignment 📊 · 24 Proof: Formula to Clique · 25 Proof: Clique to Formula · 26 Exercise: How Big Is G? · 27 In Pseudocode · 28 The Conclusion · 29 Exercise: True or False · 30 Additional Exercise · 31 Additional Exercise |
> | *Review Questions* | 32 Review Questions |
> | **Logistics** | 33 Logistics |
> | *Summary* | 34 Summary |

## NP-Hard Problems

![[Polynomial-time Reduction]]

![[NP-hard]]

![[NP-complete]]

## The CLIQUE Problem

![[CLIQUE]]

## 3SAT ≤ₚ CLIQUE

![[3SAT]]

![[3SAT to CLIQUE Reduction]]

## Review Questions

> [!question] Slide 32
> 1. When is a language NP-hard?
> 2. What does a verifier for CLIQUE check?
> 3. Why no edges inside a clause?
>
> Answers: **1.** When every language in NP reduces to it in polynomial time (A ≤ₚ B for all A ∈ NP). It need not be in NP. **2.** That the certificate is k *different* vertices of G and every two of them are joined. **3.** So any clique uses at most one vertex per clause. An m-clique then picks **exactly one literal from each clause**, which is what lets it be read back as a satisfying assignment.

## Logistics

| When | What |
|---|---|
| Fri Nov 27 (tutorial) | Practice on polynomial-time reductions |
| Mon Nov 30 | Lecture 21: SAT ≤ₚ A_TM, optimization problems, and BPP |
| Tue Dec 1, 11:55 pm | **Assignment 5 due**, with the usual 48-hour flexible period |
| Sat Dec 19 | **Final examination** |

## Summary

- **NP-hard:** every language in NP reduces to it. **NP-complete:** NP-hard and in NP
- **CLIQUE ∈ NP:** a certificate is the k vertices
- **3SAT ≤ₚ CLIQUE:** one vertex per literal, and k is the number of clauses. So **CLIQUE is NP-complete**

## Notes to Self

- To prove X NP-complete: (1) X ∈ NP with a certificate + verifier, (2) **known NP-complete ≤ₚ X**, with both directions of correctness and a polynomial-time argument
- The reduction never solves anything. It only **builds** the new instance
- Lecture 19 (NP-completeness, Cook–Levin, SAT ≤ₚ 3SAT): [[19 - NP-Completeness and Polynomial-Time Reductions]]
