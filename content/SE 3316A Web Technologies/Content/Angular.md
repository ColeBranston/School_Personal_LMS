**Angular** is a front-end JavaScript **framework**, written in **TypeScript**.

**The problem it solves:** a web app needs client-side code for the UI and server-side code for the database, often joined by a [[REST]] API that the client calls with `fetch()` (older: XHR). Plain client-side JavaScript means writing a lot of code to keep server data and HTML elements in sync: updating the DOM from server data (one-way, server → client), updating server data from user actions (one-way, client → server), or both (two-way).

**Angular to the rescue:**
- **Extends HTML with extra markup** — **view templates** hold parts of the DOM; **component classes** manage the templates.
- **Data binding with the DOM:**
  - one-way: **component ⇒ DOM**
  - one-way: **DOM events ⇒ component**
  - two-way: **DOM ⇔ model** (the MVC pattern)

**Writing Angular apps:**
1. Compose HTML **templates** with Angular markup.
2. Write **component** classes to manage the templates.
3. Put application logic in **services**.
4. Package components and services in **modules**.
5. Launch the app by **bootstrapping the root module**.

Angular then takes over: it presents the app in the browser and responds to user interaction. Reference: `angular.dev`.

*Angular architecture (slide 9)*

```mermaid
flowchart LR
    T["Template<br>&lt; &gt;"] -- "event binding" --> C["Component<br>{ }"]
    C -- "property binding" --> T
    D["Directive { }<br>+ metadata"] -.-> T
    subgraph INJ["Injector"]
        S["Service { }"]
    end
    S -.-> C
    M["Metadata"] -.- C
    MOD["Modules:<br>component, service, value, function"]
```

**The detailed architecture:** modules · components · templates, directives and data binding · services and dependency injection · routing. See [[Angular Components and Services]].

**Required tools:**
- A **local development environment** is essential, because AWS can be very slow at transpiling. Use git push/pull to keep the local and AWS copies in sync.
- **Node.js v20** (current LTS).
- **VS Code** (good TypeScript support and git integration), with **TypeScript v5.4 or above**.

**Study plan (angular.dev):** read the **Essentials** under Docs → follow the **Tutorial** → use the **In-depth guides** as needed → start the **front-end of Lab 4** → read `angular.dev/guide/http` for talking to the back-end.

Alternatives: [[Front-End Frameworks]].
