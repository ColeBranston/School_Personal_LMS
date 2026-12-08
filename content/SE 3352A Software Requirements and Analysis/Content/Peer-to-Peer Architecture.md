**Peer-to-peer** is a generalization of the [[Client-Server Architecture|client/server]] style in which every subsystem can act as **both client and server**: each one can request and provide services.

*Peers request services from, and provide services to, other peers. Figure 6-20 (slide 27)*

```mermaid
classDiagram
    class Peer {
        service1()
        service2()
        serviceN()
    }
    Peer "* requester" -- "* provider" Peer
```

### Client/server vs. peer-to-peer (slide 29)

| Design goal | Client/server | Peer-to-peer |
|---|---|---|
| **Security** | + One place to authenticate and patch | − Every peer holds data and must be trusted |
| **Consistency** | + One authoritative copy of the data | − Copies on many peers can conflict |
| **Simplicity** | + Easier to build, debug and monitor | − Discovery, churn and firewalls |
| **Scalability** | − Server capacity must grow with clients | + Every new peer adds capacity |
| **Availability** | − The server is a single point of failure | + No single point of failure |
| **Cost** | − The provider pays for servers | + Users share their own resources |

> [!tip] Most real systems are hybrids
> A server handles login and finding peers, then peers exchange the heavy data directly. You keep client/server's security for identity and gain peer-to-peer's scalability for traffic.

**Practical examples:** BitTorrent (peers download pieces from, and upload to, other peers) · blockchains (every node keeps a copy of the ledger) · video calls with WebRTC (audio and video flow directly between participants) · TeamViewer (two machines connect directly after a brokered setup)

> [!question] In-class activity: server or peers? (5 min)
> For each scenario, choose client/server, peer-to-peer or a hybrid, and name the two design goals that decided it:
> - (A) an online exam for 400 students
> - (B) sharing a 4 GB lecture video with the class on slow campus Wi-Fi
> - (C) a two-player online chess game with rankings
>
> **Discuss:** Which scenario caused the most disagreement in your group, and which design goal was behind it?
