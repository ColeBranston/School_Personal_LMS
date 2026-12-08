A **switch** joins devices inside **ONE** [[Network]], forwarding by hardware address — the [[MAC Address]].

Forwarding decision: **MAC**. It never opens anything above the link layer (see [[Protocol Layering]]), which is why a switch can be cheap and fast.

**Chapter 5 additions — the link-layer switch.** It **stores each arriving frame** and sends it on toward its destination by MAC address. **Filtering** decides whether a frame is forwarded or dropped; **forwarding** chooses the interface it leaves by. Hosts never address the switch — it is **transparent**. Frames for one busy output wait in that port's output buffer.

**Switch table:** one entry per known adapter — MAC address, the interface that leads toward it, and the time the entry was made. It may hold some, not necessarily all, adapters.

**One lookup decides each frame:**

| Table says | Action |
|---|---|
| no entry | **flood** on every interface except the arrival one |
| same interface it arrived on | **discard** (filter) — it's already on its segment |
| another interface | **forward** on that interface only |

**Self-learning:** for every frame received, record the **source** MAC, the arrival interface and the time; delete an entry not refreshed within the **aging time** (e.g. 300 s: C silent 305 s → row removed). Nobody configures it — **plug-and-play**.

**Several switches** learn independently from the same frames: one flood teaches every switch where the sender is; but a reply that is **never flooded** teaches only the switches it crosses (S2 never learns where I is).

Compared with routers: [[Switches vs Routers]]. Splitting one set of switches into many LANs: [[VLAN]].
