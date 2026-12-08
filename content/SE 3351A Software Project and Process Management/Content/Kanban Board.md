A **Kanban board** visualizes a team's real workflow for [[Kanban]]:

- **Columns** — your real workflow stages, left to right (not an idealized process).
- **WIP limits** — each in-progress column has a cap. A full column means *finish before you pull*: with 3 cards in Develop (WIP 3), nobody starts a new one; they help unblock or test instead.
- **Commitment point** — moving an item from Backlog into Ready means "we will do this"; cycle time starts here.
- **Blockers** — flagged visually so they get attention first in the daily Kanban meeting.

Many teams also add an **expedite lane** for urgent items and split columns into *doing* / *done* to show work waiting for the next stage.

*Example software-team Kanban board (slide 10) 📊*

```mermaid
flowchart LR
    subgraph backlog["Backlog · no limit"]
        direction TB
        b1["Reports"] ~~~ b2["Export"] ~~~ b3["Alerts"]
    end
    subgraph ready["Ready · WIP 4"]
        direction TB
        r1["Search"] ~~~ r2["Filters"]
    end
    subgraph dev["Develop · WIP 3"]
        direction TB
        d1["Login"] ~~~ d2["Blocked"] ~~~ d3["Profile"]
    end
    subgraph test["Test · WIP 2"]
        direction TB
        t1["Upload"]
    end
    subgraph done["Done · delivered"]
        direction TB
        x1["Signup"] ~~~ x2["Billing"]
    end
    backlog -- "commitment point" --> ready
    ready --> dev --> test --> done
    classDef blocked stroke:#c0392b,stroke-width:3px
    class d2 blocked
```

Compare the Scrum [[Task Board]], which has no WIP limits.
