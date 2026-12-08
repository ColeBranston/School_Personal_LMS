> [!note] Definition 2 — Running time
> Let M be a [[Turing Machine]] that halts on every input. The **running time** of M is the function f, where f(n) is the largest number of steps M takes on any input of length n.

**Running time measures the worst case.** It's only defined for deciders: a machine that loops has no step count.

**Measuring cost: what does a computation use up?**

| Resource | Measured as |
|---|---|
| time | the number of steps |
| memory | the number of tape cells used |

Seconds depend on the hardware; steps don't. **This course measures time, in steps.** One step is one transition. A machine accepts on entering q_acc and rejects when no rule applies (that final "no rule" doesn't count as a step).

> [!question] Count the steps (Lecture 17, slide 8)
> How many steps does [[Mwalk and Mstop|M_stop]] take on each input, and does it accept?
>
> | Input | Steps | Verdict |
> |---|---|---|
> | 1 | 1 | accept |
> | 0001 | 4 | accept |
> | 000 | 3 | reject (blank, no rule) |
> | 00000 | 5 | reject |

> [!question] Timing M_stop (slide 10)
> What is f(n)? Which inputs of length n take the most steps?
>
> Answer: **f(n) = n.** M_stop moves right once per step and stops at the first 1 or at the blank. The slowest inputs have no 1 before the last position: 0ⁿ (n steps, then reject) and 0ⁿ⁻¹1 (n steps, accept).

> [!question] Timing M_walk (slide 11)
> Answer: **it has no running time.** M_walk loops on 000 (and every all-0 input), so it isn't a decider, and the definition doesn't apply.

Exact counts depend on design choices, so they are summarized with [[Big-O Notation]].
