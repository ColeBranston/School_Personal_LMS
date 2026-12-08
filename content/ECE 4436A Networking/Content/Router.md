A **router** joins **DIFFERENT** [[Network]]s, forwarding by [[IP Address]] and choosing the path.

Forwarding decision: **IP**. It does two jobs on completely different timescales — [[Forwarding]] (local, per packet, microseconds) and [[Routing]] (global, rare).

> [!tip] The dividing question
> *Does it forward traffic for others, and if so, on which address?* Same home network → the [[Switch]] delivers it on MAC. Different network → the router does an IP lookup and picks a next hop.

**Chapter 4 additions — inside a router: four components.**
- **Input ports** — terminate the link, do link-layer processing, and look up the output port ([[Input Port Processing]]).
- **Switching fabric** — connects any input to any output ([[Switching Fabric]]).
- **Output ports** — queue, then transmit ([[Output Queueing]], [[Packet Scheduling]]).
- **Routing processor** — the router's part of the control plane, in software (ms or longer). Per-router control: runs the routing algorithm itself. Centralized control: a control agent installs the remote controller's table. It gives every input port a copy of the forwarding table.

The first three are the data plane, in hardware (ns). Forwarding is four steps per packet: **lookup, switch, queue, transmit**. A router has **one IP address per interface** ([[IP Address]]).

*One router, opened (slide 12)*

```mermaid
flowchart LR
    rp["Routing processor<br>(control plane · software · ms)"]
    subgraph DP["Data plane · hardware · ns"]
        direction LR
        i1["Input port 1"] --> f["Switching fabric<br>any input → any output"]
        i2["Input port 2"] --> f
        i3["Input port 3"] --> f
        f --> o1["Output port 1"]
        f --> o2["Output port 2"]
        f --> o3["Output port 3"]
    end
    rp -. "forwarding table" .-> i1
    rp -. "forwarding table" .-> i2
    rp -. "forwarding table" .-> i3
```
