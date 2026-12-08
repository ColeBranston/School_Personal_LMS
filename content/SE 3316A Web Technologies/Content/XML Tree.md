Conceptually, **an XML document is a tree**:
- **node, edge**
- **root, leaf**
- **child, parent**
- **sibling** (ordered), **ancestor, descendant**
- **ordering:** **top-to-bottom, then left-to-right**.

*Example tree (slide 8)*

```mermaid
flowchart TD
    A((A)) --> B((B))
    A --> C((C))
    A --> D((D))
    B --> E((E))
    B --> F((F))
```

Document order here is **A, B, E, F, C, D**. *(The slide notes that the narration gets this wrong.)*

**An analogy: file systems.** A directory tree (`/bin/emacs`, `/home/jdoe/work/Hello.java`, …) is navigated with paths and wildcards: `*` matches any group of characters, `?` a single character, `[3e-h]` one character from {3, e, f, g, h}. **Slide 9 asks what `/home/*/*/Hello.*` maps to** → `/home/jdoe/work/Hello.java`, `/home/jdoe/work/Hello.class` and `/home/jsmith/letters/Hello.doc`. Path-style selection is exactly what **XPath** does for XML trees.

### Nodes in XML trees

| Node | What it is | Textual representation |
|---|---|---|
| **Text** | carries the actual contents; a **leaf** | the text itself |
| **Element** | a hierarchical logical grouping of contents; has a **name** | `<foo …> … </foo>`, or `<foo/>` when empty |
| **Attribute** | **unordered**, attached to an element; has a **name and a value** | `name="value"` in the start tag |
| **Comment** | ignorable meta-information | `<!-- baz -->` |
| **Processing instruction** | an instruction to a specific processor; has a **target and a value** | `<?target value?>` |
| **Root** | the starting node representing the **entire tree** | implicit |

*Slide 10 draws the recipe document as a tree: `collection` → `description`, `recipe` (with attribute `id: r117`) → `title`, `date`, `ingredient` …, `preparation` → `step`, `comment`, `nutrition`, `related`.*
