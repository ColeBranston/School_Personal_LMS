In the **repository** [[Architectural Style|architectural style]], subsystems access and modify a single data structure called the **central repository**. Subsystems never call each other; they depend only on the repository, which knows nothing about them.

*Every Subsystem depends only on the Repository. Figure 6-13 (slide 11)*

```mermaid
flowchart LR
    s1["Subsystem1"] -.-> repo["Repository<br>«provided interfaces»<br>createData()<br>setData()<br>getData()<br>searchData()"]
    s2["Subsystem2"] -.-> repo
```

*A compiler builds a ParseTree and SymbolTable that the debugger and editor also use. Figure 6-14 (slide 12)*

```mermaid
flowchart TB
    subgraph comp["Compiler"]
        syn["SyntacticAnalyzer"]
        sem["SemanticAnalyzer"]
        lex["LexicalAnalyzer"]
        opt["Optimizer"]
        cg["CodeGenerator"]
    end
    subgraph repo["Repository"]
        pt["ParseTree"]
        symt["SymbolTable"]
    end
    comp -.-> repo
    dbg["SourceLevelDebugger"] -.-> repo
    ed["SyntacticEditor"] -.-> repo
```

### Design goals: what it buys, what it costs

| Helps | Costs |
|---|---|
| **Maintainability**: a new tool just reads and writes the repository | **Coupling to the schema**: changing the shared data model can break every subsystem |
| **Consistency**: one source of truth that can enforce integrity, transactions and locking | **Performance and scalability**: every read and write goes through one store, which becomes a bottleneck |
| **Data integration**: all tools share one data model (e.g. parse tree and symbol table) | **Availability**: the repository is a single point of failure |

> [!tip] Choose it when…
> several tools work on the same complex, changing data, and the data outlives any one tool.

**Practical examples:** IDE/compiler (parser, type checker, refactoring and debugger share one syntax tree and symbol table) · business systems (inventory, billing and reporting share one database) · blackboard systems (specialist modules post partial results to a shared board, e.g. speech recognition)

*Worked example: Git commands share one object store (slide 15)*

```mermaid
flowchart LR
    add["git add"] -->|"writes file contents (blobs)"| store[(".git object store<br>commits, trees, blobs")]
    commit["git commit"] -->|"writes trees and commits"| store
    store -->|"reads the commit history"| log["git log"]
    store -->|"reads and compares trees"| diff["git diff"]
```

> [!question] In-class activity: a repository for a collaborative code editor (groups of 3, 5 min)
> 1. List four tools that share data: editor, linter, test runner, AI assistant.
> 2. Decide what the repository stores (files, syntax tree, diagnostics) and who reads or writes each part.
> 3. Change the stored data (e.g. rename a field) and trace which tools break.
>
> **Discuss:** Fifty students edit at once and the editor slows down. Which design goal is failing, and how could you fix it without losing consistency?
