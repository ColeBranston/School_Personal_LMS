---
source: 10-SystemDesign_Activities_OtherActivities.pptx
tags: [SE3352A, SystemDesign]
---

# System Design Activities: Other Activities

> [!info]- Slide index — where each section comes from
> | Section of this note | Slides in the deck |
> |---|---|
> | *Intro* | 2 System Design Activities 📊 |
> | **Map Subsystems to Hardware/Software Platforms** | 3 System Design Activity: Map Subsystems to hardware/software platforms 📊 |
> | ⤷ `Hardware-Software Mapping` | 4 Map Subsystems to hardware/software platforms |
> | ⤷ `UML Deployment Diagram` | 5 UML Deployment Diagram 📊 · 6 *(nodes)* 📊 · 7 *(artifacts/components)* 📊 · 8 *(communication paths)* 📊 |
> | ⤷ Mapping MyTrip subsystems | 9 *part divider* · 10 MyTrip Requirements & Analysis Models · 11 *(two nodes)* · 12 The hardware/software framework allocation for MyTrip 📊 · 13 *(refinement triggered)* 📊 · 14 *(CommunicationSubsystem on both nodes)* 📊 · 15 Subsystems design refined 📊 |
> | **Identifying and Storing Persistent Data** | 16 System Design Activity: Identifying and Storing Persistent Data 📊 |
> | ⤷ `Persistent Data` | 17 Persistent Data · 18 Identifying and Storing Persistent Data · 19 Identifying and Storing Persistent Data |
> | ⤷ Persistent data of MyTrip | 20 *part divider* · 21 MyTrip Requirements & Analysis Models · 22 MyTrip – Data Persistence 📊 |
> | **Defining Access Control Policies** | 23 System Design Activity: Defining Access Control Policies 📊 |
> | ⤷ `Access Control Policies` | 24 Defining Access Control Policies |
> | **Selecting Global Control Flow** | 25 System Design Activity: Selecting Global Control Flow 📊 |
> | ⤷ `Global Control Flow` | 26 Control flow |
> | **Describing Boundary Conditions** | 27 System Design Activity: Describing boundary conditions 📊 |
> | ⤷ `Boundary Conditions` | 28 Dealing with boundary conditions |
> | **Refining Subsystem Services** | 29 System Design Activity: Refining Subsystem Services · 30 Refining Subsystem Services 📊 |
> | ⤷ `System Design Document` | 31 The System Design Document |

## Intro

Once the subsystems are defined (see [[09 - System Design Activities - Identifying Subsystems]]), they're refined through the remaining [[System Design Activities]]. Each section starts from the same activity diagram, with that activity highlighted.

## Map Subsystems to Hardware/Software Platforms

![[Hardware-Software Mapping]]

![[UML Deployment Diagram]]

### Mapping MyTrip subsystems

The [[MyTrip]] requirements put PlanningSubsystem and RoutingSubsystem on **two different nodes**: PlanningSubsystem is a Web-based service on an Internet host, and RoutingSubsystem runs on the onboard computer.

*Hardware/software allocation for MyTrip (slide 12)*

```mermaid
flowchart LR
    subgraph obc["«device» :OnBoardComputer"]
        rs[":RoutingSubsystem"]
    end
    subgraph wh["«device» :WebHost"]
        subgraph apache["«webserver» :Apache"]
            ps[":PlanningSubsystem"]
        end
    end
    obc ---|"«http»"| wh
```

Allocation can trigger refinement. Here it became clear that an extra subsystem was needed to handle communicating the shared objects between the two nodes.

*Refined allocation: a CommunicationSubsystem on each node (slide 14)*

```mermaid
flowchart LR
    subgraph obc["«device» :OnBoardComputer"]
        rs["«component» :RoutingSubsystem"]
        cs1["«component» :CommunicationSubsystem"]
    end
    subgraph wh["«device» :WebHost"]
        subgraph apache["«device/environment» :Apache"]
            ps["«component» :PlanningSubsystem"]
            cs2["«component» :CommunicationSubsystem"]
        end
    end
    obc ---|"«http»"| wh
```

**Subsystems design refined (slide 15):**
- A **CommunicationSubsystem** was added to transport shared objects from PlanningSubsystem to RoutingSubsystem.
- **Proxy classes** (`TripProxy`, `SegmentProxy`) were added because the routing system only needs the Trip and Segment objects for one specific route.

*Refined MyTrip subsystem decomposition (slide 15)*

```mermaid
flowchart TB
    subgraph routing["RoutingSubsystem"]
        ra["RouteAssistant"]
        loc["Location"]
        tp["TripProxy"]
        sp["SegmentProxy"]
    end
    subgraph planning["PlanningSubsystem"]
        ps["PlanningService"]
        trip["Trip"]
        dest["Destination"]
        dir["Direction"]
        cross["Crossing"]
        seg["Segment"]
    end
    subgraph comm["CommunicationSubsystem"]
        msg["Message"]
        conn["Connection"]
    end
```

| Class | Responsibility |
|---|---|
| **CommunicationSubsystem** | Transports objects from PlanningSubsystem to RoutingSubsystem |
| **Connection** | An active link between PlanningSubsystem and RoutingSubsystem; handles exceptions when network service is lost |
| **Message** | A Trip and its related Destinations, Segments, Crossings and Directions, encoded for transport |

## Identifying and Storing Persistent Data

![[Persistent Data]]

### Persistent data of MyTrip

*MyTrip storage subsystems (slide 22)*

```mermaid
flowchart TD
    rs["RoutingSubsystem"] -.-> tfs["TripFileStoreSubsystem"]
    rs -.-> cs["CommunicationSubsystem"]
    ps["PlanningSubsystem"] -.-> cs
    ps -.-> mdb["MapDBStoreSubsystem"]
```

| Subsystem | Responsibility |
|---|---|
| **TripFileStoreSubsystem** | Stores trips in **files** on the onboard computer. Only used to save trips when the car shuts down, so it only supports fast storage and loading of whole trips. |
| **MapDBStoreSubsystem** | Stores maps and trips in a **database** for the PlanningSubsystem; supports multiple concurrent Drivers and planning agents. |

## Defining Access Control Policies

![[Access Control Policies]]

## Selecting Global Control Flow

![[Global Control Flow]]

## Describing Boundary Conditions

![[Boundary Conditions]]

## Refining Subsystem Services

Identifying each subsystem's services refines the decomposition further. For MyTrip, the CommunicationSubsystem provides three services: managing connections, uploading trips and downloading trips.

*CommunicationSubsystem services in ball-and-socket notation. Figure 7-14 (slide 30)*

```mermaid
flowchart TB
    rs["RoutingSubsystem"] -->|requires| treq(("TripRequester"))
    rs -->|requires| cm(("ConnectionManager"))
    ps["PlanningSubsystem"] -->|requires| cm
    ps -->|requires| tprov(("TripProvider"))
    cs["CommunicationSubsystem"] ---|provides| treq
    cs ---|provides| cm
    cs ---|provides| tprov
```

See [[Services and Subsystem Interfaces]] for the notation.

![[System Design Document]]
