**GROUP BY** splits the rows into groups that share the same value(s) in the listed columns, so [[Aggregate Functions]] give **sub-totals per group** instead of one value for the whole table.

**Rules**
- Each item in the SELECT list must be **single-valued per group**, so it can only be: column names · aggregate functions · constants · expressions combining these.
- **Every column name in the SELECT list must appear in GROUP BY**, unless it's only used inside an aggregate.
- With both WHERE and GROUP BY, **WHERE is applied first**. Groups are formed from the rows that remain.
- ISO treats two nulls as **equal** for grouping, so all nulls form one group.

```sql
-- number of staff in each branch and their total salary
SELECT branchNo, COUNT(staffNo) AS myCount, SUM(salary) AS mySum
FROM Staff
GROUP BY branchNo
ORDER BY branchNo;
```

| branchNo | myCount | mySum |
|---|---|---|
| B003 | 3 | 54000 |
| B005 | 2 | 39000 |
| B007 | 1 | 9000 |

To filter the groups themselves, add [[HAVING]].

> [!warning] Check against the slides
> Slide 42 is blank below `SELECT`. The query and result above are the standard answer, worked out from the Staff table.
