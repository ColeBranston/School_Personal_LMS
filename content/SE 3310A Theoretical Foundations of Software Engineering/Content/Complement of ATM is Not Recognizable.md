> [!note] Theorem 3 (Lecture 16)
> $\overline{A_{TM}}$ = {⟨M, w⟩ : M does not accept w} is not [[Turing-recognizable Language|Turing-recognizable]].

This is stronger than undecidable: no machine can even *recognize* this one-line question.

> [!question] The complement (slide 19)
> Is $\overline{A_{TM}}$ decidable?
>
> Answer: **No.** If it were, [[Decidable Languages are Closed Under Complement|complement closure]] would make A_TM decidable, which contradicts [[Undecidability of ATM|Lecture 15]].

**Plan, by contradiction**
1. U recognizes A_TM ([[Universal Turing Machine]])
2. Assume V recognizes $\overline{A_{TM}}$
3. Use U and V to build a decider for A_TM

The key fact: **every pair gets a yes from U or from V**, because each pair is in A_TM or in its complement.

> [!question] U, then V (slide 21)
> A first attempt at a decider: run U on ⟨M, w⟩ to the end, then run V. What can go wrong?
>
> Answer: if M loops on w, U loops, so **V never gets to run**. The pair is in $\overline{A_{TM}}$ and V would have said yes, but the machine is stuck waiting for U.

> [!question] Build W (slide 22)
> Using U and V, build a decider W for A_TM. Neither machine may block the other.
>
> Answer: **run them side by side, alternating one step each** (dovetailing). If U accepts, W **accepts**. If V accepts, W **rejects**.

> [!question] Does W halt? (slide 23)
> - ⟨M, w⟩ ∈ A_TM: U eventually accepts, so W accepts ✓ (V can't accept, because it recognizes the complement)
> - ⟨M, w⟩ ∈ $\overline{A_{TM}}$: V eventually accepts, so W rejects ✓
>
> One of the two always answers within finitely many steps, so W always halts with the right verdict.

**Conclusion (slide 24).** W would decide A_TM, which is impossible. U exists, so **V cannot exist**. $\overline{A_{TM}}$ is not recognizable.

> [!tip] The general theorem (slide 26)
> If L and $\overline{L}$ are both recognizable, then L is decidable, by the same side-by-side construction. So **L is decidable ⟺ L and $\overline{L}$ are both recognizable.**

> [!question] The closure proof (slide 25)
> Prove that the recognizable languages are not closed under complement.
>
> Answer: A_TM is recognizable (by U), but its complement is not (this theorem). One counterexample is enough.

> [!question] co-HALT (slide 27)
> $\overline{\text{HALT}}$ = {⟨M, w⟩ : M does not halt on w}. Is it recognizable?
>
> Answer: **No.** HALT is recognizable ([[Halting Problem]]). If its complement were too, HALT would be decidable by the general theorem above, but it isn't.

This fills the outermost region of the [[Language Hierarchy]]: languages that aren't even recognizable.
