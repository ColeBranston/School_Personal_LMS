**Team Topologies** (Skelton and Pais, 2019) designs teams around a **fast flow of change** while keeping each team's **cognitive load** manageable. It gives **four team types** and **three interaction modes**.

**Two ideas underpin it (Lecture 14 Part 2, slide 3)**
- **[[Conway's Law]]:** systems mirror the organization's communication structure, so team boundaries become architecture boundaries. **Inverse Conway:** design teams for the architecture you want
- **Cognitive load:** a team can only own so much software and domain. Overloaded teams slow down and cut corners. **Size each team's scope to fit one team's head**

**Four fundamental team types**

| Type | Does | Note |
|---|---|---|
| **Stream-aligned** | Owns a flow of value **end to end** for a user group or journey | **The default. Most teams** |
| **Platform** | Provides **self-service** internal products that speed up stream teams | Treats other teams as customers ([[Thinnest Viable Platform]]) |
| **Enabling** | **Coaches** teams in new skills, then steps away | Owns no production code |
| **Complicated subsystem** | Holds **deep specialist knowledge** behind a clean interface (e.g. a pricing engine) | Only where specialism is essential |

**The other three types exist to reduce stream-aligned teams' cognitive load.**

**Three interaction modes**

| Mode | Meaning | Cost | Use when |
|---|---|---|---|
| **Collaboration** | Two teams work closely on a shared goal | High-bandwidth and expensive | Discovery and new interfaces. **Time-box it** |
| **X-as-a-Service** | One team consumes another's service with little contact | Low overhead once the interface is stable; clear contract | The interface is stable |
| **Facilitating** | One team helps another learn and remove obstacles | — | Transferring skills. **Ends when the skill sticks** |

- Interaction modes make the relationship between two teams **explicit**. Make the mode explicit and temporary where possible
- **A team should only have a few active interactions**
- **The role of the PM/leader is to design the structure and interactions of the teams to create a smooth flow**
- Every team publishes a [[Team API]]

> [!warning] Rule of thumb
> **A permanent collaboration is a sign the team boundary is in the wrong place.** The same pair of teams should change mode as uncertainty falls (collaboration → X-as-a-Service).

Worked example: [[Lumen LMS]].
