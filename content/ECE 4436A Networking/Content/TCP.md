**TCP** (Transmission Control Protocol) is the reliable, connection-oriented transport service: every byte arrives, in order, or the connection fails loudly.

- **Setup:** a handshake before any data moves.
- **Pacing:** flow control, so a fast sender can't drown a slow receiver.
- **Congestion:** backs off when the network is overloaded.
- No timing guarantee, minimum throughput, or security (see [[TLS]]).

**Used by:** [[HTTP]] (the Web) · FTP · [[SMTP]] · [[IMAP]] / [[POP]] · [[DASH]] streaming (a buffer absorbs the delay, so reliability is affordable).

**Chapter 3 additions — the seven services TCP gives an application**, each paid for in sequence numbers, timers, buffers and a handshake:

| # | Service | Means |
|---|---|---|
| 1 | **point to point** | one sender, one receiver per connection — never a group |
| 2 | **reliable byte stream** | every byte arrives once, in order; **no message boundaries** survive (two writes "HELLO" "WORLD" may be read as "HEL" "LOWO" "RLD") |
| 3 | **pipelined** | many segments in flight within a window ([[Pipelining]]) |
| 4 | **full duplex** | data flows both ways at once, each direction numbered separately; ACKs ride on data |
| 5 | **connection oriented** | a handshake agrees starting numbers and buffer sizes first ([[TCP Three-Way Handshake]]) |
| 6 | **flow controlled** | the receiver limits the sender to its free buffer ([[Flow Control]]) |
| 7 | **congestion controlled** | each sender slows when the network is congested ([[Congestion Window]]) |

TCP combines the mechanisms of [[Reliable Data Transfer]] and [[Pipelining]]: a GBN-like single timer and cumulative ACKs, with SR-like buffering of out-of-order segments. See [[TCP Segment Structure]], [[TCP Sequence and Acknowledgment Numbers]], [[TCP Reliable Transfer]].
