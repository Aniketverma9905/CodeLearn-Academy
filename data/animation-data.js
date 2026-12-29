/* CodeLearn Academy - Interactive Concept Animations Data */
window.CodeLearnData = window.CodeLearnData || {};

window.CodeLearnData.animations = {
  'py-variables': {
    title: 'Python Variables & Memory Reference',
    code: [
      'score = 10',
      'bonus = 5',
      'score = score + bonus',
      'print(score)'
    ],
    steps: [
      { line: 0, explanation: 'Create integer object 10 in heap memory and bind label "score" to it.', vars: { score: 10 }, nodes: [{ label: 'score → 10', active: true }], output: '' },
      { line: 1, explanation: 'Create integer object 5 in memory and bind label "bonus" to it.', vars: { score: 10, bonus: 5 }, nodes: [{ label: 'score → 10' }, { label: 'bonus → 5', active: true }], output: '' },
      { line: 2, explanation: 'Evaluate 10 + 5 = 15, then rebind "score" to the new object 15.', vars: { score: 15, bonus: 5 }, nodes: [{ label: 'score → 15', active: true }, { label: 'bonus → 5' }], output: '' },
      { line: 3, explanation: 'Print the value referenced by "score".', vars: { score: 15, bonus: 5 }, nodes: [{ label: 'score → 15', found: true }, { label: 'bonus → 5' }], output: '15' }
    ]
  },
  'py-datatypes': {
    title: 'Python Data Types Visualizer',
    code: [
      'a = 42          # int',
      'b = 3.14        # float',
      'c = "Python"    # str',
      'd = [1, 2, 3]   # list'
    ],
    steps: [
      { line: 0, explanation: '42 is an immutable whole number (int).', vars: { a: '42 (int)' }, nodes: [{ label: 'int: 42', active: true }], output: '' },
      { line: 1, explanation: '3.14 is a 64-bit floating-point number (float).', vars: { a: 42, b: '3.14 (float)' }, nodes: [{ label: 'int: 42' }, { label: 'float: 3.14', active: true }], output: '' },
      { line: 2, explanation: '"Python" is an immutable sequence of Unicode characters (str).', vars: { c: '"Python" (str)' }, nodes: [{ label: 'str: "Python"', active: true }], output: '' },
      { line: 3, explanation: '[1, 2, 3] is a mutable, ordered List.', vars: { d: '[1, 2, 3] (list)' }, nodes: [{ label: 'list: [1, 2, 3]', found: true }], output: "Types: int, float, str, list" }
    ]
  },
  'py-operators': {
    title: 'Python Arithmetic & Comparison Operators',
    code: [
      'a = 7',
      'b = 2',
      'rem = a % b',
      'is_odd = (rem != 0)'
    ],
    steps: [
      { line: 0, explanation: 'Assign operand a = 7.', vars: { a: 7 }, nodes: [{ label: 'a = 7', active: true }], output: '' },
      { line: 1, explanation: 'Assign operand b = 2.', vars: { a: 7, b: 2 }, nodes: [{ label: 'a = 7' }, { label: 'b = 2', active: true }], output: '' },
      { line: 2, explanation: 'Modulus operator 7 % 2 computes remainder 1.', vars: { a: 7, b: 2, rem: 1 }, nodes: [{ label: '7 % 2 = 1', active: true }], output: '' },
      { line: 3, explanation: 'Comparison 1 != 0 evaluates to True.', vars: { a: 7, b: 2, rem: 1, is_odd: true }, nodes: [{ label: 'is_odd = True', found: true }], output: 'True' }
    ]
  },
  'py-ifelse': {
    title: 'If-Else Decision Flow',
    code: [
      'marks = 78',
      'if marks >= 40:',
      '    status = "Pass"',
      'else:',
      '    status = "Fail"'
    ],
    steps: [
      { line: 0, explanation: 'Initialize marks = 78.', vars: { marks: 78 }, nodes: [{ label: 'marks = 78', active: true }], output: '' },
      { line: 1, explanation: 'Check condition: 78 >= 40 is True!', vars: { marks: 78, cond: 'True' }, nodes: [{ label: '78 >= 40 ? YES', found: true }], output: '' },
      { line: 2, explanation: 'Execute if-block: status becomes "Pass". Else-block is skipped.', vars: { marks: 78, status: '"Pass"' }, nodes: [{ label: 'status = "Pass"', found: true }, { label: 'else skipped', dim: true }], output: 'Pass' }
    ]
  },
  'py-for': {
    title: 'For Loop Iteration Visualizer',
    code: [
      'total = 0',
      'for i in range(1, 5):',
      '    total += i',
      'print(total)'
    ],
    steps: [
      { line: 0, explanation: 'Initialize accumulator total = 0.', vars: { total: 0 }, nodes: [{ label: '1' }, { label: '2' }, { label: '3' }, { label: '4' }], output: '' },
      { line: 2, explanation: 'Iteration 1: i = 1 -> total = 0 + 1 = 1.', vars: { i: 1, total: 1 }, nodes: [{ label: '1', active: true }, { label: '2' }, { label: '3' }, { label: '4' }], output: '' },
      { line: 2, explanation: 'Iteration 2: i = 2 -> total = 1 + 2 = 3.', vars: { i: 2, total: 3 }, nodes: [{ label: '1', dim: true }, { label: '2', active: true }, { label: '3' }, { label: '4' }], output: '' },
      { line: 2, explanation: 'Iteration 3: i = 3 -> total = 3 + 3 = 6.', vars: { i: 3, total: 6 }, nodes: [{ label: '1', dim: true }, { label: '2', dim: true }, { label: '3', active: true }, { label: '4' }], output: '' },
      { line: 2, explanation: 'Iteration 4: i = 4 -> total = 6 + 4 = 10.', vars: { i: 4, total: 10 }, nodes: [{ label: '1', dim: true }, { label: '2', dim: true }, { label: '3', dim: true }, { label: '4', active: true }], output: '' },
      { line: 3, explanation: 'Loop finishes. Print total = 10.', vars: { total: 10 }, nodes: [{ label: 'Done: 10', found: true }], output: '10' }
    ]
  },
  'py-while': {
    title: 'While Loop Execution & Termination',
    code: [
      'n = 3',
      'while n > 0:',
      '    print(n)',
      '    n -= 1',
      'print("Go!")'
    ],
    steps: [
      { line: 0, explanation: 'Start with n = 3.', vars: { n: 3 }, nodes: [{ label: 'n = 3', active: true }], output: '' },
      { line: 1, explanation: 'Check 3 > 0 (True) -> print 3, decrement n to 2.', vars: { n: 2 }, nodes: [{ label: 'n = 2', active: true }], output: '3' },
      { line: 1, explanation: 'Check 2 > 0 (True) -> print 2, decrement n to 1.', vars: { n: 1 }, nodes: [{ label: 'n = 1', active: true }], output: '3\n2' },
      { line: 1, explanation: 'Check 1 > 0 (True) -> print 1, decrement n to 0.', vars: { n: 0 }, nodes: [{ label: 'n = 0', active: true }], output: '3\n2\n1' },
      { line: 4, explanation: 'Check 0 > 0 (False) -> exit loop and print "Go!".', vars: { n: 0 }, nodes: [{ label: 'Loop Ended', found: true }], output: '3\n2\n1\nGo!' }
    ]
  },
  'py-lists': {
    title: 'Python List Indexing, Append & Update',
    code: [
      'arr = [10, 20, 30]',
      'arr.append(40)',
      'arr[1] = 25',
      'arr.pop()'
    ],
    steps: [
      { line: 0, explanation: 'Create list [10, 20, 30] with indices 0, 1, 2.', vars: { arr: '[10, 20, 30]' }, nodes: [{ label: '0: 10' }, { label: '1: 20' }, { label: '2: 30' }], output: '' },
      { line: 1, explanation: 'append(40) adds 40 to the end at index 3.', vars: { arr: '[10, 20, 30, 40]' }, nodes: [{ label: '0: 10' }, { label: '1: 20' }, { label: '2: 30' }, { label: '3: 40', active: true }], output: '' },
      { line: 2, explanation: 'Update index 1 in-place from 20 to 25.', vars: { arr: '[10, 25, 30, 40]' }, nodes: [{ label: '0: 10' }, { label: '1: 25', active: true }, { label: '2: 30' }, { label: '3: 40' }], output: '' },
      { line: 3, explanation: 'pop() removes and returns the last element (40).', vars: { arr: '[10, 25, 30]', popped: 40 }, nodes: [{ label: '0: 10' }, { label: '1: 25' }, { label: '2: 30' }], output: 'Popped: 40' }
    ]
  },
  'py-sets': {
    title: 'Python Set Duplicate Removal',
    code: [
      'raw = [1, 2, 2, 3, 1]',
      'unique = set(raw)',
      'unique.add(4)'
    ],
    steps: [
      { line: 0, explanation: 'Input list contains duplicate values 1 and 2.', vars: { raw: '[1, 2, 2, 3, 1]' }, nodes: [{ label: '1' }, { label: '2' }, { label: '2', dim: true }, { label: '3' }, { label: '1', dim: true }], output: '' },
      { line: 1, explanation: 'set(raw) hashes each element and keeps only unique items.', vars: { unique: '{1, 2, 3}' }, nodes: [{ label: '1', active: true }, { label: '2', active: true }, { label: '3', active: true }], output: '' },
      { line: 2, explanation: 'add(4) inserts 4 into the set.', vars: { unique: '{1, 2, 3, 4}' }, nodes: [{ label: '1' }, { label: '2' }, { label: '3' }, { label: '4', found: true }], output: '{1, 2, 3, 4}' }
    ]
  },
  'py-dicts': {
    title: 'Python Dictionary Key-Value Lookup',
    code: [
      'd = {"Asha": 92}',
      'd["Dev"] = 88',
      'val = d.get("Asha")'
    ],
    steps: [
      { line: 0, explanation: 'Create dictionary with key "Asha" -> value 92.', vars: { d: '{"Asha": 92}' }, nodes: [{ label: 'Asha : 92', active: true }], output: '' },
      { line: 1, explanation: 'Insert new key-value pair "Dev": 88.', vars: { d: '{"Asha": 92, "Dev": 88}' }, nodes: [{ label: 'Asha : 92' }, { label: 'Dev : 88', active: true }], output: '' },
      { line: 2, explanation: 'Hash-lookup "Asha" in O(1) time -> returns 92.', vars: { val: 92 }, nodes: [{ label: 'Asha : 92', found: true }, { label: 'Dev : 88' }], output: '92' }
    ]
  },
  'py-functions': {
    title: 'Function Call, Arguments & Return',
    code: [
      'def add(a, b):',
      '    res = a + b',
      '    return res',
      'ans = add(4, 6)'
    ],
    steps: [
      { line: 3, explanation: 'Call add(4, 6): pass arguments 4 and 6 to parameters a and b.', vars: { a: 4, b: 6 }, nodes: [{ label: 'Call add(4, 6)', active: true }], output: '' },
      { line: 1, explanation: 'Inside function: compute res = 4 + 6 = 10.', vars: { a: 4, b: 6, res: 10 }, nodes: [{ label: 'res = 10', active: true }], output: '' },
      { line: 2, explanation: 'return sends 10 back to caller and assigns ans = 10.', vars: { ans: 10 }, nodes: [{ label: 'ans = 10', found: true }], output: '10' }
    ]
  },
  'py-recursion': {
    title: 'Recursion Call Stack (factorial(3))',
    code: [
      'def fact(n):',
      '    if n <= 1: return 1',
      '    return n * fact(n - 1)',
      'print(fact(3))'
    ],
    steps: [
      { line: 3, explanation: 'Push fact(3) onto call stack (needs 3 * fact(2)).', vars: { n: 3 }, nodes: [{ label: 'fact(3)', active: true }], output: '' },
      { line: 2, explanation: 'Push fact(2) onto call stack (needs 2 * fact(1)).', vars: { n: 2 }, nodes: [{ label: 'fact(3)' }, { label: 'fact(2)', active: true }], output: '' },
      { line: 1, explanation: 'Push fact(1): hits base case n <= 1 -> returns 1!', vars: { n: 1, ret: 1 }, nodes: [{ label: 'fact(3)' }, { label: 'fact(2)' }, { label: 'fact(1)=1', found: true }], output: '' },
      { line: 2, explanation: 'Unwind stack: fact(2) = 2 * 1 = 2; fact(3) = 3 * 2 = 6.', vars: { result: 6 }, nodes: [{ label: 'fact(3) = 6', found: true }], output: '6' }
    ]
  },
  'py-oop': {
    title: 'OOP: Class, Constructor, Inheritance & Override',
    code: [
      'class Animal:',
      '    def speak(self): return "..."',
      'class Dog(Animal):',
      '    def speak(self): return "Woof!"',
      'd = Dog(); print(d.speak())'
    ],
    steps: [
      { line: 0, explanation: 'Define parent blueprint class Animal.', vars: { class: 'Animal' }, nodes: [{ label: 'Class Animal', active: true }], output: '' },
      { line: 2, explanation: 'Dog inherits from Animal and overrides speak().', vars: { child: 'Dog(Animal)' }, nodes: [{ label: 'Animal' }, { label: 'Dog (overrides speak)', active: true }], output: '' },
      { line: 4, explanation: 'Instantiate d = Dog() and invoke polymorphic d.speak().', vars: { d: 'Dog instance' }, nodes: [{ label: 'd.speak() -> "Woof!"', found: true }], output: 'Woof!' }
    ]
  },
  'py-exceptions': {
    title: 'Exception Handling (Try-Except-Finally)',
    code: [
      'try:',
      '    x = 10 / 0',
      'except ZeroDivisionError:',
      '    print("Handled!")',
      'finally:',
      '    print("Cleanup")'
    ],
    steps: [
      { line: 0, explanation: 'Enter try block.', vars: {}, nodes: [{ label: 'try:', active: true }], output: '' },
      { line: 1, explanation: '10 / 0 raises ZeroDivisionError! Remaining try lines abort.', vars: { error: 'ZeroDivisionError' }, nodes: [{ label: '10 / 0 ERROR', active: true }], output: '' },
      { line: 2, explanation: 'Matching except ZeroDivisionError catches it and prints "Handled!".', vars: { error: 'Caught' }, nodes: [{ label: 'except: Handled!', found: true }], output: 'Handled!' },
      { line: 4, explanation: 'finally block ALWAYS executes for cleanup.', vars: { status: 'Done' }, nodes: [{ label: 'finally: Cleanup', found: true }], output: 'Handled!\nCleanup' }
    ]
  },
  'py-binary-search': {
    title: 'Binary Search: Target 31 in Sorted Array',
    code: [
      'arr = [3, 8, 12, 17, 23, 31, 38, 42, 56]',
      'low, high = 0, len(arr) - 1',
      'while low <= high:',
      '    mid = (low + high) // 2',
      '    if arr[mid] == 31: return mid'
    ],
    steps: [
      {
        line: 1,
        explanation: 'Initialize pointers: low = 0 (val 3), high = 8 (val 56). Target = 31.',
        vars: { low: 0, high: 8, target: 31 },
        nodes: [
          { label: '0:3', pointer: 'L' }, { label: '1:8' }, { label: '2:12' }, { label: '3:17' },
          { label: '4:23' }, { label: '5:31' }, { label: '6:38' }, { label: '7:42' }, { label: '8:56', pointer: 'H' }
        ],
        output: ''
      },
      {
        line: 3,
        explanation: 'mid = (0 + 8) // 2 = 4. arr[4] = 23 < 31, so search right half (low = mid + 1 = 5).',
        vars: { low: 0, mid: 4, high: 8, 'arr[mid]': 23 },
        nodes: [
          { label: '0:3', dim: true }, { label: '1:8', dim: true }, { label: '2:12', dim: true }, { label: '3:17', dim: true },
          { label: '4:23', active: true, pointer: 'M' }, { label: '5:31' }, { label: '6:38' }, { label: '7:42' }, { label: '8:56', pointer: 'H' }
        ],
        output: ''
      },
      {
        line: 3,
        explanation: 'Now low = 5, high = 8. mid = (5 + 8) // 2 = 6. arr[6] = 38 > 31, so search left (high = 5).',
        vars: { low: 5, mid: 6, high: 8, 'arr[mid]': 38 },
        nodes: [
          { label: '0:3', dim: true }, { label: '1:8', dim: true }, { label: '2:12', dim: true }, { label: '3:17', dim: true },
          { label: '4:23', dim: true }, { label: '5:31', pointer: 'L' }, { label: '6:38', active: true, pointer: 'M' }, { label: '7:42', dim: true }, { label: '8:56', pointer: 'H' }
        ],
        output: ''
      },
      {
        line: 4,
        explanation: 'Now low = 5, high = 5. mid = 5. arr[5] == 31! Target found at index 5!',
        vars: { low: 5, mid: 5, high: 5, 'arr[mid]': 31 },
        nodes: [
          { label: '0:3', dim: true }, { label: '1:8', dim: true }, { label: '2:12', dim: true }, { label: '3:17', dim: true },
          { label: '4:23', dim: true }, { label: '5:31', found: true, pointer: 'FOUND!' }, { label: '6:38', dim: true }, { label: '7:42', dim: true }, { label: '8:56', dim: true }
        ],
        output: 'Target 31 found at index 5'
      }
    ]
  },
  'py-linear-search': {
    title: 'Linear Search Sequential Scan',
    code: [
      'arr = [12, 7, 31, 19]',
      'for i, val in enumerate(arr):',
      '    if val == 31: return i'
    ],
    steps: [
      { line: 1, explanation: 'Check index 0: 12 != 31.', vars: { i: 0, val: 12 }, nodes: [{ label: '0:12', active: true }, { label: '1:7' }, { label: '2:31' }, { label: '3:19' }], output: '' },
      { line: 1, explanation: 'Check index 1: 7 != 31.', vars: { i: 1, val: 7 }, nodes: [{ label: '0:12', dim: true }, { label: '1:7', active: true }, { label: '2:31' }, { label: '3:19' }], output: '' },
      { line: 2, explanation: 'Check index 2: 31 == 31! Target found at index 2.', vars: { i: 2, val: 31 }, nodes: [{ label: '0:12', dim: true }, { label: '1:7', dim: true }, { label: '2:31', found: true }, { label: '3:19' }], output: 'Found at index 2' }
    ]
  },
  'py-sorting': {
    title: 'Sorting Elements (Bubble Sort Pass)',
    code: [
      'arr = [30, 10, 20]',
      '# Compare & swap adjacent',
      'arr.sort()'
    ],
    steps: [
      { line: 0, explanation: 'Initial unsorted list: [30, 10, 20].', vars: { arr: '[30, 10, 20]' }, nodes: [{ label: '30', active: true }, { label: '10', active: true }, { label: '20' }], output: '' },
      { line: 1, explanation: '30 > 10 -> swap -> [10, 30, 20].', vars: { arr: '[10, 30, 20]' }, nodes: [{ label: '10' }, { label: '30', active: true }, { label: '20', active: true }], output: '' },
      { line: 2, explanation: '30 > 20 -> swap -> [10, 20, 30] sorted!', vars: { arr: '[10, 20, 30]' }, nodes: [{ label: '10', found: true }, { label: '20', found: true }, { label: '30', found: true }], output: '[10, 20, 30]' }
    ]
  },
  'html-dom': {
    title: 'How HTML Tags Build Webpage Elements',
    code: [
      '<header><h1>Title</h1></header>',
      '<main><p>Paragraph</p></main>',
      '<ul><li>Item 1</li></ul>'
    ],
    steps: [
      { line: 0, explanation: '<header> + <h1> creates the top semantic heading landmark.', vars: { tag: '<h1>' }, nodes: [{ label: '<header><h1>Title</h1></header>', active: true }], output: '' },
      { line: 1, explanation: '<main> + <p> adds the main body paragraph.', vars: { tag: '<p>' }, nodes: [{ label: '<header>' }, { label: '<main><p>...</p></main>', active: true }], output: '' },
      { line: 2, explanation: '<ul><li> renders a bulleted list item.', vars: { tag: '<ul>' }, nodes: [{ label: 'Page Tree Ready', found: true }], output: 'Rendered HTML5 Document' }
    ]
  },
  'css-box': {
    title: 'CSS Box Model Layers',
    code: [
      '.box {',
      '  padding: 16px;',
      '  border: 4px solid blue;',
      '  margin: 20px;',
      '}'
    ],
    steps: [
      { line: 0, explanation: 'Innermost layer: Content (text/image).', vars: { layer: 'Content' }, nodes: [{ label: '1. Content', active: true }], output: '' },
      { line: 1, explanation: 'Padding adds breathing room inside the border.', vars: { layer: 'Padding: 16px' }, nodes: [{ label: '1. Content' }, { label: '2. Padding', active: true }], output: '' },
      { line: 2, explanation: 'Border wraps around padding and content.', vars: { layer: 'Border: 4px' }, nodes: [{ label: 'Content' }, { label: 'Padding' }, { label: '3. Border', active: true }], output: '' },
      { line: 3, explanation: 'Margin creates outer space separating neighboring elements.', vars: { layer: 'Margin: 20px' }, nodes: [{ label: 'Content' }, { label: 'Padding' }, { label: 'Border' }, { label: '4. Margin', found: true }], output: 'Box Model Complete' }
    ]
  },
  'js-async': {
    title: 'JavaScript Promises & Async/Await',
    code: [
      'async function loadData() {',
      '  const res = await fetchData();',
      '  return res;',
      '}'
    ],
    steps: [
      { line: 0, explanation: 'Call async function loadData() -> returns pending Promise.', vars: { state: 'pending' }, nodes: [{ label: 'Promise: Pending', active: true }], output: '' },
      { line: 1, explanation: 'await pauses loadData() without blocking the browser UI thread.', vars: { state: 'awaiting' }, nodes: [{ label: 'Event Loop Free', active: true }], output: '' },
      { line: 2, explanation: 'Promise resolves! Execution resumes and returns data.', vars: { state: 'fulfilled', res: 'OK' }, nodes: [{ label: 'Promise: Fulfilled', found: true }], output: 'Data Loaded!' }
    ]
  },
  'java-jvm': {
    title: 'Java JDK, JRE & JVM Execution Pipeline',
    code: [
      '// Main.java (Source)',
      'javac Main.java  // -> Main.class',
      'java Main        // -> JVM executes'
    ],
    steps: [
      { line: 0, explanation: 'Write human-readable Java code in Main.java.', vars: { file: 'Main.java' }, nodes: [{ label: 'Main.java', active: true }], output: '' },
      { line: 1, explanation: 'JDK javac compiles source into platform-independent Bytecode (Main.class).', vars: { file: 'Main.class' }, nodes: [{ label: 'Main.java' }, { label: 'Main.class (Bytecode)', active: true }], output: '' },
      { line: 2, explanation: 'JVM (inside JRE) loads, verifies, and JIT-compiles Bytecode to native CPU instructions.', vars: { runtime: 'JVM' }, nodes: [{ label: 'JVM -> Native Output', found: true }], output: 'Program Executed!' }
    ]
  }
};

window.CodeLearnData.getAnimationForTopic = function (topic) {
  const anims = window.CodeLearnData.animations;
  if (!topic) return anims['py-variables'];

  const name = (topic.name || '').toLowerCase();
  const cat = (topic.category || '').toLowerCase();

  if (topic.language === 'python') {
    if (name.includes('binary search')) return anims['py-binary-search'];
    if (name.includes('linear search')) return anims['py-linear-search'];
    if (name.includes('sort')) return anims['py-sorting'];
    if (name.includes('variable') || name.includes('constant')) return anims['py-variables'];
    if (cat.includes('data type')) return anims['py-datatypes'];
    if (cat.includes('operator')) return anims['py-operators'];
    if (cat.includes('conditional')) return anims['py-ifelse'];
    if (name.includes('while')) return anims['py-while'];
    if (cat.includes('loop')) return anims['py-for'];
    if (name.includes('set')) return anims['py-sets'];
    if (name.includes('dict')) return anims['py-dicts'];
    if (cat.includes('collection') || name.includes('list')) return anims['py-lists'];
    if (name.includes('recursion')) return anims['py-recursion'];
    if (cat.includes('function')) return anims['py-functions'];
    if (cat.includes('object-oriented')) return anims['py-oop'];
    if (cat.includes('exception')) return anims['py-exceptions'];
  }
  if (topic.language === 'html') return anims['html-dom'];
  if (topic.language === 'css') return anims['css-box'];
  if (topic.language === 'javascript') return anims['js-async'];
  if (topic.language === 'java') return anims['java-jvm'];

  // Custom fallback using the topic's own code
  const lines = (topic.codeExample || topic.syntax || '').split('\n').slice(0, 6);
  return {
    title: `${topic.name} — Step-by-Step Execution`,
    code: lines,
    steps: [
      { line: 0, explanation: `Setup: ${topic.definition}`, vars: { topic: topic.name }, nodes: [{ label: 'Step 1: Initialize', active: true }], output: '' },
      { line: Math.min(1, lines.length - 1), explanation: (topic.importantPoints && topic.importantPoints[0]) || 'Execute core statement.', vars: { stage: 'Running' }, nodes: [{ label: 'Step 2: Execute', active: true }], output: '' },
      { line: lines.length - 1, explanation: 'Execution completes with expected output.', vars: { status: 'Done' }, nodes: [{ label: 'Completed ✓', found: true }], output: topic.output || 'Done' }
    ]
  };
};
