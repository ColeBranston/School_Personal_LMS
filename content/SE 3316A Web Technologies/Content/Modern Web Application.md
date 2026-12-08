A **modern web application** splits into:
- **Front-end** — HTML + CSS + JavaScript for structure, presentation and interaction; talks to the server **asynchronously**; frameworks like [[Angular]] / [[React]] simplify coding and back-end interaction.
- **Back-end** — scripts implement a **server-side interface (web API)** and connect to databases and other enterprise software to carry it out.

*Slide 20*

```mermaid
flowchart LR
    subgraph C["Client"]
        hc["HTML + CSS"] --- dom["DOM"]
        js["JavaScript"]
    end
    subgraph S["Server"]
        fe["Front-end framework server<br>(Angular)"]
        api["Back-end API server<br>(Node.js)"]
    end
    fe -- "requests 1 … n: the app's files" --> C
    js <-- "request n+1 …: API calls" --> api
```

**Why not just forms?** Classic interactivity sends **form data** by GET or POST and does all processing on the server — sluggish (network latency) and heavy on the server. The solution is client-side scripting with **efficient formats like JSON or XML**, which reduce both transmission and packing/unpacking costs ([[AJAX]]).

**Web content types:**
- *For humans:* static pages · server-side scripts · web applications (web interface to software) · client-side scripts (JavaScript, AJAX)
- *For machines:* [[Web Services]] · web applications?
