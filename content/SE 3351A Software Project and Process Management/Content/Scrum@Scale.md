**Scrum@Scale** (Jeff Sutherland / Scrum Inc.) grows [[Scrum]] across the **whole organization, including its leadership**, as a **scale-free network** of teams of teams. Official guide v2.1, February 2022.

*Scale-free: teams of teams of teams (slide 13)*

```mermaid
flowchart BT
    st["Scrum team<br>~5–10 people"] --> sos["Scrum of Scrums<br>~5 teams"]
    sos --> sosos["Scrum of Scrums of Scrums<br>~5 SoS"]
    sosos --> org["Whole organization<br>Led by EMS + EAT"]
```

- **Pattern:** each Scrum of Scrums (SoS) behaves like a Scrum Team
- **Scale:** from a few teams to the whole enterprise
- **Leadership: a "minimum viable bureaucracy"**: just two leadership groups, the **Executive MetaScrum** and the **Executive Action Team**

**Two cycles: the how and the what (slides 14–15)**

```mermaid
flowchart TB
    subgraph POC["PRODUCT OWNER CYCLE · coordinates WHAT is built"]
        po["Product Owner"] --> cpo["Chief Product Owner"] --> ms["MetaScrum"] --> ems["Executive MetaScrum (EMS)<br>Owns the vision and strategic priorities"]
        sv["Strategic vision<br>Where are we going?"]
        pri["Prioritization<br>One ordered backlog"]
        dec["Decomposition<br>Big items into team items"]
        rp["Release planning<br>When value ships"]
    end
    subgraph MID["WHERE THEY MEET"]
        tp["Team process<br>Scrum in every team"]
        pf["Product feedback<br>Learn from releases"]
        met["Metrics<br>Transparency for all"]
    end
    subgraph SMC["SCRUM MASTER CYCLE · coordinates HOW work is done"]
        sm["Scrum Master"] --> sosm["Scrum of Scrums Master"] --> sds["Scaled Daily Scrum"] --> eat["Executive Action Team (EAT)<br>Scrum Master for the whole organization"]
        imp["Improvement<br>Remove impediments"]
        coord["Coordination<br>Across teams, daily"]
        dep["Deployment<br>Deliver to customers"]
    end
    POC --- MID --- SMC
```

In regular Scrum, the **Product Owner** decides what to build and the **Scrum Master** improves how work gets done. Scrum@Scale scales each into a cycle: the PO cycle is led at the top by the **Executive MetaScrum** and **Chief Product Owner**; the SM cycle by the **Executive Action Team**. They meet in **product and release feedback, metrics and transparency**.

**Typical risk:** the executive groups become bureaucracy. **It's the only one of the three that scales leadership.** Medium-to-high org change. See [[Agile Scaling Frameworks]].
