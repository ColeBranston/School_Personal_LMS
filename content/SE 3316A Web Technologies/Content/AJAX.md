**JavaScript** was introduced by Netscape in 1996, an implementation of the standardized scripting language **ECMAScript** (latest: ECMAScript-262, 15th edition, June 2024). It became far more central to web development in the mid-2000s once it could interact with the [[Document Object Model]] and use **AJAX**.

**Without JavaScript**, every change to the page means a full HTTP round trip and a full page reload:

```mermaid
sequenceDiagram
    participant Browser
    participant Server as Web Server
    Browser->>Server: ① GET /form.php
    Server-->>Browser: ② Requested page is returned
    Note over Browser: ③ User selects country, then clicks Update
    Browser->>Server: ④ GET /form.php?country=canada
    Server-->>Browser: ⑤ Requested page (with updated form) is returned
    Note over Browser: ⑥ User continues with form, perhaps triggering other requests
```

**AJAX** — Asynchronous JavaScript And XML — is both an acronym and a general term for making **asynchronous data requests** from the browser: the page fetches data in the background instead of reloading the whole document, which is what lets a page update without a full page load.

```mermaid
sequenceDiagram
    participant Browser
    participant Server as Web Server
    Browser->>Server: ① Request
    Server-->>Browser: ② Response
    Note over Browser: ③ Browser blanks the window, then...
    Note over Browser: ④ ...renders the just-received HTML
    Note over Browser: ⑤ User clicks update button
    Browser->>Server: ⑥ Via JavaScript, async request for data
    Server-->>Browser: ⑦ Browser returns XML, JSON, or some other data
    Note over Browser: ⑧ Via JavaScript, dynamically updates the window — no reload
```

**Unit 5 additions — the technologies in AJAX:**
- **HTML and CSS** for markup and styling.
- **The DOM**, accessed with JavaScript, to display and interact with information dynamically.
- **A way to exchange data asynchronously** — the **Fetch API** (recommended, uses [[JavaScript Promises]]); older and clunkier: **XMLHttpRequest (XHR)**, IFrames, dynamic `<script>` tags. Not all browsers support every method.
- **A data format** — **JSON**, XML, pre-formatted HTML or plain text.

*Building an application with AJAX (slide 47)*

```mermaid
sequenceDiagram
    participant UI as User interface
    participant JS as JavaScript
    participant API as Web API provider
    participant DB as Database / external service
    UI->>JS: 1 · call (user event)
    JS->>API: 2 · HTTP request via fetch(URL)
    API->>DB: query
    DB-->>API: data
    API-->>JS: 3 · HTTP response (JSON/XML), fetch promise fulfilled
    JS->>UI: 4 · DOM modifications
```

**With `fetch()` (slide 51):**
```javascript
fetch("/api/parts/042?property=name")
  .then(function(response) { /* process server data, modify the DOM */ })
  .catch(function(error)   { /* handle errors */ });
```

**With XHR (slide 52)** — the older way:
```javascript
var ajaxRequest = new XMLHttpRequest();          // not in IE6 and older
if (ajaxRequest) {
  ajaxRequest.onreadystatechange = ajaxResponse;  // called on each state change
  ajaxRequest.open("GET", "search.php?query=Bob");
  ajaxRequest.send(null);
}
function ajaxResponse() {
  if (ajaxRequest.readyState != 4) { return; }    // 4 = done
  if (ajaxRequest.status == 200) { /* process data */ }
  else { alert("Request failed: " + ajaxRequest.statusText); }
}
```

**Advanced `fetch()` with a `Request` object (slide 53):**
```javascript
var request = new Request('http://example.com/api/parts', {
  method: 'POST',
  body: JSON.stringify({ name: 'Nut', colour: 'Red' }),
  headers: new Headers({ 'Content-Type': 'application/json' })
});
fetch(request)
  .then(resp => { /* handle response */ })
  .catch(err => { /* handle errors */ });
```
*(The slide passes a plain object as `body`; a real JSON body must be `JSON.stringify`'d.)*

References: MDN "Using Fetch" · scotch.io Fetch tutorial · `davidwalsh.name/fetch`.
