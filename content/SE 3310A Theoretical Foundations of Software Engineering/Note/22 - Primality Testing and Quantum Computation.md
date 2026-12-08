---
source: SE3310A_Lecture22_Dec2_PRIMES_and_BQP.pdf
tags: [SE3310A, TheoreticalFoundations, Complexity, BPP, BQP, Quantum]
---

# Lecture 22 — Primality Testing and Quantum Computation

Wednesday, December 2. Lecture 21 introduced BPP. Today: a famous problem in BPP (**testing whether a number is prime**), whether **randomness helps** (BPP against P), and **quantum computation** (BQP). The deck leaves its exercises for class, so the answers here are worked out, not copied from slides.

> [!info]- Slide index — where each section comes from
> | Section of this note | Slides in the deck |
> |---|---|
> | *Outline and recap* | 2 Today · 3 Recall: Lecture 21 |
> | **Primality Testing** | 4 *part divider* |
> | ⤷ `PRIMES` | 5 The Language PRIMES · 6 Exercise: Trial Division · 17 PRIMES Is in BPP and in P |
> | ⤷ `Modular Exponentiation` | 7 Remainders · 8 Exercise: Powers · 13 Exercise: Squaring · 33 Additional Exercise |
> | ⤷ `Fermat Test` | 9 Fermat's Little Theorem · 10 The Fermat Test · 11 Exercise: Run the Test · 12 Exercise: The Number 341 · 14 Exercise: The Number 561 |
> | ⤷ `Miller-Rabin Test` | 15 The Miller–Rabin Test · 16 Exercise: Twenty Rounds · 32 Additional Exercise |
> | **Does Randomness Help?** | 18 *part divider* |
> | ⤷ `BPP versus P` | 19 Is BPP Equal to P? |
> | ⤷ `Polynomial Identity Testing` | 20 Identity Testing |
> | **Quantum Computation** | 21 *part divider* |
> | ⤷ `Qubit` | 22 Qubits · 25 Exercise: Simulation |
> | ⤷ `Class BQP` | 23 The Class BQP · 24 What Is Known 📊 · 30 Known and Open |
> | ⤷ `Shor's Algorithm` | 26 Shor's Algorithm |
> | ⤷ `Grover's Algorithm` | 27 Grover's Algorithm · 28 Exercise: A Trillion Items · 29 Exercise: Grover and SAT |
> | ⤷ True or False | 31 Exercise: True or False |
> | *Review Questions* | 34 Review Questions |
> | **Logistics** | 35 Logistics · 36 Review and Examination |
> | *Summary* | 37 Summary |

## Primality Testing

![[PRIMES]]

![[Modular Exponentiation]]

![[Fermat Test]]

![[Miller-Rabin Test]]

## Does Randomness Help?

![[BPP versus P]]

![[Polynomial Identity Testing]]

## Quantum Computation

![[Qubit]]

![[Class BQP]]

![[Shor's Algorithm]]

![[Grover's Algorithm]]

### True or False

> [!question] Slide 31
> 1. If one Miller–Rabin round says composite, then n is composite.
> 2. One round of the Fermat test is wrong with probability at most 1/3 on every input.
> 3. With Grover's algorithm, searching all 2ⁿ assignments takes polynomial time.
> 4. PRIMES ∈ P.
>
> Answers: **1. True.** *Composite* is never wrong. **2. False.** On the Carmichael number 561 it says prime with probability 4/7. **3. False.** √(2ⁿ) = 2^(n/2), still exponential. **4. True.** AKS, 2002.

## Review Questions

> [!question] Slide 34
> 1. Why is the Fermat test's answer composite always right?
> 2. What does BQP stand for?
> 3. What does Shor's algorithm do?
>
> Answers: **1.** A prime gives aⁿ⁻¹ mod n = 1 for every base (Fermat's little theorem), so any other result proves n isn't prime. **2.** Bounded-error quantum polynomial time. **3.** Factors integers (and finds discrete logarithms) in polynomial time on a quantum computer.

## Logistics

| When | What |
|---|---|
| Thu Dec 3, 11:55 pm | Assignment 5 flexible period ends |
| Fri Dec 4, 12:30 pm, SEB-2200 (tutorial time) | Lecture 23: final exam review, part 1 (Lectures 1–16) |
| Mon Dec 7, 12:30 pm, SEB-2200 | Assignment 5 take-up |
| Wed Dec 9 | Lecture 24: final exam review, part 2 (Lectures 17–22), **online**. Link on Brightspace |
| Sat Dec 19 | **Final examination** |

## Summary

- **PRIMES ∈ BPP:** one Miller–Rabin round is wrong with probability at most 1/4, on every input
- **PRIMES ∈ P** (AKS, 2002). Whether **BPP = P** is open
- **BQP:** bounded-error quantum polynomial time. **P ⊆ BPP ⊆ BQP ⊆ EXP**
- **Shor:** FACTOR ∈ BQP. **Grover:** about √n steps for unordered search

## Notes to Self

- Fermat and Miller–Rabin have **one-sided** error: only "prime" can be wrong
- Quantum ≠ magic: Grover is only a square-root speedup, and no NP-complete problem is known (or believed) to be in BQP
- Final exam Dec 19. Review lectures on Dec 4 (L1–16) and Dec 9 (L17–22, online)
