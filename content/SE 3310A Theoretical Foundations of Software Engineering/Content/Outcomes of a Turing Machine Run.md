When a [[Turing Machine]] is run on a particular string, exactly **three outcomes** are possible: **accept and halt**, **reject and halt**, or **loop forever** (never halt).

| Outcome | Shape of the run | Verdict |
|---|---|---|
| 1 | finite, ends by entering an accept state | accept, halt |
| 2 | finite, ends with no applicable transition | reject, halt |
| 3 | infinite, no accept state ever entered | none: the run loops |

(Configuration = state, head, tape, as in Lecture 11.) Outcomes 1 and 2 are the familiar ones. **Outcome 3 is new in kind: the machine issues no verdict, ever.** Telling a machine that halts-but-slowly from one that never halts is the distinction behind the two verbs of [[Recognizing vs Deciding]] — they differ *only* in whether outcome 3 is permitted.

**Loops are legitimate; detecting them is not obvious**
- Outcome 3 is part of the model, not a malfunction: the definition of a TM run does not promise an end
- From outside, a long run and an endless run look identical — at step one million, nothing distinguishes "slow" from "forever." For [[Mwalk and Mstop|M_walk]] the loop was proved by inspecting its rules; no such inspection is available in general
- Whether a given machine halts on a given input can itself be posed as a language problem — the **halting problem**, Lecture 15, the course's first provably undecidable one

> [!question] Why could a DFA never loop?
> Outcome 3 never appeared in the first half of the course: a DFA run on a finite string always ended. What protected it, and which TM freedoms gave the protection up?
>
> Answer — A DFA consumes one input symbol per step and never revisits one: after exactly |w| steps the input is exhausted and the verdict is read off the current state. **Termination is structural.** The TM gave that up twice: the head may move left (cells are revisited), and the tape may be rewritten (what's revisited may have changed). M_walk needs only the milder freedom of walking past the input. The price of the new power is precisely the third outcome.
