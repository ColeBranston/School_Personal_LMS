The **Internet Control Message Protocol (ICMP)** carries network-layer information between hosts and routers — most often a report that a datagram **could not be delivered**.

- **How it travels:** an ICMP message is the **payload of an IP datagram**, as a TCP or UDP segment is — yet it is counted as part of the **network layer**.
- **Contents:** a **type** and a **code** (+ checksum). An error report adds the **IP header and first 8 bytes** of the offending datagram, so the sender can tell which one it was.
- **What it does not do:** it reports and nothing more — nothing is retransmitted or rerouted, and the receiver may ignore it.

| Type | Code | Meaning |
|---|---|---|
| 8 | 0 | echo request — sent by **ping** |
| 0 | 0 | echo reply — ping times the pair |
| 3 | 0 | destination network unreachable |
| 3 | 1 | destination host unreachable |
| 3 | 3 | destination **port** unreachable — used by [[Traceroute]] |
| 11 | 0 | **TTL expired** — used by [[Traceroute]] |
| 12 | 0 | bad IP header |

IPv6 has its own version, e.g. **ICMPv6 Packet Too Big** ([[MTU]]).
