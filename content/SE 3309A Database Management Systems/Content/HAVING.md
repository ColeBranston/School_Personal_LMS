**HAVING** is used with [[GROUP BY]] to restrict which **groups** appear in the result. It's like WHERE, but **WHERE filters individual rows and HAVING filters groups**.

- Column names in HAVING must also be in the GROUP BY list, or be inside an aggregate.
- In practice, a HAVING condition always has **at least one aggregate**. Otherwise it could be moved to WHERE and applied to rows.
- Aggregates can't go in WHERE, which is why HAVING exists.

```sql
-- branches with more than one member of staff: count and total salary
SELECT branchNo, COUNT(staffNo) AS count, SUM(salary) AS sum
FROM Staff
GROUP BY branchNo
HAVING COUNT(staffNo) > 1
ORDER BY branchNo;
-- → B003 (3, 54000) and B005 (2, 39000); B007 drops out
```

> [!warning] Check against the slides
> Slide 46 leaves the HAVING condition blank. `COUNT(staffNo) > 1` is the standard answer.
