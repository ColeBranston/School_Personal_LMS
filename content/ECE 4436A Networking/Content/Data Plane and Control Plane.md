The network layer has two planes, and the **forwarding table** is where they meet:

| | **Data plane** | **Control plane** |
|---|---|---|
| Job | each router forwards every arriving datagram from an input port to an output port | the network-wide logic that decides routes and **writes** the forwarding tables |
| How | table lookup, **hardware** | algorithms, **software** |
| Timescale | **nanoseconds** | **seconds** (ms or longer) |
| Function | [[Forwarding]] | [[Routing]] |

The network layer runs **in every host and every router** (unlike the [[Transport Layer]]). Each router removes the link header, reads only the datagram header, and forwards the **same datagram in a new frame**; a link-layer switch stops one layer lower and never reads the datagram.

**Two designs for the control plane** — the data plane is identical in both:
1. **Per-router control** (traditional Internet, [[OSPF]], [[BGP]]): a routing algorithm runs in every router; routers exchange routing messages and each computes its own table.
2. **Logically centralized control** ([[Software-Defined Networking]]): a remote controller with a network-wide view computes every table; a **control agent** in each router just installs it.

*Two ways to write the same tables (slide 7)*

```mermaid
flowchart TB
    subgraph P["1 · Per-router control"]
        direction LR
        ra1["routing algorithm"] --> t1["table R1"]
        ra2["routing algorithm"] --> t2["table R2"]
        ra3["routing algorithm"] --> t3["table R3"]
        ra1 -.-|"routing messages"| ra2
        ra2 -.-|"routing messages"| ra3
    end
    subgraph C["2 · Logically centralized control (SDN)"]
        direction LR
        ctl["Remote controller<br>network-wide view"] --> ca1["control agent R1"] --> u1["table R1"]
        ctl --> ca2["control agent R2"] --> u2["table R2"]
        ctl --> ca3["control agent R3"] --> u3["table R3"]
    end
```
