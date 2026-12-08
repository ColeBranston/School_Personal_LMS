A **decorator** wraps an object or class with another "decorator" class or function, so it can be modified dynamically.

| | Inheritance | Decorator |
|---|---|---|
| Effect | changes a class/object | changes a class/object (the same end result) |
| When | **compile time** | **run time** |
| Sharing | hard to apply common functionality to many unrelated classes | **easy** to apply common functionality to many classes |

[[Angular]] uses decorators (`@Component`, `@Injectable`, …) to attach metadata to classes. See [[Angular Components and Services]].
