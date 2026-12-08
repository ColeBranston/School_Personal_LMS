---
source: 14-Agile_at_Scale_Part2_.pptx
tags: [SE3351A, ProjectManagement, ScalingAgile, TeamTopologies]
---

# Team Topologies in Practice — Designing Teams for an AI-Powered Learning Platform

Applies [[Team Topologies]] (Skelton and Pais, 2019) to one realistic product, the fictional **Lumen** LMS: **4 team types, 3 interaction modes, 9 teams in the case, 1 feature traced end to end**. About 45–60 minutes including the group activities.

> [!info]- Slide index — where each section comes from
> | Section of this note | Slides in the deck |
> |---|---|
> | *Learning objectives* | 1 Team Topologies in practice · 2 What you'll be able to do |
> | **Team Topologies** | |
> | ⤷ `Team Topologies` | 3 Why team design matters · 4 *(fast flow, manageable cognitive load)* · 5 Four fundamental team types · 6–8 Three interaction modes · 9 The role of the PM/Leader |
> | **Case Study: Lumen LMS** | 10 *part divider* |
> | ⤷ `Lumen LMS` | 11 Meet Lumen · 12 Lumen's team map 📊 · 14 Stream-aligned teams own journeys · 17 Complicated-subsystem teams · 23 The enabling team · 24–25 Who interacts with whom 📊 · 26 Interactions evolve over time 📊 · 28 One feature, traced across the teams 📊 · 30 Signals that the design needs to change |
> | ⤷ `Thinnest Viable Platform` | 18 The thinnest viable platform · 19 *(definition)* · 20 *(xAPI)* · 21 *(LTI)* |
> | ⤷ `Team API` | 29 Every team publishes a team API |
> | **In-class activities** | 13 Activity 1 · 15 Activity 2 · 16 Activity 3 · 27 Activity 4 · 31 Activity 6 |

**What you'll be able to do (slide 2):** **explain** why team structure shapes software (Conway's Law and cognitive load) · **identify** the four team types and three interaction modes · **design** a team map for a real product · **evolve** teams and interactions as the product and organization grow.

## Team Topologies

![[Team Topologies]]

## Case Study: Lumen LMS

![[Lumen LMS]]

![[Thinnest Viable Platform]]

![[Team API]]

## In-Class Activities

> [!question] Activity 1 (slide 13): interaction modes, attempt one
> In a group of 1–5, draw arrows on the team map for the interaction modes you expect to see (or would choose as the project's leader). **Take a screenshot to submit for the in-class activity assignment.**
>
> Compare your arrows with the instructor's answer on slide 24 (the interactions table in [[Lumen LMS]]).

> [!question] Activity 2 (slide 15): what would go wrong if we organized by front-end, back-end and mobile instead?
> - **Every feature crosses all three teams**, so each one needs hand-offs and waits in three queues
> - **Nobody owns the outcome** (e.g. completion rate); each team optimizes its own layer
> - By [[Conway's Law]], you'd get a rigid three-layer architecture with coordination at every seam
> - More meetings, slower lead time, and blame when something breaks between layers

> [!question] Activity 3 (slide 16): is there any advantage to that organization?
> Yes, some: **deep technical specialization** in each layer, **consistent tech standards**, efficient use of **scarce skills** (e.g. few mobile developers), and clearer hiring and career paths. The cost is flow: every user-facing change becomes a cross-team project. Team Topologies keeps the specialism benefit only where it's essential (complicated-subsystem teams).

> [!question] Activity 4 (slide 27): compare these interactions with yours from Activity 1. Similarities vs differences?
> Check in particular: did you make the AI tutor collaboration **time-boxed** (Collaboration → XaaS)? Did you treat the platform as **X-as-a-Service** for everyone, and inclusive design as **facilitating**, with an end date? A common difference is drawing **permanent collaborations**, which signals a wrong boundary.

> [!question] Activity 6 (slide 31): design the next team. 15 min
> Scenario: Lumen adds **live virtual classrooms** (video, breakout rooms, live polls), and large universities demand **two-way sync with their student-record systems**. Headcount budget: **two new teams**. Which new teams, and what type is each? What interaction modes, and for how long? What would make this design fail?
>
> One reasonable answer:
> - **Live classroom (stream-aligned):** owns live sessions end to end for learners and instructors. **Collaboration** with the Learning platform for one PI to add real-time video/media services, then **X-as-a-Service**. **Facilitating** from Inclusive design for ~6 weeks (captions, accessible polls). **XaaS** with the AI tutor engine if the tutor joins live sessions
> - **Institution integrations (stream-aligned):** owns student-record sync for institutions, the split suggested on slide 30. **Collaboration** with the Learning platform on identity and learning-event data for one PI, then **XaaS**. Assessment and Insights consume grade and roster data **as a service**
> - **What would make it fail:** the integrations team becoming a **queue** for every university's custom request; real-time video **overloading** a stream team's cognitive load (it may later need a complicated-subsystem team); collaborations that never end; the platform growing past ~10 people without being split

## Notes to Self

- The leader's job: **design the structure and interactions of teams for smooth flow**
- A team should have only a **few active interactions**, and collaborations should be **time-boxed**
- Review the team map every planning interval or two
