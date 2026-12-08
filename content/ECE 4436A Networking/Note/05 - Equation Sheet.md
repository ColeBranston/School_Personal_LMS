---
source: derived from 05 - The Link Layer and Local Area Networks
tags: [ECE4436A, Networking, EquationSheet]
---

# Chapter 5 — Equation Sheet

> Companion sheet for [[05 - The Link Layer and Local Area Networks]]. Symbols: $d$ data bits · $r$ CRC bits · $G$ generator ($r+1$ bits) · $D$ data · $R$ CRC remainder / link rate (by context) · $N$ nodes · $p$ transmit probability · $m$ collision count · $L$ frame bits.

## Parity

- Even parity: parity bit makes the **total** number of 1s even. Detects any **odd** number of flips.
- 2-D parity: one flip → failing row × failing column = the bad bit → flip it (FEC).

## CRC (modulo-2: + and − are XOR)

$$R = \text{remainder}\!\left[\frac{D \cdot 2^r}{G}\right] \qquad \text{send } D\,\|\,R$$

- Append $r$ zeros, divide with XOR, keep the last $r$ bits.
- Receiver: remainder of (everything received) ÷ G = 0 → accept.
- Detects all bursts ≤ $r$; longer bursts with prob. $1 - 0.5^r$. CRC-32 miss ≈ 1 in 4.3 × 10⁹.

## Multiple access

| Quantity | Formula |
|---|---|
| Slot / frame time | $L/R$ |
| TDMA / FDMA share | $R/N$ per node, even when alone |
| Slotted ALOHA success per slot | $N p (1-p)^{N-1}$, best at $p = 1/N$ |
| Slotted ALOHA max efficiency | $1/e \approx 0.37$ |
| Pure ALOHA max efficiency | $1/(2e) \approx 0.18$ (vulnerable period 2 frame times) |
| CSMA/CD backoff after collision $m$ | $K \in \{0,\dots,2^{\min(m,10)}-1\}$, wait $K \times 512$ bit times |
| 512 bit times at 100 Mb/s | 5.12 µs |
| Ethernet idle sense / jam | 96 bit times / 32 bits |

## Addressing and frames

- MAC: 48 bits (2⁴⁸ ≈ 281 trillion); IEEE block 24 bits (≈ 16.8 M adapters). Broadcast FF-FF-FF-FF-FF-FF.
- ARP TTL ≈ 20 min.
- Next hop: (dst AND mask) = my network → destination; else → default gateway.
- Ethernet frame 64–1518 B: 6 + 6 + 2 header, 46–1500 data, 4 CRC (+8 preamble, not counted).
- 802.1Q tag 4 B: TPID 0x8100 · 3 priority · 1 DEI · 12 VLAN ID → 4094 usable VLANs.

## Quick worked-number reference

| Scenario | Result |
|---|---|
| D = 101110, G = 1001 | R = 011 · send 101110011 |
| receive 101110011 | remainder 000 → accept |
| receive 101100011 | remainder 010 → discard |
| 16 data bits with 9 ones, even parity | parity bit 1 |
| N = 6 TDMA, one active node | R/6 |
| collision 3 | K ∈ {0 … 7} |
| A: 111.111.111.111/24 → 222.222.222.222 | ARP for gateway 111.111.111.110 |
| VLAN ID bits | 12 → 4096 − 2 = 4094 |
