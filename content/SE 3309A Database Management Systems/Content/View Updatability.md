**View updatability** is whether INSERT, UPDATE and DELETE can be applied through a [[Views|view]]. Updates to a base table show up immediately in every view over it. In the other direction, an update to a view changes its base table(s), but only when the DBMS can **trace every row and column of the view back to a row and column in the source table**.

**Why some views can't be updated**
- `StaffPropCnt` holds a `COUNT(*)`. `INSERT INTO StaffPropCnt VALUES ('B003', 'SG5', 2)` would mean adding 2 PropertyForRent rows, but we don't know which properties, so we have no primary keys.
- Replace the count with property numbers:
  ```sql
  CREATE VIEW StaffPropList (branchNo, staffNo, propertyNo)
  AS SELECT s.branchNo, s.staffNo, p.propertyNo
     FROM Staff s, PropertyForRent p
     WHERE s.staffNo = p.staffNo;
  ```
  `INSERT INTO StaffPropList VALUES ('B003', 'SG5', 'PG19')` still fails. PropertyForRent has other NOT NULL columns with no defaults, and we can't give them values.

**A view is updatable if and only if:**
- `DISTINCT` is **not** used (duplicate rows aren't removed)
- every SELECT item is a **plain column name**, not a constant, expression or aggregate, and no column appears more than once
- FROM names **only one table**, so no views based on a join, union, intersection or difference
- there's **no nested SELECT** referencing the outer table
- there's **no GROUP BY or HAVING**
- and every row added through the view must not break the base table's integrity constraints

**Restrictions on using views (ISO)**
1. A view column based on an **aggregate** may appear only in the **SELECT and ORDER BY** clauses of queries on the view. It can't be used in WHERE or as an argument to an aggregate. Both of these fail:
   ```sql
   SELECT COUNT(cnt) FROM StaffPropCnt;
   SELECT * FROM StaffPropCnt WHERE cnt > 2;
   ```
2. A **grouped view can never be joined** with a base table or another view. StaffPropCnt is grouped, so joining it fails.
