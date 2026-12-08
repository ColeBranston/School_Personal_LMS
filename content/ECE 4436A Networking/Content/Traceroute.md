**Traceroute** finds the routers on a path. The source sends **3 probes with TTL = 1, then 3 with TTL = 2, then 3**, and so on (UDP to an unlikely port). Each router decrements TTL; when it reaches **0** the datagram is discarded and the router sends back **[[ICMP]] type 11, code 0 (TTL expired)** — revealing its address and, by timing, the round trip to it.

When a probe finally reaches the destination, no process listens on that UDP port, so the destination answers **ICMP type 3, code 3 (port unreachable)**. A *different* error tells the source it has reached the end, and it stops.

*Output at the source (slide 83)*

| Hop | Reported by | RTTs (ms) |
|---|---|---|
| 1 | 10.0.0.254 | 1.1 · 0.9 · 1.2 |
| 2 | 138.76.29.1 | 7.8 · 8.4 · 8.1 |
| 3 | 4.68.110.9 | 19.6 · 20.3 · 19.9 |
| 4 | 128.119.40.186 | 31.2 · 30.7 · 31.5 → destination reached: stop |
