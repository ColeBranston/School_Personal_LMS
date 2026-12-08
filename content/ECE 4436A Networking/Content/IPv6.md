The **IPv6** header is **40 bytes, fixed** — twice IPv4's — yet gives every router **less to do**.

**Fields:** version (= 6) · **traffic class** (8 bits: DSCP + ECN) · **flow label** (20 bits, new) · **payload length** (16, was total length) · **next header** (8, was protocol) · **hop limit** (−1 at every router, was TTL) · **source address** and **destination address**, **128 bits** each (2¹²⁸ ≈ 3.4 × 10³⁸).

**Removed from the header, and the work each removal saves a router:**
1. **Fragmentation fields** — routers never split a datagram; only the source may ([[MTU]]).
2. **Header checksum** — nothing to recompute per hop; link and transport layers detect errors.
3. **Options** — moved to **extension headers** after the 40 bytes; most routers skip them.
4. **Header length** — always 40 bytes.

At a router: read the destination and look it up; reduce the hop limit by 1. **Nothing else changes and nothing is recomputed.**

Address notation: eight hex groups, a run of zero groups collapses to `::` (see [[IP Address]]).

Deployment beside IPv4: [[Tunneling]].
