If A, B and C are attributes of a relation with A → B and B → C, then C is **transitively dependent** on A via B, provided A is not functionally dependent on B or C.

Example in StaffBranch: `staffNo → branchNo` and `branchNo → bAddress`, so `bAddress` is transitively dependent on `staffNo` via `branchNo`.

Removing transitive dependencies on the primary key is what gets a relation into [[Third Normal Form]].

> [!warning] Check against the slide
> The example on slide 18 was left blank to fill in during lecture; this is the standard StaffBranch one.
