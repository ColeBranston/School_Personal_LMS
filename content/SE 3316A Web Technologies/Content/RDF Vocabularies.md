**RDF vocabularies** are shared sets of classes and properties, each under a namespace.

| Vocabulary | Describes | Namespace | Key terms |
|---|---|---|---|
| **DC** (Dublin Core) | document-like objects | `http://purl.org/dc/elements/1.1/` | title, creator, publisher, subject, identifier… |
| **FOAF** (Friend of a Friend) | **people** | `http://xmlns.com/foaf/0.1/` | class Person · name, interest, mbox, schoolHomepage, workplaceHomepage |
| **DOAP** (Description of a Project) | **open-source projects** | `http://usefulinc.com/ns/doap#` | classes Project, Repository · name, homepage, mailing-list, license, maintainer |
| **RSS** (RDF Site Summary) | web content | — | see below |

### Dublin Core Metadata Initiative
Developed in **1995** at the Metadata Workshop in **Dublin, Ohio**. It provides a **minimal** set of descriptive elements for describing and **automatically indexing** document-like networked objects; it is meant for **web crawlers** and kept simple. It has **15 terms**: title, creator, subject, description, publisher, contributor, date, type, format, identifier, source, language, relation, coverage, rights.

```xml
<rdf:RDF xmlns:rdf="http://www.w3.org/1999/02/22-rdf-syntax-ns#"
         xmlns:dc="http://purl.org/dc/elements/1.1/">
  <rdf:Description rdf:about="http://www.dlib.org">
    <dc:title>D-Lib Program - Research in Digital Libraries</dc:title>
    <dc:publisher>Corporation For National Research Initiatives</dc:publisher>
    <dc:date>1995-01-07</dc:date>
    <dc:subject>
      <rdf:Bag>
        <rdf:li>Research; statistical methods</rdf:li>
        <rdf:li>Education, research, related topics</rdf:li>
        <rdf:li>Library use Studies</rdf:li>
      </rdf:Bag>
    </dc:subject>
    <dc:type>World Wide Web Home Page</dc:type>
    <dc:format>text/html</dc:format>
    <dc:language>en</dc:language>
  </rdf:Description>
</rdf:RDF>
```
(`rdf:Bag` holds an unordered set of values.)

### RSS — RDF Site Summary ("Really Simple Syndication")
An RDF vocabulary for web content and the **most popular RDF application**. It has three modules:
- **Dublin Core**;
- **Syndication** (updatePeriod, updateFrequency, updateBase);
- **Content** (encoded, item, items, format, encoding).

### Other vocabularies
- **Open Graph** (`ogp.me`, Facebook): syntax based on [[RDFa]]; **4 required properties** (title, type, image, url) and **7 optional**; some properties have structured sub-properties.
- **Schema.org** (Google, Yahoo and Microsoft): syntax based on **Microdata**; covers more than Open Graph; maps easily to RDFa Lite; can also use **JSON-LD**.
