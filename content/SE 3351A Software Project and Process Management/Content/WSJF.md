**Weighted Shortest Job First (WSJF)** prioritizes work by economics: **WSJF = Cost of Delay ÷ Job Size**. It applies [[SAFe]] principle #1, *take an economic view*. Do the jobs with the highest WSJF first.

**Cost of Delay = the sum of three parts:**

| Part | Question |
|---|---|
| **User-business value** | How much do users or the business gain? |
| **Time criticality** | Does value decay if we wait? Fixed deadlines? |
| **Risk reduction / opportunity enablement (RR/OE)** | Does it cut risk or unlock future value? |

**Score relatively** with modified Fibonacci (1, 2, 3, 5, 8, 13, 20), **one column at a time**.

> [!question] Rank four features (slide 19)
> | Feature | Value | Time crit. | RR/OE | Cost of Delay | Job size | WSJF |
> |---|---|---|---|---|---|---|
> | A Mobile cheque deposit | 8 | 5 | 3 | **16** | 8 | **2.0** |
> | B Fraud alert texts | 5 | 13 | 8 | **26** | 5 | **5.2** |
> | C Dark mode | 3 | 1 | 1 | **5** | 2 | **2.5** |
> | D Partner API | 5 | 3 | 13 | **21** | 13 | **≈ 1.6** |
>
> **Ranking: B (5.2) → C (2.5) → A (2.0) → D (1.6).**
>
> **The surprise:** **dark mode beats mobile cheque deposit**, even though deposit is worth three times as much (Cost of Delay 16 vs 5). Dark mode is so small that it delivers its value almost immediately. And the **Partner API**, with the second-highest Cost of Delay, comes **last** because it's the biggest job. WSJF favours small, valuable, urgent jobs.
