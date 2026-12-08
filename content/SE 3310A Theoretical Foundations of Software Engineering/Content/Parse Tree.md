A **parse tree** draws a [[Derivation]] as a tree: the root is the start variable S, applying a rule hangs that rule's right-hand side beneath the variable, and the **leaves, read left to right, spell the string**.

- Lectures 8–9 wrote derivations as lines (S ⇒ aTb ⇒ aabb); the tree carries the same information
- The tree **forgets the order of substitutions and keeps the structure**: which variable produced which part of the string
- If L is [[Context-free Language|context-free]], every s ∈ L has a parse tree from some [[Context-free Grammar]]

*Parse tree for aabb under S → aTb, T → aTb | ε (Lecture 10, slides 13–14)*

```mermaid
flowchart TD
    S["S"] --> a1["a"]
    S --> T1["T"]
    S --> b1["b"]
    T1 --> a2["a"]
    T1 --> T2["T"]
    T1 --> b2["b"]
    T2 --> e["ε"]
```

Derivation S ⇒ aTb ⇒ aaTbb ⇒ aabb. The variable **T appears twice on one root-to-leaf path** — the upper T derives something containing another T. That repetition is the picture the [[Pumping Lemma for Context-free Languages]] lives on.
