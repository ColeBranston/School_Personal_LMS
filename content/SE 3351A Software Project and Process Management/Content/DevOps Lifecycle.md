The **DevOps lifecycle** is an endless loop of eight steps: four on the Dev side and four on the Ops side. **What we learn from monitoring production feeds straight back into the next plan.**

*The infinity loop (slide 15)*

```mermaid
flowchart LR
    subgraph devside["DEV"]
        plan["Plan"] --> code["Code"] --> build["Build"] --> test["Test"]
    end
    subgraph opsside["OPS"]
        release["Release"] --> deploy["Deploy"] --> operate["Operate"] --> monitor["Monitor"]
    end
    test --> release
    monitor -- "production data" --> plan
```

| Side | Step | What happens |
|---|---|---|
| Dev | **Plan** | Decide what to build next (backlog, user stories). **Where the PM lives most** |
| Dev | **Code** | Developers write the change |
| Dev | **Build** | Code is compiled and packaged automatically |
| Dev | **Test** | Automated tests check it works and didn't break anything else |
| Ops | **Release** | The change is approved and ready to go |
| Ops | **Deploy** | Pushed to the live environment, ideally automatically |
| Ops | **Operate** | The system runs for real users |
| Ops | **Monitor** | Watch performance, errors and user behaviour |

**There is no "end" of the project** in the traditional sense.

> [!tip] PM angle (slide 16)
> Requirements are no longer just gathered at the start: **production data becomes a continuous source of requirements.**

Slide 17 shows the loop with example tools at each step. The automated part of the loop is the [[Continuous Integration and Delivery|CI/CD pipeline]].
