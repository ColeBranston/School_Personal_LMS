> [!note] Definition 3 — BQP
> **Bounded-error quantum polynomial time:** the languages that a quantum computer decides in polynomial time, giving the wrong answer with probability at most 1/3 on every input.

As for [[Class BPP|BPP]], with quantum steps ([[Qubit|qubits]]) instead of coin flips.

**What is known (Lecture 22, slide 24): P ⊆ BPP ⊆ BQP ⊆ EXP.** A classical machine can simulate a quantum computer in exponential time: n qubits take 2ⁿ numbers to describe.

*Inclusions only: BPP may equal P (slide 24)*

```mermaid
flowchart LR
    subgraph EXP["EXP"]
        subgraph BQP["BQP"]
            subgraph BPP["BPP"]
                P["P"]
            end
        end
    end
```

**Known and open (slide 30)**

| Known | Open |
|---|---|
| P ⊆ BPP ⊆ BQP ⊆ EXP | Is BPP = P? ([[BPP versus P]]) |
| [[PRIMES]] ∈ P | Is any [[NP-complete]] problem in BQP? |
| FACTOR ∈ NP and FACTOR ∈ BQP ([[Shor's Algorithm]]) | |

**Most researchers believe that no NP-complete problem is in BQP.** Quantum computers aren't expected to solve NP-complete problems fast; [[Grover's Algorithm]] only gives a square-root speedup.

> [!question] What does BQP stand for? (slide 34)
> **Bounded-error quantum polynomial time.**
