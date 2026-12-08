**Carrier sense multiple access with collision avoidance (CSMA/CA)** — 802.11's MAC. A station waits for an **idle channel**, then counts down a **random backoff** that **freezes while another station transmits**; the receiver **acknowledges every frame**.

- **DIFS** (distributed inter-frame space) — the idle time a station waits before counting down.
- **SIFS** (short inter-frame space) — the shorter gap before an **ACK**, so ACKs always win the channel.

*Slide 35:* C sends first. A (backoff 3) and B (backoff 5) count down after DIFS; A reaches 0 and sends while **B freezes at 2**; after A's ACK and another DIFS, B resumes from 2 — it **kept the slots it had counted** (5 in all). **3 frames, 0 collisions, 3 ACKs.**

```mermaid
flowchart TD
    A(["frame ready"]) --> B{"channel idle<br>for DIFS?"}
    B -- "no" --> B
    B -- "yes" --> C["count down random backoff<br>(freeze while channel busy)"]
    C --> D["counter = 0: transmit whole frame"]
    D --> E{"ACK after SIFS?"}
    E -- "yes" --> F(["done"])
    E -- "no" --> G["double the backoff range<br>(give up after a fixed number of tries)"]
    G --> B
```

**No ACK** means a collision, noise, or a lost ACK — the sender **cannot tell which**. It retransmits after a backoff drawn from a range **twice as wide**, and gives up after a fixed number of tries.

Long frames can be protected with [[RTS-CTS]].
