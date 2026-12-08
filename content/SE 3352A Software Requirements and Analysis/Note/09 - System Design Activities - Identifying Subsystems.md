---
source: 09-SystemDesign_Activities_IdentifyingSubsystems.pptx
tags: [SE3352A, SystemDesign, SubsystemDecomposition]
---

# System Design Activities: Identifying Subsystems

> [!info]- Slide index — where each section comes from
> | Section of this note | Slides in the deck |
> |---|---|
> | *Intro* | 2 System Design Activities 📊 |
> | **Defining Subsystems** | 3 System Design Activity: Defining Subsystems 📊 |
> | ⤷ `Subsystem Decomposition` | 4 Defining Subsystems |
> | **Identifying Subsystems of MyTrip** | 5 *part divider* · 6 MyTrip Requirements & Analysis Models · 7 *(two groups of objects)* 📊 · 8 *(obvious placements)* 📊 · 9 *(placements that need a decision)* · 10 *(shared, tightly coupled classes)* · 11 *(three options)* · 12 *(prioritize coupling)* 📊 · 13 *(final decomposition)* 📊 |
> | **The other system design activities** | 14–42 are the same slides as deck 10 (slides 3–31), covered in [[10 - System Design Activities - Other Activities]] |

## Intro

Where this lecture sits in the [[System Design Activities]]: after defining [[Design Goals]] (see [[08 - System Design Activities - Design Goals]]), the next step is **defining subsystems**.

## Defining Subsystems

![[Subsystem Decomposition]]

## Identifying Subsystems of MyTrip

Starting point: the [[MyTrip]] use cases, analysis model and nonfunctional requirements.

1. **Two groups of objects:** those involved in the **PlanTrip** use case and those involved in **ExecuteTrip**. This gives two subsystems, `RoutingSubsystem` and `PlanningSubsystem`.
2. **Obvious placements:** `RouteAssistant` and `Location` go in RoutingSubsystem; `PlanningService` goes in PlanningSubsystem.
3. **Placements that need a decision:** `Trip`, `Direction`, `Destination`, `Crossing` and `Segment` are **shared by both use cases** and **tightly coupled**, so they belong together in one subsystem. Weigh [[Coupling]], [[Cohesion]] and the other design goals. There are three options:

| Option | Dependencies |
|---|---|
| Put them in a separate subsystem | 3 |
| Put them in RoutingSubsystem | 2 |
| **Put them in PlanningSubsystem** | **1** |

4. **Decision:** if coupling is prioritized over cohesion, PlanningSubsystem is the best option.

*Resulting MyTrip decomposition (slide 13)*

```mermaid
flowchart LR
    subgraph routing["RoutingSubsystem"]
        ra["RouteAssistant"] --- loc["Location"]
    end
    subgraph planning["PlanningSubsystem"]
        trip["Trip"] --- ps["PlanningService"]
        trip --- dir["Direction"]
        ps --- dest["Destination"]
        dir --- cross["Crossing"]
        dir --- seg["Segment"]
        dir --- dest
        cross --- seg
    end
    ra --- trip
```

Only one association (RouteAssistant–Trip) crosses the subsystem boundary.

## The Other System Design Activities

Slides 14–42 of this deck are the same as deck 10, so they're covered in [[10 - System Design Activities - Other Activities]]: hardware/software mapping, persistent data, access control, global control flow, boundary conditions, refining subsystem services and the System Design Document.
