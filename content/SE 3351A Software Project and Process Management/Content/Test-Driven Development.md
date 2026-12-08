**Test-driven development (TDD)** is the most widely adopted [[Extreme Programming|XP]] practice: a tiny **red → green → refactor** cycle, repeated every few minutes.

1. **Red** — write a failing test describing one small behaviour; run it and watch it fail (proves the test actually tests something).
2. **Green** — write the *simplest* code that passes — nothing more (prevents over-engineering).
3. **Refactor** — remove duplication and improve names, keeping every test green.

*The TDD cycle (slide 22) 📊*

```mermaid
flowchart LR
    red["1 · Red<br>Write a failing test"] --> green["2 · Green<br>Make it pass"]
    green --> ref["3 · Refactor<br>Clean up the design"]
    ref -- "repeat every few minutes" --> red
```

Over time the tests become a **safety net** and living documentation that make change cheap.
