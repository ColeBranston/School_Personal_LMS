A **multiple access protocol** — also a **medium access control (MAC) protocol** — is the rules by which nodes sharing a broadcast channel decide when each may transmit.

**Collision:** two or more frames transmitted on a broadcast channel at the same time; their signals add on the medium, so every node receives a waveform that is neither frame. Both are lost and the channel time carried nothing.

**The ideal protocol** on a channel of rate R:
1. A **lone** active node gets all of **R**.
2. **M** active nodes get **R/M** each, on average.
3. **Decentralized** — no master node, no shared clock; each node decides alone.
4. **Simple** — cheap to build into every adapter.

**Three classes:**

| Class | Idea | Gains | Pays |
|---|---|---|---|
| [[Channel Partitioning]] — TDMA, FDMA, CDMA | each node owns a fixed share of time or frequency | no collisions | an unused share sits idle |
| Random access — [[ALOHA]], [[CSMA]], [[CSMA-CD]] | a node with a frame sends at full rate R; collisions are retried | no fixed shares | collisions and empty slots |
| [[Taking-Turns Protocols]] — polling, token passing | the right to send passes from node to node | no collisions, no idle shares | passing the turn takes time |

**No class meets all four ideal properties — each gives up a different one:**

| Property | Channel partitioning | Random access | Taking turns |
|---|---|---|---|
| 1 lone node gets R | ✗ still only R/N | ✓ all of R | ◐ still waits for its turn |
| 2 M nodes get R/M | ✓ R/N each, never a collision | ✗ collisions waste the channel | ✓ close to R/M |
| 3 decentralized | ✓ fixed schedule, no master | ✓ every node decides | ✗ failed master/node or lost token stops all |
| 4 simple | ✓ nothing to decide at run time | ✓ listen, send, back off | ◐ needs recovery procedures |
| **Gives up** | a lone node's full rate | efficiency under load | decentralization |
