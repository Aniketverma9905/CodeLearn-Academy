/* CodeLearn Academy - Interactive Code Lab */
(function () {
  const EXAMPLES = {
    html: `<!DOCTYPE html>\n<html>\n<body style="font-family:sans-serif;padding:16px;">\n  <h2 style="color:#2563eb;">Hello from CodeLearn Lab!</h2>\n  <p>Edit this HTML and click <strong>Run Code</strong>.</p>\n  <button onclick="alert('Button clicked!')">Click Me</button>\n</body>\n</html>`,
    css: `<style>\n  .card {\n    background: linear-gradient(135deg, #2563eb, #7c3aed);\n    color: white;\n    padding: 20px;\n    border-radius: 14px;\n    font-family: sans-serif;\n    text-align: center;\n  }\n</style>\n<div class="card">\n  <h2>CSS3 Live Preview</h2>\n  <p>Styled with gradients and border-radius!</p>\n</div>`,
    javascript: `const nums = [1, 2, 3, 4, 5];\nconst squares = nums.map(n => n * n);\nconsole.log("Numbers:", nums);\nconsole.log("Squares:", squares);\nconsole.log("Sum:", squares.reduce((a, b) => a + b, 0));`,
    python: `# Python Example (Run locally in VS Code: python3 main.py)\ndef factorial(n):\n    return 1 if n <= 1 else n * factorial(n - 1)\n\nfor i in range(1, 6):\n    print(f"{i}! = {factorial(i)}")`,
    java: `// Java Example (Run locally: javac Main.java && java Main)\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println("Hello from CodeLearn Java Lab!");\n    }\n}`
  };

  function init() {
    const langSel = document.getElementById('labLangSelect');
    const editor = document.getElementById('labCodeEditor');
    const runBtn = document.getElementById('labRunBtn');
    const resetBtn = document.getElementById('labResetBtn');
    const copyBtn = document.getElementById('labCopyBtn');

    if (!langSel || !editor) return;

    function loadTemplate() {
      editor.value = EXAMPLES[langSel.value] || '';
      runCode();
    }

    function runCode() {
      const lang = langSel.value;
      const code = editor.value;
      const consoleBox = document.getElementById('labConsoleOutput');
      const previewFrame = document.getElementById('labLivePreview');

      if (lang === 'html' || lang === 'css') {
        previewFrame.style.display = 'block';
        previewFrame.srcdoc = code;
        consoleBox.textContent = `Rendered live ${lang.toUpperCase()} preview above.`;
        return;
      }

      if (lang === 'javascript') {
        previewFrame.style.display = 'none';
        const logs = [];
        const origLog = console.log;
        try {
          console.log = (...args) => {
            logs.push(args.map(a => (typeof a === 'object' ? JSON.stringify(a) : String(a))).join(' '));
          };
          new Function(code)();
          consoleBox.textContent = logs.length ? logs.join('\n') : '(Executed with no console output)';
        } catch (err) {
          consoleBox.textContent = `Error: ${err.message}`;
        } finally {
          console.log = origLog;
        }
        return;
      }

      // Honest limitation notice for Python & Java in static browser environment
      previewFrame.style.display = 'none';
      consoleBox.textContent =
        `[Execution Unavailable in Static Browser]\n` +
        `Live ${lang.toUpperCase()} execution requires a server-side runtime or compiler, which is not available on static GitHub Pages.\n` +
        `Please copy this code and run it in VS Code terminal:\n` +
        (lang === 'python' ? '  python3 script.py' : '  javac Main.java && java Main');
    }

    langSel.addEventListener('change', loadTemplate);
    runBtn.addEventListener('click', runCode);
    resetBtn.addEventListener('click', loadTemplate);
    copyBtn.addEventListener('click', () => CodeLearnApp.copyText(editor.value, 'Lab code copied!'));

    loadTemplate();
  }

  document.addEventListener('DOMContentLoaded', init);
})();
