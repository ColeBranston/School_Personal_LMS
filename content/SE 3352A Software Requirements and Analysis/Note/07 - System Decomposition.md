---
source: 07-SystemDecompision.pptx
tags: [SE3352A, SystemDesign]
---

# System Decomposition

> [!info]- Slide index — where each section comes from
> | Section of this note | Slides in the deck |
> |---|---|
> | *Intro / review* | 2 The objective of SE · 3 Software Development Life Cycle (SDLC) · 4 Software Lifecycle Activities ...and their models 📊 · 5 *(same, System Design highlighted)* 📊 |
> | **System Design** | |
> | ⤷ `System Design` | 6 System Design · 7 *(analysis → system design → object design)* 📊 · 14 Floor plan ≈ system design |
> | ⤷ Designing a residential house (analogy) | 8 *part divider* · 9 Designing a residential house · 10 *(constraints and assumptions)* · 11 *(three floor plan versions)* · 12 *(revisions explained)* · 13 *(doors and windows last)* |
> | **System Design Concepts** | 15 *part divider* |
> | ⤷ `Subsystem` | 16 *part divider* · 17 Subsystems 📊 · 18 A Subsystem |
> | ⤷ `UML Component Diagram` | 19 UML Component Diagram 📊 · 20 UML Component Diagram 📊 |
> | ⤷ `Services and Subsystem Interfaces` | 21 *part divider* · 22 Services & Interfaces · 23 Services & Interfaces · 24 Component Interfaces (required vs. provided) 📊 · 25 *(Figure 6-5)* 📊 · 26 *(dependency notation early on)* 📊 |
> | **Coupling and Cohesion** | 27 *part divider* · 28 Coupling and Cohesion |
> | ⤷ `Coupling` | 29 Coupling · 30 *(relay vs. three-legged race)* · 31 *(which is better?)* · 32 *(minimize coupling)* · 33 Coupling · 34 *(database access alternatives)* 📊 |
> | ⤷ `Cohesion` | 35 Cohesion · 36 *(which is better?)* · 37 *(maximize cohesion)* · 38 Cohesion · 39 Cohesion (low cohesion example) 📊 · 40 Cohesion (higher cohesion example) 📊 |

## Intro / Review

The objective of SE and the SDLC were covered in Lecture 01; see [[Objective of Software Engineering]] and [[SDLC]]. This unit focuses on the **System Design** step of the lifecycle.

*Software lifecycle activities and the model each one produces; this unit is System Design (slides 4–5)*

```mermaid
flowchart LR
    uc["Use Case Model<br>(Requirements Elicitation)"]
    ado["Application Domain Objects<br>(Analysis)"]
    sub["Subsystems<br>(System Design)"]
    sdo["Solution Domain Objects<br>(Detailed Design)"]
    src["Source Code<br>(Implementation)"]
    tc["Test Cases<br>(Testing)"]
    uc -->|"Expressed in terms of"| ado
    uc -->|"Structured by"| sub
    uc -->|"Realized by"| sdo
    uc -->|"Implemented by"| src
    uc -->|"Verified by"| tc
    ado --> sub
    sub --> sdo
    classDef focus stroke-width:3px
    class sub focus
```

## System Design

![[System Design]]

### Designing a residential house (analogy)

After agreeing with the client on the number of rooms and floors, the size of the living area and the location, the architect designs the **floor plan**: where the walls, doors and windows go.
- It follows **functional requirements** (kitchen near the dining room and garage, bathroom near the bedrooms, …) and can rely on **standards** (kitchen cabinets come in fixed increments, beds in standard sizes).
- The architect doesn't need to know what goes in each room or how the furniture is laid out.

**Constraints:** two bedrooms, a study, a kitchen and a living/dining area · minimize the total distance occupants walk each day · maximize daylight.

**Assumptions:** most walking happens between the entrance and the kitchen (unloading groceries), between the kitchen and the living/dining area (carrying dishes), and from the bedrooms to the bathrooms. Occupants spend most of their time in the living/dining area and the master bedroom.

**Iterating on the floor plan (slides 11–13):** the slides show three versions of the plan.
1. Version 1 → 2: the dining room is too far from the kitchen, so it swaps places with bedroom 2.
2. Version 2 → 3: the kitchen and stairs are too far from the entrance, so the entrance moves to the north wall. Bedroom 2 can then be reoriented and the bathroom moved closer to both bedrooms. The living area grows, and all the original constraints are met.
3. Only then are each room's doors and windows placed to meet local requirements. The design is complete without knowing each room's layout, so plumbing, electrical and heating plans can proceed.

> [!tip] The point
> Designing a floor plan is like system design: divide the whole into simpler components and interfaces while respecting functional and non-functional requirements.

## System Design Concepts

![[Subsystem]]

![[UML Component Diagram]]

![[Services and Subsystem Interfaces]]

## Coupling and Cohesion

Coupling and cohesion are the two driving factors of design, at both the system (high) and object (low) level.

![[Coupling]]

![[Cohesion]]
