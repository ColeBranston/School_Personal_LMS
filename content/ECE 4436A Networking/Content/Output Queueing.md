**Output queueing:** packets switched to an output port **faster than its link transmits them** queue in its buffer. A full buffer discards new arrivals — [[Packet Loss]].

- **Drop-tail policy:** a packet that arrives at a full buffer is discarded.
- *Slide 19:* 2 packets/slot arrive, 1 leaves, buffer of 4 → full after slot 3, then one loss per slot (3 lost in 6 slots).
- A **larger buffer** only delays the first loss and lengthens the [[Queueing Delay]].

Which packet to drop or mark, and when, is [[Active Queue Management]]; which waiting packet goes next is [[Packet Scheduling]]. Queueing at the **input** side has its own problem: [[Head-of-Line Blocking]].
