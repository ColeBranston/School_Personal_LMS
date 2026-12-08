**ALOHA** is the original **random access** protocol: a node with a frame transmits at the full rate R and deals with collisions afterward.

**Random backoff:** after a collision each node waits a **random** time before retransmitting. Equal waits collide forever (4 collisions, 0 delivered on slide 31); independent random waits separate the senders (1 collision, both delivered).

### Slotted ALOHA
**Assumptions:** every frame is L bits; a slot is $L/R$ (one frame time); nodes are synchronized to slot starts; every node detects a collision within the slot.
**Protocol:** a fresh frame goes out in the next slot. After a collision, **retry in each later slot with probability p** until it gets through.

*Slide 32: 3 nodes over 9 slots → C E C S E C E S S: 3 successful, 3 collided, 3 empty.*

**Efficiency** — the long-run share of slots that carry a successful frame. With $N$ active nodes each sending with probability $p$:
$$P(\text{success in a slot}) = N p (1-p)^{N-1}$$
maximized at $p = 1/N$; as $N \to \infty$ the best efficiency is $1/e \approx$ **0.37**.

### Pure (unslotted) ALOHA
No slots: a frame can be hit by **any frame that starts within one frame time before or after it** — a **vulnerable period of 2 frame times** instead of 1. The chance no other node starts in it is squared, and the best efficiency **halves**: $1/(2e) \approx$ **0.18**.

Improvement: listen first — [[CSMA]].
