Two properties a good decomposition (splitting one relation into smaller ones) should have:

- **Lossless-join property**: any instance of the original relation can be recovered by joining the corresponding instances of the smaller relations. E.g. joining Staff and Branch on `branchNo` gives back StaffBranch exactly, with no lost or spurious rows.
- **Dependency preservation**: a constraint on the original relation can be enforced by enforcing some constraint on each of the smaller relations, without needing a join. E.g. `branchNo → bAddress` can be checked within Branch alone.

See [[Data Redundancy]] for the StaffBranch example, and [[Boyce-Codd Normal Form]] for a case where a decomposition loses a dependency.
