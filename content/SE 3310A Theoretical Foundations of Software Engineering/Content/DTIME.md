> [!note] Definition 4 — DTIME
> DTIME(t(n)) is the set of languages decided by some deterministic [[Turing Machine]] in O(t(n)) steps.

**Deterministic** means at most one move for each state and symbol. Every machine in the course up to Lecture 17 was deterministic. The class is about *languages*: L ∈ DTIME(t(n)) if **some** decider for L has [[Running Time|running time]] O(t(n)) ([[Big-O Notation]]).

> [!question] Which classes? (Lecture 17, slide 34)
> 1. Is {w : w contains a 1} in DTIME(n)? **Yes.** [[Mwalk and Mstop|M_stop]] decides it in n steps
> 2. Is PAL in DTIME(n²)? **Yes.** The [[TM for Palindromes|palindrome machine]] takes (n + 1)(n + 2)/2 = O(n²) steps
> 3. Is PAL in DTIME(n³)? **Yes.** Big-O is an upper bound, and O(n²) ⊆ O(n³). The classes are nested: DTIME(n²) ⊆ DTIME(n³)

Unions of DTIME classes give [[Class P|P]] (polynomial bounds) and [[Class EXP|EXP]] (exponential bounds). The nondeterministic counterpart is NTIME ([[Nondeterministic Time Classes]]).
