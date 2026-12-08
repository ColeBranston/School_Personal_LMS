A **scheduler** chooses which waiting packet the link transmits next.

| Policy | Rule | Consequence |
|---|---|---|
| **First come, first served (FCFS / FIFO)** | one queue, arrival order | no class can be preferred |
| **Priority queueing** | always serve the highest-priority queue that holds a packet | a busy high class can **starve** a lower one |
| **Round robin (RR)** | one packet from each class queue in turn; skip empty queues | no class starves; classes share the link **equally** |
| **Weighted fair queueing (WFQ)** | serve each queue in proportion to its weight $w_i$ | class $i$ is guaranteed at least $R \cdot \dfrac{w_i}{\sum_j w_j}$ |

*Same six packets under every policy (slide 24): arrivals 1A 2B 3A 4A 5B 6B, one per time unit; the link sends one every 2 units; WFQ weights A = 2, B = 1.*

| Policy | Order sent |
|---|---|
| FCFS | 1A 2B 3A 4A 5B 6B |
| Priority, A over B | 1A 3A 4A 2B 5B 6B |
| Round robin | 1A 2B 3A 5B 4A 6B |
| WFQ | 1A 3A 2B 4A 5B 6B |

Under WFQ class A waited 3 time units in total and class B 12; while both queues held packets, A received **two of every three** transmissions.
