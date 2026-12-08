**JavaScript promises** let asynchronous code wait until work is done. Asynchronous method calls **return without waiting**; instead they return a **Promise** object:
- `.then()` — actions when the promise is **fulfilled**;
- `.catch()` — actions when it is **rejected**.

| State | Meaning |
|---|---|
| **pending** | not fulfilled or rejected yet |
| **fulfilled** | the action succeeded |
| **rejected** | the action failed |
| **settled** | fulfilled or rejected |

```mermaid
stateDiagram-v2
    [*] --> Pending
    Pending --> Fulfilled : success → .then()
    Pending --> Rejected : failure → .catch()
    Fulfilled --> [*]
    Rejected --> [*]
```

**Promises vs events:**
- *Like events:* `.then()` fires on the "fulfilled" event, `.catch()` on "rejected".
- *Unlike events:* a promise **succeeds or fails only once** and can't switch between them; and if it settles **before** a handler is added, the handler **still runs** when added.

**`async`/`await` vs `.then()` (slide 54):** `await` pauses an `async` function until a promise settles, so asynchronous code reads like sequential code; errors are caught with `try`/`catch` instead of `.catch()`.

```javascript
// .then() style
fetch('/api/parts').then(r => r.json()).then(data => show(data)).catch(err => fail(err));

// async/await style
async function load() {
  try { const r = await fetch('/api/parts'); show(await r.json()); }
  catch (err) { fail(err); }
}
```

> [!note] Slide 54
> In the PDF, slide 54 has only its title, so the comparison was probably a video in the lecture. The example above shows the standard equivalence.

Reading: Google, "JavaScript Promises: an Introduction" · MDN, "Using Fetch". Used by [[AJAX]].
