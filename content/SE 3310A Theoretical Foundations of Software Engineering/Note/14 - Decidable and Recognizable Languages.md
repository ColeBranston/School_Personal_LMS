---
source: SE3310A_Lecture14_Nov4_Decidable_Recognizable.pdf
tags: [SE3310A, TheoreticalFoundations, Computability, Decidability]
---

# Lecture 14 — Decidable and Recognizable Languages

Wednesday, November 4. Lecture 13's two verbs (*recognize*, *decide*) become **two classes of languages**. Then a **closure theorem** (decidable languages are closed under complement) and the **language hierarchy**: the full map of the course so far. The deck leaves its exercises for class, so the answers here are worked out, not copied from slides.

> [!info]- Slide index — where each section comes from
> | Section of this note | Slides in the deck |
> |---|---|
> | *Outline* | 2 Today |
> | *Recall* | 3 Recall: Two Machines · 4 Recognize or Decide |
> | **Two Classes of Languages** | 5 Two Classes of Languages |
> | ⤷ `Turing-recognizable Language` | 5 Definition 1 · 4 Recognize or Decide |
> | ⤷ `Turing-decidable Language` | 5 Definition 2 · 6 Exercise: Undecidable? · 7 Exercise: Containment |
> | **A Closure Theorem** | |
> | ⤷ `Decidable Languages are Closed Under Complement` | 8 Complement Closure · 9 Exercise: Mstop · 10 Exercise: Mwalk · 15 Closure Under Complement |
> | **The Language Hierarchy** | |
> | ⤷ `Language Hierarchy` | 11 The Language Hierarchy 📊 · 12 Exercise: Place Each One · 13 Exercise: Why There? · 17 Next: The Outer Rings 📊 |
> | ⤷ True or False | 14 Exercise: True or False |
> | ⤷ Additional Exercise | 16 Additional Exercise (contains 00) |
> | **Logistics** | 18 Logistics |
> | *Summary* | 19 Summary |

**Recall.** [[Mwalk and Mstop|M_walk recognizes L₁; M_stop decides L₁]] (strings with at least one 1). On 000, M_walk loops and M_stop rejects. See [[Recognizing vs Deciding]].

## Two Classes of Languages

![[Turing-recognizable Language]]

![[Turing-decidable Language]]

## A Closure Theorem

![[Decidable Languages are Closed Under Complement]]

## The Language Hierarchy

![[Language Hierarchy]]

### True or False

> [!question] Slide 14
> 1. Every regular language is decidable.
> 2. Every context-free language is decidable.
> 3. The intersection of two decidable languages is decidable.
> 4. Every recognizable language is decidable.
>
> Answers: **1. True.** Simulate the DFA; it reads each symbol once and stops. **2. True.** A PDA might loop on ε-moves, but some decider always exists (e.g. a grammar in normal form derives a length-n string in a bounded number of steps, so trying them all halts). **3. True.** Run both deciders and accept iff both accept. **4. False.** A_TM is recognizable but undecidable (Lecture 15).

### Additional Exercise

Design a decider for strings over {0, 1} containing 00 (slide 16).

δ(q₀, 0) = (q₁, 0, R) · δ(q₀, 1) = (q₀, 1, R) · δ(q₁, 0) = (q_acc, 0, R) · δ(q₁, 1) = (q₀, 1, R)

- q₁ means "the last symbol was a 0". A second 0 accepts, and a 1 resets to q₀
- At the blank no rule applies, so it rejects. Every run ends within |w| + 1 steps: **a decider**. Lecture 15 writes this exact machine as a [[Machine Description|description]]

## Logistics

| When | What |
|---|---|
| Wed Nov 4, 13:30–14:30, TEB 380 | **Midterm paper review.** Papers stay in the room |
| Fri Nov 6 | **Assignment 4** released |
| Mon Nov 9 | Lecture 15: universal computation and the halting problem |

## Summary

- **Decidable:** some Turing machine always halts with the right verdict
- **Recognizable:** some Turing machine accepts exactly L, and may loop outside L
- Decidable languages are **closed under complement**
- **Regular ⊂ context-free ⊂ decidable ⊂ recognizable ⊂ all languages**

## Notes to Self

- One looping machine never makes a language undecidable. Look for a decider before concluding anything
- Flipping a verdict only works when the verdict always arrives: complement closure needs a **decider**
- Placing a language: give the machine/grammar that puts it in a ring, **and** the impossibility proof that keeps it out of the smaller one
