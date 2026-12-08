A **cyclic redundancy check (CRC)** is an error-detecting code: the sender appends $r$ check bits chosen so that the $d + r$ bits it sends **divide by an agreed generator with no remainder**, in modulo-2 arithmetic.

**Generator G:** a pattern of $r+1$ bits, **leftmost bit 1**, agreed in advance (fixed by standards, never negotiated). $G = 1001$ → $r = 3$.

### Modulo-2 arithmetic
No carries, no borrows: **addition and subtraction are both XOR**. $0\oplus0=0$, $0\oplus1=1$, $1\oplus0=1$, $1\oplus1=0$. Multiplying by $2^k$ appends $k$ zeros.

### The rule
$$D \cdot 2^r \oplus R = nG \;\Rightarrow\; D \cdot 2^r = nG \oplus R \;\Rightarrow\; R = \text{remainder}\left[\frac{D \cdot 2^r}{G}\right]$$

**Procedure:** append $r$ zeros to D → long-divide by G with XOR (leading bit 1: XOR G; leading 0: XOR 0000; bring down a bit) → the remainder (always $r$ bits) is R → send D followed by R.

### Worked example — D = 101110, G = 1001 (slide 21)
```
          101011        ← quotient (not needed)
     ┌───────────
1001 │ 101110000        ← D × 2³
       1001
       ----
        0101
        0000
        ----
         1010
         1001
         ----
          0110
          0000
          ----
           1100
           1001
           ----
            1010
            1001
            ----
             011        ← R
```
**Transmitted: 101110 011.**

### At the receiver
Divide **everything received** by G:
- `101110011` → remainder **000** → accept.
- One bit flipped, `101100011` → remainder **010** → error detected, discard.

### What it detects
1. **Every burst of $r$ or fewer** flipped bits.
2. **Every odd number** of flipped bits, with a suitably chosen G.
3. A longer burst with probability $1 - 0.5^r$; it is missed only when the error pattern is a multiple of G (e.g. a burst equal to `1001`).

*With r = 3, all 31 bursts of ≤ 3 bits on the slide are caught.* **CRC-32 (Ethernet, Wi-Fi):** a long burst slips through about **1 in 4.3 billion** times ($0.5^{32}$).

Computed on the [[Network Interface Card]] by a shift register and a few gates, as the bits leave.
