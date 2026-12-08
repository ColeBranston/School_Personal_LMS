**TCP numbers bytes, not segments.**
- **Sequence number** = the number of the segment's **first data byte**. Next seq = seq + bytes carried.
- **Acknowledgment number** = the **next byte expected** = sequence number received + bytes received (**not** seq + 1). It is cumulative.
- Each direction of the full-duplex connection is numbered on its own, from a **randomly chosen initial sequence number**.

**Maximum segment size (MSS):** the largest amount of **application data** one segment may carry; headers are not counted. On Ethernet: 1500 − 20 (IP) − 20 (TCP) = **1460 bytes**.

*500,000-byte file, MSS = 1000:* segments start at seq 0, 1000, 2000, 3000 …

*Browser A (ISN 100) sends a 40-byte request; server B (ISN 500) answers with 80 bytes (slide 82)*

```mermaid
sequenceDiagram
    participant A as Host A (browser)
    participant B as Host B (web server)
    A->>B: Seq=100, ACK=500, 40 bytes (data)
    Note over B: expects 100 + 40 = 140
    B->>A: Seq=500, ACK=140, 80 bytes (data + piggybacked ACK)
    Note over A: expects 500 + 80 = 580
    A->>B: Seq=140, ACK=580, no data (pure ACK)
```

A pure ACK carries no data, so it uses no number: A's next request again carries Seq = 140.
