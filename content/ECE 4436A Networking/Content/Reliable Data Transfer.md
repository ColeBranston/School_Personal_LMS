**Reliable data transfer (rdt):** the application sees a **reliable channel** (nothing lost, nothing corrupted, nothing out of order); an rdt protocol builds it on top of an **unreliable channel** that may corrupt or lose a packet and says nothing about either. How hard this is depends entirely on that bottom channel — every mechanism answers one specific way it misbehaves.

**The four interface calls** (data goes down, a packet goes across, data comes up):

| Call | Called by | Does |
|---|---|---|
| `rdt_send(data)` | the sending app, from above | hands data to the sender side |
| `udt_send(packet)` | the sender side | puts a packet on the unreliable channel |
| `rdt_rcv(packet)` | the channel, from below | a packet arrives at the receiver side |
| `deliver_data(data)` | the receiver side | passes data up to the receiving app |

Every line of protocol code reacts to one of these calls, which is why the spec is a state machine and not a list of steps.

![[Finite-State Machine]]

**Building it one repair at a time:**

| Version | Channel assumed | Adds | Still lacks |
|---|---|---|---|
| **rdt1.0** | perfect | nothing | any way to detect damage |
| **rdt2.0** | bit errors in data | checksum, ACK/NAK, kept copy ([[ARQ]]) | a safe response to a damaged reply |
| **rdt2.1** | errors in data and replies | 1-bit sequence number | economy (two kinds of reply) |
| **rdt2.2** | same | numbered ACKs, no NAK | recovery from loss |
| **rdt3.0** | errors **and loss** | countdown timer | efficiency |

### rdt1.0 — a perfectly reliable channel

Each side needs **one state and one transition**. Sender: `rdt_send(data)` → `packet=make_pkt(data)`, `udt_send(packet)`. Receiver: `rdt_rcv(packet)` → `extract(packet,data)`, `deliver_data(data)`. Nothing is checked or sent back: no ACK, sequence number or timer. All the reliability comes from the channel; if a bit flips, the receiver cannot tell and cannot report it.

*rdt1.0 sender and receiver (slide 44)*

```mermaid
flowchart LR
    s(("Wait for call<br>from above")) -- "rdt_send(data)<br>──────<br>packet=make_pkt(data)<br>udt_send(packet)" --> s
    r(("Wait for call<br>from below")) -- "rdt_rcv(packet)<br>──────<br>extract(packet,data)<br>deliver_data(data)" --> r
```

Next: [[ARQ]] → [[One-Bit Sequence Numbers]] → [[Alternating-Bit Protocol]].
