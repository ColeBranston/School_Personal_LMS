A **finite-state machine (FSM)** is a set of states and the transitions between them; in each state, the **next event alone** decides which transition is taken.

- **State** — what the machine is waiting for; it stays there until an event arrives.
- **Event** — something from outside that fires a transition; written **above** the rule on a transition's label.
- **Action** — what the machine does as the transition fires; written **below** the rule. **Λ** means no action.
- **Condition** (from rdt2.0 on) — a test on what arrived, written after `&&`, e.g. `rdt_rcv(pkt) && corrupt(pkt)`. The transition fires only if it holds.
- `pkt` (or `rcvpkt`) names the packet that just arrived.

*Turnstile example (slide 41)*

```mermaid
stateDiagram-v2
    [*] --> Locked
    Locked --> Unlocked : coin / unlock
    Unlocked --> Locked : push / lock
    Locked --> Locked : push / Λ
    Unlocked --> Unlocked : coin / return coin
```
