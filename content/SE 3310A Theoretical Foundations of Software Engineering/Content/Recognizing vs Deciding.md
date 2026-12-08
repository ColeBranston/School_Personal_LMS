Let L be a language and M a [[Turing Machine]].
- **M recognizes L** if M halts and accepts every string s ∈ L, and accepts nothing outside L. On s ∉ L there is no further condition: it may halt and reject, *or loop forever*
- **M decides L** if M halts and accepts every s ∈ L, **and halts and rejects** every s ∉ L

So a decider always halts; a recognizer must only halt on strings in the language. L is **recognizable** (resp. **decidable**) if *some* TM recognizes (resp. decides) it.

| Input | M recognizes L | M decides L |
|---|---|---|
| s ∈ L | must accept (and hence halt) | must accept |
| s ∉ L | must not accept: reject **or loop** | must reject (and halt) |

- **Both verbs pin acceptance to membership exactly:** accepting a string outside L is never among the options
- **The whole difference sits in one cell:** outside L, a recognizer may stay silent forever; a decider must answer. It is exactly whether outcome 3 of [[Outcomes of a Turing Machine Run]] is permitted
- Standing example: [[Mwalk and Mstop|M_walk recognizes L₁; M_stop decides L₁]]

**Every decider is a recognizer.** Suppose M decides L. On members, M accepts — exactly what recognizing demands. On non-members, M halts and rejects, and "reject" is one of the two behaviours recognizing permits there. So deciding is recognizing with the loop option unused. In the language of classes: **every decidable language is recognizable** — Lecture 14 draws this as one ring inside another.

**Verbs about machines, adjectives about languages.** *Recognize* and *decide* describe a machine; *recognizable* and *decidable* describe a language — "some machine does the job." One poor machine proves nothing about the language: undecidability is a claim about **all** machines.

**The classical names.** Decidable languages = **recursive** languages; recognizable = **recursively enumerable** (the top ring of the [[Chomsky Hierarchy]]). The names come from recursion theory — the general recursive functions of Gödel and Kleene, one of the equivalent models behind the [[Church-Turing Thesis]], gave the field its vocabulary before "computable" settled in. "Enumerable" hints at a second, equivalent picture: a machine that *lists* the language's strings. That equivalence is next week; for now read the names as synonyms.

> [!tip] Unbounded search — the archetype of a recognizer that isn't a decider
> M_B, on input w: for k = 1, 2, 3, … test a property P(w, k), where each single test mechanically ends; accept as soon as some k passes. M_B recognizes {w : some k passes} — and in general only that: when a witness exists the search finds it, but when none exists the search runs forever. To turn M_B into a decider you need a reason to stop searching — **a bound on k. No bound, no verdict for the "no" side.**

> [!question] Three machines, two verbs
> For each, does it recognize L? Decide L?
> 1. M₁ halts on every input and accepts exactly the strings of L.
> 2. M₂ accepts exactly the strings of L, and loops on some strings outside L.
> 3. M₃ accepts every string of L, halts on every input, and also accepts one string outside L.
>
> Answers — **1.** Recognizes and decides: both definitions met in full. **2.** Recognizes, does not decide: acceptance matches L exactly, but outcome 3 occurs outside L. **3.** Neither: the stray acceptance breaks both definitions at once — acceptance must characterize membership, with no exceptions.
