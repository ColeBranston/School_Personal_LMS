**Selective Repeat (SR):** each correct packet is **acknowledged individually**, early arrivals are **buffered**, and only a packet whose **own timer** runs out is resent. A window at both ends: the sender's (`send_base`) and the receiver's (`rcv_base`).

- **A timer per packet.**
- Delivery stays in order: a buffered packet waits for all before it, then the whole run is delivered at once.
- Same scenario as [[Go-Back-N]] (N = 4, packet 2 lost): 3, 4, 5 wait in the buffer, only 2 times out and is resent. **Seven transmissions, done at t = 19** — ten transmission times before GBN.

### The window-size problem

Sequence numbers $0$–$3$ wrap (packet 4 carries seq 0). With a window of **3**:
- **Run 1:** every ACK is lost, so the **old** packet 0 is resent.
- **Run 2:** ACKs arrive, packet 3 is lost, and the **new** packet 4 (seq 0) arrives.

Behind the curtain both receivers see the same thing — 0, 1, 2, then a 0 — so whatever the receiver decides is wrong in one run. Nothing malfunctioned: a window of three is too large for four numbers.

> [!important] Window-size rule
> A retransmission must never carry a number the receiver would accept as new. In the worst case the two windows sit side by side, using $2N$ numbers, which must all be distinct among $2^k$:
> $$2N \le 2^k \quad\Rightarrow\quad N \le 2^{k-1}$$
> The window may cover **at most half** of the sequence-number space. $k=2$: $N=2$ · $k=3$: $N=4$ · $k=4$: $N=8$.
