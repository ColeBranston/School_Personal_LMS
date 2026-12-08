The **Semantic Web layer cake** (Berners-Lee 1999; Swartz–Hendler 2001) stacks the technologies, each building on the ones below.

*Slide 13*

```mermaid
flowchart BT
    U["Unicode"] --- X["XML + NS + xmlschema"]
    URI["URI"] --- X
    X --> R["RDF + rdfschema"]
    R --> O["Ontology vocabulary"]
    O --> L["Logic"]
    L --> P["Proof"]
    P --> T["Trust"]
    DS["Digital Signature<br>(alongside RDF … Proof)"] -.- R
    DS -.- P
```

On the slide, a **"we are still here"** arrow covers roughly **Unicode/URI up to Ontology vocabulary**: logic, proof and trust are still future work. Self-describing documents and data climb the steps on the left.

**The three layers in use, bottom-up:**

| Layer | Role | Example statement |
|---|---|---|
| **[[RDF]]** | **assertions of facts** | "Resource X is named *Drew*." |
| **[[RDF Schema]]** | **vocabulary definitions** | "There is a class called *Person*. Resource X is an instance of *Person*." |
| **OWL** ([[Ontology]]) | **relationships between vocabularies** | "*Persons* in vocabulary A are the same thing as *Users* in vocabulary B." "Resources X and Y refer to the same thing." |
