**UPDATE** changes the values of existing rows.

```sql
UPDATE TableName
SET columnName1 = dataValue1 [, columnName2 = dataValue2 ...]
[WHERE searchCondition]
```
- `TableName` can be a base table or an **updatable view** (see [[View Updatability]]).
- `SET` names the column(s) to change. New values must be compatible with each column's data type.
- **No WHERE means every row is updated.** With WHERE, only rows that satisfy the condition are updated.

```sql
-- all rows: everyone gets a 3% raise
UPDATE Staff SET salary = salary * 1.03;

-- specific rows: Managers get 5%
UPDATE Staff
SET salary = salary * 1.05
WHERE position = 'Manager';

-- multiple columns: promote David Ford
UPDATE Staff
SET position = 'Manager', salary = 18000
WHERE staffNo = 'SG14';
```

> [!warning] Check against the slides
> Slide 50 leaves the WHERE blank. `position = 'Manager'` is the standard answer.
