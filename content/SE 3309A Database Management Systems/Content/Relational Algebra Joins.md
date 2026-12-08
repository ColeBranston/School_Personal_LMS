A **join** in [[Relational Algebra]] is a [[Cartesian Product]] followed by a **selection** that uses the join predicate. It's one of the hardest operations to implement efficiently, and one reason RDBMSs have intrinsic performance problems. The SQL side is in [[Join]] and [[Outer Join]].

All examples use the clients-and-viewings query: Π<sub>clientNo,fName,lName</sub>(Client) and Π<sub>clientNo,propertyNo,comment</sub>(Viewing).

### Theta join: R ⋈<sub>F</sub> S
- Equivalent to **σ<sub>F</sub>(R × S)**.
- F has the form R.a<sub>i</sub> θ S.b<sub>i</sub>, where θ is one of <, ≤, >, ≥, =, ≠.
- **Degree** (number of attributes) = degree of R + degree of S.

### Equijoin
A theta join whose predicate uses **only equality**:
```
(Π clientNo,fName,lName (Client)) ⋈ Client.clientNo = Viewing.clientNo (Π clientNo,propertyNo,comment (Viewing))
```
The result keeps **both** `clientNo` columns.

### Natural join: R ⋈ S
An equijoin over **all common attributes**, with **one copy of each common attribute removed**. The same query with ⋈ and no predicate gives a single `clientNo` column.

### Left outer join: R ⟕ S
Also includes tuples of R that have **no match** in S, padded with **nulls**.
```
Π propertyNo,street,city (PropertyForRent) ⟕ Viewing
```
This is a status report on property viewings. Properties that were never viewed (PL94, PG21, PG16 on the slide) appear with null `clientNo`, `viewDate` and `comment`.

### Semijoin: R ⊳<sub>F</sub> S
Returns the **tuples of R that take part in the join** of R with S on F. Only R's attributes are kept, so it's a filter on R:
- R ⊳<sub>F</sub> S = Π<sub>A</sub>(R ⋈<sub>F</sub> S), where A is the set of R's attributes.
```
Staff ⊳ Staff.branchNo = Branch.branchNo (σ city = 'Glasgow' (Branch))
```
This gives full details of staff at the Glasgow branch: SG37, SG14 and SG5.

> [!tip] Equijoin vs natural join
> They are the same, except that a natural join **drops the duplicate common column** and an equijoin keeps it.
