**PI Planning** is the signature [[SAFe]] event: **two days, one plan**. Everyone on the [[Agile Release Train]] plans the next [[Planning Interval]] together, in person or virtually. It's the heartbeat of the train.

*Two days of PI Planning (slide 21)*

```mermaid
flowchart LR
    subgraph D1["DAY 1"]
        a["Business context"] --> b["Product vision"] --> c["Architecture vision"] --> d["Team breakouts"] --> e["Draft plan review"] --> f["Management review"]
    end
    subgraph D2["DAY 2"]
        g["Plan adjustments"] --> h["Final plan review"] --> i["ROAM the risks"] --> j["Confidence vote"] --> k["Retrospective"]
    end
    f --> g
```

Management reviews and resolves problems **overnight** between the two days.

- **ROAM** the risks: **R**esolved, **O**wned, **A**ccepted, **M**itigated
- **Confidence vote:** fist-of-five
- **Outputs:** team and ART PI objectives, an **ART planning board** of features and dependencies, ROAMed risks

**PI objectives and business value (slide 22)**
- **Committed** objectives: the team is confident it can deliver them
- **Uncommitted** objectives: planned but at risk, leaving room for uncertainty
- **Business Owners score each objective 1–10** for business value during PI Planning
- **ART predictability** = actual business value achieved ÷ planned business value. Target **80–100%**

> [!warning] Consistently 100% can signal sandbagging
> A team that always hits 100% may be committing to too little.
