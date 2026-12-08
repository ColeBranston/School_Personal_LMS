**Subnetting** divides one address block into subnets by **borrowing host bits**. This is the arithmetic the midterm has always asked.

### Addresses inside one block
With $h = 32 - x$ host bits the block holds $2^h$ addresses:
- **Network address** — the first, all host bits 0; names the subnet, never a host.
- **Broadcast address** — the last, all host bits 1; reaches every host, never a host.
- **Hosts** — everything between: network + 1 to broadcast − 1, so $2^h - 2$ usable.

*223.1.1.0/24:* h = 8, 256 addresses, network .0, hosts .1–.254 (254), broadcast .255.
*200.23.16.0/23:* h = 9 puts one host bit in the third octet → 200.23.16.0 to 200.23.17.255, **510** hosts.

### Borrowing bits
Each borrowed bit cuts every subnet in two. $b$ bits divide a /24 into $2^b$ subnets of $2^{8-b}$ addresses, and $2^b \times 2^{8-b} = 256$ always — the block is divided, no address is added. Only host bits can be borrowed; the network bits are fixed by the provider.

### The four-step procedure for a.b.c.d/x
1. **Host bits in the block:** $32 - x$.
2. **Bits borrowed, b** (the only choice): the fewest with $2^b \ge$ subnets needed. *If hosts are counted instead:* $h$ = the fewest with $2^h - 2 \ge$ hosts needed, and $b$ takes the rest.
3. **Subnet prefix and mask:** $/(x + b)$; mask = $x+b$ ones.
4. **Block size:** $h = 32 - x - b$; each subnet has $2^h$ addresses, and subnet $k$ starts at $k \times 2^h$ (in the octet where the host bits begin).

### Worked example 1 — at least 6 subnets from 192.168.50.0/24
1. 8 host bits. 2. $2^2 = 4 < 6 \le 2^3 = 8$ → **b = 3**. 3. **/27**, mask **255.255.255.224** (128+64+32). 4. $h = 5$, block **32**, 30 usable hosts.

| k | Bits | Network | Usable hosts | Broadcast |
|---|---|---|---|---|
| 0 | 000 | 192.168.50.0 | .1–.30 | .31 |
| 1 | 001 | 192.168.50.32 | .33–.62 | .63 |
| 2 | 010 | 192.168.50.64 | .65–.94 | .95 |
| 3 | 011 | 192.168.50.96 | .97–.126 | .127 |
| 4 | 100 | 192.168.50.128 | .129–.158 | .159 |
| 5 | 101 | 192.168.50.160 | .161–.190 | .191 |
| 6 | 110 | 192.168.50.192 | .193–.222 | .223 |
| 7 | 111 | 192.168.50.224 | .225–.254 | .255 |

Eight subnets: six were required, but 3 bits always name 8. Outside, the ISP still routes one /24.

### Worked example 2 — at least 500 hosts per subnet from 172.16.0.0/16
1. 16 host bits. 2. Hosts first: $2^9 - 2 = 510 \ge 500$ → **h = 9**, **b = 16 − 9 = 7** → $2^7 = 128$ subnets. 3. **/23**, mask **255.255.254.0** (third octet 128+…+2 = 254). 4. Block **512** = two values of the third octet → subnet $k$ starts at 172.16.$(2k)$.0.

| k | Network | Usable hosts | Broadcast |
|---|---|---|---|
| 0 | 172.16.0.0 | 172.16.0.1 – 172.16.1.254 | 172.16.1.255 |
| 1 | 172.16.2.0 | 172.16.2.1 – 172.16.3.254 | 172.16.3.255 |
| 2 | 172.16.4.0 | 172.16.4.1 – 172.16.5.254 | 172.16.5.255 |
| … | … | … | … |
| 127 | 172.16.254.0 | 172.16.254.1 – 172.16.255.254 | 172.16.255.255 |

Every /23 starts at an **even** third octet.

> [!tip] Exam checklist
> Did the question count **subnets** or **hosts**? Hosts → remember the **−2**. Then: mask, block size, first/last/broadcast of the subnet asked for.
