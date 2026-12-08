The **traveling salesman problem (TSP):** given n cities and the distance between every two, find a **shortest tour**. A tour visits every city exactly once and returns to its start. It's an [[Optimization Problem]].

*The 4-city example used throughout Lecture 21*

| | A | B | C | D |
|---|---|---|---|---|
| **A** | | 9 | 4 | 3 |
| **B** | 9 | | 5 | 8 |
| **C** | 4 | 5 | | 7 |
| **D** | 3 | 8 | 7 | |

> [!question] A small tour (slide 21)
> Answer: there are 3 distinct tours.
>
> | Tour | Length |
> |---|---|
> | A–B–C–D–A | 9 + 5 + 7 + 3 = 24 |
> | A–B–D–C–A | 9 + 8 + 7 + 4 = 28 |
> | **A–C–B–D–A** | 4 + 5 + 8 + 3 = **20** |
>
> **Shortest: A–C–B–D–A, length 20.**

> [!question] Nearest first from A (slide 22)
> Answer: A → D (3) → C (7, nearer than B's 8) → B (5) → A (9): **A–D–C–B–A = 24.** Not a shortest tour. The greedy choice is a **heuristic**.

> [!question] Nearest first from B (slide 23)
> Answer: B → C (5) → A (4) → D (3) → B (8): **B–C–A–D–B = 20.** This time it *is* shortest (it's the same tour as A–C–B–D–A). Where the heuristic starts changes the answer.

> [!question] Counting tours (slide 24)
> Answer: fix the start city and ignore direction: **(n − 1)!/2** tours. 5 cities: **12**. 10 cities: **181,440**. 20 cities: 19!/2 ≈ **6.1 × 10¹⁶**.

> [!question] Brute force (slide 25)
> Answer: 6.1 × 10¹⁶ tours at 10⁹ per second is 6.1 × 10⁷ seconds, about **2 years** (about 4 if both directions are counted).

**Is TSP in NP? (slide 26)** No. NP contains **languages** (yes/no questions). TSP asks for a tour, so it isn't a language. **No fast method is known even to check that a given tour is a shortest one.**

**The decision version (slide 27).** TOUR = {⟨G, b⟩ : G has a tour of length at most b}. Certificate: a tour. V checks it visits every city once and adds up its length. **TOUR is [[NP-complete]]** (a known result, not proved in class).

> [!question] Check a tour (slide 28)
> Is ⟨G, 21⟩ ∈ TOUR?
>
> Answer: **yes.** Certificate A–C–B–D–A. Each city appears once and it returns to A; length 4 + 5 + 8 + 3 = 20 ≤ 21 ✓

> [!question] Best length from TOURsolve (slide 29)
> 50 cities, whole-number distances up to 1000. How can a yes/no TOURsolve find the shortest length?
>
> Answer: **binary search on b.** Any tour has 50 legs, so its length is between 0 and 50,000. Ask TOURsolve(⟨G, b⟩) for the middle b and halve the range each time: about log₂ 50,000 ≈ **16 calls**. The smallest b with a yes is the shortest length.

> [!question] TSP is NP-hard (slide 30)
> TSPsolve returns a shortest tour. Decide TOUR with one call.
>
> Answer:
> ```
> TOURsolve(⟨G, b⟩):
>   T <- TSPsolve(G)
>   return (length of T) ≤ b
> ```
> Adding up n distances is polynomial. TOUR is NP-complete, so **TSP is [[NP-hard]]**, but not in NP.
