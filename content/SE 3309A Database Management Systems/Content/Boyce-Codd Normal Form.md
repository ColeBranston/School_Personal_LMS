**Boyce–Codd Normal Form (BCNF)**: a relation is in BCNF if and only if every determinant is a [[Keys|candidate key]].

2NF and 3NF only consider the primary key; BCNF considers **all candidate keys**.

For an FD A → B:
- **3NF** still allows it when A is not a candidate key, as long as B is part of a key.
- **BCNF** only allows it if A is a candidate key.

So every BCNF relation is in 3NF, but a 3NF relation may not be in BCNF.

> [!warning] Slide wording
> Slide 42 says 3NF allows the dependency if B is a *primary-key* attribute. The usual definition is any *candidate-key* attribute (a prime attribute); in the example below roomNo is only part of a candidate key, not the primary key.

## Example: ClientInterview

| clientNo | interviewDate | interviewTime | staffNo | roomNo |
|---|---|---|---|---|
| CR76 | 13-May-05 | 10.30 | SG5 | G101 |
| CR56 | 13-May-05 | 12.00 | SG5 | G101 |
| CR74 | 13-May-05 | 12.00 | SG37 | G102 |
| CR56 | 1-Jul-05 | 10.30 | SG5 | G102 |

Business rules: staff are allocated one room for the day of the interview · a room can be allocated to several staff over a working day · a client is interviewed at most once on a given date, by a single staff member.

| FD | Determinant is |
|---|---|
| clientNo, interviewDate → interviewTime, staffNo, roomNo | Primary key |
| staffNo, interviewDate, interviewTime → clientNo | Candidate key |
| roomNo, interviewDate, interviewTime → staffNo, clientNo | Candidate key |
| **staffNo, interviewDate → roomNo** | **Not a candidate key** |

The last FD breaks BCNF. It's allowed in 3NF because roomNo is part of the candidate key (roomNo, interviewDate, interviewTime). The redundancy shows: moving SG5 to another room on 13-May-05 means updating two rows.

After decomposition:

**Interview** (clientNo, interviewDate, interviewTime, staffNo), PK clientNo, interviewDate

| clientNo | interviewDate | interviewTime | staffNo |
|---|---|---|---|
| CR76 | 13-May-05 | 10.30 | SG5 |
| CR56 | 13-May-05 | 12.00 | SG5 |
| CR74 | 13-May-05 | 12.00 | SG37 |
| CR56 | 1-Jul-05 | 10.30 | SG5 |

**StaffRoom** (staffNo, interviewDate, roomNo), PK staffNo, interviewDate

| staffNo | interviewDate | roomNo |
|---|---|---|
| SG5 | 13-May-05 | G101 |
| SG37 | 13-May-05 | G102 |
| SG5 | 1-Jul-05 | G102 |

> [!note] Trade-off
> The decomposition is lossless, but `roomNo, interviewDate, interviewTime → staffNo, clientNo` now spans both relations and can't be checked in either alone, so [[Lossless-Join and Dependency Preservation|dependency preservation]] is lost. Whether to go from 3NF to BCNF depends on which matters more.

> [!warning] Check against the slide
> Slide 44 ("After decomposition") was blank to fill in during lecture; the FDs and relations above are the standard textbook solution for this example.

Violating BCNF is quite rare. It can only happen in a relation with **two or more composite candidate keys that overlap** (share at least one attribute), as here, where all three keys contain interviewDate.
