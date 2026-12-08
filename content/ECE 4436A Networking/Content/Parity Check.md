**Parity bit:** one extra bit sent with $d$ data bits, chosen so the total number of 1s in the $d+1$ bits is **even** (even parity) or **odd** (odd parity). The receiver counts the 1s it received and checks the total.

- **Any odd number** of flipped bits is detected; **any even number** passes unnoticed.
- *Slide 15, d = 16, even parity:* data has 9 ones → parity bit 1 → 10 total. Two bits flip → 12 received, still even → **accepted with two bits wrong**.

### Two-dimensional parity
Arrange the data in a grid; add a parity bit to **every row and every column** (plus a corner bit).
- **One flipped bit:** exactly one row and one column fail; the bit where they cross is wrong; a bit has only two values, so **flip it back** — corrected, no retransmission.
- **Two flipped bits in one row:** two columns fail but no row does — **detected, not corrected**.

*Receiver's reasoning on slide 16:* row 2 has an odd count → column 2 has an odd count → they cross at one bit → flip it.

**Forward error correction (FEC):** the receiver both **detects and corrects** bit errors itself, without a retransmission. Saves the wait — matters on links with long propagation delay and for real-time applications.

**Compared with the Internet checksum:** the transport layer's checksum (16 bits, [[UDP Checksum]]) is cheap in **software**; errors that cancel in the sum pass. The link layer, built in **hardware**, affords the stronger [[Cyclic Redundancy Check]] (32 bits on Ethernet).
