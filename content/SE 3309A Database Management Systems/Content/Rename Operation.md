The **rename operation ρ** gives an expression E a new name S, and can also name its attributes a1, …, an:

- ρ<sub>S(a1, a2, …, an)</sub>(E): rename the relation and its attributes;
- ρ<sub>S</sub>(E): rename the relation only;
- ρ<sub>(a1, a2, …, an)</sub>(E): rename the attributes only.

**Example:** ρ<sub>StaffOver10K</sub>(σ<sub>salary > 10000</sub>(Staff)).

It's like `AS` in SQL. It's also how you name the results of [[Relational Algebra Aggregation and Grouping|aggregation]] (`myCount`, `mySum`).
