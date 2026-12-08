**Pipelining** is sending several packets without waiting for their acknowledgments; packets in transit fill the path the way water fills a pipeline. In one cycle of $RTT + L/R$, three packets in flight keep the sender busy for $3L/R$ instead of $L/R$ — three times the [[Sender Utilization]] on the same link.

**What it requires — three changes:**
1. **Number every packet.** One bit is no longer enough; $k$ bits give $0$ to $2^k - 1$, then the numbers **wrap** to 0.
2. **Keep a copy of each** at the sender until it is acknowledged. The **window** $N$ caps how many may be sent and not yet acknowledged — a limit, not a store.
3. **Decide what to resend** when packet 2 of several is lost:

| | [[Go-Back-N]] | [[Selective Repeat]] |
|---|---|---|
| Receiver buffer | none: discards 3, waits for 2 | holds 3 until 2 arrives, then delivers both in order |
| Resends | 2 **and all after it** | 2 alone |
