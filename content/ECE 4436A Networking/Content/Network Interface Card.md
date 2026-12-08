A **network interface card (NIC)**, or **network adapter**, is the hardware that implements **most of a node's link layer and its physical layer**: a **controller** and a physical-layer chip, on a card or built into the motherboard. A small part of the link layer is host software (the **driver**). It attaches to the host bus beside the processor and memory.

*Ten steps from one host to the next; seven happen on the cards, in hardware (slide 10)*

| # | Side | Step | Where |
|---|---|---|---|
| 1 | sender | activate the card | driver (software) |
| 2 | sender | fetch the datagram from memory | card |
| 3 | sender | build the frame | card |
| 4 | sender | compute check bits | card |
| 5 | sender | transmit the bits | card |
| 6 | receiver | receive the frame | card |
| 7 | receiver | verify check bits | card |
| 8 | receiver | extract the datagram | card |
| 9 | receiver | take the interrupt | driver (software) |
| 10 | receiver | pass it up into memory and the network layer | driver (software) |

Because the card computes check bits in hardware at line rate, the link layer can afford the stronger [[Cyclic Redundancy Check]].
