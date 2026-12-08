> [!note] Definition 1 — Halting problem
> HALT = {⟨M, w⟩ : M is a Turing machine that halts on w}

**Halts** means it accepts or rejects. *Is this run going to end, or is it stuck in a loop?*

**[[Acceptance Problem|A_TM]]: did M say yes? HALT: did M say anything?**

> [!question] In HALT? (Lecture 16, slide 5)
> Which of ⟨M_stop, 01⟩, ⟨M_stop, 00⟩, ⟨M_walk, 01⟩, ⟨M_walk, 00⟩ are in HALT? Which are in A_TM?
>
> | Pair | M's outcome | In HALT? | In A_TM? |
> |---|---|---|---|
> | ⟨M_stop, 01⟩ | accepts | yes | yes |
> | ⟨M_stop, 00⟩ | rejects | **yes** | no |
> | ⟨M_walk, 01⟩ | accepts | yes | yes |
> | ⟨M_walk, 00⟩ | loops | no | no |
>
> ⟨M_stop, 00⟩ separates the two problems: M halts, but says no.

> [!question] Recognizable? (slide 6)
> Answer: **Yes.** Simulate M on w with the [[Universal Turing Machine|U]] and accept as soon as M halts, *whichever* verdict it gives. If M loops, the simulation loops, which a recognizer is allowed to do.

**If we could decide it (slide 7).** Before running a program, we'd ask whether it will ever finish. We'd never have to wait for a run to find out, and once a run is known to end, it's safe to run it.

> [!note] Theorem 2
> HALT is undecidable.

*Proof plan: a HALT decider would give an A_TM decider (Lecture 16, slide 8)*

```mermaid
flowchart LR
    S["decider S<br>for HALT"] -- "build" --> T["decider T<br>for A_TM"] --> X["impossible<br>Lecture 15"]
```

> [!question] Build T (slide 9)
> Assume S decides HALT. Using S and U, build a decider T for A_TM.
>
> Answer: T, on input ⟨M, w⟩:
> 1. Run S on ⟨M, w⟩. If S rejects (M loops on w), **reject**
> 2. Otherwise M halts on w, so it's safe to run U on ⟨M, w⟩. **Output U's verdict**

> [!question] Check T (slide 10)
> | M on w | S says | then | T |
> |---|---|---|---|
> | accepts | halts | U accepts | **accept** ✓ |
> | rejects | halts | U rejects | **reject** ✓ |
> | loops | doesn't halt | U is never run | **reject** ✓ |
>
> T always halts: S always halts, and U is only run when it's known to finish. T is always right.

**Conclusion (slide 11).** T would decide A_TM, which is impossible ([[Undecidability of ATM]]). U exists, so **S cannot exist**. HALT is undecidable. This is a [[Reduction]] from A_TM to HALT.

> [!question] A direct proof (slide 12)
> `S(p, x)` always returns True if p halts on x, otherwise False.
> ```python
> def G(program):
>     if S(program, program):
>         while True: pass
>     else:
>         return
> ```
> What happens when G runs on G?
>
> Answer: **a contradiction either way.** If S says G halts on G, G loops forever. If S says G doesn't halt, G returns immediately, which means it halts. S is wrong about G, so S cannot exist. This is the same diagonal trick as `D(D)` in Lecture 15.

**Why it matters (slide 15)**
1. **A limit:** some precise questions have no algorithm
2. The [[Entscheidungsproblem]] of Lecture 13 has the answer **no**
3. A **stored-program computer** applies the idea of the universal machine: the program is data in memory

*Limit and power share a source: machines read machines.*

> [!question] A perfect checker (slide 16)
> A tool claims that, given any program and any input, it always correctly says whether the program finishes. Can this claim be true?
>
> Answer: **No.** That tool would be a decider for HALT. Real tools (linters, termination checkers) either work on restricted programs or sometimes answer "don't know."

**Complement:** $\overline{\text{HALT}}$ = {⟨M, w⟩ : M does not halt on w} is **not recognizable**. See [[Complement of ATM is Not Recognizable]].
