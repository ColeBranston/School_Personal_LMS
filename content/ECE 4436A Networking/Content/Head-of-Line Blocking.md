**Head-of-line (HOL) blocking:** a packet behind the head of an **input queue** waits, although the output port it is bound for is **idle**, because only the packet at the head is offered to the fabric and an output port accepts one packet per slot.

*Slide 20:* two input queues both hold a packet for output port 2 at their heads; the packet C behind one of them is bound for idle port 3 but waits two slots. **No link was overloaded and no packet was lost** — the order of one queue left port 3 idle while a packet for it sat in the router.

> [!note] Same name, different layer
> HTTP/1.1 over TCP has its own head-of-line blocking (one lost segment stalls every object), which QUIC avoids — see [[UDP]] and [[HTTP 2 and HTTP 3]].
