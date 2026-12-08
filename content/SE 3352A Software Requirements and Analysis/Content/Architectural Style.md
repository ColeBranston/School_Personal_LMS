An **architectural style** is a standard pattern for decomposing a system into subsystems and defining how they interact. Developers use one as the starting point for the initial [[Subsystem Decomposition]].

> [!important] There is no best architecture, only trade-offs between design goals
> Every style buys some [[Design Goals]] by spending others, and **simplicity** is spent most often. Real systems combine several styles.

The styles covered: [[Repository Architecture|Repository]] · [[Model-View-Controller|MVC]] · [[Client-Server Architecture|Client/server]] · [[Peer-to-Peer Architecture|Peer-to-peer]] · [[Multi-Tier Architecture|Multi-tier]] · [[Pipe and Filter Architecture|Pipe and filter]]

### Summary against the design goals (slide 45)

| Style | Maintain | Scale | Perform | Available | Secure | Simple |
|---|---|---|---|---|---|---|
| Repository | + | − | − | − | + | + |
| MVC | ++ |  | − |  |  | − |
| Client/server | + | − |  | − | ++ | + |
| Peer-to-peer | − | ++ | + | ++ | − | − |
| Multi-tier | ++ | + | − |  | + | + |
| Pipe and filter | + | + | ± |  |  | + |

*Key: ++ strong help · + helps · − costs · ± depends (more throughput, but conversion overhead) · blank = little effect*
