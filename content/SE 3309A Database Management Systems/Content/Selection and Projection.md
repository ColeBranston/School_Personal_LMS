**Selection** and **projection** are the two unary [[Relational Algebra]] operations. Selection cuts a relation **horizontally** (rows); projection cuts it **vertically** (columns).

**Selection: σ<sub>predicate</sub>(R)** returns the tuples of R that **satisfy the predicate**.
- σ<sub>salary > 10000</sub>(Staff): staff earning more than 10,000.
- Build complex predicates with **¬ (NOT), ∧ (AND), ∨ (OR)**.
- Like `WHERE` in SQL.

**Projection: Π<sub>a1,…,an</sub>(R)** returns the values of the listed attributes and **eliminates duplicates**.
- Π<sub>staffNo, fName, lName, salary</sub>(Staff).
- Like the `SELECT` column list in SQL, but with `DISTINCT` built in.

> [!warning] Name clash
> Relational algebra **selection (σ)** picks *rows*. SQL's `SELECT` keyword picks *columns*, which is **projection (Π)**.
