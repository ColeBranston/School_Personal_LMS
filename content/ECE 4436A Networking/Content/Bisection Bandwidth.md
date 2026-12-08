**Bisection bandwidth:** cut the network into two halves with **equal numbers of hosts**, choosing the cut that crosses the **least capacity** — that capacity is the bisection bandwidth. With **full bisection bandwidth**, every host in one half can send to the other half at its full rate, all at once. It measures what a network can carry when every host talks at once.

| Network | Each half could send | Capacity across the cut | Bisection |
|---|---|---|---|
| Part 2's tree (10 hosts/rack at 10 Gb/s, 100 Gb/s switch links) | 40 × 10 = **400 Gb/s** | 1 link × 100 = **100 Gb/s** | **one quarter** |
| [[Fat Tree]], k = 4, every link 10 Gb/s | 8 × 10 = **80 Gb/s** | 8 links × 10 = **80 Gb/s** | **full** |
