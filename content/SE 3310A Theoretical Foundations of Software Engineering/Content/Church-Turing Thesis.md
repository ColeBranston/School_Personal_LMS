> [!note] Definition 1 — Church-Turing Thesis
> Every effectively calculable function is a computable function.

In other words: **a problem can be solved by an algorithm if and only if it can be solved by a [[Turing Machine]].** It is the result of Alonzo Church's and Alan Turing's efforts to capture the notion of computation and its real-world limits — the bridge between the two notions of [[Computable Function]]. Turing machines (or equivalently Church's lambda calculus) can implement any algorithm.

**Why a thesis and not a theorem**
- It links an intuitive notion ([[Effective Method]]) to a formal one. One side has no mathematical definition, so **no proof is possible, even in principle**
- It is, however, **refutable**: exhibit a procedure that is effective in the intuitive sense yet provably beyond every Turing machine, and the thesis falls
- After nearly a century: no such counterexample, and massive convergent evidence. The working stance of computer science is to treat it as true

**The convergence of models**

| Proposed model of computation | Relation to the TM |
|---|---|
| Lambda calculus (Church, 1936) | proven equivalent |
| General recursive functions (Gödel, Kleene) | proven equivalent |
| Cellular automata | proven equivalent |
| Random-access and register machines | proven equivalent |
| Every modern programming language | proven equivalent |

- **Each line is a theorem**: the model computes exactly the TM-computable functions
- **The thesis is not one of the lines.** It is the claim that this shared class is what "algorithm" meant all along

> [!question] Why does convergence count as evidence — and what can it never do?
> The models came from different people, decades and starting intuitions: substitution of expressions, arithmetic self-reference, grids of cells, idealized hardware.
>
> Answer — Independent attempts to make "procedure" precise all landed on the **same class** of functions. If the class were an artifact of one design, the designs would disagree somewhere; they never have. What it can never do is **prove** the thesis: every new model adds a theorem about formal systems, while the thesis speaks about the informal side. Evidence accumulates; proof is unavailable by nature.

**What would refute it?**

| If it existed… | Refutes? | Why |
|---|---|---|
| A programming language more convenient than any existing one | no | convenience is not power — every language compiles down to TM-equivalent steps |
| A **buildable device that computes a function no TM computes** | **yes** | a physically realizable, effective procedure beyond every TM is exactly the missing counterexample |
| A function humans find too slow to compute in practice | no | the thesis says nothing about speed; it is about possibility in principle |
| A TM that runs forever on some input | no | non-halting runs are part of the model, not a failure of it ([[Outcomes of a Turing Machine Run]]) |

**Crossing the bridge, both directions**
- **"No algorithm can solve the [[Entscheidungsproblem]]."** Formally: no TM decides the corresponding language. The thesis carries the result back to the informal world — ruling out every TM rules out every algorithm. Impossibility claims *need* the bridge; otherwise "no algorithm" is not a mathematical statement
- **"This working Python program sorts every finite list."** A working program is an effective method, and its language has a TM by direct construction: programming languages are TM-equivalent, so this direction is a theorem, no leap of faith required

> [!tip] The asymmetry that shapes the rest of the course
> **Possibility needs one machine; impossibility needs the bridge.**

**What the thesis licenses, from here on** — "algorithm" means "Turing machine"; impossibility results about TMs become impossibility results about algorithms.
- **To show a problem is computable:** give any clearly mechanical procedure. Pseudocode or a [[Crossing-off Strategy]] suffices; the thesis and the model equivalences convert it to a TM
- **To show a problem is not computable:** prove no Turing machine handles it — one formal device to argue about, instead of "all possible algorithms"
- **The consequence: a formal referee.** Questions like "can every true statement be proved by machine?" stop being philosophy and become mathematics about one specific device
