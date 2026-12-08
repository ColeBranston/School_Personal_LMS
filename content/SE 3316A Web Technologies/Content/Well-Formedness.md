**Every XML document must be well-formed**, which means it defines a proper tree structure:
- start and end tags **match and nest properly**:
  - ✓ `<x><y></y></x>`
  - ✗ `<x><y></x></y>`
  - ✗ `<x><y></x>`
- there is **exactly one root element**;
- **attribute values are quoted**;
- `<` and `&` are used only to start tags and entity references;
- only the **five predefined entity references** are used: `&amp;` `&lt;` `&gt;` `&apos;` `&quot;`;
- … and more.

An **XML parser** takes the textual document and builds its [[XML Tree|tree representation]].

> [!tip] Well-formed ≠ valid
> **Well-formed** is about syntax: it is a proper tree. **Valid** means it also conforms to a schema for a particular language ([[XML Schema]]).

Compare [[HTML Validity]].
