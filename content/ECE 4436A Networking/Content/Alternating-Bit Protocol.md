The **alternating-bit protocol** is another name for **rdt3.0**, because its sequence number alternates between 0 and 1. **Retransmission after a timeout** recovers from a lost packet *or* a lost acknowledgment, and the [[One-Bit Sequence Numbers|sequence number]] makes every duplicate a retransmission creates harmless.

**New in rdt3.0** (receiver unchanged from rdt2.2):
- `start_timer` on every send and every resend · `stop_timer` on an intact, expected ACK · event `timeout` → `udt_send(sndpkt)`, `start_timer`.
- A damaged or **duplicate ACK is now ignored** (Λ) — the timer handles it.
- The timer is set to **somewhat more than one RTT**.

*rdt3.0 sender (slide 62)*

```mermaid
flowchart LR
    w0(("Wait for call 0<br>from above")) -- "rdt_send(data)<br>──────<br>sndpkt=make_pkt(0,data,checksum)<br>udt_send(sndpkt)<br>start_timer" --> a0(("Wait for<br>ACK 0"))
    w0 -- "rdt_rcv(pkt)<br>──────<br>Λ" --> w0
    a0 -- "rdt_rcv(pkt) && (corrupt(pkt) || isACK(pkt,1))<br>──────<br>Λ" --> a0
    a0 -- "timeout<br>──────<br>udt_send(sndpkt)<br>start_timer" --> a0
    a0 -- "rdt_rcv(pkt) && notcorrupt(pkt) && isACK(pkt,0)<br>──────<br>stop_timer" --> w1(("Wait for call 1<br>from above"))
    w1 -- "rdt_rcv(pkt)<br>──────<br>Λ" --> w1
    w1 -- "rdt_send(data)<br>──────<br>sndpkt=make_pkt(1,data,checksum)<br>udt_send(sndpkt)<br>start_timer" --> a1(("Wait for<br>ACK 1"))
    a1 -- "rdt_rcv(pkt) && (corrupt(pkt) || isACK(pkt,0))<br>──────<br>Λ" --> a1
    a1 -- "timeout<br>──────<br>udt_send(sndpkt)<br>start_timer" --> a1
    a1 -- "rdt_rcv(pkt) && notcorrupt(pkt) && isACK(pkt,1)<br>──────<br>stop_timer" --> w0
```

**Three scenarios, all handled:**

| Scenario | What happens |
|---|---|
| **Lost packet** (pkt1) | nothing comes back → timeout → pkt1 resent → ack1. Cost: one timeout + one retransmission. |
| **Lost ACK** (ack1) | sender can't tell this from a lost packet → resends pkt1 → receiver sees a **duplicate**, discards it, sends ack1 again. App receives pkt1 exactly once. |
| **Premature timeout** (ack1 only delayed) | sender resends anyway → receiver discards the duplicate and re-ACKs → sender ignores the extra ack1. Both duplicates harmless. |

*Lost packet (slide 63)*

```mermaid
sequenceDiagram
    participant S as Sender
    participant R as Receiver
    S->>R: pkt0
    R->>S: ack0
    S-xR: pkt1 (lost)
    Note over S: timeout
    S->>R: pkt1, resent
    R->>S: ack1
```

> [!warning] What it lacks: efficiency
> One packet, then a full round trip waiting. On a fast, long link it is idle almost all the time → [[Sender Utilization]].
