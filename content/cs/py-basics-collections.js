/* FULL CHAPTER — Python Fundamentals, Control Flow and Core Collections (Strings, Lists, Tuples, Sets, Dicts):
   features of Python (interpreted, dynamically typed, high-level, indentation blocks), interactive vs script mode,
   Python tokens (keywords, identifiers, literals, operators, punctuators); core data types (int, float, complex, bool,
   str, NoneType), mutable vs immutable objects (id(), aliasing vs copying), type() and explicit type conversion;
   operators, expressions & precedence (/, // with negatives, %, ** right-associative, chained relational comparisons,
   short-circuit logical return values, is vs ==, in, bitwise), input() and print(..., sep=, end=); flow of control
   (if/elif/else, for with range(), while, break, continue, pass, for...else / while...else); strings (immutability,
   positive/negative indexing, slicing including s[::-1] & out-of-bounds safety, essential methods); lists (mutability,
   indexing/slicing, shallow vs deep copy, append vs extend, sort vs sorted, list comprehensions); tuples (immutability,
   single-element (5,) trap, packing/unpacking, dict keys, mutable elements inside tuples); sets (unordered, unique,
   hashable, set() vs {}, set algebra | & - ^, remove vs discard); dictionaries (immutable keys, insertion-ordered since
   Python 3.7, d[k] vs d.get(), keys/values/items/update/pop/setdefault, nested dicts); exam facts, NCERT output traps
   and revision strategy. Covers syllabus chapters PY.1 and PY.2 (NCERT Class 11–12 CS core for STET Paper II and BPSC TRE).
   Written for Bihar Exam Academy 2027 (original explanations). Every Python output verified under Python 3.
   Practice questions are AI-generated (labelled). */
(function () {
var S = 'font-family:var(--sans)';
function t(x, y, s, o) { o = o || {}; return '<text x="' + x + '" y="' + y + '" font-size="' + (o.size || 13) + '"' + (o.anchor ? ' text-anchor="' + o.anchor + '"' : '') + (o.bold ? ' font-weight="700"' : '') + (o.mono ? ' font-family="var(--mono)"' : '') + ' fill="' + (o.fill || 'var(--ink)') + '">' + s + '</text>'; }
function rect(x, y, w, h, fill, rx, stroke) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (rx == null ? 4 : rx) + '" fill="' + fill + '" stroke="' + (stroke || 'var(--line)') + '"/>'; }
function line(x1, y1, x2, y2, col, w, dash) { return '<path d="M' + x1 + ',' + y1 + ' L' + x2 + ',' + y2 + '" stroke="' + (col || 'var(--ink2)') + '" stroke-width="' + (w || 1.4) + '" fill="none"' + (dash ? ' stroke-dasharray="5 4"' : '') + '/>'; }
function circ(cx, cy, r, fill, stroke) { return '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="' + (fill || 'var(--surface)') + '" stroke="' + (stroke || 'var(--ink2)') + '" stroke-width="1.6"/>'; }
function head(x1, y1, x2, y2, col) { var a = Math.atan2(y2 - y1, x2 - x1), h = 7; return '<path d="M' + x2 + ',' + y2 + ' L' + (x2 - h * Math.cos(a - 0.4)).toFixed(1) + ',' + (y2 - h * Math.sin(a - 0.4)).toFixed(1) + ' L' + (x2 - h * Math.cos(a + 0.4)).toFixed(1) + ',' + (y2 - h * Math.sin(a + 0.4)).toFixed(1) + ' Z" fill="' + (col || 'var(--ink2)') + '"/>'; }
function arrow(x1, y1, x2, y2, col, dash) { return line(x1, y1, x2, y2, col, col ? 2 : 1.4, dash) + head(x1, y1, x2, y2, col); }
var HI = 'var(--accent-soft, #fde8c8)', DIM = 'var(--surface2, #eef0f3)', OK = 'var(--ok-soft, #d8f0dc)', ACC = 'var(--accent, #c2410c)';

var mutabilitySvg = (function () {
  var o = '<svg viewBox="0 0 680 250" role="img" aria-label="Mutable vs immutable memory references in Python. Left side shows immutable int: a and b point to 10; after a += 5, a is rebound to a new object 15 with a new id while b still points to 10. Right side shows mutable list: x and y point to the same list [1, 2]; after x.append(3), the object changes in place to [1, 2, 3] with the same id so both x and y see the change." style="' + S + ';max-width:680px;width:100%">';
  // Left panel: Immutable
  o += rect(10, 12, 322, 226, 'var(--surface)', 8);
  o += t(171, 34, 'Immutable (int, float, str, tuple)', { anchor: 'middle', size: 13, bold: true });
  o += t(171, 52, 'a = 10; b = a; a += 5', { anchor: 'middle', size: 11, mono: true, fill: 'var(--ink2)' });
  o += rect(30, 74, 48, 28, DIM, 5) + t(54, 93, 'a', { anchor: 'middle', bold: true, mono: true });
  o += rect(30, 134, 48, 28, DIM, 5) + t(54, 153, 'b', { anchor: 'middle', bold: true, mono: true });
  o += rect(184, 68, 126, 40, HI, 6, ACC) + t(247, 86, 'int: 15', { anchor: 'middle', bold: true, mono: true }) + t(247, 102, 'new id #204', { anchor: 'middle', size: 10, fill: ACC });
  o += rect(184, 128, 126, 40, OK, 6) + t(247, 146, 'int: 10', { anchor: 'middle', bold: true, mono: true }) + t(247, 162, 'old id #101', { anchor: 'middle', size: 10, fill: 'var(--ink2)' });
  o += arrow(78, 88, 182, 88, ACC);
  o += arrow(78, 148, 182, 148, 'var(--ink2)');
  o += line(78, 96, 182, 138, 'var(--ink2)', 1.2, true);
  o += t(128, 124, 'old link', { anchor: 'middle', size: 10, fill: 'var(--ink2)' });
  o += t(171, 200, 'Rebinding creates a NEW object.', { anchor: 'middle', size: 11, bold: true, fill: ACC });
  o += t(171, 218, 'b stays 10; id(a) changes.', { anchor: 'middle', size: 11, fill: 'var(--ink2)' });
  // Right panel: Mutable
  o += rect(348, 12, 322, 226, 'var(--surface)', 8);
  o += t(509, 34, 'Mutable (list, dict, set)', { anchor: 'middle', size: 13, bold: true });
  o += t(509, 52, 'x = [1, 2]; y = x; x.append(3)', { anchor: 'middle', size: 11, mono: true, fill: 'var(--ink2)' });
  o += rect(368, 76, 48, 28, DIM, 5) + t(392, 95, 'x', { anchor: 'middle', bold: true, mono: true });
  o += rect(368, 134, 48, 28, DIM, 5) + t(392, 153, 'y', { anchor: 'middle', bold: true, mono: true });
  o += rect(496, 88, 154, 62, OK, 6, ACC);
  o += t(573, 112, 'list: [1, 2, 3]', { anchor: 'middle', bold: true, mono: true });
  o += t(573, 132, 'SAME id #509', { anchor: 'middle', size: 11, bold: true, fill: ACC });
  o += arrow(416, 90, 494, 110, ACC);
  o += arrow(416, 148, 494, 128, ACC);
  o += t(509, 200, 'In-place edit keeps the SAME object.', { anchor: 'middle', size: 11, bold: true, fill: ACC });
  o += t(509, 218, 'Both x and y see [1, 2, 3]; x is y is True.', { anchor: 'middle', size: 11, fill: 'var(--ink2)' });
  return o + '</svg>';
})();

var forElseSvg = (function () {
  var o = '<svg viewBox="0 0 680 235" role="img" aria-label="Flowchart of Python for...else and while...else loops. If the loop exhausts naturally without hitting break, the else block executes. If a break statement runs inside the loop body, control jumps straight past the else block to the next statement." style="' + S + ';max-width:680px;width:100%">';
  o += rect(18, 84, 132, 54, DIM, 8) + t(84, 108, 'Loop header', { anchor: 'middle', bold: true, size: 12 }) + t(84, 125, 'more items?', { anchor: 'middle', size: 11, fill: 'var(--ink2)' });
  o += rect(212, 22, 146, 52, HI, 8, ACC) + t(285, 45, 'Loop body', { anchor: 'middle', bold: true, size: 12 }) + t(285, 62, 'runs each step', { anchor: 'middle', size: 11, fill: 'var(--ink2)' });
  o += rect(418, 22, 112, 52, DIM, 8) + t(474, 45, 'Hit break?', { anchor: 'middle', bold: true, size: 12 }) + t(474, 62, 'early exit', { anchor: 'middle', size: 11, fill: 'var(--ink2)' });
  o += rect(212, 152, 186, 56, OK, 8, ACC) + t(305, 176, 'else: block RUNS', { anchor: 'middle', bold: true, size: 12, fill: ACC }) + t(305, 195, '(only if NO break ran)', { anchor: 'middle', size: 11, fill: 'var(--ink2)' });
  o += rect(552, 152, 114, 56, DIM, 8) + t(609, 176, 'After loop', { anchor: 'middle', bold: true, size: 12 }) + t(609, 195, 'next code', { anchor: 'middle', size: 11, fill: 'var(--ink2)' });
  // Arrows
  o += arrow(150, 96, 210, 56, 'var(--ink2)') + t(164, 66, 'Yes', { size: 11, bold: true });
  o += arrow(358, 48, 416, 48, 'var(--ink2)');
  // No break -> back to loop header
  o += line(474, 74, 474, 112, 'var(--ink2)', 1.4) + arrow(474, 112, 152, 112, 'var(--ink2)') + t(320, 106, 'No (next iteration)', { anchor: 'middle', size: 11, fill: 'var(--ink2)' });
  // Yes break -> skip else
  o += line(530, 48, 609, 48, ACC, 2) + arrow(609, 48, 609, 150, ACC);
  o += t(572, 38, 'Yes: SKIP else!', { anchor: 'middle', size: 11, bold: true, fill: ACC });
  // Loop exhausted -> else block
  o += line(84, 138, 84, 180, ACC, 2) + arrow(84, 180, 210, 180, ACC);
  o += t(136, 172, 'No (exhausted)', { anchor: 'middle', size: 11, bold: true, fill: ACC });
  // Else -> after loop
  o += arrow(398, 180, 550, 180, 'var(--ink2)');
  return o + '</svg>';
})();

var stringIndexSvg = (function () {
  var o = '<svg viewBox="0 0 680 230" role="img" aria-label="Positive and negative indexing of the string PYTHON. Positive indices run left to right from 0 to 5; negative indices run right to left from -1 to -6. Highlighted slice s[1:4] selects YTH, and s[::-1] reverses the string to NOHTYP." style="' + S + ';max-width:680px;width:100%">';
  o += t(340, 24, 's = "PYTHON"   (len(s) = 6, immutable sequence)', { anchor: 'middle', size: 13, bold: true, mono: true });
  var chars = ['P', 'Y', 'T', 'H', 'O', 'N'];
  o += t(58, 62, 'Pos (+)', { anchor: 'end', size: 11, bold: true, fill: 'var(--ink2)' });
  o += t(58, 106, 'Char', { anchor: 'end', size: 11, bold: true });
  o += t(58, 150, 'Neg (−)', { anchor: 'end', size: 11, bold: true, fill: ACC });
  chars.forEach(function (ch, i) {
    var x = 76 + i * 94;
    var inSlice = (i >= 1 && i <= 3);
    o += t(x + 42, 62, String(i), { anchor: 'middle', size: 12, bold: true, mono: true, fill: 'var(--ink2)' });
    o += rect(x, 74, 84, 54, inSlice ? HI : 'var(--surface)', 6, inSlice ? ACC : 'var(--line)');
    o += t(x + 42, 108, "'" + ch + "'", { anchor: 'middle', size: 17, bold: true, mono: true });
    o += t(x + 42, 150, String(i - 6), { anchor: 'middle', size: 12, bold: true, mono: true, fill: ACC });
  });
  // Slice bracket for s[1:4]
  o += line(170, 166, 442, 166, ACC, 2.2) + line(170, 160, 170, 172, ACC, 2.2) + line(442, 160, 442, 172, ACC, 2.2);
  o += t(306, 188, 's[1:4] → "YTH"   (stop index 4 is EXCLUDED)', { anchor: 'middle', size: 12, bold: true, fill: ACC });
  o += t(340, 214, 's[::-1] → "NOHTYP" (reverse)   |   s[2:99] → "THON" (safe, no IndexError)', { anchor: 'middle', size: 11, mono: true, fill: 'var(--ink2)' });
  return o + '</svg>';
})();

var copySvg = (function () {
  var o = '<svg viewBox="0 0 680 245" role="img" aria-label="Comparison of aliasing, shallow copy, and deep copy on a nested list a = [[1, 2], [3, 4]]. Aliasing shares the outer list and inner lists. Shallow copy creates a new outer list but still shares the inner sublists. Deep copy duplicates both the outer list and every inner sublist independently." style="' + S + ';max-width:680px;width:100%">';
  // Column 1: Aliasing
  o += rect(10, 14, 206, 218, 'var(--surface)', 8);
  o += t(113, 36, '1. Aliasing (b = a)', { anchor: 'middle', size: 12, bold: true });
  o += rect(28, 52, 40, 24, DIM, 4) + t(48, 69, 'a', { anchor: 'middle', bold: true, mono: true });
  o += rect(28, 92, 40, 24, DIM, 4) + t(48, 109, 'b', { anchor: 'middle', bold: true, mono: true });
  o += rect(104, 66, 94, 34, HI, 5, ACC) + t(151, 88, 'Outer [ *, * ]', { anchor: 'middle', size: 11, mono: true });
  o += arrow(68, 64, 102, 78, ACC) + arrow(68, 104, 102, 88, ACC);
  o += rect(46, 134, 134, 30, OK, 5) + t(113, 154, 'Inner [1, 2], [3, 4]', { anchor: 'middle', size: 11, mono: true });
  o += arrow(151, 100, 113, 132, 'var(--ink2)');
  o += t(113, 192, 'Same outer + same inner', { anchor: 'middle', size: 11, bold: true, fill: ACC });
  o += t(113, 210, 'b is a → True', { anchor: 'middle', size: 11, mono: true, fill: 'var(--ink2)' });
  // Column 2: Shallow Copy
  o += rect(237, 14, 206, 218, 'var(--surface)', 8);
  o += t(340, 36, '2. Shallow (b = a.copy())', { anchor: 'middle', size: 12, bold: true });
  o += rect(252, 52, 34, 24, DIM, 4) + t(269, 69, 'a', { anchor: 'middle', bold: true, mono: true });
  o += rect(252, 94, 34, 24, DIM, 4) + t(269, 111, 'b', { anchor: 'middle', bold: true, mono: true });
  o += rect(314, 52, 112, 24, OK, 4) + t(370, 69, 'Outer A', { anchor: 'middle', size: 11, mono: true });
  o += rect(314, 94, 112, 24, OK, 4) + t(370, 111, 'Outer B (new)', { anchor: 'middle', size: 11, mono: true });
  o += arrow(286, 64, 312, 64, 'var(--ink2)') + arrow(286, 106, 312, 106, 'var(--ink2)');
  o += rect(274, 142, 134, 28, HI, 5, ACC) + t(341, 160, 'SHARED [1, 2]', { anchor: 'middle', size: 11, bold: true, mono: true, fill: ACC });
  o += arrow(346, 76, 330, 140, ACC) + arrow(370, 118, 355, 140, ACC);
  o += t(340, 192, 'New outer, SHARED inner', { anchor: 'middle', size: 11, bold: true, fill: ACC });
  o += t(340, 210, 'b is a → False; b[0] is a[0] → True', { anchor: 'middle', size: 10, mono: true, fill: 'var(--ink2)' });
  // Column 3: Deep Copy
  o += rect(464, 14, 206, 218, 'var(--surface)', 8);
  o += t(567, 36, '3. Deep (copy.deepcopy(a))', { anchor: 'middle', size: 12, bold: true });
  o += rect(478, 52, 34, 24, DIM, 4) + t(495, 69, 'a', { anchor: 'middle', bold: true, mono: true });
  o += rect(478, 114, 34, 24, DIM, 4) + t(495, 131, 'b', { anchor: 'middle', bold: true, mono: true });
  o += rect(534, 52, 118, 24, OK, 4) + t(593, 69, 'Outer A → [1,2]', { anchor: 'middle', size: 10, mono: true });
  o += rect(534, 114, 118, 24, OK, 4) + t(593, 131, 'Outer B → [1,2]', { anchor: 'middle', size: 10, mono: true });
  o += arrow(512, 64, 532, 64, 'var(--ink2)') + arrow(512, 126, 532, 126, 'var(--ink2)');
  o += t(567, 168, '100% independent clones', { anchor: 'middle', size: 11, bold: true });
  o += t(567, 192, 'Mutating a[0] never affects b', { anchor: 'middle', size: 11, fill: 'var(--ink2)' });
  o += t(567, 210, 'b[0] is a[0] → False', { anchor: 'middle', size: 11, mono: true, fill: ACC });
  return o + '</svg>';
})();

var collectionsSvg = (function () {
  var o = '<svg viewBox="0 0 680 225" role="img" aria-label="Comparison of Python four core collection types: list, tuple, set, and dict across syntax, ordering, mutability, duplicate handling, and typical lookup complexity." style="' + S + ';max-width:680px;width:100%">';
  var cards = [
    ['list', '[1, 2, 2]', 'Ordered', 'Mutable', 'Duplicates OK', 'O(n) search', HI],
    ['tuple', '(1, 2, 2)', 'Ordered', 'Immutable', 'Duplicates OK', 'Dict key OK', OK],
    ['set', '{1, 2}', 'Unordered', 'Mutable*', 'Unique only', 'O(1) lookup', DIM],
    ['dict', "{'a': 1}", 'Ordered 3.7+', 'Mutable', 'Unique keys', 'O(1) by key', HI]
  ];
  cards.forEach(function (c, i) {
    var x = 14 + i * 166;
    o += rect(x, 16, 154, 192, c[6], 8, i === 0 || i === 3 ? ACC : 'var(--line)');
    o += t(x + 77, 42, c[0], { anchor: 'middle', size: 16, bold: true, mono: true });
    o += rect(x + 16, 54, 122, 24, 'var(--surface)', 4) + t(x + 77, 70, c[1], { anchor: 'middle', size: 12, mono: true, fill: ACC });
    o += t(x + 77, 102, c[2], { anchor: 'middle', size: 12, bold: true });
    o += t(x + 77, 126, c[3], { anchor: 'middle', size: 12 });
    o += t(x + 77, 150, c[4], { anchor: 'middle', size: 11, fill: 'var(--ink2)' });
    o += t(x + 77, 176, c[5], { anchor: 'middle', size: 11, bold: true, fill: ACC });
    o += t(x + 77, 198, i === 2 ? '*elements immutable' : i === 1 ? 'single: (5,)' : i === 3 ? 'empty: {}' : 'empty: []', { anchor: 'middle', size: 10, fill: 'var(--ink2)' });
  });
  return o + '</svg>';
})();

BEA.reg.lesson({
  id: 'cs-py-basics-collections',
  title: 'Python Fundamentals, Control Flow and Core Collections (Strings, Lists, Tuples, Sets, Dicts)',
  kind: 'full',
  verifiedNote: 'Every Python code snippet, worked example output, slicing result, floor-division value, and MCQ trace in this chapter was executed and verified under Python 3. Concepts strictly follow NCERT Class 11 Computer Science (Chapters 5–10), NCERT Class 12 Computer Science (Chapter 1 revision), and the official Python 3 documentation. Practice questions are AI-generated (labelled).',
  intro: {
    about: 'A complete, textbook-standard chapter covering Bihar STET Paper II and BPSC TRE Computer Science syllabus units PY.1 (Python basics, tokens, data types, mutability, operators, I/O, and flow of control) and PY.2 (strings, lists, tuples, sets, and dictionaries). Every concept is paired with memory diagrams, verified Python 3 traces, NCERT-style output-prediction traps, and exam-grade practice.',
    why: 'Python programming (PY.1 and PY.2) is the single highest-weightage coding area in NCERT Class 11–12 Computer Science and appears heavily in both Bihar STET Paper II and BPSC TRE Higher Secondary CS papers. Most marks are decided by subtle output-prediction questions — negative floor division (`-7 // 2`), short-circuit `and`/`or` return values, `for...else`, negative string slicing, shallow vs deep copy, `(5,)` single-element tuples, and methods like `list.append()` returning `None`.',
    outcomes: [
      'Explain Python’s core features, interactive vs script execution modes, indentation blocks, and classify every lexical token (keywords, identifiers, literals, operators, punctuators).',
      'Distinguish mutable and immutable built-in types using `id()`, aliasing, and `type()`, and apply explicit type conversions and truthiness rules accurately.',
      'Evaluate complex Python expressions using exact operator precedence, right-associative `**`, negative `//` and `%`, chained comparisons, short-circuit `and`/`or`, and `is` vs `==`.',
      'Trace `if/elif/else`, `for` with `range(start, stop, step)`, `while`, `break`, `continue`, `pass`, and the `for...else` / `while...else` clause without off-by-one errors.',
      'Perform positive/negative indexing, arbitrary slicing (`s[start:stop:step]`, `s[::-1]`), and apply essential string, list, tuple, set, and dictionary methods.',
      'Differentiate aliasing, shallow copying, and deep copying, write conditional list comprehensions, and avoid classic NCERT output-prediction traps.'
    ],
    prereq: [
      'Basic familiarity with variables, arithmetic, and algorithmic problem solving (flowcharts/pseudocode)',
      'Number systems and basic binary bitwise operations (AND, OR, XOR, bit shifts)'
    ]
  },
  topics: [
    {
      id: 't1',
      title: '1. Features of Python, execution modes and Python tokens',
      level: 1,
      blocks: [
        { t: 'p', text: '**Python** is a high-level, general-purpose, interpreted programming language created by **Guido van Rossum** and first released in **1991** (named after the British comedy troupe *Monty Python’s Flying Circus*, not the snake). In NCERT Class 11–12 Computer Science, Python is chosen as the primary teaching language because its syntax reads almost like plain English, letting you focus on problem logic rather than boilerplate memory management.' },
        { t: 'h', text: 'Core features of Python' },
        { t: 'list', items: [
          '**High-level and human-readable:** You write expressive statements (`for item in marks:`) without manually managing CPU registers or raw memory addresses.',
          '**Interpreted (bytecode + VM):** Standard CPython compiles `.py` source code into platform-independent bytecode (`.pyc`) and executes it line-by-line inside the **Python Virtual Machine (PVM)**. Errors surface immediately when execution reaches the faulty line, making debugging fast.',
          '**Dynamically typed:** You never declare a variable’s data type in advance. Writing `x = 10` binds the name `x` to an integer object; writing `x = "Patna"` on the next line rebinds `x` to a string object. Type checking happens at **runtime**, not compile time.',
          '**Indentation-defined blocks:** Unlike C, C++, or Java — which use curly braces `{ }` to group statements — Python uses **leading whitespace (indentation)** (PEP 8 recommends **4 spaces** per level). Mixing tabs and spaces in the same block raises `TabError` or `IndentationError`.',
          '**Free, open-source and portable:** Python runs unchanged across Windows, Linux, and macOS, backed by a massive standard library (*"batteries included"* — `math`, `random`, `statistics`, `csv`, `sqlite3`).',
          '**Multi-paradigm and case-sensitive:** Python supports procedural, object-oriented, and functional styles. Identifiers are strictly **case-sensitive**: `Marks`, `marks`, and `MARKS` are three distinct names.'
        ] },
        { t: 'h', text: 'Interactive mode vs Script mode' },
        { t: 'p', text: 'Python programs can be executed in two distinct modes, and exam questions routinely test the difference between them:' },
        { t: 'table', title: 'Interactive mode vs Script mode in Python', head: ['Feature', 'Interactive mode (REPL)', 'Script mode'], rows: [
          ['How you run it', 'Type statements at the `>>>` prompt (continuation prompt `...`)', 'Write code in a `.py` file (e.g., `app.py`) and run `python3 app.py`'],
          ['Execution style', 'Executes one statement immediately and prints expression values automatically', 'Executes the entire file top-to-bottom; requires explicit `print()` to show output'],
          ['Persistence', 'Code is lost when the session closes', 'Saved permanently on disk; reusable, editable, and shareable'],
          ['Best suited for', 'Testing quick snippets, checking formulas, exploring methods', 'Writing full programs, functions, projects, and exam scripts']
        ] },
        { t: 'callout', kind: 'analogy', title: 'Calculator vs Notebook', text: '**Interactive mode** is like a pocket calculator: you punch in `2 + 3`, press Enter, and see `5` immediately, but nothing is saved for tomorrow. **Script mode** is like writing a full recipe in a notebook so you can edit it, test it again, and hand it to a friend.' },
        { t: 'h', text: 'Python tokens (lexical units)' },
        { t: 'p', text: 'The smallest individual meaningful unit in a Python program is called a **token** (or lexical unit). When Python parses your source code, it breaks every line into five categories of tokens:' },
        { t: 'list', items: [
          '**Keywords (reserved words):** Words with fixed, special meaning to the Python interpreter (such as `if`, `elif`, `else`, `for`, `while`, `def`, `return`, `class`, `import`, `and`, `or`, `not`, `in`, `is`, `lambda`, `try`, `except`, `pass`, `break`, `continue`, `True`, `False`, `None`). Python 3.11+ has **35 hard keywords** (discoverable via `import keyword; keyword.kwlist`). Notice that only **three** keywords begin with a capital letter: **`True`**, **`False`**, and **`None`** — all other 32 keywords are strictly lowercase!',
          '**Identifiers:** User-defined names given to variables, functions, classes, and modules. Rules: (1) may contain only letters (`A–Z`, `a–z`), digits (`0–9`), and underscore (`_`); (2) **cannot start with a digit** (`2rank` is illegal, `_rank2` is legal); (3) **cannot contain spaces or special symbols** (`$`, `@`, `%`, `-`, `.`); (4) **cannot be a keyword** (`class = 12` is a `SyntaxError`); (5) unlimited length and case-sensitive.',
          '**Literals (constants):** Fixed raw data values written directly in code — string literals (`"Bihar"`, `\'CS\'`, multi-line `"""..."""`), numeric literals (`42`, `3.14`, `2+5j`, `0b1010`, `0o17`, `0xFF`), boolean literals (`True`, `False`), and the special literal `None` (denoting absence of a value).',
          '**Operators:** Symbols that trigger computation or comparison on operands (`+`, `-`, `*`, `/`, `//`, `%`, `**`, `==`, `!=`, `<`, `and`, `or`, `not`, `is`, `in`, `&`, `|`, `^`, `<<`, `>>`).',
          '**Punctuators (delimiters):** Structural symbols that organise expressions, blocks, and collections: `( )`, `[ ]`, `{ }`, `:`, `,`, `.`, `=`, `@`, `;`, `#` (single-line comment marker — comments are ignored by the interpreter and are not tokens themselves).'
        ] },
        { t: 'code', lang: 'python', title: 'Inspecting Python keywords and testing identifier validity', code: 'import keyword\nprint(len(keyword.kwlist))      # 35 hard keywords in Python 3.11+\nprint("_score".isidentifier())  # True\nprint("2nd".isidentifier())     # False (starts with digit)\nprint(keyword.iskeyword("True"))# True (capitalized keyword!)' },
        { t: 'example', n: '1.1', level: 1, title: 'Classifying valid and invalid Python identifiers', problem: 'Determine which of the following are valid Python identifiers: `_score`, `2nd_rank`, `class`, `total$`, `Total_Marks`, `True`, `for_loop`.', recognise: 'Check all three rules in order: allowed characters only (letters, digits, `_`), does not start with a digit, and is not a Python keyword.', method: 'Test each candidate against Python’s identifier and keyword rules.', steps: [
          '`_score`: starts with underscore, contains only letters and `_`, not a keyword → **Valid**.',
          '`2nd_rank`: begins with digit `2` → **Invalid**.',
          '`class`: reserved Python keyword → **Invalid**.',
          '`total$`: contains illegal symbol `$` → **Invalid**.',
          '`Total_Marks`: letters and `_` only, starts with letter, not a keyword → **Valid**.',
          '`True`: one of the 3 capitalized Python keywords → **Invalid**.',
          '`for_loop`: although `for` is a keyword, the full token `for_loop` is NOT a keyword → **Valid**.'
        ], answer: 'Valid: `_score`, `Total_Marks`, `for_loop`. Invalid: `2nd_rank`, `class`, `total$`, `True`.', verify: 'Verified via Python 3 `str.isidentifier()` and `keyword.iskeyword()`.' },
        { t: 'callout', kind: 'trap', title: 'The three capitalized keywords & built-in names', text: 'Students often think `true` is a keyword (it is NOT — only `True`, `False`, and `None` are keywords). Conversely, `int`, `list`, `str`, `print`, and `len` are **built-in names**, NOT keywords. Python lets you write `list = 5` without a `SyntaxError`, though doing so shadows the built-in `list()` function and should always be avoided.' },
        { t: 'hinglish', text: '**Hinglish recap:** Python ek **interpreted**, **dynamically typed**, aur **case-sensitive** high-level language hai jisme `{ }` ki jagah **indentation** (spaces) se code block banta hai. Interactive mode (`>>>`) turant result dikhata hai par save nahi hota; Script mode (`.py` file) save aur reuse hota hai. Tokens 5 tarah ke hote hain — **keywords** (35 reserved words, sirf `True`, `False`, `None` capital), **identifiers**, **literals**, **operators**, aur **punctuators**.' }
      ]
    },
    {
      id: 't2',
      title: '2. Data types, mutable vs immutable objects, id(), type() and type conversion',
      level: 1,
      blocks: [
        { t: 'p', text: 'In Python, **everything is an object** stored in memory, and every object carries three permanent or inspectable properties: an **identity** (its unique memory address/ID returned by `id(obj)`), a **type** (its class returned by `type(obj)`), and a **value**. A variable in Python is **not** a box that holds a value (unlike C); instead, a variable is simply a **name tag (reference)** pointing to an object in memory.' },
        { t: 'h', text: 'Core built-in data types' },
        { t: 'table', title: 'Core Python data types and mutability classification', head: ['Category', 'Type', 'Example literal', 'Mutable?', 'Key exam property'], rows: [
          ['Numeric', '`int`', `42`, `-99999999999999999`, 'Immutable', 'Arbitrary precision — no fixed 32/64-bit integer overflow in Python 3'],
          ['Numeric', '`float`', `3.14`, `-0.5`, `1.5e3`, 'Immutable', 'IEEE 754 double-precision (64-bit); `1.5e3` is `1500.0`'],
          ['Numeric', '`complex`', `3 + 4j`, `0 + 1j`, 'Immutable', 'Imaginary unit is `j`/`J` (NOT `i`); `.real` and `.imag` return `float`'],
          ['Boolean', '`bool`', `True`, `False`, 'Immutable', 'Subclass of `int`: `True == 1`, `False == 0`, `isinstance(True, int)` is `True`'],
          ['Sequence', '`str`', `"Bihar"`, `\'CS\'`, 'Immutable', 'Unicode character sequence; no separate `char` type (`type("a")` is `str`)'],
          ['Sequence', '`list`', `[1, "a", 3.5]`, 'Mutable', 'Ordered, heterogeneous, dynamic array'],
          ['Sequence', '`tuple`', `(1, "a")`, `(5,)`, 'Immutable', 'Ordered, heterogeneous; comma defines a tuple'],
          ['Set', '`set`', `{1, 2, 3}`, `set()`, 'Mutable', 'Unordered collection of unique, hashable (immutable) items'],
          ['Mapping', '`dict`', `{"id": 1, "name": "A"}`, 'Mutable', 'Key-value pairs; keys must be immutable/hashable; insertion-ordered (3.7+)'],
          ['Special', '`NoneType`', `None`, 'Immutable', 'Singleton representing absence of a value; default return of void functions']
        ] },
        { t: 'h', text: 'Mutable vs Immutable objects: the heart of Python memory' },
        { t: 'p', text: 'An object is **immutable** if its value cannot be altered in place after creation (`int`, `float`, `complex`, `bool`, `str`, `tuple`, `frozenset`, `NoneType`). When you appear to "modify" an integer with `a += 5` or a string with `s = s + "!"`, Python actually creates a **brand-new object** in memory and rebinds the variable name to that new object — so `id(a)` changes. By contrast, a **mutable** object (`list`, `dict`, `set`) allows its internal content to be modified **in place** while keeping the **exact same `id()`**.' },
        { t: 'svg', svg: mutabilitySvg, title: 'Mutable vs Immutable memory references in Python', caption: 'Rebinding an immutable integer leaves other references untouched, whereas mutating a shared list in place is visible through every alias.' },
        { t: 'p', text: 'This distinction directly explains **aliasing vs copying**. When you write `y = x`, Python does **not** copy the data — it simply attaches a second label `y` to the same object (`id(x) == id(y)` and `x is y` is `True`). For immutable objects like `int` or `str`, aliasing is completely safe because neither variable can mutate the shared object. For mutable objects like `list`, mutating through `x` (`x.append(3)`) silently mutates `y` as well — one of the most frequent bugs and exam traps in Python.' },
        { t: 'code', lang: 'python', title: 'Checking type(), id() and mutability in Python 3', code: 'x = 10\nprint(type(x).__name__, id(x))   # int, e.g. 1407...\nx += 5                           # new int object created\nL = [1, 2]\nold_id = id(L)\nL.append(3)                      # mutated in place\nprint(id(L) == old_id)           # True' },
        { t: 'example', n: '2.1', level: 1, title: 'Tracing id() and aliasing on int vs list', problem: 'Predict the output of the following two snippets:\nSnippet A: `a = 10; b = a; a += 5; print(a, b, a is b)`\nSnippet B: `x = [1, 2]; y = x; x.append(3); print(x, y, x is y)`', recognise: '`int` is immutable (rebinding creates a new object); `list` is mutable (`append` edits in place).', method: 'Track which memory object each variable name points to after every statement.', steps: [
          'In Snippet A, `a = 10` and `b = a` point both names to the `int` object `10`.',
          '`a += 5` computes `15`, allocates/fetches the `int` object `15`, and rebinds `a` to `15`. `b` still points to `10`. Therefore `a` is `15`, `b` is `10`, and `a is b` is `False`.',
          'In Snippet B, `x = [1, 2]` and `y = x` point both names to the same list object.',
          '`x.append(3)` modifies that list object in place (same `id`). Both `x` and `y` now see `[1, 2, 3]`, and `x is y` is `True`.'
        ], answer: 'Snippet A prints `15 10 False`. Snippet B prints `[1, 2, 3] [1, 2, 3] True`.', verify: 'Verified in Python 3: `id(a)` changed after `a += 5`, while `id(x)` stayed identical after `x.append(3)`.' },
        { t: 'h', text: 'Implicit vs Explicit type conversion and truthiness' },
        { t: 'p', text: '**Implicit type conversion (coercion)** happens automatically when Python promotes a narrower numeric type to a wider one to prevent data loss — for instance, `5 + 2.5` automatically promotes `5` (`int`) to `5.0` (`float`) to yield `7.5`, and `True + 4` promotes `True` to `1` to yield `5`. Note that Python **never** implicitly converts a `str` to an `int`: `"5" + 2` raises `TypeError`.' },
        { t: 'p', text: '**Explicit type conversion (type casting)** uses constructor functions: `int(x)`, `float(x)`, `str(x)`, `bool(x)`, `list(x)`, `tuple(x)`, `set(x)`. Watch two crucial exam rules: (1) `int(7.9)` **truncates toward zero** to `7` (it does NOT round to `8`), and `int(-7.9)` truncates to `-7`; (2) `int("3.14")` raises `ValueError` because `"3.14"` is not a valid base-10 integer literal — you must do `int(float("3.14"))`.' },
        { t: 'p', text: 'Every Python value has a Boolean **truthiness** when passed to `bool()` or used in `if`/`while`. Only **falsy** values evaluate to `False`: `False`, `None`, numeric zeros (`0`, `0.0`, `0j`), and **empty collections** (`""`, `[]`, `()`, `{}`, `set()`). **Every other value is truthy** — including negative numbers (`bool(-5)` is `True`), non-empty strings like `"False"` or `"0"` (`bool("False")` is `True`!), and non-empty lists like `[0]` (`bool([0])` is `True`!).' },
        { t: 'example', n: '2.2', level: 2, title: 'Explicit type conversion and truthiness edge cases', problem: 'Evaluate each expression in Python 3: `int("42")`, `int(7.9)`, `int(-7.9)`, `bool("")`, `bool("False")`, `bool([0])`, `bool([])`, `str(3.14)`.', recognise: 'Apply truncation-toward-zero for `int(float)` and the empty-vs-non-empty rule for `bool()`.', method: 'Evaluate each call independently using Python’s conversion rules.', steps: [
          '`int("42")` parses the digit string → `42`.',
          '`int(7.9)` truncates the fractional part → `7`; `int(-7.9)` truncates toward zero → `-7`.',
          '`bool("")` is `False` (empty string), but `bool("False")` is `True` (a 5-character non-empty string!).',
          '`bool([0])` is `True` (a list of length 1 — it is NOT empty even though its element is `0`), while `bool([])` is `False` (empty list).',
          '`str(3.14)` produces the string `\'3.14\'`.'
        ], answer: '`42`, `7`, `-7`, `False`, `True`, `True`, `False`, `\'3.14\'`.', verify: 'Verified directly in Python 3.' },
        { t: 'callout', kind: 'mistake', title: 'Confusing bool("False") and bool("0") with False', text: 'Because `"False"` and `"0"` are **non-empty strings**, `bool("False")` and `bool("0")` are both **`True`**! Only the empty string `""` is falsy. Also remember `type(True)` is `<class \'bool\'>`, while `isinstance(True, int)` is `True`.' },
        { t: 'hinglish', text: '**Hinglish recap:** Python mein **har cheez object hai** — variable sirf us object ka naam (reference) hai. **Immutable** types (`int`, `float`, `bool`, `str`, `tuple`) badalne par naya object banta hai (`id()` badal jaata hai). **Mutable** types (`list`, `dict`, `set`) apni jagah par badal jaate hain (`id()` wahi rehta hai). Aur yaad rakhna: `bool("False")` aur `bool([0])` dono **`True`** hote hain kyunki woh khaali nahi hain!' }
      ]
    },
    {
      id: 't3',
      title: '3. Operators, expressions, precedence, input() and print()',
      level: 1,
      blocks: [
        { t: 'p', text: 'An **expression** combines values, variables, and **operators** to produce a result. Python’s operator semantics contain several high-frequency STET/TRE exam favourites that behave differently from C, C++, or Java — especially true division vs floor division with negative numbers, right-associative exponentiation, chained relational comparisons, and short-circuit `and`/`or` returning an actual operand rather than a Boolean.' },
        { t: 'h', text: 'Arithmetic operators: / vs // (with negatives!), % and **' },
        { t: 'list', items: [
          '**True division (`/`):** In Python 3, `/` **always returns a `float`**, even when dividing evenly: `6 / 2` evaluates to `3.0` (NOT `3`).',
          '**Floor division (`//`):** Divides and rounds the quotient **down toward negative infinity** (`floor(a / b)`), NOT toward zero! For positives, `7 // 2 == 3`. For negatives, `7 / -2 == -3.5`, and rounding *down* toward `−∞` gives **`-4`** (NOT `-3`!). Similarly, `-7 // 2 == -4`, while `-7 // -2 == 3`. If either operand is a `float`, `//` returns a `float` (`7.0 // 2 == 3.0`).',
          '**Modulo (`%`):** Always obeys the exact identity **`a == (a // b) * b + (a % b)`**, so the remainder **`a % b` always carries the sign of the divisor `b`**! Hence `-7 % 2 == 1` (since `(-4)*2 + 1 = -7`) and `7 % -2 == -1` (since `(-4)*(-2) + (-1) = 7`).',
          '**Exponentiation (`**`):** Computes powers (`2 ** 5 == 32`). Crucially, `**` is **right-associative**: `2 ** 3 ** 2` is evaluated as `2 ** (3 ** 2) = 2 ** 9 = 512`, NOT `(2 ** 3) ** 2 = 64`!'
        ] },
        { t: 'example', n: '3.1', level: 2, title: 'Floor division and modulo with negative numbers', problem: 'Compute `-7 // 2`, `-7 % 2`, `7 // -2`, `7 % -2`, and `-10 // 3`, `-10 % 3`.', recognise: 'Python `//` floors toward `−∞`, and `%` satisfies `a == (a // b) * b + (a % b)`.', method: 'Compute exact real quotient, take mathematical floor, then solve for remainder.', steps: [
          '`-7 / 2 = -3.5` → floor toward `−∞` is `-4`. Remainder: `-7 - (-4)*2 = -7 + 8 = 1`.',
          '`7 / -2 = -3.5` → floor toward `−∞` is `-4`. Remainder: `7 - (-4)*(-2) = 7 - 8 = -1`.',
          '`-10 / 3 = -3.333...` → floor toward `−∞` is `-4`. Remainder: `-10 - (-4)*3 = -10 + 12 = 2`.'
        ], answer: '`-7 // 2 = -4`, `-7 % 2 = 1`; `7 // -2 = -4`, `7 % -2 = -1`; `-10 // 3 = -4`, `-10 % 3 = 2`.', verify: 'Check identity: `(-4)*2 + 1 = -7`, `(-4)*(-2) + (-1) = 7`, `(-4)*3 + 2 = -10`. All match Python 3.' },
        { t: 'h', text: 'Relational, logical, identity, membership and bitwise operators' },
        { t: 'list', items: [
          '**Chained relational comparisons:** Python natively supports mathematical chains: `1 < x < 5` means `(1 < x) and (x < 5)` (with `x` evaluated only once). So `1 < 3 < 5` is `True`, and `1 < 5 < 3` is `False` (whereas in C, `1 < 5 < 3` evaluates `(1 < 5)` → `1`, then `1 < 3` → `1`!).',
          '**Logical operators (`not`, `and`, `or`) and short-circuit return values:** Precedence is `not` > `and` > `or`. Crucially, `and` and `or` do **NOT** necessarily return `True`/`False` — they return **one of their operands**! `A and B` returns `A` if `A` is falsy, otherwise returns `B`. `A or B` returns `A` if `A` is truthy, otherwise returns `B`. Thus `10 and 20` returns `20`, `0 and 20` returns `0`, and `10 or 20` returns `10`.',
          '**Identity (`is`, `is not`) vs Equality (`==`, `!=`):** `==` compares **values**, while `is` compares **memory identity (`id(a) == id(b)`)**. Two distinct lists `a = [1, 2]` and `b = [1, 2]` satisfy `a == b` (`True`) but `a is b` (`False`). Always use `is None` / `is not None` when testing for `None`.',
          '**Membership (`in`, `not in`):** Checks whether an item exists in a sequence/collection (`"a" in "Patna"` → `True`; for dicts, `in` checks **keys only**, not values!).',
          '**Bitwise operators:** Operate on integer bits: `&` (AND), `|` (OR), `^` (XOR), `~` (NOT, where `~n == -(n + 1)`, so `~5 == -6`), `<<` (left shift: multiply by `2^{k}`), `>>` (right shift: floor-divide by `2^{k}`).'
        ] },
        { t: 'table', title: 'Python operator precedence (highest to lowest)', head: ['Priority', 'Operators', 'Associativity', 'Exam note'], rows: [
          ['1 (Highest)', '`()` (parentheses), `[ ]`, `{ }`', 'Left to right', 'Overrides all other precedence'],
          ['2', '`**` (exponentiation)', '**Right to left**', '`2 ** 3 ** 2` = `2 ** 9` = `512`'],
          ['3', '`+x`, `-x`, `~x` (unary)', 'Right to left', '`-2 ** 2` = `-(2 ** 2)` = `-4` (power binds tighter than unary `-`!)'],
          ['4', '`*`, `/`, `//`, `%`', 'Left to right', 'Equal precedence; evaluate left to right'],
          ['5', '`+`, `-` (binary)', 'Left to right', 'String `+` concatenates; `*` repeats'],
          ['6', '`<<`, `>>`, then `&`, then `^`, then `|`', 'Left to right', 'Bitwise shifts sit above `&`, `^`, `|`'],
          ['7', '`<`, `<=`, `>`, `>=`, `==`, `!=`, `is`, `in`', 'Chained', 'All comparisons share the same level'],
          ['8', '`not` → `and` → `or`', 'Left to right', '`not` highest, then `and`, then `or` lowest']
        ] },
        { t: 'example', n: '3.2', level: 2, title: 'Precedence, chained comparisons and short-circuit return values', problem: 'Evaluate: (a) `2 ** 3 ** 2`, (b) `10 - 4 // 2 * 3`, (c) `0 or "Bihar" and 42`, (d) `"" and 5 or "STET"`.', recognise: '`**` is right-associative; `//` and `*` tie left-to-right; `and` binds tighter than `or`.', method: 'Parenthesise according to precedence, then evaluate step by step.', steps: [
          '(a) `2 ** (3 ** 2) = 2 ** 9 = 512`.',
          '(b) `//` and `*` have equal precedence left-to-right: `4 // 2 = 2`, then `2 * 3 = 6`, then `10 - 6 = 4`.',
          '(c) `and` precedes `or`: `0 or ("Bihar" and 42)`. `"Bihar"` is truthy, so `"Bihar" and 42` returns `42`. Then `0 or 42` returns `42` (since `0` is falsy).',
          '(d) `("" and 5) or "STET"`. `""` is falsy, so `"" and 5` short-circuits and returns `""`. Then `"" or "STET"` returns `"STET"`.'
        ], answer: '(a) `512`, (b) `4`, (c) `42`, (d) `"STET"`.', verify: 'All four outputs verified in Python 3.' },
        { t: 'h', text: 'Console I/O: input() and print(..., sep=, end=)' },
        { t: 'p', text: 'In Python 3, **`input(prompt)` ALWAYS returns a `str`**, even if the user types `25`. Adding two raw inputs (`input() + input()`) concatenates them as strings (`"10" + "20"` → `"1020"`). To do arithmetic, you must wrap `input()` in `int(...)` or `float(...)`.' },
        { t: 'p', text: 'The **`print(*objects, sep=" ", end="\\n")`** function prints objects separated by `sep` (default: a single space `" "`) and terminated by `end` (default: a newline `"\\n"`). Overriding `sep` or `end` is a favourite 1-mark CBSE/STET output question.' },
        { t: 'example', n: '3.3', level: 1, title: 'Identity vs equality and print() formatting', problem: 'What is the output of:\n`l1 = [1, 2]; l2 = [1, 2]; l3 = l1`\n`print(l1 == l2, l1 is l2, l1 is l3)`\n`print("CS", "2027", sep="-", end="!")`', recognise: '`==` checks value equality; `is` checks same object in memory; `sep` goes between items and `end` replaces the trailing newline.', method: 'Compare values and object references, then apply `sep` and `end`.', steps: [
          '`l1` and `l2` are two separate list objects with equal contents `[1, 2]`, so `l1 == l2` is `True` and `l1 is l2` is `False`.',
          '`l3 = l1` creates an alias to the exact same list object, so `l1 is l3` is `True`.',
          'Line 1 prints `True False True` (default `sep=" "`, `end="\\n"`).',
          'Line 2 joins `"CS"` and `"2027"` with `"-"` and ends with `"!"` (no trailing newline): `CS-2027!`.'
        ], answer: 'Line 1: `True False True` | Line 2: `CS-2027!`', verify: 'Verified in Python 3.' },
        { t: 'callout', kind: 'trap', title: 'Unary minus with exponentiation: -2 ** 2', text: 'Because `**` has **higher** precedence than unary `-`, `-2 ** 2` is parsed as `-(2 ** 2) = -4`, NOT `(-2) ** 2 = 4`! Always write `(-2) ** 2` when squaring a negative number.' },
        { t: 'hinglish', text: '**Hinglish recap:** Python 3 mein `/` hamesha `float` deta hai (`6/2 == 3.0`), aur `//` negative mein neeche (`−∞`) ki taraf floor karta hai (`-7 // 2 == -4`, `-7 % 2 == 1`). `**` right-to-left chalta hai (`2**3**2 == 512`). `and`/`or` asli operand return karte hain (`10 and 20 == 20`), `is` memory address check karta hai jabki `==` value check karta hai, aur `input()` hamesha `str` deta hai!' }
      ]
    },
    {
      id: 't4',
      title: '4. Flow of control: if/elif/else, for/range(), while, break/continue/pass and for...else',
      level: 1,
      blocks: [
        { t: 'p', text: 'By default, Python executes statements **sequentially** from top to bottom. **Control flow statements** alter this order through **selection (branching)** (`if`, `elif`, `else`) and **iteration (looping)** (`for`, `while`), refined by jump statements (`break`, `continue`, `pass`) and Python’s unique loop `else` clause.' },
        { t: 'h', text: 'Conditional branching: if / elif / else' },
        { t: 'p', text: 'An `if` statement evaluates a condition (any expression, converted via truthiness). You may chain zero or more `elif` (else-if) branches and at most one trailing `else` branch. Python executes **only the first branch** whose condition is truthy and skips all remaining branches. Every header ends with a colon `:` and its suite is indented uniformly. Python also supports a compact one-line **conditional (ternary) expression**: `grade = "Pass" if marks >= 40 else "Fail"`.' },
        { t: 'h', text: 'The for loop and range(start, stop, step)' },
        { t: 'p', text: 'Python’s `for` loop is a **for-each** iterator over any iterable (`str`, `list`, `tuple`, `dict`, `set`, `range`). The built-in **`range()`** generates an immutable arithmetic sequence of integers lazily (using O(1) memory):' },
        { t: 'list', items: [
          '`range(stop)` → starts at `0`, increments by `1`, stops **before** `stop` (`0, 1, ..., stop - 1`).',
          '`range(start, stop)` → starts at `start`, increments by `1`, stops **before** `stop`.',
          '`range(start, stop, step)` → increments by `step` (which must be a **non-zero integer**; `step = 0` raises `ValueError`, and floats like `range(0, 5, 0.5)` raise `TypeError`).',
          '**Direction rule:** If `step > 0` and `start >= stop` (or `step < 0` and `start <= stop`), `range()` produces an **empty sequence** without raising an error!'
        ] },
        { t: 'example', n: '4.1', level: 1, title: 'Tracing range() with positive, negative and mismatched steps', problem: 'Convert each `range()` call to a list: (a) `range(5)`, (b) `range(2, 10, 3)`, (c) `range(10, 2, -2)`, (d) `range(5, 1, 1)`.', recognise: '`stop` is always excluded; check the sign of `step` against `start` vs `stop`.', method: 'Start at `start` and add `step` repeatedly while strictly before `stop` (in the direction of `step`).', steps: [
          '(a) `range(5)` = `range(0, 5, 1)` → `[0, 1, 2, 3, 4]`.',
          '(b) `range(2, 10, 3)`: `2`, `2+3=5`, `5+3=8`, next is `11 ≥ 10` (stop) → `[2, 5, 8]`.',
          '(c) `range(10, 2, -2)`: `10`, `8`, `6`, `4`, next is `2` (excluded!) → `[10, 8, 6, 4]`.',
          '(d) `range(5, 1, 1)`: positive step `+1` but `5 ≥ 1` immediately → `[]` (empty).'
        ], answer: '(a) `[0, 1, 2, 3, 4]`, (b) `[2, 5, 8]`, (c) `[10, 8, 6, 4]`, (d) `[]`.', verify: 'Verified via `list(range(...))` in Python 3.' },
        { t: 'h', text: 'The while loop and jump statements: break, continue, pass' },
        { t: 'p', text: 'A **`while`** loop repeats its body as long as its Boolean condition stays truthy — ideal when the exact number of iterations is unknown ahead of time (e.g., reading until sentinel input or dividing a number until it reaches 0). Forgetting to update the loop variable inside `while` causes an **infinite loop**.' },
        { t: 'table', title: 'break vs continue vs pass', head: ['Statement', 'What it does', 'Valid inside'], rows: [
          ['`break`', 'Immediately **terminates** the innermost enclosing loop and jumps to the statement after the loop (skipping any loop `else`).', '`for` and `while` loops only'],
          ['`continue`', 'Skips the **rest of the current iteration** and jumps immediately to the next iteration’s header check.', '`for` and `while` loops only'],
          ['`pass`', '**Null operation (no-op)** — does nothing at all! Used as a syntactic placeholder where an indented block is required.', 'Anywhere (`if`, `for`, `while`, `def`, `class`)']
        ] },
        { t: 'h', text: 'Python’s signature clause: for...else and while...else' },
        { t: 'p', text: 'Both `for` and `while` loops in Python support an optional **`else:`** block at the same indentation level as `for`/`while`. Think of it as **"no-break"**: the `else` block executes **if and only if the loop terminates naturally** (the iterable is exhausted or the `while` condition becomes `False`) **without encountering a `break` statement**. If `break` runs, the `else` block is **skipped**.' },
        { t: 'svg', svg: forElseSvg, title: 'Control flow of Python for...else and while...else', caption: 'The else suite runs on normal exhaustion (including an empty loop of 0 iterations) and is bypassed whenever break executes.' },
        { t: 'code', lang: 'python', title: 'Prime-number check using for...else', code: 'n = 11\nfor d in range(2, int(n ** 0.5) + 1):\n    if n % d == 0:\n        print(n, "is composite")\n        break\nelse:\n    print(n, "is prime")         # runs because break never fired' },
        { t: 'example', n: '4.2', level: 2, title: 'Tracing for...else on a search loop', problem: 'What does the following code print when `target = 4`, and when `target = 7`?\n`for n in [2, 4, 6]:`\n`    if n == target:`\n`        print("Found", target)`\n`        break`\n`else:`\n`    print(target, "not found")`', recognise: '`for...else` executes `else` only if `break` is never hit.', method: 'Trace each element of `[2, 4, 6]` for both target values.', steps: [
          'For `target = 4`: `n = 2` (no match); `n = 4` (match!) → prints `Found 4` and executes `break`. Because `break` ran, the `else` clause is **skipped**.',
          'For `target = 7`: `n = 2`, `4`, `6` — none match, so the loop finishes normally without `break`. Therefore the `else` clause **runs** and prints `7 not found`.'
        ], answer: 'For `target = 4`: `Found 4`. For `target = 7`: `7 not found`.', verify: 'Verified in Python 3.' },
        { t: 'example', n: '4.3', level: 2, title: 'Tracing pass, continue and break together in a while loop', problem: 'Trace the final value of `res`:\n`i = 0; res = []`\n`while i < 6:`\n`    i += 1`\n`    if i == 2: pass`\n`    if i == 3: continue`\n`    if i == 5: break`\n`    res.append(i)`\n`print(res)`', recognise: '`pass` does nothing (execution continues to `res.append`); `continue` skips `res.append`; `break` exits the loop completely.', method: 'Trace `i` from 1 upward.', steps: [
          '`i = 1`: none of the `if` conditions hold → `res` becomes `[1]`.',
          '`i = 2`: `pass` does nothing; execution falls through to `res.append(2)` → `res` becomes `[1, 2]`.',
          '`i = 3`: `continue` skips `res.append(3)` and jumps back to `while i < 6`.',
          '`i = 4`: appended → `res` becomes `[1, 2, 4]`.',
          '`i = 5`: `break` exits the loop immediately (5 and 6 are never appended).'
        ], answer: '`[1, 2, 4]`', verify: 'Verified in Python 3.' },
        { t: 'callout', kind: 'exam', title: 'Empty loop + else edge case', text: 'If a loop runs **zero times** (e.g., `for x in []: ... else: print("Done")`), did `break` execute? **No!** Therefore the `else` block **still executes** and prints `Done`.' },
        { t: 'hinglish', text: '**Hinglish recap:** `range(start, stop, step)` mein `stop` kabhi include nahi hota aur `step` zero ya float nahi ho sakta. `break` poora loop tod deta hai, `continue` sirf current round skip karta hai, aur `pass` kuch nahi karta (sirf khali block bharne ke liye). `for...else` ka `else` tabhi chalta hai jab loop bina `break` ke normal khatam ho!' }
      ]
    },
    {
      id: 't5',
      title: '5. Strings in Python: immutability, indexing, slicing and essential string methods',
      level: 2,
      blocks: [
        { t: 'p', text: 'A **string (`str`)** in Python is an **ordered, immutable sequence of Unicode characters** enclosed in single quotes (`\'...\'`), double quotes (`"..."`), or triple quotes (`"""..."""` for multi-line strings and docstrings). Python has no separate `char` type — a single character like `"A"` is simply a string of length 1. Because strings are **immutable**, attempting item assignment like `s[0] = "J"` raises **`TypeError: \'str\' object does not support item assignment`**. Every string method returns a **new string** without modifying the original.' },
        { t: 'h', text: 'Positive and negative indexing' },
        { t: 'p', text: 'For a string `s` of length `n = len(s)`, Python supports **two simultaneous indexing schemes**: **positive (forward) indices** from `0` (first character) to `n - 1` (last character), and **negative (backward) indices** from `-1` (last character) down to `-n` (first character). Accessing an index outside `[-n, n - 1]` with `s[i]` raises **`IndexError`**.' },
        { t: 'svg', svg: stringIndexSvg, title: 'Positive & negative indexing and slicing on "PYTHON"', caption: 'Every character has both a positive index i and a negative index i − len(s); slicing excludes stop and never raises IndexError.' },
        { t: 'h', text: 'String slicing: s[start : stop : step]' },
        { t: 'p', text: 'Slicing extracts a substring starting at `start`, stepping by `step` (default `+1`), and stopping **strictly before** `stop`. Master these five slicing rules for 100% accuracy in STET/TRE:' },
        { t: 'list', items: [
          '**Defaults when `step > 0`:** `start` defaults to `0`, `stop` defaults to `len(s)`. So `s[:3]` gives the first 3 characters and `s[3:]` gives everything from index 3 to the end.',
          '**Defaults when `step < 0` (reverse traversal):** `start` defaults to the **end** (`-1`), and `stop` defaults to **before index 0**. Thus **`s[::-1]`** reverses any string (or list/tuple) cleanly!',
          '**Out-of-bounds safety:** Unlike indexing (`s[50]` → `IndexError`), slicing **clamps silently** to valid bounds! For `s = "BIHARCS"`, `s[2:50]` returns `"HARCS"` with **no error**.',
          '**Empty slice on wrong direction:** If `step > 0` and `start >= stop` (like `s[5:2]`), or `step < 0` and `start <= stop` (like `s[2:5:-1]`), Python returns the empty string `""` silently.',
          '**Zero step is illegal:** `s[::0]` always raises **`ValueError: slice step cannot be zero`**.'
        ] },
        { t: 'example', n: '5.1', level: 2, title: 'Mastering positive, negative and reverse string slicing', problem: 'Given `s = "BIHARCS"` (indices `0..6` / `-7..-1`), evaluate: `s[1:5]`, `s[-5:-1]`, `s[::2]`, `s[::-1]`, `s[2:50]`, `s[5:2]`, `s[5:2:-1]`.', recognise: 'Map indices: `0:B, 1:I, 2:H, 3:A, 4:R, 5:C, 6:S` (`-7:B ... -1:S`).', method: 'Start at `start`, add `step`, stop before `stop`.', steps: [
          '`s[1:5]` → indices `1, 2, 3, 4` → `"IHAR"`.',
          '`s[-5:-1]` → `-5` is `2` (`H`), `-1` is `6` (`S`, excluded) → indices `2, 3, 4, 5` → `"HARC"`.',
          '`s[::2]` → indices `0, 2, 4, 6` → `"BHRS"`.',
          '`s[::-1]` → full string reversed → `"SCRAHIB"`.',
          '`s[2:50]` → clamped to `s[2:7]` → `"HARCS"` (no error!).',
          '`s[5:2]` → positive default step `+1`, but `5 ≥ 2` → `""` (empty string).',
          '`s[5:2:-1]` → start at `5` (`C`), step `-1`, stop before `2` (`H`) → indices `5, 4, 3` → `"CRA"`.'
        ], answer: '`"IHAR"`, `"HARC"`, `"BHRS"`, `"SCRAHIB"`, `"HARCS"`, `""`, `"CRA"`.', verify: 'All seven slices verified in Python 3.' },
        { t: 'h', text: 'Essential string methods (NCERT core)' },
        { t: 'table', title: 'Must-know Python string methods', head: ['Method', 'Behaviour & return value', 'Example & exact output'], rows: [
          ['`split(sep)`', 'Splits string into a **`list`** of substrings. Default (no arg) splits on any whitespace run and drops leading/trailing blanks.', `'"a,b,c".split(",")'` + ' → `[\'a\', \'b\', \'c\']`'],
          ['`sep.join(iter)`', 'Joins an iterable of **strings** using `sep` as glue. Raises `TypeError` if any element is non-string.', `'"-".join(["CS", "2027"])'` + ' → `"CS-2027"`'],
          ['`strip()` / `lstrip()` / `rstrip()`', 'Removes leading/trailing whitespace (or specified characters).', `'"  hi  ".strip()'` + ' → `"hi"`'],
          ['`find(sub)` vs `index(sub)`', 'Both return lowest index of `sub`. If not found: **`find()` returns `-1`**, whereas **`index()` raises `ValueError`**!', `'"patna".find("z")'` + ' → `-1`'],
          ['`replace(old, new, count)`', 'Returns a new string with occurrences of `old` replaced by `new` (optional max `count`).', `'"banana".replace("a","o",2)'` + ' → `"bonona"`'],
          ['`upper()`, `lower()`, `title()`, `capitalize()`, `swapcase()`', 'Case transformations. `title()` capitalises the first letter of *every* word; `capitalize()` capitalises only the first character of the whole string.', `'"bihar exam".title()'` + ' → `"Bihar Exam"`'],
          ['`isalpha()`, `isdigit()`, `isalnum()`, `isspace()`', 'Return `True` if string is non-empty and every character satisfies the test.', `'"2027".isdigit()'` + ' → `True`; `"a1".isalpha()` → `False`'],
          ['`startswith(p)`, `endswith(s)`', 'Return `True`/`False` if string begins/ends with prefix/suffix (can also take a tuple of prefixes).', `'"app.py".endswith(".py")'` + ' → `True`']
        ] },
        { t: 'example', n: '5.2', level: 2, title: 'Chaining string methods and find() vs index()', problem: 'Given `raw = "  data,science,2027  "`, trace:\n1. `parts = raw.strip().split(",")`\n2. `"-".join(parts)`\n3. `raw.find("sci")` and `raw.find("xyz")`\n4. `"banana".replace("a", "o", 2)`', recognise: 'String methods do not mutate `raw`; each call returns a new object that can be chained.', method: 'Apply left to right.', steps: [
          '`raw.strip()` removes the 2 leading and 2 trailing spaces → `"data,science,2027"`. `.split(",")` produces `[\'data\', \'science\', \'2027\']`.',
          '`"-".join(parts)` inserts `"-"` between elements → `"data-science-2027"`.',
          'In original `raw` (which still has 2 leading spaces!), `"  data,"` occupies indices `0..6`, so `"sci"` starts at index **`7`**. `"xyz"` is absent, so `find("xyz")` returns **`-1`** (whereas `index("xyz")` would raise `ValueError`).',
          '`"banana".replace("a", "o", 2)` replaces only the first 2 `"a"`s → `"bonona"`.'
        ], answer: '`[\'data\', \'science\', \'2027\']`, `"data-science-2027"`, `7`, `-1`, `"bonona"`.', verify: 'Verified in Python 3.' },
        { t: 'callout', kind: 'shortcut', title: 'String concatenation (+) vs repetition (*)', text: '`"Hi" + "!"` → `"Hi!"`, and `"Ab" * 3` → `"AbAbAb"`. Multiplying a string by `0` or a negative integer (`"Ab" * -2`) always yields the empty string `""` (never an error). Comparing strings (`"apple" < "banana"`) works **lexicographically** using Unicode/ASCII code points (`ord("A") = 65`, `ord("a") = 97`, so `"Z" < "a"` is `True`!).' },
        { t: 'hinglish', text: '**Hinglish recap:** Strings **immutable** hoti hain (`s[0] = "X"` se `TypeError`). Slicing `s[start:stop:step]` mein `stop` excluded hota hai, out-of-bounds par koi error nahi aata, aur `s[::-1]` string ko ulta kar deta hai. Exam ka classic difference: substring na milne par `find()` **`-1`** deta hai jabki `index()` **`ValueError`** phenkta hai!' }
      ]
    },
    {
      id: 't6',
      title: '6. Lists: mutability, shallow vs deep copy, list methods and list comprehensions',
      level: 2,
      blocks: [
        { t: 'p', text: 'A **list (`list`)** is Python’s workhorse **ordered, mutable, heterogeneous sequence**, written with square brackets `[...]`. Unlike strings, lists allow in-place item assignment (`L[1] = 99`), slice assignment (`L[1:3] = [7, 8, 9]`), and dynamic growth or shrinkage. Indexing and slicing follow the exact same rules as strings (including negative indices and `L[::-1]`).' },
        { t: 'h', text: 'Essential list methods and the "returns None" trap' },
        { t: 'p', text: 'A golden rule of Python’s standard library (and the #1 NCERT list output trap): **methods that mutate a list in place return `None`**. That means `append()`, `extend()`, `insert()`, `remove()`, `sort()`, and `reverse()` all return **`None`** — only `pop()` returns the removed element!' },
        { t: 'table', title: 'Core list methods and their return values', head: ['Method', 'Mutates in place?', 'Return value', 'Exam trap / contrast'], rows: [
          ['`L.append(x)`', 'Yes', '`None`', 'Adds `x` as a **single element** at the end (`[1].append([2,3])` → `[1, [2, 3]]`).'],
          ['`L.extend(iter)`', 'Yes', '`None`', 'Unpacks and adds **each element** of `iter` (`[1].extend([2,3])` → `[1, 2, 3]`).'],
          ['`L.insert(i, x)`', 'Yes', '`None`', 'Inserts `x` *before* index `i`; shifts later elements right.'],
          ['`L.pop(i=-1)`', 'Yes', '**Removed item**', 'Removes & returns item at index `i` (default: last). Raises `IndexError` if empty.'],
          ['`L.remove(val)`', 'Yes', '`None`', 'Deletes the **first** occurrence of *value* `val`. Raises `ValueError` if absent.'],
          ['`L.sort(reverse=False)`', 'Yes', '`None`', 'Sorts the list **in place**; compare with **`sorted(L)`**, which returns a **new sorted list** and leaves `L` unchanged!'],
          ['`L.reverse()`', 'Yes', '`None`', 'Reverses `L` in place (unlike `L[::-1]`, which returns a new reversed copy).'],
          ['`L.count(val)` / `L.index(val)`', 'No', '`int`', '`count` counts occurrences; `index` returns first index (or `ValueError`).']
        ] },
        { t: 'example', n: '6.1', level: 2, title: 'Tracing append() vs extend(), insert(), pop() and remove()', problem: 'Trace the final lists and return values:\n`L = [10, 20]; r = L.append([30, 40])`\n`L2 = [10, 20]; L2.extend([30, 40]); L2.insert(1, 15); p = L2.pop(2); L2.remove(30)`', recognise: '`append` nests the list as one item and returns `None`; `extend` flattens one level; `pop(2)` removes by **index**, `remove(30)` removes by **value**.', method: 'Update each list step by step.', steps: [
          '`L.append([30, 40])` turns `L` into `[10, 20, [30, 40]]` (length 3!) and stores `r = None`.',
          '`L2.extend([30, 40])` turns `L2` into `[10, 20, 30, 40]` (length 4).',
          '`L2.insert(1, 15)` inserts `15` at index 1 → `[10, 15, 20, 30, 40]`.',
          '`p = L2.pop(2)` removes index 2 (`20`), so `p = 20` and `L2 = [10, 15, 30, 40]`.',
          '`L2.remove(30)` deletes value `30` → `L2 = [10, 15, 40]`.'
        ], answer: '`L = [10, 20, [30, 40]]`, `r = None`; `L2 = [10, 15, 40]`, `p = 20`.', verify: 'Verified in Python 3.' },
        { t: 'h', text: 'Aliasing vs Shallow copy vs Deep copy' },
        { t: 'p', text: 'When duplicating a list, there are three distinct levels of independence:' },
        { t: 'list', items: [
          '**Aliasing (`b = a`):** No copy at all — `a` and `b` point to the exact same list object (`b is a` is `True`).',
          '**Shallow copy (`b = a.copy()`, `b = a[:]`, or `b = list(a)`):** Creates a **new outer list** (`b is a` is `False`), so `a.append(...)` does NOT affect `b`. However, the references to any **nested mutable objects** (like inner lists) are still **shared** (`b[0] is a[0]` is `True`), so `a[0].append(99)` DOES show up in `b`!',
          '**Deep copy (`import copy; b = copy.deepcopy(a)`):** Recursively clones the outer list AND every nested object inside it (`b[0] is a[0]` is `False`), guaranteeing 100% independence.'
        ] },
        { t: 'svg', svg: copySvg, title: 'Aliasing vs Shallow Copy vs Deep Copy on nested lists', caption: 'Shallow copy breaks outer-list sharing but still shares inner sublists; only copy.deepcopy() clones nested structures.' },
        { t: 'example', n: '6.2', level: 3, title: 'Predicting aliasing, shallow copy and deep copy outputs', problem: 'Given `a = [[1, 2], [3, 4]]`, `alias = a`, `shallow = a.copy()`, `deep = copy.deepcopy(a)`. Now execute:\n`a[0].append(99)`\n`a.append([5, 6])`\nWhat are `alias`, `shallow`, and `deep`?', recognise: '`a[0].append(99)` mutates the inner sublist (affects `alias` AND `shallow`); `a.append([5, 6])` mutates the outer list (affects `alias` ONLY).', method: 'Apply each mutation to the memory graph.', steps: [
          '`a` becomes `[[1, 2, 99], [3, 4], [5, 6]]`.',
          '`alias` points to the exact same outer list → `[[1, 2, 99], [3, 4], [5, 6]]`.',
          '`shallow` has its own outer list (so it does NOT get `[5, 6]`), but shares `a[0]` (so it DOES get `99`) → `[[1, 2, 99], [3, 4]]`.',
          '`deep` shares nothing with `a` → `[[1, 2], [3, 4]]`.'
        ], answer: '`alias = [[1, 2, 99], [3, 4], [5, 6]]`, `shallow = [[1, 2, 99], [3, 4]]`, `deep = [[1, 2], [3, 4]]`.', verify: 'Verified in Python 3.' },
        { t: 'h', text: 'List comprehensions' },
        { t: 'p', text: 'A **list comprehension** builds a new list concisely in a single readable expression: **`[expression for item in iterable if condition]`** (filter form) or **`[expr_if_true if cond else expr_if_false for item in iterable]`** (conditional transform form). Notice the placement rule: a **filtering `if`** (no `else`) goes at the **end** after `for`; a **ternary `if...else`** goes at the **front** before `for`!' },
        { t: 'code', lang: 'python', title: 'List comprehension syntax patterns', code: '# 1. Filter form: if goes AFTER for\nevens = [x for x in range(1, 11) if x % 2 == 0]  # [2, 4, 6, 8, 10]\n# 2. Ternary transform form: if-else goes BEFORE for\nlabels = ["E" if x % 2 == 0 else "O" for x in range(1, 5)]  # [\'O\', \'E\', \'O\', \'E\']' },
        { t: 'example', n: '6.3', level: 2, title: 'Evaluating filter and if-else list comprehensions', problem: 'Evaluate:\n(a) `[x**2 for x in range(1, 8) if x % 2 == 1]`\n(b) `[x if x > 0 else 0 for x in [-2, 3, -1, 5]]`', recognise: '(a) filters odd integers in `1..7` then squares them; (b) replaces non-positive numbers with `0`.', method: 'Trace each element in order.', steps: [
          '(a) `range(1, 8)` yields `1, 2, 3, 4, 5, 6, 7`. Odd values (`x % 2 == 1`) are `1, 3, 5, 7`. Squaring each gives `[1, 9, 25, 49]`.',
          '(b) For `-2` (≤ 0) → `0`; `3` (> 0) → `3`; `-1` (≤ 0) → `0`; `5` (> 0) → `5`. Result: `[0, 3, 0, 5]`.'
        ], answer: '(a) `[1, 9, 25, 49]`, (b) `[0, 3, 0, 5]`.', verify: 'Verified in Python 3.' },
        { t: 'callout', kind: 'trap', title: 'Writing L = L.sort() destroys your list!', text: 'Because `L.sort()` sorts `L` in place and returns **`None`**, writing `L = L.sort()` overwrites `L` with `None`! Either call `L.sort()` as a standalone statement, or use `new_L = sorted(L)`.' },
        { t: 'hinglish', text: '**Hinglish recap:** List **mutable** hai. `append([3,4])` poori list ko ek element bana kar jodta hai, jabki `extend([3,4])` har element ko alag-alag jodta hai. Yaad rakhna: `append`, `extend`, `insert`, `remove`, `sort`, `reverse` sab **`None`** return karte hain — sirf `pop()` hataya hua element return karta hai! Nested list mein `a.copy()` shallow copy banata hai (andar ki list ab bhi shared), poori alag copy ke liye `copy.deepcopy(a)` lagta hai.' }
      ]
    },
    {
      id: 't7',
      title: '7. Tuples: immutability, single-element trap, packing/unpacking and hashability',
      level: 2,
      blocks: [
        { t: 'p', text: 'A **tuple (`tuple`)** is an **ordered, immutable, heterogeneous sequence** written with parentheses `(...)` — though technically it is the **comma (`,`)** that creates a tuple, not the parentheses! Thus `t = 10, 20, 30` is a valid tuple (called **tuple packing**). Once created, you cannot add, remove, or replace elements in a tuple: `t[0] = 99` raises **`TypeError`**.' },
        { t: 'h', text: 'The single-element tuple trap: (5,) vs (5)' },
        { t: 'p', text: 'This is one of the most repeated MCQs in NCERT Class 11–12 and Bihar STET/TRE: in Python, parentheses are also used for arithmetic grouping. Therefore **`(5)` is NOT a tuple — its type is `int`!** Similarly, `("Bihar")` has type `str`. To create a **1-element tuple**, you **must include a trailing comma**: **`(5,)`** or simply `5,`. An empty tuple, however, needs no comma: `()` or `tuple()`.' },
        { t: 'h', text: 'Packing, unpacking and extended starred unpacking' },
        { t: 'p', text: '**Tuple packing** bundles multiple comma-separated values into a tuple (`rec = "Aryan", 95, "CS"`). **Tuple unpacking** assigns each element of a tuple (or any iterable) directly into matching variables in one statement (`name, score, subj = rec`). The number of variables on the left must match the tuple length (otherwise Python raises `ValueError`), unless you use a **starred target (`*mid`)**, which captures zero or more remaining items as a **`list`**! Tuple unpacking also gives Python its iconic one-line variable swap with no temporary variable: **`a, b = b, a`**.' },
        { t: 'h', text: 'Tuple methods, speed, dict keys and mutable elements inside a tuple' },
        { t: 'list', items: [
          '**Only two public methods:** Because tuples are immutable, they have no `append`, `pop`, `remove`, or `sort`. They have only **`t.count(x)`** (number of occurrences of `x`) and **`t.index(x)`** (first index of `x`, or `ValueError`). Built-in functions `len()`, `min()`, `max()`, `sum()`, and `sorted()` (which returns a **`list`**, not a tuple!) still work on tuples.',
          '**Why tuples can be dictionary keys and set elements:** Dictionary keys and set members must be **hashable** (having a fixed hash value for their lifetime). A `list` is unhashable (`TypeError: unhashable type: \'list\'`), whereas a **tuple containing only immutable elements** (like `(25.6, 85.1)` coordinates) IS hashable and makes a valid dict key or set element!',
          '**Faster & smaller than lists:** Because tuples have fixed size, CPython allocates them in a single compact memory block with less overhead than dynamically resizable lists, making iteration and creation slightly faster.',
          '**Subtle NCERT trap — mutable element inside a tuple:** A tuple’s immutability means its **references (slots)** cannot be reassigned — you cannot do `t[1] = [9, 9]`. However, if a tuple holds a **mutable list** like `t = (1, [2, 3])`, calling **`t[1].append(4)` succeeds** and mutates the inner list to `(1, [2, 3, 4])`! Furthermore, such a tuple containing a list is **no longer hashable** and cannot be used as a dictionary key.'
        ] },
        { t: 'example', n: '7.1', level: 2, title: 'Single-element tuple, starred unpacking and mutable item inside a tuple', problem: 'Predict the output:\n`t1 = (5); t2 = (5,)`\n`print(type(t1).__name__, type(t2).__name__)`\n`a, *mid, b = (10, 20, 30, 40, 50)`\n`print(a, mid, b)`\n`t3 = (1, [2, 3]); t3[1].append(4); print(t3)`', recognise: 'Comma makes the tuple; `*mid` always collects a `list`; mutating a list inside a tuple is allowed because the tuple’s reference slot does not change.', method: 'Evaluate each statement in order.', steps: [
          '`t1 = (5)` is just grouped integer `5` → `int`. `t2 = (5,)` has a trailing comma → `tuple`.',
          '`a` gets `10`, `b` gets `50`, and `*mid` captures the middle elements as a **`list`**: `[20, 30, 40]`.',
          '`t3[1]` refers to the mutable list `[2, 3]`. Appending `4` modifies that list in place without rebinding `t3[1]`, so `t3` becomes `(1, [2, 3, 4])`.'
        ], answer: 'Line 1: `int tuple` | Line 2: `10 [20, 30, 40] 50` | Line 3: `(1, [2, 3, 4])`.', verify: 'Verified in Python 3.' },
        { t: 'callout', kind: 'trap', title: 'sorted(tuple) returns a list, not a tuple!', text: 'If `t = (3, 1, 2)`, then `sorted(t)` returns **`[1, 2, 3]`** (a `list`!), NOT `(1, 2, 3)`. Similarly, `t = (1, 2) + (3,)` creates a brand-new tuple `(1, 2, 3)` by concatenation — it does not mutate the original tuple.' },
        { t: 'hinglish', text: '**Hinglish recap:** Tuple **immutable** hota hai aur uski asli pehchaan **comma (`,`)** hai — `(5)` sirf `int` hai, jabki `(5,)` ek 1-element `tuple` hai! Tuple mein sirf 2 methods hote hain: `count()` aur `index()`. Kyunki tuple immutable (hashable) hota hai, woh dictionary ki key ban sakta hai — bas shart yeh hai ki uske andar koi mutable `list` na ho. Haan, agar tuple ke andar list hai (`t = (1, [2, 3])`), toh `t[1].append(4)` chal jaayega!' }
      ]
    },
    {
      id: 't8',
      title: '8. Sets: uniqueness, hashable elements, set() vs {} and set algebra',
      level: 2,
      blocks: [
        { t: 'p', text: 'A **set (`set`)** is an **unordered, mutable collection of unique, hashable (immutable) elements**, modelled directly on mathematical set theory. Because sets are backed by a **hash table**, membership testing (`x in my_set`) runs in average **O(1)** constant time — dramatically faster than `O(n)` linear search on a list or tuple. Duplicate elements are silently discarded upon creation: `{1, 2, 2, 3, 1}` immediately becomes `{1, 2, 3}`.' },
        { t: 'h', text: 'Key rules: empty set trap, no indexing and hashable members' },
        { t: 'list', items: [
          '**The empty set trap (`set()` vs `{}`):** Writing **`{}` creates an empty dictionary (`dict`)**, NOT an empty set! To create an empty set, you **must** write **`set()`**.',
          '**Unordered → no indexing or slicing:** Because a set has no guaranteed index positions, `s[0]` or `s[1:3]` raises **`TypeError: \'set\' object is not subscriptable`**.',
          '**Mutable container, immutable elements:** You can add or remove items from a `set`, so the set itself is mutable (and cannot be placed inside another set or used as a dict key — use **`frozenset`** for an immutable set). However, every *element* inside a set must be **hashable**: `int`, `float`, `str`, `tuple` (of immutables) are allowed, while `list`, `dict`, or `set` inside a set raise **`TypeError: unhashable type`**.',
          '**`True == 1` and `False == 0` deduplication:** Because `True == 1` and `hash(True) == hash(1)`, `{1, True, 0, False}` collapses to **`{0, 1}`** (length 2)!'
        ] },
        { t: 'h', text: 'Set operations and essential methods' },
        { t: 'table', title: 'Python set algebra operators and methods', head: ['Operation', 'Operator', 'Method', 'Result on A={1,2,3,4}, B={3,4,5,6}'], rows: [
          ['Union (all in A or B)', '`A | B`', '`A.union(B)`', '`{1, 2, 3, 4, 5, 6}`'],
          ['Intersection (common to both)', '`A & B`', '`A.intersection(B)`', '`{3, 4}`'],
          ['Difference (in A, not in B)', '`A - B`', '`A.difference(B)`', '`{1, 2}`'],
          ['Symmetric difference (in A or B, not both)', '`A ^ B`', '`A.symmetric_difference(B)`', '`{1, 2, 5, 6}`'],
          ['Subset / Superset', '`A <= B` / `A >= B`', '`A.issubset(B)` / `A.issuperset(B)`', '`False` / `False`'],
          ['Disjoint (no common items)', '—', '`A.isdisjoint(B)`', '`False` (share 3 and 4)']
        ] },
        { t: 'p', text: 'For mutating a set, know the exact contrast between four methods: **`add(x)`** inserts one single hashable element; **`update(iterable)`** adds multiple elements from any iterable (like `extend` for lists); **`remove(x)`** deletes `x` and **raises `KeyError`** if `x` is missing; whereas **`discard(x)`** deletes `x` if present and **does nothing (no error)** if `x` is missing! Finally, `pop()` removes and returns an *arbitrary* element (raising `KeyError` if empty), and `clear()` empties the set.' },
        { t: 'code', lang: 'python', title: 'Deduplicating a list and performing set algebra', code: 'rolls = [101, 102, 101, 103, 102]\nunique_rolls = set(rolls)        # {101, 102, 103}\nA, B = {1, 2, 3, 4}, {3, 4, 5, 6}\nprint(A | B)                     # {1, 2, 3, 4, 5, 6}  union\nprint(A & B)                     # {3, 4}               intersection\nprint(A - B)                     # {1, 2}               difference\nprint(A ^ B)                     # {1, 2, 5, 6}         symmetric diff' },
        { t: 'example', n: '8.1', level: 2, title: 'Set operations, empty set type and remove() vs discard()', problem: 'Given `A = {1, 2, 3, 4}` and `B = {3, 4, 5, 6}`, compute `A | B`, `A & B`, `A - B`, `A ^ B`. Also state `type({})` vs `type(set())`, and what happens on `S = {10, 20, 30}; S.discard(99)` vs `S.remove(99)`.', recognise: 'Apply standard set-theory definitions; remember `{}` is a `dict` and `discard` never raises `KeyError`.', method: 'Evaluate each operation directly.', steps: [
          '`A | B` (union) = `{1, 2, 3, 4, 5, 6}`.',
          '`A & B` (intersection) = `{3, 4}`.',
          '`A - B` (elements in A only) = `{1, 2}`.',
          '`A ^ B` (symmetric difference = `(A | B) - (A & B)`) = `{1, 2, 5, 6}`.',
          '`type({})` is `dict`; `type(set())` is `set`.',
          '`S.discard(99)` leaves `S` unchanged as `{10, 20, 30}` with **no error**, whereas `S.remove(99)` raises **`KeyError: 99`**.'
        ], answer: 'Union `{1, 2, 3, 4, 5, 6}`, Inter `{3, 4}`, Diff `{1, 2}`, SymDiff `{1, 2, 5, 6}`; `dict` vs `set`; `discard` is safe while `remove` raises `KeyError`.', verify: 'Verified in Python 3.' },
        { t: 'callout', kind: 'recognise', title: 'Operator vs Method input flexibility', text: 'Set operators (`|`, `&`, `-`, `^`) require **both sides to be sets** (`{1, 2} | [2, 3]` raises `TypeError`), whereas the named methods (`{1, 2}.union([2, 3])`) accept **any iterable** (list, tuple, string) as their argument!' },
        { t: 'hinglish', text: '**Hinglish recap:** Set mein duplicates apne-aap hat jaate hain aur order fix nahi hota (isliye indexing `s[0]` allowed nahi). Sabse bada exam trap: `{}` ek **khaali `dict`** hota hai — khaali set hamesha **`set()`** se banta hai! Element hatate waqt `remove(x)` missing item par **`KeyError`** deta hai, jabki `discard(x)` chupchaap bina error ke aage badh jaata hai.' }
      ]
    },
    {
      id: 't9',
      title: '9. Dictionaries: key-value pairs, safe lookup, methods, iteration and nested dicts',
      level: 2,
      blocks: [
        { t: 'p', text: 'A **dictionary (`dict`)** is a **mutable mapping** of **`key: value`** pairs written inside curly braces `{k1: v1, k2: v2}`. Like sets, dictionaries are implemented as hash tables, giving average **O(1)** lookup, insertion, and deletion by key. Since **Python 3.7** (guaranteed by the language specification), dictionaries preserve **insertion order** — iterating over a dictionary yields keys in the exact order they were first inserted.' },
        { t: 'svg', svg: collectionsSvg, title: 'At-a-glance comparison of Python’s four core collections', caption: 'Use list for ordered mutable data, tuple for fixed/hashable records, set for unique membership/algebra, and dict for O(1) key-value mappings.' },
        { t: 'h', text: 'Rules for keys and values, and safe lookup: d[k] vs d.get(k, default)' },
        { t: 'list', items: [
          '**Keys must be unique and immutable (hashable):** Numbers, strings, booleans, and tuples of immutables are valid keys; lists, sets, and dicts are **illegal** as keys (`TypeError: unhashable type`). If a literal repeats a key (`{"a": 1, "a": 2}`), the **last value wins** (`{"a": 2}`).',
          '**Values can be anything:** Values may be duplicated and may be of any type — integers, lists, tuples, or even other dictionaries (**nested dictionaries**).',
          '**`d[k]` vs `d.get(k, default)`:** Direct bracket lookup `d[k]` raises **`KeyError`** if `k` is not in `d`. By contrast, **`d.get(k, default)`** never raises `KeyError` — it returns `default` (which defaults to **`None`** if omitted) when `k` is missing!',
          '**Membership (`in`) checks KEYS only:** `"Patna" in {"city": "Patna"}` evaluates to **`False`** because `"Patna"` is a *value*, not a *key*! To check values, test `"Patna" in d.values()`.'
        ] },
        { t: 'h', text: 'Essential dictionary methods' },
        { t: 'table', title: 'Core Python dictionary methods', head: ['Method', 'Behaviour & return value', 'Exam note'], rows: [
          ['`d.keys()`', 'Returns a live `dict_keys` view of all keys.', 'Reflects subsequent mutations to `d` automatically.'],
          ['`d.values()`', 'Returns a live `dict_values` view of all values.', 'May contain duplicates.'],
          ['`d.items()`', 'Returns a live `dict_items` view of `(key, value)` tuples.', 'Standard way to loop: `for k, v in d.items():`'],
          ['`d.get(k, default=None)`', 'Returns `d[k]` if present, else `default` (no `KeyError`).', 'Does **not** modify `d`.'],
          ['`d.setdefault(k, default=None)`', 'If `k` exists, returns `d[k]` unchanged; if missing, **inserts `d[k] = default`** and returns `default`.', 'Unlike `get()`, `setdefault()` **mutates** `d` when `k` is absent!'],
          ['`d.update(other)`', 'Merges key-value pairs from `other` into `d` in place (overwriting existing keys); returns **`None`**.', 'Python 3.9+ also supports `d1 | d2` to create a new merged dict.'],
          ['`d.pop(k, default)`', 'Removes key `k` and returns its value (or `default` if absent; raises `KeyError` if absent with no default).', '`d.popitem()` removes & returns the **last inserted** `(k, v)` pair (LIFO in 3.7+).']
        ] },
        { t: 'h', text: 'Iteration and nested dictionaries' },
        { t: 'p', text: 'Writing `for k in d:` iterates over **keys** (identical to `for k in d.keys():`). For structured records (like student databases or JSON payloads), Python uses **nested dictionaries**: `students = {101: {"name": "Riya", "marks": 92}, 102: {"name": "Aman", "marks": 88}}`, accessed via chained keys `students[101]["marks"]` → `92`.' },
        { t: 'code', lang: 'python', title: 'Iterating over a dictionary and accessing nested dicts', code: 'students = {\n    101: {"name": "Riya", "marks": 92},\n    102: {"name": "Aman", "marks": 88}\n}\nfor roll, info in students.items():\n    print(roll, info["name"], info.get("grade", "N/A"))' },
        { t: 'example', n: '9.1', level: 2, title: 'Frequency counting with get() and setdefault() trace', problem: 'Trace both snippets:\nSnippet 1:\n`freq = {}`\n`for ch in "patna":`\n`    freq[ch] = freq.get(ch, 0) + 1`\n`print(freq)`\nSnippet 2:\n`d = {"a": 1, "b": 2}`\n`v1 = d.setdefault("c", 3); v2 = d.setdefault("a", 99)`\n`print(d, v1, v2)`', recognise: '`freq.get(ch, 0) + 1` is the canonical Python frequency-counter idiom; `setdefault` inserts only when the key is missing.', method: 'Trace character by character and key by key.', steps: [
          'Snippet 1: `"p"` → `{\'p\': 1}`; `"a"` → `{\'p\': 1, \'a\': 1}`; `"t"` → `{\'p\': 1, \'a\': 1, \'t\': 1}`; `"n"` → `{\'p\': 1, \'a\': 1, \'t\': 1, \'n\': 1}`; second `"a"` → `freq.get(\'a\', 0) + 1 = 2` → `{\'p\': 1, \'a\': 2, \'t\': 1, \'n\': 1}`.',
          'Snippet 2: `"c"` is missing, so `setdefault("c", 3)` inserts `"c": 3` into `d` and returns `v1 = 3`.',
          '`"a"` is already in `d` with value `1`, so `setdefault("a", 99)` does NOT overwrite it and returns `v2 = 1`.'
        ], answer: 'Snippet 1: `{\'p\': 1, \'a\': 2, \'t\': 1, \'n\': 1}` | Snippet 2: `{\'a\': 1, \'b\': 2, \'c\': 3} 3 1`.', verify: 'Verified in Python 3.' },
        { t: 'callout', kind: 'mistake', title: 'Checking values with the in operator', text: 'A classic MCQ trap: `d = {1: "One", 2: "Two"}; print("One" in d)`. This prints **`False`** because `in` searches **keys only** (`1`, `2`), never values!' },
        { t: 'hinglish', text: '**Hinglish recap:** Dictionary `key: value` pairs store karti hai — keys **unique aur immutable** honi chahiye (list key nahi ban sakti) aur Python 3.7+ se **insertion order** yaad rehta hai. Missing key par `d[k]` **`KeyError`** deta hai jabki `d.get(k, default)` safely default value return karta hai. Aur `in` operator dictionary mein hamesha **sirf keys** check karta hai!' }
      ]
    },
    {
      id: 't10',
      title: '10. Exam facts, NCERT output-prediction traps and revision strategy',
      level: 3,
      blocks: [
        { t: 'p', text: 'In Bihar STET Paper II (Computer Science) and BPSC TRE Higher Secondary CS, PY.1 and PY.2 questions fall into two predictable buckets: **direct conceptual MCQs** (mutability, valid identifiers, empty set syntax, method exceptions) and **3-to-6-line output-prediction traces** lifted straight from NCERT Class 11–12 patterns. Knowing the top 10 traps below turns tricky 1-mark questions into guaranteed 10-second wins.' },
        { t: 'h', text: 'Top 10 NCERT & STET/TRE Python output traps' },
        { t: 'table', title: 'High-frequency Python exam traps and exact Python 3 rules', head: ['#', 'Trap snippet', 'Wrong guess', 'Exact Python 3 result & why'], rows: [
          ['1', '`-9 // 4` and `-9 % 4`', '`-2` and `-1`', '**`-3` and `3`** — `//` floors toward `−∞`; remainder takes divisor’s sign.'],
          ['2', '`2 ** 3 ** 2` and `-2 ** 2`', '`64` and `4`', '**`512` and `-4`** — `**` is right-associative and binds tighter than unary `-`.'],
          ['3', '`a = [1, 2]; b = [1, 2]; a is b`', '`True`', '**`False`** — two distinct list objects (`a == b` is `True`, `a is b` is `False`).'],
          ['4', '`t = (5); type(t)`', '`tuple`', '**`int`** — single-element tuple requires trailing comma: `(5,)`.'],
          ['5', '`L = [3, 1, 2]; print(L.sort())`', '`[1, 2, 3]`', '**`None`** — `sort()`, `append()`, `extend()`, `reverse()`, `remove()` return `None`.'],
          ['6', '`type({})`', '`set`', '**`dict`** — empty set MUST be written `set()`.'],
          ['7', '`bool("False")` and `bool([0])`', '`False`', '**`True` and `True`** — any non-empty string or collection is truthy.'],
          ['8', '`True + True + False`', '`TypeError`', '**`2`** — `bool` is a subclass of `int` (`True == 1`, `False == 0`).'],
          ['9', '`x = [1, 2]; y = x; x.append(3); y`', '`[1, 2]`', '**`[1, 2, 3]`** — aliasing shares the same mutable list object.'],
          ['10', '`for i in [1,2]: break` + `else: print("E")`', 'Prints `E`', '**Prints nothing** — `break` skips the loop `else` clause.']
        ] },
        { t: 'example', n: '10.1', level: 3, title: 'Multi-trap NCERT output-prediction drill', problem: 'Predict the exact output of:\n`nums = [3, 1, 2]`\n`res = nums.sort()`\n`print(nums, res)`\n`print(True + True + False, bool("0"))`\n`print(-9 // 4, -9 % 4)`', recognise: 'Combines four classic traps: in-place `sort()` returning `None`, `bool` arithmetic, truthiness of non-empty string `"0"`, and negative floor division/modulo.', method: 'Trace each print statement independently.', steps: [
          '`nums.sort()` sorts `nums` in place to `[1, 2, 3]` and returns `None` into `res`. Line 1 prints `[1, 2, 3] None`.',
          '`True + True + False` = `1 + 1 + 0 = 2`. `"0"` is a 1-character non-empty string, so `bool("0")` is `True`. Line 2 prints `2 True`.',
          '`-9 / 4 = -2.25` → floor toward `−∞` is `-3`. Remainder: `-9 - (-3)*4 = -9 + 12 = 3`. Line 3 prints `-3 3`.'
        ], answer: 'Line 1: `[1, 2, 3] None` | Line 2: `2 True` | Line 3: `-3 3`.', verify: 'All three lines verified in Python 3.' },
        { t: 'h', text: 'Exception lookup table (frequent 1-mark MCQs)' },
        { t: 'list', items: [
          '**`SyntaxError` / `IndentationError`:** Illegal grammar (e.g., `class = 5`, missing `:`) or inconsistent block indentation.',
          '**`NameError`:** Using an undefined variable name.',
          '**`TypeError`:** Incompatible operation (`"5" + 2`, `s[0] = "a"`, `set[0]`, `{[1, 2]: "x"}` unhashable key).',
          '**`ValueError`:** Right type, invalid value (`int("3.14")`, `s.index("missing")`, `L.remove("missing")`, `range(1, 5, 0)`).',
          '**`IndexError`:** Sequence index out of range (`"abc"[5]`, `[].pop()`).',
          '**`KeyError`:** Missing dictionary key (`d["missing"]`) or missing set element in `S.remove("missing")`.'
        ] },
        { t: 'h', text: '3-step exam revision strategy for PY.1 & PY.2' },
        { t: 'list', items: [
          '**Step 1 — Memorise the mutability & method-return grid:** Know by heart which types are mutable (`list`, `dict`, `set`) vs immutable (`int`, `float`, `bool`, `str`, `tuple`), and which methods return `None` vs a new value (`pop`, `sorted`, `get`, `find`).',
          '**Step 2 — Dry-run with a variable table on rough paper:** Never trace loops or slicing in your head. Write a 2-column table (`i | res`) and mark positive + negative indices above strings (`0..n-1`, `-n..-1`) before slicing.',
          '**Step 3 — Watch the 5 silent traps:** Before locking any MCQ option, double-check: (1) negative `//` floors down; (2) `stop` is excluded in `range()` and slices; (3) `break` skips `for...else`; (4) `(5)` is `int`, `{}` is `dict`; (5) `in` on a dict checks keys only.'
        ] },
        { t: 'callout', kind: 'exam', title: 'Final STET & TRE scoring tip', text: 'Python basics and collections questions rarely require long calculations — they test **precision**. Five minutes revising the 10 traps above before the exam routinely saves 4–6 marks.' },
        { t: 'hinglish', text: '**Hinglish recap:** Exam mein Python ke sawal ratta nahi, **exact trace** maangte hain. Rough sheet par string ke upar `0..n-1` aur neeche `-n..-1` likh lo, loop ka table banao, aur 5 golden rules check karo: negative `//` neeche floor hota hai, `sort()`/`append()` `None` dete hain, `(5,)` tuple hai, `{}` dict hai, aur `break` lagne par `for...else` ka `else` skip hota hai!' }
      ]
    }
  ],
  summary: {
    points: [
      'Python is interpreted, dynamically typed, high-level, case-sensitive, and uses indentation (not braces) for code blocks; only 3 keywords start with uppercase (`True`, `False`, `None`).',
      'Immutable types (`int`, `float`, `complex`, `bool`, `str`, `tuple`, `NoneType`) create new objects on change (`id()` changes); mutable types (`list`, `dict`, `set`) mutate in place (`id()` stays same).',
      'In Python 3, `/` always returns `float`, `//` floors toward `−∞` (`-7 // 2 == -4`), `%` carries the divisor’s sign (`-7 % 2 == 1`), `**` is right-associative (`2**3**2 == 512`), and `input()` always returns `str`.',
      '`and`/`or` short-circuit and return an actual operand (`10 and 20 == 20`); `is` tests memory identity while `==` tests value equality; `not` > `and` > `or`.',
      '`range(start, stop, step)` excludes `stop` and requires a non-zero integer `step`; `for...else` / `while...else` executes `else` only if the loop finishes without `break`.',
      'String/list slicing `s[start:stop:step]` excludes `stop`, never raises `IndexError` on out-of-bounds limits, and reverses via `s[::-1]`; `find()` returns `-1` on miss while `index()` raises `ValueError`.',
      'In-place list mutators (`append`, `extend`, `insert`, `remove`, `sort`, `reverse`) return `None`; `a.copy()` is a shallow copy (shared nested lists) while `copy.deepcopy(a)` clones recursively.',
      'A single-element tuple requires a trailing comma `(5,)`; an empty set requires `set()` because `{}` creates an empty `dict`; dict keys and set elements must be hashable (immutable), and dicts preserve insertion order (3.7+).'
    ],
    terms: [
      ['Token', 'Smallest lexical unit in Python: keyword, identifier, literal, operator, or punctuator.'],
      ['Mutable vs Immutable', 'Whether an object’s value can change in place while keeping the same `id()`.'],
      ['Aliasing', 'Two variable names referencing the exact same object in memory (`a is b` is `True`).'],
      ['Short-circuit evaluation', '`and`/`or` stop evaluating as soon as the outcome is decided and return the deciding operand.'],
      ['Slicing', 'Extracting a subsequence via `seq[start:stop:step]` with excluded `stop` and safe bounds clamping.'],
      ['Shallow vs Deep copy', 'Shallow copy clones only the outer container; deep copy recursively clones all nested containers.'],
      ['Tuple packing / unpacking', 'Bundling comma-separated values into a tuple / assigning tuple items directly into variables.'],
      ['Hashable', 'An immutable object with a fixed hash value, eligible to be a dictionary key or set element.']
    ],
    mistakes: [
      'Evaluating `-7 // 2` as `-3` instead of `-4` (forgetting Python floors toward `−∞`).',
      'Assuming `L = L.sort()` or `L = L.append(5)` returns the updated list (both return `None`).',
      'Writing `(5)` for a 1-element tuple or `{}` for an empty set (they are `int` and `dict`).',
      'Assuming `bool("False")` or `bool([0])` is `False` (both are non-empty, hence `True`).',
      'Forgetting that `in` on a dictionary checks keys only, never values.',
      'Assuming `for...else` runs when the loop breaks (it runs only when NO `break` occurs).'
    ]
  },
  formulaSheet: [
    ['Division identity', 'a == (a // b) * b + (a % b)  (// floors toward −∞; % has sign of b)'],
    ['Bitwise NOT', '~n == -(n + 1)   (e.g., ~5 == -6)'],
    ['Negative index mapping', 's[-k] == s[len(s) - k]   for 1 ≤ k ≤ len(s)'],
    ['Reverse any sequence', 'seq[::-1]   (new reversed copy)'],
    ['Single-element tuple', '(x,)  or  x,   (NOT (x))'],
    ['Empty collections', 'str: ""  |  list: []  |  tuple: ()  |  set: set()  |  dict: {}'],
    ['Safe dict frequency counter', 'd[k] = d.get(k, 0) + 1'],
    ['List comprehension (filter / ternary)', '[f(x) for x in it if cond]  |  [a if cond else b for x in it]']
  ],
  exam: {
    focus: [
      'Output prediction on negative `//` and `%`, right-associative `**`, short-circuit `and`/`or`, and `is` vs `==`.',
      'Tracing `range()`, `break`/`continue`/`pass`, and `for...else` / `while...else` loops.',
      'String positive/negative slicing (`s[1:5]`, `s[::-1]`, out-of-bounds clamping) and `find()` vs `index()`, `split()` vs `join()`.',
      'List mutability traps: `append()` vs `extend()`, `sort()` returning `None` vs `sorted()`, aliasing vs shallow/deep copy, and list comprehensions.',
      'Tuple `(5,)` syntax, mutable list inside a tuple, empty `set()` vs `{}`, set algebra (`|`, `&`, `-`, `^`), `remove()` vs `discard()`, and `d.get()` vs `d[k]`.'
    ],
    note: 'No official STET/TRE PYQ texts are included because verified papers with official keys are not in the repository; all practice items below are AI-generated (labelled) and verified under Python 3.'
  },
  sources: [
    { label: 'NCERT Class 11 Computer Science — Chapters 5 to 10 (Getting Started with Python, Flow of Control, Strings, Lists, Tuples and Dictionaries)' },
    { label: 'NCERT Class 12 Computer Science — Python Revision Tour & Data Structures' },
    { label: 'Python 3 Official Documentation — Built-in Types, Expressions, and Control Flow Tools (docs.python.org/3)' },
    { label: 'Mark Lutz, Learning Python, 5th ed. (Core Types, Mutability, Comprehensions)' }
  ],
  practice: [
    { id: 'p1', type: 'mcq', difficulty: 'E', q: 'Which of the following is a VALID Python identifier?', options: ['2nd_item', 'total-marks', '_rank_2027', 'class'], answer: 2, explain: 'An identifier may start with an underscore or letter and contain digits/underscores; it cannot start with a digit, contain hyphens, or be a keyword.', label: 'AI-generated practice' },
    { id: 'p2', type: 'mcq', difficulty: 'E', q: 'Which three Python keywords begin with an uppercase letter?', options: ['If, Else, While', 'True, False, None', 'Int, Float, Str', 'Def, Class, Return'], answer: 1, explain: 'Only True, False, and None are capitalized keywords in Python; all other keywords are strictly lowercase.', label: 'AI-generated practice' },
    { id: 'p3', type: 'mcq', difficulty: 'E', q: 'How does Python delimit code blocks inside if, for, and def statements?', options: ['Curly braces { }', 'Begin and End keywords', 'Consistent leading indentation', 'Semicolons ;'], answer: 2, explain: 'Python uses leading whitespace indentation (PEP 8 recommends 4 spaces) to define blocks.', label: 'AI-generated practice' },
    { id: 'p4', type: 'mcq', difficulty: 'E', q: 'Which of the following Python data types is MUTABLE?', options: ['str', 'tuple', 'int', 'list'], answer: 3, explain: 'list, dict, and set are mutable; int, float, bool, str, and tuple are immutable.', label: 'AI-generated practice' },
    { id: 'p5', type: 'mcq', difficulty: 'M', q: 'What is the output of `bool("False"), bool([0]), bool("")`?', options: ['False, False, False', 'True, True, False', 'False, True, False', 'True, False, False'], answer: 1, explain: '"False" and [0] are non-empty so both are truthy (True); only the empty string "" is False.', label: 'AI-generated practice' },
    { id: 'p6', type: 'mcq', difficulty: 'E', q: 'What is the value and type of `6 / 2` in Python 3?', options: ['3 (int)', '3.0 (float)', '3 (str)', 'Error'], answer: 1, explain: 'In Python 3, true division `/` always returns a float, so 6 / 2 evaluates to 3.0.', label: 'AI-generated practice' },
    { id: 'p7', type: 'mcq', difficulty: 'M', q: 'What is the output of `print(-7 // 2, -7 % 2)` in Python 3?', options: ['-3 -1', '-4 1', '-4 -1', '-3 1'], answer: 1, explain: 'Floor division rounds -3.5 down toward negative infinity to -4; remainder satisfies (-4)*2 + 1 = -7, giving 1.', label: 'AI-generated practice' },
    { id: 'p8', type: 'mcq', difficulty: 'M', q: 'What is the output of `print(7 // -2, 7 % -2)` in Python 3?', options: ['-3 1', '-4 1', '-4 -1', '-3 -1'], answer: 2, explain: '7 / -2 = -3.5 floors to -4; remainder = 7 - (-4)*(-2) = -1 (carrying the sign of divisor -2).', label: 'AI-generated practice' },
    { id: 'p9', type: 'mcq', difficulty: 'M', q: 'Evaluate `2 ** 3 ** 2` in Python:', options: ['64', '512', '36', '256'], answer: 1, explain: 'Exponentiation `**` is right-associative, so 2 ** (3 ** 2) = 2 ** 9 = 512.', label: 'AI-generated practice' },
    { id: 'p10', type: 'mcq', difficulty: 'M', q: 'Evaluate `-2 ** 2` in Python:', options: ['4', '-4', '2', 'SyntaxError'], answer: 1, explain: '`**` has higher precedence than unary `-`, so `-2 ** 2` evaluates as `-(2 ** 2) = -4`.', label: 'AI-generated practice' },
    { id: 'p11', type: 'mcq', difficulty: 'H', q: 'What does `0 or "Bihar" and 42` evaluate to in Python?', options: ['True', '0', '"Bihar"', '42'], answer: 3, explain: '`and` precedes `or`: "Bihar" and 42 returns 42 (both truthy); 0 or 42 returns 42 (0 is falsy).', label: 'AI-generated practice' },
    { id: 'p12', type: 'mcq', difficulty: 'M', q: 'Given `a = [1, 2]; b = [1, 2]; c = a`, what is `a == b, a is b, a is c`?', options: ['True, True, True', 'True, False, True', 'False, False, True', 'True, False, False'], answer: 1, explain: 'a and b have equal values (a == b is True) but are distinct objects (a is b is False); c is an alias of a (a is c is True).', label: 'AI-generated practice' },
    { id: 'p13', type: 'mcq', difficulty: 'E', q: 'What data type does Python 3’s built-in `input()` function ALWAYS return?', options: ['int', 'float', 'str', 'Depends on user input'], answer: 2, explain: 'input() always returns a string (`str`); explicit casting like int(input()) is required for numbers.', label: 'AI-generated practice' },
    { id: 'p14', type: 'mcq', difficulty: 'E', q: 'What is the output of `print("A", "B", "C", sep="-", end="!")`?', options: ['A B C!', 'A-B-C!', 'A-B-C-!', 'A,B,C!'], answer: 1, explain: '`sep="-"` is placed between arguments and `end="!"` replaces the default newline at the end.', label: 'AI-generated practice' },
    { id: 'p15', type: 'mcq', difficulty: 'E', q: 'What is `list(range(10, 2, -3))`?', options: ['[10, 7, 4]', '[10, 7, 4, 1]', '[10, 7, 4, 2]', '[]'], answer: 0, explain: 'Starts at 10, decrements by 3 while strictly greater than 2: 10, 7, 4 (next is 1, which passes stop=2).', label: 'AI-generated practice' },
    { id: 'p16', type: 'mcq', difficulty: 'M', q: 'When does the `else` block of a `for...else` loop execute?', options: ['Only when the loop hits a break statement', 'Only when the loop finishes normally without hitting break', 'Always after the loop ends', 'Only when the loop body raises an exception'], answer: 1, explain: 'The loop `else` clause runs if and only if no `break` statement interrupted the loop.', label: 'AI-generated practice' },
    { id: 'p17', type: 'mcq', difficulty: 'M', q: 'What is the output of:\n`for i in range(3):`\n`    if i == 1: break`\n`    print(i, end=" ")`\n`else:`\n`    print("Done")`', options: ['0 Done', '0 1 Done', '0', '0 1 2 Done'], answer: 2, explain: 'i=0 prints `0 `; i=1 triggers `break`, which exits the loop and skips the `else` block.', label: 'AI-generated practice' },
    { id: 'p18', type: 'mcq', difficulty: 'E', q: 'Which statement acts as a null placeholder (does nothing) inside an empty Python block?', options: ['continue', 'break', 'pass', 'skip'], answer: 2, explain: '`pass` is a no-operation statement used where syntax requires an indented suite.', label: 'AI-generated practice' },
    { id: 'p19', type: 'mcq', difficulty: 'E', q: 'Given `s = "PYTHON"`, what is `s[-4:-1]`?', options: ['"YTH"', '"THO"', '"HON"', '"PYT"'], answer: 1, explain: 'In "PYTHON" (len 6), -4 is index 2 ("T") and -1 is index 5 ("N", excluded), giving indices 2, 3, 4 = "THO".', label: 'AI-generated practice' },
    { id: 'p20', type: 'mcq', difficulty: 'M', q: 'Given `s = "BIHAR"`, what does `s[1:100]` return?', options: ['IndexError', '"IHAR"', '"BIHAR"', '""'], answer: 1, explain: 'Python slicing silently clamps out-of-bounds stop indices to len(s), returning "IHAR" without any error.', label: 'AI-generated practice' },
    { id: 'p21', type: 'mcq', difficulty: 'M', q: 'Given `s = "COMPUTER"`, what is `s[5:1:-2]`?', options: ['"TP"', '"TU"', '"UP"', '"TM"'], answer: 0, explain: 'Index 5 is "T", step -2 goes to index 3 ("P"), next is index 1 (excluded), yielding "TP".', label: 'AI-generated practice' },
    { id: 'p22', type: 'mcq', difficulty: 'E', q: 'How do `s.find("x")` and `s.index("x")` differ when `"x"` is NOT present in `s`?', options: ['Both return -1', 'find() returns -1; index() raises ValueError', 'find() raises ValueError; index() returns -1', 'Both return None'], answer: 1, explain: '`find()` safely returns -1 on a miss, whereas `index()` raises ValueError.', label: 'AI-generated practice' },
    { id: 'p23', type: 'mcq', difficulty: 'M', q: 'What is the output of `"-".join("a  b   c".split())`?', options: ['"a--b---c"', '"a-b-c"', '"a b c"', 'TypeError'], answer: 1, explain: '`.split()` with no argument collapses any whitespace runs into ["a", "b", "c"], which `"-".join(...)` turns into "a-b-c".', label: 'AI-generated practice' },
    { id: 'p24', type: 'mcq', difficulty: 'M', q: 'What is the output of:\n`L = [1, 2]; L.append([3, 4]); print(len(L))`', options: ['2', '3', '4', 'TypeError'], answer: 1, explain: '`append([3, 4])` adds the entire list `[3, 4]` as one single nested element, so L = [1, 2, [3, 4]] of length 3.', label: 'AI-generated practice' },
    { id: 'p25', type: 'mcq', difficulty: 'M', q: 'What is printed by:\n`nums = [3, 1, 2]; print(nums.sort())`', options: ['[1, 2, 3]', '[3, 1, 2]', 'None', 'Error'], answer: 2, explain: '`list.sort()` sorts the list in place and returns `None`. Use `sorted(nums)` to get a new sorted list.', label: 'AI-generated practice' },
    { id: 'p26', type: 'mcq', difficulty: 'H', q: 'Given `a = [[1, 2], [3, 4]]; b = a.copy(); a[0].append(9); a.append([5])`, what is `b`?', options: ['[[1, 2], [3, 4]]', '[[1, 2, 9], [3, 4]]', '[[1, 2, 9], [3, 4], [5]]', '[[1, 2], [3, 4], [5]]'], answer: 1, explain: '`a.copy()` is a shallow copy: outer list is new (no `[5]`), but inner list `a[0]` is shared (gets `9`).', label: 'AI-generated practice' },
    { id: 'p27', type: 'mcq', difficulty: 'M', q: 'What does `[x*2 for x in range(1, 6) if x % 2 == 0]` produce?', options: ['[2, 4, 6, 8, 10]', '[4, 8]', '[2, 6, 10]', '[4, 8, 12]'], answer: 1, explain: 'Even numbers in range(1, 6) are 2 and 4; multiplying each by 2 yields [4, 8].', label: 'AI-generated practice' },
    { id: 'p28', type: 'mcq', difficulty: 'E', q: 'What is the output of `type((10)), type((10,))`?', options: ['tuple, tuple', 'int, tuple', 'int, int', 'tuple, int'], answer: 1, explain: 'Parentheses without a trailing comma simply group an int; `(10,)` with a comma creates a 1-element tuple.', label: 'AI-generated practice' },
    { id: 'p29', type: 'mcq', difficulty: 'H', q: 'What happens when you execute `t = (1, [2, 3]); t[1].append(4); print(t)`?', options: ['Raises TypeError because tuples are immutable', 'Prints (1, [2, 3])', 'Prints (1, [2, 3, 4])', 'Prints (1, 2, 3, 4)'], answer: 2, explain: 'The tuple’s reference at index 1 is not reassigned; mutating the inner list in place is allowed and yields (1, [2, 3, 4]).', label: 'AI-generated practice' },
    { id: 'p30', type: 'mcq', difficulty: 'M', q: 'Which of the following CAN be used as a key in a Python dictionary?', options: ['[1, 2]', '{1, 2}', '(1, 2)', '(1, [2])'], answer: 2, explain: 'Dictionary keys must be hashable (immutable). `(1, 2)` is a tuple of immutables, while lists, sets, and tuples containing lists are unhashable.', label: 'AI-generated practice' },
    { id: 'p31', type: 'mcq', difficulty: 'E', q: 'Which expression creates an EMPTY set in Python?', options: ['{}', 'set()', '[]', 'empty_set()'], answer: 1, explain: '`{}` creates an empty dictionary; an empty set must be created using `set()`.', label: 'AI-generated practice' },
    { id: 'p32', type: 'mcq', difficulty: 'M', q: 'What is the result of `{1, 2, 3} ^ {3, 4, 5}`?', options: ['{3}', '{1, 2, 3, 4, 5}', '{1, 2, 4, 5}', '{1, 2}'], answer: 2, explain: '`^` computes the symmetric difference: elements in either set, but not in both → {1, 2, 4, 5}.', label: 'AI-generated practice' },
    { id: 'p33', type: 'mcq', difficulty: 'M', q: 'What is the difference between `s.remove(x)` and `s.discard(x)` on a set when `x` is NOT in `s`?', options: ['remove() raises KeyError; discard() does nothing', 'discard() raises KeyError; remove() does nothing', 'Both raise ValueError', 'Both return False'], answer: 0, explain: '`remove(x)` raises KeyError if `x` is absent, whereas `discard(x)` silently does nothing.', label: 'AI-generated practice' },
    { id: 'p34', type: 'mcq', difficulty: 'M', q: 'Given `d = {"a": 1, "b": 2}`, what is the output of `print(d.get("c", 0), 1 in d)`?', options: ['None True', '0 False', '0 True', 'KeyError'], answer: 1, explain: '`d.get("c", 0)` returns default `0` without error; `1 in d` is `False` because `in` checks keys only ("a", "b"), not values.', label: 'AI-generated practice' },
    { id: 'p35', type: 'mcq', difficulty: 'H', q: 'What is the output of:\n`d = {"x": 10}; v = d.setdefault("x", 99); print(d["x"], v)`', options: ['99 99', '10 99', '10 10', '99 10'], answer: 2, explain: 'Because `"x"` already exists in `d`, `setdefault` does not overwrite it and returns the existing value `10`.', label: 'AI-generated practice' },
    { id: 'p36', type: 'mcq', difficulty: 'H', q: 'What is `len({1, True, 0, False, 1.0})` in Python 3?', options: ['5', '4', '3', '2'], answer: 3, explain: 'In Python, `1 == True == 1.0` (same hash) and `0 == False` (same hash), so the set collapses to `{0, 1}` of length 2.', label: 'AI-generated practice' }
  ],
  flashcards: [
    { q: 'Which 3 Python keywords start with a capital letter?', a: 'True, False, and None (all other keywords are lowercase).' },
    { q: 'Which core built-in Python types are mutable vs immutable?', a: 'Mutable: list, dict, set. Immutable: int, float, complex, bool, str, tuple, NoneType.' },
    { q: 'What does `id(obj)` return, and how does it behave on immutable vs mutable changes?', a: 'Unique object identity (memory ID). Changes on immutable rebinding; stays identical on mutable in-place edits.' },
    { q: 'Exact result of `-7 // 2` and `-7 % 2` in Python 3?', a: '`-7 // 2 == -4` (floors toward −∞) and `-7 % 2 == 1` (satisfies a == (a//b)*b + a%b).' },
    { q: 'What is the associativity of `**`, and what is `2 ** 3 ** 2`?', a: 'Right-associative: `2 ** (3 ** 2) = 2 ** 9 = 512`.' },
    { q: 'What do `10 and 20`, `0 and 20`, and `10 or 20` return?', a: '`20`, `0`, and `10` (Python `and`/`or` short-circuit and return the deciding operand).' },
    { q: 'Difference between `==` and `is`?', a: '`==` compares values; `is` compares object identity (`id(a) == id(b)`).' },
    { q: 'What type does `input()` return in Python 3?', a: 'Always `str` (must explicitly cast with `int()` or `float()` for numbers).' },
    { q: 'When does the `else` clause of `for...else` or `while...else` run?', a: 'Only when the loop completes naturally without executing `break`.' },
    { q: 'Difference between `break`, `continue`, and `pass`?', a: '`break` exits the loop; `continue` skips to next iteration; `pass` does nothing (placeholder).' },
    { q: 'How do you reverse a string or list `s` using slicing?', a: '`s[::-1]` (creates a new reversed copy; out-of-bounds slices never raise IndexError).' },
    { q: 'Difference between `str.find()` and `str.index()` on a missing substring?', a: '`find()` returns `-1`; `index()` raises `ValueError`.' },
    { q: 'Difference between `list.append(x)` and `list.extend(x)`?', a: '`append` adds `x` as one single element; `extend` unpacks and adds each element of iterable `x`. Both return `None`.' },
    { q: 'Difference between `L.sort()` and `sorted(L)`?', a: '`L.sort()` sorts in place and returns `None`; `sorted(L)` returns a new sorted list and leaves `L` unchanged.' },
    { q: 'Shallow copy (`a.copy()`) vs deep copy (`copy.deepcopy(a)`)?', a: 'Shallow copy creates a new outer list but shares inner mutable objects; deep copy clones all nested levels.' },
    { q: 'How do you write a 1-element tuple vs an empty set?', a: '1-element tuple: `(5,)` (trailing comma required). Empty set: `set()` (since `{}` is a `dict`).' },
    { q: 'Difference between `set.remove(x)` and `set.discard(x)`?', a: '`remove(x)` raises `KeyError` if absent; `discard(x)` silently does nothing.' },
    { q: 'Difference between `d[k]`, `d.get(k, default)`, and `d.setdefault(k, default)`?', a: '`d[k]` raises `KeyError` on miss; `get` returns `default` without modifying `d`; `setdefault` inserts `k: default` on miss and returns it.' }
  ]
});
})();
