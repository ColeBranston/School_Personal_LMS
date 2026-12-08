**Organize around value** ([[SAFe]] principle 10): an [[Agile Release Train]] is built around a **value stream**, not around departments or technologies.

- **Operational value stream:** how the business serves the customer
- **Development value stream:** builds the systems behind it

*Example: lending (slide 12)*

```mermaid
flowchart LR
    subgraph OVS["OPERATIONAL VALUE STREAM · how the business serves the customer"]
        a["Customer applies"] --> b["Credit check"] --> c["Approve loan"] --> d["Funds paid out"]
    end
    subgraph DVS["DEVELOPMENT VALUE STREAM · builds the systems behind it"]
        art["Lending Agile Release Train<br>Web and mobile apps · credit decision engine · payments integration"]
    end
    art -.->|"builds and supports"| OVS
```

**So one train can deliver end-to-end value** instead of handing work between departments (slide 13). Compare [[Value Stream Mapping]], which measures where time goes in a value stream.
