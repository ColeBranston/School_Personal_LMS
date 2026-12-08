**Equal-cost multipath (ECMP) routing:** a switch with several **equally good uplinks** toward a destination **hashes five header values** of each packet and uses the remainder to pick one.

**The five values (the flow's 5-tuple):** source IP · destination IP · source port · destination port · protocol.

*Slide 25, four uplinks:* flow D (10.0.1.12 → 10.0.8.2, 5353 → 53, UDP) hashes to 51,203; 51,203 mod 4 = **3** → uplink 3. Flows: A → 1, B → 3, C → 0, D → 3. Same five values, same number: **every packet of a flow takes the same uplink**; different flows spread across uplinks by chance.

### Spread flows, not packets
If each packet took its own path, packets would overtake one another. TCP reads reordering as loss: *slide 26 — packet 2 arrives last, the receiver sends three duplicate ACK 2s, the sender resends 2 and **halves its window** for nothing.* Per-flow hashing keeps each flow in order: 0 duplicate ACKs.

> [!warning] ECMP collisions
> The hash sees five header values, **not the size of a flow**. Two large flows can land on the same uplink and share it while another uplink sits idle: **ECMP balances the number of flows, not the load**.
> *Slide 27:* L1 and L2 (100 Gb/s each) both hash to uplink 2 (capacity 100) → 50 each; S1, S2 get 10 each; uplink 1 idle. **120 of 220 Gb/s carried.** A collision lasts as long as the two flows do.
