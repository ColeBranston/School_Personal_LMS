**Taking-turns protocols** let nodes take turns without a fixed schedule and without colliding at all.

### Polling
A **master node** invites the others to transmit **one at a time**, in a fixed order, each up to a maximum number of frames.
- **Polling delay** — every frame waits for an invitation, even a silent node is polled.
- **Single point of failure** — no master, no transmissions; the whole channel stops.
- Used by **Bluetooth**, with a phone or computer as the master.

### Token passing
A **token** — a small special frame — is passed node to node in a fixed order (a **logical ring**, no master); only its holder may transmit, up to a maximum number of frames. A node with nothing to send passes it straight on.
- **Token overhead** — every pass uses the channel and carries no data.
- **Latency** — a node with frames waits until the token reaches it.
- **Single point of failure** — a failed node or a lost token stops every node; recovery needs extra machinery.

Gains: no collisions, no idle shares. Gives up: decentralization ([[Multiple Access Protocol]]).
