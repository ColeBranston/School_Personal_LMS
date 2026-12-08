> [!note] Definition 3 — NP (Lecture 18)
> NP is the class of languages that have a polynomial-time [[Verifier|verifier]].

> [!note] Theorem 4
> A language has a polynomial-time verifier exactly when some NTM decides it in polynomial time.

So this is **the same NP as Lecture 17** ([[Nondeterministic Time Classes]]): NP through checking alone.

*Two views, one class (Lecture 18, slide 18)*

```mermaid
flowchart LR
    ntm["NTM<br>guesses, then checks"] -- "certificate: the choices<br>on an accepting branch" --> ver["verifier<br>is given c, checks"]
    ver -- "guess c, one symbol<br>per step, then run V" --> ntm
```

- **NTM → verifier:** the certificate is the list of choices made on an accepting branch. The verifier replays that one branch
- **Verifier → NTM:** the NTM guesses c one symbol per step, then runs V. A polynomial-time V only reads polynomially many symbols of c, so the guessing is polynomial too

**The certificate is what the NTM would have guessed.**

> [!question] Back to the tree (slide 19)
> In Lecture 17, an NTM decided [[SUBSET-SUM]] by guessing take or leave for each number. On S = (3, 7, 5) and t = 8, which certificate does its accepting branch give?
>
> Answer: **take, leave, take**, which is the subset {3, 5}.

> [!question] Verifier to NTM (slide 20)
> Turn the [[3COLOR]] verifier into an NTM. What does it guess and check? How many branches for k vertices?
>
> Answer: **guess** a color (1, 2 or 3) for each vertex, then **check** every edge joins different colors. That gives **3ᵏ branches**, each taking polynomial time.

> [!question] A verifier for PAL (slide 21)
> PAL is in P. Give a polynomial-time verifier for it.
>
> Answer: **ignore the certificate** and run the O(n²) [[TM for Palindromes|palindrome decider]] on w. Any c works for members and none for non-members. Every language in P has a verifier this way, which is another proof that **P ⊆ NP**.
