**CSMA with collision detection (CSMA/CD).** **Collision detection:** a node keeps listening **while** it transmits; if it hears another node's signal, it **stops at once** instead of finishing a lost frame. The same collision that cost [[CSMA]] 1.55 frame times costs **0.74** — and the waste no longer depends on frame length.

### The Ethernet CSMA/CD algorithm (slide 38)

```mermaid
flowchart TD
    A(["1 · Frame ready<br>a datagram arrives, the adapter frames it"]) --> B{"Channel idle<br>for 96 bit times?"}
    B -- "no: busy, keep sensing" --> B
    B -- "yes" --> C["2 · Transmit<br>and keep listening to the channel"]
    C --> D{"Collision<br>detected?"}
    D -- "no" --> E(["3 · Frame sent<br>all of it went out, with no collision"])
    D -- "yes" --> F["4 · Abort and jam<br>stop, send a 32-bit jam signal every node hears"]
    F --> G["5 · Back off<br>wait a random time, longer after each collision"]
    G --> B
```

**No acknowledgments:** collisions are retried; damaged frames are dropped (recovery is TCP's job — see [[Ethernet]]).

### Binary exponential backoff
After the **m-th collision** of a frame, wait $K \times 512$ bit times, with $K$ drawn at random from $\{0, 1, \dots, 2^m - 1\}$; **m stops growing at 10** ($K \le 1023$). 512 bit times = **5.12 µs at 100 Mb/s**.

| After collision | K drawn from |
|---|---|
| 1 | {0, 1} |
| 2 | {0, …, 3} |
| 3 | {0, …, 7} |
| 4 | {0, …, 15} |
| 10+ | {0, …, 1023} |

The range doubles with every collision, so two adapters that keep colliding soon pick different waits. *Slide 39: both pick 0 after collision 1 and collide again; after collision 2, A picks 2 and B picks 0 — B sends, A senses busy and defers, both delivered.*
