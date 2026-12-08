[[SAFe]] splits work into a **backlog hierarchy**, one level per layer of the organization.

*From portfolio to team (slide 17)*

```mermaid
flowchart TD
    epic["PORTFOLIO · Epic<br>Large initiative; needs a Lean business case"]
    cap["LARGE SOLUTION · Capability<br>Spans several ARTs (Large Solution only)"]
    feat["ART · Feature<br>Fits in one PI; owned by Product Management"]
    story["TEAM · Story<br>Fits in one iteration; owned by the Product Owner"]
    epic --> cap --> feat --> story
    epic -.->|"without Large Solution"| feat
```

**Enablers at every level:** architecture, infrastructure, compliance and exploration work.

Features are prioritized with [[WSJF]]. Compare the SE 3352A terms [[Epic]], [[Feature]] and [[User Story]].
