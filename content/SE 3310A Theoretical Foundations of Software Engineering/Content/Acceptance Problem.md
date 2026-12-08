> [!note] Definition 2 — Acceptance problem
> A_TM = {⟨M, w⟩ : M is a Turing machine that accepts w}

*Given a machine and a string, does the machine accept the string?* It's a [[Decision Problem]] about machines, posed through [[Machine Description|descriptions]].

> [!question] In A_TM? (Lecture 15, slide 32)
> Which of ⟨M_stop, 01⟩, ⟨M_stop, 00⟩, ⟨M_walk, 01⟩, ⟨M_walk, 00⟩ are in A_TM?
>
> Answer: **⟨M_stop, 01⟩ and ⟨M_walk, 01⟩** are in A_TM, since both machines accept 01. ⟨M_stop, 00⟩ is not, because M_stop rejects. ⟨M_walk, 00⟩ is not either, because M_walk **loops**, and looping is not accepting ([[Mwalk and Mstop]]).

**Where it sits**
- **Recognizable:** the [[Universal Turing Machine]] U recognizes it
- **Not decidable:** [[Undecidability of ATM]] (Theorem 3, Lecture 15)
- So A_TM is the first example in the "recognizable, not decidable" region of the [[Language Hierarchy]]
- Its complement $\overline{A_{TM}}$ = {⟨M, w⟩ : M does not accept w} isn't even recognizable ([[Complement of ATM is Not Recognizable]], Lecture 16)
- It's the starting point for [[Reduction|reductions]]: the [[Halting Problem]] is proved undecidable by reducing A_TM to it
