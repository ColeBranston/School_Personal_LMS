**Design criteria** are the desirable qualities that [[Design Goals]] are chosen from, organized into five groups.

### Performance criteria
The speed and space requirements imposed on the system. Should it be responsive, or complete as many tasks as possible? Is memory available for speed optimizations, or must it be used sparingly?

| Criterion | Definition |
|---|---|
| **Response time** | How soon a user request is acknowledged after it is issued |
| **Throughput** | How many tasks the system can accomplish in a fixed period |
| **Memory** | How much space the system needs to run |

### Dependability criteria
How much effort to spend on minimizing crashes and their consequences. How often can the system crash? How available must it be? Should it tolerate errors and failures? Are there security risks in its environment, or safety issues if it crashes?

| Criterion | Definition |
|---|---|
| **Robustness** | Ability to survive invalid user input |
| **Reliability** | Difference between specified and observed behaviour |
| **Availability** | Percentage of time the system can be used for normal tasks |
| **Fault tolerance** | Ability to operate under erroneous conditions |
| **Security** | Ability to withstand malicious attacks |
| **Safety** | Ability to avoid endangering human lives, even when errors and failures occur |

### Cost criteria
The cost to develop, deploy and administer the system. These involve **managerial** considerations as well as design ones.

| Criterion | Definition |
|---|---|
| **Development cost** | Cost of developing the initial system |
| **Deployment cost** | Cost of installing the system and training users |
| **Upgrade cost** | Cost of translating data from the previous system; leads to backward-compatibility requirements |
| **Maintenance cost** | Cost of bug fixes and enhancements |
| **Administration cost** | Cost of administering the system |

### Maintenance criteria
How difficult it is to change the system after deployment.

| Criterion | How easy is it to… |
|---|---|
| **Extensibility** | add functionality or new classes? |
| **Modifiability** | change the system's functionality? |
| **Adaptability** | port the system to different application domains? |
| **Portability** | port the system to different platforms? |
| **Readability** | understand the system by reading the code? |
| **Traceability of requirements** | map the code to specific requirements? |

### End user criteria
Qualities desirable from the user's point of view that performance and dependability don't already cover.

| Criterion | Definition |
|---|---|
| **Utility** | How well the system supports the user's work |
| **Usability** | How easy the system is to use |

> [!question] In-class prompts (slides 11, 13, 15, 17, 19)
> Before each group was revealed: *what aspects do you think relate to the performance / dependability / cost / maintenance / end-user goals of a system?*
