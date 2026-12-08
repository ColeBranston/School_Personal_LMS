A **UML component diagram** shows a system's [[Subsystem|subsystems]] as components (rectangles with the component icon) and the **dependencies** between them as **dashed arrows**. Interfaces can be added with ball-and-socket notation (see [[Services and Subsystem Interfaces]]).

*Subsystem decomposition for an accident management system, Figure 6-4 (slides 19–20)*

```mermaid
flowchart TD
    foi["FieldOfficerInterface"]
    di["DispatcherInterface"]
    map["MapManagement"]
    inc["IncidentManagement"]
    notif["Notification"]
    res["ResourceManagement"]
    foi -.-> map
    foi -.-> notif
    foi -.-> res
    di -.-> map
    di -.-> notif
    di -.-> inc
    di -.-> res
```

> [!warning] Check against slide 19
> The dashed arrows on the slide cross each other. Check which of the two interface subsystems each arrow starts from.
