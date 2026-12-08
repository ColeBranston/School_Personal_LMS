**Best-effort delivery** is the Internet's service: the network makes an honest attempt to deliver every segment to the destination host, but **never resends, reorders or corrects** one, and leaves everything more to the two ends.

It guarantees nothing:
- **arrival** — a segment may be lost (dropped in a long queue)
- **order** — segments taking a second route arrive out of order
- **integrity** — noise may flip bits
- **no duplicates** — the same segment may arrive twice
- **timing** — a segment may arrive late

*Six segments sent, seven transmissions, six arrivals, and not the six that were sent (slide 12).*

**At the network layer (Ch. 4):** a network layer *could* promise guaranteed delivery, bounded delay, in-order delivery, or a minimum bandwidth. The Internet's **network service model** promises **none of the four**, and that is why it won:
1. **Routers stay simple** — no per-flow state, each datagram handled alone, cheap at any scale.
2. **Hosts add what an application needs** — [[TCP]] adds reliable in-order delivery at the ends; [[UDP]] adds nothing.
3. **IP runs over any link** — it promises nothing, so it asks nothing of Ethernet, Wi-Fi, cellular, or links not yet invented.
4. **Good enough in practice** — ample capacity plus applications that adapt their rate; even live video works.
