The **default gateway** is the router interface on a host's own subnet to which the host sends **every datagram whose destination lies on another subnet**. Its IP address is part of the host's configuration, usually given by [[DHCP]].

**Choosing the next hop:** AND the destination with the subnet mask and compare with my network.
- *Host A: 111.111.111.111/24, gateway 111.111.111.110.*
- Datagram for **111.111.111.112** → AND mask = 111.111.111.0 = my network → **next hop: the destination itself**, ARP for .112.
- Datagram for **222.222.222.222** → 222.222.222.0 ≠ my network → **next hop: the gateway**, ARP for 111.111.111.110.

### Addressing a datagram across two subnets (slide 53)
**IP addresses stay the same end to end; MAC addresses are rewritten at every hop.**

| Frame | MAC dst | MAC src | IP src | IP dst |
|---|---|---|---|---|
| 1 · A → R, subnet 1 | E6-E9-00-17-BB-4B (R, subnet-1 side) | 74-29-9C-E8-FF-55 (A) | 111.111.111.111 | 222.222.222.222 |
| 2 · R → B, subnet 2 | 49-BD-D2-C7-56-2A (B) | 88-B2-2F-54-1A-0F (R, subnet-2 side) | 111.111.111.111 | 222.222.222.222 |

The IP addresses name the two ends of the **path**; each frame's MAC addresses name the two ends of **one link**.

```mermaid
flowchart LR
    A["Host A<br>111.111.111.111<br>74-29-9C-E8-FF-55"] -- "frame 1" --> R1["R, subnet-1 interface<br>111.111.111.110<br>E6-E9-00-17-BB-4B"]
    R1 --- R2["R, subnet-2 interface<br>222.222.222.221<br>88-B2-2F-54-1A-0F"]
    R2 -- "frame 2" --> B["Host B<br>222.222.222.222<br>49-BD-D2-C7-56-2A"]
```
