**View materialization** stores a [[Views|view]] as a temporary table the first time it's queried. Later queries read that stored copy instead of re-running [[View Resolution]], so they can be much faster, especially for views that are accessed often or built from a complicated JOIN or an expensive GROUP BY with sums and averages.

| | Regular view | Materialized view |
|---|---|---|
| When the work is done | Every query | Only when created or refreshed |
| Freshness | Always current | **Not** up to the minute |
| Storage | Definition only | **Uses space** for a copy of the data (or data derived from it) |

The main difficulty is keeping the view current while the base tables are being updated.

**View maintenance** is the process of updating a materialized view when the underlying data changes. It aims to apply **only the changes needed** to keep the view current.

```sql
CREATE VIEW StaffPropRent (staffNo)
AS SELECT DISTINCT staffNo
   FROM PropertyForRent
   WHERE branchNo = 'B003' AND rent > 400;
-- currently holds SG37 (PG21, rent 600) and SG14 (PG16, rent 450)
```

| Change to PropertyForRent | Effect on the materialized view |
|---|---|
| Insert a row with rent 400 | None (400 is not > 400) |
| Insert PG24 at B003, staffNo SG19, rent 550 | **Add** SG19 |
| Insert PG54 at B003, staffNo SG37, rent 450 | None, SG37 is already there |
| Delete PG24 | **Remove** SG19 |
| Delete PG54 | Keep SG37, who still qualifies through PG21 |

> [!tip] The DISTINCT is what makes this tricky
> One staff row can stand for several properties. So deleting a property only removes the staff member if it was their *last* qualifying property.
