---
source: SE3310A_Lecture15_Nov9_Universal_Machines.pdf
tags: [SE3310A, TheoreticalFoundations, Computability, Undecidability, TuringMachines]
---

# Lecture 15 — Universal Machines and Undecidability

Monday, November 9. Three blocks: **Turing completeness** (what it takes for a system to run every algorithm), **machines as input** (descriptions ⟨M⟩ and the universal machine U), and **a language no machine decides** (A_TM, by diagonalization). The deck leaves its exercises for class, so the answers here are worked out, not copied from slides.

> [!info]- Slide index — where each section comes from
> | Section of this note | Slides in the deck |
> |---|---|
> | *Outline* | 2 Today |
> | **Turing Completeness** | 3 *part divider* |
> | ⤷ `Turing Complete` | 4 Recall: The Thesis 📊 · 5 Other Systems 📊 · 6 Turing Complete · 7 Exercise: Turing Complete? · 8 What a Language Needs · 11 Exercise: State B in C · 12 The Translation · 13 Exercise: Mwalk in C · 14 Exercise: No Goto · 15 Exercise: Without Goto · 16 Universal Computation · 17 Exercise: Computer or Not? |
> | ⤷ A Two-State Machine | 9 A Two-State Machine · 10 Exercise: Run It |
> | ⤷ True or False (completeness) | 18 Exercise: True or False |
> | **Machines as Input** | 19 *part divider* |
> | ⤷ A Dilemma | 20 Exercise: A Dilemma |
> | ⤷ `Machine Description` | 21 Machines Are Strings · 22 Exercise: Encode Mwalk · 23 Exercise: Read a Description · 24 Exercise: One Language · 25 Exercise: Any String? · 26 Machine and Input |
> | ⤷ `Universal Turing Machine` | 27 The Universal Machine 📊 · 28 How U Works · 29 Exercise: Run U · 30 Exercise: Three Outcomes · 33 Exercise: U and ATM · 34 Exercise: U on U |
> | ⤷ `Acceptance Problem` | 31 The Acceptance Problem · 32 Exercise: In ATM? |
> | **Is It Decidable?** | 35 *part divider* |
> | ⤷ `Undecidability of ATM` | 36 Exercise: A Step Limit · 37 Exercise: Spot a Repeat · 38 Exercise: Flip the Diagonal · 39 The Theorem · 40 Assume a Decider · 41 Exercise: Own Description · 42 Exercise: Sorting Strings · 43 Listing Every Machine · 44 Exercise: Build D · 45 Exercise: D and the List · 46 Exercise: D's Row · 47 Exercise: D on ⟨D⟩ · 48 The Conclusion · 49 Exercise: The Proof in Code · 50 Exercise: Why Not U? |
> | ⤷ On the Map | 51 On the Map 📊 (drawn in `Language Hierarchy`) |
> | ⤷ True or False (A_TM) | 52 Exercise: True or False |
> | ⤷ Additional Exercises: A_DFA | 53 Additional Exercise · 54 Additional Exercise |
> | *Review Questions* | 55 Review Questions |
> | **Logistics** | 56 Logistics |
> | *Summary* | 57 Summary |

## Turing Completeness

![[Turing Complete]]

### A Two-State Machine

Starts in A on a blank tape; H is the accept state (slides 9–10).

| state | read | write | move | next |
|---|---|---|---|---|
| A | ⊔ | 1 | R | B |
| A | 1 | 1 | L | B |
| B | ⊔ | 1 | L | A |
| B | 1 | 1 | R | H |

> [!question] Run it: how many steps until H? How many 1s at the end?
> | step | state before | reads | does |
> |---|---|---|---|
> | 1 | A | ⊔ | write 1, R → B |
> | 2 | B | ⊔ | write 1, L → A |
> | 3 | A | 1 | write 1, L → B |
> | 4 | B | ⊔ | write 1, L → A |
> | 5 | A | ⊔ | write 1, R → B |
> | 6 | B | 1 | write 1, R → H |
>
> **6 steps, four 1s** on the tape (1111). It's the two-state "busy beaver": the longest-running two-state machine that halts.

### True or False (completeness)

> [!question] Slide 18
> 1. A Turing complete system can run every algorithm.
> 2. Testing a language on 100 programs proves it Turing complete.
> 3. A language with no loops, jumps, or recursion can be Turing complete.
> 4. A pushdown automaton is Turing complete.
>
> Answers: **1. True**, given the [[Church-Turing Thesis]]. **2. False.** Completeness means simulating *every* TM; you show it with a general translation (like TM → C), not with examples. **3. False.** Every run is bounded by the program's length. **4. False.** It can't simulate the {aⁱbⁱcⁱ} machine.

## Machines as Input

### A Dilemma

> [!question] Slide 20: mark each statement True or False
> 1. The sky is blue. 2. 1 + 1 = 3. 3. You will mark this question False.
>
> 1 is true and 2 is false, but **3 has no consistent answer**. Mark it False and it becomes true; mark it True and it becomes false. **Self-reference** creates the contradiction, and the undecidability proof below uses the same move: run a machine on its own description.

![[Machine Description]]

![[Universal Turing Machine]]

![[Acceptance Problem]]

## Is It Decidable?

![[Undecidability of ATM]]

### On the Map

A_TM is the first language placed in the **recognizable, not decidable** ring: recognizable by U, not decidable. The "not even recognizable" region gets its example in Lecture 16. The full drawing is in [[Language Hierarchy]].

### True or False (A_TM)

> [!question] Slide 52
> 1. A_TM is recognizable.
> 2. U decides A_TM.
> 3. If M loops on w, then ⟨M, w⟩ ∉ A_TM.
> 4. For one fixed pair M, w, no machine can give the right answer.
>
> Answers: **1. True**, by U. **2. False.** U loops whenever M loops. **3. True.** Looping isn't accepting. **4. False.** For one fixed pair, either "always accept" or "always reject" is right; we just may not know which. Undecidability means no *single* machine answers correctly for *all* pairs.

### Additional Exercises: A_DFA

> [!question] Is A_DFA decidable? (slide 53)
> A_DFA = {⟨B, w⟩ : B is a deterministic finite automaton that accepts w}
>
> Answer: **Yes.** Simulate B on w. A DFA reads one symbol per step and can't loop, so the simulation ends after |w| steps; then check whether the final state is accepting. Some languages about machines are decidable.

> [!question] Try the diagonal proof on A_DFA (slide 54). Where does it break?
> Answer: at **"D is on the list."** List the DFAs B₁, B₂, … and build D to flip the diagonal. D is easy to build, but it is a *Turing machine* (it simulates DFAs), not a DFA, so it doesn't have to appear in the list of DFAs and there's no contradiction. The A_TM proof works because the list contains *every TM*, including D.

## Review Questions

> [!question] Slide 55
> 1. What does Turing complete mean?
> 2. What does U do if M loops on w?
> 3. Why can a decider for A_TM not exist?
>
> Answers: **1.** The system can simulate every Turing machine, so (by the thesis) it can run every algorithm. **2.** It loops too, so U recognizes A_TM but doesn't decide it. **3.** From a decider H, build D that does the opposite of what M does on ⟨M⟩. Then D on ⟨D⟩ accepts iff it doesn't accept, a contradiction, so H can't exist.

## Logistics

| When | What |
|---|---|
| Wed Nov 11 | Lecture 16: the halting problem, and a language that is not recognizable |
| Tue Nov 17 | **Assignment 4 due** |

## Summary

- **Turing complete:** can simulate every Turing machine, so can run every algorithm
- A machine can be written as a string ⟨M⟩
- The universal machine **U** simulates M on w, and **recognizes A_TM**
- **A_TM is undecidable:** no machine decides it, and so no algorithm does

## Notes to Self

- To show a system **is** Turing complete, give a general translation from TMs. To show it **isn't**, find one machine it can't simulate
- U's weakness: it inherits M's loops. A decider must answer even when M runs forever
- Diagonalization recipe: list everything → build the opposite of the diagonal → ask where the new thing sits on the list
- The step limit fails because accepting can happen late. The repeat detector fails because looping need not repeat
