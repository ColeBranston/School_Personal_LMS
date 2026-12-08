---
source: 12-DevOps_Intro.pptx
tags: [SE3351A, ProjectManagement, DevOps]
---

# Introduction to DevOps

> [!info]- Slide index — where each section comes from
> | Section of this note | Slides in the deck |
> |---|---|
> | **01 · Why DevOps** | |
> | ⤷ `DevOps` | 2 The problem: a wall between two teams 📊 · 3 *(PM angle)* · 4 Definition · 5 *(misconceptions)* · 6 Where DevOps came from 📊 · 7 *(DORA)* · 26 The core idea in one line |
> | **02 · Core Ideas** | |
> | ⤷ `CALMS` | 8–14 CALMS: the five pillars of DevOps |
> | ⤷ `DevOps Lifecycle` | 15 The DevOps lifecycle never stops 📊 · 16 *(no "end" of the project)* · 17 DevOps with some example tools |
> | ⤷ `Continuous Integration and Delivery` | 18–22 CI/CD: the automated delivery pipeline 📊 |
> | **03 · For the Project Manager** | |
> | ⤷ Waterfall, Agile and DevOps compared | 23 Waterfall, Agile (Scrum) and DevOps compared |
> | ⤷ How the PM role shifts | 24 How the PM role shifts |
> | ⤷ `DORA Metrics` | 25 Measuring success: the four key metrics |
> | ⤷ Common pitfalls | 27 Common pitfalls to watch for |
> | **04 · Wrap-up** | 28 Key takeaways |

## Why DevOps

![[DevOps]]

## Core Ideas

![[CALMS]]

![[DevOps Lifecycle]]

![[Continuous Integration and Delivery]]

## For the Project Manager

### Waterfall, Agile (Scrum) and DevOps compared

| | [[Waterfall Model\|Waterfall]] | Agile ([[Scrum]]) | DevOps |
|---|---|---|---|
| Release cadence | Months to years | Every sprint (2–4 weeks) | On demand, often daily |
| Team | Separate teams per phase | Cross-functional dev team | Dev, QA, Ops and Security together |
| Feedback | At the end | At each sprint review | Continuously, from production |
| Risk handling | Detailed up-front planning | Inspect and adapt each iteration | Small, reversible, automated changes |
| "Done" means | Signed-off deliverable | Potentially shippable increment | Live in production and monitored |

**DevOps doesn't replace Agile; it extends it.** Agile changed how teams build software; DevOps extends the same thinking to releasing and operating it.

### How the PM role shifts

The PM doesn't disappear. **The focus moves from control to enablement.**

| From | To |
|---|---|
| Gatekeeping releases | **Removing blockers to flow**: find where work waits (approvals, environments, testing queues) |
| One big-bang release plan | **Roadmap of small, frequent increments**: "what's the smallest thing we can ship and learn from?" |
| Tracking task completion | **Tracking outcomes and flow metrics**: did value reach users? |
| Managing handoffs between teams | **One team with shared goals** across Dev, Ops, QA and Security |
| Change-approval boards | **Automated checks + lightweight approval**: governance built into the pipeline (tests, security scans, audit logs) |

Skills that grow in importance: stakeholder communication about continuous delivery, facilitation, systems thinking, and data literacy.

![[DORA Metrics]]

### Common pitfalls to watch for

| Pitfall | Why it fails |
|---|---|
| **1 · Tools first, culture never** | Buying Jenkins, GitHub Actions or Kubernetes and declaring "DevOps" while Dev and Ops still have separate goals and blame each other |
| **2 · A separate "DevOps team"** | Adds a **third silo** between Dev and Ops. Platform teams work only when they *enable* product teams rather than doing deployments for them |
| **3 · Automating a broken process** | **Speed amplifies waste.** Seven unnecessary approval steps, automated, are seven unnecessary automated steps. Map the value stream first ([[Value Stream Mapping]]) |
| **4 · Measuring people, not systems** | Metrics used to blame individuals get gamed (split changes, hidden failures) and destroy trust. Pair metrics with blameless retrospectives |

## Key Takeaways

1. DevOps removes the wall between building and running software
2. **Culture first, then automation.** CALMS gives the vocabulary
3. The PM shifts from **controlling releases to enabling flow**
4. Measure the system with the **four key metrics**: speed *and* stability

**Further reading:** *The Phoenix Project* (Kim, Behr & Spafford, 2013) · *The DevOps Handbook* (Kim, Humble, Debois & Willis, 2016) · *Accelerate* (Forsgren, Humble & Kim, 2018) · dora.dev

## Notes to Self

- Read *The Phoenix Project*: it's written from an IT manager's view, so it's especially relevant to PMs ([[12 - The Phoenix Project Cartoon Summary]])
- Possible follow-up: map the value stream of a project you know from idea to production, mark where work waits, and propose two DevOps practices to reduce it
