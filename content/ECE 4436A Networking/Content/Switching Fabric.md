The **switching fabric** moves each packet from its input port to the output port the lookup chose. Three generations:

| Fabric | How | Packets at once | Limit |
|---|---|---|---|
| **Memory** | the processor copies the packet into memory, then out | one | every packet crosses memory **twice** → forwards at **less than half** the memory rate (3 packets = 6 slots) |
| **Bus** | the packet crosses one shared bus | one | the bus speed (3 packets = 3 slots); fine for enterprise routers, not backbones |
| **Interconnection network (crossbar)** | each input and each output has its own bus, with a switch at each of the **N²** crosspoints | many | packets for **different** output ports cross in the same slot; packets for the **same** output port still take turns |

A crossbar is **non-blocking**: a packet waits only when its own output port is in use. *Three packets in two slots* (A→3 and B→1 together, then C→3) — a bus needed three.

Contention for the fabric is gone; contention for **one output port** remains, which is why routers need queues ([[Output Queueing]], [[Head-of-Line Blocking]]).
