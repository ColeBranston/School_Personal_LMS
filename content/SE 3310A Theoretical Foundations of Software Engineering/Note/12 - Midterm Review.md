---
source: SE3310A_Lecture12_Oct28_Midterm_Review.pdf
tags: [SE3310A, TheoreticalFoundations, Review]
---

# Lecture 12 — Midterm Review

Wednesday, October 28. A one-pass review of **Lectures 1–8**. No new material, but all of it is examinable on the final.

> [!info]- Slide index — where each section comes from
> | Section of this note | Slides in the deck |
> |---|---|
> | **Foundations** | 4 Strings and Languages |
> | **Machines** | 5 DFAs · 6–7 Designing a DFA 📊 · 8 NFAs · 9–10 Tracing an NFA · 11 Subset Construction · 12–13 Exercise 📊 |
> | **Closure Properties** | 14 Closure Properties · 15–16 Closure Reasoning |
> | **Conversions and Regular Expressions** | 17 The Conversion Map · 18 Regular Expressions · 19–20 Writing Expressions · 21–22 Equivalent or Not |
> | **Pumping Lemma** | 23 The Template · 24–25 A Complete Proof |
> | **Context-free Grammars** | 26 CFGs · 27–28 Designing a Grammar · 29–30 From DFA to Grammar |
> | **Most Common Errors** | 31 The Most Common Errors |

## Foundations

- ∅ (no strings) and {ε} (one string) are **different languages**
- Identities: ∅ star = {ε} · L∅ = ∅ · {ε}L = L · a starred language always contains ε

## Machines

- **[[Deterministic Finite Automaton|DFA]]:** exactly one run per input. Accepts ε exactly when the start state is accepting. To design one, ask **what must be remembered** about the prefix: one state per memory value
- **[[Non-deterministic Finite Automaton|NFA]]:** accepts if **some** branch does. Wrong guesses die for free
- **[[Subset Construction]]:** DFA states are sets of NFA states. Build only reachable sets; ∅ is the dead state

*At least two 1s: each state counts the 1s so far (slide 7)*

```mermaid
stateDiagram-v2
    direction LR
    [*] --> z
    z --> z : 0
    z --> o : 1
    o --> o : 0
    o --> t : 1
    t --> t : 0, 1
    note right of t : accepting
```

*Subset construction for "ends in 1" (slide 13)*

```mermaid
stateDiagram-v2
    direction LR
    state "{m0}" as A
    state "{m0, m1} (accepting)" as B
    [*] --> A
    A --> A : 0
    A --> B : 1
    B --> B : 1
    B --> A : 0
```

## Closure Properties

| Operation | Construction |
|---|---|
| Union | new start state with ε-branches to both machines |
| Concatenation | ε-edges from the first machine's accept states into the second |
| Star | ε-loop back, plus a new accepting start |
| Complement | swap accepting states of a **DFA** (never an NFA) |
| Intersection | product machine; accept when both accept |
| Reversal | reverse the edges, swap start and accept |

> [!question] L₁ regular, L₂ not regular (slides 15–16)
> 1. L₁ ∪ L₂: **depends** (L₁ = all strings, or ∅)
> 2. L₁ ∩ L₂: **depends**
> 3. Complement of L₂: **never regular**, or L₂ would be too
> 4. L₂ ∩ a finite language: **always regular**, because it is finite

## Conversions and Regular Expressions

| Conversion | Method |
|---|---|
| NFA → DFA | subset construction (Lecture 5) |
| Regular expression → NFA | structural build-up (Lecture 6) |
| DFA/NFA → regular expression | [[Kleene's Theorem]] (Lecture 6) |
| DFA → CFG | states become variables (Lecture 8); one direction only |

Precedence: star, then concatenation, then union. Test on ε, short members and short non-members.

> [!question] Same language? (slides 21–22)
> 1. `(0*1*)*` and `(0+1)*`: **equal**
> 2. `0*+1*` and `(0+1)*`: **different**, 01 is only in the second
> 3. `(0+1)*1` and `0*1(0+1)*`: **different**, 10 is only in the second

## Pumping Lemma

The adversary owns **p and the split**. You own **s and i**. See [[Pumping Lemma Proof Template]].

> [!example] {aⁿ b aⁿ} is not regular (slide 25)
> Suppose it is, with pumping length p. Choose s = aᵖ b aᵖ. Since |xy| ≤ p, y = aʲ with j ≥ 1, inside the first block. Pumping with i = 2 gives aᵖ⁺ʲ b aᵖ, with unequal sides, so it is not in L. Contradiction.

## Context-free Grammars

Patterns: pairing `A → aAb` · repetition `A → aA | ε` · choice `S → A | B` · concatenation `S → AB`.

> [!example] At least as many as as bs, as first (slide 28)
> `S → aSb | A` and `A → aA | ε`. Pair what must match, then release the extra as.

> [!example] DFA for an even number of as (slide 30)
> `Q0 → aQ1 | bQ0 | ε` and `Q1 → aQ0 | bQ1`. Only the accepting state gets ε.

## Most Common Errors

1. Rejecting **ε** when it belongs to the language
2. Union machines whose halves can be **re-entered mid-string**
3. Regular expressions that **miss an edge case**
4. Pumping proofs that **choose the split**, or a poor s
5. Describing a machine by **paraphrasing its diagram** instead of naming the condition it checks
