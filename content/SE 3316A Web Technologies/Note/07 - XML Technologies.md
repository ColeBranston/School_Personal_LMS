---
source: webtech-2025-07-xml.pdf
tags: [SE3316A, WebTechnologies, XML]
---

# XML Technologies

The through-line: XML is a framework for making your own markup language. A document is a tree; namespaces keep combined languages apart; schemas formally define a language so that tools can validate it; XSL turns XML into anything else.

> [!info]- Slide index — where each section comes from
> ★ = starred in the deck · 📊 = diagram rebuilt in Mermaid
>
> | Section of this note | Slides in the deck |
> |---|---|
> | *Objectives* | 2 Objectives |
> | **The XML Data Model** | |
> | ⤷ `XML` | 3 What is XML? ★ · 4 Recipes in XML ★ · 5–6 Example (1/2), (2/2) · 7 Building on the XML Notation ★ · 13 Browsing XML (without XSLT) · 14 Unicode: Russian Tags with Japanese Content · 16 Applications of XML · 17 Example: XHTML · 18 Example: CML · 19 Example: ebXML · 20 The XML family of specifications |
> | ⤷ `XML Tree` | 8 XML Trees ★ 📊 · 9 An Analogy: File Systems · 10 Tree View of the XML Recipes ★ · 11 Nodes in XML Trees ★ · 12 Textual Representation ★ |
> | ⤷ `Well-Formedness` | 15 Well-formedness ★ |
> | **Namespaces** | |
> | ⤷ `XML Namespaces` | 21 XML Namespaces · 22 The Idea · 23 The Actual Solution · 24 Widgets with Namespaces · 25 Default Namespace · 26 Reserved Namespace Prefixes · 27 Namespaces in Attributes · 28 Namespace Controversies · 29 Namespace Best Practices |
> | **Schemas** | |
> | ⤷ `XML Schema` | 30 XML Schema – Motivation ★ · 31 XML Languages ★ · 32 Validation with Schema ★ 📊 · 33 Why use Schemas? ★ · 34–35 Schema Example (1/3) · 36 Schema Example (2/3) · 37 Schema Example (3/3) · 38 Connecting Schemas and Instances · 39 Alternatives to XMLSchema |
> | **Stylesheets** | |
> | ⤷ `XSL` | 40 XML Stylesheet Language (XSL) ★ 📊 · 41 XSLT · 42 XSLT Tools · 43 XSLT References · 44 What is XSL for? ★ · 45–46 XSL Use Scenarios ★ 📊 · 47 XSL Architecture Notes |

**Objectives (slide 2):**
- the XML data model and its textual representation;
- namespaces;
- selecting elements with **XPath**;
- an overview of schemas;
- XSL;
- writing programs that manipulate XML.

> [!note] Coverage
> The deck lists XPath and programming with XML (DOM, SAX) as objectives but has no slides on them beyond mentions. Check the lecture recording or the textbook (Møller et al.) for those.

## The XML Data Model

![[XML]]

![[XML Tree]]

![[Well-Formedness]]

## Namespaces

![[XML Namespaces]]

## Schemas

![[XML Schema]]

## Stylesheets

![[XSL]]

## Notes to Self

- Work out slide 9's wildcard question (`/home/*/*/Hello.*`); the answer is in [[XML Tree]].
- Know the **six node types** and their textual forms, the **well-formedness rules** and the **five predefined entities**.
- Know that the **default namespace doesn't apply to unprefixed attributes**.
- Be able to read the business-card schema: what's required, what's optional, and in what order.
- Answer slide 7's questions: what do we gain by formally defining our language? What are the roles of XPath and XSLT?
