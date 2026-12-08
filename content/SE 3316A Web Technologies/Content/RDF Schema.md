**RDF Schema (RDFS)** is a **data-modelling vocabulary** for defining the vocabularies that RDF statements use. [[RDF]] lets you make statements but can't itself define **classes** of resources or the **names of properties** they use; RDFS does.
- It is written in RDF syntax.
- Namespace: `http://www.w3.org/2000/01/rdf-schema#`, usually prefixed **`rdfs:`**.

**Example (slides 41–42):** some resources (pages, articles, books) are **reviews** of other resources, which implies a **Review class**. A review has one or more **subjects**, the items being reviewed, which implies a **subject property**.

```mermaid
flowchart LR
    r(["http://example.com/rev1"]) -- "rdf:type" --> rv(["rev:review"])
    r -- "rev:subject" --> b(["urn:isbn:1930110111"])
    rs(["rev:subject"]) -- "rdf:type" --> p(["rdfs:Property"])
    rv -- "rdf:type" --> c(["rdfs:Class"])
    p -- "rdf:type" --> c
```

*On the slide, the `rev:subject` arc itself is typed `rdfs:Property`; the sketch draws that as a separate `rev:subject` node.*

**RDF Schema vs OOP languages:**
- The type system is **similar** to OOP's (classes, instances).
- RDFS **property descriptions are global**, whereas an attribute in an OOP class is **local** to that class.
- RDFS is mostly **descriptive**; OOP languages are **prescriptive**.

Above it: [[Ontology]].
