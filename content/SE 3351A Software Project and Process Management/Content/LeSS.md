**LeSS (Large-Scale Scrum)**, by Larman and Vodde, is **[[Scrum]] applied to many teams working on one product**. Its slogan is **"more with less"**: fewer roles, fewer artifacts, fewer special processes, more ownership and learning.

**One product, one of everything (slide 5).** Everything is singular: **one Product Owner**, **one Product Backlog**, **one Definition of Done**, **one Sprint with one shippable increment**.

| | |
|---|---|
| **Scale** | 2 to "8" teams on one product |
| **Teams** | Long-lived, cross-functional **feature teams** |
| **New roles** | **None** |
| **Coordination** | Teams talk directly, communities, continuous integration |

*A LeSS Sprint (slide 6)*

```mermaid
flowchart TD
    sp1["Sprint Planning One<br>PO and team reps choose which items each team takes"] --> sp2["Sprint Planning Two<br>Each team, or several together, plans how"]
    sp2 --> ds["Daily Scrum per team<br>plus cross-team coordination as needed"]
    ds --> mr["Multi-team refinement<br>Teams refine items together to share knowledge"]
    mr --> rev["One Sprint Review<br>Whole product, often a “bazaar” with stations"]
    rev --> retro["Retrospective per team<br>Each team holds its own retro"]
    retro --> oretro["Overall Retrospective<br>To improve the whole system"]
```

**Coordination is decentralized:** teams talk directly, join communities, and integrate continuously; **no coordination role is added**.

**LeSS Huge: Requirement Areas (slides 7–9).** With **more than 8 teams**, the product is split into **Requirement Areas**.

```mermaid
flowchart TD
    po["Product Owner<br>One product, one Product Backlog"]
    po --> ra["Requirement Area A<br>Area Product Owner"]
    po --> rb["Requirement Area B<br>Area Product Owner"]
    po --> rc["Requirement Area C<br>Area Product Owner"]
```

- Each area: **4–8 teams**, one **Area Product Owner**, runs like basic LeSS. **Adopt one area at a time**
- There's still **one product, one Product Owner and one Product Backlog**; areas are **views** of it
- Areas are **dynamic**: teams can move between them as value shifts

**The ten LeSS principles (slide 10):** (1) Large-Scale Scrum is Scrum · (2) more with less · (3) whole-product focus · (4) customer-centric · (5) continuous improvement towards perfection · (6) systems thinking · (7) lean thinking · (8) empirical process control · (9) transparency · (10) queueing theory.

> [!note] Queueing theory (slide 11)
> Delays in multi-team product development come mainly from **waiting in queues** (oversized backlogs, handoffs, unfinished work), not slow coding. LeSS removes the root causes of queues with cross-functional feature teams, continuous integration and one shared backlog, while keeping batch sizes and WIP small.

**Typical risk:** too demanding to adopt fully; it needs **deep structural change** (high org change). Managers become capability builders. See [[Agile Scaling Frameworks]].
