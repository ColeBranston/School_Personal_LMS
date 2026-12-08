A **schema** is a named collection of related database objects: tables, views, domains, assertions and so on. Objects live in an *environment*. Each environment contains one or more **catalogs** (see [[System Catalog]]), and each catalog is a set of schemas.

```sql
CREATE SCHEMA [Name | AUTHORIZATION CreatorId]
CREATE SCHEMA sqlTest AUTHORIZATION Smith;

DROP SCHEMA Name [RESTRICT | CASCADE]
```
- **RESTRICT** (default): the schema must be empty, or the drop fails.
- **CASCADE**: drops every object in the schema, in the order the DDL statements are listed. If any of those drops fails, the whole `DROP SCHEMA` fails.
