The **knapsack problem:** items each have a weight and a value, and the knapsack holds total weight at most W. **Choose items of greatest total value whose total weight is at most W.** An [[Optimization Problem]] behind cargo loading, budgets, and placing servers in a data center.

*The example used in Lecture 21*

| Item | A | B | C | D |
|---|---|---|---|---|
| Weight | 6 | 5 | 5 | 2 |
| Value | 30 | 21 | 20 | 5 |

> [!question] Best items, W = 10 (slide 32)
> Answer: **{B, C}: weight 10, value 41.** Other options that fit: {A, D} = 35, {A} = 30, {B, D} = 26, {C, D} = 25. A + B and A + C weigh 11, too much.

> [!question] All selections (slide 33)
> Answer: **2ⁿ** selections. For 50 items: 2⁵⁰ ≈ 1.1 × 10¹⁵, which takes 1.1 × 10⁶ seconds, about **13 days**.

> [!question] Best ratio first, W = 10 (slide 34)
> Answer: value per unit weight: A 5, B 4.2, C 4, D 2.5. Take A (6). B and C no longer fit (11). Take D (8). **{A, D} = 35**, not the best (41). Greedy is a heuristic.

> [!question] One more unit, W = 11 (slide 35)
> Answer: **{A, B}: weight 11, value 51** (beats {A, C} = 50). Best ratio first takes A, then B fits exactly, so **this time it does find it**.

**Knapsack as a language (slide 36).** KNAPSACK = the triples ⟨I, W, V⟩ such that some items of the list I weigh at most W in total and are worth at least V. Certificate: the chosen items. **KNAPSACK is [[NP-complete]]** (a known result).

> [!question] In KNAPSACK? (slide 37)
> Answer: ⟨I, 10, 41⟩: **yes** ({B, C}). ⟨I, 10, 42⟩: **no**, since 41 is the best possible within weight 10.

> [!question] SUBSET-SUM via KNAPSACK (slide 38)
> Decide [[SUBSET-SUM]] with one call to KNAPSACKsolve.
>
> Answer: given ⟨S, t⟩, make one item per number s with **weight = value = s**, and return KNAPSACKsolve(⟨I, t, t⟩). A selection weighing ≤ t and worth ≥ t must sum to **exactly t**. That's SUBSET-SUM ≤ₚ KNAPSACK.

> [!question] About nW steps (slide 39)
> Dynamic programming solves knapsack in about nW steps. Is that polynomial time?
>
> Answer: **no, not in the input length.** W is written in binary with about log₂ W bits, so nW is up to n · 2^(bits): exponential in the size of the input. It's only fast when W is small ("pseudo-polynomial").

> [!question] Greatest value via KNAPSACKsolve (slide 63, additional)
> Answer: **binary search on V** between 0 and the sum of all values, asking KNAPSACKsolve(⟨I, W, V⟩). That's about log₂(total value) calls, which is polynomial in the input length (the values are written in binary). The largest V with a yes is the best total value.
