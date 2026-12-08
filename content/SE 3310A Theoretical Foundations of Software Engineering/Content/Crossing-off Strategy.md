The **crossing-off strategy** is the core [[Turing Machine]] technique for comparing unbounded blocks with a finite control: overwrite each symbol with a **working symbol** (X, Y ∈ Γ but ∉ Σ) once it has been matched, zig-zag between the blocks, then **audit** what remains.

- **The zig-zag:** cross out one symbol on the left, walk right, cross out its partner, walk back
- **Marking without forgetting.** Lecture 10's diagnosis of the stack: popping was forgetting. A crossed-out symbol stays on the tape, in place, and the head can return to it — "already matched" becomes tape content, so no unbounded count ever sits in the finite control
- **The finite control remembers one symbol at a time** — the one being carried to its partner (hence two parallel "rails" of states, one per symbol). The tape remembers everything else
- **Re-reading:** the head crosses the same middle region dozens of times; no one-pass model can imitate that
- **The audit** at the end confirms nothing uncrossed survives — catching wrong *counts* and wrong *order* (a letter met too early or too late simply has no transition)

Read, write, move freely — that combination is the whole upgrade over a PDA, and it will not be surpassed.

**How far it reaches** — {0ⁿ1ⁿ} ([[TM for 0n1n]]) · {w#w} ([[TM for the Copy Language]]) · any fixed number of copies w#w#w#… · {aⁱbⁱcⁱ}, beyond every grammar ([[Non-context-freeness of anbncn]]) · palindromes · unary addition and multiplication · equal 0s and 1s in any order. The villain of the CFL pumping lemma is, to a Turing machine, routine clerical work.

> [!tip] Strategy before transitions
> Plan the head's route and the round structure first (what one round crosses, when to stop, what the audit checks), then write δ. Arguing that every run **halts** is usually one line: each round crosses at least one symbol, so there are at most |w| rounds.
