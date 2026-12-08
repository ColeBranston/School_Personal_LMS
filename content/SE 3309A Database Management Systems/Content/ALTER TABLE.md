**ALTER TABLE** changes the structure of an existing table. It can add or drop a column, add or drop a table constraint, and set or drop a column default.

```sql
ALTER TABLE TableName
[ADD [COLUMN] columnName dataType [NOT NULL | UNIQUE]
     [DEFAULT defaultOption] [CHECK (searchCondition)]]
[DROP [COLUMN] columnName [RESTRICT | CASCADE]]
[ADD [CONSTRAINT [constraintName]] tableConstraintDefinition]
[DROP CONSTRAINT constraintName [RESTRICT | CASCADE]]
[ALTER [COLUMN] columnName SET DEFAULT defaultOption]
[ALTER [COLUMN] columnName DROP DEFAULT]
```

Remove Staff's `'Assistant'` default for position, and default gender to `'M'`:
```sql
ALTER TABLE Staff ALTER position DROP DEFAULT;
ALTER TABLE Staff ALTER gender SET DEFAULT 'M';
```

Drop the 100-property rule from PropertyForRent, and give Client a preferred number of rooms:
```sql
ALTER TABLE PropertyForRent DROP CONSTRAINT StaffNotHandlingTooMuch;
ALTER TABLE Client ADD prefNoRooms PropertyRooms;
```
