**React** is a JavaScript library for building UIs out of **components**. These are functions that return markup (JSX).

```jsx
function MyButton() {
  return (<button> I'm a button </button>);
}

export default function MyApp() {
  return (
    <div>
      <h1>Welcome to my app</h1>
      <MyButton />
    </div>
  );
}
```
*(from react.dev/learn)*

**Key concepts:**
- a **tree structure** of components;
- React **elements** connected to React **components**;
- **state variables** that store information inside a component: `useState()`;
- **effect hooks** for talking to the back-end: `useEffect()`;
- the notion of **asynchronous** operation.

Deep read: the react.dev pages on `useState` and `useEffect`.

**The instructor's path:** there are many choices of tutorial (react.dev, W3Schools, FreeCodeCamp, YouTube) and tooling (`create-react-app` vs `npm create vite`).
- He read FreeCodeCamp first, then W3Schools, then react.dev.
- He settled on **Vite**: fast and small, **70 MB vs 360 MB** on first install.
- Keep react.dev open as a reference.
- **Question everything. Don't blindly follow tutorials.**

**Tutorials:**
- react.dev/learn (Quickstart).
- FreeCodeCamp "React for Beginners Handbook".
- FreeCodeCamp "How to create a React app with a Node backend" (GET from React).
- FreeCodeCamp "How to consume REST APIs in React" (a fuller set of REST methods).

See [[Front-End Frameworks]].
