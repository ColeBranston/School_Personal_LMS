The **three-way handshake** — SYN, SYNACK, ACK — lets each end choose an **initial sequence number** at random and acknowledge the other's. The client may send data with the third segment, **one round trip** after it began.

**Why two messages are not enough** (request + reply): a server can't tell a delayed old message from a new one.
- *Failure 1:* a delayed old `connect(x)` arrives after the client has left; the server opens x again for no client — a **half-open connection**.
- *Failure 2:* a delayed old `data(x+1)` fits the reopened x and is **delivered twice**.
- One cause: nothing says which attempt a message belongs to, and nothing proves the client is still there. Fix: a third message + fresh ISNs per connection.

*Opening a connection (slide 96)*

```mermaid
sequenceDiagram
    participant C as Client
    participant S as Server
    Note over C: CLOSED
    Note over S: LISTEN
    C->>S: SYN (S=1), Seq = client_isn
    Note over C: SYN_SENT
    Note over S: SYN_RCVD
    S->>C: SYNACK (S=1, A=1), Seq = server_isn, Ack = client_isn + 1
    Note over C: ESTABLISHED
    C->>S: ACK (A=1), Seq = client_isn + 1, Ack = server_isn + 1, data may follow
    Note over S: ESTABLISHED
```

- SYNACK's Ack proves the SYN arrived; the final ACK proves the client is still there.
- A **SYN uses one sequence number**, which is why each acknowledgment adds 1.

Closing: [[TCP Connection Teardown]].
