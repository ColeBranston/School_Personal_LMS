**Server-side scripting:** the URL points to a **file that contains code to generate HTML**. The server must be configured to handle the **processing directives** in that file; it runs the code, which generates HTML, and **the user only ever sees the generated HTML**.

- Files may mix plain HTML and **code blocks** inside processing directives: `<? … ?>` (PHP: `<?php … ?>`).
- Languages: PHP, ASP/ASP.NET, CFM (ColdFusion), JSP, server-side JavaScript with Node.js → [[Server-Side Scripting Languages]].

*Client-side vs server-side script execution (slide 4)*

```mermaid
sequenceDiagram
    participant B as Browser
    participant S as Web server
    Note over B,S: (a) Client script execution
    B->>S: 1 · request for JavaScript source file
    S-->>B: 2 · script.js
    Note over B: 3 · execute any JavaScript as required
    Note over B: 4 · display in browser
    Note over B,S: (b) Server script execution
    B->>S: 1 · request for PHP resource
    Note over S: 2 · PHP code in the requested resource is executed
    S-->>B: 3 · output from PHP execution
    Note over B: 4 · display in browser
```

*Server-side processing, ASP.NET or PHP (slide 7):* ① `GET /vacation.aspx` or `/vacation.php` → ② the server executes the program/script → ③ the program **outputs HTML** (and possibly JavaScript and CSS) → ④ that output is sent back in the HTTP response. In ASP.NET the page (`vacation.aspx`, with `<asp:label runat="server">` controls) is paired with code-behind (`vacation.aspx.cs`); in PHP the code is inline (`<?php echo $title; ?>`).

**Server-side scripting resources (slide 5):** the script takes inputs and produces output, and in between can reach a **database**, a **web service**, **files**, **email** and **other software**.

| Pros | Cons |
|---|---|
| integrates **large databases** and **sophisticated processing** | requires the **entire software suite** to be written in the scripting language |
| | **interfacing with existing enterprise software** can be difficult |

Compare [[Client-Side Scripting]] and [[Data Flow Models]].
