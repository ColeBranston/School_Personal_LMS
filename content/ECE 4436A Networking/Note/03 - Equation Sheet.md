---
source: derived from 03 - The Transport Layer
tags: [ECE4436A, Networking, EquationSheet]
---

# Chapter 3 — Equation Sheet

> Companion sheet for [[03 - The Transport Layer]]. Symbols: $L$ packet size (bits) · $R$ link rate · $RTT$ round-trip time · $N$ window (packets in flight) · $k$ sequence-number bits · $MSS$ max segment size · $W$ window at loss.

## UDP / TCP checksum

1. Add 16-bit words; **wrap any carry** back into the low bit.
2. Checksum = **invert** every bit of the sum.
3. Receiver: sum of all words **+ checksum** = `1111 1111 1111 1111` → accept.

Misses: two flips at the same position in opposite directions; any reordering of words.

## Stop-and-wait and pipelining

| Quantity | Formula |
|---|---|
| Transmission time | $L/R$ |
| Stop-and-wait utilization | $U = \dfrac{L/R}{RTT + L/R}$ |
| Pipelined utilization | $U = \dfrac{N \cdot L/R}{RTT + L/R}$ |
| Throughput | $\dfrac{N \cdot L}{RTT + L/R}$ |
| Window for full link | $N \ge \dfrac{RTT + L/R}{L/R}$ |

## Sequence numbers

| Rule | Formula |
|---|---|
| Sequence space | $2^k$ numbers, $0$ to $2^k-1$, then wrap |
| Selective Repeat window | $N \le 2^{k-1}$ (half the space) |
| TCP next seq | seq + bytes carried |
| TCP ACK | seq received + bytes received (next byte expected) |
| SYN / FIN | each consumes **1** sequence number |
| MSS on Ethernet | $1500 - 20 - 20 = 1460$ bytes |

## Retransmission timeout (α = 1/8, β = 1/4)

$$\text{EstimatedRTT} = 0.875\cdot\text{EstimatedRTT} + 0.125\cdot\text{SampleRTT}$$
$$\text{DevRTT} = 0.75\cdot\text{DevRTT} + 0.25\cdot|\text{SampleRTT}-\text{EstimatedRTT}|$$
$$\text{TimeoutInterval} = \text{EstimatedRTT} + 4\cdot\text{DevRTT}$$

Use the **new** EstimatedRTT in the timeout but the **old** one inside DevRTT (as the slide does). First sample: Est = $R$, Dev = $R/2$, Timeout = $3R$. Each timeout **doubles** the interval; a new ACK resets it. No sample from a retransmitted segment (Karn).

## Windows

$$\text{rwnd} = \text{RcvBuffer} - (\text{LastByteRcvd} - \text{LastByteRead})$$
$$\text{LastByteSent} - \text{LastByteAcked} \le \min(\text{cwnd},\ \text{rwnd})$$
$$\text{rate} \approx \text{cwnd}/RTT \qquad \text{avg throughput} \approx \frac{0.75\,W\cdot MSS}{RTT}$$

## Congestion window rules

| Event | ssthresh | cwnd |
|---|---|---|
| start | very high | 1 MSS |
| ACK in slow start | — | +1 MSS per ACK (×2 per RTT) |
| ACK in congestion avoidance | — | +1 MSS per RTT |
| **timeout** (Reno and Tahoe) | cwnd / 2 | **1 MSS**, slow start |
| **3 dup ACKs, Reno** | cwnd / 2 | **= ssthresh** (halved), congestion avoidance |
| 3 dup ACKs, Tahoe | cwnd / 2 | 1 MSS |

## Quick worked-number reference

| Scenario | Result |
|---|---|
| 1000 B, 1 Gb/s, RTT 30 ms, stop-and-wait | $L/R$ = 8 µs · U = 0.027 % · 267 kb/s |
| same, N = 3 | U = 0.080 % · 800 kb/s |
| same, full link | N ≥ 3,751 |
| SR with k = 2 / 3 / 4 bits | N ≤ 2 / 4 / 8 |
| A ISN 100 sends 40 B; B ISN 500 sends 80 B | B ACKs 140 · A ACKs 580 |
| Sample 131, Est 124.8, Dev 39.4 | Est 125.6 · Dev 31.1 · Timeout 250.0 ms |
| Buffer 4000, 2500 unread | rwnd = 1500 |
| Loss at cwnd 32 | ssthresh 16 |
| Loss at cwnd 16, then 6 RTTs | timeout → 11 MSS · Reno 3-dup → 14 MSS |
| W = 24 MSS, 1500 B, RTT 100 ms | avg ≈ 2.16 Mb/s |
