**Referential actions** say what happens to matching *child* rows when a candidate key value in the *parent* table is updated or deleted. They're set per foreign key with the `ON UPDATE` and `ON DELETE` subclauses (see [[Integrity Enhancement Feature]]).

| Action | On delete of a parent row |
|---|---|
| **CASCADE** | Delete the parent row and the matching child rows, and so on down the chain |
| **SET NULL** | Delete the parent row and set the child FK column(s) to NULL |
| **SET DEFAULT** | Delete the parent row and set each FK column in the child to its default. Only valid if the FK columns have a `DEFAULT` |
| **NO ACTION** | Reject the delete from the parent. **This is the default** |

```sql
FOREIGN KEY (staffNo) REFERENCES Staff(staffNo)
    ON DELETE SET NULL ON UPDATE CASCADE
```

> [!tip] Choosing one
> In the PropertyForRent example, a property survives its staff member leaving (`SET NULL`), but an owner or branch can't be deleted while it still has properties (`NO ACTION`). All three FKs use `ON UPDATE CASCADE`, so key changes carry through to the child rows.
