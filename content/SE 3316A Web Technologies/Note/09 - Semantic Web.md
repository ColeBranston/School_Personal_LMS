---
source: webtech-2025-09-semantic-web.pdf
tags: [SE3316A, WebTechnologies, SemanticWeb, RDF]
---

# Semantic Web

The through-line: XML gives data tags, but not meaning that machines share. The Semantic Web adds layers: **RDF** for facts as triples, **RDF Schema** for vocabularies, and **OWL** for mappings between vocabularies. Only the bottom layers are widely used.

> [!info]- Slide index — where each section comes from
> ★ = starred in the deck · 📊 = diagram rebuilt in Mermaid
>
> | Section of this note | Slides in the deck |
> |---|---|
> | *Web resources* | 2 Web Resources |
> | **The Idea** | |
> | ⤷ `Semantic Web` | 3 Semantic Web ★ · 4 Need for Semantic Web · 5 Can't we just use XML? · 6 XML helps · 7 XML ≠ machine-accessible meaning · 8 Schemas take a step in the right direction · 9 Others use different schemas · 10 The "semantics" isn't there · 11 Knowledge Representation provides "external" referents · 12 Which is what the web was meant to be! |
> | ⤷ `Semantic Web Layer Cake` | 13 Web Semantics ★ 📊 · 14 Layers: A Closer Look ★ · 39, 44 *(repeats of slide 14)* |
> | **RDF** | |
> | ⤷ `RDF` | 15 Resource Description Framework · 16 RDF Overview · 17 RDF Concepts · 18 RDF Specifics · 19 Representing Graph Structure · 20 An RDF Graph 📊 · 21 RDF Representation · 22 RDF Example 📊 · 23 Resources · 24 Literals · 25 Properties · 26 Property URIs · 31 RDF Advantages · 32 RDF Disadvantages · 33 Available RDF Software |
> | ⤷ `RDF Vocabularies` | 27 RDF Vocabularies · 28 Dublin Core Metadata Initiative · 29 Dublin Core Example · 30 RSS: RDF Site Summary · 38 Other Vocabularies |
> | ⤷ `RDFa` | 34 RDF in Attributes – RDFa (Example) · 35 RDFa – RDF in Attributes ★ · 36 RDFa Attributes · 37 RDFa Lite |
> | **Above RDF** | |
> | ⤷ `RDF Schema` | 40 RDF Schema: Defining Vocabularies · 41 RDF Schema Example · 42 RDF Schema: Graph 📊 · 43 RDF Schema Vs OOP Languages |
> | ⤷ `Ontology` | 45 What is an Ontology · 46 How much RDF, RDFS and OWL |

## The Idea

![[Semantic Web]]

![[Semantic Web Layer Cake]]

## RDF

![[RDF]]

![[RDF Vocabularies]]

![[RDFa]]

## Above RDF

![[RDF Schema]]

![[Ontology]]

## Notes to Self

- **Starred:** the definition (slide 3), the **layer cake** and its three layers (13–14), and **RDFa** (35).
- Be able to write a fact as a **(subject, property, object)** triple, and to read the Eric Miller RDF/XML as a graph.
- Know the **15 Dublin Core terms** and which vocabulary describes what (DC, FOAF, DOAP, RSS, Open Graph, Schema.org).
- **Resources:** W3C RDF Primer (`w3.org/TR/rdf-primer/`) · W3C RDF Tutorial · A. M. Kuchling's "Introduction to RDF" talk (`amk.ca/talks/2004-12-02/`).
