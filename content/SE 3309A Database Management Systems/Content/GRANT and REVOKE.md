**`GRANT`** gives other users privileges on an object you own; **`REVOKE`** takes them back ([[Access Control]]).

```sql
GRANT {PrivilegeList | ALL PRIVILEGES}
ON    ObjectName
TO    {AuthorizationIdList | PUBLIC}
[WITH GRANT OPTION]
```
- `PrivilegeList`: one or more privileges separated by commas. `ALL PRIVILEGES` grants them all.
- `PUBLIC`: every present **and future** authorized user.
- `ObjectName`: a base table, view, character set, and so on.
- `WITH GRANT OPTION`: the receiver can **pass the privileges on**.

```sql
-- Give Manager full privileges on Staff
GRANT ALL PRIVILEGES ON Staff TO Manager WITH GRANT OPTION;

-- Give Personnel and Director SELECT, and UPDATE on the salary column, of Staff
GRANT SELECT, UPDATE (salary) ON Staff TO Personnel, Director;

-- Give all users SELECT on Branch
GRANT SELECT ON Branch TO PUBLIC;
```

```sql
REVOKE [GRANT OPTION FOR]
       {PrivilegeList | ALL PRIVILEGES}
ON     ObjectName
FROM   {AuthorizationIdList | PUBLIC}
[RESTRICT | CASCADE]
```
- `ALL PRIVILEGES` means all privileges **the revoking user** granted to that user.
- `GRANT OPTION FOR` revokes only the right to pass privileges on, separately from the privileges themselves.
- `REVOKE` **fails if it would leave an abandoned object**, such as a view, unless you specify `CASCADE`.
- Privileges that **other users** granted to the same user are not affected.

```sql
-- Revoke SELECT on Branch from all users
REVOKE SELECT ON Branch FROM PUBLIC;

-- Revoke all privileges given to Director on Staff
REVOKE ALL PRIVILEGES ON Staff FROM Director;
```

> [!warning] Check against the slides
> Slides 8, 9 and 13 leave the SQL blank. The statements above are the standard answers.

*Who has INSERT privilege on Staff? (slide 12)*

```mermaid
flowchart TD
    A["User A"] -->|"① GRANT INSERT ON Staff<br>WITH GRANT OPTION"| B["User B"]
    B -->|"② GRANT INSERT ON Staff<br>WITH GRANT OPTION"| C["User C"]
    E["User E"] -->|"③ GRANT INSERT ON Staff<br>WITH GRANT OPTION"| C
    C -->|"④ GRANT INSERT ON Staff"| D["User D"]
    A -.->|"⑤ REVOKE INSERT ON Staff CASCADE"| B
```

> [!question] Who has INSERT on Staff after step ⑤?
> Before ⑤: A, B, C, D and E. ⑤ removes **B**'s privilege and cascades to what B granted. But **C** still holds INSERT from E (③), and C's grant to D (④) came after ③. So **A, C, D and E** keep it; only B loses it. *(The slide doesn't give the answer. This is the textbook reasoning.)*
