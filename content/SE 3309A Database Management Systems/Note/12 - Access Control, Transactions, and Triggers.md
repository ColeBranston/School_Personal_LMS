---
source: SE3309aUnit12-transactions_and_triggers.pdf
tags: [SE3309A, DatabaseManagementSystems, SQL, Transactions, Triggers]
---

# Unit 12 — Access Control, Transactions, and Triggers

> [!info]- Slide index — where each section comes from
> | Section of this note | Slides in the deck |
> |---|---|
> | *Objectives* | 2 Objectives |
> | **Access Control** | |
> | ⤷ `Access Control` | 3 Access Control - Authorization Identifiers and Ownership · 4 Privileges · 5 Privileges |
> | ⤷ `GRANT and REVOKE` | 6 GRANT · 7 GRANT · 8 GRANT · 9 GRANT Specific Privileges to PUBLIC · 10 REVOKE · 11 REVOKE · 12 Who has INSERT privilege on Staff? 📊 · 13 REVOKE Specific Privileges |
> | **Transactions** | |
> | ⤷ `Transaction` | 14 Transactions · 15 Transactions · 16 Transactions · 17 Transactions · 18 Why Transactions? · 20 Transactions *(start, nesting)* · 25 State Transition Diagram for Transaction 📊 |
> | ⤷ `ACID Properties` | 19 Transaction Properties - ACID |
> | ⤷ `Isolation Levels` | 20 Transactions *(SET TRANSACTION)* · 21 Isolation level · 22 Read Phenomena · 23 Read Phenomena · 24 Isolation levels |
> | ⤷ `Immediate and Deferred Constraints` | 26 Immediate and Deferred Integrity Constraints · 27 Immediate and Deferred Integrity Constraints |
> | **Triggers** | |
> | ⤷ `Trigger` | 28 Trigger · 29 Triggers · 30 Triggers - Purpose · 31 Defining Triggers · 32 Defining Triggers · 38 Trigger Restrictions · 39 INSTEAD-OF Triggers · 40 Disabling and Dropping Triggers · 41 Triggers *(firing order)* 📊 · 42 Additional Triggers · 43 Advantages of Triggers · 44 Disadvantages of Triggers |
> | ⤷ `CREATE TRIGGER` | 33 CREATE TRIGGER · 34 \<triggerBody\> · 35 Referencing · 36 Use of an AFTER INSERT trigger · 37 Use of AFTER UPDATE trigger with condition |
>
> Omitted: 1 title slide.

Objectives: control access to tables, implement transactions, and understand the purpose and use of triggers. The examples use the same DreamHome tables (`Staff`, `Branch`, `PropertyForRent`, `Client`) as the earlier SQL units.

## Access Control

![[Access Control]]

![[GRANT and REVOKE]]

## Transactions

![[Transaction]]

![[ACID Properties]]

![[Isolation Levels]]

![[Immediate and Deferred Constraints]]

## Triggers

![[Trigger]]

![[CREATE TRIGGER]]

## Notes to Self
- Slides 8, 9 and 13 had blank GRANT/REVOKE statements, and slide 12 doesn't answer its question. Check the flagged answers in `GRANT and REVOKE` against your lecture copy.
- Memorize the isolation-level table (slide 24) and an example of each read phenomenon (slide 23).
