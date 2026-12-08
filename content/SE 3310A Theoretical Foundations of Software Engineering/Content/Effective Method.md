An **effective method** is Turing's intuitive notion of an algorithm, offered to attack the [[Entscheidungsproblem]]. A procedure is effective if it:
1. takes a **finite number of steps**
2. **always produces a result**
3. always produces a **correct** answer
4. could in principle be done **by a human** (with enough time, pencils and paper)
5. only needs **instructions followed** — no ingenuity or creativity required

Criteria 1–3: finitely many steps, always an answer, always correct. Criteria 4–5 are the **human clause**: a patient person with paper could do it, following instructions.

> [!warning] Not a formal definition
> The list is an intuition in need of a formal partner. Closing exactly that gap is the job of the [[Church-Turing Thesis]].

**Applying the five criteria**

| Procedure | Effective? | Why |
|---|---|---|
| Long division of one decimal integer by another | yes | finitely many steps, always correct, fully mechanical — the textbook example |
| "List all prime numbers" | no | infinitely many primes, so the listing never finishes: criteria 1 and 2 fail |
| Given a DFA and a string, does it accept? | yes | run the DFA one symbol per step, read the verdict at the end |
| Given n, is n prime? | yes | trial division by every number up to n ends and answers correctly — a different task from listing them |
| Write out the complete decimal expansion of π | no | the expansion is infinite; criterion 1 fails outright |
| Given a DFA, does it accept at least one string? | yes | finitely many states: check which are reachable from the start state, and whether an accepting one is among them |
| Given a TM M and input w, does M halt on w? | **unsettled by the checklist** | simulation delivers every "yes" eventually, but a run still going tells us nothing. Whether some cleverer effective method exists is exactly the halting problem (Lecture 15) |
