The **SELECT statement** is the [[SQL]] DML statement that retrieves data from one or more tables and returns it as a result table.

```sql
SELECT [DISTINCT | ALL]
       {* | [columnExpression [AS newName]] [,...]}
FROM TableName [alias] [,...]
[WHERE    condition]
[GROUP BY columnList]
[HAVING   condition]
[ORDER BY columnList]
```

| Clause | What it does |
|---|---|
| SELECT | Which columns appear in the output |
| FROM | Which table(s) to use |
| WHERE | Filters **rows** (see [[Search Conditions]]) |
| GROUP BY | Forms groups of rows with the same column value (see [[GROUP BY]]) |
| HAVING | Filters **groups** (see [[HAVING]]) |
| ORDER BY | Sorts the output (see [[ORDER BY]]) |

- **The order of the clauses can't be changed.**
- **Only SELECT and FROM are mandatory.**

**Basic forms** (using the DreamHome Staff and Viewing tables):
```sql
-- all columns, all rows
SELECT * FROM Staff;

-- specific columns, all rows
SELECT staffNo, fName, lName, salary FROM Staff;

-- remove duplicates: Viewing lists PA14, PG4, PG4, PA14, PG36
SELECT DISTINCT propertyNo FROM Viewing;      -- PA14, PG4, PG36

-- calculated field, named with AS
SELECT staffNo, fName, lName, salary/12 AS monthlySalary
FROM Staff;
```

> [!tip] Name your calculated columns
> Without `AS`, a calculated column gets a system-generated name (the slide's result shows `col4`).

> [!warning] Check against the slides
> Slides 10–13 only show the result tables. The `SELECT *`, column list, `DISTINCT` and `salary/12` queries above are the standard answers.
