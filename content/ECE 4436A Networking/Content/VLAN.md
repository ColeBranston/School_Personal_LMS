**Broadcast domain:** the set of interfaces that one broadcast frame reaches. A switch extends it by flooding; a **router ends it**.

**One switched network is one broadcast domain** — three drawbacks (slide 66):
1. **No traffic isolation** — one ARP broadcast reaches 8 of 8 hosts in 3 of 3 departments.
2. **Managing users** — moving to another department needs a new cable.
3. **Inefficient use of switches** — 4 switches for 9 hosts, 16 of 32 ports empty. One switch would hold everyone, but alone it would separate nothing.

**Virtual local area network (VLAN):** switch ports configured **in software** to act as one separate LAN; the switch forwards frames only among them.
- **Port-to-VLAN table** (e.g. ports 2–7 → VLAN 10 EE, 8–15 → VLAN 20 CS). A broadcast from port 2 reaches only VLAN 10's ports.
- **Moving a user** = reassigning a port in software; no cable touched.

**Between VLANs:** no frame crosses inside the switch — traffic goes **through a router**, with one interface in each VLAN (each VLAN is its own subnet, e.g. 10.1.10.0/24 and 10.1.20.0/24). A→B: frame 1 in VLAN 10 to the router's VLAN-10 interface; frame 2 in VLAN 20 to B; same datagram. Vendors build the router into the switch: a **layer-3 switch**.

**VLAN trunking:** a **trunk port** belongs to every VLAN and joins two switches; each frame on its link carries a **tag** naming its VLAN. N VLANs: one cable and 2 ports, instead of N cables and 2N ports.

### The 802.1Q tag — 4 bytes, inserted after the source address

| Field | Bits | Notes |
|---|---|---|
| tag protocol identifier | 16 | **0x8100**, where an untagged frame has its type field; no type uses this value, so a tag is recognized at once |
| priority | 3 | 0–7, orders frames on a busy trunk |
| drop eligible | 1 | discarded first |
| **VLAN identifier** | 12 | 4096 values, **0 and 4095 reserved** → up to **4094 VLANs** |

The frame changed, so the switch that adds or removes the tag **recomputes the CRC**.
