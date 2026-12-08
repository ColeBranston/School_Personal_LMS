A **MAC address** (Media Access Control) is burned into the network interface and means something **only on the one network it is attached to**.

It is what a [[Switch]] and an [[Access Point]] forward on. Contrast [[IP Address]].

**Chapter 5 additions.** A **medium access control (MAC) address** is the link-layer address of **one network interface**, **6 bytes (48 bits)** long, written in hex: `1A-23-F9-CD-06-9B`. Each adapter has its own, so a router has one per interface; a **switch has none** of its own on its ports.
- **Bytes 1–3:** a block the **IEEE** assigns to the manufacturer. **Bytes 4–6:** the adapter's own number, never given to a second adapter. 2²⁴ ≈ 16.8 million adapters per block; 2⁴⁸ ≈ 281 trillion addresses.

| | [[IP Address]] (network layer) | MAC address (link layer) |
|---|---|---|
| Structure | **hierarchical**: network part, then host part | **flat** |
| Says | **where** an interface is attached | **which adapter** it is |
| When you move (home 10.0.0.2 → campus 223.1.2.4) | **changes** | **unchanged** (5C-66-AB-90-75-B1) |
| Analogy | a postal address | a social insurance number |

**The destination address filter:** on a broadcast link every adapter receives every frame and **keeps only frames addressed to it or to all adapters**; it discards the rest.

**Broadcast address:** `FF-FF-FF-FF-FF-FF` (all 48 bits 1). Every adapter on the link accepts it and passes it up.

Finding the MAC for an IP: [[ARP]].
