A **transaction** is a logical unit of work: one or more SQL statements that are guaranteed to be **atomic with respect to recovery**.

- The ISO standard's transaction model is based on **`COMMIT`** and **`ROLLBACK`**.
- A transaction **begins automatically** with a transaction-initiating statement (for example `SELECT` or `INSERT`). The next such statement after it ends starts a new one.
- SQL transactions **cannot be nested**.
- Its changes are **not visible to other concurrent transactions** until it completes.
- It moves the database from one **consistent state** to another, though consistency may be violated *during* the transaction.
- An application program is a series of transactions with non-database processing in between.

**Four ways a transaction can complete:**
1. `COMMIT` ends it **successfully** and makes the changes permanent.
2. `ROLLBACK` **aborts** it and backs out its changes.
3. In programmatic SQL, **successful program termination** commits the final transaction, even without a `COMMIT`.
4. In programmatic SQL, **abnormal termination** aborts it.

**Two outcomes:** success (it **commits** and the database reaches a new consistent state) or failure (it **aborts** and is **rolled back**, or undone, to the state before it started). **A committed transaction cannot be aborted.**

**Why transactions?**
- **Consistency:** a mechanism for consistent state transitions.
- **Recovery:** recovering from the various kinds of system failure.
- **Concurrency control:** keeping the database consistent with multiple threads of control.

See [[ACID Properties]] and [[Isolation Levels]].

*Transaction states (slide 25)*

```mermaid
stateDiagram-v2
    state "ACTIVE" as Active
    state "PARTIALLY COMMITTED" as PC
    state "COMMITTED" as Committed
    state "FAILED" as Failed
    state "ABORTED" as Aborted
    [*] --> Active : BEGIN_TRANSACTION
    Active --> Active
    Active --> PC : END_TRANSACTION
    PC --> Committed : COMMIT
    PC --> Failed : ABORT
    Active --> Failed : ABORT
    Failed --> Aborted
```

- **Partially committed:** the transaction has finished its statements, but may have violated serializability or an integrity constraint and have to be aborted.
- **Failed:** it can't be committed, or it was aborted, either by the user or by the concurrency control protocol to ensure serializability.
