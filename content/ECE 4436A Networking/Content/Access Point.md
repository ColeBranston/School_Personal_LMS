An **access point** does a [[Switch]]'s job over radio: it joins devices inside one network, forwarding by [[MAC Address]].

Forwarding decision: **MAC**. Only the medium differs.

**Chapter 6 additions — joining an 802.11 network.** An access point and its stations form a **basic service set (BSS)**; each AP sits on a channel and periodically sends **beacons** carrying its **SSID** (service set identifier, e.g. `campus`) and its [[MAC Address]].
1. The station **hears each AP's beacons** (AP1 channel 1, AP2 channel 6, both SSID campus).
2. It **chooses one** (e.g. the strongest) and **associates** with it.
3. Only then can it obtain an address on **that AP's subnet** via [[DHCP]] (10.1.0.23) and send datagrams. To the rest of the Internet it is now an ordinary host on that subnet.

Taking turns on the air: [[CSMA-CA]]. Frame addresses: [[802.11 Frame Addressing]].
