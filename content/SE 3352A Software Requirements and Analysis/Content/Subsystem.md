A **subsystem** is a replaceable part of the system with well-defined interfaces that encapsulates the state and behaviour of the classes it contains.

- **Why:** to reduce the complexity of the solution domain, we decompose a system into simpler parts (subsystems), each made of a number of solution domain classes.
- Concurrent teams can work on separate subsystems with minimal communication overhead.
- A complex subsystem is decomposed **recursively** into simpler subsystems.
- In UML, a subsystem is drawn as a rectangle with the component icon in a [[UML Component Diagram]].
- A subsystem is characterized by the services it provides (see [[Services and Subsystem Interfaces]]).

*A System is made of Parts; a Part is either a Class or a Subsystem, and a Subsystem is itself made of Parts (slide 17)*

```mermaid
classDiagram
    direction TB
    class Part {
        <<abstract>>
    }
    class Cls["Class"]
    System o-- "*" Part
    Part <|-- Cls
    Part <|-- Subsystem
    Subsystem o-- "*" Part
```
