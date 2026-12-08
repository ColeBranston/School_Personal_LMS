**CREATE TABLE** creates a table with one or more columns of the given [[ISO SQL Data Types|data types]], plus its constraints from the [[Integrity Enhancement Feature]].

```sql
CREATE TABLE TableName
  {(colName dataType [NOT NULL] [UNIQUE]
       [DEFAULT defaultOption] [CHECK (searchCondition)] [,...]}
  [PRIMARY KEY (listOfColumns),]
  {[UNIQUE (listOfColumns)] [,...]}
  {[FOREIGN KEY (listOfFKColumns)
       REFERENCES ParentTableName [(listOfCKColumns)]
       [ON UPDATE referentialAction]
       [ON DELETE referentialAction]] [,...]}
  {[CHECK (searchCondition)] [,...]})
```
- `NOT NULL` rejects any attempt to insert a null in the column.
- `DEFAULT` gives the column a default value.
- Primary key columns should **always** be declared `NOT NULL`.
- `FOREIGN KEY` names the FK and its [[Referential Actions|referential action]].

**Example: PropertyForRent.** First the domains:
```sql
CREATE DOMAIN OwnerNumber AS VARCHAR(5)
    CHECK (VALUE IN (SELECT ownerNo FROM PrivateOwner));
CREATE DOMAIN StaffNumber AS VARCHAR(5)
    CHECK (VALUE IN (SELECT staffNo FROM Staff));
CREATE DOMAIN PNumber AS VARCHAR(5);
CREATE DOMAIN PRooms AS SMALLINT
    CHECK (VALUE BETWEEN 1 AND 15);
CREATE DOMAIN PRent AS DECIMAL(6,2)
    CHECK (VALUE BETWEEN 0 AND 9999.99);
```
Then the table:
```sql
CREATE TABLE PropertyForRent (
  propertyNo PNumber      NOT NULL,
  street     Street       NOT NULL,
  city       VARCHAR(15)  NOT NULL,
  postcode   PostCode,
  type       CHAR(1)      NOT NULL DEFAULT 'F',
  rooms      PRooms       NOT NULL DEFAULT 4,
  rent       PRent        NOT NULL DEFAULT 600,
  ownerNo    OwnerNumber  NOT NULL,
  staffNo    StaffNumber
      CONSTRAINT StaffNotHandlingTooMuch
      CHECK (NOT EXISTS (SELECT staffNo
                         FROM PropertyForRent
                         GROUP BY staffNo
                         HAVING COUNT(*) > 100)),
  branchNo   CHAR(4)      NOT NULL,
  PRIMARY KEY (propertyNo),
  FOREIGN KEY (staffNo)  REFERENCES Staff(staffNo)
      ON DELETE SET NULL  ON UPDATE CASCADE,
  FOREIGN KEY (ownerNo)  REFERENCES PrivateOwner(ownerNo)
      ON DELETE NO ACTION ON UPDATE CASCADE,
  FOREIGN KEY (branchNo) REFERENCES Branch(branchNo)
      ON DELETE NO ACTION ON UPDATE CASCADE);
```

> [!tip] Named constraints
> Naming a constraint (`CONSTRAINT StaffNotHandlingTooMuch …`) is what lets you remove it later with [[ALTER TABLE]] `… DROP CONSTRAINT StaffNotHandlingTooMuch`.
