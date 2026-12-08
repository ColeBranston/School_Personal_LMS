---
source: derived from 04 - The Network Layer and Routing
tags: [ECE4436A, Networking, EquationSheet]
---

# Chapter 4 — Equation Sheet

> Companion sheet for [[04 - The Network Layer and Routing]]. Symbols: $x$ given prefix length · $b$ bits borrowed · $h$ host bits left · $c(x,y)$ link cost · $D_s(t)$ least cost from s to t · $w_i$ WFQ weight · $R$ link rate.

## Addressing

| Quantity | Formula |
|---|---|
| Host bits in a block | $32 - x$ |
| Addresses in a block | $2^{32-x}$ |
| Usable hosts | $2^{h} - 2$ (minus network and broadcast) |
| Network address | address AND mask (host bits → 0) |
| Broadcast address | host bits → 1 |
| Subnets from $b$ borrowed bits | $2^b$, each of $2^{h}$ addresses, $h = 32 - x - b$ |
| Bits for $S$ subnets | smallest $b$ with $2^b \ge S$ |
| Bits for $H$ hosts | smallest $h$ with $2^h - 2 \ge H$, then $b = 32 - x - h$ |
| Subnet $k$ starts at | $k \times 2^h$ (in the octet where host bits begin) |
| Range of a prefix | $2^{32-x}$ addresses (21-bit prefix → 2,048) |

**Octet weights:** 128 64 32 16 8 4 2 1. Mask octets: 128, 192, 224, 240, 248, 252, 254, 255.

## Forwarding and routers

- Longest prefix wins; the default entry is length 0.
- Line-speed budget: $t = \dfrac{\text{bits}}{R}$ — 64 B at 100 Gb/s = **5.12 ns**.
- Crossbar crosspoints: $N^2$. Memory fabric: each packet crosses twice → < ½ memory rate.
- WFQ guaranteed rate: $R \cdot \dfrac{w_i}{\sum_j w_j}$

## Routing

$$\text{Dijkstra update: } D(t) = \min\big(D(t),\ D(m) + c(m,t)\big) \qquad \approx n^2 \text{ operations}$$

$$\text{Bellman-Ford: } D_s(t) = \min_n \big\{ c(s,n) + D_n(t) \big\}$$

Link-state messages ≈ $n \times E$. Poisoned reverse: advertise ∞ to the neighbour you route through.

## BGP selection order

1 highest local pref → 2 shortest AS-PATH → 3 closest NEXT-HOP (hot potato) → 4 lowest BGP identifier.

## IPv6 / MTU

- IPv4 header 20 B (+≤ 40 options); IPv6 header 40 B fixed; fragment header 8 B.
- Payload in an MTU: $MTU - 40 - 8$ per IPv6 fragment (1280 → 1232 bytes).

## Quick worked-number reference

| Scenario | Result |
|---|---|
| 130.47.85.150/26 | mask 255.255.255.192 · network 130.47.85.128 |
| 223.1.1.0/24 | 254 hosts · broadcast .255 |
| 200.23.16.0/23 | 200.23.16.0 – 200.23.17.255 · 510 hosts |
| ≥ 6 subnets from /24 | b = 3 · /27 · .224 · 8 × 32 (30 hosts) |
| ≥ 500 hosts from /16 | h = 9 · b = 7 · /23 · 255.255.254.0 · 128 subnets × 510 |
| /20 into /23s | 8 blocks × 512 |
| Dijkstra from u | v 2 · x 1 · y 2 · w 3 · z 4 · all but v leave on (u,x) |
| u to z by Bellman-Ford | min{2+5, 1+3, 5+3} = 4 via x |
| Count to infinity, x–y 4 → 60, x–z 50 | 47 updates · 3 with poisoned reverse |
| 1500 B IPv6 into 1280 MTU | 1280 + 276 bytes |
| Traceroute: router at hop k | ICMP 11/0; destination ICMP 3/3 |
