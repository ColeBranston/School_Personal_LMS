A **qubit** is the quantum version of a bit. A bit is 0 or 1; a qubit can be in a **superposition**, a combination of 0 and 1.

- Reading a qubit, called **measuring**, gives 0 or 1 at random
- **n qubits** can be in a superposition of all **2ⁿ strings** of n bits
- **Measuring gives one outcome, not all of them.** A quantum computer can't just read off all 2ⁿ answers at once

> [!question] Simulation (Lecture 22, slide 25)
> A step-by-step classical simulation stores 2ⁿ numbers for n qubits. How many for 10, 50, 300 qubits?
>
> Answer: **10:** 2¹⁰ = 1,024. **50:** 2⁵⁰ ≈ 1.1 × 10¹⁵. **300:** 2³⁰⁰ ≈ 2 × 10⁹⁰, more than the ~10⁸⁰ atoms in the observable universe. That's why classical simulation takes exponential time ([[Class BQP]]).
