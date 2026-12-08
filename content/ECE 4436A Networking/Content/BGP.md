The **Border Gateway Protocol (BGP)** is the routing protocol [[Autonomous System|autonomous systems]] run between each other. Through it a router learns which **prefixes** (blocks like 138.16.64.0/22) exist outside its own AS, and which way each lies. Two jobs:
- **Reachability** — obtain from neighbouring ASs the prefixes they can reach.
- **Route selection** — determine the best route to each prefix, chosen **by policy**, not only by cost ([[BGP Route Selection]]).

**BGP session:** a **TCP connection on port 179** between two routers, over which they exchange BGP messages.
- **eBGP (external)** — between gateway routers of two **different** ASs; brings in the prefixes the other AS can reach.
- **iBGP (internal)** — between two routers of the **same** AS; spreads what the gateways learned.
- **A session is not a link:** its TCP segments cross the AS's own links (1c and 1d hold a session though no link joins them). Gateway routers run both kinds.

**A route = prefix + attributes:**
- **AS-PATH** — the ASs the route has crossed, newest first.
- **NEXT-HOP** — the IP address of the router interface where the AS-PATH begins.

*One advertisement of prefix x, hop by hop (slide 69)*

```mermaid
flowchart RL
    x(["prefix x<br>in AS3"]) --- a3["3a (AS3 gateway)"]
    a3 -- "1 · eBGP<br>AS-PATH: AS3<br>NEXT-HOP: 3a" --> c2["2c (AS2)"]
    c2 -- "2 · iBGP, unchanged<br>AS3 · 3a" --> a2["2a (AS2 gateway)"]
    a2 -- "3 · eBGP, AS2 prepended<br>AS-PATH: AS2 AS3<br>NEXT-HOP: 2a" --> c1["1c (AS1)"]
    c1 -- "4 · iBGP, unchanged<br>AS2 AS3 · 2a" --> b1["1a, 1b, 1d"]
```

A route **leaving** an AS gains that AS's number in AS-PATH and a new NEXT-HOP; **iBGP inside an AS changes neither**. Every router learns the **whole path of ASs** to x, not just a cost — which is why BGP is a **path-vector** protocol.

> [!important] Loop rule
> A router that finds **its own AS number** in the AS-PATH rejects the route, so no advertisement can go round a cycle of ASs.
