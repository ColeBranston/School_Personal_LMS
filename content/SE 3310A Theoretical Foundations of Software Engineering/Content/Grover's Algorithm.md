**Grover's algorithm** (Lov Grover, 1996) searches an unordered list of n items for a marked item:
- **Classical search:** about n checks in the worst case
- **Grover's algorithm:** about **√n** quantum steps

**A quadratic speedup: √n steps instead of n.** Useful, but not the exponential speedup [[Shor's Algorithm]] gets for factoring.

> [!question] A trillion items (Lecture 22, slide 28)
> Answer: classical worst case about **10¹² checks**. Grover: about √(10¹²) = **10⁶ steps**.

> [!question] Grover and SAT (slide 29)
> A formula has n variables; Grover searches its 2ⁿ assignments.
>
> Answer: about √(2ⁿ) = **2^(n/2) steps**. That's still **exponential**, not polynomial. So Grover alone doesn't put SAT in [[Class BQP|BQP]].
