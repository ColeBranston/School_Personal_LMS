**Oversubscription ratio:** the total capacity of a switch's links **toward the hosts**, divided by the total capacity of its links **toward the core**. It sets what each host can count on when all send at once.

$$\text{oversubscription} = \frac{\sum \text{downlink capacity}}{\sum \text{uplink capacity}}$$

**TOR example (slide 16):** 40 hosts × 10 Gb/s = **400 Gb/s** toward the hosts; 2 uplinks × 100 Gb/s = **200 Gb/s** toward the core → **2:1**. All 40 sending out at once: 200 / 40 = **5 Gb/s each**.

### Host-to-host capacity in a tree (slide 17)
10 hosts in each of racks 1–4 (under tier-2 switch A) send to racks 5–8 (under C). Every flow crosses the one **100 Gb/s link A–B**; flows sharing a link share it equally:

| After adding | Flows on A–B | Each flow |
|---|---|---|
| rack 1 → 5 | 10 | 10 Gb/s |
| rack 2 → 6 | 20 | 5 Gb/s |
| rack 3 → 7 | 30 | 3.3 Gb/s |
| rack 4 → 8 | 40 | **2.5 Gb/s** |

Each host could send 10 Gb/s and gets 2.5 — **a quarter**. Switch A is oversubscribed **4:1** (four 100 Gb/s links below, one above), and 10 ÷ 4 = 2.5. The rack uplinks sit three-quarters empty.

### Three ways to raise host-to-host capacity
1. **Faster switches and routers** near the top (A–B, B–C at 400 Gb/s → 400/40 = 10 Gb/s each). *Very expensive* — high-speed ports cost the most.
2. **Place related work together** — same rack or same tier-2 switch, so traffic never reaches B. *Only so far*: a cloud places work wherever capacity is free.
3. **More links between tiers** — wire each switch to several in the tier above: more capacity (traffic spreads over many paths) and more reliability (a failed link leaves the others) → [[Clos Network]].
