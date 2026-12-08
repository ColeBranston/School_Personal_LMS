**Input sanitization** — restricting input data to prevent **injection attacks**. **User data is untrusted: handle it like toxic waste** (slide 57).

**Why?** Injection attacks use input data to inject malicious code: **SQL injection**, **cross-site scripting (XSS)** — the primary cause of websites being hacked (84 % due to XSS per Symantec, 2007). *xkcd 327 "Little Bobby Tables": a student named `Robert'); DROP TABLE Students;--`.*
- *Scenario:* a user enters their name on the front-end → it's stored in the back-end database → it's sent back to the front-end for display.
- *Attack:* a malicious user enters **JavaScript instead of a name**, and it is "injected" back onto every front-end that displays it.

**What?** Multiple layers of defence. Rule of thumb:
- ✅ **Accept known good** (reject-by-default): any input that doesn't match a known-good pattern is rejected.
- ❌ Avoid **reject known bad** (accept-by-default).
- Treat external data as **"toxic"** and track it carefully.

**Where?** **On the server.** Client-side validation only simplifies and reduces server work — it is **easily bypassed** (disable JavaScript, edit the page, or send the HTTP request directly with curl/Insomnia).

**How?**
- **During ingress**, accept only:
  1. **correct type** — numeric (easy), text (hard), markup (harder: it can itself contain code);
  2. **correct length** — limit and truncate, always (easy);
  3. **correct range** — limit and reject (easy for numbers).
- **During egress:** display with `createTextNode()` so the browser treats it as **text, not markup** (never `innerHTML`).

See [[Form Validation (JavaScript)]].
