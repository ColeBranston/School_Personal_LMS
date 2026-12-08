**Scrum** is an [[Agile Framework|agile framework]] — explicitly *not* a process or technique for building products, but a framework inside which different processes and techniques are used. It consists of:
- **Scrum Team and roles** — [[Product Owner]] · [[Scrum Master]] · [[Development Team]]
- **Events** — [[Sprint]] · [[Sprint Planning]] · [[Daily Scrum]] · [[Sprint Review]] · [[Sprint Retrospective]]
- **Artifacts** — [[Product Backlog]] · [[Sprint Backlog]] · [[Shippable Product Increment|Product Increment]]
- the **rules** that tie them together

### Scrum as a management framework

*The Scrum management cycle (slides 19–23)*

```mermaid
flowchart LR
    collab["Collaboration"] --> deliver["Deliver"]
    deliver --> reflect["Reflection"]
    reflect --> learn["Learning and Improvement"]
    learn --> collab
```

- **Deliver** something completed quickly, over and over, in iterations as short as possible.
- That delivery needs a lot of effective **collaboration**.
- **Reflection** on both the product and the process happens regularly.
- Reflection creates opportunities to **learn and improve**.

### Pillars and values

*Scrum rests on three pillars, built on five values (slide 24)*

- **Pillars:** **Transparency** · **Inspection** · **Adaptation**
- **Values:** **Commitment** · **Openness** · **Focus** · **Courage** · **Respect**

### The framework at a glance

*The Scrum framework — 3 roles, 3 artifacts, 5 events (slides 25–32)*

```mermaid
flowchart LR
    pb[("Product Backlog")] --> sb[("Sprint Backlog")]
    sb --> act["Activities<br>(tasks)"]
    act --> sprint(["Sprint<br>max. 30 days"])
    sprint -- "every 24 h" --> daily["Daily Scrum Meeting"]
    daily --> sprint
    sprint --> inc["Shippable Product Increment"]
```

> [!note] Who focuses on what
> The [[Product Owner]] focuses on the **product**, the [[Scrum Master]] on the **process**, and the [[Development Team]] on **delivery**.
