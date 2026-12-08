**Extreme Programming (XP)** is a set of *engineering practices* that keep software easy to change. It takes good practices and turns them up to the extreme: if code review is good, review all the time ([[Pair Programming|pairing]]); if testing is good, test first and continuously ([[Test-Driven Development|TDD]]). Developed by **Kent Beck** (with Ron Jeffries and Ward Cunningham) on Chrysler's C3 payroll project; *Extreme Programming Explained*, 1999.

## Five values
| Value | Meaning |
|---|---|
| **Communication** | Talk face to face; share knowledge constantly |
| **Simplicity** | Build the simplest thing that could work |
| **Feedback** | Learn fast from tests, code and customers |
| **Courage** | Tell the truth, change course, delete code |
| **Respect** | Everyone's contribution matters *(added in the 2nd edition, 2004)* |

Every practice should serve these values — if one stops serving them, change it.

## The twelve original practices
| What to build / shared understanding | How code is written | Keeping code and team healthy |
|---|---|---|
| **Planning game** — plan with the customer | **Simple design** — only what's needed today | **Collective ownership** — anyone can change code |
| **Small releases** — ship value early, often | **Test-first** — tests drive the code | **Continuous integration** — merge many times a day |
| **On-site customer** — answers within reach | **Refactoring** — improve design constantly | **Coding standards** — one consistent style |
| **System metaphor** — a shared design story | **Pair programming** — two minds, one task | **Sustainable pace** — no heroic overtime (orig. "40-hour week") |

## Nested feedback loops
The shorter the loop, the cheaper it is to correct course — so XP pushes as much learning as possible into the fastest loops.

*XP feedback loops from seconds to months (slide 21) 📊*

| Time scale | Feedback loop |
|---|---|
| Seconds | [[Pair Programming]] |
| Minutes | Unit tests and [[Test-Driven Development\|TDD]] |
| Hours | Continuous integration |
| One day | Stand-up meeting |
| Weeks | Iteration plan and acceptance tests |
| Months | Release plan with the customer |
