Both families compute the **same least-cost paths**; they differ in messages, convergence and robustness.

| | **Link state** ([[Dijkstra's Algorithm]]) | **Distance vector** ([[Distance-Vector Algorithm]]) |
|---|---|---|
| Messages | every router floods its link costs to **all** routers: on the order of $n \times E$ | vectors pass between **neighbours only**, only when a cost changed |
| Convergence | ≈ $n^2$ operations per router; routes can oscillate if costs follow load | varies: slow after a cost increase, with routing loops and count to infinity |
| A faulty router | can advertise a wrong cost for **its own links only**; every router still computes its own table | can advertise a wrong cost to **any destination**, which neighbours adopt and pass on |
| State per router | the complete graph, and the tree computed from it | one cost + next hop per destination, and the last vector from each neighbour |

Both are deployed: inside one operator's network routing is commonly **link state** ([[OSPF]]); between networks it extends **distance vector** by advertising the **whole path** ([[BGP]], a path-vector protocol).
