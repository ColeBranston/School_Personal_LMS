A **service** is a set of related operations that share a common purpose. A [[Subsystem]] is characterized by the services it provides to other subsystems. For example, a notification service has operations to send notices, look up notification channels, and subscribe or unsubscribe to a channel.

The **subsystem interface** is the operations' names, their parameters and types, and their return values.

| Stage | Focus |
|---|---|
| **System design** | Defining each subsystem's services: the operations, their parameters and their high-level behaviour |
| **Object design** | The **API**, which refines and extends the subsystem interfaces |

### Provided vs. required interfaces (ball-and-socket)

In a [[UML Component Diagram]], **assembly connectors** (also called **ball-and-socket** connectors) show interfaces:
- **Provided interface**: a ball (lollipop) icon with the interface name next to it.
- **Required interface**: a socket icon.
- A dependency between two subsystems is shown by plugging the required socket into the matching ball.

*Generic ball-and-socket connector (slide 24)*

```mermaid
flowchart LR
    req["«component»<br>Service Requirer"] -->|"Required Interface (socket)"| iface(("Interface"))
    prov["«component»<br>Service Provider"] ---|"Provided Interface (ball)"| iface
```

*Services provided by the ResourceManagement subsystem, Figure 6-5 (slides 25–26)*

```mermaid
flowchart LR
    foi["FieldOfficerInterface"] -->|requires| rus(("ResourceUpdateService"))
    di["DispatcherInterface"] -->|requires| ras(("ResourceAllocationService"))
    rm["ResourceManagement"] ---|provides| rus
    rm ---|provides| ras
```

> [!tip] Early in system design, use plain dependencies
> Early on, it's often unclear which subsystem should own which functionality. Then use the plain dependency notation (dashed arrows) instead of ball-and-socket.
