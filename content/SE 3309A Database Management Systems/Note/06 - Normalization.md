---
source: SE3309a Unit 6 Normalization slides (PDF)
tags: [SE3309A, DatabaseManagementSystems, Normalization]
---

# Unit 6 — Normalization

> [!info]- Slide index — where each section comes from
> | Section of this note | Slides in the deck |
> |---|---|
> | *Objectives* | 2 Objectives |
> | **Purpose of Normalization** | |
> | ⤷ `Normalization` | 3 How Normalization Supports Database Design 📊 · 4 Normalization · 5 Normalization · 6 Normalization · 21 The Process of Normalization · 29 Normalization |
> | **Redundancy and Update Anomalies** | |
> | ⤷ `Data Redundancy` | 7 Data Redundancy · 8 Data Redundancy · 9 Data Redundancy |
> | ⤷ `Update Anomalies` | 10 Update Anomalies · 11 Update Anomalies |
> | ⤷ `Lossless-Join and Dependency Preservation` | 12 Lossless-join and Dependency Preservation Properties |
> | **Functional Dependencies** | |
> | ⤷ `Functional Dependency` | 13 Functional Dependency · 14 Functional Dependency 📊 · 15 Example - Functional Dependency 📊 · 17 Functional Dependency |
> | ⤷ `Full Functional Dependency` | 16 Full Functional Dependency |
> | ⤷ `Transitive Dependency` | 18 Transitive Dependency |
> | ⤷ Identifying FDs for StaffBranch | 19 Identifying a Set of Functional Dependencies · 20 Identifying a Set of Functional Dependencies |
> | **Normalizing the DreamHome Lease** | 22 Dream Home Lease |
> | ⤷ `Unnormalized Form` | 23 Unnormalized Form (UNF) · 24 Dream Home Lease *(UNF table)* |
> | ⤷ `First Normal Form` | 25 UNF to 1NF · 26 UNF to 1NF · 27 1NF · 28 1NF |
> | ⤷ FDs of ClientRental | 30 Functional Dependencies of ClientRental relation |
> | ⤷ `Second Normal Form` | 31 Second Normal Form (2NF) · 32 1NF to 2NF · 33 2NF · 36 3NF *(shows the 2NF tables)* |
> | ⤷ `Third Normal Form` | 34 Third Normal Form (3NF) · 35 2NF to 3NF · 37 3NF |
> | ⤷ FDs of the final relations | 38 Functional Dependencies of Client, Rental, PropertyforRent and Owner · 39 *(same, continued)* |
> | ⤷ Summary of the process | 40 The Process of Normalization 📊 |
> | **Boyce–Codd Normal Form** | |
> | ⤷ `Boyce-Codd Normal Form` | 41 Boyce–Codd Normal Form (BCNF) · 42 Boyce–Codd normal form · 43 ClientInterview example · 44 After decomposition · 45 Violation of BCNF is quite rare |
>
> Omitted: 1 title slide.

This unit validates (or builds) the relations from [[05 - Logical Database Design|Unit 5]]. Many slides here were left blank to fill in during lecture (16, 18, 19, 30, 33, 37–39, 44); those parts use the standard DreamHome answers and are flagged.

## Purpose of Normalization

![[Normalization]]

## Redundancy and Update Anomalies

![[Data Redundancy]]

![[Update Anomalies]]

![[Lossless-Join and Dependency Preservation]]

## Functional Dependencies

![[Functional Dependency]]

![[Full Functional Dependency]]

![[Transitive Dependency]]

### Identifying FDs for StaffBranch

*Slides 19–20.* Assume the position held and the branch together determine a staff member's salary.

| FD | Notes |
|---|---|
| staffNo → sName, position, salary, branchNo, bAddress | staffNo is the primary key |
| branchNo → bAddress | |
| bAddress → branchNo | |
| branchNo, position → salary | from the assumption |
| bAddress, position → salary | from the assumption |

The main purpose of identifying a set of FDs is to specify the **integrity constraints** that must hold on the relation. Every attribute that isn't part of the primary key should be functionally dependent on the key.

> [!warning] Check against the slide
> Slide 19 only gives the assumption; the FD list was filled in during lecture.

## Normalizing the DreamHome Lease

The source is the *DreamHome Lease* form (slide 22): client number and name, property number and address, monthly rent, rent start and finish, and owner number and name. One form per lease, e.g. client CR76 John Kay renting PG4 (6 Lawrence St, Glasgow) at 350 from 01/07/03 to 31/08/04, owned by CO40 Tina Murphy.

![[Unnormalized Form]]

*ClientRental in UNF, with clientNo as the key and the rentals as a repeating group (slide 24)*

| clientNo | cName | propertyNo | pAddress | rentStart | rentFinish | rent | ownerNo | oName |
|---|---|---|---|---|---|---|---|---|
| CR76 | John Kay | PG4 | 6 Lawrence St, Glasgow | 1-Jul-03 | 31-Aug-04 | 350 | CO40 | Tina Murphy |
| | | PG16 | 5 Novar Dr, Glasgow | 1-Sep-04 | 1-Sep-05 | 450 | CO93 | Tony Shaw |
| CR56 | Aline Stewart | PG4 | 6 Lawrence St, Glasgow | 1-Sep-02 | 10-June-03 | 350 | CO40 | Tina Murphy |
| | | PG36 | 2 Manor Rd, Glasgow | 10-Oct-03 | 1-Dec-04 | 375 | CO93 | Tony Shaw |
| | | PG16 | 5 Novar Dr, Glasgow | 1-Nov-05 | 10-Aug-06 | 450 | CO93 | Tony Shaw |

The repeating group is (propertyNo, pAddress, rentStart, rentFinish, rent, ownerNo, oName).

![[First Normal Form]]

**Option 1, flattened (slide 27):** fill in clientNo and cName on every row, giving one ClientRental relation with five rows (CR76 twice, CR56 three times) and primary key (clientNo, propertyNo).

**Option 2, split (slide 28):**
- **Client** (clientNo, cName): CR76 John Kay · CR56 Aline Stewart
- **PropertyRentalOwner** (clientNo, propertyNo, pAddress, rentStart, rentFinish, rent, ownerNo, oName): the five rental rows

The rest of the example continues from the flattened ClientRental.

### FDs of ClientRental

*Slide 30*

| #   | FD                                                                           | Type                  |
| --- | ---------------------------------------------------------------------------- | --------------------- |
| fd1 | clientNo, propertyNo → rentStart, rentFinish                                 | Primary key           |
| fd2 | clientNo → cName                                                             | Partial dependency    |
| fd3 | propertyNo → pAddress, rent, ownerNo, oName                                  | Partial dependency    |
| fd4 | ownerNo → oName                                                              | Transitive dependency |
| fd5 | clientNo, rentStart → propertyNo, pAddress, rentFinish, rent, ownerNo, oName | Candidate key         |
| fd6 | propertyNo, rentStart → clientNo, cName, rentFinish                          | Candidate key         |

> [!warning] Check against the slide
> Slide 30 only shows the column headers; the FDs were drawn in during lecture.

![[Second Normal Form]]

Removing the partial dependencies fd2 and fd3 (slides 33, 36):

| Relation | Primary key |
|---|---|
| **Client** (clientNo, cName) | clientNo |
| **Rental** (clientNo, propertyNo, rentStart, rentFinish) | clientNo, propertyNo |
| **PropertyOwner** (propertyNo, pAddress, rent, ownerNo, oName) | propertyNo |

PropertyOwner data: PG4 · 6 Lawrence St, Glasgow · 350 · CO40 · Tina Murphy — PG16 · 5 Novar Dr, Glasgow · 450 · CO93 · Tony Shaw — PG36 · 2 Manor Rd, Glasgow · 375 · CO93 · Tony Shaw. Tony Shaw still repeats, because of fd4.

![[Third Normal Form]]

PropertyOwner has the transitive dependency propertyNo → ownerNo → oName (fd4), so it splits (slide 37). The final 3NF relations:

| Relation | Primary key | Foreign keys |
|---|---|---|
| **Client** (clientNo, cName) | clientNo | |
| **Rental** (clientNo, propertyNo, rentStart, rentFinish) | clientNo, propertyNo | clientNo → Client · propertyNo → PropertyForRent |
| **PropertyForRent** (propertyNo, pAddress, rent, ownerNo) | propertyNo | ownerNo → Owner |
| **Owner** (ownerNo, oName) | ownerNo | |

Owner data: CO40 Tina Murphy · CO93 Tony Shaw.

### FDs of the final relations

*Slides 38–39*

| Relation | FDs |
|---|---|
| Client | clientNo → cName |
| Owner | ownerNo → oName |
| Rental | clientNo, propertyNo → rentStart, rentFinish<br>clientNo, rentStart → propertyNo, rentFinish<br>propertyNo, rentStart → clientNo, rentFinish |
| PropertyForRent | propertyNo → pAddress, rent, ownerNo |

Every determinant is now a key of its relation, so these relations are also in BCNF.

> [!warning] Check against the slide
> Slides 37 (PropertyForRent and Owner tables) and 38–39 (the FD lists) were blank to fill in; slides 38–39 do show the resulting tables, which match the above.

### Summary of the process

*Slide 40*

```mermaid
flowchart TD
    unf["Unnormalized Form (UNF)"] -- "Remove repeating groups" --> nf1["First Normal Form (1NF)"]
    nf1 -- "Remove partial dependencies" --> nf2["Second Normal Form (2NF)"]
    nf2 -- "Remove transitive dependencies" --> nf3["Third Normal Form (3NF)"]
```

## Boyce–Codd Normal Form

![[Boyce-Codd Normal Form]]

## Notes to Self
- Check the reconstructed fill-in slides (16, 18, 19, 30, 33, 37–39, 44) against the lecture recording or your own annotated copy.
