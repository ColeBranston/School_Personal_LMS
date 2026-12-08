**Division R ÷ S** defines a relation over the attributes C (R's attributes that aren't in S) made of the tuples of R that **match every tuple of S**. Use it for "**for all**" queries.

**Example:** which clients have viewed **all** properties with three rooms?
```
(Π clientNo,propertyNo (Viewing)) ÷ (Π propertyNo (σ rooms = 3 (PropertyForRent)))
```
- The three-room properties are **PG4** and **PG36**.
- Viewings (clientNo, propertyNo): CR56–PA14, CR76–PG4, CR56–PG4, CR62–PA14, CR56–PG36.
- Only **CR56** has viewed both PG4 and PG36 → the result is **{CR56}**.

On slide 8's diagram, the **remainder** is R's attributes left over after removing S's. In the small example, V(A, B) ÷ W(B = {1, 2}) = {a}, because only `a` is paired with both 1 and 2.
