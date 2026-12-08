**RDF — Resource Description Framework** — is a specification that defines a **model for representing the world** and a **syntax for serializing and exchanging** that model.
- It is a language for **metadata about web resources**: a page's title, author and modification date; copyright and licensing; the availability schedule of a shared resource.
- It is **generalized to "things" that can't be retrieved directly** (a person, a house).
- It is meant for **meta-information that applications process**. As a common framework, it lets that information pass between applications **without loss of meaning**, using common RDF parsers and tools, even to applications other than the one it was created for.

### Concepts: triples
To say "**John Smith created** `http://www.example.org/index.html`", RDF uses:
- the **thing** being described → the **subject** (resource): the web page;
- its **property**: creator;
- the property's **value** → the **object**: John Smith.

Every fact is a **3-tuple (subject, property, object)**, also written (resource, property, value): *the subject has a property of the object*:
- Resource X has a name of "Drew".
- ISBN 1234567890 has an author of resource X.
- Resource X has a type of Person.

**Parts of an RDF graph:**
- **Resources** are identified by **URIs**, e.g. `http://example.com/person/0042`, `urn:isbn:1930110111`.
- **Literals** are primitive string values; how to interpret them is up to your application.
- **Properties** are attributes or aspects of a resource. A value can be a literal or another resource; **multiple values are allowed, and so is none**.
- **Property URIs:** properties have URIs too, because names or serial numbers don't scale. Pick a base URI (`http://amk.ca/xml/review/1.0#`) and bind it to a prefix (`rev`); the parser concatenates them, so `rev:subject` → `http://amk.ca/xml/review/1.0#subject`.

### Graph structure
Facts form a **graph**: nodes (subjects and objects) connected by arcs (properties). It is **not necessarily a tree**. It is serialized in **RDF/XML**, a tree format, by breaking the graph into several trees, or in **N3 / Turtle** (Terse RDF Triple Language).

*An RDF graph and its RDF/XML (slides 20–21)*

```mermaid
flowchart LR
    me(["http://www.w3.org/People/EM/contact#me"])
    me -- "rdf:type" --> person(["contact#Person"])
    me -- "contact#fullName" --> name["Eric Miller"]
    me -- "contact#mailbox" --> mail(["mailto:em@w3.org"])
    me -- "contact#personalTitle" --> dr["Dr."]
```

```xml
<?xml version="1.0"?>
<rdf:RDF xmlns:rdf="http://www.w3.org/1999/02/22-rdf-syntax-ns#"
         xmlns:contact="http://www.w3.org/2000/10/swap/pim/contact#">
  <contact:Person rdf:about="http://www.w3.org/People/EM/contact#me">
    <contact:fullName>Eric Miller</contact:fullName>
    <contact:mailbox rdf:resource="mailto:em@w3.org"/>
    <contact:personalTitle>Dr.</contact:personalTitle>
  </contact:Person>
</rdf:RDF>
```
Ovals = resources (URIs), rectangles = literals.

*A review graph mixing vocabularies (slide 22)*

```mermaid
flowchart TD
    rev(["http://example.com/rev1"]) -- "rev:subject" --> book(["urn:isbn:1930110111"])
    book -- "dc:publisher" --> man["Manning"]
    book -- "dc:title" --> xslt["XSLT Quickly"]
    book -- "dc:creator" --> auth(["http://example.com/author/0042"])
    auth -- "foaf:firstName" --> bob["Bob"]
    auth -- "foaf:surname" --> du["DuCharme"]
    auth -- "foaf:homepage" --> hp(["http://www.snee.com/bob/"])
    auth -- "FOAF:pastProject" --> book
```

| Advantages | Disadvantages |
|---|---|
| exists and is **strictly specified** | **RDF/XML is verbose** and tedious to read or write by hand |
| conceptually simple graph model | APIs require knowing triples, URIs and other low-level details |
| many implementations | **separate from content** (→ [[RDFa]]) |
| **decentralized**: anyone can create a vocabulary or publish data about other resources | |

**Software:** Python (rdflib, 4RDF, pyrple, cwm) · Perl (RDF::Core) · C (Redland, with SWIG bindings; libwww) · Java (Jena, Sesame) · PHP, Ruby, Prolog.

See [[RDF Vocabularies]] and [[RDF Schema]]. Primers: W3C RDF Primer · W3C RDF Tutorial · A. M. Kuchling's "Introduction to RDF".
