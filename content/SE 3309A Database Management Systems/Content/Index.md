An **index** is a structure that gives faster access to the rows of a table based on the values of one or more columns.
- It can significantly improve query performance.
- **The cost:** the system may have to update the index every time the table is updated, which adds overhead.
- Indexes are usually created for particular search criteria, once a table has been in use for a while and grown large.
- **INDEX is not in standard SQL**, but most DBMSs provide it.
- Indexes can be created **only on base tables, not on views**.

```sql
CREATE [UNIQUE] INDEX IndexName
ON TableName (columnName [ASC | DESC] [,...])

DROP INDEX IndexName
```

```sql
CREATE UNIQUE INDEX StaffNoInd    ON Staff (staffNo);
CREATE UNIQUE INDEX PropertyNoInd ON PropertyForRent (propertyNo);

-- entries ordered by city, then by rent within each city
CREATE INDEX RentInd ON PropertyForRent (city, rent);
DROP INDEX RentInd;
```
