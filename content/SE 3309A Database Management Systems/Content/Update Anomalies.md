**Update anomalies** are problems that relations with [[Data Redundancy|redundant data]] can suffer when rows are inserted, deleted or modified.

Using the StaffBranch relation:

| Anomaly | What goes wrong in StaffBranch | In Staff + Branch |
|---|---|---|
| **Insertion** | A new staff member's branch details must be re-entered and must match existing rows (e.g. B003's address). A new branch with no staff yet can't be added without a null `staffNo`, which is the primary key. | Branch rows are added on their own |
| **Deletion** | Deleting SA9, the only staff member at B007, also loses B007's address. | Branch B007 stays in Branch |
| **Modification** | Changing B003's address means updating all three B003 rows; missing one leaves the data inconsistent. | One row changes |

> [!note] Examples
> Slide 11 only lists the three anomaly types next to the tables; the examples above are the standard DreamHome ones. Check them against the lecture.
