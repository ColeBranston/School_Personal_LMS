**Data redundancy** is the same fact being stored more than once. A major aim of relational design is to group attributes into relations so redundancy is minimized, which gives:
- less file storage space
- updates done in a minimal number of operations, so fewer chances for inconsistencies

*StaffBranch, with branch details repeated per staff member (slide 8)*

| staffNo | sName | position | salary | branchNo | bAddress |
|---|---|---|---|---|---|
| SL21 | John White | Manager | 30000 | B005 | 22 Deer Rd, London |
| SG37 | Ann Beech | Assistant | 12000 | B003 | 163 Main St, Glasgow |
| SG14 | David Ford | Supervisor | 18000 | B003 | 163 Main St, Glasgow |
| SA9 | Mary Howe | Assistant | 9000 | B007 | 16 Argyll St, Aberdeen |
| SG5 | Susan Brand | Manager | 24000 | B003 | 163 Main St, Glasgow |
| SL41 | Julie Lee | Assistant | 9000 | B005 | 22 Deer Rd, London |

The same data split into two relations: **Staff** (staffNo, sName, position, salary, branchNo) keeps the same six rows minus `bAddress`, and **Branch** holds each address once:

| branchNo | bAddress |
|---|---|
| B005 | 22 Deer Rd, London |
| B007 | 16 Argyll St, Aberdeen |
| B003 | 163 Main St, Glasgow |

In StaffBranch the branch details repeat for every staff member. In Staff + Branch only `branchNo` repeats (as a foreign key) to record where each person works. That repetition is what causes [[Update Anomalies]].
