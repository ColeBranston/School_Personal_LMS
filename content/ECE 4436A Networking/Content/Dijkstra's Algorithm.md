**Dijkstra's algorithm** is the **link-state** algorithm: given the complete graph, one router computes its least-cost path to every other node.

**Notation:**
- $D(t)$ — least cost found so far from the source to node $t$ (e.g. $D(w) = 4$ by u, x, w)
- $p(t)$ — **predecessor** of $t$: the node just before $t$ on that path
- $N'$ — nodes whose least cost is **final**

**Steps:**
1. **Initialize:** $N' = \{u\}$. For each neighbour $t$ of $u$, $D(t) = c(u,t)$, $p(t) = u$; every other node ∞.
2. **Select:** find the node $m \notin N'$ with the smallest $D(m)$ and add it to $N'$ — its cost is final.
3. **Update:** for each neighbour $t$ of $m$ outside $N'$: $D(t) = \min(D(t),\ D(m) + c(m,t))$; if the cost fell, $p(t) = m$.
4. Repeat 2–3 until every node is in $N'$. With $n$ nodes: $n$ selections, each scanning up to $n$ nodes → **≈ n² operations**.

**Worked run from u** (graph in [[Routing Algorithm]]; slide 55). Entries are D, p; **bold** = selected next.

| Step | N′ | v | w | x | y | z |
|---|---|---|---|---|---|---|
| 0 | u | 2, u | 5, u | **1, u** | ∞ | ∞ |
| 1 | u x | 2, u | 4, x | | **2, x** | ∞ |
| 2 | u x y | **2, u** | 3, y | | | 4, y |
| 3 | u x y v | | **3, y** | | | 4, y |
| 4 | u x y v w | | | | | **4, y** |
| 5 | u x y v w z | | | | | |

> [!note] Ties
> After step 1, v and y are both 2. The slide settles **y** first (step 2) and **v** next (step 3); either order gives the same final costs. Follow the question's tie rule if it gives one.

**Final:** v 2 (via u) · x 1 · y 2 (via x) · w 3 (via y) · z 4 (via y).

**Forwarding table at u** — keeps only the **first link** of each path; a router stores a next hop, never a whole path:

| Destination | v | w | x | y | z |
|---|---|---|---|---|---|
| Link | (u,v) | (u,x) | (u,x) | (u,x) | (u,x) |

*Least-cost tree from u*

```mermaid
flowchart LR
    u((u)) -->|2| v((v))
    u -->|1| x((x))
    x -->|1| y((y))
    y -->|1| w((w))
    y -->|2| z((z))
```

Used inside an AS by [[OSPF]].
