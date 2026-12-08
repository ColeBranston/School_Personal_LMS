**Routing** is **global**: deciding what goes in every router's forwarding table. It runs rarely, on a timescale of **seconds to minutes**.

No single router chooses an end-to-end path. Each computes its own table, and together they agree — which is why breaking a link changes the path everywhere without anyone being in charge.

Same box, two jobs: [[Forwarding]] is local and per-packet; routing is global and rare.

**Chapter 4 additions.** Routing is the **control-plane** job: determine source-to-destination paths across the **whole network** and fill in the forwarding tables — **routing algorithms, in software, seconds**. Routing writes the tables; [[Forwarding]] reads them one datagram at a time. Two families compute the paths ([[Routing Algorithm]]): link state ([[Dijkstra's Algorithm]]) and distance vector ([[Distance-Vector Algorithm]]). Inside one operator's network: [[OSPF]]; between networks: [[BGP]]. The tables can be written per router or by a remote controller ([[Software-Defined Networking]]).
