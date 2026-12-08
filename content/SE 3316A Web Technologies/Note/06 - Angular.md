---
source: webtech-2025-06-angular.pdf
tags: [SE3316A, WebTechnologies, Angular, Frontend]
---

# Developing Web Applications with Angular

The through-line: keeping server data and the DOM in sync by hand takes a lot of code, so frameworks like Angular (and libraries like React) bind them for you. Then you have to wire a dev server to a back-end, process data with modern JavaScript, and authenticate with tokens.

> [!info]- Slide index — where each section comes from
> ★ = starred in the deck · 📊 = diagram rebuilt in Mermaid
>
> | Section of this note | Slides in the deck |
> |---|---|
> | **Why a Framework** | |
> | ⤷ `Angular` | 2 Client-side Vs. Server-side ★ · 3 Applications with Client-side JavaScript ★ · 4 Angular to the Rescue ★ · 6 Writing Angular Apps ★ · 7 Angular: Study Plan · 8 Required Tools ★ · 9 Angular Architecture ★ 📊 · 13 Angular Architecture in Detail |
> | ⤷ `Front-End Frameworks` | 5 Competing Technologies ★ |
> | **Inside Angular** | |
> | ⤷ `Angular Components and Services` | 10 Components in Angular · 11 Metadata as Decorators in Angular |
> | ⤷ `JavaScript Decorators` | 12 JavaScript Decorators ★ |
> | ⤷ `Single Page Application` | 14 Single Page Applications |
> | **React** | |
> | ⤷ `React` | 15 Writing React Apps · 16 React Architecture · 17 React – Key Concepts · 18 React Tutorials |
> | **Front-End Meets Back-End** | |
> | ⤷ `Combining Front-End and Back-End` | 19 Combining Front-end and Back-end ★ · 20 Two servers with a proxy to ReST API ★ 📊 · 21 Two servers with a proxy ★ · 22 One Server with Routing to ReST API ★ 📊 · 23 One Server with Routing ★ |
> | **Advanced TypeScript** | 24 Advanced TypeScript |
> | ⤷ `Array Processing Methods` | 25 forEach() · 26–27 map() · 28 reduce() · 29 filter() · 30 Chaining filter() and map() · 31 Arrow Notation · 32 Chaining with arrows |
> | ⤷ `Observables` | 33 Using Observables ★ · 34 Observable Example · 40 Additional Resources 1 |
> | **Authentication** | |
> | ⤷ `JSON Web Token` | 35 JSON Web Tokens ★ · 36 Using JWT ★ · 37 JWT Example · 38 JWT Deep Dive · 39 JWT and Security ★ · 41 Additional Resources 2 |

## Why a Framework

![[Angular]]

![[Front-End Frameworks]]

## Inside Angular

![[Angular Components and Services]]

![[JavaScript Decorators]]

![[Single Page Application]]

## React

![[React]]

## Front-End Meets Back-End

![[Combining Front-End and Back-End]]

## Advanced TypeScript

The ES2015 features to know: the array methods `forEach()`, `map()`, `reduce()` and `filter()`, chaining `map()` and `filter()`, arrow functions (`=>`), and asynchronous programming with Observables.

![[Array Processing Methods]]

![[Observables]]

## Authentication

![[JSON Web Token]]

## Notes to Self

- Answer the "why?" questions on slides 21 and 23 (answers in [[Combining Front-End and Back-End]]).
- **Lab 4 front-end:** go through the angular.dev Essentials, then the Tutorial, then `angular.dev/guide/http`. Develop locally, not on AWS.
- Decode the slide 37 JWT at `jwt.io` and check the payload.
- Know the three data-binding directions and the four building blocks: templates, components, services, modules.
