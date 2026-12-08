The **Address Resolution Protocol (ARP)** finds the [[MAC Address]] that belongs to an IP address **on the sender's own subnet**.

| | Resolves | Scope |
|---|---|---|
| [[DNS]] | host name → IP address | a host **anywhere** |
| **ARP** | IP address → MAC address | **only on its own subnet** |

**ARP table:** in every host and router, mapping the IP addresses of interfaces on its own subnet to their MAC addresses. Each entry carries a **TTL** after which it is deleted, typically **20 minutes** after it was stored.

*Host 222.222.222.220 has a datagram for 222.222.222.222 and no entry (slide 50)*

```mermaid
sequenceDiagram
    participant S as Sender 222.222.222.220<br>1A-23-F9-CD-06-9B
    participant H as Host 222.222.222.223
    participant T as Host 222.222.222.222<br>49-BD-D2-C7-56-2A
    participant R as Router 222.222.222.221
    S->>H: ARP query, frame to FF-FF-FF-FF-FF-FF (who has .222?)
    S->>T: (same broadcast)
    S->>R: (same broadcast)
    Note over H,R: .223 and the router: not mine, ignore
    T->>S: ARP reply, frame to 1A-23-F9-CD-06-9B: .222 is 49-BD-D2-C7-56-2A
    Note over S: store entry (TTL 20 min), send the waiting datagram to 49-BD-D2-C7-56-2A
```

| Field | Query (operation 1) | Reply (operation 2) |
|---|---|---|
| frame to | FF-FF-FF-FF-FF-FF (to all) | 1A-23-F9-CD-06-9B (to one) |
| sender | 222.222.222.220, 1A-23-F9-CD-06-9B | 222.222.222.222, 49-BD-D2-C7-56-2A |
| target | 222.222.222.222, **unknown — the question** | 222.222.222.220, 1A-23-F9-CD-06-9B |

Nobody configured the table: ARP is **plug-and-play**, and its entries are **soft state**.

Destination on another subnet: ARP for the [[Default Gateway]] instead.
