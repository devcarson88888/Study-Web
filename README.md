# Study

A calm, responsive home for learning programming one small lesson at a time. Browse the English-language Python, Java, JavaScript, C++, C, Rust, Go, and TypeScript learning paths, explore core programming concepts, and keep lesson completion on this device.

The Python path follows the progression of the official Python Tutorial, with original explanations and examples plus links to the corresponding documentation chapters.

The Java path follows Oracle's getting-started material and modern Dev.java tutorials, with original explanations and examples linked to the relevant Java documentation.

The C++ path follows the Microsoft Learn C++ getting-started and MSVC documentation, with original explanations and examples for the compiler workflow, language fundamentals, and standard library.

The C path follows Microsoft's C language and C runtime library documentation, with original lessons and examples covering the compiler workflow, core language, memory, files, and a small project.

The Rust path follows The Rust Programming Language and links to the stable official documentation, with original lessons and examples for ownership, types, collections, error handling, testing, and concurrency.

The JavaScript path follows MDN's JavaScript guide and Web API documentation with original browser-focused lessons. All programming paths include English and Simplified Chinese lesson text; code examples and official documentation links remain in their original form.

The Go path follows the official Go documentation, including the language tour, modules, testing, and concurrency. The TypeScript path follows the TypeScript Handbook, covering types, functions, generics, modules, and browser APIs.

Lessons include editable examples, copy/reset controls, and a hands-on exercise. JavaScript snippets can run in an isolated browser preview; examples in other languages can be copied into a local compiler or interpreter.

Language marks in `assets/language-logos/` use Simple Icons (CC0) and Devicon (MIT; see `assets/language-logos/DEVICON_LICENSE.txt`). The Python image was supplied for this project. Brand names and marks remain the property of their respective owners.

## Run locally

From the repository root, run `python -m http.server 8000` and open `http://localhost:8000`. The site uses plain HTML, CSS, and JavaScript; no build step or dependencies are required.

## Progress and accounts

Lesson completion is stored in a first-party cookie for one year and stays in that browser. It does not sync between devices. This repository is a static site with no authentication service or database, so account registration and cross-device progress sync are not available.

## Pages

- `index.html` — learning dashboard and language directory
- `Python/`, `Java/`, `JavaScript/`, `C++/`, `C/`, `Rust/`, `Go/`, `TypeScript/` — interactive programming lessons in English and Simplified Chinese
- `Topics/` — programming concepts
