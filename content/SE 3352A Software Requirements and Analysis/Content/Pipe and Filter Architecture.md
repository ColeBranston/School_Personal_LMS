In the **pipe and filter** [[Architectural Style|architectural style]], subsystems process data received from a set of inputs and send results to other subsystems through a set of outputs. The subsystems are **filters** and the connections between them are **pipes**. Each filter knows only the content and format of the data on its input pipes, not which filters produced it.

*A Filter can have many inputs and outputs; a Pipe connects one Filter's output to another Filter's input. Figure 6-24 (slide 41)*

```mermaid
classDiagram
    direction LR
    Filter "* input" -- "1 output" Pipe
    Filter "* output" -- "1 input" Pipe
```

*Unix command line as a pipe and filter: `ps auxwww | grep dutoit | sort | more`. Figure 6-25 (slide 41)*

```mermaid
flowchart LR
    ps(["ps"]) --> grep(["grep"]) --> sort(["sort"]) --> more(["more"])
```

### Design goals: what it buys, what it costs

| Helps | Costs |
|---|---|
| **Reusability**: filters like `sort` and `grep` are reused in many pipelines | **Interactivity**: a poor fit when users and components exchange many messages |
| **Extensibility**: add, remove or reorder filters without changing the others | **Performance**: each pipe may convert data to and from a common format |
| **Throughput**: filters can run at the same time on a data stream | **Error handling**: a failure partway through is hard to report and recover from |
| **Testability**: each filter is tested alone with sample input | |

> [!tip] Choose it when…
> data flows one way through a series of transformations, as in batch processing, media or analytics.

**Practical examples:** a batch compiler (lexer, parser, type checker, optimizer, code generator, one after another) · media processing (decode, resize, watermark, encode: ffmpeg and image filters) · data and CI/CD (ETL jobs that extract, clean and load; build, test, deploy pipelines)

*Worked example: find the 5 most common errors in a log (slide 44)*

```mermaid
flowchart LR
    r["Read app.log"] --> k["Keep ERROR lines"] --> e["Extract message"] --> c["Count each"] --> t["Top 5"]
```

```bash
grep ERROR app.log | cut -f3 | sort | uniq -c \
    | sort -rn | head -5
```

```python
# The same pipeline in Python
errors = (l for l in open("app.log") if "ERROR" in l)
msgs   = (l.split("\t")[2] for l in errors)
top5   = Counter(msgs).most_common(5)
```

> [!question] Can you think of a system that uses the pipe and filter style? (slide 42)
