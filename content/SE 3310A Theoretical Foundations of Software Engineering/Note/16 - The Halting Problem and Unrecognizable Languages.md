---
source: SE3310A_Lecture16_Nov11_Halting_Problem.pdf
tags: [SE3310A, TheoreticalFoundations, Computability, Undecidability, HaltingProblem]
---

# Lecture 16 — The Halting Problem and Unrecognizable Languages

Wednesday, November 11. Three blocks: the **halting problem** (undecidable, by a **reduction** from A_TM), **a language that isn't even recognizable** ($\overline{A_{TM}}$), and **the completed map**, with an example in every region of the language hierarchy. The deck leaves its exercises for class, so the answers here are worked out, not copied from slides.

> [!info]- Slide index — where each section comes from
> | Section of this note | Slides in the deck |
> |---|---|
> | *Outline* | 2 Today |
> | *Recall* | 3 Recall: Lecture 15 |
> | **The Halting Problem** | |
> | ⤷ `Halting Problem` | 4 The Halting Problem · 5 Exercise: In HALT? · 6 Exercise: Recognizable? · 7 If We Could Decide It · 8 The Theorem 📊 · 9 Exercise: Build T · 10 Exercise: Check T · 11 The Conclusion · 12 Exercise: A Direct Proof · 15 Why It Matters · 16 Exercise: A Perfect Checker |
> | ⤷ `Reduction` | 13 The Method: Reduction · 14 Exercise: Unreachable Code · 30 Additional Exercise (REJECT) |
> | **Beyond Recognizable** | 17 *part divider* |
> | ⤷ Recall: Closure | 18 Recall: Closure (table in `Decidable Languages are Closed Under Complement`) |
> | ⤷ `Complement of ATM is Not Recognizable` | 19 Exercise: The Complement · 20 A Stronger Theorem · 21 Exercise: U, Then V · 22 Exercise: Build W · 23 Exercise: Does W Halt? · 24 The Conclusion · 25 Exercise: The Closure Proof · 26 Exercise: Both Recognizable · 27 Exercise: co-HALT |
> | **The Completed Map** | |
> | ⤷ Place Each One | 28 Exercise: Place Each One 📊 (drawn in `Language Hierarchy`) |
> | ⤷ True or False | 29 Exercise: True or False |
> | ⤷ Additional Exercise: ANY | 31 Additional Exercise |
> | **Logistics** | 32 Logistics |
> | *Summary* | 33 Summary |

**Recall (Lecture 15).** The [[Universal Turing Machine|universal machine U]] copies M's outcome exactly: accept, reject or loop. **U recognizes A_TM; no machine decides A_TM** ([[Undecidability of ATM]]).

## The Halting Problem

![[Halting Problem]]

![[Reduction]]

## Beyond Recognizable

**Recall: closure under complement.** Regular: yes (Lecture 6). Decidable: yes (Lecture 14). Recognizable: **no**, proved in this lecture. The table is in [[Decidable Languages are Closed Under Complement]].

![[Complement of ATM is Not Recognizable]]

## The Completed Map

### Place Each One

> [!question] Slide 28: find the innermost ring that contains each language
> | | Language | Innermost ring | Why |
> |---|---|---|---|
> | A | A_TM | Recognizable | U recognizes it; undecidable (L15) |
> | B | HALT | Recognizable | simulate and accept on any halt; undecidable (this lecture) |
> | C | $\overline{A_{TM}}$ | All languages | not recognizable (Theorem 3) |
> | D | $\overline{\text{HALT}}$ | All languages | not recognizable, since HALT would otherwise be decidable |
> | E | {w#w} | Decidable | TM crosses off and always halts; not context-free (L14) |
>
> Every region of the [[Language Hierarchy]] now has a real example.

### True or False

> [!question] Slide 29
> 1. HALT is recognizable.
> 2. Every language is recognizable.
> 3. If L is undecidable, then $\overline{L}$ is not recognizable.
> 4. Some languages about machines are decidable.
>
> Answers: **1. True.** Simulate and accept when M halts. **2. False.** $\overline{A_{TM}}$ is not. **3. False** as stated, since it needs L recognizable too. Example: let L = $\overline{A_{TM}}$. It's undecidable, but its complement A_TM *is* recognizable. (What is true: if L is recognizable and undecidable, then $\overline{L}$ is not recognizable.) **4. True.** A_DFA (Lecture 15), or {⟨M⟩ : M has at most 5 states}.

### Additional Exercise: ANY

> [!question] Slide 31: ANY = {⟨M⟩ : M accepts at least one string}. Is ANY recognizable?
> Answer: **Yes, by dovetailing.** Running M on the first string could loop forever, so don't. Instead, for k = 1, 2, 3, …, run M for k steps on each of the first k strings (in shortlex order), and accept as soon as any run accepts. If M accepts some string s within t steps, the round k ≥ max(t, position of s) finds it. (ANY is not decidable, but that's beyond this lecture.)

## Logistics

| When | What |
|---|---|
| Mon Nov 16 | Lecture 17: running time and big-O notation |
| Tue Nov 17 | **Assignment 4 due** |

## Summary

- **HALT is undecidable:** a decider for it would decide A_TM
- A **reduction** shows a new language is undecidable by way of a known one
- **$\overline{A_{TM}}$ is not recognizable**, so recognizable languages are not closed under complement
- Every region of the language hierarchy now has a real example

## Notes to Self

- Reduction direction: assume a decider for the **new** language and build one for the **known** undecidable language
- When two searches might each run forever, **alternate their steps** (dovetail). Never run one to completion first
- L decidable ⟺ L and $\overline{L}$ both recognizable. That's the quickest way to show a complement is unrecognizable
