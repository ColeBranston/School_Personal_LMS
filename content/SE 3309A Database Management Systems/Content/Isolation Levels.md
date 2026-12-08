An **isolation level** sets how much interaction from other transactions a [[Transaction]] allows while it runs. Full isolation (full serializability, the I in [[ACID Properties]]) has a lot of overhead and isn't always needed.

```sql
SET TRANSACTION
  [READ ONLY | READ WRITE] |
  [ISOLATION LEVEL READ UNCOMMITTED | READ COMMITTED |
                   REPEATABLE READ  | SERIALIZABLE]
```

### Read phenomena
- **Dirty read:** reading data written by another transaction that **hasn't committed yet**.
  ```sql
  T1: UPDATE Staff SET salary = 10000 WHERE staffNo = 1;
  T2: SELECT salary FROM Staff WHERE staffNo = 1;  -- sees 10000
  T1: ROLLBACK;                                    -- T2 read a value that never existed
  ```
- **Nonrepeatable read:** rereading data you read earlier, but another **committed** transaction has **modified or deleted** it in between.
  ```sql
  T1: SELECT salary FROM Staff WHERE staffNo = 1;
  T2: UPDATE Staff SET salary = 8000 WHERE staffNo = 1; COMMIT;
  T1: SELECT salary FROM Staff WHERE staffNo = 1;  -- different value
  ```
- **Phantom read:** re-running a query that matches a search condition returns **additional rows** that another committed transaction **inserted** in between. The new rows are the "phantoms".
  ```sql
  T1: SELECT AVG(salary) FROM Staff;
  T2: INSERT INTO Staff …10 new staff…; COMMIT;
  T1: SELECT AVG(salary) FROM Staff;               -- includes the phantoms
  ```

### Which level allows what
The **default is `SERIALIZABLE`**. Weaker levels improve performance by removing overhead and increasing concurrency.

| Isolation level | Dirty reads | Nonrepeatable reads | Phantoms |
|---|---|---|---|
| `READ UNCOMMITTED` | Y | Y | Y |
| `READ COMMITTED` | N | Y | Y |
| `REPEATABLE READ` | N | N | Y |
| `SERIALIZABLE` | N | N | N |

> [!tip] Reading the table
> Each step down removes one more phenomenon, in the order dirty → nonrepeatable → phantom.
