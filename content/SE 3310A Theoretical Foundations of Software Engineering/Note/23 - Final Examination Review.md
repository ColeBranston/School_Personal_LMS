---
source: SE3310A_Lecture23_Dec4_Final_Review.pdf
tags: [SE3310A, TheoreticalFoundations, Review, Final]
---

# Lecture 23 — Final Examination Review

Friday, December 4. The review shows main ideas, **not every topic**, and is not a preview of the paper. The deck has no answers, so these are worked out. Try each one before opening it.

> [!warning] The exam
> **Sat Dec 19, two hours, closed book.** Multiple choice and short answer on the **whole course**. To prepare: go through every lecture's slides, then redo in-class exercises and assignments on paper without notes.

> [!info]- Slide index — where each section comes from
> | Section of this note | Slides in the deck |
> |---|---|
> | **Regular Languages** | 4–14 |
> | **Context-free Languages** | 15–22 |
> | **Turing Machines** | 23–25 |
> | **Decidability** | 26–37 · 53–54 Additional Exercises |
> | **Complexity** | 38–52 |
> | **Review Questions** | 55 |

## Regular Languages

- DFAs, NFAs and regular expressions all describe **exactly the regular languages**
- Closed under union, concatenation, star, complement (DFA only) and intersection (product)
- **[[Pumping Lemma]]:** you choose s and i; the split is not yours

> [!question]- Design a DFA: every 1 is immediately followed by two 0s (slide 6)
> | State | Remembers | 0 | 1 |
> |---|---|---|---|
> | A (start, accept) | nothing owed | A | B |
> | B | two 0s owed | C | dead |
> | C | one 0 owed | A | dead |
> | dead | failed | dead | dead |

> [!question]- NFA to DFA (slide 7)
> NFA: q1 loops on a, q1 goes to q2 on a, q2 goes to accepting q3 on b, q3 goes to q1 on ε.
>
> | Subset | a | b |
> |---|---|---|
> | {q1} (start) | {q1, q2} | ∅ |
> | {q1, q2} | {q1, q2} | {q1, q3} |
> | {q1, q3} (accept) | {q1, q2} | ∅ |
> | ∅ | ∅ | ∅ |

> [!question]- Two expressions (slide 10)
> 1. `(a+b)*a(a+b)*` and `b*a(a+b)*`: **same**, both say "contains an a"
> 2. `(a+b)*b` and `(ab+b)*`: **different**, aab is only in the first and ε only in the second

> [!question]- Perfect squares are not regular (slide 12)
> Suppose L is regular with pumping length p ≥ 1. Choose s = a^(p²). For any split, 1 ≤ |y| ≤ p, so xy²z has length between p² + 1 and p² + p. The next square is (p + 1)² = p² + 2p + 1, which is bigger. So the length is not a square, and xy²z is not in L. Contradiction.

> [!question]- Spot the flaw (slide 13)
> The "proof" **chose the split**. It must defeat every split, and y = aa pumps fine. The language is regular (a two-state DFA).

> [!question]- Quick checks (slide 14)
> 1. Every finite language is regular: **true**
> 2. The union of two non-regular languages is never regular: **false** (L and its complement give all strings)
> 3. Reversal preserves regularity: **true**
> 4. Some expression has no NFA: **false**

## Context-free Languages

- A [[Pushdown Automaton|PDA]] is an NFA with a stack. A language is context-free exactly when some PDA recognizes it
- **Nested matches, not crossing ones**

> [!question]- Read a grammar: `S → aSb | bSa | SS | ε` (slide 17)
> **Equally many as and bs, in any order.** Derivation of abba: S ⇒ SS ⇒ aSbS ⇒ abS ⇒ abbSa ⇒ abba.

> [!question]- Two brackets (slide 18)
> `S → (S) | [S] | SS | ε`

> [!question]- Run the PDA (slide 20)
> - `([])`: stack `$`, then `$(`, `$([`, `$(`, `$`. Pop `$`: **accept**
> - `([)]`: stack `$`, then `$(`, `$([`. The `)` needs `(` on top but finds `[`: **reject**

> [!question]- Context-free? (slide 22)
> 1. {aⁱbʲcʲdⁱ}: **yes**, nested. `S → aSd | T` and `T → bTc | ε`
> 2. {aⁱbʲcⁱdʲ}: **no**, the matches cross. Pump aᵖbᵖcᵖdᵖ

## Turing Machines

- Entering q_acc accepts. **No rule means reject.** Three outcomes: accept, reject or run forever

> [!question]- Run the machine (slide 25)
> M crosses off one symbol from each end and checks the middle.
> - **bab: accepts.** The ends are crossed off, leaving a in the middle
> - **abba: rejects.** Everything is crossed off, q0 reads X, and there is no rule
>
> M accepts the odd-length strings whose middle symbol is a.

## Decidability

- **Church–Turing thesis:** solvable by an algorithm exactly when solvable by a Turing machine. A thesis, not a theorem
- **Recognize:** accepts exactly the strings in L. **Decide:** also halts on every input
- **A_TM** is recognizable but undecidable. **HALT** is undecidable
- **L is decidable exactly when L and its complement are both recognizable.** So the complement of A_TM is not recognizable

*The machine on slides 29 and 30*

```mermaid
stateDiagram-v2
    direction LR
    [*] --> q0
    q0 --> q0 : 0 → 0, R
    q0 --> q1 : 1 → 1, R
    q1 --> q0 : 0 → 0, R
    q1 --> q1 : blank → blank, R
    q1 --> qacc : 1 → 1, R
```

> [!question]- Three inputs, then fix it (slides 29–30)
> - 0110 **accepts** · 010 **rejects** · 01 **runs forever** (q1 loops on blanks)
> - M recognizes the strings **containing 11**. It is not a decider
> - **Fix:** delete q1's blank loop, so q1 has no rule on a blank and rejects

> [!question]- ACC_ε is undecidable (slide 33)
> Suppose R decides ACC_ε. Given ⟨M, w⟩, build M_w: ignore the input, write w on the tape, run M. Then M_w accepts ε exactly when M accepts w. Running R on ⟨M_w⟩ would decide **A_TM**. Contradiction.

> [!question]- Just simulate? (slide 34)
> **No.** If M runs forever on ε, so does the simulation. It **recognizes** ACC_ε but does not decide it.

> [!question]- Place each one (slide 36)
> A, an even number of as: **regular** · B, {aⁱbʲcʲdⁱ}: **context-free** · C, {aⁱbʲcⁱdʲ}: **decidable**

> [!question]- True or false (slide 37)
> 1. A TM can accept without reading all its input: **true**
> 2. If some machine for L runs forever on an input, L is undecidable: **false**, another machine might decide it
> 3. If M recognizes L and rejects w, then w ∉ L: **true**
> 4. If M recognizes L and w ∉ L, then M rejects w: **false**, it may run forever

> [!question]- E_DFA and SMALL (slides 53–54)
> Both **decidable**. E_DFA: check whether any accepting state is reachable from the start. SMALL: count the states in the description, without running M.

## Complexity

- **P:** decided in O(nᵏ). **NP:** polynomial-time verifiers
- **[[Polynomial-time Reduction|A ≤ₚ B]]:** a construction, both directions, polynomial time
- **[[NP-complete]]:** in NP and NP-hard. **[[NP-hard]] does not mean in NP**
- **P ⊆ BPP ⊆ BQP ⊆ EXP.** PRIMES ∈ P; FACTOR ∈ BQP (Shor); Grover searches n items in about √n steps
- **Reductions to know:** 3COLOR ≤ₚ 4COLOR · SAT ≤ₚ 3SAT · 3SAT ≤ₚ CLIQUE · SUBSET-SUM ≤ₚ KNAPSACK

> [!question]- Double the input (slide 40)
> n³ becomes **8 times** larger. 2ⁿ becomes 2²ⁿ: it is **squared**.

> [!question]- PARTITION certificate for 3, 1, 1, 2, 2, 1 (slide 42)
> One part: **{3, 2}**; the rest is {1, 1, 2, 1}. Both sum to 5. The verifier checks that each number is used exactly once and the sums match.

> [!question]- Polynomial work? (slide 44)
> 1. n² clauses: **yes** · 2. One clause per subset: **no**, there are 2ⁿ subsets

> [!question]- CLIQUE ≤ₚ INDSET (slide 45)
> Map ⟨G, k⟩ to ⟨complement of G, k⟩: join two vertices exactly when G does not. k vertices are all joined in G **exactly when** none are joined in the complement. Building it takes O(n²).

> [!question]- TSP and TOUR (slide 48)
> **TOUR** is a language and is in NP (certificate: the tour). TSP asks for a shortest tour, so it is an optimization problem, not a language.

> [!question]- Repeat it (slide 50)
> (1/3)ᵏ < 1/100 needs 3ᵏ > 100. 3⁴ = 81 is too small and 3⁵ = 243 works, so **k = 5**.

> [!question]- True or false (slide 52)
> 1. P ⊆ BPP: **true** · 2. BQP is known to contain every NP-complete problem: **false** · 3. ≤ₚ chains: **true** · 4. TSP is a language in NP: **false**

## Review Questions

> [!question]- Slide 55
> 1. A decider **halts on every input**; a recognizer may run forever
> 2. **The adversary** chooses the split
> 3. A construction, correctness **in both directions**, and **polynomial time**
