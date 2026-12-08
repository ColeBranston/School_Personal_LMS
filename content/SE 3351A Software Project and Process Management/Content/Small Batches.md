**Small batches** move work through a system faster than big ones. With big batches everyone waits; with small batches every step can work at once. It's a core idea of [[Lean]], [[DevOps]] and the First Way ([[The Three Ways]]).

> [!example] The coin game (Activity 3, slides 11–12)
> A classic lean simulation (the "penny game"). Teams of 6: 4 workers, 1 timer, 1 customer, 20 coins. Each worker flips every coin once, one at a time, with one hand, then passes it on.
> - **Round 1:** pass all 20 at once (batch of 20)
> - **Round 2:** batches of 5
> - **Round 3:** pass each coin as soon as it's flipped (single-piece flow)
>
> The timer records when the **first coin** reaches the customer and when **all 20** arrive.

**What happens (debrief, slide 12)**
- **First-coin time drops dramatically** with smaller batches. In Round 1 the customer waits for every worker to flip all 20; in Round 3 the first coin arrives in seconds. This is **lead time to first value**
- **Total time also drops**, because workers flip in parallel instead of sitting idle
- In Round 1, most workers were idle most of the time, yet the system was slow. **Busy people ≠ fast delivery**

> [!tip] Project link
> **A big-bang release is Round 1: your customer waits for everything**, and problems are found late. Continuous delivery is Round 3 ([[Continuous Integration and Delivery]]).
>
> *Where's your batch?* Requirements documents, test phases, releases, reports: anything delivered in one huge chunk that could be split.
