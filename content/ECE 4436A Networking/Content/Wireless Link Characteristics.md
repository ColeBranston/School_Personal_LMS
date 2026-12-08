**Wireless link characteristics:** a radio signal **weakens with distance**, **picks up other transmitters' energy as noise**, and is **blurred by its own reflections**, so **bit errors are normal rather than rare**.
1. **Path loss** — signal strength falls as it travels (and through walls).
2. **Interference** — other sources in the same band, e.g. a **microwave oven at 2.4 GHz**.
3. **Multipath fading** — reflections arrive late and add to (or cancel) the direct signal. *Slide 29: the receiver decides each bit at its midpoint and gets **2 of 8 wrong**, both a 0 following a 1 that the late copy cancelled.*

### SNR, BER and rate adaptation
- **Signal-to-noise ratio (SNR)**, in dB: the higher, the fewer bit errors (**bit error rate, BER**).
- At the **same SNR a faster modulation errs more**: BPSK (1 bit/symbol) < QAM16 (4 bits) < QAM256 (8 bits).
- **Rate adaptation:** a sender lowers its rate as the signal weakens, picking the fastest scheme that still meets the BER target (here $10^{-7}$).

| SNR | Scheme | Rate |
|---|---|---|
| 34 dB | QAM256 | 8 Mbps |
| 26 dB | QAM16 | 4 Mbps |
| 15 dB | BPSK | 1 Mbps |

Both 802.11 and cellular networks do this continuously.

Why the shared-channel rules change: [[Hidden Terminal Problem]].
