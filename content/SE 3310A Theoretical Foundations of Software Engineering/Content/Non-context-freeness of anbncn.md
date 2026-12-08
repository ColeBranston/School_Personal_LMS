L = {aⁿbⁿcⁿ : n ≥ 0} is **not context-free** — three synchronized blocks are one too many for a stack. (The intuition, "popping is forgetting," is in Lecture 10's index note; this is the proof.)

**Proof** — [[Pumping Lemma for Context-free Languages]].
1. **Setup.** Suppose L were context-free with pumping length p. Take s = aᵖbᵖcᵖ: a member, length 3p ≥ p. The adversary hands back a split s = uvxyz with |vy| > 0 and |vxy| ≤ p
2. **The window fact.** Every a is at least p + 1 positions from every c, so a window of length ≤ p cannot contain both an a and a c: **vxy touches at most two adjacent blocks**
3. **Case 1 — v and y each use one letter type.** Pump up (i = 2): the counts of at most two letter types grow (|vy| > 0 guarantees at least one does), while the letter out of reach (a or c) is untouched. Three equal counts become unequal: uv²xy²z ∉ L
4. **Case 2 — v (or y) mixes two letter types.** Then v² repeats the boundary: v = ab gives v² = abab, an a after a b. The pumped string leaves the shape a\*b\*c\* altogether: uv²xy²z ∉ L

Every split falls to one of the two cases: contradiction. L is not context-free. ∎

- Pumping down (i = 0) finishes Case 1 equally well
- The proof used nothing about machines — the lemma carried the whole argument

> [!note] Where it does live
> A [[Turing Machine]] decides it by crossing out one a, one b and one c per round ([[Crossing-off Strategy]], Lecture 11). In the [[Chomsky Hierarchy]] it is pinned between context-free and context-sensitive.
