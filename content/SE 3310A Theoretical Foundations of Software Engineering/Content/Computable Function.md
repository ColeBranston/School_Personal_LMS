A function is **computable** if there is a [[Turing Machine]] that computes it. It is **effectively calculable** if there is an [[Effective Method]] — an algorithm in the everyday sense — that computes it.

| Notion | Status |
|---|---|
| **Effectively calculable** | intuitive: an algorithm in the everyday sense |
| **Computable** | formal: some Turing machine computes it |

- The first lives in the human world of recipes and instructions; the second is mathematics, with a 7-tuple behind it
- Every claim of the form "there is an algorithm for X" or "no algorithm can do X" needs a **bridge** between the two columns. The [[Church-Turing Thesis]] is that bridge

> [!question] Which notion is which?
> Does each statement concern "effectively calculable," "computable," or the bridge between them?
> 1. "There is a pencil-and-paper routine that computes this function."
> 2. "Some Turing machine computes this function."
> 3. "Which of the two notions has a precise mathematical definition?"
> 4. "Every function of the first kind is a function of the second kind."
>
> Answers — **1.** Effectively calculable: the informal, human-facing notion. **2.** Computable: the formal notion, defined through the 7-tuple. **3.** Computable — the other side has examples and intuition but no definition, and that is the whole difficulty. **4.** The bridge itself: the statement of the Church-Turing thesis.
