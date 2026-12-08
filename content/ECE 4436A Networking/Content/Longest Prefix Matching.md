**Destination-based forwarding:** each forwarding-table entry is a **prefix** (the leading bits of a 32-bit destination address). **Longest prefix matching:** when several entries match an address, use the entry with the **longest prefix**. A **default entry** (0 bits) is used when nothing else matches.

*Forwarding table (slide 14)*

| Entry | Prefix | Length | Link |
|---|---|---|---|
| 0 | `11001000 00010111 00010*** ********` | 21 | 0 |
| 1 | `11001000 00010111 00011000 ********` | 24 | 1 |
| 2 | `11001000 00010111 00011*** ********` | 21 | 2 |
| 3 | default | 0 | 3 |

| Datagram | Destination | Matches | Out |
|---|---|---|---|
| A | 200.23.**22**.161 = `…00010110 …` | entry 0 only | link 0 |
| B | 200.23.**24**.170 = `…00011000 …` | entries 1 **and** 2 → 1 is longer | link 1 |
| C | 200.23.**8**.170 = `…00001000 …` | none | link 3 (default) |

**Why the rule is needed:** a prefix stands for a range. 21 fixed bits leave 11 free → 2¹¹ = **2,048 addresses**. Entry 1's 2⁸ = 256 addresses lie **inside** entry 2's range, so both match B; the more specific one wins. This is also what lets a customer keep its block when it changes provider ([[Route Aggregation]]).
