> [!note] Theorem 3 — Pumping Lemma for Context-free Languages
> If L is a [[Context-free Language|context-free language]], then there is a number p (the **pumping length**) such that every string s ∈ L with |s| ≥ p can be divided into five parts s = uvxyz where:
> 1. uvⁱxyⁱz ∈ L for every i ≥ 0
> 2. |vy| > 0 — v and y are not both empty
> 3. |vxy| ≤ p — the pumped window is no longer than the pumping length

In words: every long enough string of a context-free language contains two pieces, v and y, that can be repeated **together, the same number of times** — or dropped together — without leaving the language. Like the regular [[Pumping Lemma]], it is a property *every* CFL has, so its contrapositive proves languages **not** context-free.

**The idea — a variable repeats on a path.** For regular languages, a long string forced a DFA to revisit a state. Here: a long string needs a tall [[Parse Tree]], a tall tree has a long root-to-leaf path, and a grammar has only finitely many variables — so by the [[Pigeonhole Principle]] some variable T appears twice on that path. The upper T derives something that contains another T: a loop in the derivation, and the loop can be iterated.

**Watch it once.** Grammar S → aTb, T → aTb | ε and the string aabb. T repeats on one path; reading off the upper and lower T:

| Part | Value | Where it comes from |
|---|---|---|
| u | a | left of the upper T's subtree |
| v | a | what the upper T adds to the left of the lower T |
| x | ε | the lower T's own yield |
| y | b | what the upper T adds to the right of the lower T |
| z | b | right of the upper T's subtree |

Check: uvxyz = a · a · ε · b · b = aabb. Pump: uv²xy²z = aaabbb and uv⁰xy⁰z = ab — both in {aⁿbⁿ}; the loop walks up and down the language, never out of it. **v and y moved together**: one more a and one more b per pump. That tandem is what the single-y lemma of Lecture 7 could not express.

*The general picture: the upper T's subtree contains the lower T's (slide 15)*

```mermaid
flowchart TD
    S["S"] -.-> u["u"]
    S -.-> T1["T (upper)"]
    S -.-> z["z"]
    T1 -.-> v["v"]
    T1 -.-> T2["T (lower)"]
    T1 -.-> y["y"]
    T2 -.-> x["x"]
```

- **u and z** — what lies outside the upper triangle
- **x** — the lower triangle's own yield
- **v and y** — the two *wings*: what the upper T contributes to the left and right of the lower T
- A wing may be empty, but if both were, the loop would add nothing — that is condition 2

**Pumping up.** Replace the lower T by a fresh copy of the upper T's subtree:

*The pumped tree, drawn out: yield uvvxyyz = uv²xy²z (slide 18)*

```mermaid
flowchart TD
    S["S"] -.-> u["u"]
    S -.-> T1["T"]
    S -.-> z["z"]
    T1 -.-> v1["v"]
    T1 -.-> T2["T"]
    T1 -.-> y1["y"]
    T2 -.-> v2["v"]
    T2 -.-> T3["T"]
    T2 -.-> y2["y"]
    T3 -.-> x["x"]
```

Iterating gives uvⁱxyⁱz for any i. **Pumping down still exists**: i = 0 grafts the lower T's subtree directly onto the upper T's position, deleting both wings at once — uxz. As in Lecture 7 ([[Pumping Down]]), some proofs need deflation, so keep i = 0 available.

**Against the regular lemma — same skeleton, three upgrades**

| | Regular (Lecture 7) | Context-free (Lecture 10) |
|---|---|---|
| Long string forces | a state revisited | a variable repeated on a path |
| The repetition is | a loop in the machine | a T above another T in the tree |
| Parts | s = xyz | s = uvxyz |
| Pumps | xyⁱz — one segment | uvⁱxyⁱz — two wings in tandem |
| Non-empty | \|y\| > 0 | \|vy\| > 0 — one wing may be empty |
| Window | \|xy\| ≤ p — front-anchored | \|vxy\| ≤ p — short, but **floats** |

The game is unchanged ([[Pumping Lemma Game]]): the adversary owns **p and the five-part split**; you own **s and i**.

> [!warning] The window floats
> |vxy| ≤ p bounds the window's *length*, not its *position*: vxy can sit anywhere in s, so your case analysis must sweep every position. Lecture 7's [[Condition-3 Shortcut]] ("y is trapped in the first block") is gone.

**A positive instance.** L = {aⁿbⁿ}, s = aᵖbᵖ. Split at the centre: u = aᵖ⁻¹, v = a, x = ε, y = b, z = bᵖ⁻¹.
- |vxy| = 2 ≤ p (for p ≥ 2), |vy| = 2 > 0
- uvⁱxyⁱz = aᵖ⁻¹⁺ⁱ bᵖ⁻¹⁺ⁱ ∈ L for every i ≥ 0, including i = 0
- This is exactly the T-loop of S → aTb, T → aTb | ε, specialized

For a context-free language, *some* good split exists for each long member — that is all the lemma promises. To prove a language **not** context-free, show *every* split fails: the quantifier flips, exactly as in Lecture 7.

> [!tip] Choose a rigid s
> s must be so constrained that no split survives pumping. For {ww}, the tempting s = 0²ᵖ fails: the adversary answers v = y = 0, and uvⁱxyⁱz = 0²ᵖ⁻²⁺²ⁱ is always an even-length all-zero string — again of the form ww. Strings of one repeated letter are almost never rigid. The rigid choice is 0ᵖ1ᵖ0ᵖ1ᵖ — see [[Non-context-freeness of ww]].

> [!warning] The standard mistakes
> 1. **Choosing the split yourself.** The split is the adversary's move: a proof that fixes "v = the as" proves nothing. Cover every split
> 2. **Anchoring the window at the front.** |vxy| ≤ p bounds length, not position. (In Lecture 7, |xy| ≤ p really did anchor it — unlearn the habit)
> 3. **Pumping the wings separately.** uv²xy¹z is not among the lemma's strings: v and y always carry the same exponent
> 4. **A pumpable s.** If some split of your s survives all i, the failure is yours, not the language's — choose a more rigid s

> [!question] Three differences — from memory
> 1. How many parts does the string split into, and which pump?
> 2. What exactly does condition 2 forbid, and what does it still allow?
> 3. What does condition 3 say, and what does it no longer say (compared with Lecture 7)?
>
> Answers — **1.** Five: u, v, x, y, z; v and y pump, always to the same exponent. **2.** It forbids v and y being *both* empty; one may be empty, so a case analysis may not assume "v has a symbol." **3.** |vxy| ≤ p: the pumped window is short. It no longer pins the window to the front of the string.

> [!warning] One direction only
> Context-free ⇒ pumpable. The lemma can show a language is *not* context-free, never that it is.
