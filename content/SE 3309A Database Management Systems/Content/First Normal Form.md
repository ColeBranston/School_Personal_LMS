**First Normal Form (1NF)**: a relation in which the intersection of each row and column contains one and only one value.

Going from [[Unnormalized Form|UNF]] to 1NF:
1. Nominate an attribute or group of attributes to act as the key for the unnormalized table.
2. Identify the repeating group(s) that repeat for that key.
3. Remove each repeating group, either by:
   - **flattening** the table: fill the empty columns of the repeating rows with the appropriate data, or
   - **splitting**: place the repeating data, with a copy of the original key attribute(s), into a separate relation.

Flattening keeps one wide relation (with redundancy to remove in later steps); splitting gets part of the way to [[Second Normal Form|2NF]] straight away.
