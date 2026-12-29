/* CodeLearn Academy - MCQ Quiz Bank (20 Questions per Language = 100 Total) */
window.CodeLearnData = window.CodeLearnData || {};

window.CodeLearnData.quizData = {
  html: [
    { question: 'What does HTML stand for?', options: ['HyperText Markup Language', 'HighText Machine Language', 'Hyperlink and Text Management', 'Home Tool Markup Language'], answer: 0, difficulty: 'Beginner', explanation: 'HTML stands for HyperText Markup Language.' },
    { question: 'Which declaration must appear first in an HTML5 document?', options: ['<meta charset="UTF-8">', '<!DOCTYPE html>', '<html lang="en">', '<head>'], answer: 1, difficulty: 'Beginner', explanation: '<!DOCTYPE html> instructs the browser to render in HTML5 standards mode.' },
    { question: 'Which HTML tag creates the largest heading?', options: ['<h6>', '<head>', '<h1>', '<header>'], answer: 2, difficulty: 'Beginner', explanation: '<h1> represents the highest-level (largest) heading.' },
    { question: 'Which element is a void (self-closing) tag?', options: ['<p>', '<div>', '<img>', '<section>'], answer: 2, difficulty: 'Beginner', explanation: '<img> is a void element and does not have a closing tag.' },
    { question: 'Which attribute provides alternative text if an image fails to load?', options: ['title', 'src', 'alt', 'href'], answer: 2, difficulty: 'Beginner', explanation: 'alt provides accessible fallback text for screen readers and broken images.' },
    { question: 'Which tag is used to create a hyperlink?', options: ['<link>', '<a>', '<href>', '<nav>'], answer: 1, difficulty: 'Beginner', explanation: 'The anchor tag <a> with href creates hyperlinks.' },
    { question: 'Which attribute opens a link in a new browser tab?', options: ['target="_new"', 'target="_blank"', 'open="tab"', 'rel="tab"'], answer: 1, difficulty: 'Beginner', explanation: 'target="_blank" opens the linked document in a new tab.' },
    { question: 'Which tag defines an ordered (numbered) list?', options: ['<ul>', '<ol>', '<dl>', '<li>'], answer: 1, difficulty: 'Beginner', explanation: '<ol> creates an ordered list, while <ul> creates an unordered bulleted list.' },
    { question: 'Which tag defines a table row?', options: ['<td>', '<th>', '<tr>', '<thead>'], answer: 2, difficulty: 'Beginner', explanation: '<tr> stands for table row.' },
    { question: 'Which attribute merges two or more table columns?', options: ['rowspan', 'colspan', 'merge', 'span'], answer: 1, difficulty: 'Intermediate', explanation: 'colspan merges cells horizontally across columns.' },
    { question: 'Which <input> type masks typed characters?', options: ['text', 'hidden', 'password', 'secret'], answer: 2, difficulty: 'Beginner', explanation: 'type="password" masks characters for privacy.' },
    { question: 'How do you group radio buttons so only one can be selected?', options: ['Give them the same id', 'Give them the same name', 'Wrap in <group>', 'Use type="single"'], answer: 1, difficulty: 'Intermediate', explanation: 'Radio buttons sharing the same name attribute form a mutually exclusive group.' },
    { question: 'Which tag is semantic for standalone blog posts or news items?', options: ['<div>', '<span>', '<article>', '<b>'], answer: 2, difficulty: 'Intermediate', explanation: '<article> represents self-contained, distributable content.' },
    { question: 'Which element is an inline container by default?', options: ['<div>', '<p>', '<section>', '<span>'], answer: 3, difficulty: 'Beginner', explanation: '<span> is an inline generic container, whereas <div> is block-level.' },
    { question: 'Which HTML5 tag embeds native video without plugins?', options: ['<media>', '<movie>', '<video>', '<embed>'], answer: 2, difficulty: 'Beginner', explanation: '<video controls> embeds native HTML5 video.' },
    { question: 'Which tag inside <head> ensures proper mobile scaling?', options: ['<meta name="viewport" ...>', '<meta name="mobile">', '<scale>', '<responsive>'], answer: 0, difficulty: 'Intermediate', explanation: 'The viewport meta tag sets device-width scaling for mobile devices.' },
    { question: 'Which graphics format in HTML is vector-based and scales infinitely?', options: ['<canvas>', '<svg>', '<img>', '<map>'], answer: 1, difficulty: 'Intermediate', explanation: 'SVG (Scalable Vector Graphics) uses XML shapes that scale without pixelation.' },
    { question: 'Which tag is preferred over <b> for semantically important text?', options: ['<i>', '<strong>', '<mark>', '<u>'], answer: 1, difficulty: 'Beginner', explanation: '<strong> conveys semantic importance to assistive technologies.' },
    { question: 'What is the default type of a <button> inside a <form>?', options: ['button', 'reset', 'submit', 'none'], answer: 2, difficulty: 'Intermediate', explanation: 'Inside a form, <button> defaults to type="submit".' },
    { question: 'Which attribute connects a <label> to an <input>?', options: ['id', 'name', 'for', 'target'], answer: 2, difficulty: 'Beginner', explanation: '<label for="inputId"> binds the label to the input with matching id.' }
  ],
  css: [
    { question: 'What does CSS stand for?', options: ['Creative Style Sheets', 'Cascading Style Sheets', 'Computer Style Syntax', 'Colorful Style Sheets'], answer: 1, difficulty: 'Beginner', explanation: 'CSS stands for Cascading Style Sheets.' },
    { question: 'Which HTML tag links an external CSS file?', options: ['<style>', '<script>', '<link>', '<css>'], answer: 2, difficulty: 'Beginner', explanation: '<link rel="stylesheet" href="style.css"> links external CSS.' },
    { question: 'Which selector targets an element with id="hero"?', options: ['.hero', '#hero', '*hero', 'hero'], answer: 1, difficulty: 'Beginner', explanation: 'The hash (#) prefix selects by ID.' },
    { question: 'Which selector targets all elements with class="card"?', options: ['#card', '.card', 'card', '@card'], answer: 1, difficulty: 'Beginner', explanation: 'The dot (.) prefix selects by class name.' },
    { question: 'What is the correct order of the CSS Box Model from inside out?', options: ['Margin, Border, Padding, Content', 'Content, Margin, Padding, Border', 'Content, Padding, Border, Margin', 'Padding, Content, Border, Margin'], answer: 2, difficulty: 'Beginner', explanation: 'From inside out: Content -> Padding -> Border -> Margin.' },
    { question: 'Which property makes width and height include padding and border?', options: ['box-sizing: content-box', 'box-sizing: border-box', 'display: box', 'overflow: fit'], answer: 1, difficulty: 'Intermediate', explanation: 'box-sizing: border-box includes padding and border inside the declared width/height.' },
    { question: 'Which property creates space OUTSIDE an element\'s border?', options: ['padding', 'spacing', 'margin', 'gap'], answer: 2, difficulty: 'Beginner', explanation: 'Margin controls outer spacing; padding controls inner spacing.' },
    { question: 'Which display value removes an element from layout flow completely?', options: ['visibility: hidden', 'opacity: 0', 'display: none', 'position: hidden'], answer: 2, difficulty: 'Beginner', explanation: 'display: none hides the element and collapses its occupied space.' },
    { question: 'In Flexbox, which property aligns items along the main axis?', options: ['align-items', 'justify-content', 'flex-wrap', 'place-items'], answer: 1, difficulty: 'Intermediate', explanation: 'justify-content aligns items along the main axis.' },
    { question: 'Which CSS layout system is 2-dimensional (rows AND columns)?', options: ['Flexbox', 'Float', 'CSS Grid', 'Inline-block'], answer: 2, difficulty: 'Beginner', explanation: 'CSS Grid handles both rows and columns simultaneously.' },
    { question: 'Which position value keeps an element fixed to the viewport during scroll?', options: ['relative', 'absolute', 'fixed', 'static'], answer: 2, difficulty: 'Intermediate', explanation: 'position: fixed anchors an element relative to the browser viewport.' },
    { question: 'Which property controls stacking order of overlapping positioned elements?', options: ['stack-order', 'z-index', 'layer', 'depth'], answer: 1, difficulty: 'Intermediate', explanation: 'Higher z-index appears in front of lower z-index on positioned elements.' },
    { question: 'Which selector has the HIGHEST specificity?', options: ['p', '.card', '#header', 'inline style=""'], answer: 3, difficulty: 'Intermediate', explanation: 'Inline styles (1000) outrank IDs (100), classes (10), and elements (1).' },
    { question: 'How do you define a CSS custom property (variable)?', options: ['$primary: blue;', '@primary: blue;', '--primary: blue;', 'var-primary: blue;'], answer: 2, difficulty: 'Intermediate', explanation: 'CSS variables start with double hyphens (--name) and are read with var(--name).' },
    { question: 'Which pseudo-class applies when a user hovers the mouse over a button?', options: [':active', ':focus', ':hover', '::before'], answer: 2, difficulty: 'Beginner', explanation: ':hover triggers on mouse pointer hover.' },
    { question: 'Which property is mandatory for ::before and ::after pseudo-elements to render?', options: ['display', 'content', 'position', 'visibility'], answer: 1, difficulty: 'Intermediate', explanation: '::before and ::after require the content property (e.g., content: "";).' },
    { question: 'Which @rule makes CSS responsive to screen widths?', options: ['@keyframes', '@import', '@media', '@screen'], answer: 2, difficulty: 'Beginner', explanation: '@media queries apply styles conditionally based on viewport width.' },
    { question: 'Which unit scales relative to the root <html> font size?', options: ['px', 'em', 'rem', '%'], answer: 2, difficulty: 'Intermediate', explanation: 'rem stands for "root em" and scales relative to the root <html> element.' },
    { question: 'What does border-radius: 50% do to a square element?', options: ['Makes it invisible', 'Turns it into a circle', 'Adds a shadow', 'Rotates it 50 degrees'], answer: 1, difficulty: 'Beginner', explanation: '50% border-radius on equal width/height creates a perfect circle.' },
    { question: 'How many columns are in the standard Bootstrap grid system?', options: ['8', '10', '12', '16'], answer: 2, difficulty: 'Beginner', explanation: 'Bootstrap uses a 12-column responsive grid.' }
  ],
  javascript: [
    { question: 'Which keyword declares a block-scoped variable that CANNOT be reassigned?', options: ['var', 'let', 'const', 'static'], answer: 2, difficulty: 'Beginner', explanation: 'const creates a block-scoped binding that cannot be reassigned.' },
    { question: 'What does typeof null return in JavaScript?', options: ['"null"', '"undefined"', '"object"', '"boolean"'], answer: 2, difficulty: 'Intermediate', explanation: 'Due to a legacy JS specification quirk, typeof null returns "object".' },
    { question: 'Which operator checks both value AND type without coercion?', options: ['==', '=', '===', '!='], answer: 2, difficulty: 'Beginner', explanation: 'Strict equality (===) checks both value and data type.' },
    { question: 'What is the output of "5" + 2 in JavaScript?', options: ['7', '"52"', 'NaN', 'Error'], answer: 1, difficulty: 'Beginner', explanation: 'The + operator concatenates when one operand is a string, yielding "52".' },
    { question: 'Which array method returns a new array with elements that pass a test?', options: ['map()', 'filter()', 'reduce()', 'forEach()'], answer: 1, difficulty: 'Beginner', explanation: 'filter() keeps elements for which the callback returns true.' },
    { question: 'Which method converts a JSON string into a JavaScript object?', options: ['JSON.stringify()', 'JSON.parse()', 'JSON.object()', 'JSON.decode()'], answer: 1, difficulty: 'Beginner', explanation: 'JSON.parse() parses a JSON string into a JS value/object.' },
    { question: 'Which loop iterates over the VALUES of an array or string?', options: ['for...in', 'for...of', 'while...in', 'foreach...in'], answer: 1, difficulty: 'Intermediate', explanation: 'for...of iterates over iterable values; for...in iterates over object keys.' },
    { question: 'What is a closure in JavaScript?', options: ['A syntax error', 'A function bundled with its lexical outer scope', 'A closed browser tab', 'A loop that never ends'], answer: 1, difficulty: 'Advanced', explanation: 'Closures allow inner functions to remember variables from their outer function.' },
    { question: 'Which DOM method selects the first element matching a CSS selector?', options: ['getElementById()', 'querySelector()', 'querySelectorAll()', 'getElementsByClass()'], answer: 1, difficulty: 'Beginner', explanation: 'document.querySelector() returns the first matching Element.' },
    { question: 'What does event.preventDefault() do?', options: ['Stops event bubbling', 'Cancels the browser\'s default action (e.g. form reload)', 'Deletes the element', 'Throws an error'], answer: 1, difficulty: 'Beginner', explanation: 'preventDefault() stops default actions like form submission or link navigation.' },
    { question: 'How long does data in localStorage persist?', options: ['Until page refresh', 'Until tab closes', 'Across browser restarts until cleared', 'For 5 minutes'], answer: 2, difficulty: 'Beginner', explanation: 'localStorage persists across browser sessions until explicitly removed.' },
    { question: 'What are the three states of a JavaScript Promise?', options: ['start, run, end', 'pending, fulfilled, rejected', 'open, closed, error', 'wait, done, fail'], answer: 1, difficulty: 'Intermediate', explanation: 'A Promise is either pending, fulfilled, or rejected.' },
    { question: 'Which keyword pauses inside an async function until a Promise resolves?', options: ['yield', 'pause', 'await', 'defer'], answer: 2, difficulty: 'Intermediate', explanation: 'await suspends execution inside an async function until the Promise settles.' },
    { question: 'What does the spread operator (...) do in [...a, ...b]?', options: ['Deletes duplicates', 'Expands elements of a and b into a new array', 'Creates a closure', 'Sorts the array'], answer: 1, difficulty: 'Intermediate', explanation: 'Spread expands iterables into individual elements.' },
    { question: 'Which method attaches an event handler without overwriting existing ones?', options: ['onclick =', 'addEventListener()', 'attach()', 'bindEvent()'], answer: 1, difficulty: 'Beginner', explanation: 'addEventListener() supports multiple listeners on the same element.' },
    { question: 'What is the Temporal Dead Zone (TDZ) associated with?', options: ['var', 'let and const', 'function declarations', 'setTimeout'], answer: 1, difficulty: 'Advanced', explanation: 'let and const are hoisted into the TDZ and throw ReferenceError if accessed before declaration.' },
    { question: 'Which method checks if a variable is an Array?', options: ['typeof x === "array"', 'Array.isArray(x)', 'x.isArray()', 'instanceof Object'], answer: 1, difficulty: 'Beginner', explanation: 'Array.isArray(x) reliably returns true only for arrays.' },
    { question: 'What does setInterval(fn, 1000) do?', options: ['Runs fn once after 1 second', 'Runs fn repeatedly every 1 second', 'Stops all timers', 'Runs fn immediately once'], answer: 1, difficulty: 'Beginner', explanation: 'setInterval executes a callback repeatedly at the specified millisecond interval.' },
    { question: 'In a child class constructor, what must be called before using `this`?', options: ['parent()', 'init()', 'super()', 'base()'], answer: 2, difficulty: 'Intermediate', explanation: 'Derived classes must call super() before accessing `this`.' },
    { question: 'Which property of a fetch() Response indicates HTTP 200–299 success?', options: ['res.success', 'res.ok', 'res.valid', 'res.done'], answer: 1, difficulty: 'Intermediate', explanation: 'response.ok is true when HTTP status is in the 200–299 range.' }
  ],
  python: [
    { question: 'Who created Python and when was it first released?', options: ['James Gosling, 1995', 'Guido van Rossum, 1991', 'Brendan Eich, 1995', 'Dennis Ritchie, 1972'], answer: 1, difficulty: 'Beginner', explanation: 'Guido van Rossum created Python and released it in 1991.' },
    { question: 'Which of the following is NOT a valid Python keyword?', options: ['elif', 'lambda', 'switch', 'pass'], answer: 2, difficulty: 'Beginner', explanation: 'Python uses match-case (3.10+), not switch.' },
    { question: 'What is the output of 7 // 2 in Python?', options: ['3.5', '3', '4', '1'], answer: 1, difficulty: 'Beginner', explanation: '// performs floor division, returning 3.' },
    { question: 'Which data type is IMMUTABLE in Python?', options: ['list', 'dict', 'set', 'tuple'], answer: 3, difficulty: 'Beginner', explanation: 'Tuples are immutable; lists, dicts, and sets are mutable.' },
    { question: 'How do you create an empty set in Python?', options: ['{}', '[]', 'set()', 'empty()'], answer: 2, difficulty: 'Beginner', explanation: '{} creates an empty dictionary; set() creates an empty set.' },
    { question: 'What does "Python"[::-1] evaluate to?', options: ['"Python"', '"nohtyP"', '"P"', 'IndexError'], answer: 1, difficulty: 'Beginner', explanation: 'Slice step -1 reverses the string to "nohtyP".' },
    { question: 'What is the output of 2 ** 3 ** 2 in Python?', options: ['64', '512', '12', '36'], answer: 1, difficulty: 'Intermediate', explanation: '** is right-associative: 2 ** (3 ** 2) = 2 ** 9 = 512.' },
    { question: 'Which operator checks whether two variables reference the SAME object in memory?', options: ['==', 'equals', 'is', 'in'], answer: 2, difficulty: 'Intermediate', explanation: '"is" compares object identity (memory address), whereas == compares values.' },
    { question: 'When does the else block of a Python for-loop execute?', options: ['Always', 'Only when break is executed', 'Only when the loop finishes normally without break', 'Never'], answer: 2, difficulty: 'Intermediate', explanation: 'Loop-else runs only if the loop completes without hitting a break.' },
    { question: 'What does *args collect inside a Python function?', options: ['A dictionary of keyword args', 'A tuple of positional args', 'A list of types', 'A set of unique args'], answer: 1, difficulty: 'Intermediate', explanation: '*args collects extra positional arguments into a tuple.' },
    { question: 'What is the default return value of a function with no return statement?', options: ['0', 'False', 'None', '""'], answer: 2, difficulty: 'Beginner', explanation: 'Functions without return implicitly return None.' },
    { question: 'Which decorator defines a method that receives cls instead of self?', options: ['@staticmethod', '@classmethod', '@property', '@abstractmethod'], answer: 1, difficulty: 'Intermediate', explanation: '@classmethod passes the class (cls) as the first parameter.' },
    { question: 'Which block in try-except-finally ALWAYS runs?', options: ['try', 'except', 'else', 'finally'], answer: 3, difficulty: 'Beginner', explanation: 'finally always executes for cleanup regardless of exceptions.' },
    { question: 'Which file mode overwrites existing file contents if the file exists?', options: ['"r"', '"a"', '"w"', '"x"'], answer: 2, difficulty: 'Beginner', explanation: '"w" truncates/overwrites an existing file or creates a new one.' },
    { question: 'Why is "with open(...) as f:" recommended?', options: ['It makes files read-only', 'It automatically closes the file on block exit', 'It encrypts the file', 'It skips syntax checks'], answer: 1, difficulty: 'Intermediate', explanation: 'The with context manager guarantees f.close() even if an error occurs.' },
    { question: 'Which keyword turns a function into a lazy generator?', options: ['return', 'yield', 'async', 'lambda'], answer: 1, difficulty: 'Intermediate', explanation: 'yield produces values lazily one at a time, suspending state.' },
    { question: 'In Binary Search on [3, 8, 12, 17, 23, 31, 38, 42, 56], at which index is target 31 found?', options: ['3', '4', '5', '6'], answer: 2, difficulty: 'Intermediate', explanation: '0-based index of 31 is 5.' },
    { question: 'Which module provides deepcopy() for nested lists?', options: ['sys', 'os', 'copy', 'functools'], answer: 2, difficulty: 'Intermediate', explanation: 'copy.deepcopy() recursively duplicates nested objects.' },
    { question: 'What is the primary mechanism Python uses for immediate memory deallocation?', options: ['Manual free()', 'Reference counting', 'Mark-sweep only', 'Virtual memory'], answer: 1, difficulty: 'Advanced', explanation: 'Python uses reference counting plus a cyclic garbage collector.' },
    { question: 'Which library provides DataFrame and Series for tabular data analysis?', options: ['Matplotlib', 'SQLite', 'Pandas', 'PyTest'], answer: 2, difficulty: 'Beginner', explanation: 'Pandas provides 1D Series and 2D DataFrame structures.' }
  ],
  java: [
    { question: 'What does JVM stand for?', options: ['Java Variable Machine', 'Java Virtual Machine', 'Java Verified Module', 'Just Virtual Memory'], answer: 1, difficulty: 'Beginner', explanation: 'JVM stands for Java Virtual Machine.' },
    { question: 'Which component contains the javac compiler and development tools?', options: ['JRE', 'JVM', 'JDK', 'JIT'], answer: 2, difficulty: 'Beginner', explanation: 'JDK (Java Development Kit) includes javac, JRE, and dev tools.' },
    { question: 'What is the file extension of compiled Java bytecode?', options: ['.java', '.exe', '.class', '.byte'], answer: 2, difficulty: 'Beginner', explanation: 'javac compiles .java source files into .class bytecode files.' },
    { question: 'Which is NOT a primitive data type in Java?', options: ['int', 'boolean', 'String', 'char'], answer: 2, difficulty: 'Beginner', explanation: 'String is a reference class in java.lang, not a primitive type.' },
    { question: 'How should two Java Strings be compared for content equality?', options: ['s1 == s2', 's1.equals(s2)', 's1 === s2', 's1.match(s2)'], answer: 1, difficulty: 'Beginner', explanation: '.equals() compares string characters; == compares object references.' },
    { question: 'Which class is mutable and fastest for string concatenation in a single thread?', options: ['String', 'StringBuilder', 'StringBuffer', 'CharSequence'], answer: 1, difficulty: 'Intermediate', explanation: 'StringBuilder is mutable and non-synchronized (fastest).' },
    { question: 'Which keyword is used for class inheritance in Java?', options: ['implements', 'inherits', 'extends', 'super'], answer: 2, difficulty: 'Beginner', explanation: 'Classes inherit from a superclass using extends.' },
    { question: 'How does Java achieve multiple inheritance of type?', options: ['Extending multiple classes', 'Implementing multiple interfaces', 'Using pointers', 'Using static blocks'], answer: 1, difficulty: 'Intermediate', explanation: 'A Java class can implement multiple interfaces.' },
    { question: 'Which keyword prevents a class from being inherited?', options: ['static', 'private', 'final', 'abstract'], answer: 2, difficulty: 'Intermediate', explanation: 'A final class cannot be subclassed.' },
    { question: 'Which access modifier restricts access strictly to the same class?', options: ['default', 'protected', 'private', 'public'], answer: 2, difficulty: 'Beginner', explanation: 'private members are accessible only within the declaring class.' },
    { question: 'What is the return type of a Java constructor?', options: ['void', 'int', 'Object', 'None (no return type)'], answer: 3, difficulty: 'Beginner', explanation: 'Constructors have no return type, not even void.' },
    { question: 'Which keyword invokes the parent class constructor?', options: ['this()', 'super()', 'parent()', 'base()'], answer: 1, difficulty: 'Intermediate', explanation: 'super() calls the immediate parent class constructor.' },
    { question: 'Method overloading is an example of:', options: ['Runtime polymorphism', 'Compile-time polymorphism', 'Encapsulation', 'Abstraction'], answer: 1, difficulty: 'Intermediate', explanation: 'Overloading is resolved at compile time based on parameter signatures.' },
    { question: 'Which method must be called to start a new Java Thread?', options: ['run()', 'init()', 'start()', 'execute()'], answer: 2, difficulty: 'Intermediate', explanation: 't.start() allocates a new call stack and invokes run() concurrently.' },
    { question: 'Which Collection stores ONLY unique elements with average O(1) lookup?', options: ['ArrayList', 'LinkedList', 'HashSet', 'Vector'], answer: 2, difficulty: 'Intermediate', explanation: 'HashSet stores unique elements backed by a hash table.' },
    { question: 'Which Map implementation stores key-value pairs in O(1) average time?', options: ['ArrayList', 'HashMap', 'HashSet', 'Stack'], answer: 1, difficulty: 'Beginner', explanation: 'HashMap maps unique keys to values.' },
    { question: 'How do you get the number of elements in an ArrayList?', options: ['list.length', 'list.length()', 'list.size()', 'list.count()'], answer: 2, difficulty: 'Beginner', explanation: 'Collections use .size(); arrays use .length; Strings use .length().' },
    { question: 'Which package is automatically imported into every Java source file?', options: ['java.util', 'java.io', 'java.lang', 'java.net'], answer: 2, difficulty: 'Beginner', explanation: 'java.lang (containing String, System, Math, Object) is auto-imported.' },
    { question: 'Java 8 Lambda expressions implement which kind of interface?', options: ['Marker interface', 'Functional interface (single abstract method)', 'Serializable only', 'Abstract class'], answer: 1, difficulty: 'Intermediate', explanation: 'Lambdas provide concise implementations for @FunctionalInterface.' },
    { question: 'Where are Java objects allocated and managed by Garbage Collection?', options: ['CPU Cache', 'Stack', 'Heap', 'ROM'], answer: 2, difficulty: 'Intermediate', explanation: 'Objects created with new live on the Heap and are reclaimed by GC.' }
  ]
};

window.CodeLearnData.getTopicQuiz = function (lang, topicId) {
  const bank = window.CodeLearnData.quizData || {};
  if (!topicId || topicId === 'all') {
    return bank[lang] || [];
  }

  const topicMap = {
    python: window.CodeLearnData.pythonTopics || [],
    html: window.CodeLearnData.htmlTopics || [],
    css: window.CodeLearnData.cssTopics || [],
    javascript: window.CodeLearnData.javascriptTopics || [],
    java: window.CodeLearnData.javaTopics || []
  };
  const allTopics = topicMap[lang] || [];
  const topic = allTopics.find(t => t.id === topicId);
  if (!topic) return bank[lang] || [];

  const siblings = allTopics.filter(t => t.id !== topic.id);
  const pickSiblings = (offset, count) => {
    const out = [];
    for (let i = 0; i < count && siblings.length > 0; i++) {
      out.push(siblings[(offset + i * 7) % siblings.length]);
    }
    return out;
  };

  const makeMcq = (question, correctOpt, distractors, difficulty, explanation, seed) => {
    const uniqueDistractors = [];
    for (const d of distractors) {
      if (d && d !== correctOpt && !uniqueDistractors.includes(d)) uniqueDistractors.push(d);
    }
    while (uniqueDistractors.length < 3) {
      uniqueDistractors.push(`Unrelated ${lang.toUpperCase()} concept #${uniqueDistractors.length + 1}`);
    }
    const opts = [correctOpt, uniqueDistractors[0], uniqueDistractors[1], uniqueDistractors[2]];
    const shift = seed % 4;
    const rotated = opts.map((_, idx) => opts[(idx + shift) % 4]);
    return {
      question,
      options: rotated,
      answer: rotated.indexOf(correctOpt),
      difficulty: difficulty || topic.difficulty || 'Beginner',
      explanation
    };
  };

  const questions = [];
  const s1 = pickSiblings(1, 3);
  const s2 = pickSiblings(5, 3);
  const s3 = pickSiblings(11, 3);

  // 1. Definition identification
  questions.push(makeMcq(
    `Which statement accurately defines "${topic.name}" in ${lang.toUpperCase()}?`,
    topic.definition,
    s1.map(x => x.definition),
    topic.difficulty,
    topic.definition,
    1
  ));

  // 2. Topic name from definition
  questions.push(makeMcq(
    `Which ${lang.toUpperCase()} topic matches this description: "${topic.definition}"?`,
    topic.name,
    s1.map(x => x.name),
    topic.difficulty,
    `This is the exact definition of ${topic.name}.`,
    2
  ));

  // 3. Syntax identification
  const synLine = (topic.syntax || '').split('\n')[0];
  questions.push(makeMcq(
    `Which syntax correctly represents "${topic.name}"?`,
    synLine,
    s2.map(x => (x.syntax || '').split('\n')[0]),
    topic.difficulty,
    `Standard syntax for ${topic.name}: ${synLine}`,
    3
  ));

  // 4. Expected output of code example
  const outLine = (topic.output || '').split('\n')[0];
  questions.push(makeMcq(
    `What is the first line of expected output for this ${topic.name} example?\n\n${(topic.codeExample || '').split('\n').slice(0, 4).join('\n')}`,
    outLine,
    s3.map(x => (x.output || '').split('\n')[0]),
    topic.difficulty,
    `Running the ${topic.name} example produces: ${outLine}`,
    4
  ));

  // 5. Category classification
  const cats = [...new Set(allTopics.map(t => t.category))].filter(c => c !== topic.category);
  questions.push(makeMcq(
    `Under which curriculum category is "${topic.name}" grouped in ${lang.toUpperCase()}?`,
    topic.category,
    cats.slice(0, 3),
    'Beginner',
    `${topic.name} belongs to ${topic.category}.`,
    5
  ));

  // 6. Real-world applications
  questions.push(makeMcq(
    `Which of the following is a primary real-world application of "${topic.name}"?`,
    topic.applications || `${topic.name} development`,
    s2.map(x => x.applications),
    'Intermediate',
    `${topic.name} is commonly applied in: ${topic.applications}`,
    6
  ));

  // 7. Common mistakes
  const mistake = (topic.commonMistakes && topic.commonMistakes[0]) || `Misusing ${topic.name} syntax`;
  questions.push(makeMcq(
    `Which common mistake should you avoid when working with "${topic.name}"?`,
    mistake,
    ['Writing clean readable code', 'Testing with edge cases', 'Following official style guidelines'],
    'Intermediate',
    `Avoid this pitfall in ${topic.name}: ${mistake}`,
    7
  ));

  // 8-11. Important points MCQs (up to 4)
  (topic.importantPoints || []).slice(0, 4).forEach((pt, idx) => {
    questions.push(makeMcq(
      `Which of the following is TRUE about "${topic.name}" (Key Fact #${idx + 1})?`,
      pt,
      [
        `${topic.name} is deprecated and removed in modern ${lang.toUpperCase()}`,
        `${topic.name} can only be used inside comments`,
        `${topic.name} requires disabling all error checks`
      ],
      topic.difficulty,
      `Key point for ${topic.name}: ${pt}`,
      8 + idx
    ));
  });

  // 12. Difficulty level check
  const diffs = ['Beginner', 'Intermediate', 'Advanced'].filter(d => d !== topic.difficulty);
  questions.push(makeMcq(
    `What is the recommended learning level for "${topic.name}"?`,
    topic.difficulty,
    [...diffs, 'Expert-Only'],
    'Beginner',
    `${topic.name} is classified as ${topic.difficulty} level.`,
    12
  ));

  // 13. Detailed explanation comprehension
  questions.push(makeMcq(
    `Which explanation best describes how "${topic.name}" works internally or in practice?`,
    topic.explanation,
    s3.map(x => x.explanation),
    'Intermediate',
    topic.explanation,
    13
  ));

  // 14. Practice / Exam focus
  questions.push(makeMcq(
    `In B.Tech exams and interviews, which statement best summarizes "${topic.name}"?`,
    `${topic.name}: ${topic.definition}`,
    s1.map(x => `${x.name}: ${x.definition}`),
    'Intermediate',
    `${topic.name} — ${topic.definition}`,
    14
  ));

  // 15-20. Fill remaining slots up to 20 with language-level curated MCQs (avoiding duplicates)
  const curated = bank[lang] || [];
  const usedQ = new Set(questions.map(q => q.question));
  for (let i = 0; i < curated.length && questions.length < 20; i++) {
    if (!usedQ.has(curated[i].question)) {
      usedQ.add(curated[i].question);
      questions.push(curated[i]);
    }
  }

  return questions.slice(0, 20);
};
