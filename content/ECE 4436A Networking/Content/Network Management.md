**Network management:** an **agent** on each managed device keeps its data in a **Management Information Base (MIB)** for a **managing server**, where the operator works.

| Protocol | Pattern | Messages / idea |
|---|---|---|
| **SNMP** (Simple Network Management Protocol) — request/response | the manager asks, the agent answers | **GetRequest**, **GetNextRequest**, **GetBulkRequest** read MIB values · **SetRequest** writes one · **Response** answers each · **InformRequest** passes values between two managers |
| **SNMP trap** | the agent speaks first, for an exceptional event (link down/up) | **Trap**. SNMP usually travels in **UDP**, so a trap is not guaranteed to arrive |
| **NETCONF** (Network Configuration Protocol) | sends **whole configurations** to many devices as **one transaction**: all change, or none | if one device refuses, the others are **rolled back** — a change on two of three devices is a fault |
| **YANG** | data-modeling language | defines what a valid configuration contains |
