**Addresses are handed down a hierarchy:** a **regional registry** allocates a block to a provider, the provider divides it among customers, and only organizations put addresses on hosts. Each level divides the block it received.

*NorthNet ISP gets 200.23.16.0/20 and borrows 3 bits → eight /23s (slide 40)*

| Org | Third octet (bits) | Block |
|---|---|---|
| 0 | `0001 000`0 = 16 | 200.23.16.0/23 |
| 1 | `0001 001`0 = 18 | 200.23.18.0/23 |
| 2 | 20 | 200.23.20.0/23 |
| … | … | … |
| 7 | `0001 111`0 = 30 | 200.23.30.0/23 |

8 × 512 = 4,096 addresses, 510 hosts each. Org 7 may split its /23 into 200.23.30.0/24 and 200.23.31.0/24 without asking NorthNet — the block is its own.

**Route aggregation:** a provider **advertises one prefix** for all its customers ("to advertise a prefix" = tell other networks it is reached through you). A router elsewhere keeps **one row per provider**: 2 rows (200.23.16.0/20 → port 1, 199.31.48.0/20 → port 2) instead of 16.

**When a customer changes provider:** Org 1 moves to SouthNet but keeps 200.23.18.0/23, which lies outside SouthNet's /20. SouthNet now advertises 199.31.48.0/20 **and** 200.23.18.0/23. Routers add one row, and [[Longest Prefix Matching]] does the rest:
- 200.23.18.9 matches the /20 (port 1) and the /23 (port 2) → **longest wins: port 2**, SouthNet.
- 200.23.20.9 matches only the /20 → port 1, NorthNet.

The /20 still serves the seven customers who stayed; the move cost every router one more row.
