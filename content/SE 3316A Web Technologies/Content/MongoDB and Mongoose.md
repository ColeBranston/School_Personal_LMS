**MongoDB** is a popular **NoSQL** database, used as a service over a TCP socket (**default port 27017**).

**Mongoose** is a software abstraction layer for MongoDB in [[Node.js]]:
- `Schema()` defines the structure of each record;
- `model()` creates a JavaScript object tied to a Schema and a database instance;
- `save()` on that object stores its data in the database.

> [!note] "Say yes to SQL" — the instructor's view
> - **Types are always present** — not declaring them doesn't make them go away.
> - NoSQL is trendy but has the same issues as **dynamically typed languages**: type checking must be done in your code, where a strongly typed system (or a schema'd database) would do it for you.
> - The **performance gap is shrinking** — modern SQL databases like **PostgreSQL** have fast array types.
