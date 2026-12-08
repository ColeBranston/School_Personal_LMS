---
source: SE 3310a Lecture 13 slides — The Church-Turing Thesis (PDF)
tags: [SE3310A, TheoreticalFoundations, Computability, TuringMachines]
---

# Lecture 13 — The Church-Turing Thesis

Monday, November 2. Two blocks: the **Church-Turing thesis** — what "algorithm" means, and why the Turing machine of Lecture 11 is the formal answer — and **three outcomes, two verbs**: a TM run can accept, reject, or loop forever, and the verbs *recognize* and *decide* split on exactly that point. Wednesday (Lecture 14) completes the picture with the two classes these verbs create and the full language hierarchy.

> [!info]- Slide index — where each section comes from
> | Section of this note | Slides in the deck |
> |---|---|
> | *Outline* | 2 Today's Outline |
> | **Church-Turing Thesis** | 3 *part divider* |
> | ⤷ `Entscheidungsproblem` | 4 Remark: From a Question to a Definition · 6 Remark: Reading the Five Criteria (background line) |
> | ⤷ `Effective Method` | 5 Effective Method · 6 Remark: Reading the Five Criteria · 7–8 Question: Which of These Are Effective Methods? · 55–56 Additional Exercise: Effective or Not |
> | ⤷ `Computable Function` | 9 Definition of an Algorithm · 10 Remark: Two Notions, Side by Side · 11–12 Question: Which Notion Is Which? |
> | ⤷ `Church-Turing Thesis` | 13 Church-Turing Thesis (Definition 1) · 14 Remark: Why a Thesis and Not a Theorem · 15 Remark: The Convergence of Models · 16–17 Question: Why Does Convergence Count as Evidence? · 18 Summary · 19 Remark: The Evidence, and the Consequence · 20–21 Question: What Would Refute the Thesis? · 22–23 Question: Crossing the Bridge, Both Directions · 24 Remark: What the Thesis Licenses |
> | **Decidable vs. Recognizable** | 25 *part divider* |
> | ⤷ `Outcomes of a Turing Machine Run` | 26 Classifying languages · 27 Remark: The Three Outcomes, Drawn · 44 Remark: Loops Are Legitimate, Detecting Them Is Not Obvious · 61–62 Additional Exercise: Why Could a DFA Never Loop? |
> | ⤷ Recall: A Machine That Always Halts | 28 Recall: A Machine That Always Halts · 29–30 Question: Three Runs, Three Verdicts? |
> | ⤷ `Mwalk and Mstop` | 31 A Machine Built to Loop · 32 Run of M_walk on 001 · 33 Run of M_walk on 000 · 34–35 Question: What Is M_walk's Relationship to L₁? · 36 The Halting Variant · 37 Remark: A Property of Machines, a Property of Languages |
> | ⤷ `Recognizing vs Deciding` | 38 Recognizing vs. Deciding · 39 Remark: Reading the Two Definitions · 40–41 Question: Three Machines, Two Verbs · 42–43 Question: Is Every Decider Also a Recognizer? · 57–58 Additional Exercise: Two Machine Descriptions (M_B) · 59–60 Additional Exercise: The Classical Names |
> | ⤷ The Machine That Always Loops | 45–46 Question: The Machine That Always Loops |
> | ⤷ Design a Decider | 47–48 Question: Design a Decider |
> | ⤷ A Decider Strategy for Equal Counts | 49–50 Question: A Decider Strategy for Equal Counts |
> | ⤷ True or False | 51–52 Question: True or False, Set 1 · 53–54 Question: True or False, Set 2 |
> | ⤷ Two Machine Descriptions | 57–58 Additional Exercise: Two Machine Descriptions (M_A) |
> | *Review Questions* | 63–64 Review Questions |
> | **Logistics** | 65 Logistics |
> | *Summary* | 66 Summary |

## Church-Turing Thesis

![[Entscheidungsproblem]]

![[Effective Method]]

![[Computable Function]]

![[Church-Turing Thesis]]

## Decidable vs. Recognizable

![[Outcomes of a Turing Machine Run]]

### Recall: A Machine That Always Halts

Lecture 11's [[TM for 0n1n|{0ⁿ1ⁿ} machine]]: every pass crosses off one 0 (as X) and one 1 (as Y), so the number of passes is bounded by the input length — every run halts.

| Input | Outcome | Why |
|---|---|---|
| 0011 | accept and halt | two passes cross 0011 down to XXYY, then q₃ walks to the blank and enters q_acc |
| 001 | reject and halt | after the first pass the second 0 is crossed; q₁ walks right looking for a 1 and meets the blank, where no transition applies |
| ε | accept and halt | q₀ reads the blank immediately and enters q_acc; ε = 0⁰1⁰ belongs to the language |

On this machine, outcome 3 never occurs, on any input.

![[Mwalk and Mstop]]

![[Recognizing vs Deciding]]

### The Machine That Always Loops

Let M_∞ loop on every input — e.g. its only rule is δ(q₀, a) = (q₀, a, R) for every tape symbol a.
1. **Which language does it recognize?** ∅. Recognizing requires accepting every member, and ∅ has none; M_∞ accepts nothing, so no stray acceptances occur
2. **Does it decide ∅?** No — deciding requires halting on every input, and M_∞ halts on none
3. **Is ∅ decidable?** Yes: the machine with no transitions at all halts and rejects every input immediately. Once more — the language is fine; one particular machine for it is poor

### Design a Decider

Σ = {0, 1}: decide the strings ending in 1. **Walk to the end, step back once, look.**

δ(q₀, 0) = (q₀, 0, R) · δ(q₀, 1) = (q₀, 1, R) · δ(q₀, ⊔) = (q₁, ⊔, L) · δ(q₁, 1) = (q_acc, 1, R)

- q₀ crosses the input; at the blank, q₁ steps left onto the last symbol. A 1 there is accepted; at a 0 (or, for ε, a blank) no transition applies and the machine halts and rejects
- Every run ends within |w| + 2 steps: a decider (verified by simulation on all strings up to length 10). Same design as Lecture 11's end-checker

### A Decider Strategy for Equal Counts

L = {w ∈ {0,1}\* : w has equally many 0s and 1s} — not regular (Lecture 7). A [[Crossing-off Strategy]], **one pair per pass**:
1. Scan from the left for an uncrossed 0; cross it (write X). If none is found, scan once more for an uncrossed 1: if there is one, reject; if not, accept
2. Return to the left end, scan for an uncrossed 1; cross it. If none exists, reject — a 0 was crossed with no 1 to pair it
3. Repeat

Each full pass crosses two symbols, so there are at most |w|/2 + 1 passes: **every run halts**. Acceptance happens exactly when the 0s and 1s pair off perfectly.

### True or False

> [!question] Set 1
> 1. Every decidable language is recognizable.
> 2. If M recognizes L, then M halts on every string in L.
> 3. If M recognizes L, then M halts on every input.
> 4. L is decidable exactly when some TM that halts on every input accepts exactly L.
>
> Answers — **1. True:** the decider meets every demand of recognizing. **2. True:** members must be accepted, and accepting is a way of halting. **3. False:** outside L, looping is permitted — M_walk is the standing example. **4. True:** that is the definition of deciding, phrased through the decider.

> [!question] Set 2
> 1. If some machine for L loops on some input, then L is undecidable.
> 2. Every finite language is decidable.
> 3. If L is recognizable, then every TM accepting exactly L loops somewhere.
> 4. The same language can be recognized by one machine and decided by a different one.
>
> Answers — **1. False:** undecidability is a claim about *all* machines. One poor machine proves nothing; L₁ has M_walk and is decidable all the same. **2. True:** hard-code the members — comparing the input against a fixed finite list takes finitely many steps and always ends. **3. False:** a decider may exist alongside the looping machines, as M_stop does for L₁. **4. True:** M_walk and M_stop are today's pair.

### Two Machine Descriptions

- **M_A**, on input w: run the {0ⁿ1ⁿ} machine on w and copy its verdict. **Decides** — the inner machine halts on every input, so M_A does too
- **M_B** (unbounded search for a witness k) only **recognizes** — see the unbounded-search tip in [[Recognizing vs Deciding]]

> [!question] Review Questions
> 1. State the Church-Turing thesis in one sentence.
> 2. Why is it a thesis rather than a theorem, and what single discovery would refute it?
> 3. Define: M recognizes L; M decides L. Where exactly do the definitions differ?
> 4. What does the pair M_walk, M_stop demonstrate about machines versus languages?
>
> Answers — **1.** Every effectively calculable function is computable by a Turing machine. **2.** One side of the statement is informal, so proof is impossible in principle; a buildable device computing a function beyond every TM would refute it. **3.** Both accept exactly the members; on non-members a recognizer may reject or loop, a decider must halt and reject. **4.** One language can have both a looping machine and a decider: *recognize* and *decide* describe machines, while *recognizable* and *decidable* describe languages.

## Logistics

| When | What |
|---|---|
| Wed Nov 4 | Lecture 14: the two classes as a map — Turing-recognizable and Turing-decidable languages, a closure theorem, and the full language hierarchy |
| Mon Nov 9 | Lecture 15: universal computation and the halting problem |
| — | **Midterm marks**: marking underway; released on Gradescope with an announcement on Brightspace |

## Summary

- An **effective method**: finitely many steps, always a correct answer, mechanically followable. The **Church-Turing thesis**: effectively calculable = TM-computable — unprovable by nature, refutable in principle, supported by the convergence of every proposed model
- Consequence: "algorithm" means "Turing machine"; **possibility needs one machine, impossibility needs the bridge**
- A TM run has three possible outcomes: accept, reject, or loop forever
- **M recognizes L**: accepts exactly the members, may loop outside. **M decides L**: accepts the members, rejects everything else, halts always
- Every decider is a recognizer. One language, many machines: M_walk recognizes L₁, M_stop decides it
- **Next (Lecture 14, Wed Nov 4):** the classes these verbs create, and where every language of the course lives

## Notes to Self

- Watch Brightspace for the **midterm marks** announcement (Gradescope)
- From now on, "algorithm" = Turing machine: to show **decidable**, give a mechanical procedure *and argue every run halts*
- "This machine loops" never shows a language undecidable — undecidability is about **all** machines
- Unbounded search with no bound on the witness ⇒ recognizer, not (yet) decider
