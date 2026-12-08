**REST — REpresentational State Transfer** — is a **design pattern, not a standard**:
- **URLs are nouns** — each URL represents a concept or resource.
- **Four verbs for every noun** ([[HTTP Verbs]], [[Safe and Idempotent Methods]]):

| Verb | Meaning | Property |
|---|---|---|
| **PUT** | create with a given ID, or replace | idempotent |
| **GET** | retrieve | safe |
| **POST** | update, or create with a new ID | neither safe nor idempotent |
| **DELETE** | delete | idempotent |
| **PATCH** (standardized 2010) | partial update; may replace POST for updates | neither |

**Parts database example:**

| Action | Request |
|---|---|
| create part 042 | `PUT http://example.com/parts/042` |
| return part 042 | `GET http://example.com/parts/042` |
| update part 042 | `POST http://example.com/parts/042` |
| delete part 042 | `DELETE http://example.com/parts/042` |
| return the parts list | `GET http://example.com/parts` |
| part 042 as XML | `GET …/parts/042/xml` or `GET …/parts/xml/042` |

**You** decide what each URL means and what each method does on it; the collection of noun/verb pairs is the **web application API** at that host.

### PUT vs POST
- **Should the operation be idempotent?** Yes → **PUT**; no → **POST**.
- `PUT /parts/042` **completely replaces** the existing representation; `POST /parts/042` may **update** it.
- `POST /parts` may **create** a new resource with an **auto-generated ID** — repeating it with the same data creates **multiple** resources.
- `PUT /parts` should **not** be used to create a part — it would create (replace) the **whole parts list** at `/parts`.

Implementing it: [[Express]]. Reading: "REST vs SOAP" (Steve Francia) · "Execution in the Kingdom of Nouns" (Steve Yegge) · RESTify-DayTrader.
