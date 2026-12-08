A **one-bit sequence number** lets the receiver answer its whole question — *is this new data, or the packet I already have?* Under [[ARQ|stop-and-wait]] only two packets can ever be arriving (the one just sent and its successor), so two values, **0 and 1**, are enough. A pipelined sender with many packets in flight would need more ([[Pipelining]]).

A duplicate is recognized **by its number, not its contents**, and is **acknowledged again** (the first ACK evidently didn't get through) but **never delivered twice**.

### rdt2.1
- Data packets carry `0` / `1`, alternating; the number lives in the **sender's state**, not a variable (4 states each side → sender: *Wait for call 0*, *Wait for ACK/NAK 0*, *Wait for call 1*, *Wait for ACK/NAK 1*).
- Replies now carry a **checksum**; a damaged reply is treated as a NAK: `corrupt(pkt) || isNAK(pkt)` → resend.
- Correct over a channel that damages packets **and** replies; what it lacks is economy — two kinds of reply where one would do.

### rdt2.2 — no NAK
Every ACK carries the **number of the last packet received intact**: `make_pkt(ACK,0,checksum)`. An ACK for the *other* packet does a NAK's job.

**Duplicate acknowledgment:** an ACK for a packet already acknowledged — a sign the next packet has not arrived intact.

*rdt2.2 sender (slide 58)*

```mermaid
flowchart LR
    w0(("Wait for call 0<br>from above")) -- "rdt_send(data)<br>──────<br>sndpkt=make_pkt(0,data,checksum)<br>udt_send(sndpkt)" --> a0(("Wait for<br>ACK 0"))
    a0 -- "rdt_rcv(pkt) && (corrupt(pkt) || isACK(pkt,1))<br>──────<br>udt_send(sndpkt)" --> a0
    a0 -- "rdt_rcv(pkt) && notcorrupt(pkt) && isACK(pkt,0)<br>──────<br>Λ" --> w1(("Wait for call 1<br>from above"))
    w1 -- "rdt_send(data)<br>──────<br>sndpkt=make_pkt(1,data,checksum)<br>udt_send(sndpkt)" --> a1(("Wait for<br>ACK 1"))
    a1 -- "rdt_rcv(pkt) && (corrupt(pkt) || isACK(pkt,0))<br>──────<br>udt_send(sndpkt)" --> a1
    a1 -- "rdt_rcv(pkt) && notcorrupt(pkt) && isACK(pkt,1)<br>──────<br>Λ" --> w0
```

*rdt2.2 receiver (slide 58)*

```mermaid
flowchart LR
    r0(("Wait for 0<br>from below")) -- "rdt_rcv(pkt) && notcorrupt(pkt) && has_seq0(pkt)<br>──────<br>extract, deliver_data<br>sndpkt=make_pkt(ACK,0,checksum)<br>udt_send(sndpkt)" --> r1(("Wait for 1<br>from below"))
    r1 -- "rdt_rcv(pkt) && (corrupt(pkt) || has_seq0(pkt))<br>──────<br>sndpkt=make_pkt(ACK,0,checksum)<br>udt_send(sndpkt)" --> r1
    r1 -- "rdt_rcv(pkt) && notcorrupt(pkt) && has_seq1(pkt)<br>──────<br>extract, deliver_data<br>sndpkt=make_pkt(ACK,1,checksum)<br>udt_send(sndpkt)" --> r0
    r0 -- "rdt_rcv(pkt) && (corrupt(pkt) || has_seq1(pkt))<br>──────<br>sndpkt=make_pkt(ACK,1,checksum)<br>udt_send(sndpkt)" --> r0
```

> [!warning] What rdt2.2 still lacks
> If a packet or its ACK is **lost**, no reply ever arrives and the sender waits forever — nothing measures how long it has waited. → [[Alternating-Bit Protocol]].
