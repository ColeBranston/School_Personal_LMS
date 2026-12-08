**Express** is routing **middleware** for [[Node.js]]: it parses the URL and lets you add handlers for HTTP requests. Docs: `expressjs.com`. Test a REST API with **Insomnia** (Postman is no longer available for Chrome).

**Setup:** create a folder → `npm init` (creates `package.json`) → `npm install express --save` (installs a local copy and adds it to `package.json`).

**Routing (slide 38):**
```javascript
const express = require('express');  // load express
const app = express();                // create the app

app.get('/api', (req, res) => { res.send('Got a GET request for /api'); });
app.post('/api', (req, res) => { res.send('Got a POST request for /api'); });

app.listen(8080, () => { console.log('Listening on port 8080'); });
```

**Serving static files (slide 39):**
```javascript
app.use('/public', express.static('mystaticfiles')); // files at URL /public
app.use('/', express.static('mystaticfiles'));       // or at the root URL
```

**Parameterized URLs (slide 40):** `:name` captures a segment into `req.params`.
```javascript
app.get('/api/:id', (req, res) => { res.send('GET with ' + req.params.id); });
app.put('/api/:part_id', (req, res) => { res.send('PUT with ' + req.params.part_id); });
```

**Chainable routes (slide 41):**
```javascript
app.route('/api')
  .get((req, res) => { res.send('GET /api'); })
  .post((req, res) => { res.send('POST /api'); })
  .put((req, res) => { res.send('PUT /api'); });
```

**`express.Router` (slide 42)** — a mountable set of routes plus middleware:
```javascript
const router = express.Router();
router.use((req, res, next) => {  // runs for all routes
  console.log('Time: ', Date.now());
  next();                          // keep going
});
router.get('/', (req, res) => { res.send('GET /api'); });
router.post('/', (req, res) => { res.send('POST /api'); });
app.use('/api', router);           // mount the routes at /api
app.listen(8080);
```

> [!warning] Slide typos
> The slides' `listen` callbacks are missing a `)` (`console.log('…'}`) and slide 39 uses a curly quote in `'mystaticfiles'` and `app` without creating it. The code above is corrected.
