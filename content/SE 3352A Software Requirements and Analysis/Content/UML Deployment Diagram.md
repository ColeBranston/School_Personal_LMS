A **UML deployment diagram** shows how components are allocated to nodes, the output of [[Hardware-Software Mapping]].

| Element | Represents | Drawn as |
|---|---|---|
| **Node** | A machine/device node or an execution-environment node | A 3D box |
| **Artifact / component** | A subsystem or execution unit | Inside the node it will be deployed on |
| **Communication path** | A connection between nodes | A solid line; the protocol can be shown as a stereotype (e.g. «http») |

*Web browsers on PCs and Macs access a WebServer that gets information from a Database. Figure 7-2 (slides 16–19)*

```mermaid
flowchart LR
    subgraph mac["«device» myMac:Mac"]
        safari[":Safari"]
    end
    subgraph pc["«device» aPC:PC"]
        ie[":IExplorer"]
    end
    subgraph uh1["«device» :UnixHost"]
        ws[":WebServer"]
    end
    subgraph uh2["«device» :UnixHost"]
        db[":Database"]
    end
    mac ---|"«http»"| uh1
    pc ---|"«http»"| uh1
    uh1 ---|"«jdbc»"| uh2
```
