**`CREATE TRIGGER`** defines a [[Trigger]]:

```sql
CREATE TRIGGER TriggerName
BEFORE | AFTER | INSTEAD OF <triggerEvent> ON <TableName>
[REFERENCING <oldOrNewValuesAliasList>]
[FOR EACH {ROW | STATEMENT}]
[WHEN (triggerCondition)]
<triggerBody>
```

- **`REFERENCING`** names the **old or new row** (`OLD`/`NEW`, or `OLD ROW`/`NEW ROW`) in a row-level trigger, e.g. `REFERENCING NEW ROW AS alias`.
  - There are **no old values for an `INSERT`** and **no new values for a `DELETE`**.
- **`WHEN`** adds a condition the event must also meet.
- **The trigger body can't contain:**
  - transaction statements (`COMMIT`, `ROLLBACK`);
  - schema definition or manipulation statements (creating or dropping tables, user-defined types or other triggers).

**AFTER INSERT:** create mailshot records for each new property. The `Mailshot` table pairs prospective renters with properties.
```sql
CREATE TRIGGER InsertMailshotTable
AFTER INSERT ON PropertyForRent
REFERENCING NEW ROW AS pfr
FOR EACH ROW
BEGIN ATOMIC
  INSERT INTO Mailshot VALUES
    (SELECT c.fName, c.lName, c.maxRent, pfr.propertyNo, pfr.street,
            pfr.city, pfr.postcode, pfr.type, pfr.rooms, pfr.rent
     FROM Client c
     WHERE c.branchNo = pfr.branchNo
       AND (c.prefType = pfr.type AND c.maxRent >= pfr.rent));
END;
```
Every client of the same branch who prefers that property type and can afford the rent gets a mailshot row.

**AFTER UPDATE OF a column:** update the mailshots when a property's rent changes.
```sql
CREATE TRIGGER UpdateMailshotTable
AFTER UPDATE OF rent ON PropertyForRent
REFERENCING NEW ROW AS pfr
FOR EACH ROW
BEGIN ATOMIC
  DELETE FROM Mailshot
  WHERE propertyNo = pfr.propertyNo AND maxRent < pfr.rent;   -- now unaffordable
  UPDATE Mailshot SET rent = pfr.rent
  WHERE propertyNo = pfr.propertyNo;                           -- the rest get the new rent
END;
```

> [!note] Slide title vs code
> The slide calls this a trigger "with condition", but the condition is in the `WHERE` clauses. There's no `WHEN` clause.
