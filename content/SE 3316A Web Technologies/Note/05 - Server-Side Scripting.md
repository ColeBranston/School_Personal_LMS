---
source: webtech-2025-05-server-side.pdf
tags: [SE3316A, WebTechnologies, ServerSide]
---

# Server-Side Scripting

The through-line: the server runs code to generate what the browser sees. Modern apps split into a front-end that talks **asynchronously** to a back-end **web API**, usually a REST design built with Node.js + Express. Every byte from the user is untrusted.

> [!info]- Slide index — where each section comes from
> ★ = starred in the deck · 📊 = diagram rebuilt in Mermaid
>
> | Section of this note | Slides in the deck |
> |---|---|
> | **Scripting on the Server** | 2 Web Content Types ★ |
> | ⤷ `Server-Side Scripting` | 3 Server-side Scripting ★ · 4 Client-side Vs Server-side Scripts ★ 📊 · 5 Server-side Scripting Resources · 6 Server-side scripting languages ★ · 7 Server-side Processing ★ · 18 Server-side Scripting Pros and Cons ★ |
> | ⤷ `Server-Side Scripting Languages` | 8 Scripting Languages ★ · 9 Other Scripting Languages ★ · 10 Market Share of Scripting Languages · 16 PHP Example · 17 Want to Learn PHP? |
> | ⤷ `Software Stack` | 11 Software Stacks ★ |
> | ⤷ `Web Server` | 12 Web Server Responsibilities ★ · 13 Apache and Linux · 14 Apache and PHP 📊 · 15 Multi-threaded vs Multi-process |
> | **Modern Web Applications** | |
> | ⤷ `Modern Web Application` | 19 Modern Web Applications ★ · 20 Modern Web Applications ★ 📊 · 22 Interactive Web Applications ★ |
> | ⤷ Hands-on activities | 21 Hands-on activities |
> | **Web Services and REST** | |
> | ⤷ `Web Services` | 23 Web Content for Machines ★ · 24 Web Service Implementations ★ |
> | ⤷ `REST` | 25 What is REST ★ · 26 REST Example - Parts Database ★ · 27 REST – More Examples ★ · 28 PUT Vs POST ★ |
> | **Node.js and Express** | |
> | ⤷ `Node.js` | 29 HTTP Server with Node.js ★ · 30 Getting started with Node.js · 31 Node.js Basic Server · 32 Node.js Demo · 33 Implementing REST With Node.js ★ · 34 Routing Requests · 37 Git Tips for Node.js |
> | ⤷ `Express` | 35 Routing Made Easy · 36 Working with Express · 38 Using Express for Routing · 39 Serving Static Files · 40 Parameterized URL · 41 Chainable Routers · 42 Using express.Router class |
> | ⤷ `MongoDB and Mongoose` | 43 Using MongoDB · 44 Say Yes to SQL |
> | **Asynchronous Interactions** | |
> | ⤷ `AJAX` *(Unit 3 note, extended)* | 45 Asynchronous Interactions ★ · 46 Technologies in AJAX ★ · 47 Building Applications with AJAX ★ 📊 · 51 Structure of an AJAX Application with fetch() · 52 Structure of an AJAX Application with XHR · 53 Advanced Usage of fetch() · 55 Fetch Demo |
> | ⤷ `JavaScript Promises` | 48 JavaScript Promises ★ · 49 JavaScript Promises Terminology ★ · 50 Promises vs Events ★ · 54 JavaScript async/await vs then |
> | **Security** | |
> | ⤷ `Input Sanitization` | 56 Input Sanitization · 57 User data is untrusted · 58 Input Sanitization – Why? ★ · 59 – What? ★ · 60 – Where? ★ · 61 – How? ★ |
> | *Resources* | 62 Resources |

## Scripting on the Server

**Web content types.** *For human consumption:* static web pages · web scripting (server-side scripts) · web applications (web interface to software) · client-side scripts (JavaScript, AJAX). *For machine consumption:* web services · web applications?

![[Server-Side Scripting]]

![[Server-Side Scripting Languages]]

![[Software Stack]]

![[Web Server]]

## Modern Web Applications

![[Modern Web Application]]

**Hands-on activities:**
- **Lab 3** — a web app using a **REST API** with **Node.js + a file-based DB** on the back-end and **HTML + CSS + JavaScript** on the front-end.
- **Lab 4** — a complex web app with a **front-end framework** (Angular, React, etc.) and **Node.js + a DB** on the back-end.

## Web Services and REST

![[Web Services]]

![[REST]]

## Node.js and Express

![[Node.js]]

![[Express]]

![[MongoDB and Mongoose]]

## Asynchronous Interactions

![[AJAX]]

![[JavaScript Promises]]

## Security

![[Input Sanitization]]

## Notes to Self

- **Know cold:** the REST verb table (what's safe/idempotent), **PUT vs POST**, Express routing with `:params`, and the four promise states.
- Answer the slide questions: *how* can client-side validation be bypassed? *Why* is text harder to validate than numbers, and markup harder still? (Answers in [[Input Sanitization]].)
- Watch Mosh's 1-hour "Express.js Tutorial: Build RESTful APIs with Node and Express"; test APIs with **Insomnia**.
- Read: Google's "JavaScript Promises: an Introduction" and MDN "Using Fetch".
