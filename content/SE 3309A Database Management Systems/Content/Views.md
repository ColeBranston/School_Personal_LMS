A **view** is the *dynamic result* of one or more relational operations on the base relations, producing another relation. It's a **virtual relation**: it doesn't necessarily exist in the database, but is produced on request, at the time of the request. Views let each user have their own perspective of a [[Database]], a subset built by a query over one or more tables.

Its contents are defined as a query (the **defining query**) on one or more base relations. The DBMS uses one of two strategies:
- **[[View Resolution]]**: operations on the view are translated automatically into operations on the base relations it comes from.
- **[[View Materialization]]**: the view is stored as a temporary table and maintained as the base tables change.

**Why use views:** to hide some data from users · to make some queries easier or more natural to write · for modularity · for a degree of security. Real databases often use lots of them.

```sql
CREATE VIEW ViewName [(newColumnName [,...])]
    AS subselect
    [WITH [CASCADED | LOCAL] CHECK OPTION]
```
- Each view column can be given a name. A column list must have the **same number of items** as the columns the subselect produces.
- Without a list, each column takes its name from the subselect. **A list is required if any column name is ambiguous.**
- The subselect is the **defining query**. For `WITH CHECK OPTION`, see [[WITH CHECK OPTION]].

**Horizontal view:** restricts *rows*. The B003 manager sees only their own branch's staff.
```sql
CREATE VIEW Manager3Staff
AS SELECT *
   FROM Staff
   WHERE branchNo = 'B003';
```

**Vertical view:** restricts *columns*. Used when different users or groups use the same table's data. B003 staff details without salaries:
```sql
CREATE VIEW Staff3
AS SELECT staffNo, fName, lName, position, sex
   FROM Staff
   WHERE branchNo = 'B003';
```

**Grouped and joined view:** staff who manage properties, with their branch and property count.
```sql
CREATE VIEW StaffPropCnt (branchNo, staffNo, cnt)
AS SELECT s.branchNo, s.staffNo, COUNT(*)
   FROM Staff s, PropertyForRent p
   WHERE s.staffNo = p.staffNo
   GROUP BY s.branchNo, s.staffNo;
```

**Dropping a view**
```sql
DROP VIEW ViewName [RESTRICT | CASCADE]
DROP VIEW Manager3Staff;
```
- **RESTRICT** (default): rejected if any other object depends on the view.
- **CASCADE**: also deletes the dependent objects, e.g. views defined on this view.

**How views work:** the RDBMS stores only the view **definition**, not its data. Querying a view instead of the base tables doesn't change how data is retrieved or cached. Standard views exist for **programming convenience and security, not efficiency**.

**Advantages**
- **Data independence:** a consistent, unchanging picture of the database structure, even if the base tables change. E.g. split `Client(clientNo, fName, lName, telNo, prefType, maxRent)` into `ClientDetails` and `ClientReqts`, then recreate the old shape as a view:
  ```sql
  CREATE VIEW Client
  AS SELECT cd.clientNo, fName, lName, telNo, prefType, maxRent
     FROM ClientDetails cd, ClientReqts cr
     WHERE cd.clientNo = cr.clientNo;
  ```
- **Currency:** changes to the base tables show up in the view immediately.
- **Improved security:** users can be limited to a small set of views holding only the data they need.
- **Reduced complexity:** a view can pull several tables into one, turning multi-table queries into single-table ones.
- **Convenience:** users see only the part of the database they need.
- **Customization:** different users see the same base tables in different ways.
- **Data integrity:** [[WITH CHECK OPTION]] stops rows that fail the defining query's WHERE from being added through the view.

**Disadvantages**
- **Update restriction:** a view is only updatable if every row and column traces back to the source table (see [[View Updatability]]).
- **Structure restriction:** the view's structure is fixed when it's created. Columns later added to a base table won't appear (even with `SELECT *`) unless the view is dropped and recreated.
- **Performance:** a complex multi-table view is re-joined *every* time it's accessed, which takes extra resources.

> [!warning] Check against the slides
> Slides 8, 9 and 30 leave the CREATE VIEW blank. The `Manager3Staff`, `Staff3` and `Client` definitions above are the standard answers. Slide 30's partial SELECT list also includes an `eMail` column that neither split table has; it's left out here.
