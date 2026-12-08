**Motivation:** the Recipe Markup Language's syntax has only been described informally. How can tools check that a document is a syntactically correct, and therefore meaningful, Recipe document, without writing a special validator for every language?

**Definitions:**
- **XML language:** a set of XML documents with some semantics.
- **Schema:** a **formal definition of the syntax** of an XML language.
- **Schema language:** a notation for writing schemas.

*Validation with a schema (slide 32)*

```mermaid
flowchart TD
    I["instance document"] --> P["schema processor"]
    S["schema"] --> P
    P -- "valid" --> N["normalized instance document"]
    P -- "invalid" --> E["error message"]
```

**Why use schemas?**
- They are **formal but human-readable** descriptions.
- They define the **terms**, the **rules** for using them, and how a class of documents is **structured**.
- **Validation is done by existing schema processors**, so there is no custom tool to write.

### Example: a business card
Instance document, using a prefix:
```xml
<b:card xmlns:b="http://businesscard.org">
  <b:name>John Doe</b:name>
  <b:title>CEO, Widget Inc.</b:title>
  <b:email>john.doe@widget.com</b:email>
  <b:phone>(202) 555-1414</b:phone>
  <b:logo b:uri="widget.gif"/>
</b:card>
```
(The same document can use a default namespace instead: `<card xmlns="http://businesscard.org">`.)

Schema:
```xml
<schema xmlns="http://www.w3.org/2001/XMLSchema"
        xmlns:b="http://businesscard.org"
        targetNamespace="http://businesscard.org">
  <element name="card"  type="b:card_type"/>
  <element name="name"  type="string"/>
  <element name="title" type="string"/>
  <element name="email" type="string"/>
  <element name="phone" type="string"/>
  <element name="logo"  type="b:logo_type"/>
  <attribute name="uri" type="anyURI"/>

  <complexType name="card_type">
    <sequence>
      <element ref="b:name"/>
      <element ref="b:title"/>
      <element ref="b:email"/>
      <element ref="b:phone" minOccurs="0"/>
      <element ref="b:logo"  minOccurs="0"/>
    </sequence>
  </complexType>
  <complexType name="logo_type">
    <attribute ref="b:uri" use="required"/>
  </complexType>
</schema>
```
- `sequence` fixes the order of the children.
- `minOccurs="0"` makes **phone** and **logo** optional.
- A logo **must** have a `uri` attribute (`use="required"`).

**Connecting a schema to an instance:**
```xml
<b:card xmlns:b="http://businesscard.org"
        xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
        xsi:schemaLocation="http://businesscard.org business_card.xsd"> …
```

**Alternatives to XML Schema:**
- **DTD**, the older schema language;
- **RELAX NG** (REgular LAnguage for XML, Next Generation), the OASIS + ISO competitor, `relaxng.org`;
- **DSD 2.0** (Document Structure Description), designed by Møller et al., `brics.dk/DSD`.

See [[Well-Formedness]].
