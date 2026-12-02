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
  chinese: {
    name: "Chinese", badge: "中", className: "chinese-icon", level: "Beginner", duration: "16 lessons",
    description: "Start learning Mandarin with simplified characters, pinyin, tones, useful sentence patterns, and everyday conversation.",
    lessons: [
      {
        title: "Pinyin and the four tones",
        description: "Read Mandarin pronunciation with pinyin and hear how tone changes a syllable's meaning.",
        content: ["Hanyu Pinyin writes Mandarin sounds with the Roman alphabet and tone marks. Mandarin has four main tones plus a neutral tone; the pitch contour is part of the word, not decoration.", "Practice each syllable slowly before combining it with others. The same consonant and vowel can represent different words when the tone changes."],
        code: "mā 妈 — mother\nmá 麻 — hemp\nmǎ 马 — horse\nmà 骂 — scold",
        practice: "Say the four syllables aloud in order, then repeat them in reverse without dropping the tone.",
        reference: "https://resources.allsetlearning.com/chinese/pronunciation/Pinyin_chart",
        referenceTitle: "Pinyin chart"
      },
      {
        title: "First greetings",
        description: "Use a few common phrases to greet someone and say goodbye.",
        content: ["你好 (nǐ hǎo) is a common greeting. 谢谢 (xièxie) means thank you, and 不客气 (bú kèqi) is a natural reply meaning you're welcome.", "再见 (zàijiàn) is a common way to say goodbye. Keep the tones in the pinyin as a pronunciation guide while you learn the characters."],
        code: "你好！ Nǐ hǎo! — Hello!\n谢谢。 Xièxie. — Thank you.\n不客气。 Bú kèqi. — You're welcome.\n再见！ Zàijiàn! — Goodbye!",
        practice: "Read each phrase aloud and make a short greeting-and-goodbye exchange.",
        reference: "https://resources.allsetlearning.com/chinese/grammar/Main_Page",
        referenceTitle: "Chinese Grammar Wiki"
      },
      {
        title: "Pronouns and people",
        description: "Learn basic personal pronouns and make simple statements about people.",
        content: ["我 (wǒ) means I or me, and 你 (nǐ) means you. 他 (tā) and 她 (tā) sound the same but are written with different characters for he and she.", "我们 (wǒmen) means we or us. In everyday conversation, Chinese often leaves out a pronoun when the context already makes the subject clear."],
        code: "我 wǒ — I, me\n你 nǐ — you\n他 tā — he\n她 tā — she\n我们 wǒmen — we, us",
        practice: "Introduce yourself with 我 and address a listener with 你 in two short sentences.",
        reference: "https://resources.allsetlearning.com/chinese/grammar/Main_Page",
        referenceTitle: "Chinese Grammar Wiki"
      },
      {
        title: "Build a basic sentence",
        description: "Use a simple subject-verb-object order and the verb 是 (shì).",
        content: ["A common basic Chinese sentence follows subject, verb, then object, similar to English. 是 (shì) links a subject to a noun or identity, such as a role or nationality.", "Chinese does not change verbs for person or number. Time and context help show when something happens."],
        code: "我是学生。\nWǒ shì xuésheng.\nI am a student.\n\n她是老师。\nTā shì lǎoshī.\nShe is a teacher.",
        practice: "Replace 学生 (student) with a role that describes you and say the sentence aloud.",
        reference: "https://resources.allsetlearning.com/chinese/grammar/Main_Page",
        referenceTitle: "Chinese Grammar Wiki"
      },
      {
        title: "Ask yes-or-no questions with 吗",
        description: "Turn a statement into a simple yes-or-no question.",
        content: ["Place 吗 (ma) at the end of a statement to ask a yes-or-no question. The word order stays the same, and the question mark shows the sentence's intonation in writing.", "Answer with 是 (shì) or 不是 (bú shì) when the question uses 是. In natural conversation, a short repeated verb can also answer a question."],
        code: "你是学生吗？\nNǐ shì xuésheng ma?\nAre you a student?\n\n是，我是。\nShì, wǒ shì.\nYes, I am.",
        practice: "Change the statement 你是老师 into a question with 吗, then answer both yes and no.",
        reference: "https://resources.allsetlearning.com/chinese/grammar/Main_Page",
        referenceTitle: "Chinese Grammar Wiki"
      },
      {
        title: "Say no with 不 and 没",
        description: "Use 不 and 没 to negate different kinds of statements.",
        content: ["不 (bù) commonly negates habits, preferences, and present or future statements. Before a fourth-tone syllable, 不 is usually pronounced bú, as in 不是 (bú shì).", "没 (méi) commonly negates 有 (yǒu, to have) and actions that have not happened. Learn the phrase in context because the choice of negation depends on meaning."],
        code: "我不是老师。\nWǒ bú shì lǎoshī.\nI am not a teacher.\n\n我没有书。\nWǒ méiyǒu shū.\nI don't have a book.",
        practice: "Make one sentence with 不 about something you do not like and one with 没有 about something you do not have.",
        reference: "https://resources.allsetlearning.com/chinese/grammar/Main_Page",
        referenceTitle: "Chinese Grammar Wiki"
      },
      {
        title: "Count from one to ten",
        description: "Learn the first Mandarin numbers and combine them to count higher.",
        content: ["Mandarin numbers from one through ten are useful for counting, prices, dates, and phone numbers. Pay special attention to the tones of 四 (sì) and 十 (shí).", "Numbers combine predictably: 十一 is eleven, 二十 is twenty, and 二十三 is twenty-three. For two items before a measure word, 两 (liǎng) is often used instead of 二 (èr)."],
        code: "一 yī — 1     六 liù — 6\n二 èr — 2     七 qī — 7\n三 sān — 3     八 bā — 8\n四 sì — 4     九 jiǔ — 9\n五 wǔ — 5     十 shí — 10",
        practice: "Count from one to ten forward and backward, then say 11, 20, and 23.",
        reference: "https://resources.allsetlearning.com/chinese/grammar/Main_Page",
        referenceTitle: "Chinese Grammar Wiki"
      },
      {
        title: "Use measure words",
        description: "Place a measure word between a number and a noun.",
        content: ["A number usually does not go directly before a noun in Mandarin. A measure word comes between them; 个 (gè) is a common general measure word.", "Many nouns use a more specific measure word. For example, 本 (běn) is commonly used for bound books, as in 两本书 (liǎng běn shū), two books."],
        code: "一个人\nyí ge rén\none person\n\n两本书\nliǎng běn shū\ntwo books",
        practice: "Say 'three people' with 个 and 'two books' with 本.",
        reference: "https://resources.allsetlearning.com/chinese/grammar/Main_Page",
        referenceTitle: "Chinese Grammar Wiki"
      },
      {
        title: "Show possession with 的",
        description: "Use 的 (de) to connect a person or pronoun to something they have.",
        content: ["的 (de) often connects a possessor to a noun, similar to 'my' or an apostrophe-s in English. 我的书 (wǒ de shū) means my book.", "With close family relationships, 的 is often omitted in everyday speech, so both 我的妈妈 and 我妈妈 can be understood as my mother."],
        code: "我的名字\nwǒ de míngzi\nmy name\n\n这是我的书。\nZhè shì wǒ de shū.\nThis is my book.",
        practice: "Use 的 to say 'my friend' and 'your name'.",
        reference: "https://resources.allsetlearning.com/chinese/grammar/Main_Page",
        referenceTitle: "Chinese Grammar Wiki"
      },
      {
        title: "Ask questions with question words",
        description: "Use 什么, 谁, and 哪儿 to ask for specific information.",
        content: ["Question words usually stay where the answer would appear in the sentence. 什么 (shénme) means what, 谁 (shéi) means who, and 哪儿 (nǎr) means where.", "Unlike English, Mandarin usually does not move a question word to the start of the sentence. Listen for the word and use context to understand what information is being requested."],
        code: "你叫什么名字？\nNǐ jiào shénme míngzi?\nWhat is your name?\n\n你去哪儿？\nNǐ qù nǎr?\nWhere are you going?",
        practice: "Ask what someone's name is and where they are going using the question words.",
        reference: "https://resources.allsetlearning.com/chinese/grammar/Main_Page",
        referenceTitle: "Chinese Grammar Wiki"
      },
      {
        title: "Talk about dates and time",
        description: "Use common words for today, weekdays, and clock time.",
        content: ["今天 (jīntiān) means today, 明天 (míngtiān) means tomorrow, and 星期 (xīngqī) is used with a number for the days of the week.", "Chinese commonly states larger time units before smaller ones: year, month, day, then hour and minute. Context and time words help place an event."],
        code: "今天星期二。\nJīntiān xīngqī'èr.\nToday is Tuesday.\n\n现在三点。\nXiànzài sān diǎn.\nIt is three o'clock.",
        practice: "Say what day it is today and choose a time for a study session.",
        reference: "https://resources.allsetlearning.com/chinese/grammar/Main_Page",
        referenceTitle: "Chinese Grammar Wiki"
      },
      {
        title: "Describe likes and actions",
        description: "Use common verbs and 喜欢 (xǐhuan) to talk about preferences.",
        content: ["Mandarin verbs do not change form for different subjects. 喜欢 (xǐhuan) means to like; it can be followed by a noun or an action.", "The verb phrase often comes after the subject. Add 不 before 喜欢 to say that you do not like something."],
        code: "我喜欢喝茶。\nWǒ xǐhuan hē chá.\nI like drinking tea.\n\n你喜欢什么？\nNǐ xǐhuan shénme?\nWhat do you like?",
        practice: "Say one thing you like and ask another person what they like.",
        reference: "https://resources.allsetlearning.com/chinese/grammar/Main_Page",
        referenceTitle: "Chinese Grammar Wiki"
      },
      {
        title: "Say where something is",
        description: "Use 在 (zài) to describe a location and simple positions.",
        content: ["在 (zài) can mean to be at or in a place. A common pattern is subject, 在, then the location.", "Position words such as 上 (shàng, on/above) and 里 (lǐ, inside) can describe where an object is. Use 这 (zhè, this) and 那 (nà, that) to point out things."],
        code: "我在学校。\nWǒ zài xuéxiào.\nI am at school.\n\n书在桌子上。\nShū zài zhuōzi shàng.\nThe book is on the table.",
        practice: "Describe where a book is, then say where you are studying.",
        reference: "https://resources.allsetlearning.com/chinese/grammar/Main_Page",
        referenceTitle: "Chinese Grammar Wiki"
      },
      {
        title: "Make a polite request",
        description: "Use 请 and simple request phrases in a café or shop.",
        content: ["请 (qǐng) can mean please and often makes a request more polite. 要 (yào) can mean want or would like when ordering.", "A measure word helps make the requested item clear. 请给我 (qǐng gěi wǒ) means please give me; add the item and quantity after it."],
        code: "请给我一杯水。\nQǐng gěi wǒ yì bēi shuǐ.\nPlease give me a glass of water.\n\n我要一杯茶。\nWǒ yào yì bēi chá.\nI'd like a cup of tea.",
        practice: "Order one cup of tea politely and say thank you after receiving it.",
        reference: "https://resources.allsetlearning.com/chinese/grammar/Main_Page",
        referenceTitle: "Chinese Grammar Wiki"
      },
      {
        title: "Connect ideas with 也 and 和",
        description: "Add information with 也 (also) and connect nouns with 和 (and).",
        content: ["也 (yě) means also or too and usually appears before the verb or adjective it describes. 和 (hé) connects nouns, such as two people or two things.", "Use these words to extend a simple sentence without changing its basic word order."],
        code: "我也喜欢咖啡。\nWǒ yě xǐhuan kāfēi.\nI also like coffee.\n\n我和朋友学习中文。\nWǒ hé péngyou xuéxí Zhōngwén.\nMy friend and I study Chinese.",
        practice: "Say that you also like a food, then connect two nouns with 和.",
        reference: "https://resources.allsetlearning.com/chinese/grammar/Main_Page",
        referenceTitle: "Chinese Grammar Wiki"
      },
      {
        title: "Introduce yourself in Mandarin",
        description: "Combine greetings, names, origin, and interests in a short introduction.",
        content: ["A short introduction can combine 你好, 我叫 (wǒ jiào, my name is), and 我来自 (wǒ láizì, I come from). Speak slowly and leave a brief pause between ideas.", "Use the pinyin to practice pronunciation, then try reading the same introduction from characters. Repeating a few useful sentences is more effective than memorizing many phrases at once."],
        code: "你好！我叫安娜。我来自加拿大。我喜欢学习中文。\nNǐ hǎo! Wǒ jiào Ānnà. Wǒ láizì Jiānádà. Wǒ xǐhuan xuéxí Zhōngwén.\nHello! My name is Anna. I'm from Canada. I like studying Chinese.",
        practice: "Write and say a three-sentence introduction with your name, where you are from, and one interest.",
        reference: "https://resources.allsetlearning.com/chinese/grammar/Main_Page",
        referenceTitle: "Chinese Grammar Wiki"
      }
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
  document.title = `${course.name} — Study`;
  const savedProgress = readProgress()[key];
  const doneIds = new Set(Array.isArray(savedProgress) ? savedProgress : []);
  const completedCount = doneIds.size;
  const percent = Math.round(completedCount / course.lessons.length * 100);
  const lessonRows = course.lessons.map((lesson, index) => {
    const { title, description } = getLessonDetails(lesson);
    return `
      <button class="lesson-item ${index === 0 ? "selected" : ""} ${doneIds.has(index) ? "completed" : ""}" type="button" data-lesson="${index}" aria-pressed="${doneIds.has(index)}">
        <span class="lesson-number">${doneIds.has(index) ? "✓" : String(index + 1).padStart(2, "0")}</span>
        <span class="lesson-info"><strong>${title}</strong><small>${description}</small></span>
        <span class="lesson-time">${index === 0 ? "6" : "8"} min</span>
      </button>`;
  }).join("");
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
    const { title, content, code, practice, reference, referenceTitle } = getLessonDetails(course.lessons[index]);
    const explanation = (content || []).map((paragraph) => `<p>${paragraph}</p>`).join("");
    const practiceSection = practice ? `<div class="lesson-practice"><h3>Try it</h3><p>${practice}</p></div>` : "";
    const referenceLink = reference ? `<a class="text-link lesson-reference" href="${reference}" target="_blank" rel="noopener noreferrer">Reference: ${referenceTitle} <span>↗</span></a>` : "";
    lessonContent.innerHTML = `<p class="eyebrow"><span class="eyebrow-line"></span>LESSON ${String(index + 1).padStart(2, "0")}</p><h2>${title}</h2>${explanation}<pre class="lesson-code"><code></code></pre>${practiceSection}${referenceLink}<button class="button button-dark lesson-complete" id="lesson-complete" type="button">${doneIds.has(index) ? "Mark as not done" : "Mark lesson complete"} <span>→</span></button>`;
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
