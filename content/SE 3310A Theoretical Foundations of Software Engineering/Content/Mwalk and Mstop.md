**M_walk and M_stop** are two [[Turing Machine|Turing machines]] for the same language — L₁ = strings over {0, 1} containing at least one 1 — that differ only in what they do off it. They are the course's standing example of [[Recognizing vs Deciding]]. Both have F = {q_acc}.

**M_walk — a machine built to loop**

| δ | 0 | 1 | ⊔ |
|---|---|---|---|
| q₀ | (q₀, 0, R) | (q_acc, 1, R) | **(q₀, ⊔, R)** |

- The head only moves right. A 1 sends the machine into the accept state; a 0 is walked past
- The third rule is the deliberate one: at a blank, the machine **keeps walking**. No rejection is ever issued

*Run on 001 — accept and halt after three steps*

| step | state | tape |
|---|---|---|
| 0 | q₀ | [0] 0 1 |
| 1 | q₀ | 0 [0] 1 |
| 2 | q₀ | 0 0 [1] |
| 3 | q_acc | 0 0 1 [⊔] |

The same shape occurs on every string containing a 1: walk right to the first 1, then accept.

*Run on 000 — loops forever*

| step | state | tape |
|---|---|---|
| 0 | q₀ | [0] 0 0 |
| 1 | q₀ | 0 [0] 0 |
| 2 | q₀ | 0 0 [0] |
| 3 | q₀ | 0 0 0 [⊔] |
| 4 | q₀ | 0 0 0 ⊔ [⊔] |
| 5 | q₀ | 0 0 0 ⊔ ⊔ [⊔] |

From step 3 on the head meets a fresh blank every step and the third rule sends it right again. **This is a proof, not an observation:** the state stays q₀, only a 1 leads out of q₀ into q_acc, no transition is ever missing, and no 1 will ever be read.

So M_walk accepts **exactly** the strings of L₁ — membership is faithfully confirmed — but on every string outside L₁ (all-zero strings and ε) it walks right forever. A non-member never learns its fate: no rejection, only silence.

**M_stop — the halting variant.** Delete the third rule:

| δ | 0 | 1 | ⊔ |
|---|---|---|---|
| q₀ | (q₀, 0, R) | (q_acc, 1, R) | — |

- At the blank no transition applies: the machine halts and rejects (Lecture 11's convention)
- Every run ends within |w| + 1 steps: a 1 is found and accepted, or the blank is reached and rejected

**Side by side**

| | accepts exactly L₁ | halts on all of Σ\* | verdict on 000 |
|---|---|---|---|
| M_walk | yes | no | none: loops |
| M_stop | yes | yes | reject |

**M_walk recognizes L₁; M_stop decides L₁.** One language, two machines: the weakness of M_walk says nothing against L₁ itself — recognize/decide are properties of *machines*, recognizable/decidable of *languages*.
