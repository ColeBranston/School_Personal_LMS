The **Integrity Enhancement Feature (IEF)** is the part of [[SQL]] that lets integrity constraints be declared in the database, so checking is **centralized and standardized** and the database can't become inconsistent. It puts the rules from [[Relational Integrity]] into SQL. There are five types of constraint, all usable in `CREATE TABLE` and `ALTER TABLE`.

**1. Required data.** `NOT NULL` makes the system reject any attempt to put a null in the column.
```sql
position VARCHAR(10) NOT NULL
```

**2. Domain constraints.** Every column has a domain, the set of values it may hold.
- A column `CHECK (searchCondition)` can reference only the column being defined:
  ```sql
  sex CHAR NOT NULL CHECK (sex IN ('M', 'F'))
  ```
- `CREATE DOMAIN` defines a reusable named domain:
  ```sql
  CREATE DOMAIN DomainName [AS] dataType
      [DEFAULT defaultOption]
      [CHECK (searchCondition)]

  CREATE DOMAIN GenderType AS CHAR
      DEFAULT 'F'
      CHECK (VALUE IN ('M', 'F', 'O'));

  gender GenderType NOT NULL     -- using it on a column
  ```
- The search condition can look up another table:
  ```sql
  CREATE DOMAIN BranchNumber AS CHAR(4)
      CHECK (VALUE IN (SELECT branchNo FROM Branch));
  ```
- `DROP DOMAIN DomainName [RESTRICT | CASCADE]`. With **RESTRICT**, the drop fails if any table, view or assertion still uses the domain. With **CASCADE**, those columns fall back to the underlying data type, and the domain's default/constraint become column defaults/constraints. E.g. `DROP DOMAIN BranchNumber CASCADE;`

**3. Entity integrity.** A primary key must be unique and non-null in every row.
```sql
PRIMARY KEY (staffNo)
PRIMARY KEY (clientNo, propertyNo)
```
A table has only **one** `PRIMARY KEY` clause. Alternate keys get `UNIQUE` (and should also be `NOT NULL`):
```sql
clientNo   VARCHAR(5) NOT NULL,
propertyNo VARCHAR(5) NOT NULL,
UNIQUE (clientNo, propertyNo)
```

**4. Referential integrity.** A **foreign key** is a column (or set of columns) linking each row of the *child* table to the row of the *parent* table that holds the matching **candidate key**. If an FK holds a value, that value must refer to an existing parent row.
```sql
FOREIGN KEY (branchNo) REFERENCES Branch
FOREIGN KEY (staffNo) REFERENCES Staff(staffNo)   -- staffNo in PropertyForRent
```
An INSERT/UPDATE that creates a child FK value with no matching parent key is rejected. What happens when a *parent* key is updated or deleted is set by the [[Referential Actions]].

**5. General constraints.** Use `CHECK`/`UNIQUE` inside a table. When a rule spans **more than one table**, use an **assertion** instead:
```sql
CREATE ASSERTION AssertionName
CHECK (searchCondition)

-- no member of staff may manage more than 100 properties at once
CREATE ASSERTION StaffNotHandlingTooMuch
CHECK (NOT EXISTS (SELECT staffNo
                   FROM PropertyForRent
                   GROUP BY staffNo
                   HAVING COUNT(*) > 100))
```

> [!warning] Check against the slides
> Slides 15, 17, 19 and 20 were blank to fill in. The `CHECK`, `BranchNumber`, `PRIMARY KEY` and first `FOREIGN KEY` examples above are the standard DreamHome answers.
