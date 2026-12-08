---
source: 11-ArchitecturalStyles_Part1_1.pptx
tags: [SE3352A, SystemDesign, ArchitecturalStyles]
---

# Architectural Styles

> [!info]- Slide index — where each section comes from
> | Section of this note | Slides in the deck |
> |---|---|
> | *Intro / review* | 2 The objective of SE · 3 Software Development Life Cycle (SDLC) · 4 Software Lifecycle Activities ...and their models 📊 · 5 *(same)* 📊 |
> | **Design Goals (quick reminder)** | 6 *part divider* · 7 Ten goals to refresh your memory · 8 Rank the top 5 goals for a food-delivery app |
> | **Architectural Styles** | 9 *part divider* |
> | ⤷ `Architectural Style` | 10 There is no best architecture · 45 Architectural Styles: Summary against the design goals |
> | ⤷ `Repository Architecture` | 11 Repository 📊 · 12 Repository 📊 · 13 Repository: Design goals · 14 *(think of a system)* · 15 Repository: Practical examples 📊 · 16 Repository: In-class activity |
> | ⤷ `Model-View-Controller` | 17 Model-View-Controller (MVC) 📊 · 18 MVC *(thermostat)* · 19 MVC – another popular variation 📊 · 20 Model-View-Controller (MVC) 📊 · 21 *(which goals benefit/suffer?)* · 22 MVC: Design goals · 23 *(think of a system)* · 24 MVC: Practical examples · 25 MVC: In-class activity |
> | ⤷ `Client-Server Architecture` | 26 Client/server 📊 · 28 Client-Server vs Peer-to-Peer *(Solstice)* · 30 *(client/server examples)* |
> | ⤷ `Peer-to-Peer Architecture` | 27 Peer-to-Peer 📊 · 28 *(TeamViewer)* · 29 Client/server vs Peer-to-peer: Design goals compared · 30 Practical examples · 31 In-class activity |
> | ⤷ `Multi-Tier Architecture` | 32 Multi-Tier · 33 Multi-Tier 📊 · 34 Multi-Tier: Design goals · 35 Multi-Tier: Practical examples · 36 *(mobile app?)* · 37 *(discount rules?)* · 38 *(cloud database?)* · 39 *(answers)* · 40 Multi-Tier: In-class activity |
> | ⤷ `Pipe and Filter Architecture` | 41 Pipe and filter 📊 · 42 *(think of a system)* · 43 Pipe and filter: Design goals · 44 Pipe and filter: Practical examples 📊 |
> | **Final in-class activity** | 46 Architectural Styles: In-class activity |

## Intro / Review

The deck opens by re-showing the lifecycle overview from [[07 - System Decomposition]]. Architectural styles are used during [[System Design]] as the starting point for the [[Subsystem Decomposition]].

## Design Goals (quick reminder)

Ten [[Design Goals]] (quality attributes) to refresh your memory:

| Design goal | The question it asks |
|---|---|
| **Maintainability** | How cheaply can we change the code? |
| **Testability** | Can we verify parts in isolation? |
| **Scalability** | Can we handle 10× load by adding resources? |
| **Performance** | How fast is one request? |
| **Availability** | Does it keep working when parts fail? |
| **Deployability** | Can teams release independently and often? |
| **Extensibility** | Can we add features without touching the core? |
| **Consistency** | Do all readers see correct, current data? |
| **Simplicity** | Can a new developer understand it in a day? |
| **Security** | Is the attack surface small and controlled? |

> [!question] Class activity: rank the top 5 goals for a food-delivery app
> In pairs, choose 5 of the 10 goals, rank them, and write one sentence on why for each. Then compare with another pair: where did you disagree, and why?
> *Think about:* the lunch-hour peak, live courier tracking, payments that must be correct, and a team that ships weekly.

## Architectural Styles

![[Architectural Style]]

![[Repository Architecture]]

![[Model-View-Controller]]

![[Client-Server Architecture]]

![[Peer-to-Peer Architecture]]

![[Multi-Tier Architecture]]

![[Pipe and Filter Architecture]]

## Final In-Class Activity

> [!question] Combine the styles: a food-delivery platform (5 min)
> **Parts:** customer mobile app · restaurant order dashboard · central order and menu data · nightly sales analytics · customer–courier chat.
> 1. Choose a style for each part.
> 2. Name the design goal that decided each choice.
> 3. Name one design goal you gave up, and where.
>
> **Discuss:** Two groups chose different styles for the same part. Can both be right? What would change your mind?
