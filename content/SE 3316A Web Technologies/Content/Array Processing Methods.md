**Array processing methods** are built-in methods of array objects. Together with **arrow functions** they are standard **ES2015 (ES6)** features, not available in ES5, though **TypeScript compiled to ES5 still works**.

| Method | Does | Example | Result |
|---|---|---|---|
| `forEach(f)` | calls `f` on each element in turn | `numbers.forEach(item => console.log(item))` | logs 1 … 7 |
| `map(f)` | **transforms** each element into a new array | `[1,2,3,4,5,6,7].map(n => n*2)` | `[2,4,6,8,10,12,14]` |
| `reduce(f)` | **reduces** the array to a single value | `[1,…,7].reduce((sum, c) => sum + c*c)` | see note below |
| `filter(f)` | **picks** elements where `f` is true | `[1,…,9].filter(n => n % 2)` | `[1,3,5,7,9]` |

> [!warning] The reduce example
> With no initial value, `reduce` starts `sum` at the first element (1) without squaring it, so the slide's "sum of squares" gives 1 + 4 + 9 + … + 49 = **140**. Here that's correct only because 1² = 1. In general pass an initial value: `reduce((sum, c) => sum + c*c, 0)`. (The slide also writes `Console.log` with a capital C, which is a typo.)

**Transform an object array:**
```javascript
let basket = [{name: "Apples", qty: "5"}, {name: "Oranges", qty: "8"}, {name: "Bananas", qty: "2"}];
let fruits = basket.map(f => f.name);            // ["Apples", "Oranges", "Bananas"]
```

**Chaining `filter()` and `map()`:**
```javascript
let fruits = basket.filter(f => f.qty < 6)       // Apples (5), Bananas (2)
                   .map(f => f.name);            // ["Apples", "Bananas"]
```

**Arrow notation** `=>` makes function expressions less verbose: `n => n*2` is shorthand for `function(n) { return n*2; }`.

Next: [[Observables]].
