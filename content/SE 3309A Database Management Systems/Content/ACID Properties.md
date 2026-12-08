The **ACID properties** are the four guarantees every [[Transaction]] should have:

| Property | Meaning |
|---|---|
| **Atomicity** | "all or nothing": the transaction is performed in its entirety or not at all |
| **Consistency** | it transforms the database from one consistent state to another |
| **Isolation** | transactions execute independently of one another, and the effects of incomplete transactions aren't visible to others |
| **Durability** | once it completes, its effects can't be lost, even after a system failure |

Guaranteeing all four has a lot of overhead, so isolation can be relaxed: [[Isolation Levels]].
