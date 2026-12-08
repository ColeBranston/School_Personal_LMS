The **web server** and the **scripting engine** split the work of serving a dynamic site:

| Web server | Scripting engine |
|---|---|
| listen to incoming HTTP connections | run script code |
| respond to requests for static **and** dynamic resources | manage database connections |
| manage permissions and access for resources | manage cookies and state |
| encrypt/decrypt and compress/decompress data | upload and manage files |
| manage multiple domains and URLs | |
| invoke scripting engines and send/receive data | |

### Apache
**Apache** is the intermediary that interprets HTTP requests arriving through a network port (e.g. 80) and decides how to handle each one — often together with **PHP**. It runs on **Linux** and is configured by `httpd.conf` and per-directory `.htaccess` files; PHP by `php.ini`.

*Apache's module pipeline (slide 14)*

```mermaid
flowchart LR
    req(["incoming request"]) --> A
    subgraph A["Apache"]
        direction TB
        auth["mod_auth"] --> rw["mod_rewrite"] --> ssl["mod_ssl"] --> php5["mod_php5"] --> etc["etc."]
    end
    php5 <-- "SAPI layer" --> core["Core PHP"]
    core <--> ext["Extension layer<br>MySQL, function libraries"]
    core <--> zend["Zend Engine<br>compilation and execution"]
    A --> resp(["response returned"])
```

Each module can **decline** a request, **accept** it, or **deny** it from being served by other modules. `mod_php5` is the module that interfaces with the PHP environment.

### Multi-threaded vs multi-process (slide 15)
- **Multi-threaded (worker):** a few Apache processes, each with several **threads**; each request is handled by a thread — lighter on memory.
- **Multi-process (preforked):** many single-request **Apache processes**, one per request — isolates requests (safer with non-thread-safe modules like PHP), at a higher memory cost.

Contrast [[Node.js]], which has no barrier between web server and script engine.
