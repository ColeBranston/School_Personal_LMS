**[[3COLOR]] ≤ₚ 4COLOR**: add **one new vertex v joined to every vertex** of G, and ask whether the new graph G′ is 4-colorable.

```
3COLORsolve(G):
  G' <- G plus a new vertex v joined to every vertex of G
  return 4COLORsolve(G')
```

- **G 3-colorable ⇒ G′ 4-colorable:** keep the coloring of G and give v the fourth color
- **G′ 4-colorable ⇒ G 3-colorable:** v touches everything, so no other vertex uses v's color. G uses only the other three
- **Polynomial time:** copy G and add n edges, O(n²)

> [!warning] A reduction must be right in both directions
> Skipping v and returning 4COLORsolve(G) fails on **K₄** (four vertices, all joined): 4-colorable but not 3-colorable.

The same idea gives 4COLOR ≤ₚ 5COLOR, and k colors ≤ₚ k + 1 colors.

> [!question] Does 2COLOR ≤ₚ 3COLOR make 3COLOR easy? (Lecture 19, slide 30)
> **No.** It says 2COLOR is no harder than 3COLOR. An easy problem reducing to B says nothing about B being easy.
