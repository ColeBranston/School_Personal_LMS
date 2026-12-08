**DROP TABLE** removes a table *and all the rows in it*.

```sql
DROP TABLE TableName [RESTRICT | CASCADE]
DROP TABLE PropertyForRent;
```
- **RESTRICT**: refused if any other object depends on this table continuing to exist.
- **CASCADE**: also drops every dependent object, and every object that depends on those.

> [!warning] DROP vs DELETE
> `DROP TABLE` removes the table itself. [[DELETE]] removes rows but **keeps the table structure**.
