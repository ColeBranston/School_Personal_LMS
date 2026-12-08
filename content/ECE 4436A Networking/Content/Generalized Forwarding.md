**Generalized forwarding (match plus action):** based on the values in **several header fields** of an arriving packet, the switch picks **one of several actions** — not just "forward on the destination address" ([[Longest Prefix Matching]]).

**Flow table** — one rule per row:
- **Match** — tests header fields; `*` accepts any value. OpenFlow 1.0 offers **12** values, including arrival port, MAC addresses, IP source/destination, IP protocol, and transport ports.
- **Action** — forward to a port · drop · modify a field · send to the controller.
- **Counters** — each rule counts the packets it matches. The packets one rule matches form a **flow**.
- **Priority** — when several entries match, the highest-priority one acts. A **table-miss entry** (priority 0) catches everything else, usually *send to controller*.

*One flow table in the role of five devices (slide 76)*

| Behaves as | Prio | Match | Action |
|---|---|---|---|
| firewall | 60 | dst port 22 | drop |
| address translator | 50 | IP src 10.0.0.1, src port 3345 | rewrite source to 138.76.29.7, 5001, then forward(6) |
| load balancer | 40 | in port 3, IP dst 10.2.0.0/16 | forward(2) |
| load balancer | 40 | in port 4, IP dst 10.2.0.0/16 | forward(1) |
| switch | 30 | MAC dst 22:A7:23:11:E1:02 | forward(3) |
| router | 20 | IP dst 51.6.0.0/16 | forward(6) |
| no match | 0 | table-miss | send to controller |

So a [[Router]], [[Switch]], [[Firewall]], load balancer and [[Network Address Translation|NAT]] are all just different flow tables. Who writes the entries: [[Software-Defined Networking]].
