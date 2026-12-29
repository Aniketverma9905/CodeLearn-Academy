/* CodeLearn Academy - Handwritten Short Notes Engine & Topic-Specific Diagrams */
window.CodeLearnData = window.CodeLearnData || {};

window.CodeLearnData.getShortNoteForTopic = function (topic) {
  if (!topic) return null;

  const memoryTricks = {
    'Python Fundamentals': 'Think of variables as sticky-note labels attached to boxes in memory!',
    'Python Data Types': 'Mutable = List, Dict, Set (LDS = "Live Data Structures"); Immutable = Int, Float, Str, Tuple.',
    'Python Operators': 'PEMDAS + Bitwise: ** > * / // % > + - > Comparisons > not > and > or.',
    'Conditional Statements': 'If = Gatekeeper; Elif = Next Gate; Else = Fallback Door.',
    'Loops': 'For = Known count/sequence; While = Condition-controlled; Break = Emergency Exit; Continue = Skip Turn.',
    'Strings': 'Strings are IMMUTABLE: slicing & methods always return a brand-new string!',
    'Collections': 'List [] (ordered, changeable), Tuple () (locked), Set {} (unique), Dict {k:v} (lookup map).',
    'Functions': 'DRY: Don\'t Repeat Yourself — Parameters in def, Arguments in call, Return sends value back.',
    'Object-Oriented Programming': 'Class = Blueprint, Object = House, __init__ = Builder, self = "This House".',
    'Exception Handling': 'try (risky) -> except (catch) -> else (if clean) -> finally (always cleanup).',
    'File Handling': 'Always use "with open(...) as f:" so Python closes the door automatically!',
    'Advanced Python': 'Generators yield lazily; Decorators wrap functions with @; venv isolates packages.',
    'HTML Basics': 'HTML = Skeleton of the webpage. Every tag opens <tag> and closes </tag> (except void tags).',
    'CSS Basics': 'Selector { Property: Value; } — Box Model inside-out: Content -> Padding -> Border -> Margin.',
    'JS Fundamentals': 'Use const by default, let when changing, === for strict equality, and never var.',
    'Java Architecture': 'JDK = JRE + javac; JRE = JVM + Libraries; JVM executes .class Bytecode!'
  };

  const trick = memoryTricks[topic.category] ||
    `Focus on ${topic.name}: remember the syntax (${(topic.syntax || '').split('\n')[0]}) and trace the expected output step by step.`;

  const diagramSvg = buildHandDiagramSvg(topic);

  return {
    topicId: topic.id,
    language: topic.language,
    difficulty: topic.difficulty,
    examImportant: !!topic.examImportant,
    heading: topic.name,
    shortDefinition: topic.definition,
    importantPoints: (topic.importantPoints && topic.importantPoints.length)
      ? topic.importantPoints
      : [`Core concept in ${topic.category}`, `Difficulty: ${topic.difficulty}`],
    syntax: topic.syntax || '// See example below',
    example: topic.codeExample || '',
    output: topic.output || '',
    commonMistakes: topic.commonMistakes || ['Check syntax carefully before running'],
    examQuestions: (topic.practiceQuestions && topic.practiceQuestions.length)
      ? topic.practiceQuestions
      : [`Define ${topic.name} with a neat example.`, `List two common mistakes in ${topic.name}.`],
    revisionTip: `Revise ${topic.name} by writing the syntax once from memory and tracing: ${(topic.output || '').split('\n')[0]}`,
    memoryTrick: trick,
    diagramSvg
  };

  function buildHandDiagramSvg(t) {
    const safeName = (t.name || '').replace(/[<>&]/g, '');
    const safeCat = (t.category || '').replace(/[<>&]/g, '');
    return `<svg viewBox="0 0 520 110" width="100%" height="110" xmlns="http://www.w3.org/2000/svg">
      <rect x="8" y="18" width="145" height="70" rx="10" fill="#dbeafe" stroke="#2563eb" stroke-width="2" stroke-dasharray="5,3"/>
      <text x="80" y="48" text-anchor="middle" font-family="Patrick Hand, cursive" font-size="14" fill="#1e3a8a" font-weight="bold">${safeCat.slice(0, 18)}</text>
      <text x="80" y="68" text-anchor="middle" font-family="Patrick Hand, cursive" font-size="12" fill="#475569">Input / Concept</text>
      <path d="M160 53 L200 53 M192 46 L202 53 L192 60" stroke="#ef4444" stroke-width="2.5" fill="none" stroke-linecap="round"/>
      <rect x="208" y="18" width="150" height="70" rx="10" fill="#fef08a" stroke="#ca8a04" stroke-width="2"/>
      <text x="283" y="48" text-anchor="middle" font-family="Patrick Hand, cursive" font-size="14" fill="#0f172a" font-weight="bold">${safeName.slice(0, 19)}</text>
      <text x="283" y="68" text-anchor="middle" font-family="Patrick Hand, cursive" font-size="12" fill="#475569">Core Rule / Syntax</text>
      <path d="M365 53 L405 53 M397 46 L407 53 L397 60" stroke="#16a34a" stroke-width="2.5" fill="none" stroke-linecap="round"/>
      <rect x="412" y="18" width="100" height="70" rx="10" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/>
      <text x="462" y="50" text-anchor="middle" font-family="Patrick Hand, cursive" font-size="14" fill="#166534" font-weight="bold">Output</text>
      <text x="462" y="68" text-anchor="middle" font-family="Patrick Hand, cursive" font-size="12" fill="#475569">Verified ✓</text>
    </svg>`;
  }
};
