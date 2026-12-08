The **Scaled Agile Framework (SAFe)** is a **knowledge base of principles, practices and competencies for applying Lean-Agile at enterprise scale**. Created by Dean Leffingwell, first released in 2011. It's the most prescriptive of the [[Agile Scaling Frameworks]]: an enterprise operating model built on [[Agile Release Train|Agile Release Trains]].

**Built on four bodies of knowledge (slide 3):** **Lean** (flow, waste reduction, respect for people) · **Agile** (small teams, short iterations, feedback) · **DevOps** (continuous delivery and release on demand, [[DevOps]]) · **Systems thinking** (optimize the whole, not the parts).

**How SAFe has evolved (slide 4)**

```mermaid
timeline
    2011 : SAFe 1.0 : First public release
    2016 : SAFe 4.0 : Configurations introduced
    2020 : SAFe 5.0 : Seven core competencies
    2023 : SAFe 6.0 : Planning Interval; refreshed values and roles
    2026 : AI-Native SAFe : Released alongside Core SAFe
```

**Four core values (slide 5)**

| Value | Meaning |
|---|---|
| **Alignment** | Everyone understands the strategy and their part in it |
| **Transparency** | Visible work, plans and problems build trust |
| **Respect for people** | People do the work: invest in them and their growth |
| **Relentless improvement** | Keep learning and improving, never settle |

**Ten SAFe principles (slide 6)**
1. Take an economic view ([[WSJF]])
2. Apply systems thinking
3. Assume variability; preserve options
4. Build incrementally with fast, integrated learning cycles
5. Base milestones on objective evaluation of working systems
6. Make value flow without interruptions
7. Apply cadence; synchronize with cross-domain planning
8. Unlock the intrinsic motivation of knowledge workers
9. Decentralize decision-making
10. Organize around value ([[SAFe Value Streams]])

**The principles are what SAFe practices are built on.** When a practice doesn't fit, go back to the principle.

**Seven core competencies of business agility (slide 7)**

| Group* | Competencies |
|---|---|
| Foundation | Lean-Agile Leadership · Continuous Learning Culture |
| Delivery | Team and Technical Agility · Agile Product Delivery · Enterprise Solution Delivery |
| Strategy | Lean Portfolio Management · Organizational Agility |

*\*The grouping is for illustration only; it's not part of the framework (slide 8).*

**Four configurations: start small, grow (slide 9)**

```mermaid
flowchart BT
    ess["Essential SAFe<br>One ART: the minimum to deliver<br>3 competencies"]
    ls["Large Solution SAFe<br>Several ARTs build one large solution<br>+ Enterprise Solution Delivery"]
    pf["Portfolio SAFe<br>Strategy and funding connected to ARTs<br>+ LPM, Org Agility, Learning Culture"]
    full["Full SAFe<br>Everything, for the largest enterprises<br>All 7 competencies"]
    ess --> ls
    ess --> pf
    ls --> full
    pf --> full
```

> [!question] Which three competencies are in Essential SAFe? (slides 10–11)
> **Lean-Agile Leadership, Team and Technical Agility, Agile Product Delivery.**

Lecture 13's version (slide 18): **Essential** = teams on an ART · **Large Solution** = multiple ARTs coordinated as a **Solution Train** · **Portfolio** = strategy, Lean budgets and portfolio flow · **Full** = all competencies.

**The Continuous Delivery Pipeline (slide 24)**

```mermaid
flowchart LR
    ce["Continuous Exploration<br>Hypothesize, research and<br>define what to build"] --> ci["Continuous Integration<br>Build, test and integrate<br>features continuously"]
    ci --> cd["Continuous Deployment<br>Move changes to production<br>safely and often"]
    cd --> rod["Release on Demand<br>Release to customers when<br>the business needs it"]
    rod -.->|"Measure and learn after every release"| ce
```

Related: [[Agile Release Train]] · [[SAFe Backlog Hierarchy]] · [[Planning Interval]] · [[PI Planning]] · [[Continuous Integration and Delivery]].
