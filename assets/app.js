const courses = {
  python: {
    name: "Python",
    badge: "Py",
    className: "python-icon",
    level: "Beginner",
    duration: "12 lessons",
    description: "Start with a friendly, readable language used everywhere from tiny scripts to machine learning.",
    lessons: [
      ["Getting started", "Meet Python and write your first line of code.", "print(\"Hello, world!\")"],
      ["Variables & data types", "Store information in names and work with strings, numbers, and booleans.", "name = \"Ada\"\nyears_learning = 1"],
      ["Working with strings", "Join, format, and transform pieces of text.", "greeting = f\"Hello, {name}!\""],
      ["Lists & collections", "Keep related values together and access them by position.", "languages = [\"Python\", \"Rust\"]"],
      ["Making decisions", "Choose what your program does with if, elif, and else.", "if years_learning > 0:\n    print(\"Keep going!\")"],
      ["Loops", "Repeat an action over a collection or while a condition is true.", "for language in languages:\n    print(language)"],
      ["Functions", "Package useful logic so you can reuse it.", "def say_hello(person):\n    return f\"Hello, {person}!\""],
      ["Dictionaries", "Represent related information with clear key-value pairs.", "learner = {\"name\": \"Ada\", \"active\": True}"],
      ["Working with files", "Read and write simple text files from your programs.", "with open(\"notes.txt\") as notes:\n    content = notes.read()"],
      ["Errors & debugging", "Read tracebacks and handle expected errors gracefully.", "try:\n    count = int(\"3\")\nexcept ValueError:\n    count = 0"],
      ["Modules", "Organize code and use functionality from Python's standard library.", "from random import choice\nprint(choice(languages))"],
      ["Build a small project", "Bring the essentials together in a tiny command-line program.", "print(say_hello(\"you\"))"]
    ]
  },
  java: {
    name: "Java", badge: "Ja", className: "java-icon", level: "Beginner", duration: "16 lessons",
    description: "Build a steady foundation in Java, from your first class to object-oriented programs.",
    lessons: [
      ["Meet Java", "Understand how Java code is compiled and run.", "class Main {\n  public static void main(String[] args) {\n    System.out.println(\"Hello, world!\");\n  }\n}"],
      ["Variables & types", "Declare values with Java's built-in primitive and reference types.", "int score = 10;\nString learner = \"Ada\";"],
      ["Operators & expressions", "Combine values with arithmetic, comparison, and logical operators.", "boolean passed = score >= 10;"],
      ["Conditionals", "Use if, else, and switch to make decisions.", "if (passed) {\n  System.out.println(\"Nice work!\");\n}"],
      ["Loops", "Repeat work with for, while, and enhanced for loops.", "for (int i = 0; i < 3; i++) {\n  System.out.println(i);\n}"],
      ["Methods", "Give reusable behavior a name, parameters, and a return type.", "static int add(int a, int b) {\n  return a + b;\n}"],
      ["Classes & objects", "Model your own concepts with classes and object instances.", "class Book {\n  String title;\n}"],
      ["Constructors", "Set an object's initial state when it is created.", "Book(String title) {\n  this.title = title;\n}"],
      ["Encapsulation", "Protect object state and expose clear methods for working with it.", "private int pages;\nint getPages() { return pages; }"],
      ["Inheritance", "Share and extend behavior with class hierarchies.", "class Novel extends Book { }"],
      ["Interfaces", "Describe capabilities independently of implementation.", "interface Readable {\n  void read();\n}"],
      ["Arrays", "Store and process ordered, fixed-size collections.", "int[] scores = {8, 10, 9};"],
      ["Collections", "Choose lists, sets, and maps for everyday data.", "List<String> names = new ArrayList<>();"],
      ["Exceptions", "Handle exceptional conditions without hiding errors.", "try {\n  readFile();\n} catch (IOException error) {\n  error.printStackTrace();\n}"],
      ["Packages", "Organize related classes and use code from other packages.", "import java.util.ArrayList;"],
      ["Build a small project", "Use your Java fundamentals together in a simple app.", "System.out.println(\"Ready to build!\");"]
    ]
  },
  "c++": {
    name: "C++", badge: "C+", className: "cpp-icon", level: "Intermediate", duration: "14 lessons",
    description: "Explore a powerful systems language through practical examples, modern syntax, and careful memory use.",
    lessons: [
      ["Meet modern C++", "Compile a small program and understand its basic structure.", "#include <iostream>\nint main() {\n  std::cout << \"Hello, world!\\n\";\n}"],
      ["Variables & types", "Use built-in types and let the compiler infer local types.", "int score = 10;\nauto message = \"Keep going\";"],
      ["Functions", "Pass values into functions and return useful results.", "int add(int a, int b) {\n  return a + b;\n}"],
      ["References & const", "Express whether a function borrows or changes a value.", "void show(const std::string& name);"],
      ["Classes", "Bundle related data and behavior into your own types.", "struct Point {\n  double x;\n  double y;\n};"],
      ["Constructors", "Create objects in a valid, well-defined state.", "Point(double x, double y) : x{x}, y{y} {}"],
      ["Vectors & strings", "Use standard-library types for common dynamic data.", "std::vector<int> scores{8, 10, 9};"],
      ["Ownership basics", "Understand object lifetime and avoid unnecessary manual memory.", "auto values = std::make_unique<int[]>(3);"],
      ["Pointers", "Use pointers deliberately and recognize nullable values.", "int* maybe_value = nullptr;"],
      ["Templates", "Write reusable functions and types for different data.", "template <typename T>\nT twice(T value) { return value + value; }"],
      ["Algorithms", "Combine standard algorithms with iterators and predicates.", "std::sort(scores.begin(), scores.end());"],
      ["Error handling", "Report failures with return values and exceptions where appropriate.", "throw std::runtime_error(\"not ready\");"],
      ["Organizing code", "Split declarations and implementations into understandable files.", "#include \"point.hpp\""],
      ["Build a small project", "Bring types, functions, and standard-library tools together.", "std::cout << \"Ready to build!\\n\";"]
    ]
  },
  c: {
    name: "C", badge: "C", className: "c-icon", level: "Beginner", duration: "12 lessons",
    description: "Learn the fundamentals close to the machine: data, functions, memory, and the shape of a C program.",
    lessons: [
      ["Meet C", "Compile and run your first small C program.", "#include <stdio.h>\nint main(void) {\n  puts(\"Hello, world!\");\n}"],
      ["Variables & types", "Choose a type and give each value a clear name.", "int score = 10;\nchar initial = 'A';"],
      ["Expressions", "Use arithmetic, comparison, and logical operators.", "int total = 3 + 4;"],
      ["Branching", "Use if, else, and switch to make decisions.", "if (score >= 10) {\n  puts(\"Nice work!\");\n}"],
      ["Loops", "Repeat work safely with for, while, and do-while.", "for (int i = 0; i < 3; i++) {\n  printf(\"%d\\n\", i);\n}"],
      ["Functions", "Divide a program into small named pieces of behavior.", "int add(int a, int b) {\n  return a + b;\n}"],
      ["Arrays", "Work with a fixed number of values of the same type.", "int scores[] = {8, 10, 9};"],
      ["Strings", "Represent text with character arrays and the standard library.", "char greeting[] = \"Hello\";"],
      ["Pointers", "Understand addresses and use pointers with clear ownership.", "int value = 5;\nint *pointer = &value;"],
      ["Structs", "Group related fields into a new data structure.", "struct Point { double x; double y; };"],
      ["Files", "Open, read, and close files while checking for errors.", "FILE *file = fopen(\"notes.txt\", \"r\");"],
      ["Build a small project", "Bring your C fundamentals together in a tiny program.", "puts(\"Ready to build!\");"]
    ]
  },
  rust: {
    name: "Rust", badge: "Rs", className: "rust-icon", level: "Intermediate", duration: "15 lessons",
    description: "Write dependable, high-performance programs while learning the ideas behind Rust's safety guarantees.",
    lessons: [
      ["Meet Rust", "Create and run a Rust program with Cargo.", "fn main() {\n    println!(\"Hello, world!\");\n}"],
      ["Bindings & mutability", "Understand immutable-by-default bindings and when to use mut.", "let learner = \"Ada\";\nlet mut progress = 0;"],
      ["Types & functions", "Declare function signatures and use Rust's expressive types.", "fn add(a: i32, b: i32) -> i32 {\n    a + b\n}"],
      ["Control flow", "Use if expressions, loops, and match to guide a program.", "if progress > 0 {\n    println!(\"Keep going!\");\n}"],
      ["Ownership", "Learn how values move and how ownership prevents invalid access.", "let first = String::from(\"hello\");\nlet second = first;"],
      ["Borrowing", "Share references to values without transferring ownership.", "fn show(text: &str) {\n    println!(\"{text}\");\n}"],
      ["Slices & strings", "Use slices to refer to part of a collection safely.", "let first_word = &sentence[..5];"],
      ["Structs", "Define custom types that keep related data together.", "struct Point { x: f64, y: f64 }"],
      ["Enums & match", "Model alternatives explicitly and handle each case.", "enum Status { Ready, Learning, Done }"],
      ["Collections", "Use vectors, strings, and hash maps for owned data.", "let scores = vec![8, 10, 9];"],
      ["Error handling", "Represent recoverable failures with Result and Option.", "fn parse_count(text: &str) -> Result<u32, std::num::ParseIntError> {\n    text.parse()\n}"],
      ["Modules", "Organize code into modules with clear visibility.", "mod lessons;\nuse lessons::start;"],
      ["Traits & generics", "Share behavior and write flexible, type-safe code.", "fn display<T: std::fmt::Display>(value: T) {\n    println!(\"{value}\");\n}"],
      ["Iterators", "Transform collections through expressive iterator adapters.", "let doubled: Vec<_> = scores.iter().map(|n| n * 2).collect();"],
      ["Build a small project", "Bring ownership, data types, and error handling together.", "println!(\"Ready to build!\");"]
    ]
  }
};

const concepts = [
  ["01", "Variables", "Give information a name so you can reuse and update it as your program runs.", "Getting started"],
  ["02", "Data types", "Describe what kind of value you're working with: text, numbers, truth, and more.", "Getting started"],
  ["03", "Conditionals", "Let a program choose what to do next based on a value or condition.", "Logic"],
  ["04", "Loops", "Repeat a useful action without writing the same instructions over and over.", "Logic"],
  ["05", "Functions", "Give a group of instructions a name, inputs, and a result.", "Building blocks"],
  ["06", "Collections", "Keep related values together and work with them as a group.", "Data"],
  ["07", "Objects & structs", "Model real ideas by bringing related information into a custom shape.", "Building blocks"],
  ["08", "Errors", "Notice when something goes wrong and decide how your program should respond.", "Reliability"]
];

const storageKey = "study-progress-v1";

function readProgress() {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey) || "{}");
    return saved && typeof saved === "object" ? saved : {};
  } catch {
    return {};
  }
}

function saveProgress(progress) {
  localStorage.setItem(storageKey, JSON.stringify(progress));
}

function renderHome() {
  const search = document.querySelector("#language-search");
  const cards = [...document.querySelectorAll("[data-language-card]")];
  const empty = document.querySelector("#empty-search");
  const progress = readProgress();
  const pythonLessons = courses.python.lessons.length;
  const done = Array.isArray(progress.python) ? progress.python.length : 0;
  const percent = Math.round(done / pythonLessons * 100);
  document.querySelector("#home-progress-label").innerHTML = `${percent}% <small>complete</small>`;
  document.querySelector("#home-progress-bar").style.width = `${percent}%`;
  document.querySelector("#streak-count").textContent = done ? "1 day streak" : "0 day streak";
  document.querySelector(".python-progress").style.width = `${percent}%`;
  const today = new Date();
  document.querySelector("#today-label").textContent = new Intl.DateTimeFormat("en", { weekday: "short", month: "short", day: "numeric" }).format(today);
  document.querySelectorAll(".week-dots span")[((today.getDay() + 6) % 7)].classList.add("today");

  search.addEventListener("input", () => {
    const query = search.value.trim().toLowerCase();
    let visible = 0;
    cards.forEach((card) => {
      const matches = card.dataset.languageCard.includes(query) || card.textContent.toLowerCase().includes(query);
      card.hidden = !matches;
      if (matches) visible++;
    });
    empty.hidden = visible > 0;
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "/" && !["INPUT", "TEXTAREA"].includes(document.activeElement.tagName)) {
      event.preventDefault();
      search.focus();
    }
  });
}

function renderLanguage() {
  const key = document.body.dataset.language;
  const course = courses[key];
  if (!course) return;
  document.title = `${course.name} — Study`;
  const doneIds = new Set(readProgress()[key] || []);
  const completedCount = doneIds.size;
  const percent = Math.round(completedCount / course.lessons.length * 100);
  const lessonRows = course.lessons.map(([title, description], index) => `
    <button class="lesson-item ${index === 0 ? "selected" : ""} ${doneIds.has(index) ? "completed" : ""}" type="button" data-lesson="${index}" aria-pressed="${doneIds.has(index)}">
      <span class="lesson-number">${doneIds.has(index) ? "✓" : String(index + 1).padStart(2, "0")}</span>
      <span class="lesson-info"><strong>${title}</strong><small>${description}</small></span>
      <span class="lesson-time">${index === 0 ? "6" : "8"} min</span>
    </button>`).join("");
  document.querySelector("#app-main").innerHTML = `
    <div class="detail-layout">
      <section class="detail-main">
        <a class="detail-back" href="../index.html"><span>←</span> All languages</a>
        <section class="detail-hero">
          <span class="course-icon ${course.className}">${course.badge}</span>
          <p class="eyebrow"><span class="eyebrow-line"></span>YOUR LEARNING PATH</p>
          <h1>${course.name}<br>fundamentals.</h1>
          <p>${course.description}</p>
          <div class="detail-meta"><span>${course.duration}</span><span>${course.level}</span><span>Learn at your pace</span></div>
        </section>
        <section class="lesson-list" aria-labelledby="lesson-heading">
          <div class="lesson-list-heading"><h2 id="lesson-heading">Your lessons</h2><span>${completedCount} of ${course.lessons.length} complete</span></div>
          <div id="lesson-items">${lessonRows}</div>
          <article class="lesson-content" id="lesson-content" aria-live="polite"></article>
        </section>
      </section>
      <aside class="detail-sidebar">
        <h3>Your progress</h3>
        <div class="detail-progress-copy"><span>Course completed</span><strong id="course-percent">${percent}%</strong></div>
        <div class="progress-track"><span id="course-progress-bar" style="width:${percent}%"></span></div>
        <p id="course-progress-note">${completedCount === 0 ? "Start with lesson one. Every small step counts." : `${completedCount} lesson${completedCount === 1 ? "" : "s"} completed. Keep your momentum going.`}</p>
      </aside>
    </div>`;
  const lessonContent = document.querySelector("#lesson-content");
  const showLesson = (index) => {
    const [title, description, code] = course.lessons[index];
    lessonContent.innerHTML = `<p class="eyebrow"><span class="eyebrow-line"></span>LESSON ${String(index + 1).padStart(2, "0")}</p><h2>${title}</h2><p>${description}</p><pre class="lesson-code"><code></code></pre><button class="button button-dark lesson-complete" id="lesson-complete" type="button">${doneIds.has(index) ? "Mark as not done" : "Mark lesson complete"} <span>→</span></button>`;
    lessonContent.querySelector("code").textContent = code;
    lessonContent.querySelector("#lesson-complete").addEventListener("click", () => {
      if (doneIds.has(index)) doneIds.delete(index);
      else doneIds.add(index);
      const current = readProgress();
      current[key] = [...doneIds].sort((a, b) => a - b);
      saveProgress(current);
      renderLanguage();
      const currentRow = document.querySelector(`[data-lesson="${index}"]`);
      currentRow.classList.add("selected");
      currentRow.focus();
      showLesson(index);
    });
  };
  document.querySelectorAll("[data-lesson]").forEach((button) => {
    button.addEventListener("click", () => {
      document.querySelectorAll("[data-lesson]").forEach((item) => item.classList.remove("selected"));
      button.classList.add("selected");
      showLesson(Number(button.dataset.lesson));
    });
  });
  showLesson(0);
}

function renderTopics() {
  const grid = document.querySelector("#topic-grid");
  grid.innerHTML = concepts.map(([number, title, description, category]) => `
    <article class="concept-card"><span class="concept-number">${number}</span><h2>${title}</h2><p>${description}</p><span class="concept-tag">${category}</span></article>`).join("");
}

function initialize() {
  const savedTheme = localStorage.getItem("study-theme");
  if (savedTheme === "dark") document.body.classList.add("dark-theme");
  document.querySelector("#theme-toggle")?.addEventListener("click", () => {
    document.body.classList.toggle("dark-theme");
    localStorage.setItem("study-theme", document.body.classList.contains("dark-theme") ? "dark" : "light");
  });
  const menuToggle = document.querySelector("#menu-toggle");
  menuToggle?.addEventListener("click", () => {
    const sidebar = document.querySelector("#sidebar");
    const isOpen = sidebar.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
  });
  if (document.body.dataset.page === "home") renderHome();
  if (document.body.dataset.page === "language") renderLanguage();
  if (document.body.dataset.page === "topics") renderTopics();
}

initialize();
