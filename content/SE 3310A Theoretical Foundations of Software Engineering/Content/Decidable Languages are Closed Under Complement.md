> [!note] Theorem 3 (Lecture 14)
> If L is decidable, then its complement $\overline{L}$ is decidable.

**Construction: flip the verdict.** Let M decide L. Build M̄, which on input w runs M on w. If M accepts, M̄ rejects; if M rejects, M̄ accepts. In state terms, make q_acc a rejecting halt, and send every "no rule applies" configuration to a new accept state. M halts on every input, so M̄ does too, and M̄ accepts exactly the strings outside L.

> [!question] Apply it to M_stop (slide 9)
> Which language does the flipped [[Mwalk and Mstop|M_stop]] decide?
>
> Answer: $\overline{L_1}$, the strings over {0, 1} with **no 1**, which is 0\* (ε included). On 000 it reaches the blank, where M_stop would reject, so it accepts. On 01 it reads the 1, where M_stop would accept, so it rejects.

> [!question] Apply it to M_walk, then run on 000 (slide 10)
> Answer: M_walk **loops** on 000, so the flipped machine loops too. It never reaches the point where it would flip the verdict. **The construction needs a decider**, because you can only flip an answer that actually arrives. That's why the theorem covers decidable languages and says nothing about recognizable ones.

**Closure under complement, class by class (Lecture 14 slide 15, Lecture 16 slide 18)**

| Class | Closed under complement? | Why |
|---|---|---|
| Regular | yes | swap accepting and non-accepting states of a DFA ([[Closure Under Complement]], Lecture 6) |
| Decidable | yes | this theorem |
| Recognizable | **no** | A_TM is recognizable, $\overline{A_{TM}}$ is not ([[Complement of ATM is Not Recognizable]], Lecture 16) |
