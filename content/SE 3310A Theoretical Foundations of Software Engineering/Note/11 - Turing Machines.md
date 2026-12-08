---
source: SE 3310a Lecture 11 slides — Turing Machines (PDF)
tags: [SE3310A, TheoreticalFoundations, Automata, TuringMachines]
---

# Lecture 11 — Turing Machines

Monday, October 26. The final machine model: a finite control with unrestricted, rewritable memory — and with it the full power of computation. Four blocks: the Turing machine itself; warm-up designs and the classic machine for {0ⁿ1ⁿ}; the copy language, which defeated every machine so far, falling to the tape; and related languages, including multiplication posed as a language. All new material — nothing from today is on the midterm.

> [!info]- Slide index — where each section comes from
> | Section of this note | Slides in the deck |
> |---|---|
> | *Outline* | 2 Today's Outline |
> | **Turing Machines** | 3 *part divider* |
> | ⤷ `Turing Machine` | 4 Introduction · 5 Remark: The Last Ring of the Map · 6 Turing Machine Components · 7 Remark: What Changed Since the PDA · 8 Turing Machine · 9–10 Question: Three New Abilities · 12 Remark: Reading the Four Snapshots (last bullet) · 13 Turing Machine Definition · 14 Remark: Three Familiar Allowances · 15 Turing Machine Definition (Definition 1) · 16 Remark: Reading the Definition · 17–18 Question: Reading the Definition · 23 Remark: The Old Machines Are Still Here · 43 Remark: Reading the Diagram (label convention) |
> | ⤷ Warm-up Machines | 11 Turing Machine Example · 12 Remark: Reading the Four Snapshots · 19–20 Exercise: The Eraser, Formalized · 21–22 Exercise: A First Design · 24–25 Exercise: A Machine That Writes · 26–27 Exercise: Deciding by Looking at the End |
> | **{0ⁿ1ⁿ} Without a Delimiter** | |
> | ⤷ `TM for 0n1n` | 28–29 Exercise: {0ⁿ1ⁿ} Without a Delimiter · 30 The {0ⁿ1ⁿ} Machine 📊 · 31–32 Exercise: Tracing 0011 · 33–34 Exercise: Four Rejections · 35 Remark: One Language, Three Verdicts |
> | **The Copy Language** | |
> | ⤷ `TM for the Copy Language` | 36 Example 1: String-copy language · 37 Remark: Why This Language · 38 Example 1: Solution Strategy · 40 Example 1: Computation flow · 41 Remark: Reading the Table · 42 The Machine, in Full 📊 · 43 Remark: Reading the Diagram · 44–45 Exercise: Tracing 01#01 · 46–47 Exercise: Two More Runs · 48–49 Exercise: Five More Inputs |
> | ⤷ `Crossing-off Strategy` | 39 Remark: The Tape as a Scratchpad · 50 Remark: What Made It Work · 52 Remark: The Same Strategy, Stretched |
> | **Related Languages and Arithmetic** | 51 Related Languages · 53–54 Exercise: A Strategy for {aⁱbⁱcⁱ} · 55 Example 2: Multiplication · 56 Remark: Computing as Recognizing · 57–58 Question: A Strategy for Multiplication · 59–60 Additional Exercise: A Palindrome Checker · 61–62 Additional Exercise: Unary Addition |
> | *Review Questions* | 63–64 Review Questions |
> | **This Week** | 65 This Week |
> | *Summary and Next Steps* | 66 Summary and Next Steps |

## Turing Machines

![[Turing Machine]]

### Warm-up Machines

Throughout: tape head in brackets, — = no transition (reject), q_acc ∈ F.

**The eraser** — erase the last symbol of a nonempty input over {a, b} and accept. The four snapshots on input ab: steps 1–2 only read and move right; step 3 finds ⊔ and moves left; step 4 writes ⊔ over the b and halts. The machine *transforms* the tape — the input minus its last symbol.

| δ | a | b | ⊔ |
|---|---|---|---|
| q₀ (scan right) | (q₀, a, R) | (q₀, b, R) | (q₁, ⊔, L) |
| q₁ (step back, erase) | (q_acc, ⊔, L) | (q_acc, ⊔, L) | — |

| state | tape |
|---|---|
| q₀ | [a] b ⊔ |
| q₀ | a [b] ⊔ |
| q₀ | a b [⊔] |
| q₁ | a [b] ⊔ |
| q_acc | [a] ⊔ ⊔ |

On ε the machine moves left from the blank start cell, reads ⊔ in q₁, and has no move: reject — correct, the empty string has no last symbol.

**A first design** — decide {w ∈ {0,1}\* : |w| is even}. Two states walking right and counting parity:

| δ | 0 | 1 | ⊔ |
|---|---|---|---|
| e (even so far) | (o, 0, R) | (o, 1, R) | (q_acc, ⊔, R) |
| o (odd so far) | (e, 0, R) | (e, 1, R) | — |

Never writes, never moves left — a **DFA in Turing-machine clothing**.

**A machine that writes** — append a 1 to the input and accept (acceptance just marks completion):

| δ | 0 | 1 | ⊔ |
|---|---|---|---|
| w | (w, 0, R) | (w, 1, R) | (q_acc, 1, R) |

The only write happens at the blank: 01 leaves the tape holding 011. The blank acted as the end-of-input detector.

**Deciding by looking at the end** — decide {w ∈ {a,b}\* : w ends in b}. Walk right to the blank, step back once, look:

| δ | a | b | ⊔ |
|---|---|---|---|
| s | (s, a, R) | (s, b, R) | (k, ⊔, L) |
| k | — | (q_acc, b, L) | — |

In k the head sits on the last symbol: b accepts; a has no move and rejects; ε puts k on a blank, also rejecting. A DFA decides this while reading forward (Lecture 3); the TM can afford to go look. Two styles, same language.

## {0ⁿ1ⁿ} Without a Delimiter

![[TM for 0n1n]]

## The Copy Language

![[TM for the Copy Language]]

![[Crossing-off Strategy]]

## Related Languages and Arithmetic

**Arbitrary copies** — L = {w#w#w#…}: the identical zig-zag, one matching pass per copy. Any fixed number of copies works.

**{aⁱbⁱcⁱ}** — proved beyond every grammar and pushdown machine ([[Non-context-freeness of anbncn]]). One round crosses one of each:
1. Cross the leftmost a; walk right to the leftmost uncrossed b, cross it; continue to the leftmost uncrossed c, cross it; walk back
2. Repeat until the as are exhausted
3. Audit left to right: only crossed symbols may remain before the blank. Accept

Letters out of order die exactly as in [[TM for 0n1n]]: the scan states have no transition for a letter met too early or too late. One tape, three synchronized blocks — what no stack could do.

**Multiplication** — L = {aⁱbʲcᵏ : ij = k and i, j, k ≥ 1} (course text, Example 3.11).
- **Computing as recognizing:** the machine doesn't output i · j; it's handed aⁱbʲcᵏ and asked whether i · j = k. Arithmetic, posed as language membership ([[Decision Problem]]) — the recurring move of the course: to study a computation, study the language of its correct instances
- **Unary representation:** n is written as n repetitions of one symbol. Wasteful, but it keeps the machine readable

Strategy — two nested loops written with tape markings (i · j means "j, taken i times"):
1. **Outer loop:** cross out one a
2. **Inner loop:** for each b, mark it and cross out one c. If the cs run out first, reject
3. After the inner loop, **unmark all bs** (they're needed again for the next a), and return to step 1
4. When the as are exhausted: accept iff every c is crossed out — no shortfall, no surplus

Each inner pass consumes exactly j cs and the outer loop runs i times, so exactly i · j cs must exist. The full transition table is in the course text; the strategy is the content.

**Palindromes** — {w ∈ {0,1}\* : w reads the same forwards and backwards}. Compare the two ends, shrinking inward:
1. Read and cross the first uncrossed symbol, remembering it in the state (two rails again)
2. Walk right to the last uncrossed symbol; it must match; cross it and walk back
3. Repeat. Accept when at most one uncrossed symbol remains (an odd middle matches itself)

Lecture 8 proved this non-regular and Lecture 9 recognized it with a guessing PDA ([[PDA for wwR]], even-length case). The tape needs no guess: it can walk to the far end and look.

**Unary addition** — {aⁱbʲcᵏ : i + j = k, i, j, k ≥ 0}. Every a and every b accounts for exactly one c:
1. Cross the leftmost uncrossed a or b; walk right and cross the leftmost uncrossed c; walk back
2. Repeat until no a or b remains
3. Audit: every c must now be crossed. A surviving c (sum too small) or an exhausted c block mid-round (sum too large) rejects

Simpler than multiplication: **no unmarking between rounds**, because each left symbol is spent once.

> [!question] Review Questions
> 1. Name the seven components of a Turing machine. Why does δ read Γ rather than Σ?
> 2. In the {0ⁿ1ⁿ} machine, what do the working symbols X and Y record, and what does the audit state check?
> 3. In the copy-language machine, why are there two parallel rails of states?
> 4. Which single idea let every machine today compare unbounded blocks with finite control?
>
> Answers — **1.** (Q, Σ, Γ, δ, q₀, ⊔, F); the head reads tape cells, which may hold the blank or working symbols — not input symbols. **2.** X marks a matched 0, Y a matched 1; the audit confirms nothing uncrossed survives, which catches wrong counts *and* wrong order. **3.** The finite control carries the one symbol being matched; 0 and 1 need separate carriers. **4.** Crossing out: marking without forgetting, with the tape holding every count.

## This Week

| When | What |
|---|---|
| Wed Oct 28 | Lecture 12: the complete midterm review, the full hour — attempt the assignments again beforehand |
| **Fri Oct 30** | **Midterm**, tutorial hour. One hour, in person, closed book; scope Lectures 1–8 (through CFGs). Nothing from today is on it |
| Mon Nov 2 | Lecture 13: the Church-Turing thesis, and decidable vs. recognizable languages |

## Summary and Next Steps

The Turing machine: finite control, unbounded rewritable tape, the 7-tuple with δ : Q × Γ → Q × Γ × {L, R}, and halting no longer guaranteed. Six machines built or traced — the eraser, the parity walker, the appender, the end-checker, the {0ⁿ1ⁿ} crosser, and the copy-language machine. Strategies sketched for multiple copies, {aⁱbⁱcⁱ}, palindromes, addition and multiplication: crossing out carries them all. **Next (Lecture 13, Mon Nov 2):** the Church-Turing thesis, and decidability.

## Notes to Self

- Course uses the **Linz** definition: tape unbounded both ways, set F, reject = no transition
- Design order: **plan the head's route** → working symbols → transitions → argue every run halts
- Always check ε and the "wrong order" inputs — that's what the audit state is for
