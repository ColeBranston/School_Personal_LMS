**Model-View-Controller (MVC)** is an [[Architectural Style|architectural style]] that sorts subsystems into three types:
- **Model** subsystems maintain domain knowledge: the application's data, logic and rules, independent of the UI.
- **View** subsystems display it to the user. The same information can have several views (e.g. a bar chart for management, a table for accountants).
- **Controller** subsystems manage the sequence of interactions with the user. They accept input and turn it into commands for the model or view.

Models **don't depend on any view or controller**. Changes in a model's state reach the views through a **subscribe/notify** protocol.

*The Controller gathers input and messages the Model; Views are notified whenever the Model changes. Figure 6-15 (slide 17)*

```mermaid
classDiagram
    direction LR
    Controller "* initiator" --> "1 repository" Model
    Model "1 notifier" --> "* subscriber" View
```

*A popular variation, from MDN (slide 19)*

```mermaid
flowchart TB
    model["Model<br>Defines data structure<br>e.g. updates application to reflect added item"]
    view["View<br>Defines display (UI)<br>e.g. user clicks 'add to cart'"]
    ctrl["Controller<br>Contains control logic<br>e.g. receives update from view then notifies model to 'add item'"]
    model -->|"Updates<br>e.g. list item to show added item"| view
    view -->|"Sends input from user"| ctrl
    ctrl -->|"Manipulates"| model
    ctrl -.->|"Sometimes updates directly"| view
```

*Renaming a file: one model, two views, kept consistent. Figure 6-16 (slide 20)*

```mermaid
sequenceDiagram
    participant User
    participant C as Controller
    participant M as File (Model)
    participant IV as InfoView
    participant FV as FolderView
    IV->>M: subscribe (on creation)
    FV->>M: subscribe (on creation)
    User->>C: types new file name
    C->>M: request rename
    M->>M: change file name
    M-->>IV: notify
    M-->>FV: notify
    Note over IV,FV: both views update, so the user sees a consistent change
```

### Design goals: what it buys, what it costs

| Helps | Costs |
|---|---|
| **Maintainability**: no UI code in the model, so the interface can change without touching business rules | **Simplicity**: three parts plus notification is overkill for a small form |
| **Extensibility**: add a new view without changing the model | **Performance**: one model change can cascade into many view updates |
| **Testability**: model logic is tested without a screen | **Maintainability over time**: controllers tend to bloat with logic that belongs in the model |
| **Parallel work**: UI and domain developers work independently | |

> [!tip] Choose it when…
> the same data is shown in several ways, or the UI changes more often than the rules.

**Practical examples:** web frameworks (Ruby on Rails, Spring MVC, ASP.NET MVC; Django as "MTV") · a smart thermostat (one model, the set-point and temperature; the wall display and phone app are two views) · a spreadsheet (one table shown as a grid and a chart that update together)

*Worked example: renaming a file (slide 24)*

```js
class FileModel {                  // Model: no view code
  rename(newName) {
    this.name = newName;
    this.subscribers.forEach(v => v.update(this));
  }
}
class FolderView { update(f) { this.redrawLabel(f.name); } }
class InfoView   { update(f) { this.showDetails(f); } }
// Controller: turns user input into a model call
renameBox.onEnter = text => file.rename(text);
```

`FileModel` never names a view class. It only calls `update()` on its subscribers.

> [!question] In-class activity: spot the MVC in an app you use every day (5 min)
> 1. Pick an app: Spotify, your banking app, or the course website.
> 2. Name the model: what data and rules does it hold?
> 3. Find two different views of the same data.
> 4. Trace one user action: controller → model → which views update.
>
> **Discuss:** Your team adds a smartwatch app. Which of the three parts change, and which design goal does that show?
