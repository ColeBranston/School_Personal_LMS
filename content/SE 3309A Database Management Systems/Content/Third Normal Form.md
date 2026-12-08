**Third Normal Form (3NF)**: a relation that is in [[First Normal Form|1NF]] and [[Second Normal Form|2NF]] and in which no non-primary-key attribute is [[Transitive Dependency|transitively dependent]] on the primary key.

Going from 2NF to 3NF:
1. Identify the primary key of the 2NF relation.
2. Identify its functional dependencies.
3. If transitive dependencies on the primary key exist, remove them by placing them in a new relation along with a copy of their determinant.
