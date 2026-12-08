**Observables** (RxJS) are designed to process **streams of data**: like an array, but **indexed by time**. They power asynchronous programming in [[Angular]] (e.g. its HTTP client).

**Subscribe** by passing three functions to the observable's `subscribe()` method:
- `onNext()` handles each next value;
- `onError()` handles errors;
- `onCompleted()` handles the end of the stream.

```javascript
var source = Rx.Observable.range(1, 5);
let subscription = source.subscribe(
  x => console.log('onNext: ' + x),
  e => console.log('onError: ' + e),
  () => console.log('onCompleted')
);
// onNext: 1 … onNext: 5, then onCompleted
```

| | [[JavaScript Promises|Promise]] | Observable |
|---|---|---|
| Values | **one** | **many**, over time |
| Handlers | `.then()` / `.catch()` | `next` / `error` / `complete` |

More: `angular.dev/guide/templates/pipes` and `angular.dev/guide/signals/rxjs-interop`. Further reading: an introduction to reactive programming (gist by staltz), the RxJS book (softchris), the RxJS manual, and "Angular HTTP" (angular-university).
