The **Bellman-Ford equation**: a node finds its least cost to a destination from **its own link costs** and the **least costs its neighbours report**:

$$D_s(t) = \min_{n}\ \{\, c(s,n) + D_n(t) \,\}$$

$s$ = the node computing · $t$ = the destination · $n$ = each neighbour of $s$ in turn. The neighbour achieving the minimum is the **next hop** — the forwarding-table entry.

**Worked example (slide 58):** router u wants its least cost to z; it sees only its own three links.

| Neighbour n | 1 · c(u,n) | 2 · n reports $D_n(z)$ | 3 · sum |
|---|---|---|---|
| v | 2 | 5 | 7 |
| x | 1 | 3 | **4** |
| w | 5 | 3 | 8 |

4 · $D_u(z) = \min\{7, 4, 8\} = 4$, **next hop x** — the same answer [[Dijkstra's Algorithm]] gave from the full graph.

The algorithm built on this equation: [[Distance-Vector Algorithm]].
