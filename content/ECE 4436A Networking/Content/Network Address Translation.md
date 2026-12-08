**Network address translation (NAT)** lets a whole home network share **one public address** by rewriting addresses and ports. The home "Wi-Fi router" is one box holding an access point, a switch (forwards frames inside, changes nothing) and the **NAT router**.

**Private address ranges** — reused in every home, never forwarded on the public Internet: `10.0.0.0/8` · `172.16.0.0/12` · `192.168.0.0/16`.

**How it works:** outgoing, the router rewrites the **source** to its public address and a **port it chooses**, and records the pair in its **translation table**; a reply is looked up by that port and its destination restored.

| Inside (private addr, port) | Outside (public addr, port) |
|---|---|
| 10.0.0.1, 3345 | 138.76.29.7, 5001 |
| 10.0.0.2, 3345 | 138.76.29.7, 5002 |

*Request 10.0.0.1:3345 → 128.119.40.186:80 leaves as 138.76.29.7:5001 → 128.119.40.186:80.*

| Architectural objections | What the network behind NAT gains |
|---|---|
| **violates layering** — a network-layer device rewrites a transport-layer port | one public address, many hosts |
| **violates the [[End-to-End Principle]]** — a device between the hosts alters the datagram; neither end knows | inside addresses can change without telling anyone |
| **an inside host can't be reached first** — no table row; servers need port forwarding or NAT traversal | the provider can change with no inside host renumbered |
| the shortage should be solved by [[IPv6]] | inside hosts not addressable from outside — many value this as protection (same property as objection 3) |

> [!note] Why it spread anyway
> NAT needs **one router, one operator**; IPv6 needs **every network** to change. The mechanism one operator could deploy alone spread first.
