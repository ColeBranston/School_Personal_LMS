The **four flow metrics** of [[Kanban]] (from *The Kanban Guide*):

| Metric | Definition |
|---|---|
| **WIP** | Items started but not finished |
| **Throughput** | Items finished per unit of time |
| **Cycle time** | Time from start to finish of one item |
| **Work item age** | How long an unfinished item has been open — the early-warning signal: an item older than your usual cycle time is at risk |

**Little's Law** ties them together:

$$\text{Average cycle time} = \frac{\text{Average WIP}}{\text{Average throughput}}$$

> [!example]
> 10 items in progress ÷ 5 finished per week = **2 weeks per item**. Halve WIP and, at the same throughput, items finish twice as fast — which is why limiting WIP is the most direct lever for faster delivery.

> [!warning]
> Little's Law describes **averages over a stable system**, not a forecast for any single item. For forecasts, Kanban teams use cycle-time percentiles or Monte Carlo simulation.
