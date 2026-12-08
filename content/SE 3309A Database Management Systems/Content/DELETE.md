**DELETE** removes rows from a table.

```sql
DELETE FROM TableName
[WHERE searchCondition]
```
- `TableName` can be a base table or an **updatable view** (see [[View Updatability]]).
- **No WHERE means every row is deleted.** The table itself stays (unlike [[DROP TABLE]]).
- With WHERE, only rows that satisfy the condition are deleted.

```sql
-- viewings of property PG4
DELETE FROM Viewing
WHERE propertyNo = 'PG4';

-- every row in Viewing
DELETE FROM Viewing;
```

> [!warning] Check against the slides
> Slide 53 leaves the WHERE blank. `propertyNo = 'PG4'` is the standard answer.
