**XSL — XML Stylesheet Language.** XML separates content from presentation format, and **XSL defines the presentation format**. It has three parts:
- **XSLT:** a language for **transforming** XML;
- **XSL-FO:** an XML vocabulary for **formatting semantics** (lower-level and more detailed than HTML + CSS);
- **XPath:** for accessing and referring to **parts** of XML documents.

```mermaid
flowchart LR
    SS["XSLT stylesheet"] --> P["XSLT processor"]
    D["XML document"] --> P
    P --> T["transformed document<br>XML / HTML / text"]
```

### XSLT
- An XSLT stylesheet is itself **an XML document** that defines a transformation from one class of XML documents into another.
- It is **declarative**: **pattern matching** + **templates**.
- It was designed with XSL-FO as the target, but it is useful in general. It is not intended as a fully general-purpose XML transformation language.
- **Tools:** it runs on the client (browsers) or on the server (Apache Xalan), either as pre-processing or on the fly. Today the usual target is **XHTML**. XSLT is widely implemented; XSL-FO isn't yet.

### What XSL is for
1. **Decoupling presentation (XSL) from data (XML).** One document can look different under different stylesheets. *"XSL is to XML as CSS is to HTML."*
2. **Translating between XML formats (XSLT).** A document from application A can be **repurposed** for application B with stylesheets instead of hand-coded converters.

*Use scenarios (slides 45–46)*

```mermaid
flowchart LR
    X["XML document"] -- "XSL" --> FO["XML + FO presentation<br>(XSL renderer)"]
    X -- "XSL" --> H["HTML presentation<br>(web browser)"]
    A["Application A<br>XML format A"] -- "XSLT with A→B stylesheets" --> B["Application B<br>XML format B"]
```

**Architecture notes:**
- A stylesheet can transform or present **any instance** of the document type it was written for, but it **need not be explicitly tied to a DTD**.
- There can be **many stylesheets** for one document type: multiple presentations and multiple transformations.

**References:**
- W3C: `w3.org/Style/XSL/`
- tutorials: `xfront.com/xsl.html`, Café con Leche (cafeconleche.org)
- programmer resources: `xslt.com`
