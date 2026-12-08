The classical [[Waterfall Model]] is a **linear, sequential** approach: each stage (feasibility study, requirements analysis, design, coding, testing, maintenance) must finish completely before the next begins, leaving little room to revisit earlier steps.

*The classical waterfall, with each phase's output and feedback to the previous phase (slide 7) 📊*

```mermaid
flowchart TD
    req["Requirements analysis<br><i>Requirements definition</i>"] ==> spec["Specification<br><i>Req. spec / Functional spec / System spec</i>"]
    spec ==> des["Design<br><i>Design spec – System design, Module design</i>"]
    des ==> code["Coding<br><i>… and Unit testing</i>"]
    code ==> test["Testing<br><i>Integration and system testing</i>"]
    test ==> impl["Implementation<br><i>Installation and acceptance</i>"]
    spec -.-> req
    des -.-> spec
    code -.-> des
    test -.-> code
    impl -.-> test
```

| Advantages | Disadvantages |
|---|---|
| **Simple and easy to understand** — linear structure, specific deliverables and a clear review per phase | **Inflexible to changes** — altering requirements after a phase is done is hard and expensive |
| **Clear milestones** — entry/exit criteria per stage make progress easy to track | **High risk and uncertainty** — major defects often surface only at late integration/testing |
| **Well-documented** — thorough documents give a clear blueprint and ease onboarding | **No working software until late** — client sees nothing functional until the end, risking misaligned expectations |
| **Ideal for stable projects** — well-defined, predictable requirements that won't change | **Poor fit for complex projects** — unsuitable for modern, long-term, object-oriented or high-risk software |

See also [[Iterative Model]] for the side-by-side comparison.
