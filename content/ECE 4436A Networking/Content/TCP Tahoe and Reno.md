Both a **timeout** and **three duplicate ACKs** report the same event, a lost segment; the sender watches for both, and the duplicates usually arrive first. **Either signal sets ssthresh = cwnd / 2 and resends the segment**; they differ in where cwnd restarts.

| Signal | TCP Reno | TCP Tahoe (1988) |
|---|---|---|
| **Timeout** | cwnd = **1 MSS**, then [[Slow Start]] up to ssthresh, then +1 MSS/RTT | same |
| **3 duplicate ACKs** | resend at once ([[Fast Retransmit]]); **cwnd = ssthresh** — halved, not restarted (**fast recovery**); then congestion avoidance +1 MSS/RTT | no fast recovery: restart at **1 MSS** here too |

*Worked comparison (slide 111):* loss at cwnd = 16 → ssthresh = 8 in both cases. Six round trips later, the timeout's window is **11 MSS** (1, 2, 4, 8, 9, 10, 11) and the Reno 3-dup-ACK window is **14 MSS** (8, 9 … 14): three segments ahead.

> [!tip] Exam pattern
> "Predict cwnd after a timeout or three duplicate ACKs": compute ssthresh = cwnd/2 first, then ask *which signal* and *which version* to decide whether cwnd goes to 1 or to ssthresh.
