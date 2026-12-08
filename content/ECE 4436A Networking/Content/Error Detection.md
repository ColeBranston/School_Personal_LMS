**Error detection:** the sender adds **check bits** computed from the data; the receiver recomputes them from what arrived and compares. A match makes an error **unlikely, never impossible**.

- **D** — the data bits · **EDC** — error-detection and -correction bits computed from D · **D′, EDC′** — what arrived.
- *Example check (slide 13): the count of 1s in D.* Sent D has four 1s → EDC = `0100`. Two bits flip in transit (one 1→0, one 0→1): D′ still has four 1s, the check passes, and a corrupted datagram is passed up — an **undetected error**.

| What happened | Receiver concludes |
|---|---|
| no bit flipped | accepted, intact |
| one bit flipped | detected, discarded |
| two bits flipped (cancelling) | **undetected, accepted** |

The three schemes, weakest to strongest: [[Parity Check]] → the Internet checksum ([[UDP Checksum]]) → [[Cyclic Redundancy Check]].
