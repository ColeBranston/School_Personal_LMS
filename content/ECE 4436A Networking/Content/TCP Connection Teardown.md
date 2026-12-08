**Closing a TCP connection:** each side closes **its own direction** with a **FIN** that the other acknowledges. A FIN uses one sequence number, so it is acknowledged as its Seq + 1. The side that closes first waits in **TIME_WAIT** before releasing the connection, so delayed segments die out before the same two ports are reused.

*Client closes first (slide 97)*

```mermaid
sequenceDiagram
    participant C as Client
    participant S as Server
    Note over C,S: ESTABLISHED
    C->>S: 1 · FIN, Seq = x
    Note over C: FIN_WAIT_1
    S->>C: 2 · ACK, Ack = x + 1
    Note over S: CLOSE_WAIT
    Note over C: FIN_WAIT_2
    S->>C: 3 · FIN, Seq = y
    Note over S: LAST_ACK
    C->>S: 4 · ACK, Ack = y + 1
    Note over C: TIME_WAIT
    Note over S: CLOSED
    Note over C: CLOSED (after the wait)
```

Segments 1–2 close the client's direction; 3–4 close the server's.
