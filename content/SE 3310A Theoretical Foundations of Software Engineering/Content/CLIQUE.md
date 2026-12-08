> [!note] Definition 2 — Clique
> A **k-clique** in a graph is a set of k vertices, every two of which are joined by an edge.

**CLIQUE** = {⟨G, k⟩ : G is a graph that has a k-clique}. *In a social network: are there k people who all know one another?*

*The example graph; {A, B, C} is a 3-clique (Lecture 20, slides 10–11)*

```mermaid
flowchart TD
    A(("A")) === B(("B"))
    B === C(("C"))
    A === C
    A --- F(("F"))
    A --- D(("D"))
    F --- E(("E"))
    F --- D
    F --- C
    E --- D
    D --- C
```

*Thick edges: the 3-clique {A, B, C} highlighted on slide 10.*

> [!question] Largest clique (slide 11)
> Answer: **{A, C, D, F}, a 4-clique.** All six pairs are joined: A–C, A–D, A–F, C–D, C–F, D–F. There's no 5-clique: B misses D and F, and E misses A and C, so neither can join.

**A verifier for CLIQUE (slide 13).** Certificate: the clique itself, given as k vertices. V checks that they are **k different vertices** of G and that **every two of them are joined**. That's k(k − 1)/2 pairs, at most n² checks: polynomial time. **So CLIQUE is in NP** ([[Verifier]]).

> [!question] Certificates, k = 4 (slide 14)
> 1. A, B, C, D: **reject.** B and D aren't joined
> 2. A, C, D, F: **accept.** All six pairs are joined
> 3. A, C, F, A: **reject.** A is repeated, so these aren't 4 different vertices

> [!question] Proving no (slide 15)
> Suppose ⟨G, k⟩ ∉ CLIQUE, with k = n/2. What short certificate could prove it?
>
> Answer: **no short certificate is known.** The obvious proof (list every set of k vertices and show a missing edge in each) is exponentially long. NP only promises short certificates for **yes** answers. Whether "no" answers also have short proofs is an open question (believed not).

> [!question] Brute force (slide 16)
> To decide ⟨G, k⟩, try every set of k vertices. How many sets are there?
>
> Answer: **n = 40, k = 20:** C(40, 20) = 137,846,528,820, about 1.4 × 10¹¹ sets. **k = 3:** C(40, 3) = 9,880. For a fixed k, C(n, k) = O(nᵏ) is polynomial. When k grows with n, it's exponential.

**CLIQUE is [[NP-complete]]** by the [[3SAT to CLIQUE Reduction]].
