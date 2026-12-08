A **segment** is the transport layer's unit of data: the application's message with a **transport header** in front. The header is a short run of fields, **port numbers first**, that only the transport layer at the far end reads (see [[Encapsulation]]).

**Sender, four steps:** a message arrives through the [[Socket]] → header values are chosen (source port, destination port, checksum…) → the segment is created → it is passed down to the network layer.
**Receiver, in reverse:** a segment arrives → header values are checked → the message is extracted → it is delivered up through **one** socket, chosen by two port numbers and two addresses.

| | Header size | Starts with |
|---|---|---|
| [[UDP]] | **8 bytes** | 16-bit source port, 16-bit destination port, length, checksum |
| [[TCP]] | **20 bytes** (no options) | the same 32 bits of ports, then sequence number, ACK number… (see [[TCP Segment Structure]]) |

UDP's **length** counts header + data, so it is at least 8.
