The **DORA metrics** ("four keys") are the most widely used way to measure software delivery performance. They come from DORA (DevOps Research and Assessment, now part of Google Cloud) and were popularized by *Accelerate* (Forsgren, Humble & Kim, 2018).

| | Metric | Question |
|---|---|---|
| **Speed** | **Deployment frequency** | How often do we release to production? |
| **Speed** | **Lead time for changes** | How long from code commit to running in production? |
| **Stability** | **Change failure rate** | What share of deployments cause a failure? |
| **Stability** | **Time to restore service** | How quickly do we recover when something fails? |

**The big finding: speed and stability are not a trade-off.** The best teams score well on all four at once, because small, frequent changes are easier to test and easier to fix.

> [!tip] PM angle
> Good metrics for a status report, because they describe **the system, not individual people**. Use them to spot bottlenecks and trends, **not to rank developers** (see the pitfall "measuring people, not systems" in [[DevOps]]).

> [!note] Terminology
> Recent DORA reports have refined the names (e.g. "failed deployment recovery time") and added a rework-rate measure. See dora.dev for the latest definitions.
