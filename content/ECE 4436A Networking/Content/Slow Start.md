**Slow start** is the phase in which **cwnd starts at 1 MSS** and grows by **1 MSS for every segment acknowledged** — which **doubles** it every round trip (1, 2, 4, 8 …) — until a loss occurs or cwnd reaches a threshold. Adding 1 MSS per RTT from a standing start would take minutes to reach a useful rate.

**Slow-start threshold (ssthresh):** the cwnd at which slow start ends. It starts very high, so the first slow start runs until a loss. **Each loss sets ssthresh = cwnd / 2.**

| cwnd vs ssthresh | Phase | Growth |
|---|---|---|
| below | **slow start** | doubles each RTT (+1 MSS per ACK) |
| at or above | **congestion avoidance** | +1 MSS each RTT ([[Congestion Window|AIMD]]) |

*Example (slide 110):* a timeout at cwnd = 32 MSS → ssthresh = 16. After the restart cwnd doubles 1, 2, 4, 8, 16, then creeps +1 per RTT (17 … 23, 24) toward the 32 at which it failed before.

*TCP congestion control as a state machine*

```mermaid
stateDiagram-v2
    [*] --> SlowStart : cwnd = 1 MSS, ssthresh very high
    SlowStart --> SlowStart : new ACK / cwnd += 1 MSS
    SlowStart --> CongestionAvoidance : cwnd ≥ ssthresh
    CongestionAvoidance --> CongestionAvoidance : window ACKed / cwnd += 1 MSS
    SlowStart --> SlowStart : timeout / ssthresh = cwnd/2, cwnd = 1
    CongestionAvoidance --> SlowStart : timeout / ssthresh = cwnd/2, cwnd = 1
    CongestionAvoidance --> CongestionAvoidance : 3 dup ACKs (Reno) / ssthresh = cwnd/2, cwnd = ssthresh
```

See [[TCP Tahoe and Reno]] for how the two loss signals differ.
