Each socket is a row in the host's socket table; **demultiplexing is a search of that table**. The number of values in the key is the number it takes to name the thing.

| | [[UDP]] — connectionless | [[TCP]] — connection-oriented |
|---|---|---|
| A socket is… | a **mailbox** | **one conversation** |
| Key | **two-tuple**: destination IP + destination port | **four-tuple**: source IP, source port, destination IP, destination port |
| Server sockets | **one** (`bind()`) for every client | a **welcoming socket** (`bind()`, `listen()`) + one **connection socket per client** (`accept()`) |
| Source fields | not read for delivery; handed to the app so it can reply | part of the key |

- **Two-tuple:** every segment arriving with that destination pair reaches the same socket, whichever host and port sent it. A mailbox is named by its own end because its senders change.
- **Four-tuple:** three connections can share port 80 and still reach three sockets, because no two carry the same four values. A conversation is named by both of its ends.

*Server B, port 80, after three clients connect (slides 21–23)*

| Source | Destination | Socket |
|---|---|---|
| any, any | B, 80 | welcoming socket (new-connection requests only) |
| A, 9157 | B, 80 | connection socket 1 |
| C, 5775 | B, 80 | connection socket 2 |
| C, 9157 | B, 80 | connection socket 3 |

Same port 9157 on A and C, still distinct: the source **address** differs.

**Web servers:** every connection shares port 80, so a server never runs out of port numbers; it runs out of **memory for connection sockets**. [[Non-Persistent HTTP]] creates and closes a socket per object (3 objects → 3 sockets); [[Persistent HTTP]] uses one.
