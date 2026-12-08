**Automatic Repeat reQuest (ARQ)** — a reliable transfer protocol that recovers from errors by **retransmission**: the receiver detects damage and reports back, and the sender sends again whatever did not arrive intact. Every ARQ protocol is made of three mechanisms:
1. **Error detection** — a checksum.
2. **Receiver feedback** — **ACK** (positive acknowledgment: arrived intact) or **NAK** (negative: damaged).
3. **Retransmission** — the sender keeps a copy (`sndpkt`) and resends it after a NAK.

**Stop-and-wait:** the sender transmits one packet, then accepts nothing new from above until it learns that packet's fate.

### rdt2.0 — a channel with bit errors

*rdt2.0 sender and receiver (slide 49)*

```mermaid
flowchart LR
    subgraph SENDER
        s0(("Wait for call<br>from above")) -- "rdt_send(data)<br>──────<br>sndpkt=make_pkt(data,checksum)<br>udt_send(sndpkt)" --> s1(("Wait for<br>ACK or NAK"))
        s1 -- "rdt_rcv(pkt) && isNAK(pkt)<br>──────<br>udt_send(sndpkt)" --> s1
        s1 -- "rdt_rcv(pkt) && isACK(pkt)<br>──────<br>Λ" --> s0
    end
    subgraph RECEIVER
        r0(("Wait for call<br>from below")) -- "rdt_rcv(pkt) && corrupt(pkt)<br>──────<br>sndpkt=make_pkt(NAK)<br>udt_send(sndpkt)" --> r0
        r0 -- "rdt_rcv(pkt) && notcorrupt(pkt)<br>──────<br>extract(pkt,data)<br>deliver_data(data)<br>sndpkt=make_pkt(ACK)<br>udt_send(sndpkt)" --> r0
    end
```

The receiver keeps **no memory at all**: it cannot tell a new packet from a second copy of the one it just delivered.

> [!warning] The fatal flaw: a corrupted ACK or NAK
> Replies cross the same channel. If the sender gets a garbled reply:
>
> | Sender's choice | If it was an ACK | If it was a NAK |
> |---|---|---|
> | **send the packet again** | ✗ silent **duplicate** (A delivered twice) | ✓ repaired |
> | **move on to new data** | ✓ correct | ✗ silent **loss** (A never delivered) |
>
> Each choice fails in one column and the sender can't see which column it is in. The fix must change what the **receiver** can tell apart: a new packet from a copy → [[One-Bit Sequence Numbers]].
