**View resolution** is how the DBMS runs a query on a [[Views|view]]: it merges the user's query with the view's defining query into one query on the base tables, then runs that.

Example: the number of properties managed by each staff member at branch B003, using `StaffPropCnt`.
```sql
-- user query
SELECT staffNo, cnt
FROM StaffPropCnt
WHERE branchNo = 'B003'
ORDER BY staffNo;

-- defining query
CREATE VIEW StaffPropCnt (branchNo, staffNo, cnt)
AS SELECT s.branchNo, s.staffNo, COUNT(*)
   FROM Staff s, PropertyForRent p
   WHERE s.staffNo = p.staffNo
   GROUP BY s.branchNo, s.staffNo;
```

| Step | What happens | Result |
|---|---|---|
| (a) | View column names in SELECT are translated to the defining query's columns | `SELECT s.staffNo AS staffNo, COUNT(*) AS cnt` |
| (b) | View names in FROM are replaced with the defining query's FROM list | `FROM Staff s, PropertyForRent p` |
| (c) | The user's WHERE is ANDed with the defining WHERE | `WHERE s.staffNo = p.staffNo AND branchNo = 'B003'` |
| (d) | GROUP BY and HAVING are copied from the defining query | `GROUP BY s.branchNo, s.staffNo` |
| (e) | ORDER BY is copied, with view column names translated | `ORDER BY s.staffNo` |
| (f) | The merged query is executed | ↓ |

```sql
SELECT s.staffNo AS staffNo, COUNT(*) AS cnt
FROM Staff s, PropertyForRent p
WHERE s.staffNo = p.staffNo
  AND branchNo = 'B003'
GROUP BY s.branchNo, s.staffNo
ORDER BY s.staffNo;
```

> [!note] The cost
> This merge-and-run happens on every access, which is the performance disadvantage of views. [[View Materialization]] avoids it.
