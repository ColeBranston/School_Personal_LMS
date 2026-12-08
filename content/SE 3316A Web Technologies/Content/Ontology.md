An **ontology** defines the terms used to describe an **area of knowledge**:
- people, databases and applications that need to share domain information use it;
- it includes **computer-usable definitions** of the domain's basic concepts and the **relationships** among them;
- it encodes knowledge **within** a domain and knowledge that **spans** domains;
- it makes knowledge **reusable**.

The Semantic Web's ontology language is **OWL (Web Ontology Language)**, for **relationships between vocabularies**: "*Persons* in vocabulary A are the same thing as *Users* in vocabulary B"; "resources X and Y refer to the same thing". See [[Semantic Web Layer Cake]].

### How much RDF, RDFS and OWL is used today?

| Layer | Adoption |
|---|---|
| **RDF** | **yes, definitely**: the base of the pyramid and widely implemented |
| **RDF Schema** | useful for documentation and likely important in future, but you can get useful work done without it |
| **OWL** | few libraries support it; implementations are mostly research projects; for many applications **theorem-proving is irrelevant** |
