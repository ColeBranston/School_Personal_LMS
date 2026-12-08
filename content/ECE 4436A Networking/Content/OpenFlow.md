**OpenFlow** is the best-known southbound protocol of [[Software-Defined Networking]]; it runs over an **OpenFlow channel: TCP, port 6653**. It also defined the flow table of [[Generalized Forwarding]].

**All seven message types:**

| Direction | Message | Does |
|---|---|---|
| controller → switch | Configuration | query and set the switch's parameters |
| | **Modify-State** ★ | add, delete or change flow-table entries |
| | Read-State | collect flow-table and port counters |
| | Send-Packet | send a packet out of a given port |
| switch → controller | Flow-Removed | an entry expired or was deleted |
| | Port-Status | a port's state changed (link up or down) |
| | **Packet-In** ★ | a packet passed up to the controller |

★ = the core pair.

*First packet of a new flow (slide 79)*

```mermaid
sequenceDiagram
    participant A as Host A
    participant S as Switch
    participant C as SDN controller
    A->>S: packet for 51.6.0.8 (matches only the table-miss entry)
    S->>C: Packet-In
    C->>S: Modify-State — install IP dst 51.6.0.8 → forward(2)
    C->>S: Send-Packet — return the first packet
    Note over S: first packet forwarded to host B on port 2
    A->>S: later packets of the flow
    Note over S: match the new entry, forwarded without the controller
```

The controller saw only the first packet.
