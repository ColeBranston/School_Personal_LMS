> [!note] Definition 2 — Turing-decidable
> Some Turing machine decides L. Also called **recursive**.

A **decider** is a [[Turing Machine]] that halts on every input. L is **Turing-decidable** if some decider accepts exactly L. That machine always halts with the right verdict.

> [!question] Undecidable? (Lecture 14, slide 6)
> M_walk accepts exactly L₁ (strings with at least one 1), yet it loops on 000. Is L₁ undecidable?
>
> Answer: **No.** [[Mwalk and Mstop|M_stop]] decides L₁. One looping machine says nothing about the language. Undecidability is a claim about *every* machine for L.

> [!question] Containment (slide 7)
> 1. Is every decidable language recognizable? 2. Is every recognizable language decidable?
>
> Answers: **1. Yes.** A decider meets every demand of recognizing ([[Recognizing vs Deciding]]). **2. No.** [[Acceptance Problem|A_TM]] is recognizable but not decidable ([[Undecidability of ATM|Lecture 15]]), so decidable ⊊ [[Turing-recognizable Language|recognizable]].

**Closure:**
- **Complement:** see [[Decidable Languages are Closed Under Complement]]
- **Intersection:** run both deciders one after the other and accept if both accept. Both halt, so the combination halts
- Every regular and every context-free language is decidable ([[Language Hierarchy]])
