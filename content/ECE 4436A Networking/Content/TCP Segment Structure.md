A **TCP segment** has a **20-byte header** when no options are present, drawn in rows of 32 bits, followed by application data — a slice of the byte stream with no message boundaries.

| Bytes | Field | Purpose |
|---|---|---|
| 0–3 | **source port** · **destination port** | 16 bits each, as in [[UDP]] ([[UDP and TCP Demultiplexing]]) |
| 4–7 | **sequence number** | byte number of the first data byte in this segment |
| 8–11 | **acknowledgment number** | the next byte this side is expecting |
| 12–15 | **hlen** (header length, 32-bit words) · unused · **flags** · **receive window** | rwnd: room left in the receiver's buffer ([[Flow Control]]) |
| 16–19 | **checksum** · **urgent data pointer** | checksum: same arithmetic as the [[UDP Checksum]]; urgent: effectively unused |
| 20+ | **options** (0–40 bytes) | MSS, window scaling, timestamps, selective ACK |

**Flags:** **C**WR · **E**CE (congestion notification, [[Congestion Control]]) · **U** urgent · **A** ACK field valid · **P** push · **R** reset · **S** SYN, open a connection · **F** FIN, close it.
