**Open Shortest Path First (OSPF)** is an **intra-AS**, **link-state** routing protocol: every router floods **link-state advertisements (LSAs)** about its own links to all routers in its area, so all hold the same map, and each computes least-cost paths on it with [[Dijkstra's Algorithm]]. Open, published standard: version 2 is **RFC 2328**.

- LSAs are sent on **every change** and **at least every 30 minutes**, carried **directly in IP** (not TCP/UDP), optionally **authenticated**.
- Link costs are set by the administrator: all 1, or inversely to capacity.

**Areas (hierarchical OSPF):** an AS is divided into areas joined by **area 0, the backbone**. **Area border routers** sit between an area and the backbone; a **gateway router** links to another AS.

*A link fails in Area 1 (slide 66)*
1. a1 and a2 send LSAs.
2. **Only Area 1 floods** them.
3. **Only Area 1 reruns Dijkstra**.
4. Area border routers send the rest of the AS **only a summary** — the cost to reach Area 1's networks, never its links.
5. The rest updates one route from the summary, never seeing Area 1's links.

Result: 5 of 11 routers learned of the failure and reran Dijkstra; 6 of 11 updated one route from a summary.
