An **IP address** (Internet Protocol) is handed out by the network you joined and is **meaningful everywhere**.

It is what a [[Router]] forwards on. Contrast [[MAC Address]], which is local to one network. A block of addresses is written like `10.0.9.0/24` — Chapter 4 does the details.

**Chapter 2 additions:** every message carries **two** IP addresses, destination and source. Routers forward on the destination alone; the reply finds its way back using the source.

- IPv4: 32 bits, four decimal bytes (`129.100.4.62`).
- IPv6: 128 bits, eight hex groups (`2606:4700:4700::1111`).

People remember names; routers forward on numbers. Bridging the two is [[DNS]].

**Chapter 4 additions.** An IP address identifies an **interface** — the boundary between a device and one of its links — **not a device**. A host usually has one; a [[Router]] has several, one address each. *Seven hosts with one interface and one router with three use ten addresses for eight devices.*

- 32 bits written in **dotted-decimal**: each byte as a decimal, e.g. `223.1.1.1` = `11011111 00000001 00000001 00000001` (223 = 128+64+16+8+4+2+1). 2³² ≈ 4.3 billion addresses.
- Every address has a **network part** and a **host part** ([[Subnet]], [[Subnet Mask]]).
- **Hierarchical**: it says *where* an interface is attached, like a postal address, so it changes when you move (contrast the flat [[MAC Address]], Ch. 5).
- A host gets one from [[DHCP]]; an organization gets a block from its ISP ([[Route Aggregation]]).
