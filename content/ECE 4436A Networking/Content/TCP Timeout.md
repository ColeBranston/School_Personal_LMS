The **retransmission timeout** should be slightly longer than one RTT — but the RTT varies with queueing delay in routers, so TCP measures it continually.
- **Too short** (70 ms on a 100 ms RTT): needless retransmissions; the receiver discards duplicates.
- **Too long** (250 ms): every loss stalls the connection (data delivered at 300 ms, three round trips late).

**1 · Measure — SampleRTT:** time from handing a segment to IP until its ACK arrives. TCP times **one unacknowledged segment at a time**, so about one sample per round trip.

> [!warning] Karn's rule
> **No sample from a retransmitted segment.** When the ACK arrives you can't tell which copy it answers: from copy 1 the sample would be too long (if copy 1 was lost), from copy 2 too short (if copy 1 was only delayed).

**2 · Smooth — EstimatedRTT** (exponentially weighted moving average, α = 1/8, RFC 6298):
$$\text{EstimatedRTT} = (1-\alpha)\cdot\text{EstimatedRTT} + \alpha\cdot\text{SampleRTT}$$
The first sample becomes the estimate. Older samples' weights fall exponentially: 1/8, 7/64, 49/512 …

**3 · Add a margin — DevRTT** (β = 1/4):
$$\text{DevRTT} = (1-\beta)\cdot\text{DevRTT} + \beta\cdot|\text{SampleRTT} - \text{EstimatedRTT}|$$

**4 · Set the timer:**
$$\text{TimeoutInterval} = \text{EstimatedRTT} + 4\cdot\text{DevRTT}$$
Initially $R/2$ for DevRTT, so the first timeout is $3R$ (three times the first sample).

**Worked step (slides 90–91):** SampleRTT = 131 ms, previous EstimatedRTT = 124.8, previous DevRTT = 39.4.
- EstimatedRTT = 0.875 × 124.8 + 0.125 × 131 = **125.6 ms**
- DevRTT = 0.75 × 39.4 + 0.25 × |131 − 124.8| = **31.1 ms**
- TimeoutInterval = 125.6 + 4 × 31.1 = **250.0 ms**

Across the samples (120, 108, 140, 124, 197, 94, 131…), the samples ranged 103 ms while EstimatedRTT stayed within 13.3 ms; the 197 ms spike moved it only 9.7 ms, which is why the timeout needs the DevRTT margin.

**Doubling the timeout interval:** each expiry doubles the interval (250 → 500 → 1,000 ms); after an ACK for new data it returns to EstimatedRTT + 4·DevRTT. A timeout most likely means a congested path, and resending at full speed would add load — doubling is TCP's first, mild reaction to congestion.
