**DevOps** is a set of cultural practices and tools that unite **development and operations**, so teams can deliver software changes **quickly, safely and reliably**. The name is just Dev + Ops: one team with shared goals and shared responsibility for the software from idea to production.

**DevOps is a way of working.** It is **not** a job title, **not** a tool you buy, and **not** a separate team. **Culture first, tools second**; organizations often get this backwards.

**The problem: a wall between two teams (slides 2–3)**

*Opposite incentives on each side of the wall (slide 2)*

```mermaid
flowchart LR
    subgraph devside["Development"]
        dev["Rewarded for: shipping new features fast<br>Wants: change"]
    end
    subgraph opsside["Operations"]
        ops["Rewarded for: keeping systems stable<br>Wants: no change"]
    end
    dev -- "code “thrown over” THE WALL" --> ops
```

Every feature is a change, and every change is a risk to stability. So developers "throw code over the wall", Ops pushes back with approval gates, and changes get batched into rare **big-bang releases**. **The result:** slow, risky releases, long handoffs, problems found late, and blame when things break.

> [!tip] PM angle (slide 3)
> This is where schedules fall apart. The project looks "90% done" at code complete, but deployment, environment problems and production bugs show up at the very end, which is **the most expensive time to find them**.

**Where DevOps came from (slides 6–7)**

```mermaid
timeline
    2001 : Agile Manifesto speeds up how software is built
    2008 : “Agile infrastructure” discussed by Andrew Shafer and Patrick Debois (Agile conference, Toronto)
    2009 : Flickr's “10+ deploys per day” talk : first DevOpsDays in Ghent
    2013 : The Phoenix Project brings DevOps to managers
    2018 : Accelerate backs it with research data (DORA)
```

**Agile fixed the speed of building software. DevOps extends that speed to releasing and running it.** DORA = Google's DevOps Research and Assessment. See [[The Phoenix Project]].

**DevOps doesn't replace Agile, it extends it.** Many organizations run [[Scrum]] or [[Kanban]] for planning and DevOps practices for delivery.

Core ideas: [[CALMS]] · [[DevOps Lifecycle]] · [[Continuous Integration and Delivery]] · [[DORA Metrics]].

**The core idea in one line (slide 26): small batches, fast feedback, shared ownership.**
