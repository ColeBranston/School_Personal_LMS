**Combining front-end and back-end:** frameworks like Angular and Ember need a server endpoint to update the view, called the **dev server**. The back-end API needs its own endpoint. That means **two servers on different ports on the same host**:
- URLs must now include port numbers;
- requests become **cross-origin**, which requires the **CORS** (Cross-Origin Resource Sharing) mechanism.

There are two approaches.

### 1 · Two servers with a proxy (development)

```mermaid
flowchart LR
    B(["browser"]) --> F["example.com, port 80<br>Angular server"]
    F --> Q{"path starts<br>with /api?"}
    Q -- "yes" --> P["Proxy"] --> R["REST server<br>example.com:3000"]
    Q -- "no" --> A["Angular app"]
```

- E.g. the front-end at `example.com:4200` and the back-end at `example.com:3000`.
- Following angular-cli's "Proxy to Backend": create `proxy.conf.json`, then add `--proxy-config` to `ng serve`.
- Both sides must use the **same path prefix** (`:4200/foo` → `:3000/foo`). If the prefixes differ, use **URL rewriting**. If the back-end is on a different server, set **`changeOrigin`**.
- **Not suitable for production.** *Why?* The dev server isn't built for real traffic or security, and production shouldn't run two servers just to make the browser happy.

### 2 · One server with routing (production)

```mermaid
flowchart LR
    B(["browser"]) --> S["one server, port 80"]
    S --> Q{"path starts<br>with /api?"}
    Q -- "yes" --> R["REST module"]
    Q -- "no" --> A["Angular module<br>(static build files)"]
```

- The back-end server has a **static route** to the built front-end (in [[Express]], `express.static`).
- **Not suitable during development.** *Why?* You would have to rebuild the front-end after every change, so you lose the dev server's live reload.

> [!warning] Never hard-code network endpoints
> Don't write `fetch("http://localhost:3000/api")`. *Why?* It breaks as soon as the app runs anywhere else: on AWS, on another port, or behind a proxy. Use relative URLs like `/api/...` and let the proxy or router resolve them.
