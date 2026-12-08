**Sprint execution** is the work done inside a [[Sprint]], held together by the [[Daily Scrum]]. Each sprint runs these activities:

| Activity | What it involves |
|---|---|
| **Requirement elaboration** | Determine exactly what needs to be done, in more detail |
| **Design** | Detailed design models (class, sequence…). Nothing fancy — a photo of a whiteboard or paper doodle is enough. Best done as a team, since classes may serve several requirements |
| **Development** | Develop collaboratively; with Git, each developer works on their own branch so nobody misses others' work. Everyone works toward the common sprint goal |
| **Comprehensive testing** | Test code step by step as you develop; fix failures and retest. Document test plans and suites |
| **Integration** | Plan integration testing; commit to main; check it integrates with old code *and* with other developers' new code; fix problems; retest |
| **Documentation** | Once things settle, update and integrate all documents — but don't overdo it, things may still change |
| **Approval** | Take a final look as a team, make sure nothing is missing and everyone's on the same page, then **close the sprint** |

*Sprint execution activities in order (slides 27–34)*

```mermaid
flowchart LR
    a["Requirement<br>elaboration"] --> b["Design"] --> c["Development"] --> d["Comprehensive<br>testing"] --> e["Integration"] --> f["Documentation"] --> g["Approval"]
    d -. "fix & retest" .-> c
    e -. "fix & retest" .-> e
```
