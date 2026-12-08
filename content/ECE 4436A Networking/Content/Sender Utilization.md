**Sender utilization** is the fraction of time the sender is actually busy sending bits into the channel. A stop-and-wait sender transmits for $L/R$ in every cycle of $RTT + L/R$:

$$U_{sender} = \frac{L/R}{RTT + L/R} \qquad \text{throughput} = \frac{L}{RTT + L/R}$$

With $N$ packets in flight ([[Pipelining]]):

$$U_{sender} = \frac{N \cdot L/R}{RTT + L/R}$$

**Worked example (slides 68–70):** $L$ = 1000 bytes = 8000 bits, $R$ = 1 Gb/s, RTT = 30 ms.
- $L/R$ = 8000 / 10⁹ = **8 µs** = 0.008 ms (1/3750 of the round trip)
- Stop-and-wait: $U$ = 0.008 / 30.008 ≈ **0.00027 = 0.027 %**; throughput = 8000 bits / 30.008 ms ≈ **267 kb/s** on a 1 Gb/s link
- $N = 3$: $U$ ≈ 0.00080 = **0.080 %**, ≈ **800 kb/s** (three times)
- Full utilization needs $N \cdot L/R \ge RTT + L/R$ → $N \ge 30.008 / 0.008$ = **3,751** packets

Throughput grows in proportion to $N$ until the link rate is the limit. Whether the *network* can carry that many packets at once is [[Congestion Control]].
