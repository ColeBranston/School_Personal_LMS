**XML — Extensible Markup Language** — is a **framework for defining [[Markup Language|markup languages]]**:
- each language targets its own application domain, with its own markup tags;
- a **common set of generic tools** processes every XML document;
- it is inherently **internationalized** and **platform independent** ([[Unicode]]);
- it was developed by the **W3C** and standardized in **1998**. **XHTML** is an XML variant of HTML.

### Example: a "Recipe Markup Language"
Choose tags that match the domain's concepts: recipe, ingredient, amount… There's **no universally accepted way of naming**: what granularity of markup? what structure? **elements or attributes?**

```xml
<collection>
  <description>Recipes suggested by Jane Dow</description>
  <recipe id="r117">
    <title>Rhubarb Cobbler</title>
    <date>Wed, 14 Jun 2016</date>
    <ingredient name="diced rhubarb" amount="2.5" unit="cup"/>
    <ingredient name="sugar" amount="2" unit="tablespoon"/>
    <ingredient name="fairly ripe banana" amount="2"/>
    <ingredient name="cinnamon" amount="0.25" unit="teaspoon"/>
    <ingredient name="nutmeg" amount="1" unit="dash"/>
    <preparation>
      <step>Combine all and use as cobbler, pie, or crisp.</step>
    </preparation>
    <comment>Rhubarb Cobbler made with bananas as the main sweetener. It was delicious.</comment>
    <nutrition calories="170" fat="28%" carbohydrates="58%" protein="14%"/>
    <related ref="42">Garden Quiche is also yummy</related>
  </recipe>
  <recipe id="r118"><title>Pumpkin Pie</title> ... </recipe>
</collection>
```

**Building on the notation** (the rest of the unit):
- **define the syntax** with DTD or [[XML Schema]];
- **show it in browsers** with XPath and XSLT ([[XSL]]);
- **build an editor** with DOM, **SAX** (Simple API for XML) and XML libraries.

A browser with no stylesheet just shows the document tree (slide 13).

**Unicode in action:** Russian tag names with Japanese content are perfectly valid XML (`<Описание xml:lang="ja">第二発電機</Описание>`).

**Applications of XML**, roughly classified:
- **data-oriented** languages;
- **document-oriented** languages;
- **protocols and programming languages**;
- **hybrids**.

Examples:
- **XHTML:** `<html xmlns="http://www.w3.org/1999/xhtml">…`
- **CML** (Chemical Markup Language): a methanol `<molecule>` with atom arrays.
- **ebXML:** business-process collaborations such as `<MultiPartyCollaboration name="DropShip">`.

Slide 20 shows the whole **XML family of specifications**: XPath, XSLT, XML Schema, SOAP, RDF, SVG, MathML, XHTML…

See [[XML Tree]], [[Well-Formedness]], [[XML Namespaces]].
