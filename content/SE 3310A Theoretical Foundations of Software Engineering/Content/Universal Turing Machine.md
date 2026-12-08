A **universal Turing machine U** is one fixed [[Turing Machine]] that reads ⟨M, w⟩ ([[Machine Description]]) and **simulates M on w**, ending with the same outcome M would have.

*U as a computer: the description is the program (Lecture 15, slide 27)*

```mermaid
flowchart LR
    in["⟨M, w⟩"] --> U["U"] --> out["same outcome as M on w"]
```

| U | ⟨M⟩ | w |
|---|---|---|
| computer | program | input |

**How U works.** U tracks M's state, M's tape and M's head.
1. Read M's state and the symbol under M's head
2. Find the matching rule in ⟨M⟩
3. Apply it, and repeat

If no rule matches, U rejects. If M reaches its accept state, U accepts. **M doesn't need to fit in U's states, only on U's tape**, so one machine with a fixed number of states can run machines of any size.

> [!question] Run U (slide 29)
> ⟨M_stop⟩ = `(q0,0,q0,0,R)(q0,1,qa,1,R)`. Trace U on ⟨M_stop, 01⟩ and on ⟨M_stop, 00⟩.
>
> Answer:
>
> | Input | M's state | symbol read | rule found |
> |---|---|---|---|
> | 01 | q0 | 0 | (q0,0,q0,0,R) |
> | | q0 | 1 | (q0,1,qa,1,R) |
> | | qa | — | accept state, so **accept** |
> | 00 | q0 | 0 | (q0,0,q0,0,R) |
> | | q0 | 0 | (q0,0,q0,0,R) |
> | | q0 | _ | none, so **reject** |

**Three outcomes (slide 30): U copies M exactly.**

| M on w | U on ⟨M, w⟩ |
|---|---|
| accepts | accepts |
| rejects | rejects |
| loops | **loops** |

U can't detect the loop. It just keeps simulating.

> [!question] U and A_TM (slide 33)
> Does U recognize the [[Acceptance Problem|A_TM]]? Does U decide it?
>
> Answer: U **recognizes** A_TM, since it accepts exactly the pairs where M accepts w. U does **not decide** it, because on pairs where M loops, U loops too ([[Recognizing vs Deciding]]). In fact no machine decides A_TM ([[Undecidability of ATM]]).

> [!question] U on U (slide 34)
> U is a Turing machine, so it has a description ⟨U⟩. What does U do on ⟨U, ⟨M, w⟩⟩?
>
> Answer: it simulates U simulating M on w, so it ends with **the same outcome as M on w** (accept, reject or loop), just more slowly. Machines can run machines that run machines.

> [!tip] Why it matters (Lecture 16)
> The stored-program computer applies this idea: the program is data in memory. **Limit and power share a source: machines read machines.** The same self-reference that makes U possible makes A_TM and the [[Halting Problem]] undecidable.
