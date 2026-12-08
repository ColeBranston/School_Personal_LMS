An **optimization problem** asks for the **best** solution (the shortest, the cheapest, the most valuable) rather than a yes or no answer. Examples: delivery routes · exam timetables · packing a truck, or spending a budget.

**The answer is a best solution, not yes or no**, so an optimization problem is **not a language** and isn't in NP. Its **decision version** ("is there a solution at least this good?") usually is. Examples: [[Traveling Salesman Problem]] (TOUR) and [[Knapsack Problem]] (KNAPSACK), both [[NP-complete]].

**Optimization in practice (Lecture 21, slide 40)**
- **Exact search** that prunes hopeless choices solves many large instances
- **Approximation:** when no detour is shorter than a direct trip (the triangle inequality), a tour at most **1.5 times the shortest** is found in polynomial time (Christofides, 1976)
- **Heuristics:** fast, with no guarantee (e.g. nearest-first, best-ratio-first)

> [!question] A guarantee (slide 41)
> An algorithm guarantees a tour at most 1.5 times the shortest, on the 4-city table of the [[Traveling Salesman Problem]]. Which tours may it return?
>
> Answer: the shortest tour is 20, so anything **≤ 30** is allowed. The three tours have lengths 20, 24 and 28, so **any of them** may be returned.
