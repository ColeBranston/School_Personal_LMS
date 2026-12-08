A **polynomial-time reduction** A ≤ₚ B turns any instance of A into an instance of B **in polynomial time**, so that the answer is the same. It is the [[Reduction]] idea of Lecture 16 with a time bound added.

**A ≤ₚ B reads: A is no harder than B.** A fast solver for B gives a fast solver for A: do the polynomial-time conversion, then make **one call** to B's solver.

*In pseudocode (the form the course uses):*

```
Asolve(x):
  y <- convert x, in polynomial time
  return Bsolve(y)
```

**Chaining.** If A ≤ₚ B and B ≤ₚ C, then A ≤ₚ C: do both conversions one after the other (polynomial after polynomial is still polynomial).

> [!warning] Direction matters
> To show a **new** problem X is hard, reduce a **known** hard problem to it: known ≤ₚ X. *Reduce from the known problem to the new one* (Lecture 20, slide 19).

Used to define [[NP-hard]] and [[NP-complete]].
