**Aggregation** and **grouping** are **extended** [[Relational Algebra]] operations written with **ℑ**. They're the algebra versions of SQL's [[Aggregate Functions]] and [[GROUP BY]].

### Aggregation: ℑ<sub>AL</sub>(R)
Applies the aggregate function list **AL** to R. AL holds one or more (aggregate function, attribute) pairs. The main functions are **COUNT, SUM, AVG, MIN, MAX**.

- How many properties rent for more than $350 a month?
  ρ<sub>R(myCount)</sub> ℑ<sub>COUNT propertyNo</sub>(σ<sub>rent > 350</sub>(PropertyForRent)) → **5**
- The minimum, maximum and average staff salary:
  ρ<sub>R(myMin, myMax, myAverage)</sub> ℑ<sub>MIN salary, MAX salary, AVERAGE salary</sub>(Staff) → 9000, 30000, 17000 (worked out from the slide's table)

### Grouping: <sub>GA</sub>ℑ<sub>AL</sub>(R)
Groups R's tuples by the **grouping attributes GA**, then applies AL to each group. The result contains GA plus one column for each aggregate.

- The number of staff in each branch and the sum of their salaries:
  ρ<sub>R(branchNo, myCount, mySum)</sub>(<sub>branchNo</sub>ℑ<sub>COUNT staffNo, SUM salary</sub>(Staff))

| branchNo | myCount | mySum |
|---|---|---|
| B003 | 3 | 54000 |
| B005 | 2 | 39000 |
| B007 | 1 | 9000 |

Name the result columns with the [[Rename Operation]] (ρ).
