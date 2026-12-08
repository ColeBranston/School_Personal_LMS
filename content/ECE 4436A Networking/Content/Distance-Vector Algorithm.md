In the **distance-vector (DV) algorithm** each node sends its **distance vector** (its least-cost estimate to every destination) to its neighbours, **recomputes with the [[Bellman-Ford Equation]]** when a neighbour's vector arrives, and **sends again only if its own vector changed**. When no vector changes the exchange stops by itself, and every node holds the true least costs — though **no node ever saw the graph**.

**Three-node example (slide 59):** x–y = 2, y–z = 1, x–z = 7. After the first exchange x learns $D_x(z) = \min(7,\ 2 + 1) = 3$; after two exchanges no cost improves:

| | to x | to y | to z |
|---|---|---|---|
| from x | 0 | 2 | 3 |
| from y | 2 | 0 | 1 |
| from z | 3 | 1 | 0 |

Each node's table holds its own row (the vector it sends) plus the last vector from each neighbour.

**News spreads one hop per exchange**, so the routers farthest from a change learn last (four links away → exchange 3). A cost can still improve later: a first reaches c at 9 through b, then at 4 through d.

### Good news travels fast; bad news counts to infinity
*x–y = 4, y–z = 1, x–z = 50 (slides 61–62)*
- **Cost falls** (x–y 4 → 1): y tells z, z switches to 2 and tells y — **settled in 2 updates**. A lower cost is a real path, usable at once.
- **Cost rises** (x–y 4 → 60): y believes z's old "5 to x", not knowing it runs **through y**, so y goes via z at 6; z hears 6 and adds 1 → 7; y → 8 … a **routing loop**, each adding the 1 between them: **counting to infinity**. It stops only at z's own link (50): **47 updates**. Had the link failed, never.

> [!tip] Poisoned reverse
> If z reaches x **through y**, z tells y its cost to x is **∞** (its own table keeps the true cost). Now when x–y rises to 60, y can't turn to z; z's direct link (50) becomes cheaper, z tells y 50, y goes via z at 51 — **settled in 3 updates** instead of 47.
> **Limit:** a loop through **three or more** routers can still count to infinity.

Compare: [[Link State vs Distance Vector]].
