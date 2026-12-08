The **transport layer** extends the network layer's host-to-host delivery to **process-to-process** delivery. It runs **only in the end systems**: a [[Switch]] stops at the link layer and a [[Router]] at the network layer, so neither ever reads a transport header.

- The [[Socket]] is its top edge. Above it the developer writes everything; below it the program makes one choice, `SOCK_STREAM` ([[TCP]]) or `SOCK_DGRAM` ([[UDP]]).
- **Logical communication:** to each application it looks as if the two hosts were directly connected, though they may be continents apart and the route may change mid-conversation.

| Analogy | Means |
|---|---|
| a residence | a host |
| a resident | a [[Process]] |
| street address | an [[IP Address]] |
| room number | a [[Port Number]] |
| the postal service | the network-layer protocol |
| the front desk | the transport-layer protocol |
| an envelope with a room number | a [[Segment]] |

*Where the transport layer runs: only the two end systems (slides 6–7)*

```mermaid
flowchart LR
    subgraph A["Host A"]
        direction TB
        a1["application"] --- a2["transport"] --- a3["network"] --- a4["link"] --- a5["physical"]
    end
    subgraph SW["Switch"]
        direction TB
        s4["link"] --- s5["physical"]
    end
    subgraph R["Router"]
        direction TB
        r3["network"] --- r4["link"] --- r5["physical"]
    end
    subgraph B["Host B"]
        direction TB
        b1["application"] --- b2["transport"] --- b3["network"] --- b4["link"] --- b5["physical"]
    end
    a5 --- s5 --- r5 --- b5
    a2 -.-|"logical end-to-end transport"| b2
```

**Both protocols provide:** process-to-process delivery (ports) and error detection (checksum). **TCP adds:** connection setup · reliable delivery · in-order delivery · [[Flow Control]] · [[Congestion Control]]. Each costs something (a round trip before data, state at both ends, later data held back), and UDP pays none of it.

**Can and cannot repair.** The ends can repair **loss** (ACK + timer), **corruption** (checksum), **reordering** and **duplication** (sequence numbers). They **cannot guarantee a maximum delay or a minimum throughput**: queueing delay and shared bottleneck links belong to other hosts' traffic. Every repair is the same move: notice, then act again.

See [[Best-Effort Delivery]] and [[End-to-End Principle]].
