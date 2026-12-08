**Control flow** is the sequencing of actions in a system. Selecting a **global control flow** is one of the [[System Design Activities]].

| Mechanism | How it works | Example |
|---|---|---|
| **Procedure-driven** (sequence-driven) | Operations wait for input whenever they need data from an actor | Command-line applications |
| **Event-driven** | A main loop waits for an external event and dispatches it to the right object, based on information in the event | GUI applications |
| **Concurrency** | Parallel execution | Threads |
