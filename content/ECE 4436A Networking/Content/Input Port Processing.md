An **input port** does more than receive: it **terminates the link**, performs **data link processing**, and **looks up the output port** in its own copy of the forwarding table. The decision is made on arrival; the fabric and output port carry it out.

```mermaid
flowchart LR
    link["incoming link"] --> lt["1 · Line termination<br>(physical: signal → bits)"]
    lt --> dl["2 · Data link processing<br>(protocol, decapsulation: datagram leaves its frame)"]
    dl --> lu["3 · Lookup, forwarding, queueing<br>(network: output port from local table)"]
    lu --> fab["Switching fabric"]
```

**Also done here:** check version, checksum and time-to-live and rewrite the last two · update management counters · send control packets to the routing processor.

**Early routers:** ports only received and a central processor looked up every packet. **Today:** each input port looks up locally, at **line speed**.

> [!important] Line speed
> A 64-byte datagram is 512 bits; at 100 Gb/s it lasts **512 / 100×10⁹ = 5.12 ns**, and the next may follow at once. The port must finish one before another arrives — hence hardware.

The lookup itself: [[Longest Prefix Matching]].
