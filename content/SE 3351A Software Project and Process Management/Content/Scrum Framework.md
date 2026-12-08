**Scrum** is not a process or a technique for building products — it is an [[Agile Framework|agile framework]] *within which* various processes and techniques are used. It consists of **Scrum Teams and their roles, events, artifacts**, and the rules that bind them.

| 3 Roles | 3 Artifacts | 5 Events |
|---|---|---|
| [[Product Owner]] | [[Product Backlog]] | [[Sprint]] |
| [[Development Team]] | [[Sprint Backlog]] | [[Sprint Planning]] |
| [[Scrum Master]] | [[Product Increment]] | [[Daily Scrum]] |
| | | [[Sprint Review]] |
| | | [[Sprint Retrospective]] |

*The Scrum framework: backlog to shippable increment (slides 25–35) 📊*

```mermaid
flowchart LR
    pb[("Product Backlog")] --> sb["Sprint Backlog"]
    sb ==> act["Activities<br>(tasks)"]
    act ==> sprint(("Sprint<br>max. 30 days"))
    sprint ==> inc["Shippable<br>Product Increment"]
    sprint -- "every 24 h" --> ds(("Daily Scrum<br>Meeting"))
    ds --> sprint
```

> [!note] Scrum Guide wording (from lecture 11 recap)
> The current Scrum Guide calls the roles **accountabilities** and the Development Team **Developers**, and attaches a commitment to each artifact: **Product Backlog → Product Goal**, **Sprint Backlog → Sprint Goal**, **Increment → [[Definition of Done]]**. The core idea: commit to a goal for a fixed-length sprint, deliver a usable Increment, then inspect and adapt.
