A **fourth-generation (4G) Long-Term Evolution (LTE)** network is **base stations** at the edge and an **all-IP core**. Data travels in **tunnels** to a gateway, while other elements **authenticate and track** the device — and are **not on the data path**.

| Element | Plane | Job |
|---|---|---|
| **Mobile device** | — | runs the applications |
| **Base station** | radio access network | manages its cell's radio — an access point's job, and more |
| **Serving Gateway (S-GW)** | data | **anchors the device's tunnels** — a router |
| **Packet Data Network Gateway (P-GW)** | data | the **edge to the Internet** — a router |
| **Mobility Management Entity (MME)** | control | **authenticates and tracks** the device |
| **Home Subscriber Server (HSS)** | control | the subscribers' **home database** — no Wi-Fi counterpart: Wi-Fi keeps no record of where its users belong |

*The 4G LTE architecture (slide 39)*

```mermaid
flowchart LR
    MD["mobile device"] -- "radio" --> BS["base station"]
    subgraph core["all-IP core network"]
        SGW["Serving Gateway<br>S-GW"]
        PGW["Packet Data Network Gateway<br>P-GW"]
        MME["Mobility Management Entity<br>MME"]
        HSS["Home Subscriber Server<br>HSS"]
    end
    BS == "tunnel" ==> SGW
    SGW == "tunnel" ==> PGW
    PGW == "datagram" ==> I(("Internet"))
    BS -. "control" .- MME
    MME -. "control" .- HSS
    MME -. "control" .- SGW
```

Thick = **data plane** (tunnels carrying datagrams); dotted = **control plane** (neither MME nor HSS is on the data path).
