The **P versus NP question** asks whether every problem whose solutions can be **checked** efficiently can also be **solved** efficiently: *is finding ever truly harder than checking?*

**Two kinds of easy**

| Class | Meaning |
|---|---|
| [[Class P\|P]] | we can **solve** it efficiently |
| NP ([[NP via Verifiers]]) | we can **check** a solution efficiently |

**P ⊆ NP**, because a fast solver is also a fast checker. The open question is the other direction: does fast checking give fast solving?

*The two possible worlds (Lecture 18, slide 24)*

```mermaid
flowchart LR
    subgraph W1["if P ≠ NP"]
        subgraph NP1["NP"]
            P1["P"]
        end
    end
    subgraph W2["if P = NP"]
        PNP["P = NP"]
    end
```

> [!question] Which side? (slide 25). Known to be in P? In NP?
>
> | Language | In P? | In NP? |
> |---|---|---|
> | PAL | **yes** (O(n²)) | yes (P ⊆ NP) |
> | [[SUBSET-SUM]] | not known | yes |
> | [[3COLOR]] | not known | yes |
> | [[Halting Problem\|HALT]] | **no** | **no**: it's undecidable, and every NP language is decidable (NP ⊆ EXP) |

**The million-dollar question.** In 2000 the Clay Mathematics Institute listed P versus NP among its seven **Millennium Prize Problems**, each with a prize of US$1,000,000. It's still open. **Most researchers believe P ≠ NP.**

**If P = NP**
- Every problem in NP would have a polynomial-time algorithm: SUBSET-SUM, 3COLOR, exam scheduling
- Factoring large numbers, which much of today's encryption relies on, would become efficient
- Finding a short proof would be about as easy as checking one

> [!question] Decide, then find (slide 28)
> A fast decider tells you whether ⟨S, t⟩ is in SUBSET-SUM. How can it find the subset?
>
> Answer: **remove numbers one at a time.** For each number x in S, ask the decider about S without x (same t). If the answer is still yes, discard x for good; otherwise keep it, because it's needed. After one pass the kept numbers sum to t. That's n + 1 calls to a polynomial decider, so it's polynomial overall ([[Class P|composition]]). Deciding fast gives finding fast.

**If P ≠ NP.** Some problems are easy to check but hard to solve, however clever the algorithm. For those, practice turns to special cases, approximate answers, and methods that work well on typical inputs. **Hardness becomes a fact to design around.**

> [!question] In NP? If so, what is a certificate? (slide 30)
> 1. Lists in which two numbers add up to 0: **yes.** The certificate is the two positions; check that their sum is 0. (It's even in P: try all O(n²) pairs)
> 2. Sudoku grids of any size that can be completed: **yes.** The certificate is the completed grid; check every row, column and box, and that the given clues are kept
> 3. Pairs ⟨M, w⟩ where M halts on w within |w|² steps: **yes.** No certificate is needed: simulate M for |w|² steps, which is polynomial in the input length. It's in P, hence in NP. The **step bound** is what separates it from HALT
