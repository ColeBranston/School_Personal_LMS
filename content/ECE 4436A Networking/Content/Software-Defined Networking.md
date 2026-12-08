**Software-defined networking (SDN):** the switches keep the forwarding; the tables are computed **above** them by a logically centralized controller. Three tiers, two interfaces:

*The SDN architecture (slide 78)*

```mermaid
flowchart TB
    apps["Network-control applications<br>routing · access control · load balancing"]
    subgraph ctl["SDN controller — a network operating system"]
        direction TB
        nb["Interface to the applications<br>network graph · intent · web interface"]
        st["Network-wide state management<br>link state · hosts · switches · statistics · flow tables"]
        sb["Communication with the devices<br>OpenFlow · other device protocols"]
        nb --- st --- sb
    end
    sw1["switch<br>flow table"]
    sw2["switch<br>flow table"]
    sw3["switch<br>flow table"]
    apps ==>|"northbound interface"| nb
    sb ==>|"southbound interface"| sw1
    sb ==> sw2
    sb ==> sw3
```

1. **Data-plane switches** — fast, simple; forward by a flow table they hold but did not compute ([[Generalized Forwarding]]).
2. **Southbound interface** — controller ↔ switches; best-known protocol: [[OpenFlow]].
3. **SDN controller** — keeps the state of the whole network and installs the tables. **Logically** centralized: one view, kept by replicated servers.
4. **Northbound interface** — the network offered to programs as a graph they can read and change.
5. **Network-control applications** — ordinary programs deciding what the tables should say.

### A link failure, handled by the controller (slide 80)
1. s1 detects the failed link and reports it: **Port-Status**.
2. The controller records it in its link-state information.
3. The routing application, registered earlier for link-state changes, is notified.
4. It reads the new link state and recomputes least-cost paths.
5. It passes the routes to the flow-table manager, which finds the tables to change.
6. The controller installs new entries in s1, s4, s2: **Modify-State**.

Traffic from s1 reaches s2 through s4. One program that sees the whole network computed one consistent answer; the switches only installed it. Compare per-router control in [[Data Plane and Control Plane]].
