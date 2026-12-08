---
source: SE3309aUnit7- SQL - DDL.pdf
tags: [SE3309A, DatabaseManagementSystems, SQL, DDL]
---

# Unit 7 — SQL Data Definition and Constraints

> [!info]- Slide index — where each section comes from
> | Section of this note | Slides in the deck |
> |---|---|
> | *Objectives* | 2 Objectives |
> | **What SQL Is** | |
> | ⤷ `SQL` | 3 Objectives of SQL · 4 Objectives of SQL · 5 Objectives of SQL · 6 History of SQL · 7 History of SQL · 8 Writing SQL Commands · 29 Writing SQL Commands *(BNF)* |
> | **Data Types** | |
> | ⤷ `ISO SQL Data Types` | 9 ISO SQL Datatypes *(table)* · 10 ISO SQL Datatypes · 11 ISO SQL Datatypes · 12 ISO SQL Datatypes |
> | **Integrity Enhancement Feature** | |
> | ⤷ `Integrity Enhancement Feature` | 13 Integrity Enhancement Feature (IEF) · 14 IEF – 1. Required Data · 15 IEF – 2. Domain Constraints · 16 IEF – 2. Domain Constraints · 17 IEF – 2. Domain Constraints · 18 IEF – 2. Domain Constraints · 19 IEF – 3. Entity Integrity · 20 IEF – 4. Referential Integrity · 23 IEF - 4. Referential Integrity · 24 IEF – 5. General Constraints · 25 IEF – 5. General Constraints |
> | ⤷ `Referential Actions` | 21 IEF - 4. Referential Integrity · 22 IEF - 4. Referential Integrity |
> | **Data Definition Statements** | 26 Data Definition |
> | ⤷ `Schema` | 27 Data Definition · 28 CREATE SCHEMA |
> | ⤷ `CREATE TABLE` | 30 CREATE TABLE · 31 CREATE TABLE · 32 Example - CREATE TABLE (PropertyForRent) · 33 Example - CREATE TABLE (PropertyForRent) · 34 *(full PropertyForRent definition)* |
> | ⤷ `ALTER TABLE` | 35 ALTER TABLE · 36 ALTER TABLE · 37 Example - ALTER TABLE · 38 Example - ALTER TABLE |
> | ⤷ `DROP TABLE` | 39 DROP TABLE |
>
> Omitted: 1 title slide.

Objectives: the purpose and importance of SQL, the ISO SQL data types, and how to define integrity constraints with the IEF in `CREATE TABLE` and `ALTER TABLE`. This unit turns the constraints from [[Relational Integrity]] and the relations from [[05 - Logical Database Design|Unit 5]] into real SQL.

## What SQL Is

![[SQL]]

## Data Types

![[ISO SQL Data Types]]

## Integrity Enhancement Feature

![[Integrity Enhancement Feature]]

![[Referential Actions]]

## Data Definition Statements

SQL DDL creates and destroys database objects:

| Create / change | Remove |
|---|---|
| CREATE SCHEMA | DROP SCHEMA |
| CREATE / ALTER DOMAIN | DROP DOMAIN |
| CREATE / ALTER TABLE | DROP TABLE |
| CREATE VIEW | DROP VIEW |
| CREATE INDEX *(not in the SQL standard, but most DBMSs have it)* | DROP INDEX |

![[Schema]]

![[CREATE TABLE]]

![[ALTER TABLE]]

![[DROP TABLE]]

## Notes to Self
- Slides 15, 17, 19 and 20 were blank to fill in. Check the examples in `Integrity Enhancement Feature` against your lecture copy.
