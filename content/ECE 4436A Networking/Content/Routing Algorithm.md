A **routing algorithm** sees only **nodes, edges and edge costs**, so the least-cost path it finds depends on the costs chosen.

**The graph model:** $N$ = the set of nodes (one per router) · $E$ = the set of edges (one per link) · $c(x,y)$ = cost of the link from x to y, **∞ if not neighbours** · **path cost** = the sum of link costs along it. Routing seeks the **least-cost path**.

*The six-node network used throughout Part 4 (slide 51)*

```mermaid
flowchart LR
    u((u)) ---|2| v((v))
    u ---|1| x((x))
    u ---|5| w((w))
    v ---|2| x
    v ---|3| w
    x ---|3| w
    x ---|1| y((y))
    w ---|1| y
    w ---|5| z((z))
    y ---|2| z
```

- **Operator-chosen costs:** reflect length, speed, money or policy. u→x→y→z = 1+1+2 = **4** beats u→w→z = 5+5 = 10.
- **All costs 1 (hop count):** the same routes cost 3 and 2 hops — now u→w→z wins. *Same graph, different costs, different answer.*

**Three questions classify an algorithm:**

| Question | Answers |
|---|---|
| 1. Does a router compute from the **complete graph**? | **Centralized / global — link state (LS):** every router floods its own links' state, so each holds the whole graph and computes alone ([[Dijkstra's Algorithm]]). **Decentralized / local — distance vector (DV):** a router knows only its own links; neighbours exchange estimates that improve exchange after exchange ([[Distance-Vector Algorithm]]). |
| 2. Recomputed when the network changes? | **Static** (a person edits them) or **dynamic** (both LS and DV) |
| 3. Does a link cost follow its **traffic**? | **Load-sensitive** (routes oscillate — [[Route Oscillation]]) or **load-insensitive** (used in the Internet today) |
