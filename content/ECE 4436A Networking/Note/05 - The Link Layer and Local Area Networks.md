---
source: ECE4436-Chapter-05-The-Link-Layer-and-Local-Area-Networks.pdf
tags: [ECE4436A, Networking, LinkLayer, LAN]
---

# Chapter 5 — The Link Layer and Local Area Networks

> [!info]- Slide index — where each section comes from
> | Section of this note | Slides in the deck |
> |---|---|
> | *Intro and hour table* | 2 What you will be able to do · 3 Where this chapter goes |
> | **01 · Link-Layer Services** | 4 *part divider* · 7 *sub-section divider* |
> | ⤷ `Link Layer` | 5 Nodes, links and frames · 6 Different links, different link-layer protocols · 8 Link-layer services · 9 Reliable delivery on a link |
> | ⤷ `Network Interface Card` | 10 The network interface card |
> | ⤷ `Point-to-Point and Broadcast Links` | 11 Point-to-point and broadcast links |
> | **02 · Error Detection** | 12 *part divider* · 14 · 18 *sub-section dividers* |
> | ⤷ `Error Detection` | 13 Error detection with check bits |
> | ⤷ `Parity Check` | 15 Single-bit parity · 16 Two-dimensional parity and error correction · 17 The Internet checksum and the link layer |
> | ⤷ `Cyclic Redundancy Check` | 19 Modulo-2 arithmetic · 20 The cyclic redundancy check · 21 Computing the check bits: a worked example · 22 Checking a frame at the receiver · 23 What a cyclic redundancy check detects |
> | **03 · Multiple Access Protocols** | 24 *part divider* · 28 · 30 · 34 · 40 *sub-section dividers* |
> | ⤷ `Multiple Access Protocol` | 25 The multiple access problem · 26 The ideal multiple access protocol · 27 Three classes of multiple access protocol · 43 Multiple access protocols compared |
> | ⤷ `Channel Partitioning` | 29 Time-division and frequency-division multiple access |
> | ⤷ `ALOHA` | 31 Random access and random backoff · 32 Slotted ALOHA · 33 Pure ALOHA |
> | ⤷ `CSMA` | 35 Carrier sense multiple access (CSMA) · 36 Propagation delay and collisions in CSMA |
> | ⤷ `CSMA-CD` | 37 CSMA with collision detection (CSMA/CD) · 38 The Ethernet CSMA/CD algorithm 📊 · 39 Binary exponential backoff |
> | ⤷ `Taking-Turns Protocols` | 41 Polling · 42 Token passing |
> | **04 · Link-Layer Addressing** | 44 *part divider* · 48 · 51 *sub-section dividers* |
> | ⤷ `MAC Address` *(Ch. 1 note, extended)* | 45 MAC addresses · 46 MAC addresses and IP addresses · 47 The destination address filter |
> | ⤷ `ARP` | 49 The Address Resolution Protocol (ARP) · 50 ARP: the query and the reply 📊 |
> | ⤷ `Default Gateway` | 52 Choosing the next hop: destination or default gateway · 53 Addressing a datagram across two subnets 📊 |
> | **05 · Ethernet and Switches** | 54 *part divider* · 58 · 63 *sub-section dividers* |
> | ⤷ `Ethernet` | 55 Ethernet: from a shared bus to a switched star · 56 The Ethernet frame · 57 Ethernet: connectionless and unreliable |
> | ⤷ `Switch` *(Ch. 1 note, extended)* | 59 The link-layer switch · 60 Forwarding and filtering · 61 Self-learning · 62 Self-learning across interconnected switches |
> | ⤷ `Switches vs Routers` | 64 Layers processed by switches and routers 📊 |
> | **06 · Virtual Networks** | 65 *part divider* |
> | ⤷ `VLAN` | 66 Broadcast domains in a switched network · 67 Virtual local area networks (VLANs) · 68 Forwarding between VLANs · 69 VLAN trunking · 70 The 802.1Q VLAN tag |
> | **07 · A Web Page Request** | 71 *part divider* · 74 *sub-section divider* |
> | ⤷ `A Day in the Life of a Web Request` | 72 A day in the life of a web page request · 73 Obtaining an address: DHCP · 75 Finding the gateway: ARP · 76 Resolving the server's name: DNS · 77 Fetching the page: TCP and HTTP · 78 Recap: one request, every layer 📊 |
> | **Notes to Self** | 79 What this chapter left out |

Seven parts in five teaching hours, following the frame: what a link must do, how damage is detected, how a shared channel is divided, how a frame names its destination, and the devices that forward it.

| Hour | Parts | Focus |
|---|---|---|
| 1 | 01 Link-layer services | what a link does for a datagram, and where |
| 2 | 02 Error detection | parity, checksums, the CRC |
| 3 | 03 Multiple access | partition, contend, or take turns |
| 4 | 04 Addressing · 05 Ethernet and switches | the hardware address; frames, self-learning switches |
| 5 | 06 Virtual networks · 07 A web page request | several LANs on one set of switches; every layer at once |

## 01 · Link-Layer Services

![[Link Layer]]

![[Network Interface Card]]

![[Point-to-Point and Broadcast Links]]

## 02 · Error Detection

![[Error Detection]]

![[Parity Check]]

![[Cyclic Redundancy Check]]

## 03 · Multiple Access Protocols

![[Multiple Access Protocol]]

![[Channel Partitioning]]

![[ALOHA]]

![[CSMA]]

![[CSMA-CD]]

![[Taking-Turns Protocols]]

## 04 · Link-Layer Addressing

![[MAC Address]]

![[ARP]]

![[Default Gateway]]

## 05 · Ethernet and Switches

![[Ethernet]]

![[Switch]]

![[Switches vs Routers]]

## 06 · Virtual Networks

![[VLAN]]

## 07 · A Web Page Request

![[A Day in the Life of a Web Request]]

## Notes to Self

- **Revise (slide 79):** (1) compute CRC check bits by hand and check a received frame · (2) walk a datagram across two subnets — IP end to end, MAC hop by hop · (3) fill a switch table by self-learning and say when a switch floods, forwards or filters.
- Left out: **wireless links** (a radio can't detect a collision while transmitting; stations may not hear each other, so 802.11 *avoids* collisions) and **data center networks** → Chapter 6. Virtual networks at data-center scale and PPP: not taught further.
- See [[05 - Equation Sheet]].

**The seven learning outcomes:**

| # | Outcome | Part |
|---|---|---|
| 1 | Explain the services a link-layer protocol provides, and where in a host they are implemented | 1 |
| 2 | Compute parity bits and a CRC, and decide whether a received frame is accepted | 2 |
| 3 | Compare channel partitioning, random access and taking-turns protocols | 3 |
| 4 | Trace a datagram across two subnets, naming link- and network-layer addresses in every frame | 4 |
| 5 | Distinguish hubs, switches and routers by what each reads, learns and forwards | 5 |
| 6 | Explain how VLANs split one set of switches into separate broadcast domains | 6 |
| 7 | Trace one web page request through every layer | 7 |
