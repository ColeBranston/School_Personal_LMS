A **data center** is a building of **tens to hundreds of thousands of hosts**, all run by **one company**, with power, cooling and a **border router** to the Internet. The **data center network** connects the hosts to one another and to the Internet.

**Three uses:** (1) **serving content** — web pages, search, e-mail, video · (2) **large computations** — one job over many hosts, e.g. building a search index · (3) **cloud computing** — companies rent hosts, storage and network.

**One unit, repeated:**
- **Host (blade)** — a commodity server with its own **internal IP address** (e.g. 10.1.4.27).
- **Rack** — 20 to 40 hosts, each linked by 40 or 100 Gb/s Ethernet to the **top-of-rack (TOR) switch**.
- **Rows** of racks; each TOR switch links up to the next tier ([[Hierarchical Data Center Network]]).
- **Hall** — 2,500 racks × 40 hosts ≈ **100,000 hosts**.

**Cost** (100,000 hosts, 2009, ≈ $12 M/month): hosts **45 %** ($5.4 M) · infrastructure 25 % ($3.0 M) · electricity 15 % · **networking 15 %** ($1.8 M). If the network keeps hosts waiting half the time, $2.7 M of host cost a month buys nothing — more than the entire network costs. *A better network is the way to a cheaper data center.*

**One operator controls the whole network.** On the Internet one connection crosses five networks with five owners, and every change must become a standard first (IPv6: 25+ years). In a data center one company owns every host, switch and link, so it can use:
1. **Central control** — a controller configures every switch at once ([[Software-Defined Networking]]).
2. **Its own transport** — TCP on every host can be changed at once.
3. **Its own equipment** — its own switches, adapters and protocols.

Where the traffic goes: [[East-West Traffic]].
