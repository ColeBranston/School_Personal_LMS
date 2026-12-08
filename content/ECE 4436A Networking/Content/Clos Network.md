**Highly interconnected topology (slide 20):** tier-1 B becomes four switches B1–B4; tier-2 A and C each become two; each TOR gets two uplinks; every tier-2 switch connects to every tier-1 switch. A1 to C1 now has **four disjoint paths, 400 Gb/s** (the tree had one, 100 Gb/s). A failure costs **one path**, not the connection (3 paths, 300 Gb/s). With many equal paths, routing over several at once becomes the normal case ([[ECMP]]).

**Clos network:** a network built in **stages of small, identical switches**, each switch wired to **every switch of the next stage** (Charles Clos, 1953, for telephone exchanges). The ideal — one **crossbar** joining all 100,000 hosts — would need ten billion crosspoints and can't be built; a Clos network does the same job from small switches.

- **Leaf switch** — the TOR switch, with hosts below it.
- **Spine switch** — the stage above, wired to every leaf.

*Two-stage Clos (leaf-spine), 4 spines × 6 leaves (slide 21)*

```mermaid
flowchart TB
    S1["Spine 1"] & S2["Spine 2"] & S3["Spine 3"] & S4["Spine 4"] --- L1["Leaf 1<br>rack 1"] & L2["Leaf 2<br>rack 2"] & L3["Leaf 3<br>rack 3"] & L4["Leaf 4<br>rack 4"] & L5["Leaf 5<br>rack 5"] & L6["Leaf 6<br>rack 6"]
```

**Any two racks have one path per spine switch** (rack 1 → rack 5: 4 paths). Add a spine → more capacity; add a leaf → more racks.

See [[Fat Tree]] and [[Bisection Bandwidth]].
