const courses = {
  python: {
    name: "Python",
    badge: "Py",
    className: "python-icon",
    level: "Beginner",
    duration: "21 lessons",
    description: "Follow Python's core ideas from the interactive interpreter through data structures, files, classes, and packages.",
    lessons: [
      {
        title: "The interpreter and your first command",
        description: "Run Python interactively, then save instructions in a script.",
        content: ["Python can work as a conversation: type an expression at the >>> prompt and the interpreter evaluates it immediately. This is handy for trying a small idea or checking how an operation behaves.", "For a program you want to keep, put statements in a .py file and run that file with Python. The same expressions work in both places."],
        code: ">>> 2 + 3\n5\n>>> print(\"Hello, Python!\")\nHello, Python!",
        practice: "At the prompt, calculate how many minutes are in 3 hours. Then save a print statement in a script.",
        reference: "https://docs.python.org/3/tutorial/interpreter.html",
        referenceTitle: "Using the Python interpreter"
      },
      {
        title: "Numbers and calculations",
        description: "Explore integers, floating-point values, and Python's arithmetic operators.",
        content: ["Python has integers for whole numbers and floats for fractional values. Arithmetic follows familiar precedence rules: multiplication happens before addition, and parentheses make the order explicit.", "Along with ordinary division, // gives a whole-number quotient, % gives a remainder, and ** raises a number to a power."],
        code: ">>> 17 / 5\n3.4\n>>> 17 // 5, 17 % 5\n(3, 2)\n>>> 2 ** 3 + 1\n9",
        practice: "Use // and % to find how many full groups of 4 fit in 29 and how many are left over.",
        reference: "https://docs.python.org/3/tutorial/introduction.html#numbers",
        referenceTitle: "Numbers"
      },
      {
        title: "Text and strings",
        description: "Create text, combine it, and format values into readable messages.",
        content: ["Text is stored as a string. Python accepts either single or double quotes; use the other kind inside a string when that makes the text easier to read. A backslash introduces escapes such as a new line.", "Formatted string literals (f-strings) let you place an expression inside braces, which is useful when a message includes changing values."],
        code: "name = \"Ada\"\nmessage = f\"Hello, {name}!\"\nprint(message)\nprint(\"ha\" * 3)",
        practice: "Make a variable for a city and print a sentence that includes the city and its character count.",
        reference: "https://docs.python.org/3/tutorial/introduction.html#text",
        referenceTitle: "Text and formatted output"
      },
      {
        title: "Lists and sequences",
        description: "Store ordered values and select items by index or slice.",
        content: ["A list keeps items in order and can grow or change. Indexes start at zero, so items[-1] means the last item. A slice such as items[1:3] selects a range and leaves the original list intact.", "Lists are mutable: methods such as append add values to an existing list. Use a copy when you need an independent list."],
        code: "languages = [\"Python\", \"Java\", \"Rust\"]\nprint(languages[0])\nprint(languages[1:])\nlanguages.append(\"C\")",
        practice: "Create a list of three favorite foods, print the second one, then append another food.",
        reference: "https://docs.python.org/3/tutorial/introduction.html#lists",
        referenceTitle: "Lists"
      },
      {
        title: "Names, values, and your first program",
        description: "Give values useful names and combine statements into a readable script.",
        content: ["An assignment binds a name to a value; it does not declare a fixed type. A name can refer to an integer now and a different value later, though choosing a consistent meaning makes programs easier to understand.", "Python uses indentation to show which statements belong together. Keep the indentation consistent, and prefer names that explain what a value represents."],
        code: "learner = \"Ada\"\nlessons_finished = 3\nprint(f\"{learner} finished {lessons_finished} lessons\")",
        practice: "Write a short script with two named values and print a sentence that uses both.",
        reference: "https://docs.python.org/3/tutorial/introduction.html#first-steps-towards-programming",
        referenceTitle: "First steps towards programming"
      },
      {
        title: "Making decisions with if and match",
        description: "Choose which statements run based on conditions or matching values.",
        content: ["An if statement runs a block only when its condition is true. Use elif for another condition and else for the remaining case. Comparisons such as ==, <, and >= produce Boolean values.", "For a value with several known shapes or labels, match can make the alternatives explicit. Each case is checked in order and _ can handle anything not matched earlier."],
        code: "score = 82\nif score >= 90:\n    grade = \"A\"\nelif score >= 70:\n    grade = \"B\"\nelse:\n    grade = \"Keep practicing\"\n\nstatus = \"ready\"\nmatch status:\n    case \"ready\":\n        print(\"Let's begin\")\n    case _:\n        print(\"Not ready yet\")",
        practice: "Add a condition that labels a score below 50 as \"Try again\".",
        reference: "https://docs.python.org/3/tutorial/controlflow.html#if-statements",
        referenceTitle: "if statements and control flow"
      },
      {
        title: "for loops, range, and loop control",
        description: "Repeat work over a sequence, count with range, and stop or skip iterations.",
        content: ["A for loop takes each value from an iterable in turn; it does not need a numeric counter. range(stop) produces integer values up to, but not including, stop.", "Use break to leave a loop early and continue to skip to its next iteration. When you need both an index and a value, enumerate() supplies them together."],
        code: "for number in range(1, 6):\n    if number == 3:\n        continue\n    print(number)",
        practice: "Print the numbers from 1 to 10, skipping multiples of 3.",
        reference: "https://docs.python.org/3/tutorial/controlflow.html#for-statements",
        referenceTitle: "for statements and range"
      },
      {
        title: "Defining functions",
        description: "Give reusable behavior a name, inputs, and a return value.",
        content: ["Define a function with def and a colon. Its indented body runs when the function is called. Parameters receive input values, and return sends a result back to the caller.", "A function without an explicit return value returns None. Small functions with clear names make it easier to test and combine pieces of a program."],
        code: "def rectangle_area(width, height):\n    return width * height\n\narea = rectangle_area(4, 3)\nprint(area)",
        practice: "Write a function that converts a temperature in Celsius to Fahrenheit and returns the result.",
        reference: "https://docs.python.org/3/tutorial/controlflow.html#defining-functions",
        referenceTitle: "Defining functions"
      },
      {
        title: "Function parameters",
        description: "Call functions with positional, keyword, and default arguments.",
        content: ["Arguments can be passed by position or by parameter name. Default values make an argument optional; required parameters must come before parameters with defaults.", "Avoid using a mutable object such as a list as a default value: that object is created once and reused across calls. Use None as the default when each call needs a fresh collection."],
        code: "def greet(name, greeting=\"Hello\"):\n    return f\"{greeting}, {name}!\"\n\nprint(greet(\"Ada\"))\nprint(greet(name=\"Lin\", greeting=\"Welcome\"))",
        practice: "Add an optional punctuation parameter to greet and use it in the returned string.",
        reference: "https://docs.python.org/3/tutorial/controlflow.html#more-on-defining-functions",
        referenceTitle: "More on defining functions"
      },
      {
        title: "Tuples and sets",
        description: "Use tuples for fixed groups and sets for unique values.",
        content: ["A tuple groups values into an ordered sequence that is usually treated as fixed. Tuple unpacking assigns its elements to several names in one statement.", "A set contains distinct hashable values and is useful for removing duplicates or testing membership. Sets also support operations such as union and intersection."],
        code: "point = (4, 7)\nx, y = point\n\nvisited = {\"home\", \"park\", \"home\"}\nprint(x, y)\nprint(visited)",
        practice: "Turn a list with repeated names into a set, then check whether one name is present.",
        reference: "https://docs.python.org/3/tutorial/datastructures.html#tuples-and-sequences",
        referenceTitle: "Tuples, sequences, and sets"
      },
      {
        title: "Dictionaries",
        description: "Associate unique keys with values and look up information by name.",
        content: ["A dictionary maps keys to values. Keys are unique and should be immutable; values can be any kind of object. Use square brackets when a missing key should be an error, or get() when you want a fallback.", "Looping over a dictionary visits its keys by default. The items() method gives each key and value together."],
        code: "learner = {\"name\": \"Ada\", \"lessons\": 3}\nlearner[\"lessons\"] += 1\n\nfor key, value in learner.items():\n    print(key, value)",
        practice: "Create a dictionary of a book's title and author, then print a sentence using both values.",
        reference: "https://docs.python.org/3/tutorial/datastructures.html#dictionaries",
        referenceTitle: "Dictionaries"
      },
      {
        title: "Comprehensions and useful iteration",
        description: "Build collections concisely and iterate with enumerate and zip.",
        content: ["A list comprehension creates a new list from an iterable, optionally filtering values with an if clause. It is clearest when the transformation is short; a regular loop is easier to read for more involved work.", "enumerate() pairs values with their positions, while zip() walks several iterables together. These built-ins often remove the need for manual index bookkeeping."],
        code: "words = [\"learn\", \"by\", \"building\"]\nlengths = [len(word) for word in words]\n\nfor number, word in enumerate(words, start=1):\n    print(number, word)",
        practice: "Use a comprehension to make a list of the even numbers between 0 and 20.",
        reference: "https://docs.python.org/3/tutorial/datastructures.html#list-comprehensions",
        referenceTitle: "List comprehensions and looping techniques"
      },
      {
        title: "Modules and imports",
        description: "Split programs into modules and reuse Python's standard library.",
        content: ["A module is a Python file whose definitions can be used elsewhere. import module keeps names under the module, while from module import name brings a selected name into the current scope.", "When a file can be both imported and run directly, put its startup code behind an if __name__ == \"__main__\" check. That keeps imports from unexpectedly launching the program."],
        code: "import math\n\nradius = 3\narea = math.pi * radius ** 2\nprint(round(area, 2))",
        practice: "Import the random module and choose one item from a short list.",
        reference: "https://docs.python.org/3/tutorial/modules.html",
        referenceTitle: "Modules"
      },
      {
        title: "Input and formatted output",
        description: "Read a value from the user and format results clearly.",
        content: ["input() displays a prompt and returns the user's response as text. Convert it explicitly when you need a number, and choose a suitable error-handling approach for invalid input.", "F-strings can format numbers as well as insert values. For example, :.2f displays a floating-point value with two digits after the decimal point."],
        code: "name = input(\"Your name: \")\nprice = 12.5\nquantity = 3\nprint(f\"Hello, {name}. Total: ${price * quantity:.2f}\")",
        practice: "Format a measurement to one decimal place and include its unit in the output.",
        reference: "https://docs.python.org/3/tutorial/inputoutput.html",
        referenceTitle: "Input and output"
      },
      {
        title: "Files and JSON",
        description: "Read and write files safely and exchange structured data.",
        content: ["The with statement manages a file's lifetime, closing it even if an error occurs. Choose an explicit encoding for text files and use the correct mode for reading or writing.", "The json module converts common Python data such as dictionaries and lists to JSON text and parses JSON text back into Python values."],
        code: "import json\n\nsettings = {\"theme\": \"light\", \"font_size\": 16}\nwith open(\"settings.json\", \"w\", encoding=\"utf-8\") as file:\n    json.dump(settings, file, indent=2)\n\nwith open(\"settings.json\", encoding=\"utf-8\") as file:\n    saved_settings = json.load(file)",
        practice: "Save a small dictionary to a JSON file, then load it back and print one of its values.",
        reference: "https://docs.python.org/3/tutorial/inputoutput.html#reading-and-writing-files",
        referenceTitle: "Reading and writing files"
      },
      {
        title: "Errors and exceptions",
        description: "Recognize errors, handle expected failures, and raise useful exceptions.",
        content: ["A syntax error prevents Python from starting a statement. An exception happens while a program runs. Tracebacks show where an exception occurred and help you find the failing operation.", "Use try and except only for errors you know how to handle. Keep the protected block small; else runs when no exception occurred, and finally runs during cleanup."],
        code: "text = \"42\"\ntry:\n    count = int(text)\n    if count < 0:\n        raise ValueError(\"count cannot be negative\")\nexcept ValueError:\n    count = 0\nelse:\n    print(f\"Loaded {count}\")",
        practice: "Convert a user-provided string to an integer and choose a helpful response if it is not numeric.",
        reference: "https://docs.python.org/3/tutorial/errors.html",
        referenceTitle: "Errors and exceptions"
      },
      {
        title: "Classes and objects",
        description: "Model related state and behavior with your own types.",
        content: ["A class defines a kind of object. Creating one makes an instance; methods are functions attached to the class. The first method parameter, conventionally named self, refers to the instance being used.", "Use __init__ to set up instance attributes. Start with a class when it makes a concept clearer, not just to wrap a few unrelated functions."],
        code: "class Counter:\n    def __init__(self):\n        self.value = 0\n\n    def increment(self):\n        self.value += 1\n\ncounter = Counter()\ncounter.increment()\nprint(counter.value)",
        practice: "Add a reset method to Counter that sets its value back to zero.",
        reference: "https://docs.python.org/3/tutorial/classes.html",
        referenceTitle: "Classes"
      },
      {
        title: "Iterators and generators",
        description: "Process values one at a time instead of building every result up front.",
        content: ["An iterable can provide an iterator, and a for loop requests values from that iterator until it is exhausted. This protocol lets the same loop work with lists, files, and many other objects.", "A generator function uses yield to produce values gradually. It can be a good fit when a sequence is large or when values are naturally computed one at a time."],
        code: "def countdown(start):\n    while start > 0:\n        yield start\n        start -= 1\n\nfor number in countdown(3):\n    print(number)",
        practice: "Write a generator that yields the first five multiples of a number.",
        reference: "https://docs.python.org/3/tutorial/classes.html#generators",
        referenceTitle: "Iterators and generators"
      },
      {
        title: "A tour of the standard library",
        description: "Use practical modules for paths, dates, randomness, and more.",
        content: ["Python includes modules for common tasks so you do not need to implement every utility yourself. pathlib works with filesystem paths, datetime represents dates and times, and random provides pseudo-random choices.", "Look up a module's documented functions before writing your own equivalent. The standard library tutorial is a guided sample, not a complete catalogue."],
        code: "from pathlib import Path\n\nproject = Path(\"study-notes\")\nprint(project.resolve())\nprint(project.suffix or \"No file extension\")",
        practice: "Use pathlib to build a path to a file named notes.txt inside a folder named study.",
        reference: "https://docs.python.org/3/tutorial/stdlib.html",
        referenceTitle: "A tour of the standard library"
      },
      {
        title: "Virtual environments and packages",
        description: "Isolate project dependencies and install packages with pip.",
        content: ["A virtual environment keeps a project's installed packages separate from other projects and from the system Python. Create one for a project, activate it in your shell, and use that environment while working.", "pip installs packages from the Python Package Index. Record the dependencies your project needs so another developer can recreate its environment."],
        code: "python -m venv .venv\npython -m pip install package-name",
        practice: "Create a virtual environment for a small project and install one package you want to try.",
        reference: "https://docs.python.org/3/tutorial/venv.html",
        referenceTitle: "Virtual environments and packages"
      },
      {
        title: "Bring it together",
        description: "Plan a small command-line program using functions, collections, and files.",
        content: ["A useful first project can be small: take a few entries, organize them in a list or dictionary, and save them to a file. Separate input, processing, and output into functions so each part has one job.", "Start with the simplest working version, then improve it. Add validation and error handling once the happy path is clear, and consult the official tutorial when you want to explore beyond this course."],
        code: "def total_minutes(sessions):\n    return sum(sessions)\n\nstudy_sessions = [20, 15, 25]\nprint(f\"Studied for {total_minutes(study_sessions)} minutes\")",
        practice: "Build a tiny study-session tracker that records session lengths and reports their total.",
        reference: "https://docs.python.org/3/tutorial/",
        referenceTitle: "Continue with the Python Tutorial"
      }
    ]
  },
  java: {
    name: "Java", badge: "Ja", className: "java-icon", level: "Beginner", duration: "18 lessons",
    description: "Start with the JDK and your first program, then build up to classes, collections, exceptions, and a small Java application.",
    lessons: [
      {
        title: "Get ready: the JDK and Java tools",
        description: "Distinguish the JDK, runtime, compiler, and the tools you use to build Java programs.",
        content: ["The Java Development Kit (JDK) includes the tools needed to compile and run Java programs. The java command launches a program, while javac compiles Java source files into class files.", "Install a current JDK and check that both commands are available in your terminal. An IDE can help, but knowing the command-line tools makes it easier to understand what happens when you run a program."],
        code: "java --version\njavac --version",
        practice: "Check the installed Java and compiler versions on your computer. If either command is missing, install a JDK before continuing.",
        reference: "https://docs.oracle.com/en/java/",
        referenceTitle: "Oracle Java documentation"
      },
      {
        title: "Your first Java program",
        description: "Create a class with a main method and print a message.",
        content: ["A Java application starts running at its main method. The class name and public class declaration should match the source filename, so this example belongs in Main.java.", "System.out.println writes a line to the console. Java statements end with semicolons, and braces mark the beginning and end of class and method bodies."],
        code: "public class Main {\n    public static void main(String[] args) {\n        System.out.println(\"Hello, Java!\");\n    }\n}",
        practice: "Change the message, then add a second println statement that prints another line.",
        reference: "https://dev.java/learn/first-steps/first-java-code/",
        referenceTitle: "Your first Java code"
      },
      {
        title: "Compile and launch a source file",
        description: "Run Java from source or compile a class before launching it.",
        content: ["For the traditional workflow, javac Main.java compiles the source and java Main runs the resulting class. Use the class name without the .class extension when launching it.", "Recent Java releases can also launch a single source file directly with java Main.java. This is convenient for small experiments; larger projects are usually built with a project tool or an IDE."],
        code: "javac Main.java\njava Main\n\n# For a single-file program:\njava Main.java",
        practice: "Save the first program as Main.java and try both launch approaches supported by your installed JDK.",
        reference: "https://dev.java/learn/first-steps/first-java-code/launch-simple-source-code-programs/",
        referenceTitle: "Launching simple source-code programs"
      },
      {
        title: "Explore ideas in JShell",
        description: "Try expressions and Java statements interactively without creating a project.",
        content: ["JShell is an interactive shell for evaluating Java expressions and declarations. It is useful for checking a calculation, exploring an API, or testing a small code fragment before placing it in a class.", "Start it by running jshell in a terminal. Enter /exit to leave. Values created in the session remain available until you exit or reset the shell."],
        code: "jshell> int lessons = 4;\njshell> lessons * 2\n$2 ==> 8\njshell> /exit",
        practice: "Use JShell to create two integer values and evaluate their sum and product.",
        reference: "https://dev.java/learn/first-steps/first-java-code/jshell-tool/",
        referenceTitle: "The JShell tool"
      },
      {
        title: "Variables and types",
        description: "Store values with primitive types, reference types, and local type inference.",
        content: ["A variable has a declared type, a name, and a value. Primitive types such as int, double, and boolean hold basic values; String is a reference type used for text.", "Use var for local variables when the initializer makes the type obvious. It is still statically typed: the compiler determines the type once, and the variable cannot later hold an unrelated type."],
        code: "int lessonsFinished = 3;\ndouble studyHours = 1.5;\nboolean ready = true;\nString learner = \"Ada\";\nvar message = \"Welcome, \" + learner;",
        practice: "Create variables for a book title, page count, and whether you have finished it. Choose a suitable type for each.",
        reference: "https://dev.java/learn/language/constructs/",
        referenceTitle: "Java language basics"
      },
      {
        title: "Operators and expressions",
        description: "Combine values with arithmetic, comparisons, and logical operators.",
        content: ["Arithmetic operators calculate new values; comparison operators produce true or false. Logical operators such as && and || combine Boolean conditions.", "Operator precedence affects how expressions are evaluated. Use parentheses when they make the intended order clearer, especially in conditions."],
        code: "int total = 8 + 4 * 2;\nboolean onTrack = total >= 16 && total < 20;\nSystem.out.println(onTrack);",
        practice: "Write a Boolean expression that is true when a score is at least 60 and less than 100.",
        reference: "https://dev.java/learn/language/constructs/",
        referenceTitle: "Expressions, statements, and blocks"
      },
      {
        title: "Strings and formatted output",
        description: "Work with immutable text and format values for readable output.",
        content: ["String represents text and is immutable: operations produce a new string rather than changing the existing one. Use + for simple concatenation and String methods when transforming or inspecting text.", "For structured output, printf accepts format specifiers such as %s for text, %d for integers, and %.2f for a decimal with two digits after the point."],
        code: "String learner = \"Ada\";\nString greeting = \"Hello, \" + learner + \"!\";\nSystem.out.println(greeting);\nSystem.out.printf(\"Lessons complete: %d%%%n\", 3);",
        practice: "Print a name and a decimal score, formatting the score to one digit after the decimal point.",
        reference: "https://docs.oracle.com/en/java/javase/27/docs/api/java.base/java/lang/String.html",
        referenceTitle: "The String API"
      },
      {
        title: "Make decisions with conditionals",
        description: "Choose a path with if statements and switch expressions.",
        content: ["An if statement runs a block when its condition is true. Add else if branches for other conditions and else for the remaining case. Braces make the blocks explicit and help prevent mistakes as code changes.", "A switch expression can map one value to a result. The arrow cases do not fall through into the next case, and the compiler can check that all outcomes are handled."],
        code: "int score = 82;\nString band = switch (score / 10) {\n    case 10, 9 -> \"excellent\";\n    case 8, 7 -> \"on track\";\n    default -> \"keep practicing\";\n};\nSystem.out.println(band);",
        practice: "Add a switch case for scores in the 60s and return a label of your choice.",
        reference: "https://dev.java/learn/language/constructs/",
        referenceTitle: "Control flow statements"
      },
      {
        title: "Loops and arrays",
        description: "Repeat operations and process ordered, fixed-size collections.",
        content: ["A for loop is useful when you know how many repetitions you need; while repeats as long as a condition holds. The enhanced for loop visits every element of an array or other iterable collection.", "An array stores a fixed number of values of one type. Its first index is zero, and valid indexes end at length - 1. Enhanced for avoids manual index errors when you only need each value."],
        code: "int[] scores = {8, 10, 9};\nint total = 0;\nfor (int score : scores) {\n    total += score;\n}\nSystem.out.println(total);",
        practice: "Use a loop to find the largest value in an integer array.",
        reference: "https://dev.java/learn/language/constructs/",
        referenceTitle: "Arrays and looping"
      },
      {
        title: "Methods and parameters",
        description: "Package a task into a method with a return type and parameters.",
        content: ["A method groups statements behind a name. Its parameter list describes the values it receives, and its return type describes the result; use void when it returns no value.", "Calling a method runs its body. Keep each method focused on one job, and choose names and parameter types that communicate what the method needs."],
        code: "static double average(int total, int count) {\n    return (double) total / count;\n}\n\nSystem.out.println(average(30, 4));",
        practice: "Write a static method that takes a price and quantity and returns their product.",
        reference: "https://dev.java/learn/language/constructs/",
        referenceTitle: "Methods"
      },
      {
        title: "Classes and objects",
        description: "Define a class as a blueprint and create instances with their own state.",
        content: ["A class defines fields and methods; an object is an instance created from that class. Each instance has its own instance fields, while static members belong to the class itself.", "Use objects to group state with the operations that make sense for that state. Keep implementation details private when callers should interact through methods."],
        code: "class Book {\n    String title;\n\n    void describe() {\n        System.out.println(\"Reading: \" + title);\n    }\n}\n\nBook book = new Book();\nbook.title = \"A Small Java Book\";\nbook.describe();",
        practice: "Add a second field for the author and include it in the describe method.",
        reference: "https://dev.java/learn/language/oop/",
        referenceTitle: "Object-oriented programming"
      },
      {
        title: "Constructors and encapsulation",
        description: "Initialize objects consistently and protect their internal state.",
        content: ["A constructor runs when an object is created and can require the values needed for a valid initial state. Its name matches the class and it has no return type.", "Encapsulation keeps fields private and exposes intentional operations through methods. This lets a class check values before changing its state."],
        code: "class Counter {\n    private int value;\n\n    Counter(int start) {\n        value = start;\n    }\n\n    void increment() {\n        value++;\n    }\n\n    int value() {\n        return value;\n    }\n}",
        practice: "Add a method that resets Counter to zero without exposing its field.",
        reference: "https://dev.java/learn/language/oop/",
        referenceTitle: "Classes, objects, and encapsulation"
      },
      {
        title: "Inheritance and interfaces",
        description: "Reuse a specialized class and define capabilities with interfaces.",
        content: ["Inheritance lets a subclass extend a superclass when the two types have a genuine is-a relationship. Use it deliberately; composition is often simpler when one object merely uses another.", "An interface describes methods a type promises to provide. A class can implement multiple interfaces, allowing callers to depend on a capability rather than a specific implementation."],
        code: "interface Describable {\n    String describe();\n}\n\nclass Ebook extends Book implements Describable {\n    @Override\n    public String describe() {\n        return \"Digital book: \" + title;\n    }\n}",
        practice: "Create a Printable interface with one method, then implement it in a class of your choice.",
        reference: "https://dev.java/learn/language/oop/",
        referenceTitle: "Inheritance and interfaces"
      },
      {
        title: "Generics and collections",
        description: "Store groups of values with type-safe lists, sets, and maps.",
        content: ["Collections provide flexible alternatives to fixed-size arrays. A List preserves order and allows repeated values; a Set keeps unique elements; a Map associates keys with values.", "Generics describe the element types a collection accepts. For example, List<String> lets the compiler catch code that tries to add an integer to a list of names."],
        code: "import java.util.ArrayList;\nimport java.util.List;\n\nList<String> languages = new ArrayList<>();\nlanguages.add(\"Java\");\nlanguages.add(\"Python\");\nSystem.out.println(languages.get(0));",
        practice: "Create a list of three favorite books, then print each title with an enhanced for loop.",
        reference: "https://dev.java/learn/api/collections-and-streams/",
        referenceTitle: "Collections and streams"
      },
      {
        title: "Lambdas and streams",
        description: "Express small behaviors and transform collections as a pipeline.",
        content: ["A lambda is a concise way to provide behavior, often as an argument to a method. In a stream pipeline, operations such as filter and map describe how to select and transform values.", "Streams do not store data themselves. They process a source and produce a result when a terminal operation such as toList or count is called."],
        code: "import java.util.List;\n\nList<String> names = List.of(\"Ada\", \"Lin\", \"Sam\");\nList<String> longNames = names.stream()\n    .filter(name -> name.length() > 3)\n    .toList();\nSystem.out.println(longNames);",
        practice: "Use a stream to turn a list of names into a list containing only names that start with one chosen letter.",
        reference: "https://dev.java/learn/api/collections-and-streams/",
        referenceTitle: "Collections, lambdas, and streams"
      },
      {
        title: "Exceptions and resource handling",
        description: "Handle expected failures and close resources reliably.",
        content: ["An exception signals that normal execution cannot continue as expected. Catch an exception only when your code can take a useful next step; otherwise, let it reach a layer that can respond meaningfully.", "Try-with-resources closes objects that implement AutoCloseable, even if an exception occurs. It is the standard pattern for files, sockets, and other resources that must be released."],
        code: "try (var reader = java.nio.file.Files.newBufferedReader(\n        java.nio.file.Path.of(\"notes.txt\"))) {\n    System.out.println(reader.readLine());\n} catch (java.io.IOException error) {\n    System.err.println(\"Could not read notes: \" + error.getMessage());\n}",
        practice: "Change the filename and think through what message should be shown when the file does not exist.",
        reference: "https://dev.java/learn/language/annotations-exceptions/",
        referenceTitle: "Annotations and exceptions"
      },
      {
        title: "Packages and modules",
        description: "Organize related classes and describe a modular application.",
        content: ["A package groups related types and provides a namespace. A package declaration appears at the top of a source file, and imports let you refer to types from other packages by their simple names.", "A module is a named group of packages with explicit dependencies and exported APIs. Small programs can start with packages; modules become useful as an application grows."],
        code: "package study;\n\nimport java.util.List;\n\npublic class Main {\n    public static void main(String[] args) {\n        List<String> topics = List.of(\"types\", \"methods\", \"objects\");\n        System.out.println(topics);\n    }\n}",
        practice: "Move a class into a package named study and update its source folder and imports.",
        reference: "https://dev.java/learn/organizing/modules/",
        referenceTitle: "Organizing applications with modules"
      },
      {
        title: "Build a small Java program",
        description: "Combine methods, collections, and objects into a practical command-line app.",
        content: ["A manageable first project has a clear input, a small model of its data, and a result that can be printed or saved. Keep each responsibility in a method or class only when that separation makes the code easier to understand.", "Compile and run the program after each small change. When something fails, read the first useful compiler message or exception line, correct that issue, and run it again."],
        code: "record StudySession(String topic, int minutes) {}\n\nList<StudySession> sessions = List.of(\n    new StudySession(\"Java basics\", 20),\n    new StudySession(\"Collections\", 15)\n);\nint total = sessions.stream().mapToInt(StudySession::minutes).sum();\nSystem.out.println(\"Study time: \" + total + \" minutes\");",
        practice: "Build a tiny study tracker that stores several topics and session lengths, then reports the total minutes.",
        reference: "https://dev.java/learn/",
        referenceTitle: "Explore more Java tutorials"
      }
    ]
  },
  javascript: {
    name: "JavaScript", badge: "JS", className: "javascript-icon", level: "Beginner", duration: "18 lessons",
    description: "Learn JavaScript from browser basics through functions, data, the DOM, asynchronous code, and modules.",
    lessons: [
      {
        title: "Meet JavaScript",
        description: "Run a first script and see how JavaScript adds behavior to a web page.",
        content: ["JavaScript is a programming language used in browsers and many other environments. In a web page, a script can respond to user actions and update the document.", "Open the browser's developer console to try small expressions. For a page script, use a script element or a separate .js file so the browser can load your code."],
        code: "console.log(\"Hello, JavaScript!\");",
        practice: "Run the message in the browser console, then print a second message of your own.",
        reference: "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/What_is_JavaScript",
        referenceTitle: "What is JavaScript?"
      },
      {
        title: "Variables and bindings",
        description: "Use const by default and let when a binding needs reassignment.",
        content: ["A const binding cannot be reassigned, while let can be assigned a new value. Prefer const when the binding itself does not need to change.", "A const object can still have its properties changed; const prevents rebinding the variable, not mutation of the object it refers to. Use clear names and initialize values before using them."],
        code: "const learner = \"Ada\";\nlet lessonsDone = 0;\nlessonsDone += 1;\nconsole.log(`${learner} completed ${lessonsDone} lesson`);",
        practice: "Track a topic name and a mutable number of completed lessons, then print both.",
        reference: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/const",
        referenceTitle: "const"
      },
      {
        title: "Values and data types",
        description: "Recognize primitive values, objects, and when a value may be missing.",
        content: ["JavaScript has primitive types such as string, number, boolean, null, undefined, bigint, and symbol. Objects, arrays, and functions are reference values.", "JavaScript is dynamically typed, so a variable can later hold a value of another type. Use typeof when useful, but remember that null is a historical special case and typeof null returns \"object\"."],
        code: "const score = 42;\nconst ratio = 0.75;\nconst ready = true;\nconst nothing = null;\nconsole.log(typeof score, typeof ready);",
        practice: "Create one value of type string, number, and boolean, then inspect each with typeof.",
        reference: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Data_structures",
        referenceTitle: "JavaScript data types and data structures"
      },
      {
        title: "Operators and comparisons",
        description: "Calculate values and compare them without accidental type coercion.",
        content: ["Arithmetic operators calculate numbers, while comparison operators produce booleans. Use === and !== for equality checks because they do not convert the operands to a common type first.", "Logical operators combine conditions. Parentheses help show how a complex expression is grouped and make the intended order easier to review."],
        code: "const totalMinutes = 45;\nconst lessonCount = 3;\nconst average = totalMinutes / lessonCount;\nconst hasTime = average <= 20;\nconsole.log(average, hasTime, \"3\" === 3);",
        practice: "Calculate the remainder after dividing 29 tasks among 4 people, and check whether it is zero.",
        reference: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Expressions_and_operators",
        referenceTitle: "Expressions and operators"
      },
      {
        title: "Conditions and loops",
        description: "Choose branches with if and repeat work with for and while.",
        content: ["An if statement runs code when a condition is truthy. Use else if for additional cases and else for the remaining case.", "A for loop is useful when counting or iterating over an array. A while loop repeats as long as its condition is true, so update the condition's state to avoid an accidental infinite loop."],
        code: "const scores = [8, 10, 7];\nfor (const score of scores) {\n  if (score >= 9) {\n    console.log(\"Great:\", score);\n  }\n}",
        practice: "Count how many scores in an array are at least 9 and print the total.",
        reference: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Control_flow_and_error_handling",
        referenceTitle: "Control flow and error handling"
      },
      {
        title: "Functions and return values",
        description: "Package reusable behavior into functions with parameters and results.",
        content: ["A function can accept parameters and return a value to its caller. Use return to send back a result; code after return in that function does not run.", "Arrow functions provide a concise syntax and are commonly used for short callbacks. Choose a function form that makes the behavior and scope easy to understand."],
        code: "function average(total, count) {\n  if (count === 0) return 0;\n  return total / count;\n}\n\nconst result = average(30, 3);\nconsole.log(result);",
        practice: "Write a function that converts a temperature from Celsius to Fahrenheit.",
        reference: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Functions",
        referenceTitle: "Functions"
      },
      {
        title: "Arrays and iteration",
        description: "Store ordered values and transform them with common array methods.",
        content: ["An array stores an ordered sequence and can grow or shrink. Use indexes to access an item, and check length before assuming a position exists.", "Methods such as map, filter, and find express common transformations and searches. They return results rather than requiring you to manage a loop index by hand."],
        code: "const scores = [8, 10, 7, 9];\nconst passed = scores.filter((score) => score >= 9);\nconst doubled = scores.map((score) => score * 2);\nconsole.log(passed, doubled);",
        practice: "Use filter to keep only even numbers and map to double those values.",
        reference: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array",
        referenceTitle: "Array"
      },
      {
        title: "Objects and properties",
        description: "Group related data in objects and read or update their properties.",
        content: ["An object stores properties as key-value pairs. Dot notation works for known property names; bracket notation is useful when a property name comes from a variable.", "Objects are reference values. Assigning an object to another variable copies the reference, so both names can refer to the same underlying object."],
        code: "const lesson = {\n  title: \"Arrays\",\n  complete: false,\n};\nlesson.complete = true;\nconsole.log(lesson.title, lesson.complete);",
        practice: "Create a learner object with a name and a list of completed topics.",
        reference: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Working_with_objects",
        referenceTitle: "Working with objects"
      },
      {
        title: "Strings and template literals",
        description: "Combine text and values while keeping output readable.",
        content: ["Strings represent text and provide methods for searching, extracting, and transforming it. String methods return new strings because JavaScript strings are immutable.", "Template literals use backticks and ${...} placeholders to combine expressions with text. They are often clearer than joining many pieces with the + operator."],
        code: "const topic = \"JavaScript\";\nconst minutes = 15;\nconst message = `Study ${topic} for ${minutes} minutes.`;\nconsole.log(message.toUpperCase());",
        practice: "Build a message from a learner's name, topic, and minutes studied using a template literal.",
        reference: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String",
        referenceTitle: "String"
      },
      {
        title: "Maps, sets, and useful collections",
        description: "Choose Map or Set when their key and uniqueness behavior fits the problem.",
        content: ["A Map stores key-value pairs and accepts values of any type as keys. A Set stores unique values and is useful for removing or checking duplicates.", "Use an array when order and indexed access are important. Choose the collection whose behavior most closely matches the data you need to represent."],
        code: "const visits = new Map();\nvisits.set(\"arrays\", 2);\nvisits.set(\"functions\", 1);\nconst uniqueTopics = new Set([\"arrays\", \"functions\", \"arrays\"]);\nconsole.log(visits.get(\"arrays\"), uniqueTopics.size);",
        practice: "Use a Set to remove duplicate names from an array, then print the unique names.",
        reference: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Map",
        referenceTitle: "Map"
      },
      {
        title: "Find and update elements in the DOM",
        description: "Select page elements and change their text or attributes with JavaScript.",
        content: ["The Document Object Model represents an HTML page as a tree of nodes. Browser APIs such as querySelector let a script find an element using a CSS selector.", "Check that a query found an element before using it. Update text with textContent when inserting plain text; it avoids interpreting the value as HTML."],
        code: "const heading = document.querySelector(\"#page-title\");\nif (heading) {\n  heading.textContent = \"Welcome to JavaScript\";\n}",
        practice: "Add an element with an id in an HTML page, select it, and change its text from a script.",
        reference: "https://developer.mozilla.org/en-US/docs/Web/API/Document_Object_Model",
        referenceTitle: "Document Object Model"
      },
      {
        title: "Respond to events",
        description: "Run code in response to clicks, keyboard input, and other browser events.",
        content: ["An event reports that something happened, such as a button click. addEventListener registers a callback that runs when the chosen event occurs.", "Keep event handlers focused and update the page based on the event's data. Avoid assigning the same element's event handler repeatedly when a listener can be registered once."],
        code: "const button = document.querySelector(\"#start-button\");\nbutton?.addEventListener(\"click\", () => {\n  console.log(\"Study session started\");\n});",
        practice: "Add a click handler that increases a visible counter each time a button is pressed.",
        reference: "https://developer.mozilla.org/en-US/docs/Web/API/Event",
        referenceTitle: "Event"
      },
      {
        title: "Read and validate form input",
        description: "Handle form submissions and give users useful feedback.",
        content: ["Forms provide a structured way to collect input. Listen for the submit event and call preventDefault when JavaScript should process the data without a page reload.", "Validate input before using it, and show a clear message when the value is missing or invalid. Client-side checks improve usability but do not replace server-side validation in a real service."],
        code: "const form = document.querySelector(\"#study-form\");\nform?.addEventListener(\"submit\", (event) => {\n  event.preventDefault();\n  const data = new FormData(form);\n  console.log(data.get(\"topic\"));\n});",
        practice: "Create a form with a topic field and show a message when the submitted value is empty.",
        reference: "https://developer.mozilla.org/en-US/docs/Web/API/HTMLFormElement",
        referenceTitle: "HTMLFormElement"
      },
      {
        title: "Work with JSON",
        description: "Convert JavaScript data to JSON text and parse JSON back into values.",
        content: ["JSON is a text format for exchanging structured data. JSON.stringify converts supported JavaScript values to text, while JSON.parse reads valid JSON text and returns a JavaScript value.", "Parsing can fail when the input is malformed. Catch SyntaxError when the application can recover and report a useful message."],
        code: "const lesson = { title: \"Objects\", complete: true };\nconst savedText = JSON.stringify(lesson);\nconst restoredLesson = JSON.parse(savedText);\nconsole.log(restoredLesson.title);",
        practice: "Serialize a small list of study topics and parse it back into an array.",
        reference: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/JSON",
        referenceTitle: "JSON"
      },
      {
        title: "Promises and asynchronous work",
        description: "Handle values that become available after an operation finishes.",
        content: ["A Promise represents the eventual result of an asynchronous operation. It can be pending, fulfilled with a value, or rejected with a reason.", "Use then for a success path and catch for failures, or use async and await to write promise-based code in a sequential style. Always decide how a rejected operation should be handled."],
        code: "const wait = (milliseconds) =>\n  new Promise((resolve) => setTimeout(resolve, milliseconds));\n\nwait(300).then(() => console.log(\"Done waiting\"));",
        practice: "Make a promise that resolves with a message after a short delay, then display the result.",
        reference: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Using_promises",
        referenceTitle: "Using promises"
      },
      {
        title: "Use async and await with fetch",
        description: "Request data asynchronously and handle network or response errors.",
        content: ["An async function always returns a Promise. Inside it, await pauses that function until a promise settles, while other JavaScript work can continue.", "fetch resolves to a Response even for HTTP error statuses, so check response.ok before reading the body. Network failures and invalid JSON should also have a deliberate error path."],
        code: "async function loadJson(url) {\n  const response = await fetch(url);\n  if (!response.ok) {\n    throw new Error(`Request failed: ${response.status}`);\n  }\n  return response.json();\n}",
        practice: "Call loadJson with a public JSON endpoint and display the returned data or an error message.",
        reference: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/async_function",
        referenceTitle: "async function"
      },
      {
        title: "Split code into modules",
        description: "Export and import values to keep larger programs organized.",
        content: ["JavaScript modules let files export values for other files to use. Named exports and imports make dependencies visible; a default export is available when a module has one primary value.", "In browsers, load an entry file with type=\"module\". Modules run in strict mode and their imports are resolved as URLs relative to the importing module."],
        code: "// progress.js\nexport function percent(done, total) {\n  return total === 0 ? 0 : Math.round((done / total) * 100);\n}\n\n// app.js\nimport { percent } from \"./progress.js\";\nconsole.log(percent(3, 5));",
        practice: "Move a helper function into its own module and import it from an entry script.",
        reference: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Modules",
        referenceTitle: "JavaScript modules"
      },
      {
        title: "Build a small browser project",
        description: "Combine data, functions, and DOM events in a tiny study tracker.",
        content: ["A small study tracker can store topics in an array of objects, add a topic from a form, and update a completion count when a button is clicked.", "Keep data transformations separate from DOM updates so each function has one clear responsibility. Test empty input, repeated actions, and a page reload before considering the interaction complete."],
        code: "const topics = [{ name: \"Functions\", complete: false }];\n\nfunction markComplete(topic) {\n  topic.complete = true;\n  return topics.filter((item) => item.complete).length;\n}\n\nconsole.log(markComplete(topics[0]));",
        practice: "Build a checklist that adds topics, marks them complete, and displays the completed total.",
        reference: "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting",
        referenceTitle: "JavaScript scripting lessons"
      }
    ]
  },
  "c++": {
    name: "C++", badge: "C+", className: "cpp-icon", level: "Intermediate", duration: "19 lessons",
    description: "Start with an MSVC console program, then learn modern C++ fundamentals, the standard library, and how to build a small project.",
    lessons: [
      {
        title: "Set up MSVC for C++",
        description: "Install the C++ workload and learn which tools build and run your program.",
        content: ["Microsoft's C++ getting-started path uses Visual Studio and the MSVC compiler on Windows. The Visual Studio Installer's Desktop development with C++ workload provides the compiler, libraries, debugger, and project templates.", "The C++ language is broader than one IDE or compiler, but the build steps in this course use MSVC. A Developer Command Prompt configures the environment needed to find its compiler and headers."],
        code: "cl",
        practice: "Check that the Visual Studio C++ workload is installed. Open a Developer Command Prompt and run cl to see whether MSVC is available.",
        reference: "https://learn.microsoft.com/zh-cn/cpp/build/vscpp-step-0-installation?view=msvc-170",
        referenceTitle: "Install C++ support in Visual Studio"
      },
      {
        title: "Create a console app",
        description: "Write a first C++ program with main and send output to the console.",
        content: ["A console application is a useful first project because it reads and writes text without requiring a graphical interface. In Visual Studio, create a Console App project with the C++ workload installed.", "The iostream header declares standard input and output tools. std::cout sends text to the console, and the newline character moves output to the next line."],
        code: "#include <iostream>\n\nint main() {\n    std::cout << \"Hello, C++!\\n\";\n    return 0;\n}",
        practice: "Change the greeting and print a second line that introduces your project.",
        reference: "https://learn.microsoft.com/zh-cn/cpp/build/vscpp-step-1-create?view=msvc-170",
        referenceTitle: "Create a C++ console app"
      },
      {
        title: "Build, run, and debug",
        description: "Use the IDE's build output and debugger to understand what your program does.",
        content: ["Building compiles source files and links the resulting object files into a program. Read the Error List and Output window when a build fails; the first compiler error is often the most useful place to start.", "Run without debugging to check a program's normal output. When a result is unexpected, set a breakpoint and start the debugger to inspect variable values one step at a time."],
        code: "#include <iostream>\n\nint main() {\n    int answer = 6 * 7;\n    std::cout << \"The answer is \" << answer << '\\n';\n}",
        practice: "Build and run the program, then set a breakpoint on the output line and inspect answer.",
        reference: "https://learn.microsoft.com/zh-cn/cpp/get-started/tutorial-console-cpp?view=msvc-170",
        referenceTitle: "Create and troubleshoot a console app"
      },
      {
        title: "Compile from the command line",
        description: "Compile a source file with cl and run the resulting executable.",
        content: ["MSVC's cl compiler compiles and links a small native program from the command line. Run it from a Developer Command Prompt so the compiler can find the required headers and libraries.", "The /EHsc option enables standard C++ exception handling. The source filename determines the output executable name unless you specify another name with a compiler option."],
        code: "cl /EHsc hello.cpp\nhello.exe",
        practice: "Save the console example as hello.cpp, compile it from a Developer Command Prompt, and run hello.exe.",
        reference: "https://learn.microsoft.com/zh-cn/cpp/build/walkthrough-compiling-a-native-cpp-program-on-the-command-line?view=msvc-170",
        referenceTitle: "Compile a native C++ program from the command line"
      },
      {
        title: "Variables and fundamental types",
        description: "Choose an appropriate built-in type and give values clear names.",
        content: ["C++ has integer types, floating-point types, bool, and character types. Pick a type that matches the values a program should represent; signed and unsigned types also have different ranges and behavior.", "Use const when a value should not be changed after initialization. The auto keyword asks the compiler to infer a variable's type from its initializer while keeping the program statically typed."],
        code: "int lessons = 3;\ndouble minutesPerLesson = 8.5;\nbool finished = false;\nconst int weeklyGoal = 5;\nauto plannedMinutes = lessons * minutesPerLesson;",
        practice: "Create variables for a temperature, a whole-number count, and a true-or-false setting.",
        reference: "https://learn.microsoft.com/zh-cn/cpp/cpp/fundamental-types-cpp?view=msvc-170",
        referenceTitle: "Fundamental types"
      },
      {
        title: "Operators and expressions",
        description: "Calculate values and compare them to make decisions in code.",
        content: ["Arithmetic operators combine numbers. Relational operators compare values, and logical operators combine true-or-false expressions. Use parentheses to make complex expressions easier to read.", "Integer division discards the fractional part, while the remainder operator gives what is left over. Convert one operand to a floating-point type when a calculation needs a fractional result."],
        code: "int total = 23;\nint groupSize = 5;\nint groups = total / groupSize;\nint remaining = total % groupSize;\nbool evenlyDivisible = remaining == 0;",
        practice: "Calculate how many full groups of 4 can be made from 29 items and how many items remain.",
        reference: "https://learn.microsoft.com/zh-cn/cpp/cpp/cpp-built-in-operators-precedence-and-associativity?view=msvc-170",
        referenceTitle: "Built-in operators and precedence"
      },
      {
        title: "Conditions and loops",
        description: "Branch with if and repeat work with for and while loops.",
        content: ["An if statement chooses a block based on a condition. A for loop is useful when counting or visiting a range of values; a while loop repeats as long as its condition remains true.", "Keep loop conditions and updates easy to follow so the loop eventually stops. Use break only when leaving early makes the intent clearer."],
        code: "#include <iostream>\n\nint scores[]{8, 10, 7};\nfor (int score : scores) {\n    if (score >= 9) {\n        std::cout << \"Great: \" << score << '\\n';\n    }\n}",
        practice: "Add a counter that reports how many scores are at least 9.",
        reference: "https://learn.microsoft.com/zh-cn/cpp/cpp/cpp-statements?view=msvc-170",
        referenceTitle: "C++ statements and control flow"
      },
      {
        title: "Functions and parameters",
        description: "Separate a task into a named function with inputs and a result.",
        content: ["A function declaration tells the compiler a function's name, return type, and parameter types. Its definition provides the statements that run when it is called.", "Pass small values by value. For larger objects, a const reference can avoid copying when the function only needs to read the input."],
        code: "double average(int total, int count) {\n    if (count == 0) {\n        return 0.0;\n    }\n    return static_cast<double>(total) / count;\n}",
        practice: "Write a function that converts a distance in kilometers to miles and returns the result.",
        reference: "https://learn.microsoft.com/zh-cn/cpp/cpp/functions-cpp?view=msvc-170",
        referenceTitle: "Functions in C++"
      },
      {
        title: "Arrays and strings",
        description: "Work with fixed-size sequences and the standard string type.",
        content: ["A built-in array stores a fixed number of elements of one type. Its first index is zero, and valid indexes stop at one less than the number of elements.", "For everyday text, prefer std::string over a raw character array. Include the relevant standard headers and qualify library names with std:: so it is clear where they come from."],
        code: "#include <iostream>\n#include <string>\n\nint scores[]{8, 10, 9};\nstd::string learner = \"Ada\";\nstd::cout << learner << \" scored \" << scores[1] << '\\n';",
        practice: "Store three names in an array and print the first name and its length using std::string.",
        reference: "https://learn.microsoft.com/zh-cn/cpp/cpp/arrays-cpp?view=msvc-170",
        referenceTitle: "Arrays and strings"
      },
      {
        title: "References and pointers",
        description: "Refer to existing objects without copying and understand nullable addresses.",
        content: ["A reference is an alias for an existing object and must be initialized when it is declared. A pointer stores an address and can be null, so check that it points to an object before dereferencing it.", "Use const references for read-only access to larger values. Prefer simpler value or reference-based designs when they express ownership clearly; a raw pointer alone does not say who is responsible for an object's lifetime."],
        code: "void addBonus(int& score) {\n    ++score;\n}\n\nint score = 8;\naddBonus(score);\nint* optionalScore = nullptr;",
        practice: "Write a function that takes a const reference to a string and prints its length.",
        reference: "https://learn.microsoft.com/zh-cn/cpp/cpp/references-cpp?view=msvc-170",
        referenceTitle: "References and pointers"
      },
      {
        title: "Classes and structs",
        description: "Define a custom type that groups state with related operations.",
        content: ["A class or struct can contain data members and member functions. Their main difference is the default access level: struct members are public unless changed, while class members are private by default.", "Keep an object's data private when callers should use methods to read or update it. This lets the type protect its own rules as the program grows."],
        code: "class Counter {\n    int value = 0;\n\npublic:\n    void increment() {\n        ++value;\n    }\n\n    int getValue() const {\n        return value;\n    }\n};",
        practice: "Add a decrement method and decide what should happen when the counter is already zero.",
        reference: "https://learn.microsoft.com/zh-cn/cpp/cpp/classes-and-structs-cpp?view=msvc-170",
        referenceTitle: "Classes and structs"
      },
      {
        title: "Constructors and RAII",
        description: "Initialize objects correctly and let object lifetime manage resources.",
        content: ["A constructor establishes an object's initial state. Member initializer lists initialize fields directly and are required for references, const members, and members without default constructors.", "RAII ties a resource's lifetime to an object: when the object leaves scope, its destructor releases the resource. Standard library types such as file streams use this pattern, so cleanup still happens when a function exits early."],
        code: "#include <fstream>\n#include <iostream>\n#include <string>\n\nclass StudyNote {\n    std::string title;\n\npublic:\n    explicit StudyNote(const std::string& value) : title(value) {}\n};\n\nvoid printFirstLine() {\n    std::ifstream input(\"notes.txt\");\n    std::string line;\n    if (input && std::getline(input, line)) {\n        std::cout << line << '\\n';\n    }\n}",
        practice: "Describe when input is closed in this function, including when the function returns early.",
        reference: "https://learn.microsoft.com/zh-cn/cpp/cpp/constructors-cpp?view=msvc-170",
        referenceTitle: "Constructors and resource lifetime"
      },
      {
        title: "Inheritance and virtual functions",
        description: "Model a genuine is-a relationship and dispatch behavior through a base type.",
        content: ["Inheritance lets a derived class extend a base class. Use it when the derived type can be used wherever the base type is expected, rather than only as a shortcut for sharing code.", "A virtual function supports runtime dispatch through a base-class reference or pointer. A polymorphic base class should have a virtual destructor so derived objects are destroyed correctly through the base type."],
        code: "struct Shape {\n    virtual double area() const = 0;\n    virtual ~Shape() = default;\n};\n\nstruct Square : Shape {\n    double side;\n    double area() const override { return side * side; }\n};",
        practice: "Create a Circle type that derives from Shape and implements area.",
        reference: "https://learn.microsoft.com/zh-cn/cpp/cpp/inheritance-cpp?view=msvc-170",
        referenceTitle: "Inheritance in C++"
      },
      {
        title: "Function and class templates",
        description: "Write reusable code that works with more than one type.",
        content: ["A template describes a family of functions or classes parameterized by types or values. The compiler generates a concrete version when the program uses the template with particular arguments.", "Templates enable generic code while preserving compile-time type checking. Keep template definitions available where they are instantiated, commonly in a header file."],
        code: "template <typename T>\nT larger(T left, T right) {\n    return left < right ? right : left;\n}\n\nint bestScore = larger(8, 10);",
        practice: "Write a template function that returns the smaller of two values of the same type.",
        reference: "https://learn.microsoft.com/zh-cn/cpp/cpp/templates-cpp?view=msvc-170",
        referenceTitle: "Templates in C++"
      },
      {
        title: "Standard containers with std::vector",
        description: "Use a resizable sequence instead of managing a dynamic array yourself.",
        content: ["std::vector stores elements contiguously and grows as values are added. It is a good default for an ordered collection when you need fast access by index.", "The vector's size is the number of stored elements; its capacity describes allocated storage. Use push_back to append an item, and avoid using an index outside the current size."],
        code: "#include <iostream>\n#include <vector>\n\nstd::vector<int> scores{8, 10};\nscores.push_back(9);\nfor (int score : scores) {\n    std::cout << score << '\\n';\n}",
        practice: "Create a vector of study times and calculate their total with a loop.",
        reference: "https://learn.microsoft.com/zh-cn/cpp/standard-library/vector-class?view=msvc-170",
        referenceTitle: "The std::vector container"
      },
      {
        title: "Iterators and algorithms",
        description: "Use standard algorithms to search and transform container contents.",
        content: ["Iterators provide a common way to refer to positions in containers. Standard algorithms use iterator ranges, usually from begin() up to but not including end().", "Algorithms such as sort and find express common operations directly. Prefer them when they make the intent clearer than a hand-written loop."],
        code: "#include <algorithm>\n#include <vector>\n\nstd::vector<int> scores{8, 10, 9};\nstd::sort(scores.begin(), scores.end());\nauto best = std::max_element(scores.begin(), scores.end());",
        practice: "Sort a vector of names alphabetically, then use an algorithm to find one name.",
        reference: "https://learn.microsoft.com/zh-cn/cpp/standard-library/algorithms?view=msvc-170",
        referenceTitle: "Standard library algorithms"
      },
      {
        title: "Exceptions and error handling",
        description: "Report exceptional failures and catch them where recovery is possible.",
        content: ["An exception signals that an operation could not complete normally. Throw an exception when a function cannot satisfy its contract, and catch it at a layer that can provide a useful response or recover.", "Avoid catching every exception and silently continuing. Descriptive error messages and narrow catch blocks make failures easier to diagnose."],
        code: "#include <stdexcept>\n\ndouble divide(double numerator, double denominator) {\n    if (denominator == 0.0) {\n        throw std::invalid_argument(\"denominator must not be zero\");\n    }\n    return numerator / denominator;\n}",
        practice: "Call divide with valid inputs, then decide where your program should catch an invalid_argument.",
        reference: "https://learn.microsoft.com/zh-cn/cpp/cpp/exceptions-cpp?view=msvc-170",
        referenceTitle: "C++ exceptions"
      },
      {
        title: "Smart pointers and ownership",
        description: "Express dynamic ownership with standard smart pointers instead of manual delete.",
        content: ["Prefer automatic storage and standard containers for most values. When an object needs a dynamic lifetime, a smart pointer can represent who owns it and release it automatically.", "std::unique_ptr represents one owner and cannot be copied; it can be moved to transfer ownership. Use shared ownership only when multiple parts of a program genuinely need to keep an object alive."],
        code: "#include <iostream>\n#include <memory>\n\nauto score = std::make_unique<int>(42);\nstd::cout << *score << '\\n';",
        practice: "Explain what happens to the owned integer when score leaves scope.",
        reference: "https://learn.microsoft.com/zh-cn/cpp/cpp/smart-pointers-modern-cpp?view=msvc-170",
        referenceTitle: "Modern C++ smart pointers"
      },
      {
        title: "Build a small calculator project",
        description: "Organize a simple application into files, functions, and a testable build.",
        content: ["As a program grows, separate declarations from definitions: put a class or function interface in a header and its implementation in a source file. Include the header wherever its declarations are needed.", "A small calculator is a useful exercise in input, functions, classes, and error handling. Build after each change, check compiler diagnostics, and use the debugger when the result differs from what you expected."],
        code: "#include <iostream>\n\nclass Calculator {\npublic:\n    double add(double left, double right) const {\n        return left + right;\n    }\n};\n\nint main() {\n    Calculator calculator;\n    std::cout << calculator.add(12, 5) << '\\n';\n}",
        practice: "Split Calculator into a header and source file, add subtraction, and write a console menu to choose an operation.",
        reference: "https://learn.microsoft.com/zh-cn/cpp/get-started/tutorial-console-cpp?view=msvc-170",
        referenceTitle: "Build a C++ console calculator"
      }
    ]
  },
  c: {
    name: "C", badge: "C", className: "c-icon", level: "Beginner", duration: "18 lessons",
    description: "Follow Microsoft's C documentation from compiling a first program through the language fundamentals, runtime library, and a small project.",
    lessons: [
      {
        title: "Get started with C",
        description: "Set up Microsoft's C toolchain and understand the course's compiler workflow.",
        content: ["Microsoft's C documentation covers the language and the C runtime library. On Windows, Visual Studio's Desktop development with C++ workload installs MSVC, which can compile C as well as C++.", "The command-line examples use a Developer Command Prompt because it configures the compiler's paths. Recent MSVC versions support C11 and C17 modes."],
        code: "cl",
        practice: "Open a Developer Command Prompt and run cl to confirm that the compiler is available.",
        reference: "https://learn.microsoft.com/en-us/cpp/c-language/?view=msvc-170",
        referenceTitle: "C docs: get started, tutorials, reference"
      },
      {
        title: "Compile a C program",
        description: "Build and run a .c source file with the MSVC command-line compiler.",
        content: ["Save C source code in a file with the .c extension, then compile it from a Developer Command Prompt. The compiler reports errors in the terminal and creates an executable when the build succeeds.", "The /std:c17 option selects C17 mode and /W4 enables a useful set of compiler warnings. Read warnings as feedback about possible mistakes, even when a build completes."],
        code: "cl /std:c17 /W4 hello.c\nhello.exe",
        practice: "Save a short program as hello.c, compile it with these options, and run the resulting executable.",
        reference: "https://learn.microsoft.com/en-us/cpp/build/walkthrough-compile-a-c-program-on-the-command-line?view=msvc-170",
        referenceTitle: "Compile a C program on the command line"
      },
      {
        title: "Understand program structure",
        description: "Recognize headers, the main function, statements, and a program's return value.",
        content: ["A C source file can include declarations from headers and define functions that the program uses. Execution of a console program begins in main.", "The standard I/O header declares puts. Returning zero from main conventionally reports successful completion to the environment."],
        code: "#include <stdio.h>\n\nint main(void) {\n    puts(\"Hello, C!\");\n    return 0;\n}",
        practice: "Change the message, rebuild the file, and explain what main returns when the program finishes.",
        reference: "https://learn.microsoft.com/en-us/cpp/c-language/program-structure?view=msvc-170",
        referenceTitle: "Program structure"
      },
      {
        title: "Names, constants, and basic types",
        description: "Choose C types for numbers and characters, and give values clear names.",
        content: ["A declaration gives an identifier a type, which determines the values it can represent and the operations available for it. C includes integer, floating-point, and character types.", "Use const for an object that should not be modified through that name. Choose a type based on the range and meaning of the data rather than assuming every number is an int."],
        code: "int completed_lessons = 3;\ndouble study_minutes = 24.5;\nchar initial = 'A';\nconst int weekly_goal = 5;",
        practice: "Choose types for a whole-number score, a fractional duration, and a single-letter grade.",
        reference: "https://learn.microsoft.com/en-us/cpp/c-language/elements-of-c?view=msvc-170",
        referenceTitle: "Elements of C"
      },
      {
        title: "Declarations and initialization",
        description: "Declare variables before use and give them a known starting value.",
        content: ["A declaration introduces a variable, function, or type to the compiler. Initializing a variable when it is declared makes its starting value explicit.", "An uninitialized local variable does not automatically contain a useful value. Assign it before reading it, and keep each declaration's type and purpose easy to see."],
        code: "int main(void) {\n    int score = 0;\n    int attempts = 3;\n    score = score + 10;\n    return 0;\n}",
        practice: "Declare and initialize variables for a learner's score and number of remaining attempts.",
        reference: "https://learn.microsoft.com/en-us/cpp/c-language/declarations-and-types?view=msvc-170",
        referenceTitle: "Declarations and types"
      },
      {
        title: "Expressions and assignments",
        description: "Combine values with arithmetic, comparison, and logical operators.",
        content: ["An expression computes a value, and an assignment stores a value in an object. Arithmetic operators perform calculations; comparison and logical operators produce conditions used by control flow.", "Integer division drops the fractional part. Convert a value to a floating-point type before division when a fractional answer is needed."],
        code: "int total = 29;\nint group_size = 4;\nint full_groups = total / group_size;\nint left_over = total % group_size;\nint passed = full_groups >= 7;",
        practice: "Calculate full groups and leftovers for 31 items divided into groups of 6.",
        reference: "https://learn.microsoft.com/en-us/cpp/c-language/expressions-and-assignments?view=msvc-170",
        referenceTitle: "Expressions and assignments"
      },
      {
        title: "Choose with if and switch",
        description: "Select which statements run based on a value or condition.",
        content: ["An if statement runs a block when its condition is nonzero and can choose an alternative with else. Use braces to show the full block controlled by each condition.", "A switch statement selects a case based on an integer expression. Add break when each case should finish independently, and include a default case when unexpected values need handling."],
        code: "#include <stdio.h>\n\nint main(void) {\n    int score = 72;\n    if (score >= 60) {\n        puts(\"Passed\");\n    } else {\n        puts(\"Keep practicing\");\n    }\n    return 0;\n}",
        practice: "Use a switch statement to print a different message for menu choices 1, 2, and other values.",
        reference: "https://learn.microsoft.com/en-us/cpp/c-language/statements-c?view=msvc-170",
        referenceTitle: "Statements in C"
      },
      {
        title: "Repeat work with loops",
        description: "Use for, while, and do-while loops to repeat statements.",
        content: ["A for loop keeps initialization, continuation condition, and update together, making it useful for counting. A while loop checks its condition before each iteration; do-while checks after the body.", "Make sure the loop's state changes so the condition eventually becomes false. A loop that never reaches its stopping condition will keep running."],
        code: "#include <stdio.h>\n\nint main(void) {\n    for (int i = 0; i < 3; ++i) {\n        printf(\"Attempt %d\\n\", i + 1);\n    }\n    return 0;\n}",
        practice: "Use a loop to add the integers from 1 through 10 and print the total.",
        reference: "https://learn.microsoft.com/en-us/cpp/c-language/statements-c?view=msvc-170",
        referenceTitle: "C loop statements"
      },
      {
        title: "Write and call functions",
        description: "Give a reusable task a name, parameters, and a return type.",
        content: ["A function definition specifies the work a function performs. Its declaration, often placed before the definition or in a header, lets other code call it with the correct parameter and return types.", "C passes arguments by value. To let a function update a caller's object, pass its address and use a pointer parameter."],
        code: "int add(int left, int right);\n\nint add(int left, int right) {\n    return left + right;\n}\n\nint main(void) {\n    int total = add(4, 7);\n    return total == 11 ? 0 : 1;\n}",
        practice: "Write a function that converts minutes to seconds and returns the result.",
        reference: "https://learn.microsoft.com/en-us/cpp/c-language/functions-c?view=msvc-170",
        referenceTitle: "Functions in C"
      },
      {
        title: "Store values in arrays",
        description: "Keep a fixed number of same-typed values in one indexed sequence.",
        content: ["An array stores elements of one type next to each other. Its first element has index zero, and valid indexes end at one less than the array's length.", "C does not automatically check that an array index is in range. Track the number of elements and ensure every access stays within the array."],
        code: "#include <stddef.h>\n\nint scores[] = {8, 10, 9};\nsize_t count = sizeof scores / sizeof scores[0];\nint first_score = scores[0];",
        practice: "Loop through all the scores and calculate their sum without accessing an index past the end.",
        reference: "https://learn.microsoft.com/en-us/cpp/c-language/declarations-and-types?view=msvc-170",
        referenceTitle: "Array declarations and types"
      },
      {
        title: "Work with C strings",
        description: "Represent text as character arrays ending with a null character.",
        content: ["C does not have a built-in string type. A string is usually stored in a char array and ends with the null character '\\0', which marks where the text stops.", "Leave room for the terminator when allocating space for text. Functions such as strlen from string.h can inspect a valid null-terminated string, but they do not check whether a destination buffer is large enough."],
        code: "#include <string.h>\n\nint main(void) {\n    char greeting[] = \"Hello\";\n    size_t length = strlen(greeting);\n    return length == 5 ? 0 : 1;\n}",
        practice: "Create a character array containing your name and find its length with strlen.",
        reference: "https://learn.microsoft.com/en-us/cpp/c-language/elements-of-c?view=msvc-170",
        referenceTitle: "C string literals"
      },
      {
        title: "Understand pointers",
        description: "Use addresses to refer to objects and share them with functions.",
        content: ["A pointer stores the address of an object. The address-of operator (&) obtains an object's address, and the indirection operator (*) accesses the pointed-to object.", "A pointer can be null or become invalid if its object no longer exists. Check nullable pointers before dereferencing, and never return the address of a local variable."],
        code: "#include <stddef.h>\n\nint main(void) {\n    int score = 8;\n    int *score_pointer = &score;\n    *score_pointer = 10;\n    int *optional_score = NULL;\n    return score == 10 && optional_score == NULL ? 0 : 1;\n}",
        practice: "Write a function that accepts an int pointer and updates the pointed-to value only when the pointer is not null.",
        reference: "https://learn.microsoft.com/en-us/cpp/c-language/declarations-and-types?view=msvc-170",
        referenceTitle: "Pointer declarations"
      },
      {
        title: "Group related data with structures",
        description: "Define a struct to keep fields describing one value together.",
        content: ["A structure declaration defines a type with named fields, which can have different types. A struct variable contains all of its members, and the dot operator accesses a member.", "Use a structure when several values represent one concept and are commonly passed or updated together."],
        code: "struct Point {\n    double x;\n    double y;\n};\n\nstruct Point origin = {0.0, 0.0};",
        practice: "Define a Student structure with a name and a score, then initialize one student.",
        reference: "https://learn.microsoft.com/en-us/cpp/c-language/structure-declarations?view=msvc-170",
        referenceTitle: "Structure declarations"
      },
      {
        title: "Allocate and release memory",
        description: "Request dynamic storage with malloc and release it with free.",
        content: ["Use dynamic allocation when a program needs storage whose size or lifetime is determined while it runs. malloc returns a pointer to the requested storage or NULL if the allocation fails.", "Check the returned pointer before using it, calculate sizes carefully, and release each successful allocation with free when it is no longer needed. Prefer automatic storage for simple values."],
        code: "#include <stdlib.h>\n\nint main(void) {\n    size_t count = 3;\n    int *scores = malloc(count * sizeof *scores);\n    if (scores == NULL) {\n        return 1;\n    }\n    scores[0] = 8;\n    free(scores);\n    return 0;\n}",
        practice: "Add two more scores and ensure every successful allocation is freed on all exit paths.",
        reference: "https://learn.microsoft.com/en-us/cpp/c-runtime-library/reference/malloc?view=msvc-170",
        referenceTitle: "malloc"
      },
      {
        title: "Read and write files",
        description: "Use C runtime file functions and check each operation's result.",
        content: ["The C runtime provides FILE streams for working with files. fopen opens a stream and returns NULL when it cannot; fgets reads text into a bounded buffer.", "Close a stream opened successfully with fclose, including on error paths. Check the return values of file operations so missing files and failed reads are not mistaken for valid data."],
        code: "#include <stdio.h>\n\nint main(void) {\n    FILE *file = fopen(\"notes.txt\", \"r\");\n    if (file != NULL) {\n        char line[128];\n        if (fgets(line, sizeof line, file) != NULL) {\n            puts(line);\n        }\n        fclose(file);\n    }\n    return 0;\n}",
        practice: "Change the example to write one line to a file and check whether opening it for writing succeeded.",
        reference: "https://learn.microsoft.com/en-us/cpp/c-runtime-library/crt-library-features?view=msvc-170",
        referenceTitle: "C runtime library features"
      },
      {
        title: "Use headers and the preprocessor",
        description: "Share declarations between source files with headers and include guards.",
        content: ["The preprocessor handles directives such as #include before the compiler processes the C code. Include standard headers for library declarations and your own headers for declarations shared by source files.", "An include guard prevents a header from being processed more than once in a translation unit. Keep function declarations in headers and place their definitions in a source file."],
        code: "#ifndef STUDY_UTILS_H\n#define STUDY_UTILS_H\n\nint add(int left, int right);\n\n#endif",
        practice: "Create a header for a function, include it from a .c file, and compile both source files together.",
        reference: "https://learn.microsoft.com/en-us/cpp/preprocessor/c-cpp-preprocessor-reference?view=msvc-170",
        referenceTitle: "C/C++ preprocessor reference"
      },
      {
        title: "Validate input and handle errors",
        description: "Check library results and respond clearly when input is invalid.",
        content: ["Input functions can fail or receive data that does not match the program's expectations. Check a function's return value before using an output variable.", "Keep failure handling close to the operation that can fail, and provide a clear message or safe recovery path instead of continuing with an invalid value."],
        code: "#include <stdio.h>\n\nint main(void) {\n    int score;\n    if (scanf(\"%d\", &score) != 1) {\n        fputs(\"Enter a whole number.\\n\", stderr);\n        return 1;\n    }\n    return 0;\n}",
        practice: "Test the input code with both a number and non-numeric text, then describe its behavior.",
        reference: "https://learn.microsoft.com/en-us/cpp/c-language/c-language-reference?view=msvc-170",
        referenceTitle: "C language reference"
      },
      {
        title: "Build a small C project",
        description: "Combine functions, input, and build steps in a compact command-line program.",
        content: ["A small calculator brings together C functions, conditions, and standard I/O. Put a function declaration in a header when multiple source files use it, and compile all required .c files in the same command.", "Build incrementally and respond to compiler warnings before adding more features. Use input checks to keep unexpected values from producing misleading results."],
        code: "#include <stdio.h>\n\nint add(int left, int right) {\n    return left + right;\n}\n\nint main(void) {\n    printf(\"%d\\n\", add(12, 5));\n    return 0;\n}",
        practice: "Add subtraction and multiplication, split the calculator into a header and source files, and compile the complete project.",
        reference: "https://learn.microsoft.com/en-us/cpp/build/walkthrough-compile-a-c-program-on-the-command-line?view=msvc-170",
        referenceTitle: "Build and compile a C program"
      }
    ]
  },
  rust: {
    name: "Rust", badge: "Rs", className: "rust-icon", level: "Intermediate", duration: "22 lessons",
    description: "Follow the official Rust Book from Cargo and core language concepts through ownership, generic code, testing, and concurrency.",
    lessons: [
      {
        title: "Install Rust and Cargo",
        description: "Set up the Rust toolchain and check that its compiler and package manager are available.",
        content: ["Rust's recommended toolchain installer, rustup, installs rustc and Cargo and can keep them updated. Cargo is Rust's build tool and package manager; it creates projects, builds code, runs tests, and manages dependencies.", "The Rust documentation includes the stable book, standard library API reference, Cargo guide, and compiler reference. This course follows the official book's progression and uses stable Rust."],
        code: "rustc --version\ncargo --version",
        practice: "Install Rust with rustup, then run both version commands in a terminal.",
        reference: "https://doc.rust-lang.org/book/ch01-01-installation.html",
        referenceTitle: "Install Rust"
      },
      {
        title: "Create and run a Cargo project",
        description: "Use Cargo to create, build, and run a small Rust application.",
        content: ["A Cargo package keeps source code and project metadata together. The generated Cargo.toml file records package information, while src/main.rs contains the default program entry point.", "cargo run builds the package if needed and then executes it. Cargo also provides commands for checking code, running tests, and producing an optimized release build."],
        code: "cargo new study-notes\ncd study-notes\ncargo run",
        practice: "Create a project with Cargo, change its greeting in src/main.rs, and run it again.",
        reference: "https://doc.rust-lang.org/book/ch01-02-hello-world.html",
        referenceTitle: "Hello, Cargo!"
      },
      {
        title: "Variables and mutability",
        description: "Use immutable bindings by default and opt in to changes with mut.",
        content: ["A let binding is immutable by default, which makes it easier to reason about how a value changes through a program. Add mut when a binding needs to be updated.", "Shadowing uses let to create a new binding with the same name. It can transform a value or its type while keeping the name meaningful for the next step."],
        code: "fn main() {\n    let learner = \"Ada\";\n    let mut lessons_done = 0;\n    lessons_done += 1;\n    println!(\"{learner} completed {lessons_done} lesson\");\n}",
        practice: "Track a mutable score, update it twice, and print the final value.",
        reference: "https://doc.rust-lang.org/book/ch03-01-variables-and-mutability.html",
        referenceTitle: "Variables and mutability"
      },
      {
        title: "Data types and inference",
        description: "Use scalar and compound types, with annotations where they clarify intent.",
        content: ["Rust is statically typed, so each value has a type known at compile time. The compiler often infers the type from how a value is initialized and used; type annotations make a choice explicit when needed.", "Scalar types include integers, floating-point numbers, booleans, and characters. Tuples group values of different types, while arrays hold a fixed number of values of one type."],
        code: "fn main() {\n    let score: i32 = 12;\n    let ratio: f64 = 0.75;\n    let ready: bool = true;\n    let initial: char = 'R';\n    let point: (i32, i32) = (3, 5);\n    println!(\"{score} {ratio} {ready} {initial} {:?}\", point);\n}",
        practice: "Create a tuple containing a course name and the number of lessons, then access each field.",
        reference: "https://doc.rust-lang.org/book/ch03-02-data-types.html",
        referenceTitle: "Data types"
      },
      {
        title: "Functions and expressions",
        description: "Declare function inputs and outputs, and return values with expressions.",
        content: ["A function signature names each parameter and its type, and uses an arrow to declare a return type. Rust uses snake_case for function and variable names by convention.", "The final expression in a function body is returned when it has no semicolon. A semicolon turns an expression into a statement, so adding one can change whether a value is returned."],
        code: "fn add(left: i32, right: i32) -> i32 {\n    left + right\n}\n\nfn main() {\n    let total = add(4, 7);\n    println!(\"{total}\");\n}",
        practice: "Write a function that converts minutes to seconds and returns the result.",
        reference: "https://doc.rust-lang.org/book/ch03-03-how-functions-work.html",
        referenceTitle: "How functions work"
      },
      {
        title: "Control flow",
        description: "Choose branches with if and repeat work with loops.",
        content: ["An if expression chooses a branch based on a bool condition. Because if is an expression, each branch can produce a value when the branches have compatible types.", "Rust provides loop, while, and for loops. A for loop over a range or collection is a clear way to repeat work a known number of times or visit each item."],
        code: "fn main() {\n    for number in 1..=3 {\n        if number % 2 == 0 {\n            println!(\"{number} is even\");\n        } else {\n            println!(\"{number} is odd\");\n        }\n    }\n}",
        practice: "Use a for loop to print the numbers from 1 through 5 and label each as odd or even.",
        reference: "https://doc.rust-lang.org/book/ch03-05-control-flow.html",
        referenceTitle: "Control flow"
      },
      {
        title: "Ownership and moves",
        description: "Understand how ownership governs when values are valid and dropped.",
        content: ["Each value has one owner. When the owner goes out of scope, Rust drops the value; this ownership rule lets Rust manage memory without a garbage collector.", "Some values, including String, move when assigned or passed to a function. After a move the old binding can no longer be used, which prevents accidental use after the value has been transferred."],
        code: "let first = String::from(\"Rust\");\nlet second = first;\nprintln!(\"{second}\");",
        practice: "Try printing first after the move. Read the compiler error, then change the code to borrow or clone the value intentionally.",
        reference: "https://doc.rust-lang.org/book/ch04-01-what-is-ownership.html",
        referenceTitle: "What is ownership?"
      },
      {
        title: "References and borrowing",
        description: "Let functions use a value without taking ownership of it.",
        content: ["A reference lets code access a value owned elsewhere. Passing a reference is called borrowing, so a function can read a String without consuming it.", "Rust enforces borrowing rules at compile time: code may have multiple immutable references or one mutable reference to a value at a time, and references must not outlive the data they point to."],
        code: "fn word_count(text: &str) -> usize {\n    text.split_whitespace().count()\n}\n\nfn main() {\n    let title = String::from(\"Learn Rust safely\");\n    println!(\"{} words\", word_count(&title));\n}",
        practice: "Write a function that accepts a mutable reference to a number and increases it by one.",
        reference: "https://doc.rust-lang.org/book/ch04-02-references-and-borrowing.html",
        referenceTitle: "References and borrowing"
      },
      {
        title: "Slices and string data",
        description: "Borrow part of a sequence without copying the underlying data.",
        content: ["A slice is a reference to a contiguous part of a collection. String slices use the str type, and a string literal is itself a string slice with static lifetime.", "Rust strings are UTF-8. Byte indexes must land on character boundaries, so use methods such as chars or the standard library's string operations when working with text from varied sources."],
        code: "fn main() {\n    let sentence = String::from(\"learn Rust\");\n    let first_word = &sentence[..5];\n    println!(\"{first_word}\");\n}",
        practice: "Write a function that returns the first word of a string as a slice.",
        reference: "https://doc.rust-lang.org/book/ch04-03-slices.html",
        referenceTitle: "Slices"
      },
      {
        title: "Define structs",
        description: "Model related values with a named type and readable fields.",
        content: ["A struct groups related fields into one custom type. Create an instance by naming its fields, then access or update fields using dot notation when the instance is mutable.", "Tuple structs provide named types with positional fields, and unit-like structs have no fields. Deriving traits such as Debug enables useful compiler-generated behavior for a type."],
        code: "#[derive(Debug)]\nstruct Lesson {\n    title: String,\n    complete: bool,\n}\n\nfn main() {\n    let lesson = Lesson {\n        title: String::from(\"Ownership\"),\n        complete: false,\n    };\n    println!(\"{lesson:?}\");\n}",
        practice: "Define a StudySession struct with a topic and a duration, then create and print an instance.",
        reference: "https://doc.rust-lang.org/book/ch05-01-defining-structs.html",
        referenceTitle: "Defining and instantiating structs"
      },
      {
        title: "Enums and pattern matching",
        description: "Represent a value with distinct alternatives and handle each case.",
        content: ["An enum defines a type that can be one of several variants. Variants can also hold data, which makes enums useful for representing states with different associated values.", "match checks each possible pattern and must handle every case. The compiler helps ensure that a new enum variant is not accidentally left out of the logic."],
        code: "enum Progress {\n    NotStarted,\n    InProgress(u8),\n    Complete,\n}\n\nfn main() {\n    let status = Progress::InProgress(3);\n    match status {\n        Progress::NotStarted => println!(\"Begin the lesson\"),\n        Progress::InProgress(step) => println!(\"Step {step}\"),\n        Progress::Complete => println!(\"Finished\"),\n    }\n}",
        practice: "Add a Paused variant and update the match so every state is handled.",
        reference: "https://doc.rust-lang.org/book/ch06-01-defining-an-enum.html",
        referenceTitle: "Defining an enum"
      },
      {
        title: "Collections: vectors, strings, and maps",
        description: "Choose standard collections for growable sequences, text, and key-value data.",
        content: ["A Vec<T> stores a growable sequence of values of one type. A String owns UTF-8 text, while a HashMap<K, V> associates keys with values.", "Collection methods often return references or Option values because an item might not exist. Handle these results instead of assuming every lookup succeeds."],
        code: "use std::collections::HashMap;\n\nfn main() {\n    let mut scores = vec![8, 10, 9];\n    scores.push(11);\n    let mut visits = HashMap::new();\n    visits.insert(String::from(\"Rust\"), 1);\n}",
        practice: "Store several lesson scores in a vector and use a HashMap to count visits to each topic.",
        reference: "https://doc.rust-lang.org/book/ch08-00-common-collections.html",
        referenceTitle: "Common collections"
      },
      {
        title: "Modules, crates, and packages",
        description: "Organize a Cargo project into reusable modules with explicit visibility.",
        content: ["A package is built and managed by Cargo; it contains one or more crates. A crate is a compilation unit, and modules organize items within a crate and control which names are visible.", "Use mod to declare a module and pub to expose items to other modules. As a project grows, move related code into files under src and keep each module focused."],
        code: "mod lessons {\n    pub fn start() {\n        println!(\"Start learning\");\n    }\n}\n\nfn main() {\n    lessons::start();\n}",
        practice: "Move the lessons module into src/lessons.rs and call its public function from main.rs.",
        reference: "https://doc.rust-lang.org/book/ch07-02-defining-modules-to-control-scope-and-privacy.html",
        referenceTitle: "Defining modules to control scope"
      },
      {
        title: "Handle errors with Result and Option",
        description: "Represent expected failure explicitly and propagate it safely.",
        content: ["Result<T, E> represents an operation that can succeed with T or fail with E. Option<T> represents a value that may be present or absent.", "Use match or if let to handle a result directly. The ? operator can return an error from the current function when its return type supports that error, keeping successful paths readable."],
        code: "fn parse_score(text: &str) -> Result<u8, std::num::ParseIntError> {\n    let score = text.parse::<u8>()?;\n    Ok(score)\n}",
        practice: "Call parse_score with both valid and invalid text, then handle the Result without ignoring the error.",
        reference: "https://doc.rust-lang.org/book/ch09-02-recoverable-errors-with-result.html",
        referenceTitle: "Recoverable errors with Result"
      },
      {
        title: "Write generic code",
        description: "Parameterize functions and types so they can work with many concrete types.",
        content: ["Generics let one function or type work with multiple concrete types while preserving static type checking. Rust compiles generic code efficiently for the types that use it.", "A trait bound states what behavior a generic type must support. Bounds make requirements explicit and help the compiler verify that each operation is valid."],
        code: "fn larger<T: PartialOrd>(left: T, right: T) -> T {\n    if left < right { right } else { left }\n}\n\nfn main() {\n    let best_score = larger(8, 10);\n    println!(\"{best_score}\");\n}",
        practice: "Write a generic function that returns the smaller of two values that implement PartialOrd.",
        reference: "https://doc.rust-lang.org/book/ch10-01-syntax.html",
        referenceTitle: "Generic data types"
      },
      {
        title: "Define and use traits",
        description: "Describe shared behavior and implement it for your own types.",
        content: ["A trait defines a set of methods that a type can implement. A trait implementation provides the behavior for a specific type, and generic functions can require that behavior through trait bounds.", "Traits support reusable abstractions without forcing unrelated types into the same inheritance hierarchy. The standard library also defines traits for formatting, comparison, and conversion."],
        code: "trait Summary {\n    fn summarize(&self) -> String;\n}\n\nstruct Post {\n    title: String,\n}\n\nimpl Summary for Post {\n    fn summarize(&self) -> String {\n        format!(\"Post: {}\", self.title)\n    }\n}",
        practice: "Implement Summary for a Book type and return a short string containing its title.",
        reference: "https://doc.rust-lang.org/book/ch10-02-traits.html",
        referenceTitle: "Traits"
      },
      {
        title: "Lifetimes and valid references",
        description: "Read lifetime annotations as relationships that keep references valid.",
        content: ["Every reference has a lifetime: the scope for which it is valid. Rust infers most lifetimes, but function signatures sometimes need annotations to describe how input references relate to an output reference.", "A lifetime annotation does not make a reference live longer. It communicates a relationship so the compiler can reject calls that might return a dangling reference."],
        code: "fn longer<'a>(left: &'a str, right: &'a str) -> &'a str {\n    if left.len() > right.len() { left } else { right }\n}\n\nfn main() {\n    let result = longer(\"rust\", \"language\");\n    println!(\"{result}\");\n}",
        practice: "Use longer with two string slices, then explore why the returned reference cannot outlive either input.",
        reference: "https://doc.rust-lang.org/book/ch10-03-lifetime-syntax.html",
        referenceTitle: "Validating references with lifetimes"
      },
      {
        title: "Closures and iterators",
        description: "Express inline behavior and transform sequences with iterator adapters.",
        content: ["A closure is an anonymous function that can capture values from its surrounding scope. Iterator adapters such as map and filter build a sequence of operations without requiring manual indexing.", "Iterator adapters are lazy: they do no work until a consuming method such as collect, sum, or for_each requests values. This lets programs chain transformations clearly."],
        code: "fn main() {\n    let scores = vec![8, 10, 9];\n    let doubled: Vec<i32> = scores\n        .iter()\n        .map(|score| *score * 2)\n        .collect();\n    println!(\"{doubled:?}\");\n}",
        practice: "Use filter and map to create a vector containing the squares of only the even numbers.",
        reference: "https://doc.rust-lang.org/book/ch13-00-functional-features.html",
        referenceTitle: "Functional language features"
      },
      {
        title: "Test Rust code",
        description: "Write focused unit tests and run them with Cargo.",
        content: ["Rust's test framework is built into the language and Cargo workflow. Mark a test function with #[test] and use assertions to check expected behavior.", "Run tests with cargo test. Unit tests can live beside the code they exercise in a #[cfg(test)] module, while integration tests go in the tests directory."],
        code: "fn add(left: i32, right: i32) -> i32 {\n    left + right\n}\n\n#[cfg(test)]\nmod tests {\n    use super::*;\n\n    #[test]\n    fn adds_two_numbers() {\n        assert_eq!(add(2, 3), 5);\n    }\n}",
        practice: "Add a test for a negative input and run the test suite with cargo test.",
        reference: "https://doc.rust-lang.org/book/ch11-01-writing-tests.html",
        referenceTitle: "Writing automated tests"
      },
      {
        title: "Smart pointers and Box",
        description: "Use Box and other smart pointers when values need owned indirection.",
        content: ["A Box<T> owns a value stored on the heap and provides indirection while keeping ownership rules intact. It is useful for recursive types or when a value's size is not known at compile time.", "Use ordinary values and references by default. Other smart pointers, such as Rc and Arc, support shared ownership when a design genuinely requires multiple owners."],
        code: "enum List {\n    Cons(i32, Box<List>),\n    Nil,\n}\n\nfn main() {\n    let values = List::Cons(1, Box::new(List::Cons(2, Box::new(List::Nil))));\n    println!(\"Created a recursive list\");\n}",
        practice: "Add a function that counts the number of values in the recursive List.",
        reference: "https://doc.rust-lang.org/book/ch15-01-box.html",
        referenceTitle: "Using Box<T> to point to data on the heap"
      },
      {
        title: "Run work on threads",
        description: "Spawn a thread and join it to coordinate concurrent work.",
        content: ["The standard library provides threads for running independent tasks concurrently. A spawned thread can outlive the scope that created it, so join its handle when the main thread needs its result or must ensure it has finished.", "Ownership and the Send trait help prevent data races when values move between threads. Concurrency still requires careful design around shared state and ordering."],
        code: "use std::thread;\n\nfn main() {\n    let handle = thread::spawn(|| 2 + 3);\n    let result = handle.join().expect(\"worker thread panicked\");\n    println!(\"{result}\");\n}",
        practice: "Change the spawned closure to calculate a value, then join the thread and print the result.",
        reference: "https://doc.rust-lang.org/book/ch16-01-threads.html",
        referenceTitle: "Using threads to run code simultaneously"
      },
      {
        title: "Build a small Rust project",
        description: "Bring types, collections, ownership, and testing together in a command-line app.",
        content: ["A small study tracker can store lessons in a vector, model each lesson with a struct, and use methods to update completion. Keep input parsing and state changes in separate functions so each part can be tested.", "Use Cargo to run the app and its tests. As it grows, divide code into modules, handle invalid input with Result, and let ownership make the lifetime of each value clear."],
        code: "#[derive(Debug)]\nstruct Task {\n    name: String,\n    complete: bool,\n}\n\nfn main() {\n    let mut tasks = vec![Task {\n        name: String::from(\"Read the Rust Book\"),\n        complete: false,\n    }];\n    tasks[0].complete = true;\n    for task in &tasks {\n        println!(\"{}: {}\", task.name, task.complete);\n    }\n}",
        practice: "Extend the tracker to add tasks, mark one complete, reject an unknown task, and test the core operations.",
        reference: "https://doc.rust-lang.org/book/ch02-00-guessing-game-tutorial.html",
        referenceTitle: "Programming a guessing game"
      }
    ]
  },

};

const pythonChinese = {
  description: "从交互式解释器开始，逐步学习 Python 核心概念、数据结构、文件、类和软件包。",
  lessons: [
    {
      title: "解释器与第一条命令",
      description: "在 Python 交互式环境中运行代码，再把指令保存到脚本中。",
      content: ["Python 交互式环境就像一次对话：在 >>> 提示符后输入表达式，解释器会立即计算结果。你可以用它快速尝试想法或检查运算行为。", "如果想保存程序，可以把语句写入 .py 文件，再用 Python 运行。交互式环境和脚本都可以运行相同的表达式。"],
      practice: "在提示符中计算 3 小时有多少分钟，然后在脚本中保存一条 print 语句。"
    },
    {
      title: "数字与计算",
      description: "认识整数、浮点数以及 Python 的算术运算符。",
      content: ["整数表示完整的数，浮点数表示带小数的数。算术运算遵循常见的优先级规则：乘法先于加法，括号可以明确运算顺序。", "除了普通除法，// 可以得到整除结果，% 可以得到余数，** 可以计算乘方。"],
      practice: "使用 // 和 %，计算 29 可以分成多少组 4，以及还剩多少。"
    },
    {
      title: "文本与字符串",
      description: "创建和组合文本，并把数值格式化为易读的消息。",
      content: ["文本以字符串形式保存。Python 支持单引号和双引号；如果一种引号能让字符串内容更清晰，就可以在字符串中使用另一种引号。反斜杠可以表示换行等特殊字符。", "格式化字符串（f-string）可以把表达式放在花括号中，适合在消息里插入会变化的值。"],
      practice: "创建一个表示城市的变量，并打印包含城市名称和字符数量的句子。"
    },
    {
      title: "列表与序列",
      description: "按顺序保存多个值，并通过索引或切片选取元素。",
      content: ["列表会按顺序保存元素，并且可以增长或修改。索引从 0 开始，因此 items[-1] 表示最后一个元素。像 items[1:3] 这样的切片可以选取一段元素，同时保留原列表。", "列表是可变对象；append 等方法会直接向现有列表添加元素。如果需要独立的列表，请先复制。"],
      practice: "创建一个包含三种喜欢食物的列表，打印第二种食物，再添加另一种食物。"
    },
    {
      title: "名称、值与第一个程序",
      description: "为值取一个有意义的名称，并组合语句写成清晰的脚本。",
      content: ["赋值会让名称指向一个值，并不会声明固定类型。一个名称现在可以指向整数，以后也可以指向其他值；不过保持名称用途一致，会让程序更容易理解。", "Python 使用缩进表示语句之间的归属关系。请保持缩进一致，并尽量使用能说明值含义的名称。"],
      practice: "编写一个包含两个命名值的小脚本，并打印一句同时使用这两个值的话。"
    },
    {
      title: "使用 if 和 match 做判断",
      description: "根据条件或匹配的值来决定运行哪些语句。",
      content: ["if 语句只会在条件为真时运行代码块。可以用 elif 检查其他条件，再用 else 处理剩余情况。==、< 和 >= 等比较运算会产生布尔值。", "如果一个值有多个已知情况，可以用 match 清楚地列出不同分支。case 会按顺序检查，_ 可以处理之前没有匹配到的情况。"],
      practice: "添加一个条件：分数低于 50 时，将结果标记为“请再试一次”。"
    },
    {
      title: "for 循环、range 与循环控制",
      description: "遍历序列来重复操作，使用 range 计数，并提前结束或跳过循环。",
      content: ["for 循环会依次取得可迭代对象中的值，不一定需要数字计数器。range(stop) 会生成小于 stop 的整数，不包含 stop 本身。", "break 可以提前结束循环，continue 可以跳过当前这次循环并进入下一次。如果需要同时取得位置和值，可以使用 enumerate()。"],
      practice: "打印 1 到 10 的数字，但跳过 3 的倍数。"
    },
    {
      title: "定义函数",
      description: "为可重复使用的行为命名，并设置输入参数和返回值。",
      content: ["使用 def 和冒号定义函数，缩进的函数体会在函数被调用时运行。参数接收输入值，return 会把结果交还给调用者。", "没有显式返回值的函数会返回 None。名称清晰、规模适中的函数更容易测试，也更容易组合使用。"],
      practice: "编写一个函数，把摄氏温度转换为华氏温度并返回结果。"
    },
    {
      title: "函数参数",
      description: "使用位置参数、关键字参数和默认参数调用函数。",
      content: ["调用函数时，可以按位置传入参数，也可以写出参数名称。默认值让参数变成可选项；必需参数必须放在带默认值的参数之前。", "不要把列表等可变对象用作默认参数：这个对象只创建一次，并会在多次调用间重复使用。如果每次调用都需要新集合，可以把 None 作为默认值。"],
      practice: "为 greet 函数添加一个可选的标点符号参数，并在返回的字符串中使用它。"
    },
    {
      title: "元组与集合",
      description: "用元组表示固定的一组值，用集合保存不重复的值。",
      content: ["元组会把多个值组合成有序序列，通常作为固定数据使用。元组解包可以在一条语句中把元素分别赋给多个名称。", "集合只包含互不重复且可哈希的值，适合去重或检查成员资格。集合还支持并集、交集等操作。"],
      practice: "把包含重复名称的列表转换成集合，然后检查某个名称是否存在。"
    },
    {
      title: "字典",
      description: "把唯一的键关联到对应的值，并通过名称查找信息。",
      content: ["字典把键映射到值。键必须唯一且不可变，值可以是任意类型的对象。如果键不存在时应该报错，可以使用方括号；如果需要备用值，可以使用 get()。", "默认情况下，遍历字典会依次访问它的键。items() 方法可以同时取得每个键和值。"],
      practice: "创建一个包含书名和作者的字典，再用这两个值打印一句话。"
    },
    {
      title: "推导式与实用迭代",
      description: "简洁地创建集合，并使用 enumerate 和 zip 遍历数据。",
      content: ["列表推导式可以从可迭代对象创建新列表，也可以使用 if 条件筛选元素。转换逻辑简短时很清晰；操作复杂时，普通循环更易读。", "enumerate() 会把位置和值配对，zip() 会同时遍历多个可迭代对象。这些内置函数可以减少手动管理索引的工作。"],
      practice: "使用推导式创建一个包含 0 到 20 之间所有偶数的列表。"
    },
    {
      title: "模块与导入",
      description: "把程序拆分为模块，并使用 Python 标准库。",
      content: ["模块是一个 Python 文件，其中定义的内容可以在其他地方使用。import module 会把名称保留在模块中；from module import name 则会把指定名称导入当前作用域。", "如果一个文件既可以被导入，也可以直接运行，可以把启动代码放在 if __name__ == \"__main__\" 判断中。这样导入模块时就不会意外启动程序。"],
      practice: "导入 random 模块，并从一个简短列表中随机选择一项。"
    },
    {
      title: "输入与格式化输出",
      description: "读取用户输入，并清晰地格式化结果。",
      content: ["input() 会显示提示并以文本形式返回用户输入。需要数字时请显式转换，并选择合适的方式处理无效输入。", "f-string 不仅可以插入值，也可以格式化数字。例如 :.2f 会让浮点数显示小数点后两位。"],
      practice: "把一个测量值格式化为小数点后一位，并在输出中注明单位。"
    },
    {
      title: "文件与 JSON",
      description: "安全地读写文件，并使用 JSON 交换结构化数据。",
      content: ["with 语句会管理文件的使用生命周期，即使发生错误也会关闭文件。处理文本文件时，请明确指定编码，并选择正确的读写模式。", "json 模块可以把字典和列表等常见 Python 数据转换为 JSON 文本，也可以把 JSON 文本解析回 Python 值。"],
      practice: "把一个小字典保存到 JSON 文件，再读取文件并打印其中一个值。"
    },
    {
      title: "错误与异常",
      description: "识别错误、处理预期中的失败，并抛出有用的异常。",
      content: ["语法错误会阻止 Python 开始执行语句；异常则会在程序运行过程中发生。回溯信息会显示异常发生的位置，帮助你找到失败的操作。", "只对你知道如何处理的错误使用 try 和 except，并让受保护的代码块尽量小。没有异常时会运行 else；清理操作可以放在 finally 中。"],
      practice: "把用户输入的字符串转换为整数；如果它不是数字，请给出清晰有用的提示。"
    },
    {
      title: "类与对象",
      description: "使用自定义类型来组织相关状态和行为。",
      content: ["类定义了一种对象。创建类会得到一个实例；方法是附属于类的函数。按照惯例，第一个方法参数名为 self，代表当前正在使用的实例。", "使用 __init__ 设置实例属性。只有当类能让概念更清楚时才使用它，不要只是为了把几个无关函数包在一起而创建类。"],
      practice: "为 Counter 添加一个 reset 方法，把计数值重新设为 0。"
    },
    {
      title: "迭代器与生成器",
      description: "逐个处理值，而不是预先生成所有结果。",
      content: ["可迭代对象可以提供迭代器，for 循环会从迭代器逐个请求值，直到没有更多值为止。因此，同一种循环可以用于列表、文件和许多其他对象。", "生成器函数使用 yield 逐步产生值。如果序列很大，或值本来就适合逐个计算，生成器会很有用。"],
      practice: "编写一个生成器，依次产生某个数字的前五个倍数。"
    },
    {
      title: "标准库概览",
      description: "使用处理路径、日期、随机选择等任务的实用模块。",
      content: ["Python 自带许多常用模块，因此不必从头实现每一种工具。pathlib 用于处理文件系统路径，datetime 用于表示日期和时间，random 用于生成伪随机选择。", "编写自己的实现之前，先查看模块的文档。标准库教程只是引导你了解部分内容，并不是完整目录。"],
      practice: "使用 pathlib 创建一个路径，指向名为 study 的文件夹中的 notes.txt。"
    },
    {
      title: "虚拟环境与软件包",
      description: "隔离项目依赖，并使用 pip 安装软件包。",
      content: ["虚拟环境可以把项目安装的软件包与其他项目及系统 Python 分开。为项目创建虚拟环境，在命令行中激活它，并在该环境中工作。", "pip 可以从 Python Package Index 安装软件包。请记录项目所需的依赖，让其他开发者也能重建相同的环境。"],
      practice: "为一个小项目创建虚拟环境，并安装一个你想尝试的软件包。"
    },
    {
      title: "综合练习",
      description: "使用函数、集合和文件，规划一个小型命令行程序。",
      content: ["第一个项目可以很小：收集几条记录，用列表或字典整理，再保存到文件中。把输入、处理和输出分成不同函数，让每个部分各司其职。", "先完成最简单的可用版本，再逐步改进。明确主要流程后，再增加验证和错误处理；想继续深入时，可以阅读 Python 官方教程。"],
      practice: "制作一个简单的学习时长记录器，保存每次学习的分钟数并计算总时长。"
    }
  ]
};

function translatedCourse(description, lessons) {
  return {
    description,
    lessons: lessons.map(([title, summary, firstParagraph, secondParagraph, practice]) => ({
      title,
      description: summary,
      content: [firstParagraph, secondParagraph],
      practice
    }))
  };
}

const simplifiedChineseCourses = {
  python: pythonChinese,
  java: translatedCourse(
    "从 JDK 和第一个 Java 程序开始，逐步学习类、集合、异常处理，并完成一个小型 Java 应用。",
    [
      ["准备工作：JDK 与 Java 工具", "了解 JDK、运行环境、编译器，以及构建 Java 程序所需的工具。", "Java 开发工具包（JDK）包含编译和运行 Java 程序所需的工具。java 命令用于启动程序，javac 用于把 Java 源代码编译成类文件。", "安装较新的 JDK，并在终端确认这两个命令都可以使用。IDE 很方便；了解命令行工具也能帮助你理解程序运行时发生了什么。", "检查电脑上 Java 和编译器的版本。如果任一命令不可用，请先安装 JDK。"],
      ["第一个 Java 程序", "创建包含 main 方法的类，并打印一条消息。", "Java 应用从 main 方法开始运行。类名必须与 public 类声明和源文件名一致，因此这个例子应保存在 Main.java 中。", "System.out.println 会向控制台输出一行。Java 语句以分号结束，大括号用于标记类和方法代码块的起止位置。", "修改问候消息，再添加第二条 println 语句打印另一行。"],
      ["编译并启动源文件", "直接运行 Java 源文件，或先编译类再启动程序。", "传统流程是使用 javac Main.java 编译源代码，再用 java Main 运行生成的类。启动时写类名，不要添加 .class 扩展名。", "较新的 Java 版本也可以通过 java Main.java 直接运行单个源文件。这适合小实验；较大的项目通常会使用项目工具或 IDE 构建。", "把第一个程序保存为 Main.java，并尝试当前 JDK 支持的两种启动方式。"],
      ["在 JShell 中探索想法", "无需创建项目，即可交互式尝试表达式和 Java 语句。", "JShell 是一个交互式工具，可以计算 Java 表达式并声明变量。它适合检查计算、探索 API，或在把代码放入类之前测试小片段。", "在终端运行 jshell 即可启动。输入 /exit 退出。在退出或重置之前，本次会话中创建的值都可以继续使用。", "使用 JShell 创建两个整数，并计算它们的和与乘积。"],
      ["变量与类型", "使用基本类型、引用类型和局部变量类型推断来保存值。", "变量包含声明的类型、名称和值。int、double 和 boolean 等基本类型保存基础值；String 是用于文本的引用类型。", "当初始值能清楚表明类型时，可以用 var 声明局部变量。Java 仍然是静态类型语言：编译器只推断一次类型，变量不能随后改为不相关的类型。", "为书名、页数和是否读完创建变量，并为每个值选择合适类型。"],
      ["运算符与表达式", "使用算术、比较和逻辑运算符组合值。", "算术运算符用于计算新值；比较运算符会产生 true 或 false。&& 和 || 等逻辑运算符可以组合布尔条件。", "运算符优先级会影响表达式的计算方式。尤其在条件判断中，可以用括号明确顺序，让意图更清楚。", "编写一个布尔表达式：分数至少为 60 且小于 100 时结果为 true。"],
      ["字符串与格式化输出", "处理不可变文本，并格式化值以生成易读的输出。", "String 表示文本且不可变：操作会创建新字符串，而不是修改原字符串。简单拼接可以用 +；转换或检查文本时可使用 String 方法。", "printf 接受格式说明符，例如 %s 表示文本、%d 表示整数、%.2f 表示保留两位小数的数字。", "打印姓名和小数分数，并将分数格式化为小数点后一位。"],
      ["使用条件语句做判断", "通过 if 语句和 switch 表达式选择代码路径。", "条件为真时，if 语句会运行对应代码块。可以添加 else if 检查其他条件，再用 else 处理剩余情况。使用大括号明确代码块能减少后续修改时的错误。", "switch 表达式可以把一个值映射为结果。箭头形式的 case 不会继续落入下一个分支，编译器也可以检查是否处理了所有可能结果。", "为 60 多分的情况添加一个 switch 分支，并返回自选标签。"],
      ["循环与数组", "重复执行操作，并处理有顺序且长度固定的集合。", "已知重复次数时可以使用 for；while 会在条件成立时重复。增强 for 循环可以遍历数组或其他可迭代集合中的每个元素。", "数组保存固定数量的同类型值。索引从 0 开始，有效索引到 length - 1 为止。如果只需要每个值，增强 for 可以避免手动索引错误。", "使用循环找出整数数组中的最大值。"],
      ["方法与参数", "把任务封装为具有返回类型和参数的方法。", "方法会把一组语句放在一个名称后面。参数列表描述输入值，返回类型描述结果；没有返回值时使用 void。", "调用方法会运行它的方法体。让每个方法专注于一项工作，并选择能说明用途的方法名和参数类型。", "编写一个静态方法，接收价格和数量并返回两者的乘积。"],
      ["类与对象", "把类定义为蓝图，并创建拥有独立状态的实例。", "类定义字段和方法，对象是根据类创建的实例。每个实例拥有自己的实例字段，而静态成员属于类本身。", "当对象的操作与其状态相关时，可以把它们组织在一起。如果调用者应该通过方法交互，就将实现细节设为 private。", "为 Book 添加作者字段，并在 describe 方法中显示作者。"],
      ["构造方法与封装", "一致地初始化对象，并保护对象的内部状态。", "创建对象时会调用构造方法，它可以要求提供有效初始状态所需的值。构造方法名称与类名相同，且没有返回类型。", "封装通过私有字段和有意设计的方法保护内部状态。这样类可以在修改状态之前检查输入。", "添加一个方法，在不公开字段的前提下将 Counter 重置为零。"],
      ["继承与接口", "扩展专用类，并通过接口定义对象具备的能力。", "当两个类型确实满足“是一种”的关系时，子类可以继承父类。请谨慎使用继承；如果对象只是使用另一个对象，组合通常更简单。", "接口描述一个类型承诺提供的方法。一个类可以实现多个接口，让调用方依赖某种能力，而不是特定实现。", "创建一个包含单个方法的 Printable 接口，并让自选类实现它。"],
      ["泛型与集合", "使用类型安全的列表、集合和映射保存多组值。", "集合提供了比固定大小数组更灵活的选择。List 保留顺序并允许重复值；Set 保存不重复元素；Map 将键关联到值。", "泛型会说明集合接受的元素类型。例如 List<String> 让编译器发现把整数加入姓名列表的错误。", "创建包含三本喜欢的书的列表，再用增强 for 循环打印每个书名。"],
      ["Lambda 与 Stream", "用简洁行为表达式转换集合数据流。", "Lambda 是一种简洁的行为表示方式，常作为方法参数使用。在 Stream 流水线中，filter 和 map 等操作描述如何筛选和转换值。", "Stream 本身不存储数据。它会处理数据源，并在调用 toList 或 count 等终止操作时产生结果。", "使用 Stream 把姓名列表转换为只包含以某个字母开头姓名的新列表。"],
      ["异常与资源管理", "处理预期失败，并可靠地关闭资源。", "异常表示程序无法按预期继续执行。只有当代码能采取有用的下一步时才捕获异常；否则应交由能够妥善处理的上层代码响应。", "try-with-resources 会关闭实现 AutoCloseable 的对象，即使发生异常也会关闭。文件、套接字及其他需要释放的资源通常使用这种模式。", "修改文件名，并思考文件不存在时应该显示什么消息。"],
      ["包与模块", "组织相关类，并描述模块化应用程序。", "包用于组织相关类型并提供命名空间。源文件顶部可以声明包；导入其他包的类型后，就可以使用较短的名称。", "模块是具有明确依赖项和导出 API 的命名包集合。小程序可以从包开始；应用变大后，模块会更有用。", "把一个类移入名为 study 的包，更新源文件目录和导入语句。"],
      ["构建一个小型 Java 程序", "组合方法、集合和对象，制作实用的命令行应用。", "第一个项目可以有清晰的输入、简单的数据模型，以及可打印或保存的结果。只有当职责分离能让代码更易理解时，才拆分为方法或类。", "每次小改动后都编译并运行程序。遇到问题时，先阅读最有用的编译器消息或异常信息，修正后再运行。", "制作一个简单的学习记录器，保存多个主题和时长，并报告总分钟数。"]
    ]
  ),
  javascript: translatedCourse(
    "从浏览器基础开始，逐步学习 JavaScript 函数、数据、DOM、异步代码和模块。",
    [
      ["认识 JavaScript", "运行第一个脚本，了解 JavaScript 如何为网页添加交互。", "JavaScript 是一种用于浏览器及其他环境的编程语言。在网页中，脚本可以响应用户操作并更新文档。", "打开浏览器开发者工具中的控制台，尝试简单表达式。网页脚本可以写在 script 元素中，也可以保存为单独的 .js 文件。", "在浏览器控制台运行示例，再打印一条自己的消息。"],
      ["变量与绑定", "默认使用 const；只有需要重新赋值时才使用 let。", "const 绑定不能重新赋值，let 则可以赋予新值。如果变量本身不需要改变，优先使用 const。", "const 对象的属性仍然可以改变；const 限制的是变量重新绑定，并不禁止修改它引用的对象。请使用清晰的名称，并在使用前初始化值。", "分别记录主题名称和可变的已完成课程数，然后打印两者。"],
      ["值与数据类型", "识别基本值、对象，以及可能缺失的值。", "JavaScript 的基本类型包括 string、number、boolean、null、undefined、bigint 和 symbol。对象、数组和函数属于引用值。", "JavaScript 是动态类型语言，变量之后可以保存其他类型的值。typeof 在一些场景中有用，但请注意 null 的历史特殊情况：typeof null 会返回 \"object\"。", "创建 string、number 和 boolean 类型的值，并用 typeof 检查它们。"],
      ["运算符与比较", "计算并比较值，避免意外的类型转换。", "算术运算符用于计算数字，比较运算符会产生布尔值。比较相等时优先使用 === 和 !==，它们不会先把操作数转换为相同类型。", "逻辑运算符可以组合条件。复杂表达式中加上括号，有助于说明分组方式和预期顺序。", "计算 29 个任务分给 4 个人后的余数，并检查余数是否为零。"],
      ["条件与循环", "使用 if 选择分支，并用 for 和 while 重复操作。", "条件为真值时，if 语句会运行代码。其他情况可以用 else if 检查，剩余情况交给 else。", "需要计数或遍历数组时，可以使用 for 循环。while 会在条件成立时重复，因此要更新相关状态，避免意外的无限循环。", "统计数组中大于或等于 9 的分数，并打印数量。"],
      ["函数与返回值", "用参数和结果封装可复用的行为。", "函数可以接收参数，并向调用者返回值。使用 return 返回结果；函数中 return 后面的代码不会继续执行。", "箭头函数语法简洁，常用于短回调。选择能清楚表达行为和作用域的函数形式。", "编写一个把摄氏温度转换为华氏温度的函数。"],
      ["数组与迭代", "按顺序保存值，并用常见数组方法转换数据。", "数组保存有序序列，并且可以增长或缩小。可以通过索引访问元素；使用某个位置前，应先检查数组长度。", "map、filter 和 find 等方法能表达常见的数据转换和搜索，而不必手动管理循环索引。", "使用 filter 保留偶数，再使用 map 将这些值加倍。"],
      ["对象与属性", "用对象组合相关数据，并读取或更新属性。", "对象以键值对的形式保存属性。已知属性名时可以使用点号；属性名来自变量时，方括号表示法更有用。", "对象是引用值。把对象赋给另一个变量时，复制的是引用，因此两个名称可能指向同一个对象。", "创建一个包含姓名和已完成主题列表的学习者对象。"],
      ["字符串与模板字面量", "组合文本和值，让输出更清晰易读。", "字符串用于表示文本，并提供搜索、提取和转换等方法。JavaScript 字符串不可变，因此这些方法会返回新字符串。", "模板字面量使用反引号，并通过 ${...} 插入表达式。当一条消息需要组合多项内容时，它通常比多个 + 更清楚。", "使用模板字面量，根据学习者姓名、主题和学习分钟数生成消息。"],
      ["Map、Set 与常用集合", "根据键和值的特性选择 Map 或 Set。", "Map 保存键值对，键可以是任意类型。Set 保存不重复的值，适合去重或检查某个值是否存在。", "需要顺序和索引访问时使用数组。选择最符合所需数据行为的集合类型。", "用 Set 从姓名数组中删除重复项，再打印不重复的姓名。"],
      ["查找并更新 DOM 元素", "选择页面元素，并用 JavaScript 修改文本或属性。", "文档对象模型（DOM）会把 HTML 页面表示为节点树。querySelector 等浏览器 API 可以通过 CSS 选择器查找元素。", "使用元素之前先确认查询确实找到了它。插入纯文本时用 textContent，避免把值当作 HTML 解析。", "在 HTML 页面添加带 id 的元素，用脚本选择它并修改文本。"],
      ["响应事件", "响应点击、键盘输入和其他浏览器事件。", "事件表示某件事情发生了，例如按钮被点击。addEventListener 可以注册一个在指定事件发生时运行的回调函数。", "让事件处理器专注于处理事件数据并更新页面。避免反复为同一元素注册重复处理器。", "添加点击处理器，每次按钮按下时都让页面上的计数器加一。"],
      ["读取并验证表单输入", "处理表单提交，并为用户提供有用反馈。", "表单可以结构化地收集输入。监听 submit 事件；如果要用 JavaScript 处理且不刷新页面，可以调用 preventDefault。", "使用输入前先验证，并在值缺失或无效时显示清楚的消息。客户端验证可以改善体验，但不能替代真实服务中的服务器端验证。", "创建带主题输入框的表单；提交内容为空时显示提示。"],
      ["使用 JSON", "把 JavaScript 数据转换为 JSON 文本，也可以解析 JSON 文本。", "JSON 是一种用于交换结构化数据的文本格式。JSON.stringify 可以将支持的 JavaScript 值转换为文本；JSON.parse 则把有效 JSON 文本解析为 JavaScript 值。", "输入格式错误时解析可能失败。如果应用可以恢复，应捕获 SyntaxError 并显示有用的消息。", "把一小组学习主题序列化为 JSON，再解析回数组。"],
      ["Promise 与异步操作", "处理操作完成后才会得到的值。", "Promise 表示异步操作最终产生的结果。它可以处于等待状态、成功并得到值，或失败并带有原因。", "可以使用 then 处理成功路径、使用 catch 处理失败；也可以用 async 和 await 以顺序风格编写 Promise 代码。请明确处理拒绝状态。", "创建一个短暂等待后返回消息的 Promise，并显示结果。"],
      ["使用 async、await 和 fetch", "异步请求数据，并处理网络或响应错误。", "async 函数总是返回 Promise。在函数内部使用 await 会暂停该函数，直到 Promise 完成；与此同时，其他 JavaScript 任务仍可继续。", "即使 HTTP 状态表示错误，fetch 也可能正常返回 Response，因此读取正文前要检查 response.ok。网络失败和无效 JSON 也需要有明确的错误处理。", "使用 loadJson 请求公开 JSON 数据，并显示结果或错误消息。"],
      ["把代码拆分为模块", "导出并导入值，让较大的程序更容易组织。", "JavaScript 模块允许一个文件导出值，供其他文件使用。具名导出和导入能清楚显示依赖；如果模块有一个主要值，也可以使用默认导出。", "在浏览器中使用 type=\"module\" 加载入口文件。模块运行在严格模式中，导入路径会相对于当前模块解析。", "把辅助函数移到单独模块，再从入口脚本导入。"],
      ["构建一个小型浏览器项目", "组合数据、函数和 DOM 事件，制作简单的学习记录器。", "小型学习记录器可以用对象数组保存主题，通过表单添加主题，并在点击按钮后更新完成数量。", "把数据转换与 DOM 更新分开，让每个函数都只负责一件事。完成之前，测试空输入、重复操作和页面重新加载。", "制作一个清单：可以添加主题、标记完成，并显示完成总数。"]
    ]
  ),
  "c++": translatedCourse(
    "从 MSVC 控制台程序开始，逐步学习现代 C++ 基础、标准库，并完成一个小型项目。",
    [
      ["为 C++ 配置 MSVC", "安装 C++ 工作负载，并了解构建和运行程序所需的工具。", "Microsoft 的 C++ 入门路径使用 Visual Studio 和 Windows 上的 MSVC 编译器。Visual Studio 安装器中的“使用 C++ 的桌面开发”工作负载会安装编译器、库、调试器和项目模板。", "C++ 不局限于某一种 IDE 或编译器，但本课程使用 MSVC 完成构建。Developer Command Prompt 会配置查找编译器和头文件所需的环境。", "确认已安装 Visual Studio C++ 工作负载，然后打开 Developer Command Prompt 并运行 cl。"],
      ["创建控制台应用", "使用 main 编写第一个 C++ 程序，并向控制台输出内容。", "控制台应用是很好的入门项目，因为它可以读写文本，不需要图形界面。在安装 C++ 工作负载后，可以在 Visual Studio 中创建 Console App 项目。", "iostream 头文件声明标准输入输出工具。std::cout 可以向控制台发送文本，换行符会让接下来的输出从新行开始。", "修改问候语，再打印第二行介绍你的项目。"],
      ["构建、运行与调试", "使用 IDE 的构建输出和调试器了解程序行为。", "构建过程会编译源文件，并把生成的目标文件链接为程序。构建失败时，查看 Error List 和 Output 窗口；第一条编译器错误通常最值得先处理。", "使用不调试运行来检查程序的正常输出。结果不符合预期时，可以设置断点并启动调试器，逐步检查变量值。", "构建并运行程序，在输出语句处设置断点并检查 answer 的值。"],
      ["从命令行编译", "使用 cl 编译源文件，并运行生成的可执行文件。", "MSVC 的 cl 编译器可以从命令行编译并链接小型本机程序。请从 Developer Command Prompt 运行，使编译器能找到所需头文件和库。", "/EHsc 选项会启用标准 C++ 异常处理。如果没有指定其他输出名称，源文件名会决定生成的可执行文件名称。", "把控制台示例保存为 hello.cpp，在 Developer Command Prompt 中编译并运行 hello.exe。"],
      ["变量与基本类型", "为数值和字符选择合适的内置类型，并使用清楚的名称。", "C++ 提供整数、浮点数、bool 和字符类型。应根据程序要表示的值选择类型；有符号和无符号类型的范围与行为也不同。", "初始化后不应改变的值可以使用 const。auto 会让编译器根据初始值推断变量类型，但程序仍是静态类型的。", "为温度、整数计数和真假设置创建变量。"],
      ["运算符与表达式", "计算值并比较结果，从而让程序作出判断。", "算术运算符组合数字。关系运算符用于比较，逻辑运算符用于组合真假表达式。复杂表达式中使用括号可以提高可读性。", "整数除法会舍去小数部分，取余运算符会给出剩余部分。需要小数结果时，应先把一个操作数转换为浮点类型。", "计算 29 个物品可以组成多少组 4，以及剩余多少。"],
      ["条件与循环", "使用 if 分支，并用 for 和 while 循环重复操作。", "if 语句根据条件选择代码块。for 循环适合计数或遍历一系列值；while 会在条件为真时重复。", "让循环条件和状态更新容易理解，确保循环最终会结束。只有在提前退出能让意图更明确时才使用 break。", "添加计数器，统计分数中大于或等于 9 的数量。"],
      ["函数与参数", "把任务拆分为具有名称、输入和结果的函数。", "函数声明会告诉编译器函数名称、返回类型和参数类型；函数定义则提供调用时执行的语句。", "较小的值通常按值传递。较大的对象如果只需要读取，可以使用 const 引用，避免复制。", "编写一个函数，把公里数转换为英里数并返回结果。"],
      ["数组与字符串", "处理固定长度序列和标准字符串类型。", "内置数组保存固定数量的同类型元素。第一个索引是 0，有效索引到元素数量减 1 为止。", "日常文本优先使用 std::string，而不是原始字符数组。请包含对应的标准头文件，并使用 std:: 限定标准库名称。", "把三个姓名存入数组，打印第一个姓名及其 std::string 长度。"],
      ["引用与指针", "引用已有对象而不复制，并了解可能为空的地址。", "引用是现有对象的别名，声明时必须初始化。指针保存地址并且可以为空，因此解引用前要确认它确实指向对象。", "只读访问较大的值时，优先使用 const 引用。设计所有权清晰的简单方案；裸指针本身并不说明谁负责对象的生命周期。", "编写一个函数，通过 const 引用接收字符串并打印长度。"],
      ["类与结构体", "定义自定义类型，将状态和相关操作组织在一起。", "类或结构体可以包含数据成员和成员函数。两者主要区别在默认访问级别：struct 成员默认 public，class 成员默认 private。", "如果调用者应该通过方法读取或修改对象数据，就把数据设为 private。这样随着程序增长，类型仍然可以保护自己的规则。", "添加 decrement 方法，并决定计数器已经为零时应如何处理。"],
      ["构造函数与 RAII", "正确初始化对象，并通过对象生命周期管理资源。", "构造函数用于建立对象的初始状态。成员初始化列表可以直接初始化字段；引用、const 成员和没有默认构造函数的成员必须这样初始化。", "RAII 将资源生命周期与对象绑定：对象离开作用域时，析构函数会释放资源。文件流等标准库类型使用这种模式，即使函数提前退出也能完成清理。", "说明在此函数中 input 何时关闭，包括函数提前返回的情况。"],
      ["继承与虚函数", "表达真实的“是一种”关系，并通过基类分发行为。", "派生类可以扩展基类。只有当派生类型能在需要基类的地方使用时才使用继承，而不要只把继承当作共享代码的捷径。", "通过基类引用或指针调用虚函数时，可以进行运行时分派。多态基类通常应该有虚析构函数，以便通过基类正确销毁派生对象。", "创建继承 Shape 的 Circle 类型，并实现 area。"],
      ["函数模板与类模板", "编写可适用于多种类型的可复用代码。", "模板可以按类型或值参数化一组函数或类。程序使用特定参数时，编译器会生成相应的具体版本。", "模板支持泛型代码，同时保留编译期类型检查。请确保模板定义在实例化时可见，通常会放在头文件中。", "编写一个模板函数，返回两个同类型值中较小的一个。"],
      ["使用 std::vector 标准容器", "使用可调整大小的序列，而不是自行管理动态数组。", "std::vector 会连续存储元素，并能随着添加值而增长。需要有序集合和快速索引访问时，它通常是合适的默认选择。", "vector 的 size 是当前元素数量，capacity 表示已经分配的存储空间。使用 push_back 添加元素，并避免访问当前 size 以外的索引。", "创建学习时长 vector，并用循环计算总时长。"],
      ["迭代器与算法", "使用标准算法搜索和转换容器内容。", "迭代器提供统一方式来表示容器中的位置。标准算法通常处理从 begin() 到 end() 的范围，其中不包含 end()。", "sort 和 find 等算法可以直接表达常见操作。如果它们比手写循环更清晰，就优先使用。", "按字母顺序排序姓名 vector，再使用算法查找一个姓名。"],
      ["异常与错误处理", "报告特殊失败，并在能够恢复的地方捕获异常。", "异常表示操作无法正常完成。如果函数无法满足约定，可以抛出异常；在能够提供有用响应或恢复的代码层捕获它。", "不要捕获所有异常后静默继续。清楚的错误消息和范围较小的 catch 块能让失败更容易诊断。", "使用有效参数调用 divide，再决定程序应在哪里捕获 invalid_argument。"],
      ["智能指针与所有权", "使用标准智能指针表达动态所有权，而不是手动 delete。", "大多数值优先使用自动存储和标准容器。如果对象需要动态生命周期，智能指针可以表达所有者并自动释放对象。", "std::unique_ptr 表示单一所有者，不能复制，但可以移动以转移所有权。只有程序确实需要多个所有者共同延长对象生命周期时，才使用共享所有权。", "说明 score 离开作用域时，它所拥有的整数会发生什么。"],
      ["构建一个小型计算器项目", "把简单应用组织为多个文件、函数和可测试的构建步骤。", "程序变大后，可以把声明与定义分开：在头文件中放置类或函数接口，在源文件中放置实现。需要声明的源文件应包含对应头文件。", "小型计算器可以练习输入、函数、类和错误处理。每次修改后都构建程序，检查编译器诊断，并在结果不符合预期时使用调试器。", "把 Calculator 拆分为头文件和源文件，添加减法，并编写控制台菜单选择运算。"]
    ]
  ),
  c: translatedCourse(
    "按照 Microsoft C 文档，从编译第一个程序开始，逐步学习语言基础、运行库并完成小型项目。",
    [
      ["开始学习 C", "配置 Microsoft C 工具链，并了解本课程使用的编译流程。", "Microsoft C 文档涵盖 C 语言和 C 运行库。在 Windows 上，Visual Studio 的“使用 C++ 的桌面开发”工作负载会安装可以编译 C 和 C++ 的 MSVC。", "命令行示例使用 Developer Command Prompt，因为它会设置编译器路径。较新的 MSVC 版本支持 C11 和 C17 模式。", "打开 Developer Command Prompt 并运行 cl，确认编译器可以使用。"],
      ["编译 C 程序", "使用 MSVC 命令行编译器构建并运行 .c 源文件。", "将 C 源代码保存在扩展名为 .c 的文件中，再从 Developer Command Prompt 编译。编译器会在终端报告错误，构建成功后生成可执行文件。", "/std:c17 选项会选择 C17 模式，/W4 会启用一组实用的编译器警告。即使构建成功，也要把警告当作可能存在问题的提示。", "把短程序保存为 hello.c，使用这些选项编译并运行生成的可执行文件。"],
      ["了解程序结构", "识别头文件、main 函数、语句和程序返回值。", "C 源文件可以包含头文件中的声明，也可以定义程序要使用的函数。控制台程序从 main 开始执行。", "标准输入输出头文件声明 puts。main 返回零通常表示程序成功结束。", "修改输出消息并重新构建，然后说明程序结束时 main 返回什么。"],
      ["名称、常量与基本类型", "为数字和字符选择 C 类型，并为值取清晰的名称。", "声明会为标识符指定类型，类型决定它能表示的值以及可执行的操作。C 提供整数、浮点数和字符类型。", "如果不应通过某个名称修改对象，可以使用 const。请根据数据的范围和含义选择类型，不要假设所有数字都适合 int。", "为整数分数、小数时长和单个字母等级选择类型。"],
      ["声明与初始化", "使用变量前先声明，并为变量提供明确的初始值。", "声明会向编译器介绍变量、函数或类型。在声明变量时同时初始化，可以明确它的起始值。", "未初始化的局部变量不会自动包含有用的值。读取前先赋值，并让每个声明的类型和用途都清楚易懂。", "声明并初始化学习者分数和剩余尝试次数。"],
      ["表达式与赋值", "使用算术、比较和逻辑运算符组合值。", "表达式会计算出值，赋值则把值保存到对象中。算术运算符用于计算；比较和逻辑运算符会产生控制流所需的条件。", "整数除法会舍去小数部分。如果需要小数结果，请在除法前转换为浮点类型。", "计算 31 个物品分成每组 6 个时的完整组数和剩余数量。"],
      ["使用 if 和 switch 选择", "根据值或条件决定运行哪些语句。", "if 条件为非零时会运行对应代码块，也可以通过 else 选择另一条路径。使用大括号明确每个条件控制的完整代码块。", "switch 根据整数表达式选择 case。如果每个分支应该单独结束，请添加 break；遇到意外值时，可以用 default 处理。", "用 switch 为菜单选项 1、2 和其他值分别打印不同消息。"],
      ["使用循环重复操作", "使用 for、while 和 do-while 循环重复运行语句。", "for 循环把初始化、继续条件和更新语句放在一起，适合计数。while 会在每轮开始前检查条件；do-while 则在循环体运行后检查。", "确保循环状态会变化，使条件最终变为假。若无法到达停止条件，循环就会一直运行。", "使用循环将 1 到 10 的整数相加，并打印总和。"],
      ["编写并调用函数", "为可复用任务指定名称、参数和返回类型。", "函数定义会说明函数执行的工作。函数声明通常放在定义之前或头文件中，让其他代码可以按照正确的参数和返回类型调用它。", "C 按值传递参数。若要让函数修改调用方的对象，可以传入对象地址并使用指针参数。", "编写一个将分钟转换为秒并返回结果的函数。"],
      ["使用数组保存值", "用一个有索引的序列保存固定数量的同类型值。", "数组会把同类型元素存放在一起。第一个元素的索引为 0，有效索引到数组长度减 1 为止。", "C 不会自动检查数组索引是否越界。请记录元素数量，并确保每次访问都在数组范围内。", "遍历所有分数并计算总和，确保不会访问数组末尾之后的位置。"],
      ["处理 C 字符串", "将文本表示为以空字符结尾的字符数组。", "C 没有内置字符串类型。文本通常保存在 char 数组中，并以空字符 '\\0' 结尾，标记字符串结束的位置。", "为文本分配空间时要给终止符留出位置。string.h 中的 strlen 可以检查有效的空字符结尾字符串，但不会检查目标缓冲区是否足够大。", "创建包含姓名的字符数组，并用 strlen 查出长度。"],
      ["了解指针", "使用地址引用对象，并将对象交给函数处理。", "指针保存对象的地址。取地址运算符 & 可以得到对象地址，间接访问运算符 * 可以访问指针指向的对象。", "指针可以为空；如果对象已不存在，指针也可能失效。解引用可空指针前先检查它，并且不要返回局部变量的地址。", "编写一个函数，接收 int 指针；指针非空时才更新所指向的值。"],
      ["使用结构体组合相关数据", "定义 struct，把描述同一事物的字段放在一起。", "结构体声明会定义包含多个具名字段的类型，字段可以采用不同类型。结构体变量包含所有成员，可以使用点号运算符访问成员。", "如果多个值共同描述一个概念，并且经常一起传递或更新，可以使用结构体。", "定义包含姓名和分数的 Student 结构体，并初始化一个学生。"],
      ["分配并释放内存", "使用 malloc 请求动态存储，并用 free 释放。", "如果程序需要在运行时决定存储大小或生命周期，可以使用动态内存分配。malloc 会返回所请求存储的指针；分配失败时会返回 NULL。", "使用前检查返回指针，仔细计算大小，并在不再需要时通过 free 释放每个成功分配的区域。简单值优先使用自动存储。", "再添加两个分数，并确保所有成功分配的内存都能在每条退出路径中释放。"],
      ["读写文件", "使用 C 运行库文件函数，并检查每次操作的结果。", "C 运行库使用 FILE 流处理文件。fopen 可以打开流；无法打开时会返回 NULL。fgets 可以把文本读入有长度限制的缓冲区。", "成功打开的流应使用 fclose 关闭，包括错误处理路径。检查文件操作的返回值，避免把缺失文件或读取失败误当作有效数据。", "修改示例，将一行内容写入文件，并检查写入模式打开文件是否成功。"],
      ["使用头文件与预处理器", "通过头文件和包含保护，在源文件之间共享声明。", "预处理器会在编译 C 代码前处理 #include 等指令。请为库声明包含标准头文件，为多个源文件共享的声明包含自己的头文件。", "包含保护可以防止同一头文件在一个编译单元中被重复处理。函数声明放在头文件中，定义则放在源文件中。", "为函数创建头文件，在 .c 文件中包含它，并同时编译两个源文件。"],
      ["验证输入并处理错误", "检查库函数结果，并在输入无效时作出清晰回应。", "输入函数可能失败，也可能收到不符合程序预期的数据。使用输出变量前，先检查函数的返回值。", "在可能失败的操作附近处理错误。与其带着无效值继续执行，不如提供清楚的消息或安全的恢复方式。", "分别使用数字和非数字文本测试输入代码，并描述程序的行为。"],
      ["构建一个小型 C 项目", "在简洁的命令行程序中组合函数、输入和构建步骤。", "小型计算器可以练习 C 函数、条件判断和标准输入输出。多个源文件共同使用函数时，将声明放入头文件，并在同一命令中编译所需的 .c 文件。", "逐步构建，并在添加更多功能前处理编译器警告。检查输入，避免意外值产生误导性结果。", "添加减法和乘法，把计算器拆分为头文件与源文件，并编译完整项目。"]
    ]
  ),
  rust: translatedCourse(
    "跟随 Rust 官方教程，从 Cargo 和语言基础开始，逐步学习所有权、泛型、测试与并发。",
    [
      ["安装 Rust 与 Cargo", "配置 Rust 工具链，并确认编译器和包管理工具可用。", "Rust 推荐使用 rustup 安装工具链，它会安装 rustc 和 Cargo，并可保持它们更新。Cargo 是 Rust 的构建工具和包管理器；它可以创建项目、构建代码、运行测试并管理依赖。", "Rust 官方文档包括稳定版教程、标准库 API 参考、Cargo 指南和编译器参考。本课程按照官方教程安排，并使用稳定版 Rust。", "使用 rustup 安装 Rust，然后在终端运行两个版本命令。"],
      ["创建并运行 Cargo 项目", "使用 Cargo 创建、构建并运行小型 Rust 应用。", "Cargo 软件包会把源代码和项目信息放在一起。生成的 Cargo.toml 记录软件包信息，src/main.rs 则包含默认程序入口。", "cargo run 会在需要时构建软件包，然后运行程序。Cargo 还提供代码检查、运行测试和生成优化发布版本等命令。", "使用 Cargo 创建项目，修改 src/main.rs 中的问候语，再次运行。"],
      ["变量与可变性", "默认使用不可变绑定，需要修改时再显式使用 mut。", "let 绑定默认不可变，这能让程序中的值更容易推理。绑定需要更新时，再添加 mut。", "遮蔽使用 let 创建同名的新绑定。它可以转换值或值的类型，同时让名称在下一步仍然有意义。", "记录一个可变分数，更新两次并打印最终值。"],
      ["数据类型与推断", "使用标量类型和复合类型，并在需要时添加类型标注。", "Rust 是静态类型语言，每个值的类型在编译时都已确定。编译器通常可以从初始化和使用方式推断类型；需要明确表达选择时可以添加类型标注。", "标量类型包括整数、浮点数、布尔值和字符。元组可以组合不同类型的值，数组则保存固定数量的同类型值。", "创建一个包含课程名称和课程数的元组，再访问其中的每个字段。"],
      ["函数与表达式", "声明函数的输入和输出，并用表达式返回值。", "函数签名会标明每个参数及其类型，并用箭头声明返回类型。按照惯例，Rust 函数和变量名称使用 snake_case。", "函数体末尾没有分号的表达式会作为返回值。添加分号会把表达式变成语句，因此可能改变函数是否返回值。", "编写一个把分钟转换为秒并返回结果的函数。"],
      ["控制流", "使用条件分支选择路径，并通过循环重复操作。", "if 表达式根据 bool 条件选择分支。因为 if 本身是表达式，所以各分支在类型兼容时也可以产生一个值。", "Rust 提供 loop、while 和 for 循环。遍历范围或集合时，for 循环可以清晰地重复指定次数或访问每个项目。", "使用 for 循环打印 1 到 5，并标注每个数字是奇数还是偶数。"],
      ["所有权与移动", "理解所有权如何决定值何时有效以及何时释放。", "每个值都有一个所有者。当所有者离开作用域时，Rust 会释放该值。所有权规则让 Rust 无需垃圾回收器也能管理内存。", "String 等值在赋值或传入函数时可能发生移动。移动后，旧绑定不能再使用，这可以避免意外访问已经转移的值。", "尝试在移动后打印 first。阅读编译器错误，再有意识地改为借用或克隆。"],
      ["引用与借用", "让函数使用值而不取得该值的所有权。", "引用允许代码访问由其他位置拥有的值。传入引用称为借用，因此函数可以读取 String，而不消耗它。", "Rust 在编译时强制执行借用规则：一个值可以有多个不可变引用，或一个可变引用；并且引用不能比其所指向的数据活得更久。", "编写一个函数，接收数字的可变引用并将数字加一。"],
      ["切片与字符串数据", "借用序列的一部分，而不复制底层数据。", "切片是对集合中连续一部分的引用。字符串切片使用 str 类型，字符串字面量本身就是具有静态生命周期的字符串切片。", "Rust 字符串使用 UTF-8。字节索引必须落在字符边界上；处理各种来源的文本时，可以使用 chars 等方法或标准库字符串操作。", "编写一个函数，以切片形式返回字符串的第一个单词。"],
      ["定义结构体", "使用具名类型和清晰字段表示相关值。", "结构体会把相关字段组合成自定义类型。创建实例时为字段命名；实例可变时，可以使用点号访问或更新字段。", "元组结构体提供带名称的类型和位置字段；单元结构体没有字段。派生 Debug 等 trait 可以自动提供有用行为。", "定义包含主题和时长的 StudySession 结构体，创建并打印一个实例。"],
      ["枚举与模式匹配", "用不同分支表示一个值，并逐一处理每种情况。", "枚举定义一个可以属于多个变体之一的类型。变体也可以保存数据，因此枚举适合表示具有不同附加值的状态。", "match 会检查每一种模式，并且必须处理所有情况。添加新的枚举变体时，编译器可以帮助发现遗漏的逻辑。", "添加 Paused 变体并更新 match，确保每种状态都得到处理。"],
      ["集合：向量、字符串与映射", "为可增长序列、文本和键值数据选择标准集合。", "Vec<T> 保存可以增长的同类型值；String 拥有 UTF-8 文本；HashMap<K, V> 将键与值关联起来。", "集合方法通常返回引用或 Option，因为所查找的项目可能不存在。请处理这些结果，不要假设每次查找都会成功。", "用向量保存多个课程分数，再用 HashMap 统计每个主题的学习次数。"],
      ["模块、Crate 与软件包", "把 Cargo 项目组织为可复用模块，并明确控制可见性。", "Cargo 构建和管理软件包；一个软件包可以包含一个或多个 crate。crate 是编译单元，模块则在 crate 内组织项目并控制名称可见性。", "使用 mod 声明模块，并使用 pub 将项目公开给其他模块。项目增长后，可以把相关代码移入 src 下的文件，并保持模块职责集中。", "把 lessons 模块移到 src/lessons.rs，再从 main.rs 调用它的公开函数。"],
      ["使用 Result 和 Option 处理错误", "明确表示预期失败，并安全地传播错误。", "Result<T, E> 表示操作可能成功并返回 T，也可能失败并返回 E。Option<T> 表示值可能存在，也可能不存在。", "可以使用 match 或 if let 直接处理结果。如果返回类型支持对应错误，? 运算符可以把错误从当前函数返回，让成功路径更清晰。", "使用有效和无效文本调用 parse_score，并处理 Result，不要忽略错误。"],
      ["编写泛型代码", "对函数和类型进行参数化，使其适用于多种具体类型。", "泛型让同一个函数或类型能够适用于多个具体类型，同时保留静态类型检查。Rust 会针对实际使用的类型高效编译泛型代码。", "trait bound 会说明泛型类型必须支持哪些行为。显式写出约束后，编译器可以验证每种操作是否合法。", "编写一个泛型函数，返回两个实现 PartialOrd 的值中较小的一个。"],
      ["定义并使用 Trait", "描述共享行为，并为自己的类型实现该行为。", "trait 定义一组类型可以实现的方法。具体类型的 trait 实现会提供相应行为；泛型函数可以通过 trait bound 要求这些行为。", "trait 支持可复用抽象，无需把不相关的类型放进同一继承层级。标准库也为格式化、比较和转换定义了 trait。", "为 Book 类型实现 Summary，并返回包含书名的简短文本。"],
      ["生命周期与有效引用", "把生命周期标注理解为保持引用有效的关系。", "每个引用都有生命周期，即它保持有效的作用范围。Rust 通常能自动推断生命周期，但有些函数签名需要标注输入引用与输出引用之间的关系。", "生命周期标注不会延长引用的存活时间。它只是告诉编译器引用之间的关系，让编译器拒绝可能返回悬垂引用的调用。", "使用两个字符串切片调用 longer，并观察为什么返回引用不能比任一输入活得更久。"],
      ["闭包与迭代器", "编写内联行为，并用迭代器适配器转换序列。", "闭包是匿名函数，可以捕获周围作用域中的值。map 和 filter 等迭代器适配器可以组合多个操作，无需手动管理索引。", "迭代器适配器是惰性的：直到 collect、sum 或 for_each 等消费方法请求值时才会执行。这让转换流程更清晰。", "使用 filter 和 map 创建一个向量，其中只包含偶数的平方。"],
      ["测试 Rust 代码", "编写精简的单元测试，并使用 Cargo 运行测试。", "Rust 测试框架内置于语言和 Cargo 流程中。使用 #[test] 标记测试函数，并用断言检查预期行为。", "使用 cargo test 运行测试。单元测试可以放在被测代码旁边的 #[cfg(test)] 模块中；集成测试则放在 tests 目录下。", "为负数输入添加测试，并使用 cargo test 运行测试套件。"],
      ["智能指针与 Box", "当值需要拥有式间接引用时，使用 Box 和其他智能指针。", "Box<T> 拥有一个保存在堆上的值，并提供间接引用，同时保留所有权规则。递归类型或编译时大小未知的值可能需要 Box。", "默认使用普通值和引用。只有设计确实需要多个所有者时，才使用 Rc 或 Arc 等共享所有权智能指针。", "为递归 List 添加一个函数，计算其中值的数量。"],
      ["在线程中运行任务", "启动线程，并使用 join 协调并发工作。", "标准库提供线程来并发运行相互独立的任务。已启动的线程可能比创建它的作用域活得更久；需要结果或确保任务结束时，应调用线程句柄的 join。", "所有权和 Send trait 有助于防止在线程间移动值时发生数据竞争。共享状态和执行顺序仍需要仔细设计。", "修改新线程中的闭包来计算一个值，再调用 join 并打印结果。"],
      ["构建一个小型 Rust 项目", "组合类型、集合、所有权和 Cargo，制作命令行应用。", "小型学习记录器可以用向量保存课程，用结构体表示每条课程记录，并通过方法更新完成状态。把输入解析与状态修改分成不同函数，便于测试。", "使用 Cargo 运行应用和测试。随着项目增长，可以拆分模块，用 Result 处理无效输入，并通过所有权明确每个值的生命周期。", "扩展记录器以添加任务、标记完成、拒绝未知任务，并测试核心操作。"]
    ]
  ),
  go: translatedCourse(
    "从 Go 工具和语法开始，逐步学习包、接口、测试与并发，并构建命令行项目。",
    [
      ["安装 Go 并运行第一个命令", "安装 Go 工具链，并检查编译器和工作区。", "Go 发行版包含编译器、标准库以及 gofmt、go test 等工具。运行 go version 可以确认当前使用的工具链。", "Go 代码按包组织，大多数项目使用模块记录模块路径和依赖。", "从 Go 官方网站安装 Go，然后检查版本和环境。"],
      ["编写 Go 程序并创建模块", "使用 package main 和 main 函数启动小型应用。", "可运行的 Go 程序使用 package main，并定义 func main 作为入口。fmt 包提供格式化输入输出。", "使用 go mod init 为项目创建模块。go run 可以构建并运行源文件或软件包。", "创建模块并打印问候语，然后使用 go run . 运行。"],
      ["变量与基本类型", "使用 var 或 := 声明值，并让 Go 推断局部变量类型。", "需要明确声明时使用 var；在函数内可以用 := 声明并初始化局部变量。Go 会根据初始值推断类型。", "常用内置类型包括 string、bool、int 和 float64。已声明的变量必须使用，这有助于保持代码整洁。", "声明课程名、课程数和完成状态，然后打印这些值。"],
      ["常量与类型转换", "为固定值命名，并显式转换数值类型。", "const 用于命名不会改变的值。Go 不会在不同数值类型之间自动转换。", "计算需要另一种类型时，使用 float64(count) 这样的显式转换。明确转换可以让操作一目了然。", "将整数测量值转换为 float64，再计算平均数。"],
      ["条件判断与循环", "使用 if 和 switch 分支，并用 Go 的 for 循环重复操作。", "Go 使用 if 和 switch 进行分支判断。条件不需要括号，每个分支都必须使用大括号。", "Go 只有一种循环关键字：for。它可以使用计数器、作为 while 循环运行，或通过 range 遍历集合。", "用 for 打印 1 到 10 的数字，并跳过 3 的倍数。"],
      ["函数与多个返回值", "声明带类型的参数，并返回一个或多个结果。", "函数签名会声明每个参数的类型和返回类型。Go 函数可以返回多个相关结果，常用于同时返回值和错误。", "使用能说明用途的函数名。规模较小的函数更容易测试和组合。", "编写一个把公里转换为米并返回结果的函数。"],
      ["数组与切片", "使用固定长度数组或灵活切片处理有序数据。", "数组的长度是其类型的一部分。切片是数组上灵活的视图，通常用于可能增长的序列。", "append 会返回更新后的切片，因此要保存返回值。range 可以同时遍历索引和值。", "创建包含四个分数的切片，追加一个分数并计算总和。"],
      ["映射与结构体", "用键关联值，并用具名字段定义记录。", "映射通过键保存值。需要判断键是否存在时，可以使用返回两个结果的查询形式。", "结构体将具名字段组合成一种新类型。复合字面量能清楚地说明每个字段如何初始化。", "定义 StudySession 结构体，并用切片保存多次学习记录。"],
      ["方法与接口", "为类型添加行为，并用接口描述行为约定。", "方法是带接收者的函数。指针接收者可以更新所指向的值，也能避免复制较大的结构体。", "接口描述一组方法。类型只要实现这些方法就满足接口，无需显式声明。", "为自定义类型添加 Describe 方法，并通过接口调用它。"],
      ["指针与错误", "使用指针传递地址，并通过错误值返回预期失败。", "指针保存值的地址。& 运算符取得地址，* 用于访问该地址中的值；Go 不允许指针运算。", "Go 通常将错误作为显式值返回。使用结果前先检查错误，向调用方传递失败时可以补充上下文。", "让 divide 拒绝负数，并在调用位置检查错误。"],
      ["包与可复用代码", "把相关代码拆分到包中，并控制其他包可访问的名称。", "Go 包将同一目录下的源文件组织在一起。名称以大写字母开头时会导出，可供其他包使用。", "模块的 go.mod 文件声明模块路径和依赖。保持包的职责清晰，并避免导入循环。", "把辅助函数移入 lessons 包，并从 main 调用其导出函数。"],
      ["泛型", "使用编译期类型参数编写可复用函数和类型。", "类型参数让函数或类型适用于多种具体类型，同时保留静态检查。约束会描述类型参数允许执行的操作。", "当相同逻辑确实适用于多种类型时再使用泛型。如果代码依赖的是行为而非一组值，接口仍然很有用。", "编写一个泛型函数，返回切片最后一个元素及其是否存在。"],
      ["测试 Go 代码", "使用 testing 包和 go test 编写可重复运行的测试。", "Go 的 testing 包会识别名称以 Test 开头、位于 _test.go 文件中的函数。测试函数接收 *testing.T，并用 Errorf 等方法报告失败。", "运行 go test ./... 可以测试模块中的各个包。测试能在代码修改时保护原有行为。", "为零和负数添加测试，然后运行 go test ./...。"],
      ["Goroutine 与通道", "并发运行任务，并通过通道传递结果。", "使用 go 关键字启动函数会创建 goroutine。通道可以在 goroutine 之间传递有类型的值，并协调执行。", "明确设计数据所有权和任务退出方式。谨慎使用缓冲通道，避免启动永远无法完成的工作。", "启动两个 goroutine 发送不同消息，再接收并打印两条消息。"],
      ["构建小型 Go 命令行项目", "组合结构体、函数、错误和测试，制作学习记录器。", "小型学习记录器可以用切片保存学习记录，用函数添加和汇总记录，并通过错误拒绝无效时长。", "把计算与终端输入输出分开，便于测试。每次修改后都运行 gofmt 和 go test。", "添加记录、验证时长，并用多条记录测试总时长。"]
    ]
  ),
  typescript: translatedCourse(
    "为 JavaScript 添加静态类型，学习类型系统、函数、对象、模块和浏览器 API。",
    [
      ["配置 TypeScript", "安装编译器，并使用 TypeScript 工具检查 JavaScript 项目。", "TypeScript 为 JavaScript 添加静态类型检查。编译器 tsc 会检查源文件，并可为指定运行环境生成 JavaScript。", "使用 npm 初始化项目，并将 TypeScript 安装为开发依赖。把工具固定在项目中可以让构建更可重复。", "创建 TypeScript 项目，并查看 tsconfig.json 的设置。"],
      ["类型标注与推断", "在有帮助时标注值的类型，并让 TypeScript 推断清晰的类型。", "类型标注描述变量可以保存哪些值。TypeScript 也会从初始值和表达式推断类型，因此在接口边界或有助于理解时再添加标注。", "类型检查发生在 JavaScript 运行之前。生成的 JavaScript 不包含 TypeScript 类型标注。", "为课程名、课程数和完成标记添加合适类型。"],
      ["基本类型与数组", "表示常见值，并声明元素类型明确的数组。", "TypeScript 使用 string、number 和 boolean 等类型描述 JavaScript 值。数组可以写成 number[] 或 Array<number>。", "值的类型尚不确定时使用 unknown，并在使用前缩小类型范围。尽量避免 any，因为它会关闭相应的类型检查。", "创建学习时长数组并计算总时间。"],
      ["联合类型与类型缩小", "允许值有多种类型，并在使用前判断实际类型。", "联合类型使用 | 描述一个值可能属于多种类型。对值执行的每种操作都必须适用于当前可能的类型。", "typeof、相等判断和 in 运算符等检查可以缩小类型范围。TypeScript 会在代码分支中跟踪这些检查结果。", "编写一个接受字符串或数字并返回可读标签的函数。"],
      ["函数与参数类型", "标注函数输入和输出，包括可选参数。", "函数参数标注规定调用方可以传入的值。TypeScript 可以推断返回类型；显式写出公共函数的返回类型也能增强可读性。", "可选参数使用 ?，并且必须放在必需参数之后。提供默认值也会让调用方可以省略参数。", "创建一个有类型的函数，将摄氏温度转换为华氏温度。"],
      ["对象类型与类型别名", "描述对象的形状，并使用具名类型别名复用它。", "对象类型会列出对象应具备的属性。类型别名可以为这种结构取一个便于复用的名称。", "可选属性使用 ?。TypeScript 会检查必需字段是否存在，以及每个属性的值是否兼容。", "定义 StudySession 类型，并创建包含主题和时长的值。"],
      ["接口与结构化类型", "描述可复用的对象约定，并了解兼容的结构。", "接口描述对象应提供的属性和方法。类和对象字面量都可以通过具备所需结构来满足接口。", "TypeScript 使用结构化类型：兼容性由成员结构决定，而不是每次赋值都要显式声明 implements。", "创建 ReadingItem 接口，并编写一个符合接口的对象。"],
      ["泛型", "使用类型参数保留输入和输出之间的类型关系。", "泛型函数使用类型参数连接输入和输出类型。编译器可以根据传入的值推断类型参数。", "当同一实现适用于多种类型，且仍需保留这些类型信息时，泛型就很有用。", "编写一个泛型函数，返回数组最后一个元素；数组为空时返回 undefined。"],
      ["类与访问修饰符", "使用有类型的字段、构造函数和方法描述实例。", "类定义构造函数和实例方法。TypeScript 会在生成 JavaScript 前检查属性类型和构造参数。", "谨慎使用 public、protected 和 private。如果对象不需要继承或封装方法等类行为，简单对象类型可能更合适。", "创建包含书名和简短描述方法的 Book 类。"],
      ["模块与导入", "将代码拆分到不同文件，并通过导入导出明确依赖。", "导出的声明可以从其他模块导入。模块把相关代码放在一起，并明确显示依赖关系。", "tsconfig.json 中的 module 设置会影响导入解析和输出方式。应选择与项目运行环境或打包工具匹配的设置。", "将辅助函数移入单独文件，导出后从入口文件导入。"],
      ["Promise 与异步函数", "为异步结果标注类型，并用 async 和 await 处理失败。", "Promise<T> 表示稍后会得到一个 T 类型的值。async 函数返回 Promise，await 在函数内部读取已完成的值。", "异步操作可能失败时使用 try 和 catch。类型检查器可以帮助追踪每一步返回的值。", "编写一个异步函数，返回课程标题列表并打印结果。"],
      ["为浏览器 DOM 添加类型", "使用浏览器 API 类型，并处理元素可能不存在的情况。", "TypeScript 包含浏览器 API 的类型声明。querySelector 可能返回 null，因此使用元素前应先检查结果。", "DOM 类型有助于发现属性拼写错误和不兼容的值，但不能替代对缺失元素或用户输入的运行时检查。", "按 id 选择按钮，确认它存在后再更新按钮文字。"],
      ["配置 TypeScript 项目", "使用 tsconfig 设置和编译器检查保持项目一致。", "tsconfig.json 定义项目文件和编译选项。严格检查为新项目启用了一组实用的安全检查。", "运行 tsc --noEmit 可以检查类型而不生成输出。根据项目的构建方式组织源文件和生成文件。", "启用严格检查，并修复一个类型错误，而不是屏蔽它。"],
      ["构建小型 TypeScript 项目", "组合类型数据、函数和模块，制作学习时长记录器。", "小型记录器可以使用 StudySession 类型、验证记录的函数，以及计算总分钟数的汇总函数。把计算与 DOM 更新或文件操作分开。", "启用严格类型检查，为边界情况编写测试，并在每次重要修改后编译项目。", "为非正时长添加验证，并编写总时长的测试。"]
    ]
  )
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

const progressCookieName = "study_progress_v1";
const legacyProgressStorageKey = "study-progress-v1";

function saveProgress(progress) {
  const secure = window.location.protocol === "https:" ? "; Secure" : "";
  document.cookie = `${progressCookieName}=${encodeURIComponent(JSON.stringify(progress))}; Max-Age=31536000; Path=/; SameSite=Lax${secure}`;
}

function readProgress() {
  try {
    const cookiePrefix = `${progressCookieName}=`;
    const progressCookie = document.cookie.split(";").map((cookie) => cookie.trim()).find((cookie) => cookie.startsWith(cookiePrefix));
    const savedValue = progressCookie
      ? decodeURIComponent(progressCookie.slice(cookiePrefix.length))
      : localStorage.getItem(legacyProgressStorageKey) || "{}";
    const saved = JSON.parse(savedValue);
    if (!saved || typeof saved !== "object" || Array.isArray(saved)) return {};
    if (saved.pythonCurriculumVersion !== 2) {
      saved.python = [];
      saved.pythonCurriculumVersion = 2;
      saveProgress(saved);
    }
    if (!progressCookie) saveProgress(saved);
    return saved;
  } catch {
    return {};
  }
}

function getLessonDetails(lesson) {
  if (!Array.isArray(lesson)) return lesson;
  return {
    title: lesson[0],
    description: lesson[1],
    content: [lesson[1]],
    code: lesson[2]
  };
}

Object.assign(courses, {
  go: {
    name: "Go", badge: "Go", className: "go-icon", level: "Beginner", duration: "15 lessons",
    cardDescription: "Learn Go's concise syntax, standard library, testing, and concurrency.",
    description: "Start with Go tools and core syntax, then build reliable programs with packages, interfaces, tests, and concurrency.",
    lessons: [
      {
        title: "Install Go and run your first command",
        description: "Set up the Go toolchain and verify the compiler and workspace.",
        content: ["The Go distribution includes the compiler, standard library, and tools such as gofmt and go test. The go version command confirms which toolchain is active.", "Go code is organized in packages, and most projects use modules to track their module path and dependencies."],
        code: "go version\ngo env GOMOD",
        practice: "Install Go from the official site, then check its version and environment.",
        reference: "https://go.dev/doc/install",
        referenceTitle: "Download and install Go"
      },
      {
        title: "Write a Go program and create a module",
        description: "Use package main and a main function to start a small application.",
        content: ["A runnable Go program uses package main and defines func main as its entry point. The fmt package provides formatted input and output.", "Run go mod init once to create a module for a project. go run executes a source file or package while building it."],
        code: "package main\n\nimport \"fmt\"\n\nfunc main() {\n    fmt.Println(\"Hello, Go!\")\n}",
        practice: "Create a module, print a greeting, then run it with go run .",
        reference: "https://go.dev/doc/tutorial/getting-started",
        referenceTitle: "Getting started"
      },
      {
        title: "Variables and basic types",
        description: "Declare values with var or := and let Go infer local types.",
        content: ["Use var when you want an explicit declaration; inside a function, := declares and initializes a local variable. Go infers the type from the initial value.", "Common built-in types include string, bool, int, and float64. A declared variable must be used, which helps keep packages tidy."],
        code: "package main\n\nimport \"fmt\"\n\nfunc main() {\n    learner := \"Ada\"\n    lessonsDone := 3\n    var ready bool = true\n    fmt.Println(learner, lessonsDone, ready)\n}",
        practice: "Declare a course name, a lesson count, and a Boolean completion flag, then print them.",
        reference: "https://go.dev/tour/basics/8",
        referenceTitle: "Variables"
      },
      {
        title: "Constants and type conversions",
        description: "Keep fixed values immutable and convert between numeric types explicitly.",
        content: ["The const keyword gives a name to a value that does not change. Go does not automatically convert between different numeric types.", "Use a conversion such as float64(count) when a calculation needs another type. Conversions are explicit so the operation is easy to see."],
        code: "package main\n\nimport \"fmt\"\n\nfunc main() {\n    const minutesPerHour = 60\n    hours := 2\n    total := float64(hours * minutesPerHour)\n    fmt.Println(total)\n}",
        practice: "Convert a whole-number measurement to float64 before calculating its average.",
        reference: "https://go.dev/tour/basics/11",
        referenceTitle: "Constants"
      },
      {
        title: "Conditions and loops",
        description: "Branch with if and switch, and repeat work with Go's for loop.",
        content: ["Go uses if and switch for branching. Conditions do not need parentheses, and braces are required around each branch.", "Go has one looping keyword: for. It can use a counter, behave like a while loop, or iterate over a collection with range."],
        code: "package main\n\nimport \"fmt\"\n\nfunc main() {\n    for number := 1; number <= 5; number++ {\n        if number%2 == 0 {\n            fmt.Println(number, \"is even\")\n        }\n    }\n}",
        practice: "Use a for loop to print the numbers from 1 through 10, skipping multiples of 3.",
        reference: "https://go.dev/tour/flowcontrol/1",
        referenceTitle: "For"
      },
      {
        title: "Functions and multiple results",
        description: "Define typed parameters and return one or more values.",
        content: ["A function signature declares each parameter's type and any return types. Go functions can return several related results, which is often used for a value and an error.", "Choose names that explain a function's purpose. Small functions are easier to test and combine."],
        code: "package main\n\nimport \"fmt\"\n\nfunc minutesToSeconds(minutes int) int {\n    return minutes * 60\n}\n\nfunc main() {\n    fmt.Println(minutesToSeconds(5))\n}",
        practice: "Write a function that converts kilometers to meters and returns the result.",
        reference: "https://go.dev/tour/basics/4",
        referenceTitle: "Functions"
      },
      {
        title: "Arrays and slices",
        description: "Use fixed-size arrays or flexible slices to work with ordered values.",
        content: ["An array has a fixed length that is part of its type. A slice describes a flexible view over an array and is the usual choice for a sequence that may grow.", "append returns the updated slice, so assign its result. range can iterate over both the index and value."],
        code: "package main\n\nimport \"fmt\"\n\nfunc main() {\n    scores := []int{8, 10, 7}\n    scores = append(scores, 9)\n    for index, score := range scores {\n        fmt.Println(index, score)\n    }\n}",
        practice: "Create a slice of four scores, append another score, and calculate the total.",
        reference: "https://go.dev/tour/moretypes/7",
        referenceTitle: "Slices"
      },
      {
        title: "Maps and structs",
        description: "Associate keys with values and define records with named fields.",
        content: ["A map stores values by key. Use the two-result lookup form when you need to know whether a key was present.", "A struct groups named fields into a new type. Composite literals make it clear which values initialize each field."],
        code: "package main\n\nimport \"fmt\"\n\ntype Lesson struct {\n    Title string\n    Done  bool\n}\n\nfunc main() {\n    lessons := map[string]Lesson{\n        \"go\": {Title: \"Maps and structs\", Done: true},\n    }\n    lesson, ok := lessons[\"go\"]\n    fmt.Println(ok, lesson.Title)\n}",
        practice: "Define a StudySession struct and store several sessions in a slice.",
        reference: "https://go.dev/tour/moretypes/19",
        referenceTitle: "Maps"
      },
      {
        title: "Methods and interfaces",
        description: "Attach behavior to types and describe behavior with interfaces.",
        content: ["A method is a function with a receiver. A pointer receiver can update the value it points to and avoids copying a larger struct.", "An interface describes a set of methods. A type satisfies an interface by implementing those methods; it does not need an explicit declaration."],
        code: "package main\n\nimport \"fmt\"\n\ntype Counter struct{ Value int }\n\nfunc (c *Counter) Add(amount int) {\n    c.Value += amount\n}\n\ntype Adder interface{ Add(int) }\n\nfunc main() {\n    counter := Counter{}\n    var item Adder = &counter\n    item.Add(2)\n    fmt.Println(counter.Value)\n}",
        practice: "Add a Describe method to a custom type and call it through an interface.",
        reference: "https://go.dev/tour/methods/9",
        referenceTitle: "Methods and interfaces"
      },
      {
        title: "Pointers and errors",
        description: "Use pointers to share an address and return errors for expected failures.",
        content: ["A pointer stores the address of a value. The & operator takes an address and * accesses the value at that address; Go does not allow pointer arithmetic.", "Go commonly returns errors as explicit values. Check an error before using the result, and add context when passing a failure to a caller."],
        code: "package main\n\nimport (\n    \"errors\"\n    \"fmt\"\n)\n\nfunc divide(total, count int) (int, error) {\n    if count == 0 {\n        return 0, errors.New(\"count must not be zero\")\n    }\n    return total / count, nil\n}\n\nfunc main() {\n    average, err := divide(12, 3)\n    if err != nil {\n        fmt.Println(err)\n        return\n    }\n    fmt.Println(average)\n}",
        practice: "Make divide reject a negative count and check its error at the call site.",
        reference: "https://go.dev/blog/error-handling-and-go",
        referenceTitle: "Error handling and Go"
      },
      {
        title: "Packages and reusable code",
        description: "Split related code into packages and control what other packages can use.",
        content: ["A package groups Go source files in one directory. A name that begins with an uppercase letter is exported and can be used from another package.", "A module's go.mod file declares its module path and dependencies. Keep package responsibilities focused and avoid import cycles."],
        code: "module example.com/study\n\ngo 1.22",
        practice: "Move a helper into a package named lessons and call its exported function from main.",
        reference: "https://go.dev/doc/modules/layout",
        referenceTitle: "Module layout"
      },
      {
        title: "Generics",
        description: "Write reusable functions and types with compile-time type parameters.",
        content: ["Type parameters let a function or type work with several concrete types while preserving static checks. A constraint describes the operations permitted for a type parameter.", "Use generics when the same logic genuinely applies to multiple types. Interfaces remain useful when code depends on behavior rather than a family of values."],
        code: "package main\n\nimport \"fmt\"\n\nfunc First[T any](items []T) (T, bool) {\n    if len(items) == 0 {\n        var zero T\n        return zero, false\n    }\n    return items[0], true\n}\n\nfunc main() {\n    lesson, ok := First([]string{\"Types\", \"Functions\"})\n    fmt.Println(lesson, ok)\n}",
        practice: "Write a generic function that returns the last item and whether the slice was non-empty.",
        reference: "https://go.dev/doc/tutorial/generics",
        referenceTitle: "Getting started with generics"
      },
      {
        title: "Testing Go code",
        description: "Write repeatable tests with the testing package and go test.",
        content: ["Go's testing package discovers functions named TestXxx in files ending with _test.go. A test receives *testing.T and uses methods such as Errorf to report failures.", "Run go test ./... to test packages in a module. Tests help protect behavior as code changes."],
        code: "package lessons\n\nimport \"testing\"\n\nfunc Double(value int) int { return value * 2 }\n\nfunc TestDouble(t *testing.T) {\n    if got := Double(4); got != 8 {\n        t.Errorf(\"Double(4) = %d, want 8\", got)\n    }\n}",
        practice: "Add tests for zero and a negative input, then run go test ./...",
        reference: "https://go.dev/doc/tutorial/add-a-test",
        referenceTitle: "Add a test"
      },
      {
        title: "Goroutines and channels",
        description: "Run work concurrently and pass results between goroutines.",
        content: ["A goroutine is a lightweight concurrent function started with the go keyword. A channel can send typed values between goroutines and synchronize their work.", "Keep ownership and shutdown behavior clear. Use buffered channels only when their capacity is part of the design, and avoid starting work that can never finish."],
        code: "package main\n\nimport \"fmt\"\n\nfunc main() {\n    result := make(chan string)\n    go func() { result <- \"done\" }()\n    fmt.Println(<-result)\n}",
        practice: "Start two goroutines that send different messages, then receive and print both.",
        reference: "https://go.dev/tour/concurrency/1",
        referenceTitle: "Goroutines"
      },
      {
        title: "Build a small Go command-line project",
        description: "Combine structs, functions, errors, and tests in a simple tracker.",
        content: ["A small study tracker can store sessions in a slice, use functions to add and summarize them, and reject invalid durations with errors.", "Keep the program easy to test by separating calculations from terminal input and output. Use gofmt and go test as part of each iteration."],
        code: "package main\n\nimport \"fmt\"\n\ntype Session struct {\n    Topic   string\n    Minutes int\n}\n\nfunc totalMinutes(sessions []Session) int {\n    total := 0\n    for _, session := range sessions {\n        total += session.Minutes\n    }\n    return total\n}\n\nfunc main() {\n    sessions := []Session{{Topic: \"Go\", Minutes: 25}}\n    fmt.Println(totalMinutes(sessions))\n}",
        practice: "Add sessions, validate their minutes, and test the total with multiple entries.",
        reference: "https://go.dev/doc/tutorial/create-module",
        referenceTitle: "Create a Go module"
      }
    ]
  },
  typescript: {
    name: "TypeScript", badge: "TS", className: "typescript-icon", level: "Beginner", duration: "14 lessons",
    cardDescription: "Add static types to JavaScript and build safer applications.",
    description: "Learn TypeScript's type system, functions, objects, modules, and browser APIs by adding types to familiar JavaScript patterns.",
    lessons: [
      {
        title: "Set up TypeScript",
        description: "Install the compiler and check JavaScript with TypeScript tooling.",
        content: ["TypeScript adds a static type checker to JavaScript. The TypeScript compiler, tsc, checks source files and can emit JavaScript for a chosen runtime.", "Start a project with npm and install TypeScript as a development dependency. Keeping tooling in the project makes builds reproducible."],
        code: "npm init -y\nnpm install --save-dev typescript\nnpx tsc --init",
        practice: "Create a TypeScript project and inspect its tsconfig.json settings.",
        reference: "https://www.typescriptlang.org/download/",
        referenceTitle: "Download TypeScript"
      },
      {
        title: "Type annotations and inference",
        description: "Annotate values when useful and let TypeScript infer clear types.",
        content: ["A type annotation describes the values a variable can hold. TypeScript also infers types from initial values and expressions, so annotations are most useful at boundaries or where they clarify intent.", "Type checking happens before JavaScript runs. The emitted JavaScript does not contain TypeScript's type annotations."],
        code: "let learner: string = \"Ada\";\nlet lessonsDone = 3;\nconst ready: boolean = true;\n\nconsole.log(learner, lessonsDone, ready);",
        practice: "Add useful types to a course name, a lesson count, and a completion flag.",
        reference: "https://www.typescriptlang.org/docs/handbook/2/everyday-types.html",
        referenceTitle: "Everyday types"
      },
      {
        title: "Primitive types and arrays",
        description: "Represent common values and describe arrays of a specific element type.",
        content: ["TypeScript uses JavaScript values with types such as string, number, and boolean. Arrays can be written as number[] or Array<number>.", "Use unknown when a value's type is not yet known, then narrow it before use. Avoid any when possible because it disables checking for that value."],
        code: "const scores: number[] = [8, 10, 7];\nconst labels: Array<string> = [\"read\", \"practice\"];\n\nscores.push(9);\nconsole.log(scores, labels);",
        practice: "Create a typed array of lesson durations and calculate the total.",
        reference: "https://www.typescriptlang.org/docs/handbook/2/everyday-types.html#arrays",
        referenceTitle: "Arrays"
      },
      {
        title: "Union types and narrowing",
        description: "Allow a value to have alternatives and check which one it is before use.",
        content: ["A union type uses | to describe values that may be one of several types. A value must be valid for every operation performed on it.", "Narrowing uses checks such as typeof, equality, or an in-operator to establish which variant is present. TypeScript follows those checks through the relevant code branch."],
        code: "function formatId(id: string | number): string {\n  if (typeof id === \"number\") {\n    return `#${id}`;\n  }\n  return id.toUpperCase();\n}\n\nconsole.log(formatId(12));",
        practice: "Write a function that accepts a string or number and returns a readable label.",
        reference: "https://www.typescriptlang.org/docs/handbook/2/narrowing.html",
        referenceTitle: "Narrowing"
      },
      {
        title: "Functions and parameter types",
        description: "Type function inputs and outputs, including optional parameters.",
        content: ["Function parameter annotations define what callers may pass. TypeScript can infer a return type, though an explicit return annotation can make a public function easier to understand.", "Optional parameters use ? and must come after required parameters. Default values also make a parameter optional to callers."],
        code: "function minutesToSeconds(minutes: number): number {\n  return minutes * 60;\n}\n\nfunction greet(name: string, punctuation = \"!\"): string {\n  return `Hello, ${name}${punctuation}`;\n}\n\nconsole.log(minutesToSeconds(5), greet(\"Ada\"));",
        practice: "Create a typed function that converts Celsius to Fahrenheit.",
        reference: "https://www.typescriptlang.org/docs/handbook/2/functions.html",
        referenceTitle: "More on functions"
      },
      {
        title: "Object types and type aliases",
        description: "Describe object shapes and reuse them with a named type alias.",
        content: ["An object type lists the properties an object is expected to have. Type aliases give that shape a descriptive name that can be reused.", "Optional properties use ?. TypeScript checks that required fields exist and that each property has a compatible value."],
        code: "type Lesson = {\n  title: string;\n  minutes: number;\n  completed?: boolean;\n};\n\nconst firstLesson: Lesson = {\n  title: \"Object types\",\n  minutes: 8\n};\n\nconsole.log(firstLesson.title);",
        practice: "Define a StudySession type and create a value with a topic and duration.",
        reference: "https://www.typescriptlang.org/docs/handbook/2/objects.html",
        referenceTitle: "Object types"
      },
      {
        title: "Interfaces and structural typing",
        description: "Describe reusable object contracts and understand compatible shapes.",
        content: ["An interface describes the properties and methods an object should provide. Classes and object literals can satisfy an interface by having the required shape.", "TypeScript uses structural typing: compatibility is based on members rather than an explicit implements relationship in every assignment."],
        code: "interface Printable {\n  title: string;\n  print(): string;\n}\n\nconst lesson: Printable = {\n  title: \"Interfaces\",\n  print() {\n    return `Lesson: ${this.title}`;\n  }\n};\n\nconsole.log(lesson.print());",
        practice: "Create a ReadingItem interface and an object that satisfies it.",
        reference: "https://www.typescriptlang.org/docs/handbook/2/objects.html#interface",
        referenceTitle: "Interface types"
      },
      {
        title: "Generics",
        description: "Preserve relationships between input and output types with type parameters.",
        content: ["A generic function uses a type parameter to connect its input and output types. The compiler can infer the type argument from the values passed to the function.", "Use generics when an implementation works across different types without losing the information about those types."],
        code: "function first<T>(items: T[]): T | undefined {\n  return items[0];\n}\n\nconst title = first([\"Types\", \"Functions\"]);\nconst score = first([8, 10, 7]);\nconsole.log(title, score);",
        practice: "Write a generic function that returns the last item of an array, if present.",
        reference: "https://www.typescriptlang.org/docs/handbook/2/generics.html",
        referenceTitle: "Generics"
      },
      {
        title: "Classes and access modifiers",
        description: "Model instances with typed fields, constructors, and methods.",
        content: ["A class defines a constructor and methods for its instances. TypeScript checks property types and constructor arguments before JavaScript is emitted.", "Use public, protected, and private with care. Prefer simple object types when an instance does not need class behavior such as inheritance or encapsulated methods."],
        code: "class Counter {\n  private value = 0;\n\n  add(amount: number): void {\n    this.value += amount;\n  }\n\n  current(): number {\n    return this.value;\n  }\n}\n\nconst counter = new Counter();\ncounter.add(2);\nconsole.log(counter.current());",
        practice: "Create a Book class with a title and a method that returns a short description.",
        reference: "https://www.typescriptlang.org/docs/handbook/2/classes.html",
        referenceTitle: "Classes"
      },
      {
        title: "Modules and imports",
        description: "Split code into files and make dependencies explicit with imports and exports.",
        content: ["An exported declaration can be imported from another module. Modules keep related code together and make dependencies explicit.", "The module setting in tsconfig.json affects how TypeScript resolves and emits imports. Use a configuration that matches the runtime or bundler used by the project."],
        code: "// lessons.ts\nexport function minutesToSeconds(minutes: number): number {\n  return minutes * 60;\n}\n\n// app.ts\nimport { minutesToSeconds } from \"./lessons\";\nconsole.log(minutesToSeconds(5));",
        practice: "Move a helper function into its own file, export it, and import it from the entry point.",
        reference: "https://www.typescriptlang.org/docs/handbook/2/modules.html",
        referenceTitle: "Modules"
      },
      {
        title: "Promises and async functions",
        description: "Type asynchronous results and handle failures with async and await.",
        content: ["A Promise<T> represents a value that will be available later. An async function returns a Promise, and await reads its fulfilled value inside the function.", "Use try and catch when an asynchronous operation can fail. The type checker helps track the values returned by each step."],
        code: "async function loadTitle(): Promise<string> {\n  return \"TypeScript basics\";\n}\n\nasync function main(): Promise<void> {\n  const title = await loadTitle();\n  console.log(title);\n}\n\nmain();",
        practice: "Write an async function that returns a list of lesson titles and print the result.",
        reference: "https://www.typescriptlang.org/docs/handbook/2/everyday-types.html#promises",
        referenceTitle: "Promises"
      },
      {
        title: "Type the browser DOM",
        description: "Use browser API types and handle elements that might not exist.",
        content: ["TypeScript includes declarations for browser APIs. A querySelector call may return null, so check the result before using an element.", "DOM types help catch misspelled properties and incompatible values, but they do not replace runtime checks for missing elements or user input."],
        code: "const heading = document.querySelector(\"#page-title\");\n\nif (heading instanceof HTMLElement) {\n  heading.textContent = \"Ready to learn\";\n}",
        practice: "Select a button by id, check that it exists, and update its text.",
        reference: "https://www.typescriptlang.org/docs/handbook/dom-manipulation.html",
        referenceTitle: "DOM manipulation"
      },
      {
        title: "Configure a TypeScript project",
        description: "Use tsconfig settings and compiler checks to keep a project consistent.",
        content: ["A tsconfig.json file defines the files and compiler options for a TypeScript project. Strict checking enables a group of useful safeguards for new projects.", "Run tsc --noEmit to check types without writing output. Keep generated files and source files organized according to the project's build setup."],
        code: "{\n  \"compilerOptions\": {\n    \"target\": \"ES2022\",\n    \"module\": \"ESNext\",\n    \"strict\": true,\n    \"noEmit\": true\n  },\n  \"include\": [\"src\"]\n}",
        practice: "Enable strict checking and fix one type error instead of suppressing it.",
        reference: "https://www.typescriptlang.org/tsconfig/",
        referenceTitle: "TSConfig reference"
      },
      {
        title: "Build a small TypeScript project",
        description: "Combine typed data, functions, and modules in a study-session tracker.",
        content: ["A small tracker can use a StudySession type, a function to validate entries, and a summary function to total minutes. Keep calculations separate from DOM updates or file operations.", "Use strict type checking, add a few tests for boundary cases, and compile the project after each meaningful change."],
        code: "type StudySession = { topic: string; minutes: number };\n\nfunction totalMinutes(sessions: StudySession[]): number {\n  return sessions.reduce((total, session) => total + session.minutes, 0);\n}\n\nconst sessions: StudySession[] = [\n  { topic: \"TypeScript\", minutes: 25 },\n  { topic: \"Types\", minutes: 15 }\n];\n\nconsole.log(totalMinutes(sessions));",
        practice: "Add validation for non-positive durations and write tests for the total.",
        reference: "https://www.typescriptlang.org/docs/handbook/intro.html",
        referenceTitle: "The TypeScript Handbook"
      }
    ]
  }
});

function renderHome() {
  const search = document.querySelector("#language-search");
  const cards = [...document.querySelectorAll("[data-language-card]")];
  const empty = document.querySelector("#empty-search");
  const progress = readProgress();
  const pythonLessons = courses.python.lessons.length;
  const completedLessons = new Set(
    (Array.isArray(progress.python) ? progress.python : [])
      .filter((index) => Number.isInteger(index) && index >= 0 && index < pythonLessons)
  );
  const done = completedLessons.size;
  const percent = Math.round(done / pythonLessons * 100);
  const nextIndex = courses.python.lessons.findIndex((_, index) => !completedLessons.has(index));
  const nextLesson = nextIndex === -1 ? null : getLessonDetails(courses.python.lessons[nextIndex]);
  document.querySelector("#home-progress-label").innerHTML = `${percent}% <small>complete</small>`;
  document.querySelector("#home-progress-bar").style.width = `${percent}%`;
  document.querySelector("#streak-count").textContent = done ? "1 day streak" : "0 day streak";
  document.querySelector(".python-progress").style.width = `${percent}%`;
  document.querySelector('[data-language-card="python"] .card-meta > span').textContent = courses.python.duration;
  document.querySelector("#continue-lesson-label").textContent = nextLesson ? `Lesson ${nextIndex + 1} · ${nextLesson.title}` : "All lessons completed";
  document.querySelector("#home-next-lesson").textContent = nextLesson ? nextLesson.title : "You finished this path";
  document.querySelector("#home-next-meta").textContent = nextLesson ? `${nextIndex === 0 ? 6 : 8} min · Beginner` : "Well done";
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
  const localization = simplifiedChineseCourses[key];
  const savedLocale = localStorage.getItem("study-locale");
  const isChinese = Boolean(localization)
    && (savedLocale ? savedLocale === "zh-CN" : navigator.language.toLowerCase().startsWith("zh"));
  const copy = isChinese
    ? {
        back: "所有课程",
        path: "你的学习路径",
        fundamentals: "基础知识",
        level: course.level === "Beginner" ? "初学者" : "中级",
        pace: "按自己的节奏学习",
        lessons: "课程目录",
        completed: "节已完成",
        progress: "学习进度",
        courseCompleted: "课程完成度",
        start: "从第一课开始，每一步都算数。",
        lesson: "第",
        example: "示例",
        tryIt: "自己动手试试",
        editCode: "编辑代码示例",
        copyCode: "复制代码",
        codeCopied: "代码已复制。",
        copyFailed: "无法自动复制，请选中代码并手动复制。",
        resetCode: "重置",
        runCode: "运行代码",
        output: "运行结果",
        runNotice: "编辑示例后，可以复制代码到本地编译器或解释器中运行。",
        runWarning: "避免无限循环；此预览无法中断正在执行的同步代码。",
        reference: "参考资料：",
        markDone: "标记为已完成",
        markNotDone: "标记为未完成",
        minutes: "分钟",
        localeButton: "English",
        localeLabel: "Switch to English"
      }
    : {
        back: "All languages",
        path: "YOUR LEARNING PATH",
        fundamentals: "fundamentals.",
        level: course.level,
        pace: "Learn at your pace",
        lessons: "Your lessons",
        completed: "complete",
        progress: "Your progress",
        courseCompleted: "Course completed",
        start: "Start with lesson one. Every small step counts.",
        lesson: "LESSON ",
        example: "Example",
        tryIt: "Try it yourself",
        editCode: "Edit code example",
        copyCode: "Copy code",
        codeCopied: "Code copied.",
        copyFailed: "Copy was blocked. Select the code and copy it manually.",
        resetCode: "Reset",
        runCode: "Run code",
        output: "Output",
        runNotice: "Edit this example, then copy it into your local compiler or interpreter to run it.",
        runWarning: "Avoid infinite loops; this preview cannot interrupt synchronous code.",
        reference: "Reference: ",
        markDone: "Mark lesson complete",
        markNotDone: "Mark as not done",
        minutes: "min",
        localeButton: "简体中文",
        localeLabel: "切换到简体中文"
      };
  let languageToggle = document.querySelector("#language-toggle");
  if (!languageToggle && localization) {
    languageToggle = document.createElement("button");
    languageToggle.className = "locale-toggle";
    languageToggle.id = "language-toggle";
    languageToggle.type = "button";
    document.querySelector(".topbar-actions").insertBefore(
      languageToggle,
      document.querySelector("#theme-toggle")
    );
  }
  if (languageToggle && localization) {
    languageToggle.textContent = copy.localeButton;
    languageToggle.setAttribute("aria-label", copy.localeLabel);
    languageToggle.onclick = () => {
      localStorage.setItem("study-locale", isChinese ? "en" : "zh-CN");
      renderLanguage();
    };
    document.documentElement.lang = isChinese ? "zh-CN" : "en";
    document.querySelector(".sidebar > .sidebar-label").textContent = isChinese ? "工作区" : "Workspace";
    document.querySelector(".language-label").textContent = isChinese ? "学习路径" : "Your languages";
    document.querySelectorAll(".side-nav:not(.language-nav) .nav-link").forEach((link, index) => {
      link.lastChild.textContent = isChinese
        ? ["概览", "探索主题", "我的学习"][index]
        : ["Overview", "Explore topics", "My learning"][index];
    });
    document.querySelector(".side-nav:not(.language-nav)").setAttribute("aria-label", isChinese ? "主导航" : "Main navigation");
    document.querySelector(".language-nav").setAttribute("aria-label", isChinese ? "学习路径" : "Study paths");
    document.querySelector(".profile-link strong").textContent = isChinese ? "我的学习空间" : "My study space";
    document.querySelector(".profile-link small").textContent = isChinese ? "按自己的节奏学习" : "Learning at my pace";
    document.querySelector(".breadcrumb a").textContent = isChinese ? "工作区" : "Workspace";
    document.querySelector("#theme-toggle").setAttribute("aria-label", isChinese ? "切换显示主题" : "Toggle color theme");
    document.querySelector("#menu-toggle").setAttribute("aria-label", isChinese ? "打开导航" : "Open navigation");
  }
  const courseDescription = isChinese ? localization.description : course.description;
  document.title = isChinese ? `${course.name} — 学习` : `${course.name} — Study`;
  const savedProgress = readProgress()[key];
  const doneIds = new Set(Array.isArray(savedProgress) ? savedProgress : []);
  const completedCount = doneIds.size;
  const percent = Math.round(completedCount / course.lessons.length * 100);
  const lessonRows = course.lessons.map((lesson, index) => {
    const baseLesson = getLessonDetails(lesson);
    const { title, description } = isChinese ? { ...baseLesson, ...localization.lessons[index] } : baseLesson;
    return `
      <button class="lesson-item ${index === 0 ? "selected" : ""} ${doneIds.has(index) ? "completed" : ""}" type="button" data-lesson="${index}" aria-pressed="${doneIds.has(index)}">
        <span class="lesson-number">${doneIds.has(index) ? "✓" : String(index + 1).padStart(2, "0")}</span>
        <span class="lesson-info"><strong>${title}</strong><small>${description}</small></span>
        <span class="lesson-time">${index === 0 ? "6" : "8"} ${copy.minutes}</span>
      </button>`;
  }).join("");
  document.querySelector("#app-main").innerHTML = `
    <div class="detail-layout">
      <section class="detail-main">
        <a class="detail-back" href="../index.html"><span>←</span> ${copy.back}</a>
        <section class="detail-hero">
          <span class="course-icon ${course.className}">${course.badge}</span>
          <p class="eyebrow"><span class="eyebrow-line"></span>${copy.path}</p>
          <h1>${course.name}<br>${copy.fundamentals}</h1>
          <p>${courseDescription}</p>
          <div class="detail-meta"><span>${isChinese ? `${course.lessons.length} 节课` : course.duration}</span><span>${copy.level}</span><span>${copy.pace}</span></div>
        </section>
        <section class="lesson-list" aria-labelledby="lesson-heading">
          <div class="lesson-list-heading"><h2 id="lesson-heading">${copy.lessons}</h2><span>${isChinese ? `${completedCount} / ${course.lessons.length} ${copy.completed}` : `${completedCount} of ${course.lessons.length} ${copy.completed}`}</span></div>
          <div id="lesson-items">${lessonRows}</div>
          <article class="lesson-content" id="lesson-content" aria-live="polite"></article>
        </section>
      </section>
      <aside class="detail-sidebar">
        <h3>${copy.progress}</h3>
        <div class="detail-progress-copy"><span>${copy.courseCompleted}</span><strong id="course-percent">${percent}%</strong></div>
        <div class="progress-track"><span id="course-progress-bar" style="width:${percent}%"></span></div>
        <p id="course-progress-note">${completedCount === 0 ? copy.start : isChinese ? `已完成 ${completedCount} 节课，继续保持！` : `${completedCount} lesson${completedCount === 1 ? "" : "s"} completed. Keep your momentum going.`}</p>
      </aside>
    </div>`;
  const lessonContent = document.querySelector("#lesson-content");
  const showLesson = (index) => {
    const baseLesson = getLessonDetails(course.lessons[index]);
    const { title, content, code, practice, reference, referenceTitle } = isChinese
      ? { ...baseLesson, ...localization.lessons[index] }
      : baseLesson;
    const explanation = (content || []).map((paragraph) => `<p>${paragraph}</p>`).join("");
    const canRunInBrowser = key === "javascript" && !/^\s*(?:import|export)\b/m.test(code);
    const codePanel = `<section class="lesson-example" aria-label="${copy.example}">
      <div class="lesson-example-heading"><h3>${copy.example}</h3><div class="lesson-example-actions">
        ${canRunInBrowser ? `<button class="example-action run-example" type="button">${copy.runCode}</button>` : ""}
        <button class="example-action copy-example" type="button">${copy.copyCode}</button>
        <button class="example-action reset-example" type="button">${copy.resetCode}</button>
      </div></div>
      <textarea class="lesson-editor" aria-label="${copy.editCode}" spellcheck="false" rows="${Math.min(Math.max(code.split("\n").length, 4), 14)}"></textarea>
      ${canRunInBrowser ? `<div class="playground-output"><h4>${copy.output}</h4><div class="playground-frame-slot"></div><p class="playground-note">${copy.runWarning}</p></div>` : `<p class="playground-note">${copy.runNotice}</p>`}
      <p class="example-status" aria-live="polite"></p>
    </section>`;
    const practiceSection = practice ? `<div class="lesson-practice"><h3>${copy.tryIt}</h3><p>${practice}</p></div>` : "";
    const referenceLink = reference ? `<a class="text-link lesson-reference" href="${reference}" target="_blank" rel="noopener noreferrer">${copy.reference}${referenceTitle} <span>↗</span></a>` : "";
    lessonContent.innerHTML = `<p class="eyebrow"><span class="eyebrow-line"></span>${copy.lesson}${String(index + 1).padStart(2, "0")}${isChinese ? "课" : ""}</p><h2>${title}</h2>${explanation}${codePanel}${practiceSection}${referenceLink}<button class="button button-dark lesson-complete" id="lesson-complete" type="button">${doneIds.has(index) ? copy.markNotDone : copy.markDone} <span>→</span></button>`;
    const editor = lessonContent.querySelector(".lesson-editor");
    const status = lessonContent.querySelector(".example-status");
    editor.value = code;
    lessonContent.querySelector(".copy-example").addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(editor.value);
        status.textContent = copy.codeCopied;
      } catch {
        status.textContent = copy.copyFailed;
      }
    });
    lessonContent.querySelector(".reset-example").addEventListener("click", () => {
      editor.value = code;
      status.textContent = "";
      lessonContent.querySelector(".playground-frame-slot")?.replaceChildren();
    });
    lessonContent.querySelector(".run-example")?.addEventListener("click", () => {
      const frame = document.createElement("iframe");
      frame.className = "playground-frame";
      frame.title = copy.output;
      frame.setAttribute("sandbox", "allow-scripts");
      const source = JSON.stringify(editor.value).replace(/</g, "\\u003c");
      frame.srcdoc = `<!doctype html>
        <meta charset="utf-8">
        <meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'unsafe-inline' 'unsafe-eval'; style-src 'unsafe-inline'; connect-src 'none'; form-action 'none'">
        <style>body{font:14px sans-serif;color:#26332b;margin:12px}button,input{font:inherit;margin:4px;padding:5px}pre{white-space:pre-wrap}</style>
        <pre id="run-output">Running example…</pre>
        <h2 id="page-title">JavaScript example</h2>
        <button id="start-button" type="button">Start</button>
        <form id="study-form"><input name="topic" value="JavaScript"><button type="submit">Save topic</button></form>
        <script>
          const output = document.getElementById("run-output");
          const lines = [];
          const display = (value) => typeof value === "string" ? value : String(value);
          const capture = (...values) => {
            lines.push(values.map(display).join(" "));
            output.textContent = lines.join("\\n");
          };
          console.log = capture;
          console.warn = capture;
          console.error = capture;
          try {
            const result = eval(${source});
            if (result && typeof result.then === "function") result.catch(capture);
            if (lines.length === 0) output.textContent = "Code ran with no console output.";
          } catch (error) {
            capture(error.name + ": " + error.message);
          }
        </script>`;
      const slot = lessonContent.querySelector(".playground-frame-slot");
      slot.replaceChildren(frame);
      status.textContent = "";
    });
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
    const isChinese = document.documentElement.lang === "zh-CN";
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute("aria-label", isChinese
      ? isOpen ? "关闭导航" : "打开导航"
      : isOpen ? "Close navigation" : "Open navigation");
  });
  if (document.body.dataset.page === "home") renderHome();
  if (document.body.dataset.page === "language") renderLanguage();
  if (document.body.dataset.page === "topics") renderTopics();
}

initialize();
