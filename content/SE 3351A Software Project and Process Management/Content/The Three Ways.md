**The Three Ways** are the principles behind fast, reliable IT: the core framework of *[[The Phoenix Project]]* and of *The DevOps Handbook* that followed.

*The Three Ways (slide 16)*

```mermaid
flowchart LR
    biz["Business<br>request"] ==>|"1 · Flow →"| cust["Running in<br>production"]
    cust -.->|"← 2 · Feedback"| biz
    cust -->|"↻ 3 · Learning"| cust
```

| Way | Goal | Practices | PM question |
|---|---|---|---|
| **1 · Flow →** | Make work move fast from idea to customer. Optimize the **whole** system | [[Small Batches|small batches]] · limit WIP · make work visible · protect the constraint ([[Theory of Constraints]]) | *Where does work wait?* |
| **2 · Feedback ←** | See problems quickly, close to where they start, where they're cheapest | automated tests · monitoring · stop and fix; don't pass defects on | *How fast do we learn it's broken?* |
| **3 · Learning ↻** | Make experimenting and improving part of the job | blameless reviews · time reserved for improvement · practice failure safely | *When do we improve how we work?* |

The three PM questions make a good checklist for any project review.

**Erik's homework for Bill (slide 17):** understand the [[Four Types of Work]], find the constraint, and eventually the Three Ways.
