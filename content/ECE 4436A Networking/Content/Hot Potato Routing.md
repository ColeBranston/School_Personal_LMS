**Hot potato routing:** an AS hands a datagram bound elsewhere to the next AS **as quickly as it can**, like a hot potato: each router sends it to the **exit (gateway) router that is cheapest to reach from where it stands**, whatever the rest of the path costs. The choice is **selfish** — AS1 counts only its own cost.

*Router 1b in AS1 has two routes to x (slide 71)*

| Route | NEXT-HOP | AS-PATH | Cost inside AS1 (OSPF) |
|---|---|---|---|
| via AS2 | 2a | AS2 AS3 | **2 links** |
| via new link 1d–3d | 3d | AS3 | 3 links |

Hot potato picks **2a** (2 < 3), even though past 2a the datagram still crosses AS2 and AS3 while 3d is attached to x.

**The forwarding entry combines both protocols:** BGP names the exit (**2a**); OSPF names the interface toward it (**2**). 1b installs **(x, interface 2)**.

Hot potato is only rule 3 of [[BGP Route Selection]] — on this example rule 2 overrides it.
