A **join** combines rows from two or more tables on matching column values. You need one whenever the **result columns come from more than one table**. A [[Subquery]] is only enough when all result columns come from the same table.

**Comma form:** list the tables in FROM, and put the join condition in WHERE. A table **alias** (separated from the table name by a space) qualifies column names when they're ambiguous.
```sql
-- clients who have viewed a property, with any comment
SELECT c.clientNo, fName, lName, propertyNo, comment
FROM Client c, Viewing v
WHERE c.clientNo = v.clientNo;
```
Only rows with identical values in both `clientNo` columns appear in the result.

**Alternative join constructs.** Each one replaces both the FROM and the WHERE:
```sql
FROM Client c JOIN Viewing v ON c.clientNo = v.clientNo   -- two clientNo columns
FROM Client JOIN Viewing USING (clientNo)                 -- one clientNo column
FROM Client NATURAL JOIN Viewing                          -- one clientNo column
```

**Sorting a join.**
```sql
SELECT s.branchNo, s.staffNo, fName, lName, propertyNo
FROM Staff s, PropertyForRent p
WHERE s.staffNo = p.staffNo
ORDER BY s.branchNo, s.staffNo, propertyNo;
```

**Three-table join.**
```sql
SELECT b.branchNo, b.city, s.staffNo, fName, lName, propertyNo
FROM Branch b, Staff s, PropertyForRent p
WHERE b.branchNo = s.branchNo
  AND s.staffNo = p.staffNo
ORDER BY b.branchNo, s.staffNo, propertyNo;

-- same FROM/WHERE with JOIN … ON
FROM Branch b
  JOIN Staff s ON b.branchNo = s.branchNo
  JOIN PropertyForRent p ON p.staffNo = s.staffNo
```

**Multiple grouping columns.** The number of properties each staff member handles, with their branch:
```sql
SELECT s.branchNo, s.staffNo, COUNT(*) AS myCount
FROM Staff s, PropertyForRent p
WHERE s.staffNo = p.staffNo
GROUP BY s.branchNo, s.staffNo
ORDER BY s.branchNo, s.staffNo;
```

A plain (**inner**) join drops unmatched rows. To keep them, use an [[Outer Join]].

> [!note] USING syntax
> The slide writes `USING clientNo`, but standard SQL needs brackets: `USING (clientNo)`.

> [!warning] Check against the slides
> Slides 5, 8 and 12 leave the WHERE / ORDER BY / GROUP BY blank. The clauses above are the standard answers.
