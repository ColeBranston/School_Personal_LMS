**INSERT** adds rows to a table. It has two forms.

**1. INSERT … VALUES** adds a single row:
```sql
INSERT INTO TableName [(columnList)]
VALUES (dataValueList)
```
- If `columnList` is left out, SQL assumes all columns, in their original `CREATE TABLE` order.
- Any column you leave out must allow NULL, unless it has a `DEFAULT`.
- `dataValueList` must match `columnList`: the **same number** of items, in **corresponding positions**, with **compatible data types**.

```sql
-- all columns
INSERT INTO Staff
VALUES ('SG16', 'Alan', 'Brown', 'Assistant', 'M', DATE '1957-05-25', 8300, 'B003');

-- mandatory columns only (sex and DOB become NULL)
INSERT INTO Staff (staffNo, fName, lName, position, salary, branchNo)
VALUES ('SG44', 'Anne', 'Jones', 'Assistant', 8100, 'B003');
-- or, listing every column
INSERT INTO Staff
VALUES ('SG44', 'Anne', 'Jones', 'Assistant', NULL, NULL, 8100, 'B003');
```

**2. INSERT … SELECT** copies multiple rows from one or more tables:
```sql
INSERT INTO TableName [(columnList)]
    SELECT ...
```
Populate `StaffPropCount(staffNo, fName, lName, propCnt)` from Staff and PropertyForRent:
```sql
INSERT INTO StaffPropCount
  (SELECT s.staffNo, fName, lName, COUNT(*)
   FROM Staff s, PropertyForRent p
   WHERE s.staffNo = p.staffNo
   GROUP BY s.staffNo, fName, lName)
  UNION
  (SELECT staffNo, fName, lName, 0
   FROM Staff s
   WHERE NOT EXISTS (SELECT *
                     FROM PropertyForRent p
                     WHERE p.staffNo = s.staffNo));
```
Result: SG14 1 · SL21 0 · SG37 2 · SA9 1 · SG5 0 · SL41 1.

> [!warning] Why the UNION?
> Without the second part of the UNION, staff who don't currently manage any property (SL21, SG5) are left out, because the join has no row for them.

> [!warning] Check against the slides
> Slide 45 shows only the first half of the query. The `UNION … NOT EXISTS` part is the standard answer and matches the result table on slide 46.
