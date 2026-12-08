The **Cartesian product R × S** concatenates **every tuple of R with every tuple of S**. If R has *m* tuples and S has *n*, the result has *m × n*.

**Example:** the names and comments of all clients who have viewed a property.
```
(Π clientNo,fName,lName (Client)) × (Π clientNo,propertyNo,comment (Viewing))
```
That pairs every client with every viewing, including viewings by *other* clients. To keep only the matching pairs, select on the shared attribute:
```
σ Client.clientNo = Viewing.clientNo ( (Π clientNo,fName,lName (Client))
                                       × (Π clientNo,propertyNo,comment (Viewing)) )
```

A Cartesian product followed by a selection is so common that it is a single operation: a **join** ([[Relational Algebra Joins]]).
