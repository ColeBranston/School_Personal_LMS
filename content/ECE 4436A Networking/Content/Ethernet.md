**Ethernet** is the dominant wired link-layer technology.

### From a shared bus to a switched star

| Era | Topology | Collision domains | Slide 55 result |
|---|---|---|---|
| 1980s **bus** | one shared coaxial cable | 1 | 1 delivered, 2 lost |
| 1990s **hub** | star; the hub repeats bits | 1 | 1 delivered, 2 lost |
| 2000s **switch** | star; the switch forwards frames | one **per link** | 3 delivered, 0 lost |

- **Hub** — a physical-layer device that regenerates every bit arriving on one port and repeats it out of every other port. Reads no address, stores no frame.
- **Collision domain** — the part of a network in which two simultaneous transmissions collide. A bus or a hub with all its hosts is one; each link of a [[Switch]] is its own. A **full-duplex** link carries each direction separately, so **nothing collides at all** — [[CSMA-CD]] is no longer needed.

### The Ethernet frame — 64 to 1518 bytes

| Field | Bytes | Purpose |
|---|---|---|
| **preamble** | 7 + 1 (not counted) | wakes the receiver and syncs its clock: `10101010` × 7, then `10101011` (start of frame) |
| **destination address** | 6 | receiver's [[MAC Address]] — **first**, so any other adapter can discard after six bytes |
| **source address** | 6 | sender's MAC |
| **type** | 2 | the network-layer protocol inside, for demultiplexing: `0x0800` IPv4 · `0x0806` [[ARP]] · `0x86DD` IPv6 |
| **data** | 46 – 1500 | the datagram. 1500 = the **[[MTU]]**; under 46 bytes is **padded** |
| **CRC** | 4 | **CRC-32** over addresses, type and data; a failing frame is discarded ([[Cyclic Redundancy Check]]) |

Header = 14 bytes.

### Connectionless and unreliable
**No handshake, no acknowledgments** (positive or negative): a corrupted frame is **discarded silently**, for a layer above to recover. With TCP above, the gap is filled by retransmission at the hosts; with UDP above, the application sees the gap.
