- **Point-to-point link** — a single sender at one end, a single receiver at the other. Examples: a host and its Ethernet switch; two distant routers. Classic protocol: the **Point-to-Point Protocol (PPP)** (framing and error detection, no medium access control). Two frames at once: both delivered.
- **Broadcast link** — many nodes share it: a frame transmitted by any one is received by **all** the others. Examples: shared-cable Ethernet (the first LAN), a Wi-Fi channel, the upstream channel of a cable access network. Two frames at once: **collision, both lost**.

A broadcast link therefore needs rules for who may transmit, and when: a [[Multiple Access Protocol]].
