**Set operations** combine the results of two or more queries into a single result table:
- **UNION** of A and B: every row in A, in B, or in both
- **INTERSECT**: rows common to both A and B
- **EXCEPT** (difference): rows in A but not in B

The two tables must be **union compatible**: the same structure, with the same number of columns and matching domains.

*Slide 29 shows these as stacked bars: R ∪ S shades all of R and S, R ∩ S shades only the overlap, and R − S shades only the part of R outside S.*

```sql
op [ALL] [CORRESPONDING [BY {column1 [,...]}]]
```
- `CORRESPONDING BY (cols)`: the operation uses only the named columns.
- `CORRESPONDING` without `BY`: uses the columns the two tables have in common.
- `ALL`: keeps duplicate rows (by default they're removed).

**UNION:** cities with a branch office *or* a property.
```sql
(SELECT city FROM Branch WHERE city IS NOT NULL)
UNION
(SELECT city FROM PropertyForRent WHERE city IS NOT NULL);

-- or
(SELECT * FROM Branch WHERE city IS NOT NULL)
UNION CORRESPONDING BY city
(SELECT * FROM PropertyForRent WHERE city IS NOT NULL);
```
This builds both result tables and merges them, with duplicates removed.

**INTERSECT:** cities with *both* a branch and a property.
```sql
(SELECT city FROM Branch)
INTERSECT
(SELECT city FROM PropertyForRent);

-- without INTERSECT
SELECT DISTINCT b.city
FROM Branch b, PropertyForRent p
WHERE b.city = p.city;

SELECT DISTINCT city FROM Branch b
WHERE EXISTS (SELECT * FROM PropertyForRent p WHERE p.city = b.city);
```

**EXCEPT:** cities with a branch but *no* properties.
```sql
(SELECT city FROM Branch)
EXCEPT
(SELECT city FROM PropertyForRent);

-- without EXCEPT
SELECT DISTINCT city FROM Branch
WHERE city NOT IN (SELECT city FROM PropertyForRent);

SELECT DISTINCT city FROM Branch b
WHERE NOT EXISTS (SELECT * FROM PropertyForRent p WHERE p.city = b.city);
```
The rewrites use [[Join]], `IN` and [[EXISTS and NOT EXISTS]].
