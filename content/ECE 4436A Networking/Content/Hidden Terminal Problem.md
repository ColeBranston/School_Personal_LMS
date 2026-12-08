**Hidden terminal problem:** two stations that **cannot hear each other** — because of fading or an obstacle — can both reach a third (the access point B); their frames **collide at B**, and **neither sender can tell**. Each sends its whole frame and the channel at B is wasted for both.

```mermaid
flowchart LR
    A["station A"] -- "A's frame" --> B["access point B<br>collision: garbled"]
    C["station C"] -- "C's frame" --> B
    A -. "cannot hear" .- C
```

### Why a radio cannot detect collisions
1. **On a cable** — both signals have similar strength, so a sender sees the sum and stops within a few bits ([[CSMA-CD]]).
2. **On a radio, its own signal** — it sends at ~100 mW and receives ~0.0000001 mW: hearing a signal **a billion times fainter** than its own while sending would take costly hardware.
3. **Where it collides** — even perfect hardware would miss it: the frames collide **at the receiver**, out of the senders' range.

**So 802.11 does not detect collisions:**
- it tries to **avoid** them before sending ([[CSMA-CA]], [[RTS-CTS]]);
- the receiver **acknowledges every frame** that arrives intact;
- a **missing acknowledgment** is the sender's only sign of a lost frame.
