The **set operations** of [[Relational Algebra]] combine two relations that must be **union-compatible**: the same number of attributes, with matching domains. **Projection can make two relations union-compatible** ([[Selection and Projection]]). The SQL versions are in [[Set Operations]].

| Operation | Result | Example (both sides projected over `city`) | Result on the slides |
|---|---|---|---|
| **Union** R ∪ S | tuples in R, in S, or in both; **duplicates eliminated** | Π<sub>city</sub>(Branch) ∪ Π<sub>city</sub>(PropertyForRent): cities with a branch **or** a property | London, Aberdeen, Glasgow, Bristol |
| **Set difference** R − S | tuples in R but **not** in S | Π<sub>city</sub>(Branch) − Π<sub>city</sub>(PropertyForRent): cities with a branch but no property | Bristol |
| **Intersection** R ∩ S | tuples in **both** R and S | Π<sub>city</sub>(Branch) ∩ Π<sub>city</sub>(PropertyForRent): cities with both | Aberdeen, London, Glasgow |

Union and set difference are **fundamental**. Intersection isn't, because R ∩ S = R − (R − S).
