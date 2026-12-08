In the **multi-tier** (layered) [[Architectural Style|architectural style]], subsystems are organized in a hierarchy based on their dependencies. The bottom tier is the most independent, and each tier can access the tier(s) below it.
- **Closed architecture**: a layer can only use the layer **directly** below it.
- **Open architecture**: a layer can use the services of **any** layer below it.

**Three-tier** style:
- **Interface layer**: all boundary objects that deal with the user (windows, forms, web pages, …).
- **Application logic layer**: all control and entity objects; does the processing, rule checking and notification.
- **Storage layer**: stores, retrieves and queries persistent objects.

**Four-tier** style: a three-tier architecture whose Interface layer is split into a **Client** layer and a **Presentation Server** layer.

*Three-tier vs. four-tier, with example objects in each layer. Figures 6-22 and 6-23 (slide 33)*

```mermaid
flowchart LR
    subgraph three["Three-tier"]
        direction TB
        i3["Interface<br>e.g. Form"] --> a3["Application Logic<br>e.g. Connection"] --> s3["Storage<br>e.g. Query"]
    end
    subgraph four["Four-tier"]
        direction TB
        pc["Presentation Client<br>e.g. WebBrowser"] --> ps["Presentation Server<br>e.g. Form"] --> a4["Application Logic<br>e.g. Connection"] --> s4["Storage<br>e.g. Query"]
    end
```

### Design goals: what it buys, what it costs

| Helps | Costs |
|---|---|
| **Maintainability**: a change stays inside one layer (e.g. swapping the database) | **Performance**: every request passes through each layer; closed designs add hops |
| **Portability and reuse**: a new interface (web → mobile) reuses the same application logic | **Change ripple**: a feature that adds a new field touches every layer |
| **Security**: in a closed design, the interface can never reach the database directly | **Open vs. closed**: open is faster but couples upper layers to lower ones |
| **Scalability**: physical tiers run on separate machines and scale independently | |

> [!tip] Choose it when…
> the system splits cleanly into user interface, business rules and stored data, and each changes at its own pace.

**Practical examples:** a three-tier web app (React front end, a Spring or Node API, PostgreSQL) · the network stack (application, transport, network, link: a closed layered design) · four-tier banking (browser, web server, application server, database)

### Worked example: "Place order" in an online bookstore (slides 35–39)

| Tier | What it does | Only this tier changes when… |
|---|---|---|
| **Interface** | Checkout page: collects input and checks its format | …you add a mobile app |
| **Application logic** | `OrderService`: checks stock, computes total and tax | …a new discount rule is added |
| **Storage** | Orders and Inventory tables, updated in one transaction | …you move to a cloud database |

> [!question] In-class activity: place it in the right tier (5 min)
> 1. For a three-tier course-registration system, place each task in a tier: check prerequisites · show the timetable grid · store enrolments · check an email's format · send a waitlist notice.
> 2. A report page is slow. Should it read the database directly (open) or go through the logic tier (closed)?
> 3. Defend your answer with two design goals.
>
> **Discuss:** If the report page reads the database directly, what breaks when the enrolment rules change?
