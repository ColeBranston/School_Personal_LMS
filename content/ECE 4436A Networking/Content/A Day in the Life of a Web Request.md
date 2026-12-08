**A day in the life of a web page request:** a student plugs a laptop that knows **only its own MAC address** (00-16-D3-23-68-8A) into the campus Ethernet and opens www.google.com. Every layer is used, and each step needs what the one before supplies.

| Step | Protocol | Gives | Detail |
|---|---|---|---|
| 1 Join the network | [[DHCP]] (over UDP) | IP 68.85.2.101/24 · gateway 68.85.2.1 · DNS 68.87.71.226 | DHCP discover is broadcast; the router's DHCP server answers; the switch learns the laptop's and the gateway's ports along the way |
| 2 Find the gateway | [[ARP]] | gateway MAC 00-22-6B-45-1F-1B | the name server is off the subnet, so the frame must go to the gateway |
| 3 Resolve the name | [[DNS]] (UDP port 53) | www.google.com = 64.233.169.105 | the query crosses **four hops, a new frame on each**; eight frames carried two datagrams |
| 4 Open a connection | [[TCP Three-Way Handshake|TCP]] | an open connection to port 80 | along a route learned with [[BGP]] |
| 5 Fetch the page | [[HTTP]] | the page | HTTP GET; the response (200 OK) carries the HTML to the screen |

*Kurose counts twenty-four steps from a laptop that knew only its MAC address to a page on its screen.*

```mermaid
sequenceDiagram
    participant L as Laptop
    participant R as Gateway router 68.85.2.1
    participant D as DNS server 68.87.71.226
    participant W as Web server 64.233.169.105
    L->>R: DHCP discover / request (broadcast)
    R->>L: DHCP offer / ACK — address, gateway, name server
    L->>R: ARP query (broadcast): who has 68.85.2.1?
    R->>L: ARP reply — 00-22-6B-45-1F-1B
    L->>D: DNS query via the gateway — www.google.com?
    D->>L: DNS reply — 64.233.169.105
    L->>W: TCP SYN to port 80
    W->>L: SYNACK
    L->>W: ACK + HTTP GET
    W->>L: HTTP/1.1 200 OK — the page
```

**Every layer:** application (DHCP, DNS, HTTP) · transport (UDP, TCP) · network (IP forwarding, routing) · link (Ethernet, ARP, switches) · physical (bits on every cable).
