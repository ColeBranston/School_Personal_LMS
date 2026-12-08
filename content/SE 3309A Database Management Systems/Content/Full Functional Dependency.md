B is **fully functionally dependent** on A if B is [[Functional Dependency|functionally dependent]] on A but not on any proper subset of A.

A → B is a **partial dependency** if some attribute can be removed from A and the dependency still holds.

Using StaffBranch:
- Partial: `staffNo, sName → branchNo` (drop `sName` and it still holds)
- Full: `staffNo → branchNo`

Removing partial dependencies is what gets a relation into [[Second Normal Form]].

> [!warning] Check against the slide
> The examples on slide 16 were left blank to fill in during lecture; these are the standard StaffBranch ones.
