> [!note] Theorem 3 (Lecture 15)
> [[Acceptance Problem|A_TM]] is undecidable.

**No decider exists at all**, not merely "none has been found yet." The proof is by contradiction with **diagonalization**: assume a decider H for A_TM exists, then use H to build a machine that cannot exist.

### Two tempting deciders that fail

> [!question] A step limit (slide 36)
> Run M on w for one million steps. If M hasn't accepted, answer no. Does this decide A_TM?
>
> Answer: **No.** It always halts, but it gives wrong answers: some machine accepts at step 1,000,001. Any fixed limit fails the same way.

> [!question] Spot a repeat (slide 37)
> A **configuration** is a snapshot: state, tape and head position. If a configuration repeats, answer no. Does this decide A_TM?
>
> Answer: **No.** A repeat does prove a loop, but a machine can loop *without* repeating. M_walk on 000 sees a new head position every step, so no configuration repeats and the checker never answers. The tape is unbounded, so there are infinitely many configurations.

### Warm-up: flip the diagonal (slide 38)

| | 1 | 2 | 3 | 4 |
|---|---|---|---|---|
| row 1 | **0** | 1 | 1 | 1 |
| row 2 | 1 | **1** | 0 | 0 |
| row 3 | 0 | 0 | **0** | 1 |
| row 4 | 1 | 0 | 1 | **1** |

The diagonal is 0101, and flipping it gives **1010**. That string is **not a row**: it differs from row *i* in position *i*. The proof uses the same trick on an infinite table of machines.

### The proof

**Step 1: assume a decider H.** On ⟨M, w⟩, H accepts if M accepts w and rejects if M rejects or loops. **H halts on every input.**

> [!question] Own description (slide 41)
> In bits (as in a file), every description contains a 1. Does each machine accept its own description?
> 1. M_stop, which accepts strings with a 1: **yes**, since ⟨M_stop⟩ contains a 1
> 2. M_zero, which accepts strings with no 1: **no**, for the same reason
>
> Feeding a machine its own description is a legitimate input, and the proof relies on it.

> [!question] Sorting strings (slide 42)
> We want a list of all strings over {a, b}. Sort them alphabetically. Which position does b get?
>
> Answer: **none.** a, aa, aaa, … all come before b, so b never appears. Sort by **length first, then alphabetically** (shortlex) instead: ε, a, b, aa, ab, … Now b is 3rd, and every string has a finite position. Listing machine descriptions this way gives M₁, M₂, M₃, …

**Step 2: list every machine.** Cell (i, j) holds H's answer on ⟨Mᵢ, ⟨Mⱼ⟩⟩ (slide 43; entries are illustrative):

| | ⟨M₁⟩ | ⟨M₂⟩ | ⟨M₃⟩ | ⟨M₄⟩ | ⋯ |
|---|---|---|---|---|---|
| M₁ | **A** | R | A | R | ⋯ |
| M₂ | A | **A** | A | A | ⋯ |
| M₃ | R | R | **R** | R | ⋯ |
| M₄ | A | R | R | **A** | ⋯ |
| ⋮ | | | | | |

Every cell is A or R, because H always halts.

**Step 3: build D (slide 44).** On input ⟨M⟩, run H on ⟨M, ⟨M⟩⟩ and **do the opposite**: accept if H rejects, reject if H accepts. So D accepts ⟨M⟩ exactly when M does *not* accept ⟨M⟩. D flips the diagonal.

> [!question] D and the list (slide 45)
> 1. Does D halt on every input? **Yes.** It runs H, which always halts, then flips.
> 2. Is D on the list? **It must be.** D is a Turing machine, and the list contains every TM.

> [!question] D's row (slide 46)
> Suppose D = M_d. Its row is the flipped diagonal: R, R, A, R, … with the opposite of each bold entry. Its own cell (d, d) would have to be the opposite of itself.

> [!question] D on ⟨D⟩ (slide 47)
> - If D accepts ⟨D⟩, then H says D accepts ⟨D⟩, so D rejects. **Contradiction**
> - If D rejects ⟨D⟩, then H says D doesn't accept ⟨D⟩, so D accepts. **Contradiction**

**Conclusion (slide 48).** D cannot exist. D is built from H, so **H cannot exist**. No machine decides A_TM, and by the [[Church-Turing Thesis]], **no algorithm does**. No faster hardware or cleverer programmer changes this.

> [!question] The proof in code (slide 49)
> `H(p, x)` always returns True if p accepts x, otherwise False.
> ```python
> def D(program):
>     if H(program, program):
>         return False
>     else:
>         return True
> ```
> What does `D(D)` return?
>
> Answer: **neither value is consistent.** If it returns True, then D accepts D, so `H(D, D)` is True, so D returns False. If it returns False, `H(D, D)` is False, so D returns True. So `H` cannot be written.

> [!question] Why not U? (slide 50)
> Replace H with the [[Universal Turing Machine|U]] in the construction of D. Does the proof still reach a contradiction?
>
> Answer: **No.** When M loops on ⟨M⟩, U loops, so D loops. D on ⟨D⟩ simply runs forever, which contradicts nothing. The proof needs H's guarantee to **always halt**. U doesn't have it, and that's exactly the gap between recognizing and deciding.
