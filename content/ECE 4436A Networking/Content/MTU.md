The **maximum transmission unit (MTU)** is the largest IP datagram, **header included**, that one link can carry in one frame (Ethernet: **1500 bytes**).

**IPv4:** any router may split (fragment) a datagram that is too big for the next link.

**[[IPv6]]: an IPv6 router never splits.** It discards a too-big datagram and tells the source, which splits it; only the destination reassembles.

*A (IPv6) → F (IPv6), path through a 1280-byte tunnel (slide 48)*
1. A sends a **1500-byte** datagram: 40-byte IPv6 header + 1460-byte UDP segment.
2. Too big for link 2 (MTU 1280) → **B discards it**.
3. B sends A an **ICMPv6 Packet Too Big** carrying MTU = 1280.
4. A splits the data into datagrams that fit, each with a **Fragment header (8 bytes)**:
   - 40 + 8 + **1232** = 1280 bytes
   - 40 + 8 + **228** = 276 bytes
5. F reassembles and hands the 1460-byte segment to UDP.

> [!note] Why 1280
> B can't see the IPv4 links' MTUs inside the [[Tunneling|tunnel]], so it uses the **smallest MTU IPv6 allows**: 1280 bytes.
