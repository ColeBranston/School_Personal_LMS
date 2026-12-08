**BGP route selection:** a router with several routes to one prefix applies **four rules in order**; a later rule is used only to break a tie left by those above it.

1. **Highest local preference** — a value the AS sets on each route by its own **policy**, usually money: a route through a **paying customer** beats one through a provider. Default in router software: **100**.
2. **Shortest AS-PATH** — fewest ASs.
3. **Closest NEXT-HOP** — [[Hot Potato Routing]]: the exit this AS reaches at least cost.
4. **Lowest BGP identifier** — a 32-bit number naming each BGP router (usually one of its IPv4 addresses); an arbitrary tie-break leaving exactly one route.

*Same two routes as the hot-potato example (slide 72)*

| Rule | Route via 2a (AS2 AS3) | Route via 3d (AS3) | Result |
|---|---|---|---|
| 1 local pref | 100 | 100 | tie |
| 2 AS-PATH | 2 ASs | **1 AS** | **3d wins** |
| 3, 4 | — | — | never consulted |

Forwarding entry at 1b: **(x, interface 1)** — toward 3d. Hot potato alone would have picked 2a.

> [!tip] Policy, not distance
> This is why routing between networks is decided by **policy**: rule 1 comes before any notion of length, and even "length" is counted in ASs, not links.
