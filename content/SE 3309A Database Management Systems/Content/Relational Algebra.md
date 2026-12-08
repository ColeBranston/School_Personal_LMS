**Relational algebra** is a high-level **procedural** language: it tells the DBMS **how** to build a new relation from one or more relations in the database. It has been the basis for higher-level DMLs for relational databases, such as [[SQL]].

- Operations take one or more relations and **define another relation without changing the originals**.
- Operands and results are both relations, so the **output of one operation can be the input of another**. Expressions **nest**, as in arithmetic.

| Operation | Symbol | Kind | |
|---|---|---|---|
| Selection | σ | unary | **fundamental** |
| Projection | Π | unary | **fundamental** |
| Cartesian product | × | binary | **fundamental** |
| Union | ∪ | binary (set) | **fundamental** |
| Set difference | − | binary (set) | **fundamental** |
| Intersection | ∩ | binary (set) | can be defined from the fundamental ones |
| Theta join | ⋈<sub>F</sub> | binary | can be defined from the fundamental ones |
| Natural join | ⋈ | binary | can be defined from the fundamental ones |
| Division | ÷ | binary | can be defined from the fundamental ones |

The five fundamental operations cover most data retrieval. Rename (ρ) and the extended operations, aggregation and grouping (ℑ), are covered in their own notes.

### Operator precedence
1. **Unary** σ and Π bind tightest.
2. Then the **"multiplicative"** operators: ⋈, ⋈<sub>C</sub>, ×.
3. Then the **"additive"** operators: ∪, ∩, −.

There's no universal agreement, so **always parenthesize** the argument of a unary operator, and group binary operators with parentheses. For example, `R ∪ σS ⋈ T` means `R ∪ ((σ(S)) ⋈ T)`.

### Each expression needs a schema
- **∪, ∩, −:** both relations must have the same attributes.
- **Projection:** the attributes listed.
- **Selection:** the same attributes as the input.
- **Product R × S:** the attributes of R and S. A shared attribute A becomes R.A and S.A.
- **Theta join:** same as the product.
- **Natural join:** the attributes of each relation, with **common attributes merged**.
