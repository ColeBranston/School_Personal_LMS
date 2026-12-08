**Release planning** splits the product's timeline into **releases**, each delivered through a series of [[Sprint|sprints]]. A **release** is a deployable software package — and in Scrum, every sprint's output ([[Product Increment]]) is itself shippable/deployable.

**Each release should have:** a start date · a release date · a goal · the set of stories/requirements related to that goal.

The first release is usually the [[Minimum Viable Product]].

*A year divided into releases, each release planned as sprints (slides 4–6) 📊*

```mermaid
flowchart TD
    subgraph year["Year"]
        direction LR
        r1["Release 1"] ~~~ r2["Release 2"] ~~~ r3["Release 3"]
    end
    subgraph plan["Release Plan (for Release 1)"]
        direction LR
        s1["Sprint 1"] ~~~ s2["Sprint 2"] ~~~ s3["Sprint 3"]
    end
    r1 --> plan
```
