The **UDP checksum** is the **one's complement of the one's complement sum** of the segment's 16-bit words. The sender transmits a summary of the data with the data; the receiver recomputes it and compares. It **detects** errors; it never corrects them.

**Sender, three steps:**
1. **One's complement addition** — add the words two at a time in ordinary binary.
2. **End-around carry** — a carry out of the leftmost bit is added back in at the rightmost bit, as soon as it appears (it can ripple through several columns).
3. **One's complement** — invert every bit. That is the checksum.

**What gets summed:** the UDP header + data **plus a pseudo-header** (source and destination IP addresses, a zero byte, protocol = 17, UDP length) borrowed from the IP header and **never sent**. An odd-length segment is padded with a zero byte for the sum only. The sum is always 16 bits, however long the segment.

**Receiver:** add all words **including the checksum**, with end-around carry. Intact → **sixteen 1s**, accept. Any 0 → discard.

**Worked example (slide 33):**
```
word 1     0110 0110 0110 0000
word 2   + 0101 0101 0101 0101
sum        1011 1011 1011 0101
word 3   + 1000 1111 0000 1100
sum (17b) 1 0100 1010 1100 0001
wrap carry 0100 1010 1100 0010
checksum   1011 0101 0011 1101   ← invert
```

> [!warning] What it cannot detect
> Two flips at the **same bit position** in two words, in **opposite directions** (+4 − 4 = 0), leave the sum unchanged. Three or more flips can cancel across positions (+2 + 2 − 4), and **words that arrive out of order** always pass (addition is commutative). A passing checksum is evidence, not proof; an app that must know its data is intact adds a cryptographic check above transport.

- Over **IPv4** a sender may leave the field 0 (no checksum); over **IPv6** it is **mandatory**.
- Only the end hosts check it — see [[End-to-End Principle]].
- After a failure: **UDP discards** and the sender is never told; **TCP recovers** (keeps a copy, resends on timeout). Recovery takes four mechanisms UDP leaves out: receiver feedback, a sender copy, a sequence number, a timer — built in [[Reliable Data Transfer]].
