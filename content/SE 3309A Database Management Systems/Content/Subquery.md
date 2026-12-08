A **subquery** (or **nested query**) is a SELECT embedded inside another statement. A subselect can appear in the **SELECT, FROM, WHERE and HAVING** clauses of an outer SELECT, and also in INSERT, UPDATE and DELETE statements.

**Subquery with equality.** Staff who work in the branch at '163 Main St':
```sql
SELECT staffNo, fName, lName, position
FROM Staff
WHERE branchNo = (SELECT branchNo
                  FROM Branch
                  WHERE street = '163 Main St');
```
The inner SELECT finds the branch number (`'B003'`). The outer SELECT then runs as `… WHERE branchNo = 'B003'`.

**Subquery with an aggregate.** Staff earning more than the average, and by how much. You can't write `WHERE salary > AVG(salary)` (see [[Aggregate Functions]]), so a subquery works out the average (17000):
```sql
SELECT staffNo, fName, lName, position,
       salary - (SELECT AVG(salary) FROM Staff) AS salDiff
FROM Staff
WHERE salary > (SELECT AVG(salary) FROM Staff);
-- → SL21 (13000), SG14 (1000), SG5 (7000)
```

**Nested subqueries with IN.** Properties handled by staff at '163 Main St':
```sql
SELECT propertyNo, street, city, postcode, type, rooms, rent
FROM PropertyForRent
WHERE staffNo IN (SELECT staffNo
                  FROM Staff
                  WHERE branchNo = (SELECT branchNo
                                    FROM Branch
                                    WHERE street = '163 Main St'));
```
Use `IN` rather than `=` when the subquery can return more than one value.

**Rules**
- **ORDER BY can't be used in a subquery**, only in the outermost SELECT.
- By default, column names refer to the table in the subquery's own FROM. To refer to a table in an *outer* query's FROM, qualify the column name (e.g. `s.branchNo`). This is what makes correlated subqueries like [[EXISTS and NOT EXISTS]] work.

See also [[ANY and ALL]].

> [!warning] Check against the slides
> Slides 3, 7 and 10 leave the subquery blank. The queries above are the standard answers. The salDiff results are worked out from the Staff table.
