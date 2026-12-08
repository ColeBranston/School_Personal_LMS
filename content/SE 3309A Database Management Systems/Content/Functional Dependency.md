A **functional dependency** (FD) describes a relationship between attributes in a relation: if A and B are attributes of relation R, B is functionally dependent on A (written **A → B**) if each value of A in R is associated with exactly one value of B in R. It's the main concept behind [[Normalization]].

- An FD is a property of the **meaning (semantics)** of the attributes, not of whatever data happens to be in the table.
- The **determinant** is the attribute or group of attributes on the left-hand side of the arrow.

*Diagram notation (slide 14)*

```mermaid
flowchart LR
    A(["A"]) -- "B is functionally dependent on A" --> B(["B"])
```

*Example from StaffBranch (slide 15)*

```mermaid
flowchart LR
    subgraph a["(a)"]
        s1["Staff number SL21"] --> m1["Manager"]
    end
    subgraph b["(b)"]
        m2["Manager"] --> s2["Staff number SL21"]
        m2 --> s3["Staff number SG5"]
    end
```

- (a) Each staff number has exactly one position, so **staffNo → position** holds.
- (b) One position (Manager) maps to several staff numbers, so position → staffNo does **not** hold.

FDs used in normalization:
- have a **1:1 relationship** from the attribute(s) on the left to those on the right (each left value gives one right value; the reverse can be 1:\*)
- **hold for all time**, not just for the current rows
- are **full**: the determinant has the minimal number of attributes, see [[Full Functional Dependency]]
