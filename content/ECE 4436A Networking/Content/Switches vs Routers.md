A [[Switch]] processes a frame up to the **link layer**; a [[Router]] removes the frame and processes the datagram at the **network layer**.

| | Hub | Switch | Router |
|---|---|---|---|
| Layers processed | 1 (physical) | **2** — physical, link | **3** — physical, link, network |
| Reads | nothing | the **MAC address** | the **IP address** |
| Sends on | every bit, out every port | the **same frame, unchanged** | the datagram in a **new frame, new MAC addresses** |
| Learns | — | its table by **self-learning** | its table by **routing algorithms** |
| Configuration | none | **none** (plug-and-play) | **must be configured** |
| Separates | nothing | collision domains | **broadcast domains** and subnets |

```mermaid
flowchart LR
    subgraph HA["host A"]
        direction TB
        a1["application"] --- a2["transport"] --- a3["network"] --- a4["link"] --- a5["physical"]
    end
    subgraph SW["switch"]
        direction TB
        s4["link"] --- s5["physical"]
    end
    subgraph RT["router"]
        direction TB
        r3["network"] --- r4["link"] --- r5["physical"]
    end
    subgraph HB["host B"]
        direction TB
        b1["application"] --- b2["transport"] --- b3["network"] --- b4["link"] --- b5["physical"]
    end
    a5 --> s5 --> r5 --> b5
```
