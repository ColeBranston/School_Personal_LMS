**Access control** in SQL decides which database objects a user may reference and which operations they may perform on them.

- An **authorization identifier** is a normal SQL identifier that establishes a user's identity, usually with a password.
- Every object has an **owner**, defined by the `AUTHORIZATION` clause of the [[Schema]] it belongs to. At first the owner is the only one who knows about the object. Others get access only when the owner grants it ([[GRANT and REVOKE]]).

**Privileges** on a base table or view:

| Privilege | Allows |
|---|---|
| `SELECT` | retrieving data from a table |
| `INSERT` | inserting new rows |
| `UPDATE` | modifying rows |
| `DELETE` | deleting rows |
| `REFERENCES` | referencing columns of the table in integrity constraints |
| `USAGE` | using domains |

- `INSERT`, `UPDATE` and `REFERENCES` can be restricted to **named columns**.
- To create a [[Views|view]], a user needs `SELECT` on every table in the view and `REFERENCES` on the named columns.
