**Route oscillation:** if a link's cost is its **current load** (load-sensitive costs), traffic keeps moving to whichever links are idle and the routes never settle.

1. Idea: make a link's cost the traffic it carries now, so routers steer around congestion.
2. Every router computes least-cost paths and picks the quiet, cheap route.
3. All the traffic moves there **at once**, so that route becomes the busy, expensive one.
4. At the next computation the route just left is cheap, so everything moves back.
5. The routes switch back and forth forever.

*Router s, upper route 0 + 0 = 0 vs lower 1 + 1 = 2 → takes upper → upper becomes loaded → takes lower → …*

**Hence today's Internet uses load-insensitive costs**, fixed by the operator: e.g. from capacity (a slower link costs more), or 1 per link so the least-cost path is the fewest-hop path.
