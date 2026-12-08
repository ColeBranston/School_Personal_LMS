---
source: SE3310A_Lecture21_Nov30_Beyond_NP.pdf
tags: [SE3310A, TheoreticalFoundations, Complexity, NPHard, BPP]
---

# Lecture 21 — NP-Hard Problems Beyond NP, and Probabilistic Computation

Monday, November 30. Lecture 20 said some NP-hard problems lie outside NP. Today: both kinds (**A_TM**, an undecidable one, and **optimization problems**), and then **computing with coin flips** (BPP). The deck leaves its exercises for class, so the answers here are worked out, not copied from slides.

> [!info]- Slide index — where each section comes from
> | Section of this note | Slides in the deck |
> |---|---|
> | *Outline and recap* | 2 Today · 3 Recall: Lecture 20 |
> | ⤷ Warm-up True or False | 4 Exercise: True or False |
> | **A_TM Is NP-Hard** | 5 *part divider* |
> | ⤷ `SAT to ATM Reduction` | 6 The Acceptance Problem · 7 A Machine for SAT · 8 SAT Reduces to ATM · 9 Exercise: Both Directions · 10 Exercise: How Long? · 11 Exercise: Running M · 12 Exercise: Why Not Run U? · 13 Exercise: Another Machine · 14 The Theorem · 15 Outside NP 📊 · 16 Exercise: Is SAT Easy Now? · 17 Exercise: Halting Too |
> | **Optimization Problems** | 18 *part divider* |
> | ⤷ `Optimization Problem` | 19 Optimization Problems · 40 Optimization in Practice · 41 Exercise: A Guarantee |
> | ⤷ `Traveling Salesman Problem` | 20 Traveling Salesman · 21 Exercise: A Small Tour · 22 Exercise: Nearest First · 23 Exercise: Start at B · 24 Exercise: Counting Tours · 25 Exercise: Brute Force · 26 Is TSP in NP? · 27 The Decision Version · 28 Exercise: Check a Tour · 29 Exercise: Best Length · 30 Exercise: TSP Is NP-Hard |
> | ⤷ `Knapsack Problem` | 31 The Knapsack Problem · 32 Exercise: Best Items · 33 Exercise: All Selections · 34 Exercise: Best Ratio First · 35 Exercise: One More Unit · 36 Knapsack as a Language · 37 Exercise: In KNAPSACK? · 38 Exercise: SUBSET-SUM · 39 Exercise: About nW Steps · 63 Additional Exercise |
> | **Probabilistic Computation** | 42 *part divider* |
> | ⤷ `Probabilistic Turing Machine` | 43 Coin Flips · 44 Probabilistic Machines · 45 Exercise: Two Coins 📊 |
> | ⤷ `Polynomial Identity Testing` | 46 Same Polynomial? · 47 Exercise: Run the Test · 48 Exercise: Many Variables · 49 Exercise: Wrong Answers · 50 Exercise: Fooled? · 51 Exercise: Too Few Choices · 52 Exercise: Often Better · 56 Exercise: Repeat the Test · 57 Exercise: How Many Runs? · 64 Additional Exercise |
> | ⤷ `Class BPP` | 53 The Class BPP · 54 Exercise: A Better Machine · 55 Exercise: One Coin · 58 Exercise: Majority Vote · 59 Amplification · 60 Exercise: Error 0.4 · 61 P Is Inside BPP 📊 |
> | ⤷ True or False | 62 Exercise: True or False |
> | *Review Questions* | 65 Review Questions |
> | **Logistics** | 66 Logistics · 67 Logistics, Continued |
> | *Summary* | 68 Summary |

> [!question] Warm-up: True or False (slide 4)
> 1. In the graph built from a 3CNF formula, k is the number of variables.
> 2. Whether a graph has a 3-clique can be decided in polynomial time.
> 3. If CLIQUE ∈ P, then P = NP.
> 4. The graph built from a 3CNF formula with m clauses has m vertices.
>
> Answers: **1. False.** k is the number of **clauses**. **2. True.** k = 3 is fixed: try all C(n, 3) = O(n³) triples. **3. True.** CLIQUE is NP-complete. **4. False.** It has **3m** vertices, one per literal.

## A_TM Is NP-Hard

![[SAT to ATM Reduction]]

## Optimization Problems

![[Optimization Problem]]

![[Traveling Salesman Problem]]

![[Knapsack Problem]]

## Probabilistic Computation

![[Probabilistic Turing Machine]]

![[Polynomial Identity Testing]]

![[Class BPP]]

### True or False

> [!question] Slide 62
> 1. The reduction from SAT to A_TM runs M on ⟨ϕ⟩.
> 2. TOUR is in NP.
> 3. The nW-step knapsack method runs in polynomial time.
> 4. After 20 runs of the polynomial test, as above, the error is at most (1/3)²⁰.
>
> Answers: **1. False.** It only writes ⟨M, ⟨ϕ⟩⟩ down; running M could take 2ⁿ steps. **2. True.** The certificate is a tour. **3. False.** W is written in binary, so nW is exponential in the input length. **4. True.** It's wrong only if all 20 independent runs pick a root.

## Review Questions

> [!question] Slide 65
> 1. Why does SAT ≤ₚ A_TM take polynomial time?
> 2. Why is TSP itself not in NP?
> 3. Why does repeating the polynomial test help?
>
> Answers: **1.** It only writes a fixed machine description plus a copy of ϕ. It never runs M. **2.** TSP asks for a tour, not a yes/no answer, so it isn't a language. (And no fast way is known even to check that a tour is shortest.) **3.** The runs are independent, so the chance that *every* run is fooled multiplies: (1/3)ᵏ, falling exponentially.

## Logistics

| When | What |
|---|---|
| Tue Dec 1, 11:55 pm | **Assignment 5 due**, with the usual 48-hour flexible period |
| Wed Dec 2 | Lecture 22: primality testing, and quantum computation |
| Fri Dec 4, 12:30 pm, SEB-2200 (tutorial time) | Lecture 23: final exam review, part 1 (Lectures 1–16) |
| Mon Dec 7, 12:30 pm, SEB-2200 | Assignment 5 take-up |
| Wed Dec 9 | Lecture 24: final exam review, part 2 (Lectures 17–22), **online**. Link on Brightspace |
| Sat Dec 19 | **Final examination** |

## Summary

- **SAT ≤ₚ A_TM**, so A_TM is NP-hard. It is undecidable, so it is **not in NP**
- **TSP** and the **knapsack problem** ask for a best solution. Their decision versions (TOUR, KNAPSACK) are **NP-complete**
- **BPP:** polynomial time, error at most 1/3 on every input. **Repetition shrinks the error**

## Notes to Self

- A reduction's time counts only the work **before** the call: building the instance, never running it
- Optimization → NP-hard but not in NP. Decision version → usually NP-complete. Binary search turns a decider into an optimizer
- BPP's error bound must hold on **every** input, not on average
