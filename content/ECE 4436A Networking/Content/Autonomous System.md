An **autonomous system (AS)** is a group of routers under the **same administrative control**, identified by a globally unique **autonomous system number (ASN)**. An [[Internet Service Provider|ISP]] may operate as one AS or several.

**Why not one routing algorithm for every router on Earth?**
1. **Scale** — with hundreds of millions of routers, no router could store a route to every destination, and the flooding after each change would never settle.
2. **Administrative autonomy** — each organization wants to run its network its own way and keep its internal structure private.

**So routing is hierarchical, at two levels:**
- **Intra-AS routing** — inside an AS every router runs the same protocol, chosen by that operator (e.g. [[OSPF]]).
- **Inter-AS routing** — **gateway routers** link one AS to the next, and every AS runs the same protocol ([[BGP]]).

*Three ASs: a university, a regional ISP, a content provider; gateway routers carry the links between ASs (slide 65).*
