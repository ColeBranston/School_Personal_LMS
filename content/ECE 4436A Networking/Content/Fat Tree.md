A **fat tree** is a [[Clos Network]] built from **one switch model with k ports**. A **pod** is a group of TOR and tier-2 switches wired together. Choosing $k$ fixes everything else, and **every TOR switch gets as many links up as down**.

| Quantity | Rule | k = 4 | k = 24 | k = 48 |
|---|---|---|---|---|
| Pods | $k$ | 4 | 24 | 48 |
| Switches per pod (TOR + tier-2) | $k/2 + k/2$ | 2 + 2 | 12 + 12 | 24 + 24 |
| Hosts per TOR | $k/2$ | 2 | 12 | 24 |
| Tier-1 (core) switches | $(k/2)^2$ | 4 | 144 | 576 |
| TOR links up, down | $k/2,\ k/2$ | 2, 2 | 12, 12 | 24, 24 |
| **Hosts in all** | $k \cdot \frac{k}{2} \cdot \frac{k}{2} = k^3/4$ | **16** | **3,456** | **27,648** |
| **Switches in all** | $k \cdot k + (k/2)^2$ | 20 | 720 | 2,880 |

Equal up and down capacity at every TOR is what gives **full** [[Bisection Bandwidth]].
