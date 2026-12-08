**ANY** and **ALL** compare a value with every value in a [[Subquery]] that returns a **single column of numbers**.
- **ALL**: true only if the condition holds for **every** value the subquery returns.
- **ANY**: true if the condition holds for **at least one** value. **SOME** is a synonym.
- If the subquery is **empty**, ALL returns **true** and ANY returns **false**.

Branch B003 salaries are {12000, 18000, 24000}.

```sql
-- larger than at least one B003 salary (i.e. > 12000)
SELECT staffNo, fName, lName, position, salary
FROM Staff
WHERE salary > SOME (SELECT salary
                     FROM Staff
                     WHERE branchNo = 'B003');
-- → SL21 30000, SG14 18000, SG5 24000

-- larger than every B003 salary (i.e. > 24000)
SELECT staffNo, fName, lName, position, salary
FROM Staff
WHERE salary > ALL (SELECT salary
                    FROM Staff
                    WHERE branchNo = 'B003');
-- → SL21 30000
```

> [!tip] Quick translation
> `> ANY` means "greater than the minimum", and `> ALL` means "greater than the maximum".

> [!warning] Check against the slides
> Slide 13 leaves the ANY/SOME condition blank. The query is the standard answer, and both results are worked out from the Staff table.
