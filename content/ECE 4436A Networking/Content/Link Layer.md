The **link layer** moves a datagram across **one link**: from one node to the adjacent node.

- **Node** — any device running a link-layer protocol: a host, router, switch or Wi-Fi access point.
- **Link** — a communication channel connecting two adjacent nodes along a path.
- **Frame** — the link layer's packet: a network-layer datagram with a **header and usually a trailer**, sent over one link. Each frame lives for **one link**; the one datagram crosses all of them (laptop →Wi-Fi→ AP →Ethernet→ router →fiber→ router →Ethernet→ server: four frames, one datagram).

**Different links, different protocols** — the travel analogy: a trip Princeton → JFK by limousine, → Geneva by plane, → Lausanne by train. Travel agent = **routing protocol** · one leg = **one link** · mode of transport = **link-layer protocol** · tourist = **datagram**. No carrier knows the others' rules, and the tourist still arrives.

**Up to six services** — no single protocol offers all six:
1. **Framing** — encapsulate the datagram: header fields in front, usually a trailer behind.
2. **Link access** — a medium access control (MAC) protocol sets when a node may transmit ([[Multiple Access Protocol]]).
3. **Reliable delivery** — ACKs and retransmissions across the link, as Ch. 3 did end to end.
4. **Error detection and correction** — check bits ([[Error Detection]]).
5. **Flow control** — pace the sender so it doesn't overrun the receiving node's buffer.
6. **Half- or full-duplex** — half: both ends transmit, not at once; full: both at once.

*Ethernet* frames, controls access and detects errors, but **does not deliver reliably**; a *Wi-Fi* link also acknowledges and retransmits.

> [!tip] Reliable delivery on a link — when it's worth it
> **Error-prone links (Wi-Fi) recover locally**, one hop away; **links that rarely err (fiber) leave recovery to TCP** at the end hosts. *Slide 9: a frame lost on the Wi-Fi hop arrives 8 link-times sooner (t = 5 vs t = 13) when Wi-Fi retransmits than when TCP's end-to-end timer has to.*

Where it is implemented: [[Network Interface Card]]. Shared vs dedicated links: [[Point-to-Point and Broadcast Links]].
