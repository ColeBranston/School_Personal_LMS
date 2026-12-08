---
source: ECE4436-Chapter-03-The-Transport-Layer.pdf
tags: [ECE4436A, Networking, TransportLayer]
---

# Chapter 3 — The Transport Layer

> [!info]- Slide index — where each section comes from
> | Section of this note | Slides in the deck |
> |---|---|
> | *Intro and hour table* | 2 Learning outcomes · 3 The structure of this chapter |
> | **01 · What Transport Adds** | 4 *part divider* · 9 *sub-section divider* |
> | ⤷ `Transport Layer` | 5 The socket: the top of the transport layer · 6 Logical communication between processes · 7 Only the end systems implement the transport layer 📊 · 8 An analogy for the transport and network layers · 11 TCP and UDP: the two Internet transport protocols · 13 What the end systems can and cannot repair |
> | ⤷ `Segment` | 10 Transport-layer actions at the sender and the receiver · 17 Port numbers in the segment header |
> | ⤷ `Best-Effort Delivery` | 12 Best-effort delivery: what may happen to a segment |
> | **02 · Ports and Demultiplexing** | 14 *part divider* · 20 *sub-section divider* |
> | ⤷ `Multiplexing and Demultiplexing` | 15 An analogy: cars sharing one highway · 16 Multiplexing and demultiplexing 📊 · 19 The source port number: addressing the reply |
> | ⤷ `Port Number` *(Ch. 2 note, extended)* | 18 Port number ranges |
> | ⤷ `UDP and TCP Demultiplexing` | 21 Sockets at a UDP server and at a TCP server · 22 Connectionless demultiplexing in UDP · 23 Connection-oriented demultiplexing in TCP · 24 Why UDP needs two values and TCP needs four · 25 Web servers: one port, many connection sockets |
> | **03 · Connectionless Transport: UDP** | 26 *part divider* · 29 *sub-section divider* |
> | ⤷ `UDP` *(Ch. 2 note, extended)* | 27 Advantages of UDP over TCP · 28 Applications that run over UDP |
> | ⤷ `UDP Checksum` | 30 Checksum: a summary sent with the data · 32 The segment as a sequence of sixteen-bit words · 33 Computing the UDP checksum at the sender · 34 A second example: a carry from the first two words · 35 Checking the UDP checksum at the receiver · 36 What the UDP checksum cannot detect · 37 After a failed checksum: UDP discards, TCP recovers |
> | ⤷ `End-to-End Principle` | 31 Why UDP checks for errors end to end |
> | **04 · Building Reliable Transfer** | 38 *part divider* · 42 · 46 · 52 · 60 *sub-section dividers* |
> | ⤷ `Reliable Data Transfer` | 39 Reliable data transfer: service and implementation · 40 The four calls of the reliable transfer interface · 43 rdt1.0: events, conditions and actions · 44 rdt1.0: transfer over a perfectly reliable channel 📊 · 45 rdt1.0: what it provides and what it lacks |
> | ⤷ `Finite-State Machine` | 41 Finite-state machines: the notation 📊 |
> | ⤷ `ARQ` | 47 rdt2.0: a channel with bit errors · 48 rdt2.0: events, conditions and actions · 49 rdt2.0: sender and receiver 📊 · 50 rdt2.0: what it provides and what it lacks · 51 The flaw in rdt2.0: a corrupted ACK or NAK |
> | ⤷ `One-Bit Sequence Numbers` | 53 rdt2.1: why a one-bit sequence number suffices · 54 rdt2.1: events, conditions and actions · 55 rdt2.1: sender and receiver · 56 rdt2.1: what it provides and what it lacks · 57 rdt2.2: events, conditions and actions · 58 rdt2.2: sender and receiver 📊 · 59 rdt2.2: what it provides and what it lacks |
> | ⤷ `Alternating-Bit Protocol` | 61 rdt3.0: events, conditions and actions · 62 rdt3.0: a lossy channel and a countdown timer 📊 · 63 rdt3.0 in operation: a lost packet 📊 · 64 rdt3.0 in operation: a lost acknowledgment · 65 rdt3.0 in operation: a premature timeout · 66 rdt3.0: what it provides and what it lacks |
> | **05 · Pipelined Reliable Transfer** | 67 *part divider* · 72 · 74 *sub-section dividers* |
> | ⤷ `Sender Utilization` | 68 The performance of stop-and-wait · 70 Utilization with N packets in flight |
> | ⤷ `Pipelining` | 69 Pipelining: several packets in flight · 71 What pipelining requires |
> | ⤷ `Go-Back-N` | 73 Go-Back-N: a sliding-window protocol 📊 |
> | ⤷ `Selective Repeat` | 75 Selective Repeat: a window at both ends · 76 Selective Repeat: a new packet or a retransmission? · 77 The window-size rule for Selective Repeat |
> | **06 · TCP: the Service and Segment** | 78 *part divider* |
> | ⤷ `TCP` *(Ch. 2 note, extended)* | 79 The services TCP provides |
> | ⤷ `TCP Segment Structure` | 80 The TCP segment structure |
> | ⤷ `TCP Sequence and Acknowledgment Numbers` | 81 Sequence numbers count bytes, not segments · 82 Sequence and acknowledgment numbers in practice 📊 |
> | **07 · TCP in Operation** | 83 *part divider* · 87 · 94 *sub-section dividers* |
> | ⤷ `TCP Reliable Transfer` | 84 The TCP sender: data, timeouts and acknowledgments · 85 The TCP receiver: when to send an acknowledgment · 86 A cumulative acknowledgment covers a lost one |
> | ⤷ `TCP Timeout` | 88 Choosing the retransmission timeout · 89 Measuring the round-trip time · 90 Estimating the round-trip time · 91 Setting the retransmission timeout · 92 Doubling the timeout interval |
> | ⤷ `Fast Retransmit` | 93 Fast retransmit: resending before the timer expires 📊 |
> | ⤷ `TCP Three-Way Handshake` | 95 Why two messages are not enough · 96 The three-way handshake 📊 |
> | ⤷ `TCP Connection Teardown` | 97 Closing a TCP connection 📊 |
> | **08 · Flow and Congestion Control** | 98 *part divider* · 102 · 106 *sub-section dividers* |
> | ⤷ `Flow Control` | 99 Flow control: the receive buffer can overflow · 100 The receive window: how much room is left · 101 A zero receive window and the one-byte probe |
> | ⤷ `Congestion Control` | 103 Congestion control is not flow control · 104 The three costs of congestion · 105 End-to-end versus network-assisted control |
> | ⤷ `Congestion Window` | 107 The congestion window: a limit the sender sets itself · 108 AIMD: additive increase, multiplicative decrease 📊 · 115 Average TCP throughput |
> | ⤷ `Slow Start` | 109 Slow start: the window doubles every round trip · 110 The slow-start threshold and congestion avoidance |
> | ⤷ `TCP Tahoe and Reno` | 111 Timeout versus three duplicate acknowledgments |
> | **One file transfer, start to finish** | 112 Recap: one file transfer, start to finish 📊 |
> | **09 · Optional Reading (not examinable)** | 114 *part divider* · 118 *sub-section divider* · 116 Fairness: AIMD converges to equal shares · 117 Limits of fairness · 119 TCP CUBIC · 120 Delay-based congestion control and QUIC |
> | **Notes to Self** | 113 What this chapter left out |

Eight taught parts in six hours over two weeks, plus an optional ninth. Nothing is used before the slide that introduces it.

| Hour | Part | Focus |
|---|---|---|
| 1 | 01 What transport adds | host to host → process to process |
| 2 | 02 Ports and demultiplexing · 03 UDP | finding the right socket; the protocol that promises nothing |
| 3–4 | 04 Building reliable transfer · 05 Pipelining | one repair at a time; many packets in flight |
| 5 | 06 TCP segment · 07 TCP in operation | the connection, end to end |
| 6 | 08 Flow and congestion control | limits on the sending rate |

## 01 · What Transport Adds

![[Transport Layer]]

![[Segment]]

![[Best-Effort Delivery]]

## 02 · Ports and Demultiplexing

![[Multiplexing and Demultiplexing]]

![[Port Number]]

![[UDP and TCP Demultiplexing]]

## 03 · Connectionless Transport: UDP

![[UDP]]

![[UDP Checksum]]

![[End-to-End Principle]]

## 04 · Building Reliable Transfer

![[Reliable Data Transfer]]

![[ARQ]]

![[One-Bit Sequence Numbers]]

![[Alternating-Bit Protocol]]

## 05 · Pipelined Reliable Transfer

![[Sender Utilization]]

![[Pipelining]]

![[Go-Back-N]]

![[Selective Repeat]]

## 06 · TCP: the Service and Segment

![[TCP]]

![[TCP Segment Structure]]

![[TCP Sequence and Acknowledgment Numbers]]

## 07 · TCP in Operation

![[TCP Reliable Transfer]]

![[TCP Timeout]]

![[Fast Retransmit]]

![[TCP Three-Way Handshake]]

![[TCP Connection Teardown]]

## 08 · Flow and Congestion Control

![[Flow Control]]

![[Congestion Control]]

![[Congestion Window]]

![[Slow Start]]

![[TCP Tahoe and Reno]]

## One file transfer, start to finish

*A laptop uploads a photo to a server; every part of the chapter happens to that one transfer (slide 112)*

```mermaid
sequenceDiagram
    participant L as Laptop (port 50123)
    participant R as Router
    participant S as Server (port 443)
    Note over L,S: Part 2 · the app writes into a socket, ports pick the process at each end
    L->>S: SYN
    S->>L: SYNACK
    L->>S: ACK (Part 7 · three-way handshake)
    Note over L: cwnd = 3 MSS
    L->>S: Seq 0, 1460, 2920
    S->>L: ACK 4380 (cwnd +1 → 4 MSS)
    L-xR: Seq 4380 dropped at a full router queue
    L->>S: Seq 5840, 7300, 8760
    S->>L: ACK 4380 ×3 (duplicates)
    Note over L: fast retransmit, cwnd 4 → 2 MSS (AIMD)
    L->>S: Seq 4380, again
    S->>L: ACK 10220
    L->>S: FIN
    S->>L: ACK
    S->>L: FIN
    L->>S: ACK (Part 7 · teardown)
```

> [!warning] Diagram check
> The slide's exact count of duplicate ACKs and the order of the second burst are drawn from the slide text; check against slide 112 if it matters.

## 09 · Optional Reading (not examinable)

- **Average throughput** ≈ 0.75 · W · MSS / RTT — the sawtooth's midpoint (in [[Congestion Window]]).
- **Fairness:** two connections sharing link R, same RTT, both in congestion avoidance. Additive increase moves the pair of rates at 45° (gap stays); multiplicative decrease halves both (gap halves). AIMD converges on **R/2 each**, link full.
- **Limits of fairness** — none breaks a rule, because no rule requires fairness: **different RTTs** (a 20 ms connection grows 10× as often as a 200 ms one) · **UDP doesn't back off** and takes what TCP gives up · **parallel connections** (fairness is per connection: 1 connection among 10 gets R/10; 11 connections get 11R/20).
- **TCP CUBIC** (default in Linux, Windows, macOS): cut to 0.7 × W_max, then $W(t) = C(t-K)^3 + W_{max}$, C = 0.4 — concave fast climb back to W_max, flat near it, convex probe beyond. From W_max = 1000: K ≈ 9.1 s; after 16 s CUBIC sent ~155,000 segments vs Reno ~93,000.
- **Delay-based (BBR, Google):** once the link is full, more data only lengthens the queue; BBR slows *before* the loss, pacing to the bottleneck rate and minimum RTT.
- **QUIC:** transport rebuilt over UDP in the app's own process (streams, reliability, congestion control, TLS); a lost packet holds up one stream, not the page. None of these needed a router change — the [[End-to-End Principle]] still paying.

## Notes to Self

- What's left for later chapters: how a segment finds its way (Ch. 4 — routing, IP addresses), what happens while it waits in a router buffer, what a router drops or marks (Ch. 4–5).
- Practise: one's-complement checksums by hand · utilization with N in flight · SR window rule · seq/ACK numbers · EstimatedRTT/DevRTT/Timeout · cwnd after timeout vs 3 dup ACKs. See [[03 - Equation Sheet]].

**The eight learning outcomes:**

| # | Verb | Outcome | Part |
|---|---|---|---|
| 1 | Explain | what a transport protocol adds to a network that only carries packets between hosts | 1 |
| 2 | Trace | an arriving segment to the one socket it belongs to, under both transport protocols | 2 |
| 3 | Explain | why an app chooses UDP, and compute the checksum that detects a damaged segment | 3 |
| 4 | Build | a protocol that is correct over a channel that corrupts and loses packets, one repair at a time | 4 |
| 5 | Compute | what stop-and-wait wastes, and trace how Go-Back-N and Selective Repeat recover a loss | 5 |
| 6 | Interpret | the services TCP provides and its segment, whose sequence numbers count bytes | 6 |
| 7 | Dissect | a connection: how it recovers a loss, sets its timer, and opens and closes | 7 |
| 8 | Judge | how much a TCP sender may send: within rwnd and within a cwnd it grows and cuts after each kind of loss | 8 |
