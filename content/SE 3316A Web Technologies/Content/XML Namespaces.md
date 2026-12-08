**XML namespaces** solve a problem that comes with combining languages: **element names can become ambiguous**. In a `<widget>` that embeds XHTML, is `<head>` the widget's head or XHTML's?

**The idea:** assign a **URI** to every (sub-)language, e.g. `http://www.w3.org/1999/xhtml` for XHTML 1.0, and qualify element names with it: `{http://www.w3.org/1999/xhtml}head`.

**The actual solution:** **namespace declarations bind URIs to prefixes**.
```xml
<widget type="gadget" xmlns="http://www.widget.inc">
  <head size="medium"/>
  <big><subwidget ref="gizmo"/></big>
  <info xmlns:xhtml="http://www.w3.org/TR/xhtml1">
    <xhtml:head><xhtml:title>Description of gadget</xhtml:title></xhtml:head>
    <xhtml:body><xhtml:h1>Gadget</xhtml:h1>A gadget contains a big gizmo</xhtml:body>
  </info>
</widget>
```
- **Lexical scope:** a declaration covers the containing element and all its descendants. Each element has a **namespace map** from prefixes to URIs.
- **Default namespace** (no prefix): declared with `xmlns="…"`.
- **Attribute names can be prefixed too**, e.g. `xlink:href="gizmo"` from the XLink language.

**Reserved prefixes:**
- `xmlns` is reserved for namespace declarations;
- prefixes starting with **`xml`** are reserved for future use.

> [!warning] Caveat: unprefixed attributes
> The **default namespace does not apply to unprefixed attribute names**. They belong to their element but **do not inherit its namespace**; they are in the **empty namespace**.

**Controversies:**
- **Relative URIs as namespaces:** nobody could agree, so they are now **deprecated**.
- **Does the choice of prefix matter?** Is `<a:widget xmlns:a="www.widget.org"/>` the same as `<b:widget xmlns:b="www.widget.org"/>`? In the DTD days, "no". With schemas, "yes".
- **Do unqualified attributes inherit the element's namespace?** Is `<a:widget size="big"/>` the same as `<a:widget a:size="big"/>`? A guarded **"no"**.

**Best practices:**
1. Change prefixes as rarely as possible; be consistent.
2. Choose URIs carefully: who controls the URI?
3. Identify the default namespace even if you aren't using namespaces, because documents outlive their intended lifetime.
4. Make no assumptions about URI resolution; the URI may not be retrievable or meaningful.
5. Put every namespace declaration directly in the document; don't rely on schemas to supply defaults.
