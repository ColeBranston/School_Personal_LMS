The **TCP sender** must deliver every byte although segments are lost without notice. Variables: **SendBase** (oldest unacknowledged byte) and **NextSeqNum** (next byte to send). As in [[Alternating-Bit Protocol|rdt3.0]], three events drive it:

| Event | Action |
|---|---|
| **Data from the application** | send it as segment NextSeqNum, advance NextSeqNum, start the timer if it's off |
| **Timer expires** | resend **only the segment at SendBase** (the oldest unacknowledged); restart the timer |
| **ACK = y arrives** | if y > SendBase: SendBase = y; restart the timer, or stop it if nothing is unacknowledged |

One timer, for the oldest unacknowledged segment ([[TCP Timeout]]).

**The TCP receiver — when to send an ACK** (only the first rule lets it wait):

| Arrival | ACK action |
|---|---|
| in order, every earlier byte acknowledged | **delayed ACK**: wait up to **500 ms** for another segment |
| in order, an earlier segment awaits its ACK | **cumulative ACK**: one ACK at once for both |
| out of order — starts above the next expected byte (**gap**) | **duplicate ACK** at once, for the gap's low end |
| fills the gap (some or all) | **immediate ACK** if it starts at the gap's low end |

> [!tip] A cumulative ACK covers a lost one
> A sends Seq=92 (8 bytes) and Seq=100 (20 bytes). ACK=100 is lost, but ACK=120 arrives before the timer expires and says every byte before 120 has arrived. **Nothing is retransmitted**, and the sender never learns an ACK went missing.

Loss recovery: [[TCP Timeout]] and [[Fast Retransmit]].
