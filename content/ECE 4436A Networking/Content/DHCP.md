The **Dynamic Host Configuration Protocol (DHCP)** gives a host that joins a subnet its address and settings in **four messages**, over UDP (client port **68**, server port **67**). Nothing is typed by hand: the host is **plug and play**.

*A laptop joins 223.1.2.0/24; server 223.1.2.5 (slide 39)*

```mermaid
sequenceDiagram
    participant C as Arriving laptop (UDP 68)
    participant S as DHCP server 223.1.2.5 (UDP 67)
    C->>S: 1 · DHCP discover — src 0.0.0.0:68, dst 255.255.255.255:67, transaction ID 654
    S->>C: 2 · DHCP offer — your address 223.1.2.4, lease 3600 s
    C->>S: 3 · DHCP request — broadcast again, requested 223.1.2.4 from server 223.1.2.5
    S->>C: 4 · DHCP ACK — confirms lease + mask, first-hop router, DNS server
```

**What the ACK configures:** IP address 223.1.2.4 · subnet mask 255.255.255.0 · **first-hop router** (default gateway) 223.1.2.9 · DNS server 223.1.2.2 · lease 3600 s.

- Discover and request are **broadcasts**: the host has no address yet (source 0.0.0.0), and the request tells every server which offer was accepted.
- The address is **leased, not owned**. After **half the lease** (1800 s) the host renews with a request + ACK alone; if it leaves, the address returns to the pool.

In Ch. 5 DHCP is step 1 of [[A Day in the Life of a Web Request]].
