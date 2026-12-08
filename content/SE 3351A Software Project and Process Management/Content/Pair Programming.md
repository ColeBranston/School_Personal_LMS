**Pair programming** is the [[Extreme Programming|XP]] practice of **two people, one problem, one screen** (or a shared remote screen). In XP all production code is written in pairs.

- **Driver** — types the code and focuses on the step at hand.
- **Navigator** — reviews each line and thinks ahead about design, naming and edge cases.
- **Swap roles often** (every 15–30 min, or each test) and rotate partners so knowledge spreads.

| Common styles | Why it pays off | Watch out for |
|---|---|---|
| **Driver–navigator** | Continuous, real-time code review | Fatigue — take regular breaks |
| **Ping-pong** — one writes a test, the other passes it (pairs naturally with [[Test-Driven Development\|TDD]]) | Knowledge spreads; fewer silos | One partner dominating |
| **Strong-style** — every idea must be typed by the *other* person (Llewellyn Falco) | Faster onboarding of new people | Pairing on trivial, routine tasks |

> [!note] Cost
> Pairing uses more person-hours per task, but early studies (Cockburn & Williams) found only a modest increase in total effort alongside noticeably fewer defects.
