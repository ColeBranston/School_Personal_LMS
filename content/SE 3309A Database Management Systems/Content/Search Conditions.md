**Search conditions** are the predicates in a `WHERE` clause that decide which rows a query keeps. There are five basic kinds.

**Comparison:** `=`, `<>`, `<`, `<=`, `>`, `>=`, combined with `AND`, `OR`, `NOT` (and brackets) for a *compound* condition.
```sql
SELECT staffNo, fName, position, salary
FROM Staff
WHERE salary > 10000;

SELECT * FROM Branch
WHERE city = 'London' OR city = 'Glasgow';
```

**Range: `BETWEEN` / `NOT BETWEEN`.** **Includes both endpoints.**
```sql
SELECT staffNo, fName, lName, position, salary
FROM Staff
WHERE salary BETWEEN 20000 AND 30000;
-- same as: WHERE salary >= 20000 AND salary <= 30000
```

**Set membership: `IN` / `NOT IN`.**
```sql
SELECT staffNo, fName, lName, position
FROM Staff
WHERE position IN ('Manager', 'Supervisor');
-- same as: WHERE position = 'Manager' OR position = 'Supervisor'
```
Neither BETWEEN nor IN adds expressive power, but IN is much shorter when the set has many values.

**Pattern matching: `LIKE` / `NOT LIKE`.**
- `%` matches any sequence of zero or more characters
- `_` (underscore) matches exactly one character
```sql
SELECT ownerNo, fName, lName, address, telNo
FROM PrivateOwner
WHERE address LIKE '%Glasgow%';
```

**Null: `IS NULL` / `IS NOT NULL`.** You must test for null explicitly. `comment = NULL` doesn't work.
```sql
-- PG4 viewings with no comment → CR56 only
SELECT clientNo, viewDate
FROM Viewing
WHERE propertyNo = 'PG4' AND comment IS NULL;
```

> [!warning] Check against the slides
> Slides 16, 17, 18, 20, 22 and 24 leave the `WHERE` clause blank. The conditions above are the standard answers.
