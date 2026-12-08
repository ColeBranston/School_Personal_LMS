**Value stream mapping** is a [[Lean]] technique for seeing where time goes between a request and its delivery. For each step, record the **work time** and the **wait time** before the next step.

- **Lead time** = total work time + total wait time
- **Flow efficiency** = work time ÷ lead time

*A small website change at Parts Unlimited; 1 day = 8 working hours (Activity 4, slide 18)*

```mermaid
flowchart LR
    s1["Request approved<br>work 1 h"] -- "waits 5 days" --> s2["Developer codes it<br>work 4 h"]
    s2 -- "waits 3 days" --> s3["Manual testing<br>work 6 h"]
    s3 -- "waits 4 days" --> s4["Change board approval<br>work 0.5 h"]
    s4 -- "waits 6 days" --> s5["Ops deploys it<br>work 2 h"]
    s5 -- "waits 2 days" --> done(["Delivered"])
```

> [!question] Calculate, efficiency, constraint, redesign (slides 18–19)
> | Question | Answer |
> |---|---|
> | Total work time | 1 + 4 + 6 + 0.5 + 2 = **13.5 hours** |
> | Total wait time | 5 + 3 + 4 + 6 + 2 = 20 days = **160 hours** |
> | Lead time | 160 + 13.5 = **173.5 hours ≈ 21.7 working days** (4–5 weeks) |
> | Flow efficiency | 13.5 ÷ 173.5 ≈ **7.8%**: the change is worked on less than 8% of the time |
> | Biggest constraint | The **6-day change board wait**. A weekly change board means changes always wait up to a week. The 5-day approval wait and 4-day testing wait are close behind |
>
> **Example redesign using [[The Three Ways]]:**
> - **Flow:** approve small changes on the spot, or as pre-approved standard change types: 5 days → 0.5 day
> - **Feedback:** automate the tests: testing 6 h → 1 h, and the 4-day wait disappears
> - Replace the weekly change board for low-risk changes with **automated checks + peer review**: 6 days → 0.5 day
> - **Automate deployment:** 2-day wait → same day
>
> A redesigned lead time of **2–4 days** is realistic, with flow efficiency rising to 20–40%.

**None of the improvements asked anyone to work faster. We removed waiting.**
