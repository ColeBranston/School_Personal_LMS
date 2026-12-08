What crosses between two ASs depends on their **business agreements**; three ways to send one stream to four viewers in another AS differ in who makes the copies:

| Model | Who copies | Copies crossing the AS boundary | New agreement needed? |
|---|---|---|---|
| **Unicast** | the sender, one per viewer | **4** | no — existing contracts cover it |
| **IP multicast** (RFC 1112) | the **routers**, where paths divide; each keeps **state for the group** (G) | **1**, addressed to the group | **yes** — both ASs must agree to carry the group and keep its state |
| **CDN** ([[Content Delivery Network]]) | the content company's server **inside AS B** | **1**, ordinary unicast to the server | no — all unicast, one company deploys it alone |

An AS carries only the traffic its agreements cover. In practice few ASs agree to **inter-domain multicast (MSDP, RFC 3618)**, so multicast runs mostly **inside one network**, and live streams use CDNs.
