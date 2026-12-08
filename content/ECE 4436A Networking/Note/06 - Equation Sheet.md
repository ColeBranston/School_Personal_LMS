---
source: derived from 06 - Data Center and Wireless Networks
tags: [ECE4436A, Networking, EquationSheet]
---

# Chapter 6 — Equation Sheet

> Companion sheet for [[06 - Data Center and Wireless Networks]]. Symbols: $k$ switch ports · $n$ flows on a link · $C$ link capacity.

## Data center capacity

| Quantity | Formula |
|---|---|
| Oversubscription | $\dfrac{\sum \text{capacity toward hosts}}{\sum \text{capacity toward core}}$ |
| Per-host rate, all sending | uplink capacity ÷ hosts (= host rate ÷ oversubscription) |
| Equal share of a link | $C / n$ |
| Bisection bandwidth | least capacity across a cut into equal-host halves; **full** if = what one half can send |

## Fat tree from k-port switches

| Quantity | Formula |
|---|---|
| Pods | $k$ |
| TOR + tier-2 per pod | $k/2 + k/2$ |
| Hosts per TOR | $k/2$ |
| Core (tier-1) switches | $(k/2)^2$ |
| Hosts | $k^3/4$ |
| Switches | $k^2 + (k/2)^2$ |

## ECMP

$$\text{uplink} = \text{hash(src IP, dst IP, src port, dst port, protocol)} \bmod (\text{number of uplinks})$$

## Wireless

- Higher SNR → lower BER; faster modulation → higher BER at the same SNR.
- Bits per symbol: BPSK 1 · QAM16 4 · QAM256 8. Pick the fastest scheme meeting the BER target.
- Radio: sends ~100 mW, hears ~10⁻⁷ mW — a billion to one.

## Quick worked-number reference

| Scenario | Result |
|---|---|
| 40 hosts × 10 Gb/s, 2 × 100 Gb/s up | 2:1 · 5 Gb/s each |
| 40 flows through one 100 Gb/s link | 2.5 Gb/s each (4:1) |
| same, links at 400 Gb/s | 10 Gb/s each |
| fat tree k = 4 / 24 / 48 | 16 / 3,456 / 27,648 hosts · 20 / 720 / 2,880 switches |
| tree vs fat tree bisection | 100 of 400 Gb/s (¼) · 80 of 80 Gb/s (full) |
| hash 51,203, 4 uplinks | uplink 3 |
| ECMP collision, L1 L2 at 100 + S1 S2 at 10 | 120 of 220 Gb/s carried |
| SNR 34 / 26 / 15 dB | 8 / 4 / 1 Mbps |
| 100,000-host data center, monthly | ≈ $12 M: hosts 45 % · infrastructure 25 % · power 15 % · network 15 % |
