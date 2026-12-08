**RDFa — RDF in attributes** — is a set of **attribute-level extensions to XHTML/XML** that embed RDF triples **inside the page content**. Compliant user agents can extract the triples. It fixes RDF's "separate from content" drawback ([[RDF]]).

```html
<p xmlns:dc="http://purl.org/dc/elements/1.1/"
   about="http://www.example.com/books/wikinomics">
  In his latest book <cite property="dc:title">Wikinomics</cite>,
  <span property="dc:creator">Don Tapscott</span>
  explains deep changes in technology, demographics and business.
  The book is due to be published in
  <span property="dc:date" content="2006-10-01">October 2006</span>.
</p>
```
→ three triples about `…/wikinomics`: its title, creator and date.

**Benefits:**
- **publisher independence:** each site uses its own standards;
- **data reuse:** nothing is duplicated;
- **self-containment:** the HTML and the RDF are in one document;
- **schema modularity:** attributes are reusable;
- **evolvability:** fields can be added later.

**Attributes:**
- `about`: the URI the metadata is about;
- `rel` / `rev`: relationship and reverse relationship to another resource;
- `src`, `href`, `resource`: the partner resource;
- `property`: the property for the element's content or the partner resource;
- optional: `content`, `datatype`, `typeof`.

**RDFa Lite:** a subset that reduces complexity to **five attributes**: `vocab`, `typeof`, `property`, `resource`, `prefix`. It is upward compatible with full RDFa (`w3.org/TR/rdfa-lite/`).

Info: `rdfa.info`. Used by Open Graph ([[RDF Vocabularies]]).
