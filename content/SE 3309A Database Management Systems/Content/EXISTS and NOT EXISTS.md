**EXISTS** and **NOT EXISTS** are used only with a [[Subquery]], and give a simple true/false result.
- **EXISTS** is true if and only if the subquery returns **at least one row**, and false if its result is empty.
- **NOT EXISTS** is the opposite.

They only check whether rows exist, so the subquery can have any number of columns. It's usually written `(SELECT * FROM …)`.

```sql
-- all staff who work in a London branch → SL21 John White, SL41 Julie Lee
SELECT staffNo, fName, lName, position
FROM Staff s
WHERE EXISTS (SELECT *
              FROM Branch b
              WHERE s.branchNo = b.branchNo
                AND city = 'London');
```

> [!warning] Don't drop the correlation
> The condition `s.branchNo = b.branchNo` links the subquery to the *current* staff row. Without it, `SELECT * FROM Branch WHERE city = 'London'` is always non-empty, so EXISTS is always true and **every** staff member is listed (`WHERE true`).

The same query as a [[Join]]:
```sql
SELECT staffNo, fName, lName, position
FROM Staff s, Branch b
WHERE s.branchNo = b.branchNo
  AND city = 'London';
```

> [!warning] Check against the slides
> Slide 24 leaves the WHERE clause blank. The EXISTS subquery above is the standard answer, and matches the result on slide 25.
