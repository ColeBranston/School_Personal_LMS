**Machines are strings.** A [[Turing Machine]] M can be written down as a string ⟨M⟩, its **description**. The description lists M's rules as 5-tuples **(state, read, next, write, move)**, with start state q0, accept state qa, and blank written `_`.

**Example: ⟨M_stop⟩**

`(q0,0,q0,0,R)(q0,1,qa,1,R)`

**Machine and input together.** ⟨M, w⟩ is the description of M, then a `#`, then the string w:

⟨M_stop, 01⟩ = `(q0,0,q0,0,R)(q0,1,qa,1,R)#01`

Once machines are strings, they can be fed to other machines as input. This is the idea behind the [[Universal Turing Machine]] and behind every undecidability proof that follows.

> [!question] Encode M_walk (Lecture 15, slide 22)
> Answer: `(q0,0,q0,0,R)(q0,_,q0,_,R)(q0,1,qa,1,R)`. It's M_stop's two rules plus the blank rule that keeps walking ([[Mwalk and Mstop]]).

> [!question] Read a description (slide 23)
> `(q0,0,q1,0,R)(q0,1,q0,1,R)(q1,0,qa,0,R)(q1,1,q0,1,R)`: which language does it accept?
>
> Answer: **strings over {0, 1} containing 00.** q1 means "just read a 0". A second 0 accepts, a 1 resets to q0, and the blank has no rule, so the machine rejects.

> [!question] One language (slide 24)
> M_walk and M_stop accept the same language. Do they have the same description?
>
> Answer: **No.** A description encodes the *rules*, not the language. Many different machines (and descriptions) accept one language.

> [!question] Any string? (slide 25)
> Is every string the description of a machine? Consider `(q0,0`.
>
> Answer: **No.** `(q0,0` is malformed, because the tuple is never finished. A machine that reads descriptions first checks the format and rejects strings that don't encode a machine.
