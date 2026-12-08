**Fast retransmit:** after **three duplicate ACKs** for the same byte, the sender resends the missing segment **at once**, without waiting for its timer. Duplicates mean later segments are arriving, so the one asked for was probably lost, not delayed.

*One lost segment, three duplicates that all ask for byte 100 (slide 93)*

```mermaid
sequenceDiagram
    participant A as Host A (sender)
    participant B as Host B (receiver)
    A->>B: Seq=92, 8 bytes
    A-xB: Seq=100, 20 bytes (lost)
    A->>B: Seq=120, 15 bytes
    A->>B: Seq=135, 6 bytes
    A->>B: Seq=141, 16 bytes
    B->>A: ACK=100
    B->>A: ACK=100 (duplicate 1)
    B->>A: ACK=100 (duplicate 2)
    B->>A: ACK=100 (duplicate 3)
    Note over A: fast retransmit: resend Seq=100 now
    A->>B: Seq=100, 20 bytes
    Note over B: gap filled: bytes 92–156 delivered
    B->>A: ACK=157
```

On the slide the resend happens **190 ms before** the timer would have sent it. In [[TCP Tahoe and Reno|TCP Reno]] three duplicates also trigger fast recovery (halve cwnd instead of restarting).
