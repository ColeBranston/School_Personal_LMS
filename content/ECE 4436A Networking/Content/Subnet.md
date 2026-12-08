A **subnet** is a group of interfaces that can reach each other **directly, without passing through a router**.

**How to find the subnets:**
1. Remove every router; its interfaces stay on their wires.
2. Each separate piece that remains is one subnet.
3. A switch joins interfaces into one subnet — **only a router separates**.
4. A wire **between two routers** is a piece too: a subnet of two interfaces.

*One router: 3 subnets. Three routers: 6 subnets — three with hosts and three router-to-router links. Each router has one interface in every subnet it joins.*

**Naming a subnet:** by its **network address** — the leading bits all its interfaces share, then host bits set to 0, then `/x`, the number of network bits. 223.1.1.1, .2 and .3 share their first 24 bits → **223.1.1.0/24**.

The administrator *assigns* every interface on a subnet the same network part; the network address is then *read* from it. Why /24? A choice: 24 bits name the subnet, 8 remain for interfaces (up to 254). Other networks split elsewhere — see [[Subnet Mask]] and [[Subnetting]].
