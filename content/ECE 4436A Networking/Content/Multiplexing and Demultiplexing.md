- **Multiplexing** (sending host): gathering data from several sockets, adding a header to each piece to make a [[Segment]], and passing the segments to the network layer.
- **Demultiplexing** (receiving host): reading the header of each arriving segment and delivering its data to the correct [[Socket]].

**Analogy:** cars from three on-ramps merge into one highway lane; in the arrival city each car leaves at the exit whose number it carries, whatever lane it started in. On-ramp = sending socket · highway = network path · number on the car = destination port · exit = receiving socket.

*Three processes share one network path; the receiver sorts by port (slide 16)*

```mermaid
flowchart LR
    subgraph S["sending host · transport layer"]
        p1["process 1 · port 5000"]
        p2["process 2 · port 5001"]
        p3["process 3 · port 5002"]
    end
    net(["network layer: one path"])
    subgraph R["receiving host · transport layer"]
        w["web server · 80"]
        d["name server · 53"]
        m["mail server · 25"]
    end
    p1 -- "multiplex" --> net
    p2 --> net
    p3 --> net
    net -- "dst port 80" --> w
    net -- "dst port 53" --> d
    net -- "dst port 25" --> m
```

**The source port is the return address.** A request's source IP and source port are copied into the reply's destination, so a server needs no prior knowledge of a client's port; one server socket can answer any number of clients.

How the receiver picks the socket differs between protocols: see [[UDP and TCP Demultiplexing]].
