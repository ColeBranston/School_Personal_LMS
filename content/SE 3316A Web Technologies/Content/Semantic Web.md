The **Semantic Web** — coined by **Tim Berners-Lee (1997)**:

> "The Semantic Web is an extension of the current web in which information is given well-defined meaning, better enabling computers and people to work in cooperation." — Berners-Lee, Hendler, Lassila, *Scientific American*, May 2001

**Why it's needed** (a W3C project since about 1999):
- The Web of HTML documents is designed for **humans** and needs only a browser.
- **Programs** have a harder time: screen-scrapers can extract information from HTML, but they're hard to write.
- The Semantic Web **augments** the human-readable Web with **structured data that software can easily process**.

**Can't we just use XML?** Only partly (slides 5–11):
1. To a machine, a natural-language page is noise.
2. [[XML]] lets you add meaningful tags (`<name>`, `<education>`, `<CV>`, `<work>`, `<private>`) — **but to the machine the tags are just symbols**.
3. **Schemas** take a step forward by **relating common terms between documents** ([[XML Schema]]).
4. **Others use different schemas**, and the "semantics" still isn't there: one site's `<CV>` doesn't fit another's.
5. **Knowledge representation** provides "external" referents to merge on, and **Semantic Web languages add the mappings and structure**.

> [!quote] Which is what the web was meant to be (Berners-Lee, WWW Geneva, 1994)
> Documents describe real objects and concepts and the relationships between them, e.g. a title document describes a house and its ownership by a person. Machines that understand this could *do real things*, like searching for a house and negotiating its transfer, with the land registry guaranteeing that the title matches reality.

How it's built: [[Semantic Web Layer Cake]].
