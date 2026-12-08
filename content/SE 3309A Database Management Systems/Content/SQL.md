**SQL** is the formal and de facto ISO standard language for relational databases. It is *transform-oriented* and has two main parts:
- a **DDL** (data definition language) for defining the database structure and controlling access to the data
- a **DML** (data manipulation language) for retrieving and updating data

SQL is **non-procedural**: you say *what* data you want, not *how* to get it. An ideal database language lets users create the database and its relation structures, insert/modify/delete data, and run simple and complex queries. It should do this with little effort, be easy to learn, and be portable.

```sql
CREATE TABLE Staff(staffNo VARCHAR(5), lName VARCHAR(15), salary DECIMAL(7,2));
INSERT INTO Staff VALUES ('SG16', 'Brown', 8300);
SELECT staffNo, lName, salary FROM Staff WHERE salary > 10000;
```

**Writing statements**
- **Reserved words** are a fixed part of SQL. They must be spelled exactly and can't be split across lines.
- **User-defined words** name database objects: relations, columns, views.
- Most of a statement is case-insensitive. **Literal character data is not**: in `fName = 'Ana'`, `'Ana'` is case-sensitive.
- **Literals** are constants. Non-numeric literals go in single quotes (`'London'`). Numeric literals don't (`650.00`).
- For readability, start each clause on a new line, line clauses up with each other, and indent multi-part clauses.

**History:** Oracle (late 70s) was probably the first commercial SQL RDBMS · 1987 first ANSI/ISO standard · 1989 Integrity Enhancement Feature addendum · 1992 SQL2 / SQL-92 · 1999 SQL3 (object-oriented support) · SQL:2003 defines *Core SQL*, which a vendor must implement to claim conformance · June 2023, ninth edition, adds a JSON type.

> [!note] Syntax notation used in this course (extended BNF)
> UPPER CASE = reserved word · lower case = user-defined word · `|` = choice · `{ }` = required element · `[ ]` = optional element · `(…)` = optional repetition (0 or more)
