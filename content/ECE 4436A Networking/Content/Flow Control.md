**Flow control** keeps the sender from sending faster than the **receiving application reads**, so the receive buffer never overflows. A speed-matching service between **two hosts**, not the network between them (contrast [[Congestion Control]]).

Without it, segments arrive at the rate the network delivers them but the buffer drains only when the app reads: 12 arrive, 4 are read, the buffer (5 slots) fills, and 3 are discarded.

**The receive window** rwnd is the spare room in B's buffer, and **every segment B sends carries it**:
$$\text{rwnd} = \text{RcvBuffer} - (\text{LastByteRcvd} - \text{LastByteRead})$$
A keeps its unacknowledged bytes within it:
$$\text{LastByteSent} - \text{LastByteAcked} \le \text{rwnd}$$

*Example (slide 100):* buffer 4,000 bytes, 2,500 waiting to be read → rwnd = **1,500**. A sends 500 more: 1,500 unacknowledged, equal to rwnd, so A stops — the bytes fill the spare room exactly.

> [!tip] Zero window and the one-byte probe
> When B's buffer is full it advertises **rwnd = 0** and A stops sending new data. But B sends nothing unprompted, so without help both would wait forever. While rwnd = 0, **A sends probes carrying one data byte**; B acknowledges each with its current rwnd (still 0 → byte discarded). Once B's app reads, the next probe is kept and the reply says rwnd = 3,999: A resumes.
