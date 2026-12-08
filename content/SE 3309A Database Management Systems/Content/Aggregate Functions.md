**Aggregate functions** each operate on a single column and return a **single value**. ISO defines five:

| Function | Returns | Works on |
|---|---|---|
| COUNT | number of values | any type |
| SUM | sum of values | numeric only |
| AVG | average of values | numeric only |
| MIN | smallest value | any type |
| MAX | largest value | any type |

**Rules**
- **Apart from `COUNT(*)`, each function drops nulls first** and works only on the remaining non-null values.
- `COUNT(*)` counts **all rows**, nulls and duplicates included.
- `DISTINCT` before the column name removes duplicates first. It has no effect on MIN/MAX, but can change SUM/AVG.
- Aggregates can only be used in the **SELECT list** and in **HAVING**, never in WHERE.
- Without a [[GROUP BY]], a SELECT list that has an aggregate can't also have a plain column. This is illegal:
  ```sql
  SELECT staffNo, COUNT(salary) FROM Staff;
  ```

**Examples**
```sql
-- properties renting for more than 350/month → 5
SELECT COUNT(*) AS myCount
FROM PropertyForRent
WHERE rent > 350;

-- different properties viewed in May '04
SELECT COUNT(DISTINCT propertyNo) AS myCount
FROM Viewing
WHERE viewDate BETWEEN '1-May-04' AND '31-May-04';

-- number of Managers and their total salary → 2, 54000
SELECT COUNT(staffNo) AS myCount, SUM(salary) AS mySum
FROM Staff
WHERE position = 'Manager';

-- → 9000, 30000, 17000
SELECT MIN(salary) AS min, MAX(salary) AS max, AVG(salary) AS avg
FROM Staff;
```

> [!warning] Check against the slides
> Slides 35–37 leave the SELECT list (and slide 36 the WHERE) blank. The queries above are the standard answers.
