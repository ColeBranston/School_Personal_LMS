**Design trade-offs**: only a small subset of the [[Design Criteria]] can be taken into account at once. For example, it's unrealistic to build software that is safe, secure *and* cheap. [[Design Goals]] must be prioritized and traded off against each other, and against managerial goals when the project runs behind schedule or over budget.

| Trade-off | What it means |
|---|---|
| **Space vs. speed** | Too slow? Spend more memory to speed things up (caching, redundancy). Too big? Compress data at the cost of speed. |
| **Delivery time vs. functionality** | Behind schedule? Deliver less functionality on time, or the full functionality later. Contract software tends to favour functionality; off-the-shelf software tends to favour the delivery date. |
| **Delivery time vs. quality** | Testing behind schedule? Ship on time with known bugs (and maybe patch later), or ship later with fewer bugs. |
| **Delivery time vs. staffing** | Add people to increase productivity, but this only works early in the project. Later, new staff usually *lower* productivity while they're trained, and they always raise development cost. |

The same idea comes back with [[Architectural Style|architectural styles]]: there is no best architecture, only trade-offs between design goals.
