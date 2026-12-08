- **North-south traffic** — between hosts in the [[Data Center]] and clients **outside**; it crosses the border router.
- **East-west traffic** — between hosts **inside** the data center; it never leaves the building.

One request from outside causes a few messages across the border and many more inside (slide 10: **2 north-south, 12 east-west**). **In a large data center most traffic is east-west**, and the network inside must be built for it.

**Three sources of east-west traffic:**

| Pattern | What happens | Slide count |
|---|---|---|
| **Partition and aggregate** | a query is split over hosts that each hold part of the index; their answers are merged | 1 query in, **16** inside |
| **Replication** | a write is stored on three hosts in three racks before it is acknowledged | 1 write in, **4** inside |
| **Distributed computation** | workers exchange results with every other worker after each step | nothing in, **12** inside per step |
