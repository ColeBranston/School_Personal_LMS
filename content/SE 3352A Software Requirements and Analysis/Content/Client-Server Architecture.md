In the **client/server** [[Architectural Style|architectural style]], a **server** subsystem provides services to instances of other subsystems called **clients**, which handle interaction with the user. Clients request services through a remote procedure call or a common object broker (e.g. CORBA, Java RMI, HTTP). The server knows nothing about the clients. Client/server is a **specialization of the [[Repository Architecture|repository]] style**.

*Clients request services from one or more Servers. Figure 6-18 (slide 26)*

```mermaid
flowchart LR
    client["Client"] -.-> server["Server<br>«provided interfaces»<br>service1()<br>service2()<br>…<br>serviceN()"]
```

*The Web as an instance of client/server. Figure 6-19 (slide 26)*

```mermaid
flowchart LR
    safari["safari:WebBrowser"] -.-> tum["www.in.tum.de:WebServer"]
    iexp["iexplorer:WebBrowser"] -.-> tum
    lynx["lynx:WebBrowser"] -.-> tum
    lynx -.-> cmu["www.cs.cmu.edu:WebServer"]
    ff["firefox:WebBrowser"] -.-> cmu
```

> [!warning] Check against slide 26
> The browser-to-server arrows cross on the slide. Check which browsers point to which server.

**Practical examples:** the web (browsers request pages over HTTP) · email (mail apps fetch from an IMAP server) · online banking (all balances live on the bank's servers) · Solstice (laptops share screens through a central display server)

For the trade-offs against peer-to-peer, see [[Peer-to-Peer Architecture]].
