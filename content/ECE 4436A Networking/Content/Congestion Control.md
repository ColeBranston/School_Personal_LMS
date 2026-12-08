**Congestion control** protects the **shared network** from overload. It and [[Flow Control]] both limit how much a sender may have in flight and both are called a window, but they differ in what runs out of room and how the sender finds out:

| | Flow control | Congestion control |
|---|---|---|
| Protects | the receiver | the network |
| Runs out of room | the receiver's buffer; only the two hosts are involved | a router queue shared by many connections that know nothing of each other |
| Sender finds out | **it is told**: rwnd in every segment | in standard TCP **nothing tells it**: it infers congestion from **loss and growing RTT** |
| Analogy | parking garage, "3 spaces free" sign | traffic jam: slower trip = growing RTT, turned away = loss |

**The three costs of congestion:**
1. **Queueing delay** (unlimited buffer, 2 senders, rate R): throughput per host can never pass **R/2**, and the wait grows **without bound** as the load nears R/2.
2. **Retransmissions** (finite buffer): every copy, needed or not, takes a slot new data could use. Goodput falls from R/2 (perfect knowledge) to **R/3** (resend only lost) to **R/4** (needless copies too).
3. **Wasted upstream capacity** (multi-hop): a packet dropped at R2 already crossed link 1 for nothing. Past a point, sending harder delivers less: **congestion collapse** (1 of every 10 reaches C).

**Two approaches:**
- **End-to-end:** the network gives no signal; the sender infers congestion from losses and delays (TCP).
- **Network-assisted — Explicit Congestion Notification (ECN):** a router whose queue is filling sets the **CE** (congestion experienced) bits in the **IP header**; the receiver sets **ECE** (ECN-Echo) in its TCP header; the sender halves its rate as for a loss and sets **CWR** (congestion window reduced) so the receiver stops setting ECE. **Nothing is lost or sent twice.**

> [!note] ECN is deployed, but not universal
> It works only if every router on the path marks instead of dropping and both hosts agree during the handshake. Every TCP sender must still detect congestion from its own losses and delays.

How TCP does it: [[Congestion Window]] → [[Slow Start]] → [[TCP Tahoe and Reno]].
