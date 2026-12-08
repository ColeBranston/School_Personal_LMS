The [[Copy Language]] L = {ww : w ∈ {0, 1}\*} is **not context-free** — a stack can replay a string backwards but not forwards.

**Choosing s.** The tempting s = 0²ᵖ fails (the adversary pumps v = y = 0 and every result is still ww — see the rigid-s tip in [[Pumping Lemma for Context-free Languages]]). The standard rigid choice is **s = 0ᵖ1ᵖ0ᵖ1ᵖ** (w = 0ᵖ1ᵖ).

**Proof** — pump down (i = 0) throughout. Let s′ = uxz, of length 4p − |vy|. If |vy| is odd, s′ has odd length and is out immediately, so assume |vy| is even and ≥ 2. Sweep the three places the window vxy can sit:

- **Window in the first half.** The last 2p symbols of s (the block 0ᵖ1ᵖ) survive untouched at the end of s′, so s′ ends in 1ᵖ: the second copy would end in 1. But the first copy ends at position (4p − |vy|)/2 = 2p − |vy|/2 of s′, which corresponds to position 2p + |vy|/2 of s — inside the third block, a 0. One string cannot end in both: s′ ∉ L
- **Window in the second half.** Mirror image: s′ begins with the untouched 0ᵖ1ᵖ, so the first copy begins with 0; the second copy begins inside the second block, at a 1. Again s′ ∉ L
- **Window straddling the midpoint.** With |vxy| ≤ p the window lies inside 1ᵖ0ᵖ (blocks two and three), so deleting v and y removes only some 1s from block two and some 0s from block three:

  s′ = 0ᵖ 1ᵖ⁻ʲ 0ᵖ⁻ᵏ 1ᵖ,  j + k = |vy| ≥ 2

  If s′ = tt: s′ starts with 0ᵖ and |t| ≥ 3p/2 ≥ p, so t starts with 0ᵖ; s′ ends with 1ᵖ, so t ends with 1ᵖ. Those two blocks cannot overlap (a symbol can't be both 0 and 1), so |t| ≥ 2p. But |t| = 2p − (j + k)/2 < 2p: contradiction, s′ ∉ L

All three positions of the window fail: no split survives. {ww} is not context-free. ∎

> [!note] Why the mirror is different
> {wwᴿ} *is* context-free ([[PDA for wwR]]). The stack pops in reverse order of pushing, so it replays the first half **backwards** for free; ww needs the first half replayed **forwards** — the one thing LIFO cannot do.
