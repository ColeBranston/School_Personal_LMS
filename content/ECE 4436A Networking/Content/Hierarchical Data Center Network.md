The first data center networks were a **tree**: racks at the bottom, tiers of switches above, one border router at the top. All links Ethernet, over copper and fiber.

*A hierarchical data center network (slide 13)*

```mermaid
flowchart TB
    I(("Internet")) --- BR["5 · Border router<br>only connection to the public Internet"]
    BR --- AR1["4 · Access router"]
    BR --- AR2["4 · Access router"]
    AR1 --- B["3 · Tier-1 switch B"]
    AR2 --- B
    B --- LB1["load balancer"]
    B --- A["2 · Tier-2 switch A"]
    B --- C["2 · Tier-2 switch C"]
    A --- T1["TOR 1"] & T2["TOR 2"] & T3["TOR 3"] & T4["TOR 4"]
    C --- T5["TOR 5"] & T6["TOR 6"] & T7["TOR 7"] & T8["TOR 8"]
    T1 --- H1["1 · rack: 20–40 hosts"]
```

1. **Racks and TOR switches** — 20 to 40 hosts per rack, each wired to its TOR switch.
2. **Tier-2 switches** — each joins the TOR switches of several racks.
3. **Tier-1 switches** — each joins several tier-2 switches; a [[Load Balancer]] is attached.
4. **Access routers** — the first routers; **the hosts below each one form one IP subnet**.
5. **Border router** — the only connection to the Internet.

Real designs **duplicate** switches and links so one failure can't cut off a rack (each TOR connects to two tier-2 switches).

> [!warning] Diagram check
> The slide draws 16 racks and two subnets; this sketch shows one tier-1 switch and abbreviates the racks. Check slide 13 for the exact counts.

Where the tree runs out of capacity: [[Oversubscription]].
