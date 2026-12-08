**Channel partitioning** divides the channel into fixed pieces in advance.

- **Time-division multiple access (TDMA):** time is divided into **time frames** of $N$ **slots**; each node owns one slot per frame. (Slot = time to transmit one frame: $L/R$ seconds.)
- **Frequency-division multiple access (FDMA):** the channel is divided into $N$ frequency **bands of rate R/N**; each node owns one.
- **Code division (CDMA)** is the third member (named only).

**Neither can collide — but a node alone still gets only R/N.** *Slide 29, N = 6:* in time frame 2 only node 1 has data; one share of six is used, and node 1 still sends one frame per time frame: **R/6**, in both schemes. Every unused share sits idle.

Same idea as circuit-switching's [[Time-Division Multiplexing]] and [[Frequency-Division Multiplexing]] (Ch. 1).
