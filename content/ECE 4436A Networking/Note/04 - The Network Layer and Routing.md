---
source: ECE4436-Chapter-04-The-Network-Layer-and-Routing.pdf
tags: [ECE4436A, Networking, NetworkLayer, Routing]
---

# Chapter 4 — The Network Layer and Routing

> [!info]- Slide index — where each section comes from
> | Section of this note | Slides in the deck |
> |---|---|
> | *Intro and hour table* | 2 What you will be able to do · 3 Where this chapter goes |
> | **01 · Forwarding and Routing** | 4 *part divider* · 8 *sub-section divider* |
> | ⤷ `Forwarding` / `Routing` *(Ch. 1 notes, extended)* | 6 Forwarding and routing |
> | ⤷ `Data Plane and Control Plane` | 5 The network layer in every host and router · 7 The data plane and the control plane 📊 |
> | ⤷ `Best-Effort Delivery` *(Ch. 3 note)* | 9 The network service model: possible guarantees · 10 The best-effort service model |
> | **02 · Inside a Router** | 11 *part divider* · 15 · 18 · 22 *sub-section dividers* |
> | ⤷ `Router` *(Ch. 1 note, extended)* | 12 The components of a router 📊 |
> | ⤷ `Input Port Processing` | 13 Input port processing 📊 |
> | ⤷ `Longest Prefix Matching` | 14 Destination-based forwarding: longest prefix matching |
> | ⤷ `Switching Fabric` | 16 Switching via memory and via a bus · 17 Switching via an interconnection network |
> | ⤷ `Output Queueing` | 19 Output queueing and packet loss |
> | ⤷ `Head-of-Line Blocking` | 20 Input queueing and head-of-line blocking |
> | ⤷ `Active Queue Management` | 21 Dropping and marking: active queue management |
> | ⤷ `Packet Scheduling` | 23 Four scheduling policies · 24 Four scheduling policies on one burst |
> | **03 · The Internet Protocol** | 25 *part divider* · 27 · 32 · 38 · 43 · 46 *sub-section dividers* |
> | ⤷ `IPv4 Datagram` | 26 The IPv4 datagram and its header |
> | ⤷ `IP Address` *(Ch. 1 note, extended)* | 28 IP addresses and interfaces |
> | ⤷ `Subnet` | 29 Subnets: finding them in a network · 30 Naming a subnet: the shared prefix |
> | ⤷ `Subnet Mask` | 31 The subnet mask and CIDR notation |
> | ⤷ `Subnetting` | 33 The addresses inside one block · 34 Borrowing host bits to number subnets · 35 The subnetting procedure · 36 Worked example: six subnets from a /24 block · 37 Worked example: 500 hosts per subnet from a /16 block |
> | ⤷ `DHCP` | 39 The Dynamic Host Configuration Protocol (DHCP) 📊 |
> | ⤷ `Route Aggregation` | 40 Handing addresses down the hierarchy · 41 Hierarchical addressing and route aggregation · 42 When a customer changes provider |
> | ⤷ `Network Address Translation` | 44 Network address translation (NAT) · 45 Objections to NAT, and why it was adopted |
> | ⤷ `IPv6` | 47 The IPv6 datagram header |
> | ⤷ `MTU` | 48 A datagram too big for the next link |
> | ⤷ `Tunneling` | 49 Tunneling: IPv6 carried inside IPv4 📊 |
> | **04 · Computing Routes** | 50 *part divider* · 53 · 57 *sub-section dividers* |
> | ⤷ `Routing Algorithm` | 51 The network as a weighted graph 📊 · 52 Classifying routing algorithms |
> | ⤷ `Dijkstra's Algorithm` | 54 Dijkstra's algorithm: notation and steps · 55 Dijkstra's algorithm on a six-node network 📊 |
> | ⤷ `Route Oscillation` | 56 Load-sensitive link costs and route oscillation |
> | ⤷ `Bellman-Ford Equation` | 58 The Bellman-Ford equation |
> | ⤷ `Distance-Vector Algorithm` | 59 The distance-vector algorithm · 60 Distance vector: news spreads one hop per exchange · 61 Good news travels fast; bad news counts to infinity · 62 Poisoned reverse |
> | ⤷ `Link State vs Distance Vector` | 63 Link state and distance vector compared |
> | **05 · Routing Between Networks** | 64 *part divider* · 67 · 70 *sub-section dividers* |
> | ⤷ `Autonomous System` | 65 Hierarchical routing and autonomous systems |
> | ⤷ `OSPF` | 66 Intra-AS routing: Open Shortest Path First (OSPF) |
> | ⤷ `BGP` | 68 BGP sessions: external and internal · 69 Route advertisement: AS-PATH and NEXT-HOP 📊 |
> | ⤷ `Hot Potato Routing` | 71 Hot potato routing and the forwarding entry |
> | ⤷ `BGP Route Selection` | 72 BGP route selection: four rules in order |
> | ⤷ `IP Multicast` | 73 IP multicast, and why it rarely crosses AS boundaries |
> | **06 · A Programmable Control Plane** | 74 *part divider* · 77 · 81 *sub-section dividers* |
> | ⤷ `Generalized Forwarding` | 75 Generalized forwarding: match plus action · 76 One flow table in the role of five devices |
> | ⤷ `Software-Defined Networking` | 78 The software-defined networking (SDN) architecture 📊 · 80 A link failure, handled by the controller |
> | ⤷ `OpenFlow` | 79 OpenFlow: the messages between controller and switch 📊 |
> | ⤷ `ICMP` | 82 ICMP: the Internet Control Message Protocol |
> | ⤷ `Traceroute` | 83 Traceroute: finding the routers on a path |
> | ⤷ `Network Management` | 84 Network management: SNMP and NETCONF |
> | **One datagram, the whole chapter** | 85 Recap: one datagram, the whole chapter 📊 |
> | **Notes to Self** | 86 What this chapter left out |

Six parts over two weeks, one per teaching hour. The box is opened before its table is computed, and the address is taught before anything routes toward it.

| Hour | Part | Focus |
|---|---|---|
| 1 | 01 Forwarding and routing | deciding a route vs following one |
| 2 | 02 Inside a router | arriving bit → outgoing link |
| 3 | 03 The Internet Protocol | datagram, address, subnet, arithmetic |
| 4 | 04 Computing routes | two families of algorithm |
| 5 | 05 Routing between networks | policy when nobody owns both ends |
| 6 | 06 A programmable control plane | match + action; the decision off the box |

## 01 · Forwarding and Routing

![[Forwarding]]

![[Routing]]

![[Data Plane and Control Plane]]

![[Best-Effort Delivery]]

## 02 · Inside a Router

![[Router]]

![[Input Port Processing]]

![[Longest Prefix Matching]]

![[Switching Fabric]]

![[Output Queueing]]

![[Head-of-Line Blocking]]

![[Active Queue Management]]

![[Packet Scheduling]]

## 03 · The Internet Protocol

![[IPv4 Datagram]]

![[IP Address]]

![[Subnet]]

![[Subnet Mask]]

![[Subnetting]]

![[DHCP]]

![[Route Aggregation]]

![[Network Address Translation]]

![[IPv6]]

![[MTU]]

![[Tunneling]]

## 04 · Computing Routes

![[Routing Algorithm]]

![[Dijkstra's Algorithm]]

![[Route Oscillation]]

![[Bellman-Ford Equation]]

![[Distance-Vector Algorithm]]

![[Link State vs Distance Vector]]

## 05 · Routing Between Networks

![[Autonomous System]]

![[OSPF]]

![[BGP]]

![[Hot Potato Routing]]

![[BGP Route Selection]]

![[IP Multicast]]

## 06 · A Programmable Control Plane

![[Generalized Forwarding]]

![[Software-Defined Networking]]

![[OpenFlow]]

![[ICMP]]

![[Traceroute]]

![[Network Management]]

## One datagram, the whole chapter

*A laptop on campus to a server in a data center; TTL falls by one per forwarding device (slide 85)*

```mermaid
flowchart LR
    L["laptop<br>TTL 64"] -- "1 · DHCP configured it (Part 3)" --> CR["campus router<br>TTL 63"]
    CR -- "2 · longest prefix match (Part 2)" --> T["translator<br>TTL 62"]
    T -- "3 · NAT rewrites src to 138.76.29.7 (Part 3)" --> PR["provider router<br>TTL 61"]
    PR -- "4 · shortest paths inside AS 1 (Part 4)" --> B1["border router<br>TTL 60"]
    B1 -- "5 · BGP: policy + hot potato (Part 5)" --> B2["border router<br>TTL 59"]
    B2 -- "6 · flow table from a controller (Part 6)" --> SW["switch<br>TTL 58"]
    SW --> S["server"]
```

Delivered with a TTL of **58**, six lower — one per device that forwarded it. Nothing on the path promised it would arrive: **best effort throughout** (Part 1).

## Notes to Self

- Left for later: how a datagram crosses **one link** — sharing a medium, detecting bit errors, finding a neighbour's link-layer address (Ch. 5); what happens when a host **moves** (wireless, Ch. 6). Every algorithm here works unchanged over copper, fiber and radio.
- **The midterm favourite is Part 3's arithmetic** — drill [[Subnetting]] and [[Subnet Mask]]. Also hand-run [[Dijkstra's Algorithm]] and one [[Bellman-Ford Equation]] step. See [[04 - Equation Sheet]].

**The six learning outcomes:**

| # | Outcome | Part |
|---|---|---|
| 1 | Distinguish the job of deciding where traffic should go from the job of moving it there | 1 |
| 2 | Trace a datagram through a router, from the arriving bit to the outgoing link | 2 |
| 3 | Compute a subnet plan for a given block, and read any address as a network and a host | 3 |
| 4 | Derive the paths a network settles on, by both families of routing algorithm | 4 |
| 5 | Explain why routing between networks is decided by policy rather than distance | 5 |
| 6 | Program a forwarding table as match-plus-action rules, and say what moves when the control plane is centralized | 6 |
