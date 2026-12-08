---
source: ECE4436-Chapter-06-Data-Center-and-Wireless-Networks.pdf
tags: [ECE4436A, Networking, DataCenter, Wireless]
---

# Chapter 6 — Data Center and Wireless Networks

> [!info]- Slide index — where each section comes from
> | Section of this note | Slides in the deck |
> |---|---|
> | *Intro and hour table* | 2 What you will be able to do · 3 Where this chapter goes |
> | **01 · Data Centers and Their Traffic** | 4 *part divider* · 9 *sub-section divider* |
> | ⤷ `Data Center` | 5 Data centers and cloud computing · 6 Inside a data center: hosts, racks and the TOR switch · 7 The cost of a data center · 8 One operator controls the whole network |
> | ⤷ `East-West Traffic` | 10 North-south and east-west traffic · 11 Sources of east-west traffic |
> | **02 · The Hierarchical Network** | 12 *part divider* · 15 *sub-section divider* |
> | ⤷ `Hierarchical Data Center Network` | 13 A hierarchical data center network 📊 |
> | ⤷ `Load Balancer` | 14 The load balancer |
> | ⤷ `Oversubscription` | 16 Oversubscription · 17 Host-to-host capacity in a tree · 18 Three ways to raise host-to-host capacity |
> | **03 · Clos Fabrics and Multipath** | 19 *part divider* · 24 *sub-section divider* |
> | ⤷ `Clos Network` | 20 A highly interconnected topology · 21 Clos networks: a large switch built from small ones 📊 |
> | ⤷ `Fat Tree` | 22 The fat tree: a Clos fabric from one switch size |
> | ⤷ `Bisection Bandwidth` | 23 Bisection bandwidth |
> | ⤷ `ECMP` | 25 Equal-cost multipath (ECMP) routing · 26 Spreading flows, not packets · 27 ECMP collisions |
> | **04 · What Changes Without a Wire** | 28 *part divider* |
> | ⤷ `Wireless Link Characteristics` | 29 Wireless link characteristics · 30 Signal-to-noise ratio and bit error rate |
> | ⤷ `Hidden Terminal Problem` | 31 The hidden terminal problem 📊 · 32 Why a radio cannot detect collisions |
> | **05 · The 802.11 Network** | 33 *part divider* |
> | ⤷ `Access Point` *(Ch. 1 note, extended)* | 34 Joining an 802.11 network |
> | ⤷ `CSMA-CA` | 35 Carrier sense multiple access with collision avoidance 📊 |
> | ⤷ `RTS-CTS` | 36 Request to send and clear to send 📊 |
> | ⤷ `802.11 Frame Addressing` | 37 The 802.11 frame's address fields 📊 |
> | **06 · Cellular Networks** | 38 *part divider* |
> | ⤷ `4G LTE Architecture` | 39 The 4G LTE architecture 📊 |
> | **One video call across the whole course** | 40 One video call across the whole course |

Six parts in one 3-hour class.

| Hour | Parts | Focus |
|---|---|---|
| 1 | 01–03 Inside the data center | its traffic, its tree, its fabric |
| 2 | 04 The wireless link | a fading, echoing signal; collisions that go unheard |
| 3 | 05–06 802.11 and cellular | joining, taking turns, three addresses; base stations and a core that tracks each device |

## 01 · Data Centers and Their Traffic

![[Data Center]]

![[East-West Traffic]]

## 02 · The Hierarchical Network

![[Hierarchical Data Center Network]]

![[Load Balancer]]

![[Oversubscription]]

## 03 · Clos Fabrics and Multipath

![[Clos Network]]

![[Fat Tree]]

![[Bisection Bandwidth]]

![[ECMP]]

## 04 · What Changes Without a Wire

![[Wireless Link Characteristics]]

![[Hidden Terminal Problem]]

## 05 · The 802.11 Network

![[Access Point]]

![[CSMA-CA]]

![[RTS-CTS]]

![[802.11 Frame Addressing]]

## 06 · Cellular Networks

![[4G LTE Architecture]]

## One video call across the whole course

A student on a bus joins a video call; every chapter does one job in it, and this chapter does two — the data center that serves the call and the radio link that carries it.

| Layer | Job in the call | Chapter |
|---|---|---|
| **Application** | finds the other side by name; exchanges video and chat messages | 2 |
| **Transport** | video in segments that are **never resent** (a late frame is useless); chat sent **reliably** | 3 |
| **Network** | each datagram routed across networks no one owns jointly, to servers in a data center that spreads the load | 4 and 6 |
| **Link** | every link carries the datagram in a new frame; on the first, the frame crosses the air and is **acknowledged** | 5 and 6 |

Protocols written by different people decades apart work together because each layer keeps its promise to the layer above and asks nothing else of it.

## Notes to Self

- Numbers to practise: oversubscription ratio and per-flow rate · fat-tree counts from k · bisection bandwidth · picking a rate from SNR. See [[06 - Equation Sheet]].
- Compare 802.11 with Ethernet: [[CSMA-CA]] *avoids* collisions and ACKs every frame; [[CSMA-CD]] *detects* them and never ACKs.

**The six learning outcomes:**

| # | Outcome | Part |
|---|---|---|
| 1 | Explain what a data center network is, who operates it, and why most of its traffic runs between its own hosts | 1 |
| 2 | Compute the oversubscription of a hierarchical network, and the rate each flow receives when many share a link | 2 |
| 3 | Describe how a Clos fabric and ECMP give any two racks many paths | 3 |
| 4 | Explain why a wireless link loses more bits, choose a rate from its SNR, and say why a radio can't detect a collision | 4 |
| 5 | Trace an 802.11 station from joining an AP to an acknowledged frame, and fill in its three addresses | 5 |
| 6 | Describe the elements of a 4G network, and which carry a device's data and which only control it | 6 |
