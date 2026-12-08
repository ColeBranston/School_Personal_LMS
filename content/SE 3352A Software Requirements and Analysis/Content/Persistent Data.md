**Persistent data** outlives a single execution of the system. A document saved from a word processor still exists when the word processor isn't running, and employee and payroll records live in a DBMS.

Where and how data is stored **affects the system decomposition**:
- In a [[Repository Architecture|repository]] style, a whole subsystem can be dedicated to storing data.
- The choice of DBMS can affect the overall control strategy and concurrency management.

**Two steps:**
1. **Identify persistent objects**: look at every class that must survive a system shutdown, whether controlled or a crash. Other data may also need to persist, such as user preferences and configuration.
2. **Decide how to store them**: different objects can be stored differently (flat files · relational DB · NoSQL DB · …).
