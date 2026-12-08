The **end-to-end principle**: a function that must hold between the two ends, such as error detection, **belongs at the ends**. Checks made inside the network cannot cover every point the data passes through.

**Example (slide 31):** a bit flips in a router's memory. Both link-layer frame checks pass (each covers only its own wire), and the router has no transport layer. Only the receiver's recomputed [[UDP Checksum]] fails.

Nothing between the hosts knows a transport header exists, so data lost inside the network can be noticed **only by the two end systems**.

> [!note] Still paying off
> CUBIC, BBR and QUIC needed no router changes — they are software at the two ends (Ch. 3 optional reading). [[Network Address Translation|NAT]] is criticized for violating this principle (Ch. 4).
