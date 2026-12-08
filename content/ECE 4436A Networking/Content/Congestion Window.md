The **congestion window (cwnd)** is the sender's **own** limit on unacknowledged bytes: no header carries it. Raised while segments are acknowledged; cut on congestion. It protects the network, as **rwnd** ([[Flow Control]]) protects the receiver. The smaller of the two caps the data in flight:

$$\text{LastByteSent} - \text{LastByteAcked} \le \min(\text{cwnd}, \text{rwnd})$$

$$\text{rate} \approx \frac{\text{cwnd}}{RTT} \quad\text{(while cwnd is the smaller)}$$

### AIMD — additive increase, multiplicative decrease
- **Additive increase:** cwnd grows by **1 MSS** each time a whole window is acknowledged — about once per round trip.
- **Multiplicative decrease:** cwnd is **halved** when three duplicate ACKs report a loss.

*The sawtooth: eight round trips to climb from 8 to 16 MSS, one loss to fall back, for the life of the connection (slide 108).*

```mermaid
xychart-beta
    title "AIMD sawtooth (cwnd in MSS)"
    x-axis "round trips" [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18]
    y-axis "cwnd" 0 --> 18
    line [8, 9, 10, 11, 12, 13, 14, 15, 16, 8, 9, 10, 11, 12, 13, 14, 15, 16]
```

> [!warning] Diagram check
> `xychart-beta` needs a recent Obsidian. If it shows an error, the shape is: a straight climb of +1 MSS per RTT from 8 to 16, a drop to 8, repeat.

**Average throughput (optional reading):** the window climbs linearly from W/2 to W, so its average is **0.75 W**:
$$\text{avg throughput} \approx \frac{0.75 \cdot W \cdot MSS}{RTT}$$
e.g. W = 24 MSS of 1,500 B (12,000 bits), RTT = 100 ms → 0.75 × 24 × 12,000 / 0.1 = **2.16 Mb/s**.

Starting from a standing start: [[Slow Start]].
