The **subnet mask** marks the network bits with 1s and the host bits with 0s. It is **not an address**. Setting the address's host bits to 0 — **address AND mask** — gives the network address.

- **Prefix length /x:** the first $x$ bits are the network part.
- **Mask:** $x$ ones then zeros; per octet, add the weights (128 64 32 16 8 4 2 1) of its ones.
- **CIDR notation** (Classless Inter-Domain Routing): the network address, then `/x`, e.g. `130.47.85.128/26`. The split may fall at **any bit**.

**Worked example (slide 31):** 130.47.85.150 /26
- 26 = 8 + 8 + 8 + 2 ones → mask **255.255.255.192** (128 + 64 = 192)
- last octet: 150 = `10010110` AND `11000000` = `10000000` = 128
- network address **130.47.85.128**, written **130.47.85.128/26**

| /x | Mask | /x | Mask |
|---|---|---|---|
| /24 | 255.255.255.0 | /28 | 255.255.255.240 |
| /25 | 255.255.255.128 | /29 | 255.255.255.248 |
| /26 | 255.255.255.192 | /30 | 255.255.255.252 |
| /27 | 255.255.255.224 | /23 | 255.255.254.0 |
| /20 | 255.255.240.0 | /16 | 255.255.0.0 |
