A **trigger** is an SQL (compound) statement that the DBMS **executes automatically** as a side effect of a modification to a named table. It defines an action the database takes when certain events occur.

- It runs ("**fires**") whenever its triggering event occurs. It **takes no arguments**.
- It is stored in the database like a procedure, but is **called implicitly** by the event.

**Purpose:**
- **validate input** and maintain **complex integrity constraints** that table constraints can't express, including some referential integrity constraints;
- maintain **audit information**: what changed and who changed it;
- **raise an error** when new data is inconsistent with other data, so that the whole [[Transaction]] is rolled back.

**A trigger is defined by:**
- **Cause:** the statement type that fires it: `INSERT`, `UPDATE` or `DELETE`. An `UPDATE` trigger can be limited to named columns.
- **Timing:**
  - `BEFORE`: fires before the event;
  - `AFTER`: fires after the event;
  - `INSTEAD OF`: fires *instead of* the original statement.
- **Level:**
  - `FOR EACH ROW`: fires once for every affected row;
  - `FOR EACH STATEMENT`: fires once however many rows are affected. **This is the default.**

Syntax and examples: [[CREATE TRIGGER]].

**`INSTEAD OF` triggers** fire when a user issues a DML command on a **complex view**. Normally you can't insert, update or delete through a view that joins several tables ([[View Updatability]]); an `INSTEAD OF` trigger works around that.

**Restrictions:**
- You can create triggers only on **tables you own**.
- You need the **`CREATE TRIGGER`** system privilege.
- You can't execute **`COMMIT`** in a trigger.

**Dropping, enabling and disabling:**
```sql
DROP TRIGGER trigger_name;
ALTER TRIGGER trigger_name ENABLE;   -- or DISABLE
```

### Firing order
A table can have several triggers, so the order matters:

*Trigger firing order (slide 41)*

```mermaid
flowchart TD
    S(["DML statement on the table"]) --> B1["1 · BEFORE statement-level triggers"]
    B1 --> R
    subgraph R["2 · For each affected row"]
        direction TB
        r1["BEFORE row-level trigger"] --> r2["Execute the statement on the row"]
        r2 --> r3["Apply referential constraints"]
        r3 --> r4["AFTER row-level trigger"]
    end
    R --> A1["3 · AFTER statement-level triggers"]
```

### Other kinds of trigger
These can be defined at the **database** or **schema** level:
- **System event triggers:** database startup and shutdown, server error messages.
- **User event triggers:** user logon and logoff, DDL statements (`CREATE`, `ALTER`, `DROP`).

| Advantages | Disadvantages |
|---|---|
| standard functions are stored **in the database** and enforced consistently on every update | **Complexity:** functionality moves from the application into the database, so design, implementation and administration get harder |
| | **Hidden functionality:** users no longer control everything that happens to the database |
| | **Performance overhead:** the DBMS has to evaluate trigger conditions on every statement, which can hurt at peak times |
