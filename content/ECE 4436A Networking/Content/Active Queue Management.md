**Active queue management (AQM):** instead of waiting until the buffer is full, the router **drops or marks a packet early** to warn one sender in time. A full buffer warns every sender at once, and too late.

| Policy | Longest queue | Packets lost | Senders slowed |
|---|---|---|---|
| **Drop-tail** — wait until full | 6 of 6 | 3, all at once | all three, together |
| **Early drop (RED, random early detection)** — drop above a threshold | 2 of 6 | 2, one at a time | one at a time |
| **Mark (ECN)** — set the two ECN bits to `11` and forward | 3 of 6 | **none** (1 marked) | one, by a mark |

Marking means nothing has to be retransmitted, but it works only if the **sender, the receiver and the router all support ECN** (see [[Congestion Control]]).
