**Request to send (RTS) / clear to send (CTS):** before a **long** frame, a station sends a short **RTS**; the access point's **CTS** reaches **every** station — including ones hidden from the sender — and a hidden station **holds off for the duration the CTS names**. Solves the [[Hidden Terminal Problem]] for the data frame.

```mermaid
sequenceDiagram
    participant H1 as Station H1
    participant AP as Access point
    participant H2 as Station H2 (hidden from H1)
    Note over H1: DIFS
    H1->>AP: RTS
    Note over AP: SIFS
    AP->>H1: CTS
    AP->>H2: CTS (heard by all)
    Note over H2: holds off for the duration named in the CTS
    H1->>AP: data frame
    AP->>H1: ACK
    Note over H2: may contend again
```

The long data frame was protected: a collision could only have hit the **short RTS**, which is cheap to repeat. The reservation ends with the ACK.
