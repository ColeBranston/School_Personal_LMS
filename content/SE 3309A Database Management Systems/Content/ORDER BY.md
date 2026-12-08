**ORDER BY** sorts the result table on one or more columns, `ASC` (the default) or `DESC`. It's always the last clause of a [[SELECT Statement]].

```sql
-- single column
SELECT staffNo, fName, lName, salary
FROM Staff
ORDER BY salary DESC;

-- multiple columns: major sort key first, then minor
SELECT propertyNo, type, rooms, rent
FROM PropertyForRent
ORDER BY type, rent DESC;
```

The first column listed is the **major** sort key. Later columns are **minor** keys that break ties.

> [!note] Why add a minor key
> With only `ORDER BY type`, the four flats come out in whatever order the system chooses. Adding `rent DESC` puts them in a defined order.

> [!warning] Check against the slides
> Slides 28 and 30 leave the `ORDER BY` blank. `type` and `type, rent DESC` are the standard answers.
