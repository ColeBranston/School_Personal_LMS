---
source: SE3310A_Lecture17_Nov16_Time_Complexity.pdf
tags: [SE3310A, TheoreticalFoundations, Complexity, BigO, Nondeterminism]
---

# Lecture 17 — Running Time, Big-O, and Nondeterministic Time

Monday, November 16. Lectures 13–16 asked *what* can be computed. Every region of the map now has an example, so from here on the course stays inside the **decidable** ring and asks **how fast**. Three blocks: **running time** (counting steps), **growth rates** (Big-O, and the classes P and EXP), and **nondeterministic time** (NTMs and NP). The deck leaves its exercises for class, so the answers here are worked out, not copied from slides.

> [!info]- Slide index — where each section comes from
> | Section of this note | Slides in the deck |
> |---|---|
> | *Outline* | 2 Today · 3 Recall: The Map |
> | **Running Time** | 4 *part divider* |
> | ⤷ `SUBSET-SUM` | 5 A Decidable Problem · 6 Exercise: Try Them All |
> | ⤷ `Running Time` | 7 Measuring Cost · 8 Exercise: Count the Steps · 9 Running Time · 10 Exercise: Timing Mstop · 11 Exercise: Timing Mwalk |
> | ⤷ `TM for Palindromes` | 12 Palindromes · 13 The Palindrome Machine 📊 · 14 Exercise: Run the Machine · 15 Exercise: One Round · 16 Exercise: Total Steps · 17 Exercise: Double the Input |
> | **Growth Rates** | 18 *part divider* |
> | ⤷ `Big-O Notation` | 19 Why Not Exact Counts? · 20 Big-O · 21 Big-O, Pictured · 22 A Proof · 23 Exercise: Find c and n0 · 24 Exercise: Prove It · 25 Exercise: True or False · 26 Exercise: Simplify · 27 Exercise: Order by Growth · 28 Common Running Times · 29 Exercise: Count the Loops · 30 Exercise: Which Is Faster? · 59 Additional Exercise (2²ⁿ, 2ⁿ⁺¹⁰) |
> | ⤷ `DTIME` | 33 Time Complexity Classes · 34 Exercise: Which Classes? |
> | ⤷ `Class P` | 31 Why Growth Matters · 32 Exercise: A Faster Computer · 35 The Class P · 36 Why Polynomial? · 37 Exercise: Polynomial or Not? · 38 Exercise: Composition · 39 Exercise: In P? |
> | ⤷ `Class EXP` | 40 The Class EXP · 41 Exercise: Brute Force |
> | **Nondeterministic Time** | 42 *part divider* |
> | ⤷ `Nondeterministic Turing Machine` | 43 Recall: Branching · 44 Nondeterministic Machines 📊 · 45 Deciding with an NTM · 46 Example: Second-to-Last 📊 · 47 Exercise: The Branches on 0110 · 48 NTM Running Time · 49 Exercise: Timing N |
> | ⤷ `Nondeterministic Time Classes` | 50 Nondeterministic Classes · 51 Guess and Check · 52 Exercise: The Guessing Tree · 53 Exercise: P Inside NP · 54 Exercise: Branches · 55 Removing Nondeterminism · 56 Exercise: Simulate N · 57 The Classes So Far 📊 · 60 Additional Exercise (second-to-last) |
> | ⤷ True or False | 58 Exercise: True or False |
> | *Review Questions* | 61 Review Questions |
> | **Logistics** | 62 Logistics |
> | *Summary* | 63 Summary |

## Running Time

![[SUBSET-SUM]]

![[Running Time]]

![[TM for Palindromes]]

## Growth Rates

![[Big-O Notation]]

> [!question] Additional exercise (slide 59): is 2²ⁿ = O(2ⁿ)? Is 2ⁿ⁺¹⁰ = O(2ⁿ)?
> **2²ⁿ: no.** 2²ⁿ = 4ⁿ, and 4ⁿ / 2ⁿ = 2ⁿ is unbounded. **2ⁿ⁺¹⁰: yes.** 2ⁿ⁺¹⁰ = 1024 · 2ⁿ, so c = 1024. A constant *added* in the exponent is a constant factor; a constant *multiplying* the exponent is not.

![[DTIME]]

![[Class P]]

![[Class EXP]]

## Nondeterministic Time

![[Nondeterministic Turing Machine]]

![[Nondeterministic Time Classes]]

### True or False

> [!question] Slide 58
> 1. If f(n) = O(n²), then f(n) = O(n³).
> 2. An NTM's running time adds up the steps of all its branches.
> 3. If a problem has an exponential-time algorithm, it is not in P.
> 4. Every language in NP is in EXP.
>
> Answers: **1. True.** Big-O is an upper bound, and n² ≤ n³. **2. False.** It's the longest single branch. **3. False.** A slow algorithm doesn't rule out a fast one; PAL can be decided by brute force too. **4. True.** Simulate every branch: NP ⊆ EXP.

## Review Questions

> [!question] Slide 61
> 1. What is the running time of a decider?
> 2. What does f(n) = O(g(n)) mean?
> 3. Why is SUBSET-SUM in NP?
>
> Answers: **1.** f(n) = the largest number of steps on any input of length n (worst case). **2.** There are c > 0 and n₀ with f(n) ≤ c · g(n) for all n ≥ n₀: f grows no faster than g, up to a constant. **3.** An NTM guesses take/leave for each number, then checks the sum. Every branch is polynomial.

## Logistics

| When | What |
|---|---|
| Tue Nov 17 | **Assignment 4 due** |
| Wed Nov 18 | Lecture 18: verifiers, and the P versus NP question |

## Summary

- **Running time:** the most steps on any input of length n
- **f(n) = O(g(n))**: f grows no faster than g, up to a constant
- **P:** polynomial time, deterministic. **NP:** polynomial time, nondeterministic
- **P ⊆ NP ⊆ EXP.** Whether P = NP is open

## Notes to Self

- Decidable ≠ feasible: 2¹⁰⁰ subsets is about 4 × 10¹³ years
- Big-O proofs: **exhibit c and n₀**. Bound every lower-order term by the top term for n ≥ 1
- Simplifying: keep the fastest term, drop constants, drop log bases
- NTM time = **longest branch**, not total work. Simulating deterministically costs up to 2ᵗ branches
