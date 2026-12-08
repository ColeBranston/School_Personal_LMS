***The Phoenix Project*** (Gene Kim, Kevin Behr & George Spafford, 2013) is a **business novel about IT**. An IT manager is put in charge of a failing, critical software project and, through a mentor, learns the ideas that became [[DevOps]]. It was inspired by Eliyahu Goldratt's manufacturing novel *The Goal* (1984).

**Who's who at Parts Unlimited (slide 4)**

| Character | Role | In the story |
|---|---|---|
| **Bill** Palmer | VP of IT Operations | Our hero. Promoted into chaos; the story is told from his view |
| **Steve** Masters | CEO | Needs IT to save the company; under board pressure |
| **Erik** | Mentor (board candidate) | Teaches through riddles, using the manufacturing plant as an analogy |
| **Brent** | Star engineer | Everyone needs him, so he becomes the bottleneck |
| **Sarah** | Retail SVP | Wants Phoenix live, now |
| **John** | Security chief (CISO) | Fights audit fires |

Others: **Wes** (blunt manager of distributed technology), **Patty** (runs IT service support and change management). *Almost everyone has met a "Brent".*

**The story in six chapters**
1. **A promotion nobody wanted.** Bill is made VP of IT Ops and told to rescue **Phoenix**, years late and over budget. Payroll crashes on day one, and nobody can say what changed or who changed it: **no visibility of work, no change management**
2. **Everyone needs Brent.** Brent is pulled into every outage and request, finishes almost nothing, and everything waits on him. He is **the constraint** ([[Theory of Constraints]])
3. **The plant floor.** Erik shows Bill piles of unfinished parts (**WIP**) in front of the slowest machine. IT work flows through steps too, but its piles are invisible (inboxes, queues, people's heads). Bill puts all work on a **kanban board** ([[Kanban Board]])
4. **Launch-day disaster.** Under business pressure, Phoenix goes live before it's ready. The deployment fails, stores break, there's no rollback, and teams work for days. **The problem isn't effort, it's the system**: big batch, no feedback, no rollback, a deadline set without the people who run the system
5. **Erik's Three Ways.** Bill brings Dev, Ops, Security and change management together around one goal ([[The Three Ways]])
6. **Turning it around.** Bill protects Brent, limits WIP and makes all work visible. A small cross-functional team (Project Unicorn) ships small, frequent, automated releases. IT becomes a competitive advantage

**Before and after DevOps (slide 21)**

| | Before · Phoenix | After · the new way |
|---|---|---|
| Work | Invisible, everywhere | On a board, WIP limited |
| Brent | Interrupted constantly | Protected, sharing knowledge |
| Releases | Rare, huge and scary | Small, frequent, automated |
| Unplanned work | Daily firefighting | Shrinking, root causes fixed |
| Dev, Ops & Security | Blame each other | One team, one goal |

**Five lessons for project managers (slide 22)**

| Lesson | Meaning |
|---|---|
| **Make work visible** | If it's not on the board, you can't manage it, including unplanned work |
| **Protect the constraint** | Find your "Brent" and plan around them, not through them |
| **Small batches win** | Deliver in slices. Big-bang releases hide risk until the end ([[Small Batches]]) |
| **Plan for the unplanned** | Firefighting is work too. Budget time for it and fix root causes ([[Four Types of Work]]) |
| **Build in feedback** | Test early, monitor production, hold blameless reviews |

**Busy doesn't mean fast. Manage the flow, not the people.**

Further reading: *The DevOps Handbook* (2016) and Goldratt's *The Goal* (1984).
