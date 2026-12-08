**Carrier sense multiple access (CSMA).** **Carrier sensing:** a node **listens** to the channel before it transmits, and **defers** while another node's signal is on it. The collision [[ALOHA]] suffers when two nodes start on top of each other never happens (*slide 35: ALOHA 0 delivered / 2 lost; CSMA 2 delivered / 0 lost, at the cost of a short wait for D*).

> [!warning] Collisions still happen: propagation delay
> A node can sense the channel **idle while another node's frame is on its way** to it.
> 1. B senses idle and starts.
> 2. D senses idle too — B's signal hasn't reached D yet.
> 3. The signals meet between C and D; every node now receives both.
> 4–5. **B and D each send their whole frame** — every bit lost.
> 6. The cable is clear only after D's last bit passes A: **1.55 frame times** used, nothing delivered.

The longer the frame, the more a collision wastes — fixed by stopping early: [[CSMA-CD]].
