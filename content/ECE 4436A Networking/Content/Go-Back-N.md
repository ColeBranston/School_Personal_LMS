**Go-Back-N (GBN)** is a sliding-window protocol: at most $N$ packets may be sent and not yet acknowledged, and those $N$ numbers form a **window** that slides forward as ACKs arrive.

- **Sender variables:** `send_base` (oldest unacknowledged) and `nextseqnum` (next to send); when `nextseqnum = send_base + N` the window is full.
- **One timer**, for the oldest unacknowledged packet. When it runs out, **every** unacknowledged packet is sent again.
- **Receiver: no buffer.** It accepts only `expectedseqnum`; anything out of order is **discarded** and the last in-order packet is re-acknowledged (a duplicate ACK).
- **Cumulative acknowledgment:** ACK $n$ confirms every packet up to and including $n$. If ACK 2 is lost, ACK 3 alone still moves `send_base` from 2 to 4.

*N = 4, packet 2 lost (slide 73, Kurose Fig. 3.22)*

```mermaid
sequenceDiagram
    participant S as Sender (N = 4)
    participant R as Receiver
    S->>R: pkt0
    S->>R: pkt1
    S-xR: pkt2 (lost)
    S->>R: pkt3
    R->>S: ACK0
    R->>S: ACK1
    Note over R: pkt3 out of order: discard
    R->>S: ACK1 (duplicate)
    S->>R: pkt4
    S->>R: pkt5
    Note over R: discard 4 and 5
    R->>S: ACK1, ACK1
    Note over S: pkt2 timeout: resend 2, 3, 4, 5
    S->>R: pkt2
    S->>R: pkt3
    S->>R: pkt4
    S->>R: pkt5
    R->>S: ACK2 … ACK5
```

Result on the slide: **ten transmissions for six packets**, done at t = 29 (in units of L/R). One loss resends the whole window. Compare [[Selective Repeat]].
