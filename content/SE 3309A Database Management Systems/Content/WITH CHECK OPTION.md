**WITH CHECK OPTION** is a `CREATE VIEW` clause that **rejects any INSERT or UPDATE through the view that would break the WHERE condition of its defining query**. It works only on [[View Updatability|updatable views]]. It enforces constraints and protects integrity, and it's useful enough to make working through views more attractive than working on base tables.

**Migrating rows.** Rows are in a view because they satisfy its WHERE condition. If a row changes so it no longer does, it disappears from the view. New rows appear when an insert or update makes them satisfy it. Rows that enter or leave a view this way are **migrating rows**. WITH CHECK OPTION **prohibits a row from migrating out of the view**.

**Scope in view hierarchies**
- **LOCAL**: checks only the view being defined.
- **CASCADED**: also checks the underlying views.

```sql
CREATE VIEW Manager3Staff
AS SELECT *
   FROM Staff
   WHERE branchNo = 'B003'
WITH CHECK OPTION;
```
- You can't update a row's branch from B003 to B002, because the row would migrate out of the view.
- You can't insert a row whose branch isn't B003.
