An **IPv4 datagram** is a **20-byte header** (no options) in front of a payload — usually a TCP or UDP [[Segment]]. A router works on the header only.

| Group | Fields (bits) |
|---|---|
| 1 · Describes the datagram | **version** (4) · **header length** (4) · **total length** (16) |
| 2 · Handling on the way | **DSCP** (6) · **ECN** (2) — formerly *type of service* |
| 3 · Fragmentation | **identification** (16) · **flags** (3) · **fragment offset** (13) |
| 4 · Protects network and header | **time to live, TTL** (8) · **header checksum** (16) |
| 5 · Names the payload | **protocol** (8): 6 = TCP, 17 = UDP, 41 = IPv6 |
| 6 · Ends | **source address** (32) · **destination address** (32) |
| — | **options**: rarely used, at most 40 more bytes |

**At every router:** read the destination address to forward · **rewrite TTL (−1) and the header checksum** · discard at TTL 0 and report by [[ICMP]].

Total length 1500 with no options → **1480 bytes of payload**.

Compare the [[IPv6]] header.
