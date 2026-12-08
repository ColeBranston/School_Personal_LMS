**Second Normal Form (2NF)**: a relation that is in [[First Normal Form|1NF]] and in which every non-primary-key attribute is [[Full Functional Dependency|fully functionally dependent]] on the primary key.

Going from 1NF to 2NF:
1. Identify the primary key of the 1NF relation.
2. Identify its functional dependencies.
3. If partial dependencies on the primary key exist, remove them by placing them in a new relation along with a copy of their determinant.

> [!tip]
> A relation whose primary key is a single attribute can't have a partial dependency, so it's automatically in 2NF once it's in 1NF.
