**CI/CD** is the automated delivery pipeline that makes the [[DevOps Lifecycle|DevOps loop]] fast: every change flows from commit to production through automated steps.

*The pipeline (slides 18–22)*

```mermaid
flowchart LR
    subgraph CI["Continuous Integration (CI)"]
        commit["Commit"] --> build["Build"] --> autotest["Auto-test"]
    end
    subgraph CD["Continuous Delivery / Deployment (CD)"]
        staging["Staging"] --> prod["Production"]
    end
    autotest --> staging
```

*Staging: an environment that resembles the production environment.*

- **Continuous Integration (CI):** developers merge small changes into shared code **at least daily**, and every merge is built and tested automatically. This replaces weeks of separate work followed by a painful merge (**"integration hell"**). Problems show up within minutes, while the change is fresh
- **Continuous Delivery:** every change that passes is **always ready to release**. Releasing is a business decision, often just a button press
- **Continuous Deployment:** one step further. Every change that passes the tests **goes live automatically**, with no manual approval

**For the PM: "done" means running in production, not "code complete".**

> [!tip] Why a PM should care (slide 22)
> - **Risk** is managed by making each change **small and reversible**, not by big approval gates
> - **Progress reporting gets more honest:** a feature is done when it's live and working, not when the developer says the code is finished
> - **Release dates become less dramatic:** releases are routine, not events
