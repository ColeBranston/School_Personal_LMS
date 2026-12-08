A **Turing machine (TM)** is a finite automaton with a read/write head on an unbounded tape: it can read any cell, overwrite it, and move left or right. It is the course's final machine model — a complete model of computation, with:
- **Full power** — if something can be computed at all, some TM computes it ([[Church-Turing Thesis]])
- **Hard limits** — some problems defeat even a TM: computability and its boundaries, the second half of the course

It completes the last row of the [[Chomsky Hierarchy]]: the recursively enumerable languages are the languages of Turing machines. The sequence DFA → PDA → TM ends here.

**Components**
1. **Tape** — an unbounded row of memory cells. The input starts written on the tape; every cell beyond it holds the blank **⊔** ("empty")
2. **Head** — points at a single cell; reads it, writes it, moves left or right
3. **Control** — a finite automaton that drives the head, with explicit accept states; the TM halts when it reaches one

*Initial tape on input aabb, head on the first cell (slide 8)*

`[a] a b b ⊔ ⊔ ⊔ …`

> [!note] Definition 1 — Turing machine
> A Turing machine is a 7-tuple (Q, Σ, Γ, δ, q₀, ⊔, F):
> 1. **Q** — finite set of states
> 2. **Σ** — input alphabet, not containing the blank ⊔
> 3. **Γ** — tape alphabet, where ⊔ ∈ Γ and Σ ⊆ Γ
> 4. **δ : Q × Γ → Q × Γ × {L, R}** — transition function
> 5. **q₀ ∈ Q** — start state
> 6. **⊔ ∈ Γ** — the blank symbol
> 7. **F ⊆ Q** — set of final/accept states

**Course conventions — Linz, not Sipser.** Chosen to stay consistent with DFAs, NFAs and PDAs. Textbooks differ here, but all variants recognize the same class of languages (statement only):
- The tape is unbounded in **both** directions — no special case at the left edge
- A **set F** of accept states, exactly as before
- **Rejection = no transition** out of the current (state, symbol) — the convention NFAs and PDAs used for dying branches. No explicit reject state

**Reading the definition**
- **One step of δ:** read the cell under the head, then (new state, symbol written back, move L or R). Reading and writing happen in the same step
- **δ consumes Γ, not Σ:** the head reads tape cells, which may hold the blank or any working symbol the machine has written
- **Configuration** — the full snapshot (state, tape contents, head position); same bookkeeping word as [[PDA Configuration]]
- **Deterministic:** at most one move per (state, symbol). No guessing
- **Diagram labels:** a → b, D means *read a, write b, move D*

**What changed since the PDA**

| | [[Pushdown Automaton\|PDA]] (Lecture 9) | Turing machine |
|---|---|---|
| Memory | stack | tape |
| Access | top symbol only | any cell; head moves L and R |
| Writing | push and pop at the top | overwrite any cell |
| Input | separate, read once, left to right | written on the tape |
| Halting | input exhausted | accept state reached (or stuck) |

Three new abilities follow:
1. **Re-read** — nothing is consumed; the head can return to any cell as often as it likes. The PDA read its input once and destroyed its stack by reading it
2. **Overwrite** — any cell can be rewritten at any time; the PDA could only push and pop at the top
3. **Decide when to stop** — accept states halt the machine wherever it stands; the PDA's verdict was tied to the end of the input

> [!warning] A fourth difference comes free
> With this freedom the machine can also **fail to halt**. Halting becomes a question, not a guarantee — the seed of everything after the midterm. See [[Outcomes of a Turing Machine Run]].

> [!question] Reading the definition — the blank
> 1. Why must ⊔ be excluded from Σ?
> 2. Why is Σ ⊆ Γ forced?
> 3. What situation does the machine detect when it reads ⊔?
>
> Answers — **1.** ⊔ marks the region beyond the written content; if inputs could contain it, the machine could never tell where the input ends. **2.** The input is placed on the tape at the start, so every input symbol must be a legal tape symbol. **3.** A boundary: the end of the input, or a cell the machine erased earlier. It plays the role the \$ played for the PDA stack ([[Bottom-of-Stack Marker]]), built into the model this time.
>
> Γ may also hold fresh **working symbols** (X, Y) that never appear in inputs — the [[Crossing-off Strategy]] lives on exactly this freedom.

**Recognizers and computers.** A TM doesn't just answer yes or no — it can transform the tape (e.g. erase the last symbol, append a 1). TMs are both recognizers and general computers; the course mostly uses them as recognizers ([[Decision Problem]]).

**The old machines are still here.** Every [[Deterministic Finite Automaton|DFA]] becomes a TM the same way: walk right, never write, accept or reject at the blank. The pushdown world embeds as well — the tape can play the part of a stack (statement only). Nothing from Lectures 2–10 is lost; the question is only what the extra freedom adds.
