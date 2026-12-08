An integrity constraint can be checked **immediately** (after each statement) or **deferred** until the [[Transaction]] commits. Deferring helps when a transaction has to pass through a temporarily inconsistent state.

- A constraint is defined as **`INITIALLY IMMEDIATE`** or **`INITIALLY DEFERRED`**: the mode it takes at the start of each transaction.
- With `INITIALLY IMMEDIATE`, you can also say whether the mode can be changed later with **`[NOT] DEFERRABLE`**.
- The **default is `INITIALLY IMMEDIATE`**.

`SET CONSTRAINTS` sets the mode of constraints for the current transaction:
```sql
SET CONSTRAINTS {ALL | constraintName [, …]} {DEFERRED | IMMEDIATE}
```

Related: [[Integrity Enhancement Feature]].
