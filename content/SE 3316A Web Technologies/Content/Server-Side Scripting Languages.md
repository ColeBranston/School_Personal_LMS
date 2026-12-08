**Server-side scripting languages** — the code a server runs to generate a response ([[Server-Side Scripting]]).

| Language | Notes |
|---|---|
| **PHP** (Personal Home Page) | most widespread scripting language; early versions not secure; dynamically typed |
| **ASP.NET** | current Active Server Pages on .NET; any .NET language; Linux support added later (may be incomplete) |
| **JSP** (Java Server Pages) | originally from Sun; large enterprise applications (intranet) |
| **Node.js** | JavaScript on Google's **V8** engine; has its **own web server** with fast async operations — "new hotness" ([[Node.js]]) |
| **Perl** | Unix scripting language; gave rise to **CGI**, the precursor to server-side processing |
| **Python** | general-purpose; frameworks like **Django** and **Pyramid** |
| **ASP** (original, Microsoft) | VBScript — old, slow |
| **CFM** | ColdFusion Markup Language |

**Market position (W3Techs, Oct 2017, slide 10):** **PHP** is used by by far the most sites but mostly low-to-medium-traffic ones; **Java** and **JavaScript** sit with fewer but **high-traffic** sites; ASP.NET and ColdFusion in between.

**PHP example (slide 16)** — the page counts 0–9:

```php
<html>
<head><title>PHP Example</title></head>
<body>
  <h1>Counting with PHP</h1>
  <?php for ($i=0; $i<10; $i++) echo $i; ?>
</body>
</html>
```

The browser receives only `<h1>Counting with PHP</h1>0123456789`. To learn PHP: W3Schools tutorial, `w3schools.com/php/`.
