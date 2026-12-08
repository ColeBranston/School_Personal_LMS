**Node.js** runs JavaScript on the server using Google's **V8** engine; its built-in classes can create a **light-weight HTTP server entirely in JavaScript**.
- Several benchmarks show it **faster than Apache** (written in C): its **asynchronous, event-driven** framework suits the nature of the Web.
- Does **not** deal with per-file access control; similar in philosophy to **Nginx**.
- **No barrier between web server and script engine** (contrast [[Web Server]]).

**Getting started:** install from `nodejs.org` (or on AWS with **nvm**, node version manager) → make a project folder and run `npm init` → write `foo.js` → run `node foo`. Docs: `nodejs.org/api`. Tutorials: "Installing Node.js on AWS"; Mosh Hamedani, "How to build a REST API with Node.js and Express".

**Basic server (slide 31):**

```javascript
var http = require('http');

http.createServer(function (req, res) {
    res.writeHead(200, {'Content-Type': 'text/plain'});
    res.end('Hello World\n');
}).listen(8080);
```

**Implementing [[REST]]:** the server must **route** each request — extract the verb, parse the URL for parameters, send the command to the right module, return the results. By hand it's nested `if`s (slide 34):

```javascript
http.createServer(function (req, res) {
  res.writeHead(200, {'Content-Type': 'text/plain'});
  if ((/^\/api/).test(req.url)) {          // starts with /api
    if (req.method == 'GET') {
      if (req.url == '/api') { res.end(r); } // get all records
      else { /* get one record */ }
    }
    if (req.method == 'PUT') { /* … */ }
  }
}).listen(8080);
```

Routing middleware makes this easy: [[Express]] (most popular), also Hapi, Crossroads, Backbone, Flatiron.

> [!tip] Git tips for Node.js
> Run `git init` in the app folder **only** if you didn't connect a GitHub repo at the start (otherwise you must add GitHub as a remote). Add a `.gitignore` with `*.log` and `node_modules`.
