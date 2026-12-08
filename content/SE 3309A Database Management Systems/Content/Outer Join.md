An **outer join** keeps rows that **don't satisfy the join condition**, which an inner [[Join]] would drop. The missing columns are filled with **NULLs**.

Example tables:

| Branch1: branchNo | bCity |
|---|---|
| B003 | Glasgow |
| B004 | Bristol |
| B002 | London |

| PropertyForRent1: propertyNo | pCity |
|---|---|
| PA14 | Aberdeen |
| PL94 | London |
| PG4 | Glasgow |

The inner join `WHERE b.bCity = p.pCity` returns only B003–PG4 and B002–PL94. Bristol (branch) and Aberdeen (property) are lost.

| Join | Keeps unmatched rows from | Query | Extra row |
|---|---|---|---|
| **LEFT** | the first (left) table | `FROM Branch1 b LEFT JOIN PropertyForRent1 p ON b.bCity = p.pCity` | B004 Bristol, NULL, NULL |
| **RIGHT** | the second (right) table | `FROM Branch1 b RIGHT JOIN PropertyForRent1 p ON b.bCity = p.pCity` | NULL, NULL, PA14 Aberdeen |
| **FULL** | both tables | `FROM Branch1 b FULL JOIN PropertyForRent1 p ON b.bCity = p.pCity` | both rows above |

Full outer join result (`SELECT b.*, p.*`):

| branchNo | bCity | propertyNo | pCity |
|---|---|---|---|
| NULL | NULL | PA14 | Aberdeen |
| B003 | Glasgow | PG4 | Glasgow |
| B004 | Bristol | NULL | NULL |
| B002 | London | PL94 | London |

> [!warning] Check against the slides
> Slide 16 leaves the LEFT JOIN query blank. It's written above to match the RIGHT and FULL versions.
