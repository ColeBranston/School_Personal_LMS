A **load balancer** — a **layer-4 switch** — owns an application's **public address**. Clients send requests to that address; it **chooses a host by load** and **translates the address** on the way in and on the way out, as [[Network Address Translation|NAT]] does.

*Slide 14:* the load balancer owns **203.0.113.10** — port 443 → hosts 1, 2, 3; port 993 → mail hosts. Request 2 from client 198.51.100.23:50001 is sent to **host 3 (10.0.3.13)**: its header now reads source 198.51.100.23:50001, destination **10.0.3.13:443**, and the reply's source is rewritten back to 203.0.113.10 on the way out. (The load bars at the end of the animation — 70 %, 65 %, 75 % — include the request just assigned.)

One public address, served by three hosts.
