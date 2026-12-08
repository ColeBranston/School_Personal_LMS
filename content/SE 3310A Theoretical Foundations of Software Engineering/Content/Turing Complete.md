> [!note] Definition 1 — Turing complete
> A system S is **Turing complete** if S can simulate every [[Turing Machine]].

To **simulate** a machine is to reproduce each of its steps and reach the same verdict. Combined with the [[Church-Turing Thesis]], this means a Turing complete system can run every algorithm. Turing machines become the yardstick for every other system.

*From an algorithm to any Turing complete system (Lecture 15, slides 4–5)*

```mermaid
flowchart LR
    alg["an algorithm<br>solves P"] -- "thesis" --> tm["a Turing machine<br>solves P"]
    tm -- "S simulates it" --> S["system S"]
    alg -. "so S can run every algorithm" .-> S
```

> [!question] Turing complete? (slide 7). To show No, find one machine it cannot simulate.
> 1. Finite automata: **no**. Nothing finite can simulate the {0ⁿ1ⁿ} machine ([[Non-regularity of 0n1n]])
> 2. Pushdown automata: **no**. They can't simulate the [[Crossing-off Strategy|crossing-off]] machine for {aⁱbⁱcⁱ} ([[Non-context-freeness of anbncn]])
> 3. Turing machines: **yes**, trivially, since each TM simulates itself. The [[Universal Turing Machine]] does it with one fixed machine

**What a language needs.** For an imperative language such as C:
1. Read and write memory
2. `if`
3. `goto` (jump to a labelled line)

The memory must be as large as the run needs.

**The translation: TM → C** (slide 12)

| Turing machine | C |
|---|---|
| state | label |
| read a symbol | `if (*head == ...)` |
| write a symbol | `*head = ...;` |
| move R or L | `head++;` or `head--;` |
| next state | `goto ...;` |

Every Turing machine translates this way, **so C is Turing complete.**

> [!question] State B in C (slide 11)
> Two-state machine: state A is given as
> `A: if (*head == BLANK) { *head = 1; head++; goto B; } else { *head = 1; head--; goto B; }`
> Write state B: on ⊔, write 1, move L, go to A; on 1, write 1, move R, go to H.
>
> Answer:
> ```c
> B: if (*head == BLANK) { *head = 1; head--; goto A; }
>    else                 { *head = 1; head++; goto H; }
> ```

> [!question] M_walk in C (slide 13)
> Answer:
> ```c
> q0: if (*head == '1') { head++; goto qa; }
>     else              { head++; goto q0; }   /* 0 or blank */
> qa: /* accept */
> ```
> On 000 the program never terminates. It walks right forever over blanks, just like [[Mwalk and Mstop|M_walk]].

> [!question] No goto (slide 14)
> A language has memory and `if`, but no `goto`, no loops and no recursion. Is it Turing complete?
>
> Answer: **No.** Each line runs at most once, so every run ends within a number of steps fixed by the program's length. It can't run longer on longer inputs, and it can't loop the way M_walk does.

> [!question] Without goto (slide 15)
> Java and Python have no `goto`. How can they simulate a TM?
>
> Answer: use a **loop over a state variable**: `while state != H:` followed by `if state == A: ... elif state == B: ...`. Each branch sets the next state. A `while` loop (or recursion) does the job of `goto`.

**Universal computation**

Turing complete = capable of universal computation = what we usually mean by a **computer**.

Real machines have finite memory. The definition assumes as much memory as the run needs.

> [!question] Computer or not? (slide 17)
> 1. A Python interpreter: **yes**, assuming enough memory
> 2. A four-function calculator: **no**. It has fixed operations and no program-controlled loop or unbounded memory
> 3. A digital clock: **no**. It cycles through a fixed set of states, which makes it essentially a finite automaton
