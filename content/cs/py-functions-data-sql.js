/* FULL CHAPTER — Python Functions, Files, Exceptions, Data Handling (NumPy, pandas, matplotlib) and SQL:
   Functions (`def`, positional/default/keyword args, `*args`/`**kwargs`, multiple `return`, `lambda`, LEGB scope,
   `global`, mutable default pitfall); standard library modules (`import` styles, `math`, `random`, `statistics`);
   exception handling (syntax vs runtime errors, built-in exceptions, `try/except/else/finally`, `raise`, `assert`);
   text file I/O (`open`, modes, `with`, `read`/`readline`/`readlines`, `write`/`writelines`, `seek`/`tell`);
   binary (`pickle`) and CSV (`csv`) files; NumPy array basics (attributes, creation, vectorization, broadcasting,
   slicing); pandas `Series` and `DataFrame` (creation, `loc` vs `iloc`, adding/dropping, boolean filtering,
   `head`/`tail`/`info`/`describe`); pandas CSV I/O, descriptive statistics, `groupby`, missing values, and
   `matplotlib.pyplot` charting; Python Stack & Queue with lists and Python–MySQL connectivity (`mysql.connector`);
   exam facts, NCERT output-prediction traps and revision strategy.
   Covers syllabus chapters PY.3, PY.4 and PY.5 (NCERT Class 12 CS & IP core for STET Paper II & BPSC TRE CS).
   Written for Bihar Exam Academy 2027 (original explanations). Practice questions are AI-generated (labelled). */
(function () {
var S = 'font-family:var(--sans)';
function t(x, y, s, o) { o = o || {}; return '<text x="' + x + '" y="' + y + '" font-size="' + (o.size || 13) + '"' + (o.anchor ? ' text-anchor="' + o.anchor + '"' : '') + (o.bold ? ' font-weight="700"' : '') + (o.mono ? ' font-family="var(--mono)"' : '') + ' fill="' + (o.fill || 'var(--ink)') + '">' + s + '</text>'; }
function rect(x, y, w, h, fill, rx, stroke) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (rx == null ? 4 : rx) + '" fill="' + fill + '" stroke="' + (stroke || 'var(--line)') + '"/>'; }
function line(x1, y1, x2, y2, col, w, dash) { return '<path d="M' + x1 + ',' + y1 + ' L' + x2 + ',' + y2 + '" stroke="' + (col || 'var(--ink2)') + '" stroke-width="' + (w || 1.4) + '" fill="none"' + (dash ? ' stroke-dasharray="5 4"' : '') + '/>'; }
function circ(cx, cy, r, fill, stroke) { return '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="' + (fill || 'var(--surface)') + '" stroke="' + (stroke || 'var(--ink2)') + '" stroke-width="1.6"/>'; }
function head(x1, y1, x2, y2, col) { var a = Math.atan2(y2 - y1, x2 - x1), h = 7; return '<path d="M' + x2 + ',' + y2 + ' L' + (x2 - h * Math.cos(a - 0.4)).toFixed(1) + ',' + (y2 - h * Math.sin(a - 0.4)).toFixed(1) + ' L' + (x2 - h * Math.cos(a + 0.4)).toFixed(1) + ',' + (y2 - h * Math.sin(a + 0.4)).toFixed(1) + ' Z" fill="' + (col || 'var(--ink2)') + '"/>'; }
function arrow(x1, y1, x2, y2, col, dash) { return line(x1, y1, x2, y2, col, col ? 2 : 1.4, dash) + head(x1, y1, x2, y2, col); }
var HI = 'var(--accent-soft, #fde8c8)', DIM = 'var(--surface2, #eef0f3)', OK = 'var(--ok-soft, #d8f0dc)', ACC = 'var(--accent, #c2410c)';

var legbSvg = (function () {
  var o = '<svg viewBox="0 0 680 260" role="img" aria-label="Python LEGB scope nesting diagram: innermost Local box inside Enclosing, inside Global, inside Built-in, with a lookup arrow pointing outward from Local to Built-in." style="' + S + ';max-width:680px;width:100%">';
  o += rect(18, 14, 444, 232, DIM, 10, 'var(--line)');
  o += t(32, 36, 'B — Built-in scope (len, print, int, range, ValueError)', { size: 12, bold: true });
  o += rect(40, 48, 400, 184, 'var(--surface)', 8, 'var(--line)');
  o += t(54, 70, 'G — Global scope (module-level variables &amp; functions)', { size: 12, bold: true });
  o += rect(62, 82, 356, 136, OK, 8, 'var(--line)');
  o += t(76, 104, 'E — Enclosing scope (outer function locals)', { size: 12, bold: true });
  o += rect(84, 116, 312, 88, HI, 8, ACC);
  o += t(240, 148, 'L — Local scope', { anchor: 'middle', size: 14, bold: true, fill: ACC });
  o += t(240, 170, 'Current function parameters &amp; assigned vars', { anchor: 'middle', size: 11 });
  o += t(240, 190, 'Lookup starts HERE first!', { anchor: 'middle', size: 11, bold: true });
  // Lookup order panel on right
  o += rect(484, 14, 180, 232, 'var(--surface)', 8, 'var(--line)');
  o += t(574, 38, 'Name Lookup Order', { anchor: 'middle', size: 13, bold: true });
  o += rect(502, 52, 144, 30, HI, 5, ACC) + t(574, 72, '1. Local (L)', { anchor: 'middle', size: 12, bold: true, fill: ACC });
  o += arrow(574, 82, 574, 100, ACC);
  o += rect(502, 100, 144, 30, OK, 5) + t(574, 120, '2. Enclosing (E)', { anchor: 'middle', size: 12, bold: true });
  o += arrow(574, 130, 574, 148, ACC);
  o += rect(502, 148, 144, 30, 'var(--surface)', 5) + t(574, 168, '3. Global (G)', { anchor: 'middle', size: 12, bold: true });
  o += arrow(574, 178, 574, 196, ACC);
  o += rect(502, 196, 144, 30, DIM, 5) + t(574, 216, '4. Built-in (B)', { anchor: 'middle', size: 12, bold: true });
  o += arrow(396, 160, 480, 68, ACC, true);
  return o + '</svg>';
})();

var tryFlowSvg = (function () {
  var o = '<svg viewBox="0 0 680 260" role="img" aria-label="Control flow of Python try-except-else-finally: try executes first; if an exception occurs control branches to except, otherwise to else; both branches always converge into finally." style="' + S + ';max-width:680px;width:100%">';
  o += rect(250, 14, 180, 42, HI, 7, ACC) + t(340, 34, 'try block', { anchor: 'middle', size: 13, bold: true, fill: ACC }) + t(340, 49, 'Risky code runs here', { anchor: 'middle', size: 10 });
  // Decision diamond approximated with rounded box
  o += arrow(340, 56, 340, 76, ACC);
  o += rect(240, 76, 200, 34, DIM, 17, 'var(--ink2)') + t(340, 97, 'Exception raised in try?', { anchor: 'middle', size: 12, bold: true });
  // Left branch: Yes -> except
  o += arrow(240, 93, 140, 130, ACC);
  o += t(175, 102, 'YES', { anchor: 'middle', size: 11, bold: true, fill: ACC });
  o += rect(40, 130, 210, 46, HI, 7, ACC) + t(145, 150, 'except block', { anchor: 'middle', size: 13, bold: true, fill: ACC }) + t(145, 167, 'Handles matching exception', { anchor: 'middle', size: 10 });
  // Right branch: No -> else
  o += arrow(440, 93, 535, 130, 'var(--ink2)');
  o += t(505, 102, 'NO', { anchor: 'middle', size: 11, bold: true });
  o += rect(430, 130, 210, 46, OK, 7, 'var(--line)') + t(535, 150, 'else block (optional)', { anchor: 'middle', size: 13, bold: true }) + t(535, 167, 'Runs ONLY if try succeeded', { anchor: 'middle', size: 10 });
  // Both converge to finally
  o += arrow(145, 176, 290, 204, ACC);
  o += arrow(535, 176, 390, 204, 'var(--ink2)');
  o += rect(170, 204, 340, 44, DIM, 7, 'var(--ink2)') + t(340, 224, 'finally block (optional)', { anchor: 'middle', size: 13, bold: true }) + t(340, 240, 'ALWAYS runs — cleanup (close files / DB)', { anchor: 'middle', size: 10, fill: 'var(--ink2)' });
  return o + '</svg>';
})();

var filePtrSvg = (function () {
  var o = '<svg viewBox="0 0 680 220" role="img" aria-label="File pointer diagram showing byte offsets 0 to 11 for the text HELLO PYTHON, with whence values 0 for start, 1 for current position, and 2 for end of file." style="' + S + ';max-width:680px;width:100%">';
  o += t(340, 24, 'Byte offsets inside file containing "HELLO PYTHON" (12 bytes)', { anchor: 'middle', size: 13, bold: true });
  var chars = ['H', 'E', 'L', 'L', 'O', ' ', 'P', 'Y', 'T', 'H', 'O', 'N'];
  for (var i = 0; i < 12; i++) {
    var x = 44 + i * 49;
    var fill = i === 0 ? OK : i === 6 ? HI : i === 11 ? DIM : 'var(--surface)';
    o += rect(x, 42, 46, 42, fill, 4, i === 6 ? ACC : 'var(--line)');
    o += t(x + 23, 68, chars[i] === ' ' ? '␣' : chars[i], { anchor: 'middle', size: 15, bold: true, mono: true });
    o += t(x + 23, 100, String(i), { anchor: 'middle', size: 11, mono: true, fill: 'var(--ink2)' });
  }
  // Pointer markers
  o += arrow(67, 134, 67, 108, 'var(--ink2)');
  o += rect(18, 136, 185, 68, OK, 6) + t(110, 156, 'whence = 0 (default)', { anchor: 'middle', size: 11, bold: true }) + t(110, 174, 'Start of file (BOF)', { anchor: 'middle', size: 11 }) + t(110, 192, 'f.seek(6, 0) → pos 6', { anchor: 'middle', size: 10, mono: true });
  o += arrow(361, 134, 361, 108, ACC);
  o += rect(248, 136, 185, 68, HI, 6, ACC) + t(340, 156, 'whence = 1 (binary only)', { anchor: 'middle', size: 11, bold: true, fill: ACC }) + t(340, 174, 'Current pointer (f.tell())', { anchor: 'middle', size: 11 }) + t(340, 192, 'f.seek(2, 1) → pos + 2', { anchor: 'middle', size: 10, mono: true });
  o += arrow(606, 134, 606, 108, 'var(--ink2)');
  o += rect(476, 136, 185, 68, DIM, 6) + t(568, 156, 'whence = 2 (binary only)', { anchor: 'middle', size: 11, bold: true }) + t(568, 174, 'End of file (EOF)', { anchor: 'middle', size: 11 }) + t(568, 192, 'f.seek(-3, 2) → last 3 B', { anchor: 'middle', size: 10, mono: true });
  return o + '</svg>';
})();

var locIlocSvg = (function () {
  var o = '<svg viewBox="0 0 680 240" role="img" aria-label="Comparison of pandas loc versus iloc on a 4-row Series or DataFrame: loc[' + "'b':'d'" + '] includes endpoint d (3 rows), whereas iloc[1:3] excludes endpoint 3 (2 rows)." style="' + S + ';max-width:680px;width:100%">';
  o += t(340, 22, 'pandas Slicing Trap: loc (label, INCLUSIVE) vs iloc (position, EXCLUSIVE)', { anchor: 'middle', size: 13, bold: true });
  // Table headers
  var rows = [
    ['0', "'a'", '10', 'Patna'],
    ['1', "'b'", '20', 'Gaya'],
    ['2', "'c'", '30', 'Bhagalpur'],
    ['3', "'d'", '40', 'Muzaffarpur']
  ];
  // Left side: loc['b':'d']
  o += rect(20, 38, 304, 188, 'var(--surface)', 8);
  o += t(172, 60, "df.loc['b':'d'] → 3 rows (STOP INCLUDED)", { anchor: 'middle', size: 12, bold: true, fill: ACC });
  o += rect(36, 70, 62, 24, DIM, 3) + t(67, 86, 'Label', { anchor: 'middle', size: 11, bold: true });
  o += rect(102, 70, 80, 24, DIM, 3) + t(142, 86, 'Marks', { anchor: 'middle', size: 11, bold: true });
  o += rect(186, 70, 122, 24, DIM, 3) + t(247, 86, 'City', { anchor: 'middle', size: 11, bold: true });
  rows.forEach(function (r, i) {
    var y = 98 + i * 28;
    var sel = i >= 1 && i <= 3;
    var f = sel ? HI : 'var(--surface)';
    var st = sel ? ACC : 'var(--line)';
    o += rect(36, y, 62, 24, f, 3, st) + t(67, y + 16, r[1], { anchor: 'middle', size: 11, mono: true, bold: sel });
    o += rect(102, y, 80, 24, f, 3, st) + t(142, y + 16, r[2], { anchor: 'middle', size: 11, mono: true });
    o += rect(186, y, 122, 24, f, 3, st) + t(247, y + 16, r[3], { anchor: 'middle', size: 11 });
  });
  // Right side: iloc[1:3]
  o += rect(356, 38, 304, 188, 'var(--surface)', 8);
  o += t(508, 60, 'df.iloc[1:3] → 2 rows (STOP EXCLUDED)', { anchor: 'middle', size: 12, bold: true });
  o += rect(372, 70, 62, 24, DIM, 3) + t(403, 86, 'Pos', { anchor: 'middle', size: 11, bold: true });
  o += rect(438, 70, 80, 24, DIM, 3) + t(478, 86, 'Marks', { anchor: 'middle', size: 11, bold: true });
  o += rect(522, 70, 122, 24, DIM, 3) + t(583, 86, 'City', { anchor: 'middle', size: 11, bold: true });
  rows.forEach(function (r, i) {
    var y = 98 + i * 28;
    var sel = i >= 1 && i < 3;
    var f = sel ? OK : 'var(--surface)';
    var st = sel ? 'var(--ink2)' : 'var(--line)';
    o += rect(372, y, 62, 24, f, 3, st) + t(403, y + 16, r[0], { anchor: 'middle', size: 11, mono: true, bold: sel });
    o += rect(438, y, 80, 24, f, 3, st) + t(478, y + 16, r[2], { anchor: 'middle', size: 11, mono: true });
    o += rect(522, y, 122, 24, f, 3, st) + t(583, y + 16, r[3], { anchor: 'middle', size: 11 });
  });
  return o + '</svg>';
})();

var mysqlPipeSvg = (function () {
  var o = '<svg viewBox="0 0 680 185" role="img" aria-label="Python to MySQL connectivity pipeline: connect() creates connection, cursor() creates cursor, execute() runs SQL, fetchall or commit() reads or saves changes, and close() releases resources." style="' + S + ';max-width:680px;width:100%">';
  o += t(340, 22, 'Python–MySQL Connectivity Pipeline (mysql.connector)', { anchor: 'middle', size: 13, bold: true });
  var steps = [
    ['1. connect()', 'host, user,\npasswd, db', DIM],
    ['2. cursor()', 'Creates SQL\nwork area', OK],
    ['3. execute()', 'Runs SQL +\n%s params', HI],
    ['4. fetch / commit', 'SELECT: fetch*\nDML: commit()', OK],
    ['5. close()', 'Close cursor\n&amp; connection', DIM]
  ];
  steps.forEach(function (st, i) {
    var x = 14 + i * 133;
    var parts = st[1].split('\n');
    o += rect(x, 42, 118, 92, st[2], 7, i === 2 ? ACC : 'var(--line)');
    o += t(x + 59, 68, st[0], { anchor: 'middle', size: 11, bold: true, fill: i === 2 ? ACC : 'var(--ink)' });
    o += t(x + 59, 94, parts[0], { anchor: 'middle', size: 10 });
    o += t(x + 59, 112, parts[1], { anchor: 'middle', size: 10, fill: 'var(--ink2)' });
    if (i < 4) o += arrow(x + 118, 88, x + 133, 88, ACC);
  });
  o += rect(14, 148, 652, 26, 'var(--surface)', 5) + t(340, 165, 'Rule: SELECT queries read via fetchone() / fetchmany(n) / fetchall(); INSERT / UPDATE / DELETE require conn.commit()!', { anchor: 'middle', size: 11, bold: true, fill: ACC });
  return o + '</svg>';
})();

BEA.reg.lesson({
  id: 'cs-py-functions-data-sql',
  title: 'Python Functions, Files, Exceptions, Data Handling (NumPy, pandas, matplotlib) and SQL',
  kind: 'full',
  verifiedNote: 'All Python 3.x syntax, standard library signatures (`math`, `random`, `statistics`, `pickle`, `csv`), NumPy/pandas/matplotlib behaviour, and `mysql.connector` workflows align with NCERT Class 12 Computer Science, NCERT Class 12 Informatics Practices, and official Python 3 documentation. Every code trace and output prediction is verified against standard CPython 3 semantics. Practice questions are AI-generated (labelled).',
  intro: {
    about: 'A comprehensive, textbook-standard chapter covering the complete Class 12 Python core: modular programming with functions, LEGB scope rules, standard library modules (`math`, `random`, `statistics`), structured exception handling (`try/except/else/finally`, `raise`, `assert`), text, binary (`pickle`) and CSV file processing, numerical computing with NumPy, tabular data analysis with pandas (`Series`, `DataFrame`, `loc`/`iloc`, `groupby`, missing values), visualization with `matplotlib.pyplot`, list-based Stacks and Queues, and Python–MySQL database connectivity.',
    why: 'Syllabus units PY.3, PY.4 and PY.5 form the highest-weightage programming block in Bihar STET Paper II (Computer Science) and BPSC TRE Higher Secondary Computer Science. Examiners repeatedly test exact output prediction on LEGB scoping, `random.randint` vs `randrange`, `try-except-else-finally` flow, file pointer `seek`/`tell`, `loc` vs `iloc` slicing, `DataFrame` axis rules, Stack/Queue list operations, and `mysql.connector` cursor methods.',
    outcomes: [
      'Write and trace Python functions using positional, default, keyword, `*args`, `**kwargs`, multiple `return` tuples, `lambda`, and the LEGB scope resolution rule.',
      'Predict exact outputs and bounds for `math`, `random` (`randint` inclusive vs `randrange` exclusive), and `statistics` module functions.',
      'Differentiate syntax errors from runtime exceptions and trace execution across `try`, `except`, `else`, `finally`, `raise`, and `assert`.',
      'Read, write, append, and randomly navigate text files (`seek`/`tell`), serialize Python objects with `pickle`, and process delimited rows with `csv`.',
      'Create, inspect, slice, and broadcast NumPy `ndarray` objects and build, index (`loc` vs `iloc`), filter, group, clean, and plot pandas `Series` and `DataFrame` objects.',
      'Implement LIFO Stacks and FIFO Queues using Python lists and write safe, parameterized Python–MySQL database programs using `mysql.connector`.'
    ],
    prereq: [
      'PY.1 Python fundamentals: variables, data types, operators, input/output, and control flow (`if`, `for`, `while`)',
      'PY.2 Python built-in collections: strings, lists, tuples, sets, and dictionaries',
      'DBMS SQL basics: `SELECT`, `INSERT`, `UPDATE`, `DELETE`, `WHERE`, and primary keys'
    ]
  },
  topics: [
    {
      id: 't1',
      title: '1. Functions in Python: definitions, arguments, return values, lambda, and LEGB scope',
      level: 1,
      blocks: [
        { t: 'p', text: 'A **function** is a named, reusable block of statements that performs a single well-defined task. Breaking a large program into functions — called **modular programming** — avoids code duplication, simplifies debugging, and lets teams test each module independently. In Python, a user-defined function is created with the `def` keyword, followed by the function name, a parenthesised parameter list, a colon `:`, and an indented body.' },
        { t: 'p', text: 'A critical terminology distinction tested in NCERT exams is **parameters vs arguments**. **Parameters** (formal parameters) are the variable names listed inside the parentheses of the `def` header. **Arguments** (actual parameters) are the real values or expressions passed into the function when it is called. When a function finishes without encountering a `return` statement — or executes a bare `return` with no expression — Python automatically returns the singleton object `None`.' },
        { t: 'code', lang: 'python', title: 'Function header, docstring, multiple return values, and None', code: 'def stats(a, b):\n    """Return sum and difference of two numbers."""\n    return a + b, a - b   # Packs into a tuple (a+b, a-b)\n\nres = stats(10, 4)        # res is (14, 6) -> type(res) is tuple\ns, d = stats(10, 4)       # Tuple unpacking: s=14, d=6\n\ndef greet(name):\n    print("Hello", name)\n\nx = greet("Asha")         # Prints "Hello Asha"; x is None' },
        { t: 'h', text: 'Types of function arguments and call order' },
        { t: 'p', text: 'Python supports five distinct parameter/argument mechanisms. Understanding the exact order in which Python binds them is essential for both writing valid function headers and spotting `SyntaxError` or `TypeError` traps in exams.' },
        { t: 'table', title: 'Python parameter and argument categories', head: ['Category', 'Syntax in def / call', 'Exact behaviour', 'Key rule / exam trap'], rows: [
          ['Positional arguments', '`def f(a, b):` → `f(10, 20)`', 'Matched strictly left-to-right by position (`a=10, b=20`).', 'Passing too few or too many raises `TypeError`.'],
          ['Default parameters', '`def f(a, b=5):` → `f(10)`', 'Uses `b=5` if caller omits second argument.', 'All default parameters MUST appear **after** non-default parameters (`def f(a=1, b):` is a `SyntaxError`).'],
          ['Keyword arguments', '`f(b=20, a=10)`', 'Matched by parameter name regardless of position.', 'In a call, positional arguments must come **before** keyword arguments (`f(a=1, 2)` is a `SyntaxError`).'],
          ['Arbitrary positional (`*args`)', '`def total(*nums):`', 'Collects any extra positional arguments into a **tuple**.', 'Name `args` is convention; the single `*` does the packing.'],
          ['Arbitrary keyword (`**kwargs`)', '`def profile(**info):`', 'Collects any extra keyword arguments into a **dict**.', 'Keys are argument names (strings); double `**` does the packing.']
        ] },
        { t: 'p', text: 'When combining all parameter types in one `def` header, Python enforces the strict order: **positional → default → `*args` → keyword-only → `**kwargs`**. Likewise, **multiple `return` values** separated by commas (`return x, y, z`) do not actually return three separate objects; Python automatically packs them into a single **tuple** `(x, y, z)`, which the caller can either store as one tuple or unpack into separate variables.' },
        { t: 'h', text: 'Anonymous functions (`lambda`)' },
        { t: 'p', text: 'A **`lambda` expression** creates a small, single-expression anonymous function on the fly: `lambda parameters: expression`. Unlike `def`, a `lambda` body can contain only **one expression** (no multi-line loops, no `return` keyword, no statements) and automatically returns that expression’s value. Lambdas are heavily used as short callback keys in `sorted()`, `map()`, `filter()`, and pandas `apply()`.' },
        { t: 'code', lang: 'python', title: 'Using lambda with sorted(), map(), and filter()', code: 'square = lambda x: x * x\nprint(square(6))                         # 36\n\nstudents = [("Riya", 82), ("Aman", 95), ("Neha", 78)]\nprint(sorted(students, key=lambda s: s[1], reverse=True))\n# [(\'Aman\', 95), (\'Riya\', 82), (\'Neha\', 78)]\n\nevens = list(filter(lambda n: n % 2 == 0, [1, 2, 3, 4, 5, 6]))\n# [2, 4, 6]' },
        { t: 'h', text: 'Variable scope and the LEGB rule' },
        { t: 'p', text: 'Whenever Python evaluates a variable name inside a function, it searches four nested namespaces in a fixed order known as the **LEGB rule**: **Local** (names assigned inside the current function) → **Enclosing** (names in any enclosing outer function, for nested functions) → **Global** (names defined at the top level of the module) → **Built-in** (preloaded names in Python’s `builtins` module such as `len`, `sum`, `int`, `print`). If the name is not found in any of the four scopes, Python raises `NameError`.' },
        { t: 'svg', svg: legbSvg, title: 'Python LEGB scope hierarchy', caption: 'Name resolution always starts in the innermost Local scope and moves outward to Enclosing, Global, and finally Built-in.' },
        { t: 'p', text: 'A subtle rule causes more exam errors than almost anything else: **reading** a global variable inside a function works automatically, but **assigning** to a variable name anywhere inside a function makes that name **Local** for the *entire* function body unless declared with the `global` keyword (or `nonlocal` for an enclosing function variable). Trying to read a variable before assigning to it in the same function raises **`UnboundLocalError`** rather than falling back to the global variable.' },
        { t: 'callout', kind: 'trap', title: 'The mutable default-argument pitfall', text: 'Default parameter values are evaluated **once at function definition time (`def`)**, not each time the function is called. If you write `def add_item(x, bag=[]): bag.append(x); return bag`, every call without a second argument mutates the **same** list object! First call `add_item(1)` returns `[1]`; second call `add_item(2)` returns `[1, 2]`, not `[2]`. The safe idiom is `def add_item(x, bag=None): bag = [] if bag is None else bag`.' },
        { t: 'example', n: '1.1', level: 2, title: 'Tracing LEGB scope with and without the global keyword', problem: 'Predict the exact output of the following Python snippet:\n`x = 10`\n`def f1(): x = 20; print(x)`\n`def f2(): global x; x = 30; print(x)`\n`f1(); print(x); f2(); print(x)`', recognise: 'Check whether each function declares `global x` before assigning to `x`.', method: 'Track the Global namespace `x` separately from each function’s Local namespace.', steps: [
          'Initially, Global `x = 10`.',
          '`f1()` assigns `x = 20` without `global`, creating a Local `x = 20`. It prints `20`. Global `x` stays `10`.',
          'Next `print(x)` reads Global `x` → prints `10`.',
          '`f2()` declares `global x`, so `x = 30` overwrites Global `x` to `30`. It prints `30`.',
          'Final `print(x)` reads the updated Global `x` → prints `30`.'
        ], answer: 'Output lines: `20`, `10`, `30`, `30`.', verify: 'Only `f2()` modifies the module-level variable; `f1()` shadows it locally.' },
        { t: 'example', n: '1.2', level: 2, title: 'Mutable default argument across repeated calls', problem: 'What does this code print?\n`def push(val, lst=[]): lst.append(val); return lst`\n`print(push(5))`\n`print(push(9))`\n`print(push(2, []))`', recognise: 'Mutable default list `lst=[]` is created once at `def` time and shared by calls that omit `lst`.', method: 'Trace the single shared default list object vs the explicitly passed new list `[]`.', steps: [
          'Call 1 `push(5)`: uses default list `[]`, appends `5` → default list becomes `[5]`, prints `[5]`.',
          'Call 2 `push(9)`: reuses the same default list `[5]`, appends `9` → becomes `[5, 9]`, prints `[5, 9]`.',
          'Call 3 `push(2, [])`: caller supplies a brand-new list `[]`, appends `2` → prints `[2]`. The default list remains `[5, 9]`.'
        ], answer: '`[5]`, then `[5, 9]`, then `[2]`.', verify: 'Passing an explicit second argument bypasses the default object without resetting it.' },
        { t: 'hinglish', text: '**Hinglish recap:** Function mein `def` ke andar jo naam likhte hain woh **parameters** hain aur call karte waqt jo value bhejte hain woh **arguments**. Default parameter hamesha non-default ke baad aata hai. Variable dhundhne ka order **LEGB** (Local → Enclosing → Global → Built-in) hai. Global variable ko function ke andar badalne ke liye `global` keyword lagana zaroori hai, warna Python naya local variable bana deta hai!' }
      ]
    },
    {
      id: 't2',
      title: '2. Standard library modules: import styles, math, random, and statistics',
      level: 1,
      blocks: [
        { t: 'p', text: 'A **module** in Python is simply a `.py` file containing reusable functions, classes, and constants. A **package** is a directory of related modules (traditionally marked by an `__init__.py` file). Python ships with a rich **Standard Library** ("batteries included"), and NCERT Class 12 CS specifically mandates mastery of three core modules: **`math`**, **`random`**, and **`statistics`**, along with Python’s four `import` styles.' },
        { t: 'h', text: 'Four ways to import modules and namespace impact' },
        { t: 'table', title: 'Python import styles compared', head: ['Import statement', 'How to call `sqrt`', 'What enters current namespace', 'Exam / best-practice note'], rows: [
          ['`import math`', '`math.sqrt(16)`', 'Only module name `math`', 'Safest; zero name collisions; clearly shows origin.'],
          ['`import math as m`', '`m.sqrt(16)`', 'Alias `m` (not `math`)', 'Standard for long names (`import numpy as np`, `import pandas as pd`).'],
          ['`from math import sqrt, pi`', '`sqrt(16)`', 'Only `sqrt` and `pi`', 'Concise; calling `math.sqrt` raises `NameError` unless `math` was also imported.'],
          ['`from math import *`', '`sqrt(16)`', 'All public names from `math`', 'Discouraged in production; can silently overwrite local/built-in names like `pow`.']
        ] },
        { t: 'h', text: 'The `math` module: exact return types and negative-number traps' },
        { t: 'p', text: 'The `math` module provides C-backed mathematical functions for real numbers (it does not accept complex numbers; those use `cmath`). In STET and TRE exams, questions routinely test the **return type** (`int` vs `float`) and the behaviour of `ceil()` and `floor()` on **negative numbers**.' },
        { t: 'table', title: 'Essential `math` module functions and constants', head: ['Function / Constant', 'Meaning', 'Return type (Python 3)', 'Examples (watch negatives!)'], rows: [
          ['`math.ceil(x)`', 'Smallest integer `>= x` (rounds **up** toward `+∞`)', '`int`', '`ceil(4.1) -> 5`; `ceil(-4.1) -> -4`'],
          ['`math.floor(x)`', 'Largest integer `<= x` (rounds **down** toward `-∞`)', '`int`', '`floor(4.9) -> 4`; `floor(-4.1) -> -5`'],
          ['`math.sqrt(x)`', 'Non-negative square root of `x` (`x >= 0`)', '`float`', '`sqrt(16) -> 4.0`; `sqrt(-4)` → `ValueError`'],
          ['`math.pow(x, y)`', '`x` raised to power `y` (always converts to float)', '`float`', '`math.pow(2, 3) -> 8.0` (built-in `pow(2, 3) -> 8`)'],
          ['`math.fabs(x)`', 'Absolute value as a floating-point number', '`float`', '`fabs(-7) -> 7.0` (built-in `abs(-7) -> 7`)'],
          ['`math.gcd(a, b)`', 'Greatest common divisor (non-negative)', '`int`', '`gcd(24, 36) -> 12`; `gcd(-12, 18) -> 6`'],
          ['`math.factorial(n)`', '`n!` for non-negative integer `n`', '`int`', '`factorial(5) -> 120`; `factorial(-1)` → `ValueError`'],
          ['`math.pi`, `math.e`', 'Mathematical constants π and Euler’s *e*', '`float`', '`3.141592653589793`, `2.718281828459045`']
        ] },
        { t: 'callout', kind: 'trap', title: 'Negative `ceil` and `floor` on the number line', text: 'Students often assume `floor(-4.2)` is `-4`. Wrong! On the number line, `-5 < -4.2 < -4`. Because `floor` moves **left** (smaller), `math.floor(-4.2)` is **`-5`**, and because `ceil` moves **right** (larger), `math.ceil(-4.2)` is **`-4`**.' },
        { t: 'h', text: 'The `random` module: inclusive vs exclusive bounds' },
        { t: 'p', text: 'The `random` module generates pseudo-random numbers using the Mersenne Twister algorithm. Almost every NCERT Class 12 CS paper contains a classic 2-mark question asking for the **possible outputs** and **minimum/maximum values** of a code snippet using `random.randint()` or `random.randrange()`. Mastering the exact endpoint inclusivity of each function guarantees full marks.' },
        { t: 'table', title: 'Core `random` module functions', head: ['Function', 'Range / Behaviour', 'Upper bound included?', 'Typical example'], rows: [
          ['`random.random()`', 'Float in `[0.0, 1.0)`', 'No (`1.0` never returned)', '`0.0 <= x < 1.0`'],
          ['`random.randint(a, b)`', 'Random integer `N` with `a <= N <= b`', '**YES — BOTH `a` and `b` included!**', '`randint(1, 6)` → `{1, 2, 3, 4, 5, 6}`'],
          ['`random.randrange(stop)`', 'Integer from `0` to `stop - 1`', '**NO — `stop` excluded!**', '`randrange(5)` → `{0, 1, 2, 3, 4}`'],
          ['`random.randrange(start, stop[, step])`', 'Integer from `range(start, stop, step)`', '**NO — `stop` excluded!**', '`randrange(2, 10, 2)` → `{2, 4, 6, 8}`'],
          ['`random.choice(seq)`', 'One random element from non-empty sequence', 'All indices eligible', '`choice(["A", "B", "C"])`'],
          ['`random.shuffle(lst)`', 'Shuffles mutable list **in-place**', 'Returns `None`!', '`random.shuffle(cards)`']
        ] },
        { t: 'h', text: 'The `statistics` module: central tendency' },
        { t: 'p', text: 'The `statistics` module computes descriptive statistics on numeric sequences (lists, tuples, iterables). Three functions are directly in the NCERT Class 12 CS syllabus: **`mean()`** (arithmetic average), **`median()`** (middle value after sorting; for an even number of items, the average of the two middle values), and **`mode()`** (most frequently occurring value; since Python 3.8, if there is a tie, `mode()` returns the **first** tied value encountered rather than raising `StatisticsError`).' },
        { t: 'code', lang: 'python', title: 'Quick check of math, random, and statistics', code: 'import math, random, statistics\n\nprint(math.ceil(-3.7), math.floor(-3.7))    # -3 -4\nprint(math.pow(3, 2), math.fabs(-5))        # 9.0 5.0\n\n# NCERT-style random bounds\nval = random.randint(1, 3)                  # 1, 2, or 3\nidx = random.randrange(1, 3)                # 1 or 2 only!\n\ndata = [10, 20, 20, 30, 40, 50]\nprint(statistics.mean(data))                # 28.333333333333332\nprint(statistics.median(data))              # 25.0  (avg of 20 and 30)\nprint(statistics.mode(data))                # 20' },
        { t: 'example', n: '2.1', level: 2, title: 'NCERT-style random.randint() possible output prediction', problem: 'Consider the code below. Which of the following outputs are possible, and what are the minimum and maximum values of `low` and `high`?\n`import random`\n`cities = ["Patna", "Gaya", "Ara", "Buxar", "Siwan"]`\n`low = random.randint(1, 2)`\n`high = random.randint(2, 4)`\n`for i in range(low, high): print(cities[i], end="#")`', recognise: '`randint(a, b)` is inclusive on BOTH ends, while `range(low, high)` excludes `high`.', method: 'Find min/max of `low` and `high`, then enumerate all valid `(low, high)` pairs.', steps: [
          '`low` can be `1` or `2` (min = 1, max = 2).',
          '`high` can be `2`, `3`, or `4` (min = 2, max = 4).',
          'Because `range(low, high)` stops at `high - 1`, index `0` ("Patna") and index `4` ("Siwan") can **never** be printed.',
          'Possible printed sequences: empty (when `low=2, high=2`), `Gaya#` (1,2), `Gaya#Ara#` (1,3), `Gaya#Ara#Buxar#` (1,4), `Ara#` (2,3), `Ara#Buxar#` (2,4).'
        ], answer: '`low`: min 1, max 2; `high`: min 2, max 4. Only slices from `["Gaya", "Ara", "Buxar"]` (or empty) can appear; `"Patna"` and `"Siwan"` never appear.', verify: 'Smallest index printed is `min(low) = 1` ("Gaya"); largest index printed is `max(high) - 1 = 3` ("Buxar").' },
        { t: 'hinglish', text: '**Hinglish recap:** Exam ka sabse bada shortcut yaad rakho — `randint(a, b)` mein **`b` shamil hota hai** (inclusive), lekin `randrange(a, b)` aur `range(a, b)` mein **`b` shamil nahi hota** (exclusive). `math.pow` aur `math.fabs` hamesha `float` dete hain, jabki `math.ceil` aur `math.floor` `int` dete hain!' }
      ]
    },
    {
      id: 't3',
      title: '3. Exception handling: syntax vs runtime errors, built-in exceptions, try-except-else-finally, raise and assert',
      level: 2,
      blocks: [
        { t: 'p', text: 'Errors in Python programs fall into three broad categories: **syntax errors** (parsing errors), **runtime exceptions**, and **logical errors**. A **syntax error** occurs when code violates Python’s grammar rules (such as a missing colon after `if`, unmatched parentheses, or bad indentation); the parser catches it *before* the program even begins executing. A **runtime exception** occurs while a syntactically valid program is running (such as dividing by zero or opening a missing file). A **logical error** runs to completion without crashing but produces the wrong answer (for example, writing `a + b / 2` instead of `(a + b) / 2`).' },
        { t: 'p', text: 'When a runtime error happens and is not caught, Python creates an **exception object**, halts normal execution, and prints a **traceback** showing the call stack and exception type. **Exception handling** lets a program intercept that exception cleanly, recover or log a helpful message, and release resources such as open files or database connections.' },
        { t: 'h', text: 'Built-in exceptions tested in NCERT Class 12 CS' },
        { t: 'table', title: 'Most frequently tested built-in Python exceptions', head: ['Exception name', 'When Python raises it', 'Minimal triggering example'], rows: [
          ['`SyntaxError`', 'Code violates Python grammar during parsing (cannot be caught inside the same block).', '`if x == 5 print(x)`'],
          ['`ZeroDivisionError`', 'Second operand of `/`, `//`, or `%` is zero.', '`10 / 0`, `10 % 0`'],
          ['`ValueError`', 'Built-in function gets right **type** of argument but invalid **value**.', '`int("abc")`, `math.sqrt(-1)`'],
          ['`TypeError`', 'Operation or function applied to an object of incompatible **type**.', '`"5" + 3`, `len(42)`'],
          ['`IndexError`', 'Sequence (list/tuple/string) subscript is out of valid range.', '`[10, 20][5]`'],
          ['`KeyError`', 'Dictionary key lookup fails because key does not exist.', '`{"a": 1}["b"]`'],
          ['`FileNotFoundError`', 'Opening a non-existent file in read mode (`"r"` or `"rb"`).', '`open("missing.txt", "r")`'],
          ['`EOFError`', '`input()` or `pickle.load()` hits end-of-file with no data left.', 'Reading past end of a pickle file'],
          ['`NameError`', 'Identifier is not found in Local, Enclosing, Global, or Built-in scope.', '`print(undeclared_var)`'],
          ['`IOError` / `OSError`', 'Operating-system or I/O failure (disk full, permission denied).', 'Writing to a read-only file']
        ] },
        { t: 'callout', kind: 'recognise', title: 'ValueError vs TypeError — never mix them up', text: 'Ask: *is the data type itself allowed?* `int()` accepts a `str`, so `int("42")` works; passing `"hello"` is the **right type (`str`)** with a **bad value** → **`ValueError`**. In contrast, `"5" + 3` tries to add a `str` and an `int`, which is illegal for those types → **`TypeError`**.' },
        { t: 'h', text: 'The complete `try / except / else / finally` structure' },
        { t: 'p', text: 'Python’s exception-handling statement has four clauses, of which `try` and at least one `except` (or `finally`) are mandatory, while `else` and `finally` are optional:' },
        { t: 'list', items: [
          '**`try`:** Encloses the risky statements that might raise an exception.',
          '**`except [ExcType [as e]]:`** Runs **only if** an exception matching `ExcType` occurs inside `try`. Multiple `except` blocks are checked **top to bottom**; place specific exceptions before a general `except Exception:` or bare `except:`.',
          '**`else`:** Runs **only if** the `try` block finishes with **zero** exceptions. It is skipped whenever any `except` runs.',
          '**`finally`:** Runs **unconditionally every single time** — whether `try` succeeded, an `except` caught an error, an uncaught exception is propagating out, or even if `try`/`except` executes a `return` statement! Ideal for closing files and network/DB sockets.'
        ] },
        { t: 'svg', svg: tryFlowSvg, title: 'Control flow of try-except-else-finally', caption: 'Either `except` OR `else` executes (never both), and `finally` executes unconditionally at the end.' },
        { t: 'h', text: 'Raising exceptions manually: `raise` and `assert`' },
        { t: 'p', text: 'Sometimes your own business logic detects an invalid state (like a negative age or empty stack) and must signal an error explicitly. Use **`raise ExceptionType("message")`** to force an exception at any point. Inside an `except` block, a bare `raise` re-raises the currently active exception. Python also provides **`assert condition, "optional message"`**, which evaluates `condition`: if `True`, execution continues silently; if `False`, Python raises **`AssertionError`** with the optional message. Assertions are meant for internal sanity checks and debugging (they are skipped if Python runs with the `-O` optimise flag).' },
        { t: 'code', lang: 'python', title: 'Full try-except-else-finally with raise and assert', code: 'def divide_positive(a, b):\n    assert a >= 0, "Numerator must be non-negative"\n    if b < 0:\n        raise ValueError("Denominator cannot be negative")\n    try:\n        result = a / b\n    except ZeroDivisionError:\n        print("Cannot divide by zero")\n        return None\n    else:\n        print("Division succeeded:", result)\n        return result\n    finally:\n        print("Cleanup done")' },
        { t: 'example', n: '3.1', level: 2, title: 'Tracing try-except-else-finally for both normal and error inputs', problem: 'Trace the exact output of calling `calc(10, 2)` and `calc(10, 0)` on:\n`def calc(a, b):`\n`    try: r = a // b`\n`    except ZeroDivisionError: print("E")`\n`    else: print("S", r)`\n`    finally: print("F")`', recognise: 'Check whether `a // b` raises `ZeroDivisionError`; remember `except` and `else` are mutually exclusive, while `finally` always runs.', method: 'Trace each call step by step through the four clauses.', steps: [
          'Call 1 `calc(10, 2)`: `try` computes `r = 5` with no error → `except` is skipped → `else` prints `S 5` → `finally` prints `F`.',
          'Call 2 `calc(10, 0)`: `try` raises `ZeroDivisionError` → `except` catches it and prints `E` → `else` is skipped → `finally` prints `F`.'
        ], answer: '`calc(10, 2)` prints `S 5` then `F`; `calc(10, 0)` prints `E` then `F`.', verify: '`finally` runs in both calls; `E` and `S` never appear in the same call.' },
        { t: 'example', n: '3.2', level: 3, title: 'Return inside try vs finally', problem: 'What does `test()` return?\n`def test():`\n`    try: return 1`\n`    finally: return 2`', recognise: '`finally` ALWAYS executes before a function actually exits, even when `try` has a `return`.', method: 'Trace the pending return value from `try` being overridden by `finally`.', steps: [
          '`try` evaluates `return 1`, preparing to exit with `1`.',
          'Before returning to the caller, Python executes the `finally` block.',
          '`finally` executes `return 2`, which replaces the pending return value `1` with `2`.'
        ], answer: '`2`.', verify: 'A `return` inside `finally` always overrides any `return` (or even uncaught exception) from `try`/`except`.' },
        { t: 'hinglish', text: '**Hinglish recap:** `try` mein khatarnaak code rakho, error aaye toh `except` chalega, error NA aaye toh `else` chalega, aur **`finally` har haal mein chalega** (chaho error aaye ya na aaye). Khud se error fekne ke liye `raise` aur condition check karne ke liye `assert` (`AssertionError`) use hota hai.' }
      ]
    },
    {
      id: 't4',
      title: '4. Text file handling: open modes, context manager (with), read/write methods, seek() and tell()',
      level: 2,
      blocks: [
        { t: 'p', text: 'Variables stored in RAM vanish as soon as a program terminates. **File handling** provides persistent secondary storage on disk. Python treats files as two broad types: **text files** (human-readable sequences of characters encoded in UTF-8/ASCII, where lines end with a newline character `\\n`, e.g. `.txt`, `.py`, `.csv`) and **binary files** (raw byte streams with no newline translation, e.g. `.dat`, `.jpg`, `.pdf`, pickled objects). Every file operation follows a three-step lifecycle: **open → process (read/write) → close**.' },
        { t: 'h', text: 'The `open(file, mode)` function and all six text modes' },
        { t: 'p', text: 'Calling `f = open(filename, mode)` returns a **file object** (file handle) that maintains an internal **file pointer (offset)** tracking the next byte or character to read or write. If `mode` is omitted, Python defaults to **`"r"`** (read text). Knowing the exact difference between the six core text modes — especially whether a mode creates a missing file, truncates an existing file, or places the pointer at the beginning vs end — is a guaranteed exam question.' },
        { t: 'table', title: 'Python text file open modes compared', head: ['Mode', 'Operations', 'Pointer start', 'If file does NOT exist', 'If file ALREADY exists'], rows: [
          ['`"r"` (default)', 'Read only', 'Beginning (0)', 'Raises `FileNotFoundError`', 'Opens normally; content preserved'],
          ['`"w"`', 'Write only', 'Beginning (0)', 'Creates new empty file', '**Truncates (erases all existing data!)**'],
          ['`"a"`', 'Append only', 'End of file (EOF)', 'Creates new empty file', 'Preserves data; writes strictly at EOF'],
          ['`"r+"`', 'Read & Write', 'Beginning (0)', 'Raises `FileNotFoundError`', 'Preserves data; overwrites from pointer'],
          ['`"w+"`', 'Write & Read', 'Beginning (0)', 'Creates new empty file', '**Truncates (erases all existing data!)**'],
          ['`"a+"`', 'Append & Read', 'End of file (EOF)', 'Creates new empty file', 'Preserves data; writes always go to EOF']
        ] },
        { t: 'p', text: 'Always close files after use (`f.close()`) so buffered writes are flushed to disk and OS file descriptors are freed. Even better, use the **`with` context manager**: `with open("notes.txt", "r") as f:`. The `with` statement **automatically closes** the file as soon as execution leaves the indented block — even if an exception occurs inside the block — eliminating the need for an explicit `f.close()` or `try...finally` wrapper.' },
        { t: 'h', text: 'Reading methods: `read(n)` vs `readline()` vs `readlines()`' },
        { t: 'table', title: 'Text reading and writing methods', head: ['Method', 'Return type', 'Exact behaviour', 'Memory / exam note'], rows: [
          ['`f.read()`', '`str`', 'Reads the **entire remaining file** from current pointer to EOF as one string.', 'Calling `f.read()` a second time without `seek(0)` returns `""`.'],
          ['`f.read(n)`', '`str`', 'Reads at most **`n` characters** (or `n` bytes in binary mode).', 'Advances file pointer by `n`.'],
          ['`f.readline()`', '`str`', 'Reads **one line** including its trailing `\\n`; returns `""` at EOF.', '`f.readline(n)` reads at most `n` chars of that line.'],
          ['`f.readlines()`', '`list` of `str`', 'Reads all remaining lines into a **list of strings**, each keeping its `\\n`.', 'Loads whole file into RAM; for huge files, iterate `for line in f:` instead.'],
          ['`f.write(s)`', '`int`', 'Writes single string `s` and returns number of characters written.', 'Does **NOT** add `\\n` automatically!'],
          ['`f.writelines(seq)`', '`None`', 'Writes every string from an iterable (list/tuple of strings) consecutively.', 'Does **NOT** insert `\\n` between items!']
        ] },
        { t: 'callout', kind: 'mistake', title: '`write()` and `writelines()` never add newlines', text: 'Unlike `print()`, neither `f.write("Patna")` nor `f.writelines(["Patna", "Gaya"])` adds a newline. `f.writelines(["Patna", "Gaya"])` writes `"PatnaGaya"` on one line! You must explicitly include `"\\n"` in each string (`["Patna\\n", "Gaya\\n"]`).' },
        { t: 'h', text: 'Random access with `tell()` and `seek(offset, whence)`' },
        { t: 'p', text: 'By default, files are read sequentially from byte 0 to EOF. Two methods allow inspecting and repositioning the file pointer directly: **`f.tell()`** returns the current pointer position as an integer byte offset from the start of the file, and **`f.seek(offset, whence=0)`** moves the pointer by `offset` bytes relative to reference point `whence`.' },
        { t: 'list', items: [
          '**`whence = 0` (default):** Relative to the **beginning of the file (BOF)**. `offset` must be non-negative (`f.seek(0)` rewinds to start).',
          '**`whence = 1`:** Relative to the **current pointer position**. Supports positive (forward) and negative (backward) offsets.',
          '**`whence = 2`:** Relative to the **end of the file (EOF)**. Usually used with negative offsets (`f.seek(-5, 2)` moves 5 bytes before EOF).'
        ] },
        { t: 'svg', svg: filePtrSvg, title: 'File pointer offsets and seek(offset, whence)', caption: 'In Python 3 text mode, non-zero offsets are only allowed with whence=0; relative seeks (whence=1 or 2 with non-zero offset) require binary mode.' },
        { t: 'callout', kind: 'trap', title: 'Python 3 text-mode restriction on `seek()`', text: 'In Python 3, if a file is opened in **text mode** (`"r"`, `"r+"`), `f.seek(offset, 1)` and `f.seek(offset, 2)` with a non-zero `offset` raise `io.UnsupportedOperation: can\'t do nonzero cur-relative/end-relative seeks`! Only `seek(offset, 0)` and `seek(0, 2)` work in text mode; full `whence = 1` and `2` negative/positive seeking requires **binary mode** (`"rb"`, `"rb+"`).' },
        { t: 'code', lang: 'python', title: 'Text file counting, with-block, tell() and seek()', code: 'with open("poem.txt", "w") as f:\n    f.write("Hello Python\\nWelcome to Bihar\\n")\n\nwith open("poem.txt", "r") as f:\n    print(f.read(5))      # "Hello"\n    print(f.tell())       # 5\n    f.seek(6)             # Move to byte 6 ("P")\n    print(f.readline())   # "Python\\n"\n    f.seek(0)             # Rewind to beginning\n    lines = f.readlines()\n    print("Total lines:", len(lines))   # 2' },
        { t: 'example', n: '4.1', level: 2, title: 'Tracing file pointer positions with read(), tell(), and seek()', problem: 'A text file `msg.txt` contains the exact 12-character string `BIHAR_EXAM27` (no newline). Trace the output of:\n`with open("msg.txt", "r") as f:`\n`    a = f.read(5)`\n`    p1 = f.tell()`\n`    f.seek(6)`\n`    b = f.read(4)`\n`    p2 = f.tell()`\n`    print(a, p1, b, p2)`', recognise: 'Each ASCII character occupies 1 byte; `read(n)` advances the pointer by `n`, and `seek(k)` jumps directly to byte `k`.', method: 'Track the 0-indexed byte offsets of `BIHAR_EXAM27`.', steps: [
          'Indices: `0:B, 1:I, 2:H, 3:A, 4:R, 5:_, 6:E, 7:X, 8:A, 9:M, 10:2, 11:7`.',
          '`a = f.read(5)` reads indices `0..4` → `"BIHAR"`; pointer moves to `5`.',
          '`p1 = f.tell()` returns `5`.',
          '`f.seek(6)` jumps pointer to index `6` (skipping `_` at index `5`).',
          '`b = f.read(4)` reads indices `6..9` → `"EXAM"`; pointer moves to `10`.',
          '`p2 = f.tell()` returns `10`.'
        ], answer: '`BIHAR 5 EXAM 10`.', verify: 'After reading 4 bytes starting at offset 6, the pointer sits at `6 + 4 = 10`.' },
        { t: 'hinglish', text: '**Hinglish recap:** Text file ka golden chart yaad rakho: `"r"` aur `"r+"` file na hone par `FileNotFoundError` dete hain; `"w"` aur `"w+"` purana data **poora mita (truncate)** dete hain; `"a"` hamesha end mein jodta hai. `with open(...) as f:` file ko khud close kar deta hai. `tell()` current position batata hai aur `seek(offset, whence)` pointer ko hilata hai.' }
      ]
    },
    {
      id: 't5',
      title: '5. Binary files (pickle) and CSV files (csv): serialization, EOFError loop, reader and writer',
      level: 2,
      blocks: [
        { t: 'p', text: 'Plain text files store only strings, which means lists, dictionaries, tuples, and custom objects lose their structure when written as text and must be manually parsed back. Python solves structured persistence using two standard-library modules highlighted in NCERT Class 12 CS: **`pickle`** for **binary files** (preserving exact Python object types) and **`csv`** for **comma-separated tabular text files** interoperable with spreadsheets and databases.' },
        { t: 'h', text: 'Binary files and the `pickle` module' },
        { t: 'p', text: '**Pickling** (serialization) converts a Python object hierarchy (such as a `dict` or `list` of student records) into a compact byte stream and writes it to a binary file. **Unpickling** (deserialization) reads that byte stream back and reconstructs the exact original Python object with all its data types intact. Binary files MUST always be opened with a **`b`** in the mode: **`"wb"`** (write binary), **`"rb"`** (read binary), **`"ab"`** (append binary), or **`"rb+"`** (read/write binary).' },
        { t: 'table', title: 'Core `pickle` module functions', head: ['Function', 'Direction', 'Mode required', 'Key detail'], rows: [
          ['`pickle.dump(obj, file_obj)`', 'Python object → binary file (Pickling)', '`"wb"` or `"ab"`', 'Writes one pickled object to `file_obj`; note object comes **first**, file second.'],
          ['`pickle.load(file_obj)`', 'Binary file → Python object (Unpickling)', '`"rb"` or `"rb+"`', 'Reads and returns **one** pickled object; raises **`EOFError`** when no more objects exist.']
        ] },
        { t: 'p', text: 'When a binary file contains multiple records written via repeated `pickle.dump()` calls, we do not know in advance how many objects are inside. The standard NCERT pattern reads records inside a **`while True:`** loop wrapped in **`try ... except EOFError:`** so the loop terminates cleanly when the end of the file is reached.' },
        { t: 'code', lang: 'python', title: 'Writing and reading multiple records with pickle and EOFError', code: 'import pickle\n\nrecords = [\n    {"roll": 101, "name": "Ravi", "marks": 88},\n    {"roll": 102, "name": "Sita", "marks": 94}\n]\n\n# Pickling (writing binary)\nwith open("students.dat", "wb") as f:\n    for rec in records:\n        pickle.dump(rec, f)\n\n# Unpickling (reading until EOFError)\nwith open("students.dat", "rb") as f:\n    while True:\n        try:\n            rec = pickle.load(f)\n            if rec["marks"] >= 90:\n                print(rec["name"], rec["marks"])\n        except EOFError:\n            break' },
        { t: 'callout', kind: 'trap', title: 'Updating a binary record in-place (`rb+`)', text: 'To update a record in a binary file without rewriting the whole file, record `pos = f.tell()` **before** calling `pickle.load(f)`. If the loaded record matches, modify it, jump back with `f.seek(pos)`, and call `pickle.dump(rec, f)`. Note that this works safely only when the pickled size does not grow; for variable-length updates, load all records into a list, update in memory, and rewrite with `"wb"`.' },
        { t: 'h', text: 'CSV files and the `csv` module' },
        { t: 'p', text: 'A **CSV (Comma-Separated Values)** file is a plain-text tabular file where each line represents a record (row) and fields (columns) are separated by a **delimiter** (comma `,` by default, though tab `\\t`, semicolon `;`, or pipe `|` are also common). Using Python’s built-in `csv` module is far safer than manual `line.split(",")` because `csv` properly handles quoted fields containing embedded commas (such as `"Patna, Bihar"`).' },
        { t: 'table', title: 'Essential `csv` module objects and methods', head: ['API', 'Purpose', 'Important parameter / return value'], rows: [
          ['`csv.reader(f, delimiter=",")`', 'Returns an iterator yielding each row as a **`list` of strings**.', 'Even numeric cells come back as `str` (convert with `int()`/`float()`).'],
          ['`csv.writer(f, delimiter=",")`', 'Creates a writer object to write rows to `f`.', 'Open file with **`newline=""`** to prevent extra blank rows on Windows!'],
          ['`w.writerow(row_list)`', 'Writes a single row (iterable of values) to the CSV file.', 'Automatically converts numbers to strings and quotes fields if needed.'],
          ['`w.writerows(list_of_rows)`', 'Writes multiple rows (a 2D list) in one call.', 'Faster and cleaner than looping `writerow()`.'],
          ['`csv.DictReader(f)`', 'Yields each row as a **`dict`** keyed by header column names.', 'Great when columns are accessed by name (`row["Marks"]`).']
        ] },
        { t: 'code', lang: 'python', title: 'Writing and reading a CSV file with newline="" and custom delimiter', code: 'import csv\n\n# Writing CSV (always pass newline="")\nwith open("marks.csv", "w", newline="") as f:\n    w = csv.writer(f, delimiter=",")\n    w.writerow(["Roll", "Name", "Score"])\n    w.writerows([[1, "Aman", 85], [2, "Priya", 92]])\n\n# Reading CSV (every cell is a string!)\nwith open("marks.csv", "r", newline="") as f:\n    r = csv.reader(f)\n    header = next(r)            # Skip header row\n    for row in r:\n        if int(row[2]) > 90:    # Must convert str to int\n            print(row[1], row[2])' },
        { t: 'callout', kind: 'exam', title: 'Why `newline=""` is mandatory with `csv.writer`', text: 'By default, `csv.writer` ends every row with `\\r\\n`. On Windows, Python’s text mode translates every `\\n` into `\\r\\n`, turning `\\r\\n` into `\\r\\r\\n` and creating an **unwanted blank line after every row**. Passing `newline=""` to `open()` disables Python’s newline translation so the `csv` module controls line endings cleanly.' },
        { t: 'example', n: '5.1', level: 2, title: 'Counting records in a CSV file without counting the header', problem: 'A file `emp.csv` has a header row `ID,Name,Salary` followed by 4 employee rows. A student writes:\n`with open("emp.csv", "r") as f:`\n`    rows = list(csv.reader(f))`\n`    print(len(rows), type(rows[1][2]))`\nWhat is the output?', recognise: '`csv.reader` includes the header as row 0 and returns every cell as a `str`.', method: 'Count total rows (header + data) and inspect the type of cell `rows[1][2]`.', steps: [
          'Total rows in `rows` = 1 header + 4 employee rows = `5`.',
          '`rows[1]` is the first employee row, e.g. `["101", "Raj", "45000"]`.',
          '`rows[1][2]` is `"45000"`, whose type is `<class \'str\'>` (not `int`).'
        ], answer: '`5 <class \'str\'>`.', verify: 'To count only data records, call `next(r)` first or subtract 1; to compare salaries numerically, cast with `int()` or `float()`.' },
        { t: 'hinglish', text: '**Hinglish recap:** Binary file ke liye **`pickle`** module (`wb`/`rb` mode) — `pickle.dump(data, f)` likhta hai aur `pickle.load(f)` padhta hai; end par **`EOFError`** pakad kar loop todte hain. CSV file ke liye **`csv`** module — `csv.reader(f)` har row ko strings ki **list** deta hai, aur `csv.writer(f)` ke saath `open(..., newline="")` lagana kabhi mat bhoolna!' }
      ]
    },
    {
      id: 't6',
      title: '6. NumPy arrays basics: ndarray attributes, creation helpers, vectorization, broadcasting and slicing',
      level: 2,
      blocks: [
        { t: 'p', text: '**NumPy** (*Numerical Python*, imported conventionally as `import numpy as np`) is the foundational scientific computing library in Python and the engine beneath **pandas** and **matplotlib**. Its core data structure is the **`ndarray`** (*N-dimensional array*), a homogeneous, fixed-type, contiguous memory block. Unlike a Python `list` (which stores scattered pointers to heterogeneous Python objects), a NumPy array stores raw C-level values of the same data type (`int64`, `float64`, etc.), making numerical operations **10× to 100× faster** and far more memory-efficient.' },
        { t: 'h', text: 'Creating arrays and inspecting key attributes' },
        { t: 'p', text: 'Arrays can be created from existing Python lists/tuples via `np.array(...)` or directly via built-in generator functions. If you pass mixed types to `np.array([1, 2.5, 3])`, NumPy automatically **upcasts** all elements to a common type (`float64` here; if any string is present, all elements become Unicode strings `<U...`).' },
        { t: 'table', title: 'Core NumPy creation functions and ndarray attributes', head: ['Function / Attribute', 'Purpose / Return value', 'Example & Result'], rows: [
          ['`np.array(seq)`', 'Creates an `ndarray` from a list or nested list.', '`np.array([[1, 2], [3, 4]])` → 2×2 `int64` array'],
          ['`np.arange(start, stop, step)`', 'Evenly spaced values in `[start, stop)` (stop excluded, supports float step).', '`np.arange(2, 10, 2)` → `array([2, 4, 6, 8])`'],
          ['`np.zeros(shape)`', 'Array filled with `0.0` (default `dtype=float64`).', '`np.zeros((2, 3))` → 2×3 array of `0.`'],
          ['`np.ones(shape)`', 'Array filled with `1.0` (default `dtype=float64`).', '`np.ones(4, dtype=int)` → `array([1, 1, 1, 1])`'],
          ['`a.ndim`', 'Number of dimensions (axes): 1 for vector, 2 for matrix.', '`2` for a 2×3 matrix'],
          ['`a.shape`', 'Tuple giving size along each axis `(rows, cols, ...)`.', '`(2, 3)` for 2 rows, 3 columns'],
          ['`a.size`', 'Total number of elements (product of `shape`).', '`6` for a `(2, 3)` array'],
          ['`a.dtype`', 'Data type of every element in the array.', '`dtype(\'int64\')` or `dtype(\'float64\')`'],
          ['`a.itemsize`', 'Memory size in **bytes** of one element.', '`8` bytes for `int64` / `float64`']
        ] },
        { t: 'h', text: 'Vectorized arithmetic and broadcasting' },
        { t: 'p', text: 'A major difference between Python lists and NumPy arrays is **vectorized element-wise arithmetic**. On Python lists, `[1, 2] + [3, 4]` concatenates into `[1, 2, 3, 4]`, and `[1, 2] * 3` repeats into `[1, 2, 1, 2, 1, 2]`. On NumPy arrays, `a + b`, `a - b`, `a * b`, `a / b`, and `a ** 2` operate **element by element** without writing any explicit Python `for` loop.' },
        { t: 'p', text: 'When two arrays have different shapes, NumPy applies **broadcasting** — virtually stretching the smaller array along dimensions of size `1` (or missing leading dimensions) without copying data. Two dimensions are compatible when they are **equal** or **one of them is 1** (compared right-to-left). For example, adding scalar `10` (shape `()`) to a `(2, 3)` matrix adds `10` to every cell; adding a 1D row vector of shape `(3,)` to a `(2, 3)` matrix adds that row to each of the 2 rows. Incompatible shapes such as `(2, 3)` and `(2, 2)` raise `ValueError: operands could not be broadcast together`.' },
        { t: 'h', text: 'Indexing, 2D slicing, and the view-vs-copy trap' },
        { t: 'p', text: '1D NumPy arrays slice just like Python lists (`a[start:stop:step]`, stop excluded). For 2D arrays, use comma-separated row and column slices: **`arr[row_slice, col_slice]`**. NumPy also supports **boolean masking** (`arr[arr > 20]`), which returns a 1D array of elements satisfying the condition.' },
        { t: 'callout', kind: 'trap', title: 'NumPy slices are VIEWS, not copies!', text: 'In pure Python, slicing a list (`b = a[1:3]`) creates an independent **copy**. In NumPy, a basic slice (`b = arr[1:3]`) returns a **view** sharing the exact same underlying memory! Modifying `b[0] = 99` also mutates `arr[1]`. Use `b = arr[1:3].copy()` whenever you need an independent copy.' },
        { t: 'code', lang: 'python', title: 'NumPy creation, attributes, broadcasting, and 2D slicing', code: 'import numpy as np\n\na = np.array([[10, 20, 30],\n              [40, 50, 60]])\nprint(a.ndim, a.shape, a.size, a.dtype)  # 2 (2, 3) 6 int64\n\n# Broadcasting: (2, 3) + (3,) -> (2, 3)\nb = np.array([1, 2, 3])\nprint(a + b)          # [[11, 22, 33], [41, 52, 63]]\n\n# 2D Slicing: all rows, columns 1 to end\nsub = a[:, 1:]        # [[20, 30], [50, 60]]\nprint(a[a > 25])      # [30 40 50 60] (boolean masking)' },
        { t: 'example', n: '6.1', level: 2, title: 'NumPy attributes, slicing view mutation, and broadcasting', problem: 'Trace the output of:\n`import numpy as np`\n`x = np.arange(1, 7).reshape(2, 3)`\n`v = x[0, 1:]`\n`v[0] = 99`\n`print(x.shape, x[0, 1], (x * 2)[1, 2])`', recognise: '`arange(1, 7)` produces `1..6`; `reshape(2, 3)` makes 2 rows × 3 cols; basic slice `v` is a **view** of `x`.', method: 'Build matrix `x`, apply the view mutation, then evaluate the printed expressions.', steps: [
          '`np.arange(1, 7)` → `[1, 2, 3, 4, 5, 6]`. Reshaped to `(2, 3)`: row 0 is `[1, 2, 3]`, row 1 is `[4, 5, 6]`.',
          '`v = x[0, 1:]` is a view pointing to `[2, 3]` (indices `(0,1)` and `(0,2)` of `x`).',
          '`v[0] = 99` mutates `x[0, 1]` from `2` to `99`.',
          '`x.shape` is `(2, 3)`, `x[0, 1]` is `99`, and `(x * 2)[1, 2]` is `6 * 2 = 12`.'
        ], answer: '`(2, 3) 99 12`.', verify: 'Because `v` is a view, changing `v[0]` directly updates `x[0, 1]`.' },
        { t: 'hinglish', text: '**Hinglish recap:** NumPy array (`ndarray`) mein sab elements **ek hi data type** ke hote hain. 4 attributes pakke kar lo: `ndim` (dimensions), `shape` (rows, cols tuple), `size` (total elements), `dtype` (data type). `np.zeros` aur `np.ones` default mein **`float64`** banate hain, aur NumPy ka slice **view** hota hai (copy nahi)!' }
      ]
    },
    {
      id: 't7',
      title: '7. pandas Series: creation, custom index, label vs positional indexing, loc vs iloc, and NaN alignment',
      level: 2,
      blocks: [
        { t: 'p', text: '**pandas** (*Panel Data*, imported as `import pandas as pd`) is Python’s premier library for tabular data analysis and a core pillar of NCERT Class 12 Informatics Practices. It introduces two primary data structures built on top of NumPy: the 1-dimensional **`Series`** and the 2-dimensional **`DataFrame`**. A **`Series`** is a 1D labelled array capable of holding any data type (integers, floats, strings, objects). Every `Series` has two linked components: its **`values`** (the data array) and its **`index`** (the axis labels, defaulting to `0, 1, 2, ..., n - 1` if omitted).' },
        { t: 'h', text: 'Four ways to create a pandas Series' },
        { t: 'table', title: 'Creating a pandas Series from different inputs', head: ['Source', 'Syntax example', 'Resulting Index & Values', 'Special exam rule'], rows: [
          ['Python `list` / `ndarray`', '`pd.Series([10, 20, 30], index=["a", "b", "c"])`', 'Index `a, b, c`; values `10, 20, 30`', 'If `index` is given, its length MUST match data length (`ValueError` otherwise).'],
          ['Python `dict`', '`pd.Series({"Patna": 90, "Gaya": 85})`', 'Dict **keys** become the index; dict **values** become data.', 'If an extra `index=` list is passed, missing keys get **`NaN`** (and dtype becomes `float64`)!'],
          ['Scalar value', '`pd.Series(50, index=["x", "y", "z"])`', 'Scalar `50` is broadcast to every index label (`x:50, y:50, z:50`).', '`index` is required if you want more than 1 repeated element.'],
          ['Empty Series', '`pd.Series(dtype="float64")`', '0 elements, empty `RangeIndex`.', 'Explicit `dtype` avoids deprecation warnings in modern pandas.']
        ] },
        { t: 'h', text: 'Series attributes, label vs positional indexing, and the `loc` vs `iloc` slicing rule' },
        { t: 'p', text: 'Important `Series` attributes include **`s.index`** (index labels), **`s.values`** (underlying NumPy array), **`s.dtype`**, **`s.shape`**, **`s.size`** (total elements including `NaN`), **`s.nbytes`**, **`s.empty`** (`True` if 0 elements), and **`s.hasnans`** (`True` if any `NaN` exists). Note that `s.count()` returns the count of **non-NaN** elements, whereas `s.size` and `len(s)` count **all** elements including `NaN`.' },
        { t: 'p', text: 'Accessing elements in a `Series` uses either **label-based indexing (`loc`)** or **integer position-based indexing (`iloc`)**. This creates the single most famous slicing rule in NCERT Class 12 IP:' },
        { t: 'list', items: [
          '**`s.loc[start_label : stop_label]` (Label-based):** **INCLUSIVE of BOTH endpoints!** `s.loc["b":"d"]` includes `"b"`, `"c"`, AND `"d"`.',
          '**`s.iloc[start_pos : stop_pos]` (Position-based):** **EXCLUSIVE of stop endpoint** (just like Python lists)! `s.iloc[1:3]` returns positions `1` and `2` only (excludes `3`).',
          '**Direct `s[a:b]`:** If `a` and `b` are custom string labels (`s["b":"d"]`), pandas slices **inclusively** (label mode); if `a` and `b` are integers (`s[1:3]`), pandas slices **exclusively** (position mode). Always prefer explicit `.loc` or `.iloc` to avoid ambiguity when an index itself contains integers!'
        ] },
        { t: 'h', text: 'Vectorized operations and automatic index alignment (`NaN`)' },
        { t: 'p', text: 'Arithmetic between two `Series` objects (`s1 + s2`, `s1 * s2`) does **not** add blindly by position — it **aligns by index label**! Whenever a label exists in one `Series` but not the other, pandas inserts **`NaN`** (*Not a Number*, a floating-point missing marker) for that label in the result. If you want to substitute `0` for missing labels instead of getting `NaN`, use the explicit method **`s1.add(s2, fill_value=0)`**.' },
        { t: 'code', lang: 'python', title: 'Series creation, loc vs iloc slicing, and index alignment', code: 'import pandas as pd\n\ns = pd.Series([10, 20, 30, 40], index=["a", "b", "c", "d"])\nprint(s.loc["b":"d"].tolist())     # [20, 30, 40] -> INCLUSIVE\nprint(s.iloc[1:3].tolist())        # [20, 30]     -> EXCLUSIVE\n\ns1 = pd.Series([10, 20, 30], index=["a", "b", "c"])\ns2 = pd.Series([1, 2, 3],    index=["b", "c", "d"])\nprint(s1 + s2)\n# a     NaN\n# b    21.0\n# c    32.0\n# d     NaN\nprint(s1.add(s2, fill_value=0).to_dict())  # {\'a\': 10.0, \'b\': 21.0, \'c\': 32.0, \'d\': 3.0}' },
        { t: 'example', n: '7.1', level: 2, title: 'Series arithmetic with mismatched indices and size vs count', problem: 'Given `s1 = pd.Series({"p": 5, "q": 10})` and `s2 = pd.Series({"q": 2, "r": 8})`, let `s3 = s1 + s2`. What are the values of `s3["p"]`, `s3["q"]`, `s3.size`, and `s3.count()`?', recognise: 'Series addition aligns on union of index labels; unmatched labels produce `NaN`. `size` counts all entries, while `count()` ignores `NaN`.', method: 'Compute union of keys `{"p", "q", "r"}` and add matching values.', steps: [
          'Key `"p"`: in `s1` (5) only → `5 + missing = NaN`.',
          'Key `"q"`: in both `s1` (10) and `s2` (2) → `10 + 2 = 12.0`.',
          'Key `"r"`: in `s2` (8) only → `missing + 8 = NaN`.',
          '`s3.size` = total elements = `3`; `s3.count()` = non-NaN elements = `1`.'
        ], answer: '`s3["p"]` is `NaN`, `s3["q"]` is `12.0`, `s3.size` is `3`, and `s3.count()` is `1`.', verify: 'Notice dtype promoted from `int64` to `float64` because `NaN` is a float.' },
        { t: 'hinglish', text: '**Hinglish recap:** pandas `Series` ek 1D labelled array hai. Sabse bada exam rule: **`loc` label-based hai aur end-label ko INCLUDE karta hai**, jabki **`iloc` position-based hai aur end-position ko EXCLUDE karta hai**. Do Series ko jodne par (`s1 + s2`) matching index judte hain aur non-matching index par **`NaN`** aa jaata hai!' }
      ]
    },
    {
      id: 't8',
      title: '8. pandas DataFrame: creation, loc vs iloc, adding/dropping rows & columns, boolean filtering, head/tail/info/describe',
      level: 3,
      blocks: [
        { t: 'p', text: 'A **pandas `DataFrame`** is a 2-dimensional, size-mutable, potentially heterogeneous tabular data structure with labelled axes — **rows (`index`, `axis=0`)** and **columns (`columns`, `axis=1`)**. Conceptually, a `DataFrame` is like an Excel worksheet or an SQL table, or a dictionary of `Series` objects sharing a common row index. Each column in a `DataFrame` can have its own data type (e.g., `int64` for Roll, `object`/`str` for Name, `float64` for Percentage).' },
        { t: 'h', text: 'Creating a DataFrame: dict of lists vs list of dicts' },
        { t: 'p', text: 'Two creation patterns dominate NCERT Class 12 IP questions:' },
        { t: 'list', items: [
          '**Dictionary of lists (column-oriented):** `pd.DataFrame({"Name": ["Aman", "Riya"], "Marks": [85, 92]})`. Dictionary **keys become column names**, and each list supplies the column values. All lists must have equal length (otherwise `ValueError`).',
          '**List of dictionaries (row-oriented):** `pd.DataFrame([{"Name": "Aman", "Marks": 85}, {"Name": "Riya", "City": "Patna"}])`. Each dictionary represents **one row**; the union of all keys becomes the columns, and any missing key in a row is automatically filled with **`NaN`**.',
          '**Dictionary of `Series` / 2D NumPy array:** Passing a dict of `Series` aligns rows by index labels (inserting `NaN` where needed); passing a 2D `ndarray` accepts optional `index=` and `columns=` lists.'
        ] },
        { t: 'h', text: 'Selecting data: column access, `loc` vs `iloc`, and boolean filtering' },
        { t: 'p', text: 'Selecting a single column `df["Marks"]` returns a 1D **`Series`**, whereas passing a list of column names `df[["Name", "Marks"]]` returns a 2D **`DataFrame`**. For row-and-column slicing, **`df.loc[row_labels, col_labels]`** uses **labels** and is **inclusive on BOTH ends**, while **`df.iloc[row_pos, col_pos]`** uses **0-based integer positions** and is **exclusive of the stop position**.' },
        { t: 'svg', svg: locIlocSvg, title: 'DataFrame loc (inclusive labels) vs iloc (exclusive positions)', caption: 'Notice how df.loc["b":"d"] selects 3 rows (b, c, d), whereas df.iloc[1:3] selects only 2 rows (positions 1 and 2).' },
        { t: 'p', text: '**Boolean filtering** (conditional selection) passes a boolean `Series` mask inside `df[...]`: for example, `df[df["Marks"] >= 85]`. When combining multiple conditions in pandas, you MUST use bitwise operators **`&` (AND)**, **`|` (OR)**, and **`~` (NOT)** — **never** Python’s `and`/`or`/`not` — and wrap **each** condition in parentheses: `df[(df["Marks"] >= 80) & (df["City"] == "Patna")]`. Omitting parentheses raises `TypeError` because `&` has higher precedence than `>=` and `==`!' },
        { t: 'h', text: 'Adding, modifying, and dropping rows & columns (`axis=0` vs `axis=1`)' },
        { t: 'table', title: 'Essential DataFrame modification and inspection operations', head: ['Operation', 'Syntax', 'Key rule / Exam trap'], rows: [
          ['Add / update column', '`df["Grade"] = ["A", "A+"]` or `df["Bonus"] = df["Marks"] + 5`', 'Overwrites column if it exists; appends new column on the right otherwise.'],
          ['Add / update row', '`df.loc["e"] = [50, "Darbhanga"]`', 'Adds new row label `"e"` (or updates existing row `"e"`).'],
          ['Drop row(s)', '`df.drop("b", axis=0)` (or `df.drop(index="b")`)', '`axis=0` is the **default**. Returns a **new** DataFrame unless `inplace=True`!'],
          ['Drop column(s)', '`df.drop("City", axis=1)` (or `del df["City"]`)', '`axis=1` targets columns; `del df["City"]` modifies in-place directly.'],
          ['Rename columns/index', '`df.rename(columns={"Marks": "Score"}, inplace=True)`', 'Takes a `{old: new}` mapping dict.'],
          ['`df.head(n)` / `df.tail(n)`', 'First `n` / last `n` rows', 'Default `n = 5` if omitted!'],
          ['`df.info()`', 'Concise structural summary', 'Shows index range, column names, non-null counts, dtypes, and RAM usage.'],
          ['`df.describe()`', 'Summary statistics of **numeric** columns', 'Returns `count`, `mean`, `std`, `min`, `25%`, `50%`, `75%`, `max`.']
        ] },
        { t: 'callout', kind: 'trap', title: '`df.drop()` does NOT modify `df` by default!', text: 'If an exam question runs `df.drop("Age", axis=1)` and then prints `df.columns`, `"Age"` is **STILL THERE**! By default `inplace=False`, so `drop()` returns a modified copy and leaves `df` untouched. You must either write `df = df.drop("Age", axis=1)` or pass `inplace=True`.' },
        { t: 'code', lang: 'python', title: 'DataFrame creation, loc/iloc, boolean filtering, and drop', code: 'import pandas as pd\n\ndf = pd.DataFrame(\n    {"Marks": [72, 88, 95, 64], "City": ["Patna", "Gaya", "Patna", "Ara"]},\n    index=["a", "b", "c", "d"]\n)\nprint(df.loc["b":"c", "Marks"])              # b:88, c:95 (inclusive)\nprint(df.iloc[1:3, 0])                       # b:88, c:95 (exclusive stop 3)\nprint(df[(df["Marks"] > 75) & (df["City"] == "Patna")])  # Only row c\ndf["Passed"] = df["Marks"] >= 70             # Add boolean column\ndf2 = df.drop("d", axis=0)                   # Original df still has 4 rows' },
        { t: 'example', n: '8.1', level: 2, title: 'Predicting exact shape after loc vs iloc and drop', problem: 'A DataFrame `df` has 4 rows with index `["r1", "r2", "r3", "r4"]` and 3 columns `["A", "B", "C"]`. What are the shapes of:\n(i) `df.loc["r1":"r3", "A":"B"]`\n(ii) `df.iloc[0:3, 0:2]`\n(iii) `df` right after running `df.drop("C", axis=1)` (without reassignment)?', recognise: '`loc` includes both endpoints; `iloc` excludes the stop index; `drop()` without `inplace=True` does not mutate `df`.', method: 'Count selected rows and columns for each expression.', steps: [
          '(i) `loc["r1":"r3", "A":"B"]`: rows `r1, r2, r3` (3 rows) × cols `A, B` (2 cols) → shape `(3, 2)`.',
          '(ii) `iloc[0:3, 0:2]`: row positions `0, 1, 2` (3 rows) × col positions `0, 1` (2 cols) → shape `(3, 2)`.',
          '(iii) `df.drop("C", axis=1)` returns a `(4, 2)` copy that is discarded; `df` itself still has shape `(4, 3)`.'
        ], answer: '(i) `(3, 2)`, (ii) `(3, 2)`, (iii) `(4, 3)`.', verify: 'For 0-based labels `"r1".."r3"` and positions `0..2`, `loc["r1":"r3"]` and `iloc[0:3]` match the exact same 3 rows.' },
        { t: 'example', n: '8.2', level: 3, title: 'DataFrame from list of dicts with missing keys', problem: 'What is the output of `df.shape` and `df.isna().sum().sum()` for:\n`df = pd.DataFrame([{"X": 1, "Y": 2}, {"Y": 3, "Z": 4}])`', recognise: 'Each dict is one row; columns are the union of all keys `["X", "Y", "Z"]`, and absent keys become `NaN`.', method: 'Construct the 2×3 table and count `NaN` cells.', steps: [
          'Row 0 has `X=1, Y=2, Z=NaN`.',
          'Row 1 has `X=NaN, Y=3, Z=4`.',
          'Dimensions: 2 rows × 3 columns → `df.shape` is `(2, 3)`.',
          'Total `NaN` entries across the DataFrame = `2` (one in `Z` of row 0, one in `X` of row 1).'
        ], answer: '`df.shape` is `(2, 3)` and total missing values = `2`.', verify: 'Notice `X` and `Z` are promoted to `float64` because of `NaN`, while `Y` stays `int64`.' },
        { t: 'hinglish', text: '**Hinglish recap:** `DataFrame` 2D table hai jisme **`axis=0` rows** aur **`axis=1` columns** hota hai. `df.head()` aur `df.tail()` default mein **5 rows** dikhate hain. Multiple conditions ke liye `and`/`or` nahi balki **`&` / `|`** aur brackets lagao. Aur yaad rakho — `df.drop()` tab tak original DataFrame nahi badalta jab tak `inplace=True` na do!' }
      ]
    },
    {
      id: 't9',
      title: '9. pandas CSV I/O, descriptive statistics, groupby, missing values & matplotlib plotting',
      level: 3,
      blocks: [
        { t: 'p', text: 'Real-world data rarely begins as hand-typed Python lists; it lives in CSV files with missing entries that must be loaded, cleaned, aggregated, and visualised. NCERT Class 12 Informatics Practices combines two workflows here: **pandas CSV I/O, aggregation & missing-data handling** and **2D plotting with `matplotlib.pyplot`**.' },
        { t: 'h', text: 'Reading and writing CSV files in pandas' },
        { t: 'p', text: '**`pd.read_csv(filepath)`** loads a CSV file directly into a `DataFrame` in a single line. Key exam parameters include **`sep`** (custom delimiter, default `","`), **`header`** (row number to use as column names; `header=None` when the file has no header), **`names`** (list of custom column names), **`index_col`** (column to use as row index), **`nrows`** (read only first `n` rows), and **`skiprows`** (skip top rows). To export back to disk, call **`df.to_csv("out.csv", index=False)`** — passing `index=False` avoids writing an unwanted unnamed `0, 1, 2...` index column into the CSV.' },
        { t: 'h', text: 'Descriptive statistics, `groupby()`, and missing-value handling' },
        { t: 'p', text: 'Every pandas statistical method — **`sum()`**, **`mean()`**, **`median()`**, **`max()`**, **`min()`**, **`count()`**, **`std()`** — skips `NaN` values automatically (`skipna=True` by default) and operates **column-wise (`axis=0`)** by default (returning one value per column). Passing `axis=1` computes the statistic **row-wise**. To compute per-category aggregates (mirroring SQL `GROUP BY`), use **`df.groupby("Dept")["Salary"].mean()`** — following the **Split → Apply → Combine** model.' },
        { t: 'table', title: 'Handling missing data (`NaN` / `None`) in pandas', head: ['Method', 'What it does', 'Important options & exam notes'], rows: [
          ['`df.isna()` / `df.isnull()`', 'Returns a boolean `DataFrame` (`True` wherever a cell is `NaN`).', '`df.isna().sum()` gives count of missing values per column.'],
          ['`df.notna()` / `df.notnull()`', 'Exact opposite of `isna()` (`True` for valid values).', 'Useful for filtering valid rows: `df[df["Marks"].notna()]`.'],
          ['`df.dropna()`', 'Removes rows (default `axis=0`) containing **any** `NaN` (`how="any"`).', '`how="all"` drops only if entire row is `NaN`; `axis=1` drops columns with `NaN`.'],
          ['`df.fillna(val)`', 'Replaces every `NaN` with `val` (e.g. `0` or column mean).', '`df.fillna(df.mean(numeric_only=True))` or `df.ffill()` (forward fill).']
        ] },
        { t: 'h', text: 'Data visualization with `matplotlib.pyplot`' },
        { t: 'p', text: '**Matplotlib** (imported conventionally as **`import matplotlib.pyplot as plt`**) is Python’s standard 2D plotting library. Three chart types are directly tested in NCERT Class 12 IP:' },
        { t: 'table', title: 'Core matplotlib.pyplot charts and customisation functions', head: ['Function', 'Chart / Purpose', 'Key arguments & exam facts'], rows: [
          ['`plt.plot(x, y, ...)`', '**Line chart** (trends over continuous time/order).', '`color="r"`, `marker="o"`, `linestyle="--"`, `linewidth=2`, `label="Sales"`'],
          ['`plt.bar(x, height, ...)`', '**Vertical bar chart** (comparing discrete categories).', '`width=0.5`, `color="teal"`; horizontal bars use `plt.barh()`.'],
          ['`plt.hist(data, bins=...)`', '**Histogram** (frequency distribution of continuous data).', 'Bars touch each other (unlike bar chart); `bins` sets number of intervals (default `10`).'],
          ['`plt.xlabel(s)` / `plt.ylabel(s)`', 'Sets X-axis and Y-axis text labels.', 'Always call BEFORE `plt.show()`.'],
          ['`plt.title(s)`', 'Sets the main heading at the top of the plot.', 'Required for well-documented charts.'],
          ['`plt.legend(loc=...)`', 'Displays legend box identifying plotted series.', 'Requires `label="..."` inside `plot()`/`bar()` first!'],
          ['`plt.savefig("chart.png")`', 'Saves the current figure to disk (PNG, PDF, SVG, JPG).', '**CRITICAL:** Call `savefig()` **BEFORE** `plt.show()` (calling `show()` clears the figure)!'],
          ['`plt.show()`', 'Renders and opens the plot window on screen.', 'Always the final statement in a plotting script.']
        ] },
        { t: 'code', lang: 'python', title: 'pandas groupby + fillna + matplotlib multi-line plot', code: 'import pandas as pd\nimport matplotlib.pyplot as plt\n\ndf = pd.read_csv("scores.csv")\ndf["Marks"] = df["Marks"].fillna(df["Marks"].mean())\navg_by_city = df.groupby("City")["Marks"].mean()\n\nplt.bar(avg_by_city.index, avg_by_city.values, label="Avg Marks")\nplt.xlabel("City")\nplt.ylabel("Average Marks")\nplt.title("City-wise Performance")\nplt.legend()\nplt.savefig("city_avg.png")   # Save BEFORE show()!\nplt.show()' },
        { t: 'example', n: '9.1', level: 2, title: 'Tracing dropna(), fillna(), and column-wise mean()', problem: 'Given `df = pd.DataFrame({"A": [10, None, 30], "B": [5, 15, 25]})`, find:\n(i) `df["A"].mean()`\n(ii) `len(df.dropna())`\n(iii) `df["A"].fillna(0).mean()`', recognise: '`mean()` skips `NaN` by default (dividing by 2, not 3), whereas `fillna(0)` turns `NaN` into `0` (dividing by 3).', method: 'Evaluate each expression carefully.', steps: [
          '(i) Valid values in `"A"` are `10` and `30` (count = 2) → `(10 + 30) / 2 = 20.0`.',
          '(ii) `df.dropna()` drops row 1 (which has `NaN` in `"A"`), leaving rows 0 and 2 → `len = 2`.',
          '(iii) `fillna(0)` turns `"A"` into `[10.0, 0.0, 30.0]` (count = 3) → `(10 + 0 + 30) / 3 = 13.333...`.'
        ], answer: '(i) `20.0`, (ii) `2`, (iii) `13.33` (approx).', verify: 'Filling `NaN` with `0` changes the denominator from 2 to 3 and lowers the mean!' },
        { t: 'example', n: '9.2', level: 2, title: 'Bar chart vs Histogram selection in exam scenarios', problem: 'A teacher wants to plot: (a) the number of students in each of 5 school houses, and (b) the distribution of marks (0–100) of 200 students grouped into 10-mark intervals. Which `matplotlib.pyplot` function fits each, and why does `plt.savefig()` before `plt.show()` matter?', recognise: 'Categorical counts → bar chart (`plt.bar`); continuous binned frequency → histogram (`plt.hist`).', method: 'Match data type to chart type and recall figure-lifecycle rule.', steps: [
          '(a) School houses are discrete categories → use `plt.bar(houses, counts)`.',
          '(b) Marks 0–100 grouped into continuous intervals (bins) → use `plt.hist(marks, bins=10)`.',
          'Because `plt.show()` resets/clears the active figure after the window closes, calling `plt.savefig()` *after* `plt.show()` saves a blank white image; always call `savefig()` first.'
        ], answer: '(a) `plt.bar()`, (b) `plt.hist()`; call `plt.savefig()` strictly before `plt.show()`.', verify: 'In a histogram, adjacent bars touch to indicate continuous intervals; in a bar chart, gaps separate discrete categories.' },
        { t: 'hinglish', text: '**Hinglish recap:** `pd.read_csv()` CSV padhta hai aur `df.to_csv(..., index=False)` bina extra index ke save karta hai. `isna()`, `dropna()`, `fillna()` missing values handle karte hain. Matplotlib mein **line = `plot()`**, **bar = `bar()`**, **histogram = `hist()`**, aur **`plt.savefig()` hamesha `plt.show()` se PEHLE** likhna, warna blank image save hogi!' }
      ]
    },
    {
      id: 't10',
      title: '10. Python data structures (Stack & Queue with lists) and Python–MySQL connectivity (mysql.connector)',
      level: 3,
      blocks: [
        { t: 'p', text: 'Unit PY.5 bridges classic computer science data structures with real-world database persistence in Python. Both topics are high-probability scoring zones in NCERT Class 12 CS and BPSC TRE / STET exams.' },
        { t: 'h', text: 'Implementing Stack (LIFO) and Queue (FIFO) using Python lists' },
        { t: 'p', text: 'A **Stack** is a linear **LIFO (Last-In, First-Out)** structure where both insertion (**Push**) and deletion (**Pop**) occur at one end called the **Top**. A Python `list` implements a stack directly with **`O(1)`** amortised time at the right end of the list:' },
        { t: 'list', items: [
          '**Push:** `stack.append(item)` — adds `item` to the top (end of list) in `O(1)` time.',
          '**Pop:** `stack.pop()` — removes and returns the top (last) element in `O(1)` time. Always check `if not stack:` (or `len(stack) == 0`) first to prevent **Underflow (`IndexError`)**.',
          '**Peek / Top:** `stack[-1]` — inspects the top element without removing it.',
          '**Applications:** Function call stack, undo/redo in editors, balanced parenthesis checking, infix-to-postfix conversion, and postfix expression evaluation.'
        ] },
        { t: 'p', text: 'A **Queue** is a linear **FIFO (First-In, First-Out)** structure where insertion (**Enqueue**) happens at the **Rear** and deletion (**Dequeue**) happens at the **Front**. Using a plain Python `list`, enqueue is `queue.append(item)` (`O(1)`) and dequeue is **`queue.pop(0)`** (`O(n)` because all remaining elements shift left by one slot). For production `O(1)` queues, Python provides `collections.deque` with `append()` and `popleft()`, though NCERT Class 12 CS tests the list implementation (`append` + `pop(0)`).' },
        { t: 'code', lang: 'python', title: 'NCERT-style Stack implementation using a Python list', code: 'stack = []\n\ndef push(st, item):\n    st.append(item)\n\ndef pop_item(st):\n    if len(st) == 0:\n        print("Underflow: Stack is empty")\n        return None\n    return st.pop()\n\ndef peek(st):\n    return None if not st else st[-1]\n\npush(stack, 10); push(stack, 20); push(stack, 30)\nprint(pop_item(stack))   # 30 (LIFO)\nprint(peek(stack))       # 20' },
        { t: 'h', text: 'Python–MySQL database connectivity (`mysql.connector`)' },
        { t: 'p', text: 'To run SQL queries directly from Python against a MySQL database, NCERT Class 12 CS uses the official **`mysql.connector`** driver (installed via `pip install mysql-connector-python`). Every database program follows a strict **5-step pipeline**: **Connect → Create Cursor → Execute SQL → Fetch (for SELECT) or Commit (for DML) → Close**.' },
        { t: 'svg', svg: mysqlPipeSvg, title: 'Five-step Python–MySQL connectivity pipeline', caption: 'Always parameterize user inputs with %s placeholders to prevent SQL injection, and always call conn.commit() after INSERT, UPDATE, or DELETE.' },
        { t: 'table', title: 'Key `mysql.connector` objects, methods, and attributes', head: ['Method / Attribute', 'Called on', 'Exact purpose & return value'], rows: [
          ['`mysql.connector.connect(host, user, password, database)`', 'Module', 'Opens DB session; returns a **Connection** object (`conn.is_connected()` checks status).'],
          ['`conn.cursor()`', 'Connection', 'Creates a **Cursor** object (the work area that executes SQL and holds result rows).'],
          ['`cur.execute(query, params)`', 'Cursor', 'Runs SQL statement; binds tuple `params` safely into **`%s`** placeholders (prevents SQL injection).'],
          ['`cur.fetchone()`', 'Cursor', 'Returns the **next single row** as a **tuple**, or **`None`** when no rows remain.'],
          ['`cur.fetchmany(n)`', 'Cursor', 'Returns up to **`n` next rows** as a **list of tuples** (empty list `[]` if none left).'],
          ['`cur.fetchall()`', 'Cursor', 'Returns **all remaining rows** as a **list of tuples** (`[]` if none left).'],
          ['`cur.rowcount`', 'Cursor', 'Integer count of rows **fetched so far** (for SELECT) or **affected** (for INSERT/UPDATE/DELETE).'],
          ['`conn.commit()`', 'Connection', '**Permanently saves** DML changes (`INSERT`, `UPDATE`, `DELETE`) to the database!'],
          ['`conn.rollback()`', 'Connection', 'Undoes uncommitted changes in the current transaction (useful inside `except`).'],
          ['`cur.close()` / `conn.close()`', 'Cursor / Conn', 'Releases database resources cleanly when finished.']
        ] },
        { t: 'callout', kind: 'trap', title: 'Three classic Python–MySQL exam traps', text: '(1) **`conn.commit()` is called on the CONNECTION, not the cursor!** Writing `cur.commit()` raises `AttributeError`. (2) Without `conn.commit()`, `INSERT`/`UPDATE`/`DELETE` changes are silently rolled back when the connection closes (unless `autocommit=True`). (3) In parameterized queries, even for integer columns, `mysql.connector` uses **`%s`** as the placeholder (not `%d`!), and single-value parameter tuples MUST have a trailing comma: `(101,)`, not `(101)`!' },
        { t: 'code', lang: 'python', title: 'Complete parameterized INSERT and SELECT with mysql.connector', code: 'import mysql.connector as mc\n\nconn = mc.connect(host="localhost", user="root", password="pwd", database="school")\ncur = conn.cursor()\n\n# Parameterized INSERT (prevents SQL injection; notice %s even for int!)\nsql_ins = "INSERT INTO student (roll, name, marks) VALUES (%s, %s, %s)"\ncur.execute(sql_ins, (105, "Kiran", 91))\nconn.commit()                      # Mandatory for DML!\nprint("Inserted rows:", cur.rowcount)\n\n# Parameterized SELECT (trailing comma in 1-tuple!)\ncur.execute("SELECT roll, name, marks FROM student WHERE marks >= %s", (85,))\nfirst_row = cur.fetchone()         # Tuple: (101, \'Ravi\', 88)\nrest_rows = cur.fetchall()         # List of remaining tuples\n\ncur.close()\nconn.close()' },
        { t: 'example', n: '10.1', level: 2, title: 'Tracing Stack vs Queue operations on the same input sequence', problem: 'Perform `push/enqueue` of `10, 20, 30`, then two `pop/dequeue` operations, then `push/enqueue` of `40` on (a) a Stack and (b) a Queue. What are the final contents (bottom/front to top/rear)?', recognise: 'Stack removes from the **end** (`pop()`), whereas Queue removes from the **front** (`pop(0)`).', method: 'Trace each list state step by step.', steps: [
          '(a) Stack: start `[]` → push 10, 20, 30 → `[10, 20, 30]` → pop (`30`) → `[10, 20]` → pop (`20`) → `[10]` → push 40 → **`[10, 40]`**.',
          '(b) Queue: start `[]` → enqueue 10, 20, 30 → `[10, 20, 30]` → dequeue (`10`) → `[20, 30]` → dequeue (`20`) → `[30]` → enqueue 40 → **`[30, 40]`**.'
        ], answer: 'Stack: `[10, 40]`; Queue: `[30, 40]`.', verify: 'Stack kept the oldest item (`10`); Queue kept the newest pre-pop item (`30`).' },
        { t: 'example', n: '10.2', level: 2, title: 'Tracing fetchone(), fetchmany(2), and fetchall() on a 5-row result set', problem: 'A `SELECT` query matches 5 rows (`R1, R2, R3, R4, R5`). A script calls:\n`a = cur.fetchone()`\n`b = cur.fetchmany(2)`\n`c = cur.fetchall()`\nWhat are the types and contents of `a`, `b`, and `c`?', recognise: 'The cursor maintains an internal pointer; once a row is fetched, it is NOT returned again by subsequent fetch calls.', method: 'Advance the cursor pointer across the 5 rows.', steps: [
          '`a = cur.fetchone()` reads row 1 → `a` is a **tuple** `R1` (cursor now before `R2`).',
          '`b = cur.fetchmany(2)` reads rows 2 and 3 → `b` is a **list of 2 tuples** `[R2, R3]` (cursor now before `R4`).',
          '`c = cur.fetchall()` reads all remaining rows → `c` is a **list of 2 tuples** `[R4, R5]` (cursor now at end).'
        ], answer: '`a` = tuple `R1`; `b` = list `[R2, R3]`; `c` = list `[R4, R5]`.', verify: 'Total rows fetched = `1 + 2 + 2 = 5`, and `cur.rowcount` is `5`.' },
        { t: 'example', n: '10.3', level: 3, title: 'Spotting two bugs in a Python–MySQL UPDATE snippet', problem: 'Identify the two bugs in this code meant to update student roll 102:\n`cur.execute("UPDATE student SET marks = 95 WHERE roll = %s", (102))`\n`cur.commit()`', recognise: 'Check single-element tuple syntax and which object owns `commit()`.', method: 'Inspect both lines against `mysql.connector` rules.', steps: [
          'Bug 1: `(102)` without a trailing comma is just the integer `102`, NOT a tuple! `execute()` requires a sequence/tuple, so it raises `ProgrammingError`/`TypeError`. Fix: `(102,)`.',
          'Bug 2: `commit()` is a method of the **Connection** object (`conn.commit()`), NOT the cursor (`cur.commit()` raises `AttributeError`).'
        ], answer: 'Replace `(102)` with `(102,)` and `cur.commit()` with `conn.commit()`.', verify: 'In Python, `type((102))` is `int`, while `type((102,))` is `tuple`.' },
        { t: 'hinglish', text: '**Hinglish recap:** Stack (**LIFO**) mein `append()` aur `pop()`, Queue (**FIFO**) mein `append()` aur `pop(0)`. MySQL connectivity ke 5 kadam: `connect()` → `cursor()` → `execute()` → `fetch*()` / `conn.commit()` → `close()`. Yaad rakho: **`commit()` hamesha `conn` par** lagta hai, **`%s`** har type ke liye placeholder hai, aur 1-element tuple mein comma `(102,)` zaroori hai!' }
      ]
    },
    {
      id: 't11',
      title: '11. Exam facts, NCERT output-prediction traps and revision strategy',
      level: 3,
      blocks: [
        { t: 'p', text: 'In Bihar STET Paper II and BPSC TRE Higher Secondary Computer Science, PY.3, PY.4, and PY.5 rarely test obscure corner cases — instead, they test a **repeatable set of high-yield NCERT output-prediction traps**. If you train your eye to spot these 10 traps immediately, you can solve Python MCQs in under 30 seconds each with near-100% accuracy.' },
        { t: 'h', text: 'The 10 highest-frequency NCERT output-prediction traps' },
        { t: 'table', title: 'Master trap-buster table for PY.3, PY.4 and PY.5', head: ['Trap topic', 'What looks right (WRONG)', 'What Python actually does (RIGHT)'], rows: [
          ['`randint(a, b)` vs `randrange(a, b)`', 'Thinking both exclude `b`.', '`randint(a, b)` **INCLUDES `b`**; `randrange(a, b)` **EXCLUDES `b`**.'],
          ['`math.floor(-4.2)`', 'Assuming `-4`.', 'Returns **`-5`** (always rounds toward `-∞`). `math.ceil(-4.2)` is **`-4`**.'],
          ['Default parameter order', '`def f(a=1, b):`', '`SyntaxError`! Non-default parameters must precede default parameters.'],
          ['Mutable default arg', '`def f(x, lst=[]):` creates fresh list each call.', 'Same list object is reused across calls!'],
          ['Global assignment without `global`', 'Modifying `x` inside `def` updates global `x`.', 'Creates a **new local `x`** (or raises `UnboundLocalError` if read before assign).'],
          ['`with open(...) as f:`', 'Still need `f.close()` after the block.', 'Automatically closes `f` when exiting the block, even on exception!'],
          ['`df.loc[a:b]` vs `df.iloc[i:j]`', 'Thinking both exclude the stop bound.', '`loc` **INCLUDES `b`**; `iloc` **EXCLUDES `j`**.'],
          ['`df.drop("col", axis=1)`', 'Assumes `df` is modified immediately.', 'Leaves `df` unchanged unless `inplace=True` or reassigned (`df = ...`).'],
          ['`plt.savefig()` after `plt.show()`', 'Saves the displayed chart.', 'Saves a **blank white image**! Always call `savefig()` BEFORE `show()`.'],
          ['MySQL `INSERT`/`UPDATE`/`DELETE`', 'Data is saved as soon as `cur.execute()` finishes.', 'Changes vanish on close unless **`conn.commit()`** is called!']
        ] },
        { t: 'callout', kind: 'shortcut', title: '4-step exam-hall trace method for Python code MCQs', text: '1. **Check syntax first** (default-arg order, missing colon, `and` instead of `&` in pandas). 2. **Track scopes separately** (write `G:` and `L:` boxes on rough paper for LEGB). 3. **Underline bounds** (`randint`/`loc` = closed `[a, b]`; `randrange`/`range`/`iloc`/`arange` = half-open `[a, b)`). 4. **Verify side effects** (`inplace=False`, `commit()`, `with` auto-close, NumPy view mutation).' },
        { t: 'example', n: '11.1', level: 3, title: 'Combined trap check: pandas loc, fillna, and boolean filter', problem: 'Given `s = pd.Series([10, None, 30, 40], index=["p", "q", "r", "s"])`, what is the output of:\n`print(len(s.loc["p":"r"]), s.loc["p":"r"].count())`', recognise: '`loc["p":"r"]` is label-inclusive (3 items: `p, q, r`), `len()` counts all items including `NaN`, and `count()` excludes `NaN`.', method: 'Slice first, then apply `len()` and `.count()`.', steps: [
          '`s.loc["p":"r"]` contains `p: 10.0, q: NaN, r: 30.0` (3 entries).',
          '`len(s.loc["p":"r"])` counts all 3 entries → `3`.',
          '`s.loc["p":"r"].count()` counts only non-NaN entries (`10.0` and `30.0`) → `2`.'
        ], answer: '`3 2`.', verify: '`size` and `len()` include `NaN`; `count()` ignores `NaN`.' },
        { t: 'example', n: '11.2', level: 2, title: 'Combined trap check: multiple return tuple + unpacking', problem: 'What is printed by:\n`def f(x, y=2): return x + y, x * y`\n`a = f(3)`\n`print(type(a).__name__, a[1])`', recognise: 'Comma-separated `return` packs values into a `tuple`; omitted `y` takes default `2`.', method: 'Evaluate `f(3)` with `x=3, y=2`.', steps: [
          '`x + y = 3 + 2 = 5`, `x * y = 3 * 2 = 6`.',
          '`f(3)` returns the tuple `(5, 6)`, stored in `a`.',
          '`type(a).__name__` is `"tuple"`, and `a[1]` is `6`.'
        ], answer: '`tuple 6`.', verify: 'Multiple return values in Python are always packaged as a single `tuple`.' },
        { t: 'h', text: 'Structured 3-pass revision plan before STET / TRE' },
        { t: 'list', items: [
          '**Pass 1 (Core Rules — 30 min):** Memorise the 5 lookup tables: file modes (`r/w/a/r+/w+/a+`), built-in exceptions (`ValueError` vs `TypeError` vs `IndexError` vs `KeyError`), `math`/`random` bounds, `loc`/`iloc` & `axis=0/1`, and the 5-step `mysql.connector` pipeline.',
          '**Pass 2 (Hand-Trace 10 Snippets — 30 min):** Trace LEGB with `global`, mutable default list, `try-except-else-finally`, `seek`/`tell`, `pickle` `EOFError` loop, and `fetchone`/`fetchmany`/`fetchall` on paper without a computer.',
          '**Pass 3 (Active Recall — 20 min):** Drill the 38 practice MCQs and 18 flashcards below, flagging any missed trap for a final 5-minute morning review before the exam.'
        ] },
        { t: 'hinglish', text: '**Hinglish recap:** Exam mein galti logic se nahi balki chhote traps se hoti hai — `randint` vs `randrange`, `loc` vs `iloc`, `axis=0` vs `axis=1`, `savefig()` before `show()`, aur `conn.commit()`. Is chapter ke 38 MCQs aur 18 flashcards solve kar lo, PY.3–PY.5 ke saare sawal aaram se 100% score honge!' }
      ]
    }
  ],
  summary: {
    points: [
      'Functions (`def`): non-default parameters precede default parameters; `*args` packs extra positional args into a `tuple`; `**kwargs` packs extra keyword args into a `dict`; multiple `return` values return a `tuple`; functions without `return` return `None`.',
      'LEGB scope resolution searches Local → Enclosing → Global → Built-in; assigning to a variable inside a function makes it local unless declared `global` (or `nonlocal`); never use mutable objects (`[]`, `{}`) as default arguments.',
      'Standard modules: `math.ceil`/`floor` return `int` (`floor(-4.2) = -5`, `ceil(-4.2) = -4`), while `math.sqrt`/`pow`/`fabs` return `float`; `random.randint(a, b)` includes BOTH `a` and `b`, whereas `random.randrange(a, b)` excludes `b`.',
      'Exception handling: `try` runs risky code, `except` catches matching runtime errors, `else` runs ONLY if `try` had zero exceptions, and `finally` ALWAYS executes; `raise` triggers exceptions manually and `assert` raises `AssertionError` when false.',
      'Text files: `"r"`/`"r+"` raise `FileNotFoundError` if missing; `"w"`/`"w+"` truncate existing files; `"a"`/`"a+"` write at EOF; `with open(...) as f:` auto-closes files; `tell()` returns byte offset and `seek(offset, whence)` moves the pointer (`whence`: 0=BOF, 1=current, 2=EOF).',
      'Binary & CSV files: `pickle.dump(obj, f)` / `pickle.load(f)` use `"wb"`/`"rb"` with a `while True: try ... except EOFError: break` loop; `csv.reader`/`csv.writer` use `newline=""` and return every field as `str`.',
      'NumPy `ndarray`: homogeneous, fixed-dtype arrays with `ndim`, `shape`, `size`, `dtype`; vectorized element-wise arithmetic and broadcasting; basic slices return views (not copies).',
      'pandas `Series` & `DataFrame`: `loc` is label-based and INCLUSIVE of stop; `iloc` is integer-position-based and EXCLUSIVE of stop; `Series` arithmetic aligns by index with `NaN`; `axis=0` targets rows, `axis=1` targets columns; `drop()` requires `inplace=True` or reassignment.',
      'pandas I/O, stats & matplotlib: `read_csv`/`to_csv(index=False)`, `groupby()`, `isna()`/`dropna()`/`fillna()`, and `plt.plot` (line), `plt.bar` (categorical), `plt.hist` (binned frequency); always call `plt.savefig()` BEFORE `plt.show()`.',
      'Data structures & MySQL: Stack (LIFO) uses `append()` + `pop()`; Queue (FIFO) uses `append()` + `pop(0)`. `mysql.connector` follows `connect()` → `cursor()` → `execute(sql, params)` with `%s` → `fetchone()`/`fetchmany(n)`/`fetchall()` or `conn.commit()` → `close()`.'
    ],
    terms: [
      ['LEGB Rule', 'Python’s 4-level name lookup order: Local, Enclosing, Global, Built-in.'],
      ['lambda function', 'Single-expression anonymous function written as `lambda args: expr`.'],
      ['Pickling / Unpickling', 'Serializing a Python object to a binary byte stream (`pickle.dump`) and restoring it (`pickle.load`).'],
      ['Context Manager (`with`)', 'Block syntax (`with open(...) as f:`) that guarantees automatic file closure even when exceptions occur.'],
      ['Broadcasting', 'NumPy’s rule for performing element-wise operations on arrays of compatible but different shapes.'],
      ['`loc` vs `iloc`', 'pandas indexers: `loc` uses labels (endpoint inclusive); `iloc` uses 0-based integer positions (endpoint exclusive).'],
      ['Cursor (`conn.cursor()`)', 'Database work-area object used to execute SQL statements and fetch result rows in `mysql.connector`.'],
      ['Parameterized Query', 'SQL query using `%s` placeholders with a parameter tuple to prevent SQL injection.']
    ],
    mistakes: [
      'Assuming `random.randint(1, 5)` excludes `5` (it INCLUDES `5`; only `randrange(1, 5)` excludes `5`).',
      'Writing `math.floor(-4.1) == -4` instead of `-5`.',
      'Forgetting `newline=""` in `open(..., "w", newline="")` when using `csv.writer`, causing extra blank rows on Windows.',
      'Using Python `and`/`or` instead of bitwise `&`/`|` with parentheses in pandas boolean filtering.',
      'Calling `cur.commit()` instead of `conn.commit()`, or forgetting `conn.commit()` completely after `INSERT`/`UPDATE`/`DELETE`.',
      'Passing `(101)` instead of `(101,)` as a single-element parameter tuple to `cur.execute()`.'
    ]
  },
  formulaSheet: [
    ['Parameter order in `def`', 'positional → default → `*args` → keyword-only → `**kwargs`'],
    ['LEGB lookup order', 'Local → Enclosing → Global → Built-in (`NameError` if absent)'],
    ['`random.randint(a, b)` bounds', '`a <= N <= b` (BOTH `a` and `b` included)'],
    ['`random.randrange(a, b, step)`', '`a <= N < b` (`b` EXCLUDED)'],
    ['`f.seek(offset, whence)`', '`whence`: `0` = start (BOF), `1` = current (binary), `2` = end (binary)'],
    ['pandas `loc` vs `iloc` slice', '`loc[a:b]` → INCLUSIVE of `b`; `iloc[i:j]` → EXCLUSIVE of `j`'],
    ['pandas axis convention', '`axis=0` = rows (index); `axis=1` = columns'],
    ['Stack / Queue list ops', 'Stack (LIFO): `append()` + `pop()`; Queue (FIFO): `append()` + `pop(0)`'],
    ['MySQL 5-step pipeline', '`connect()` → `cursor()` → `execute(sql, tuple)` → `fetch*()` / `conn.commit()` → `close()`']
  ],
  exam: {
    focus: [
      'Output prediction on LEGB scope (`global` vs local shadowing), default parameters, multiple return tuples, and mutable default lists.',
      'Minimum/maximum and possible output questions using `random.randint()` vs `random.randrange()`, and negative inputs to `math.ceil()`/`math.floor()`.',
      'Tracing `try / except / else / finally` execution paths and distinguishing `ValueError`, `TypeError`, `IndexError`, `KeyError`, `EOFError`, and `FileNotFoundError`.',
      'Text file modes (`r/w/a/r+/w+/a+`), `read`/`readline`/`readlines`, `seek`/`tell`, `pickle` `EOFError` loop, and `csv` `newline=""`.',
      'NumPy attributes (`ndim`, `shape`, `size`, `dtype`), pandas `loc` vs `iloc`, `NaN` alignment, `groupby()`, `dropna`/`fillna`, `matplotlib` (`plot`/`bar`/`hist`/`savefig` before `show`), list Stack/Queue, and `mysql.connector` (`%s`, `fetchone`/`fetchall`, `conn.commit()`).'
    ],
    note: 'No official STET/TRE PYQ texts are included because verified papers with official keys are not in the repository; all practice items below are AI-generated (labelled).'
  },
  sources: [
    { label: 'NCERT Class 12 Computer Science — Chapters 1–3 & 10–12 (Exception Handling, File Handling, Stack, Queue, Database Concepts & SQL Connectivity)' },
    { label: 'NCERT Class 12 Informatics Practices — Chapters 1–4 (Data Handling using Pandas I & II, Plotting Data using Matplotlib)' },
    { label: 'Python 3 Official Documentation — Built-in Functions, Standard Library (`math`, `random`, `statistics`, `pickle`, `csv`)' },
    { label: 'NumPy, pandas, Matplotlib, and MySQL Connector/Python Official User Guides' }
  ],
  practice: [
    { id: 'p1', type: 'mcq', difficulty: 'E', q: 'When a Python function returns multiple values using `return a, b, c`, what is the data type of the returned object?', options: ['list', 'tuple', 'dict', 'set'], answer: 1, explain: 'Comma-separated expressions in a `return` statement are automatically packed into a single `tuple`.', label: 'AI-generated practice' },
    { id: 'p2', type: 'mcq', difficulty: 'E', q: 'What does a Python function return if it has no `return` statement?', options: ['0', 'False', 'None', 'Empty string ""'], answer: 2, explain: 'Every Python function implicitly returns `None` when it reaches the end without a `return` value.', label: 'AI-generated practice' },
    { id: 'p3', type: 'mcq', difficulty: 'M', q: 'Which of the following function headers raises a `SyntaxError` in Python?', options: ['`def f(a, b=5):`', '`def f(a=1, b=2):`', '`def f(a=1, b):`', '`def f(*args, **kwargs):`'], answer: 2, explain: 'A non-default parameter (`b`) cannot follow a default parameter (`a=1`).', label: 'AI-generated practice' },
    { id: 'p4', type: 'mcq', difficulty: 'E', q: 'In a Python function definition, what data types do `*args` and `**kwargs` collect arguments into, respectively?', options: ['list and dict', 'tuple and dict', 'dict and tuple', 'set and list'], answer: 1, explain: '`*args` packs extra positional arguments into a `tuple`, and `**kwargs` packs extra keyword arguments into a `dict`.', label: 'AI-generated practice' },
    { id: 'p5', type: 'mcq', difficulty: 'M', q: 'In Python’s LEGB scope resolution rule, what does the letter **E** stand for?', options: ['External', 'Exception', 'Enclosing', 'Environment'], answer: 2, explain: 'LEGB stands for Local, Enclosing (outer function scope), Global, Built-in.', label: 'AI-generated practice' },
    { id: 'p6', type: 'mcq', difficulty: 'H', q: 'What is the output of:\n`x = 5`\n`def f(): x = 10`\n`f(); print(x)`', options: ['10', '5', 'None', 'UnboundLocalError'], answer: 1, explain: 'Without `global x`, `x = 10` creates a local variable inside `f()`, leaving global `x` equal to `5`.', label: 'AI-generated practice' },
    { id: 'p7', type: 'mcq', difficulty: 'H', q: 'What is printed by the second call in:\n`def add(v, a=[]): a.append(v); return a`\n`add(1); print(add(2))`', options: ['[2]', '[1, 2]', '[2, 1]', 'TypeError'], answer: 1, explain: 'Mutable default list `a=[]` is created once at function definition time and shared across calls omitting `a`.', label: 'AI-generated practice' },
    { id: 'p8', type: 'mcq', difficulty: 'E', q: 'What is the value of `math.floor(-4.2)` and `math.ceil(-4.2)` respectively?', options: ['-4 and -5', '-5 and -4', '-4 and -4', '-5 and -5'], answer: 1, explain: '`floor` rounds toward `-∞` (`-5`) and `ceil` rounds toward `+∞` (`-4`).', label: 'AI-generated practice' },
    { id: 'p9', type: 'mcq', difficulty: 'E', q: 'What is the return type of `math.pow(2, 3)` and `math.fabs(-9)` in Python 3?', options: ['int and int', 'float and float', 'int and float', 'float and int'], answer: 1, explain: 'Both `math.pow()` and `math.fabs()` always return `float` (`8.0` and `9.0`).', label: 'AI-generated practice' },
    { id: 'p10', type: 'mcq', difficulty: 'M', q: 'Which set of integers can `random.randint(2, 5)` return?', options: ['{2, 3, 4}', '{2, 3, 4, 5}', '{3, 4, 5}', '{0, 1, 2, 3, 4}'], answer: 1, explain: '`random.randint(a, b)` is inclusive of BOTH endpoints `a` and `b`.', label: 'AI-generated practice' },
    { id: 'p11', type: 'mcq', difficulty: 'M', q: 'Which integer can NEVER be returned by `random.randrange(2, 10, 2)`?', options: ['2', '6', '8', '10'], answer: 3, explain: '`randrange(start, stop, step)` excludes `stop` (`10`), returning only `{2, 4, 6, 8}`.', label: 'AI-generated practice' },
    { id: 'p12', type: 'mcq', difficulty: 'E', q: 'What does `statistics.median([10, 40, 20, 30])` return?', options: ['20', '25.0', '30', '20.0'], answer: 1, explain: 'Sorted list is `[10, 20, 30, 40]`; for an even count, median is the average of the two middle values `(20 + 30)/2 = 25.0`.', label: 'AI-generated practice' },
    { id: 'p13', type: 'mcq', difficulty: 'E', q: 'Which exception is raised by `int("Patna")`?', options: ['TypeError', 'ValueError', 'NameError', 'SyntaxError'], answer: 1, explain: '`int()` accepts a `str` (valid type), but `"Patna"` is not a valid base-10 integer string (invalid value) → `ValueError`.', label: 'AI-generated practice' },
    { id: 'p14', type: 'mcq', difficulty: 'E', q: 'Which exception is raised by evaluating `"10" + 5` in Python?', options: ['ValueError', 'TypeError', 'IndexError', 'KeyError'], answer: 1, explain: 'Adding a `str` and an `int` uses incompatible operand types → `TypeError`.', label: 'AI-generated practice' },
    { id: 'p15', type: 'mcq', difficulty: 'M', q: 'In a `try / except / else / finally` statement, when does the `else` block execute?', options: ['Always, whether an exception occurs or not', 'Only when an exception is caught by `except`', 'Only when the `try` block finishes with NO exception', 'Only when `finally` is absent'], answer: 2, explain: 'The `else` clause executes strictly when the `try` suite completes normally without raising any exception.', label: 'AI-generated practice' },
    { id: 'p16', type: 'mcq', difficulty: 'M', q: 'Which exception is raised when an `assert` statement’s condition evaluates to `False`?', options: ['ValueError', 'RuntimeError', 'AssertionError', 'SyntaxError'], answer: 2, explain: '`assert condition, msg` raises `AssertionError` whenever `condition` is `False`.', label: 'AI-generated practice' },
    { id: 'p17', type: 'mcq', difficulty: 'H', q: 'What does `def g():\n    try: return "A"\n    finally: return "B"` return when called?', options: ['"A"', '"B"', '("A", "B")', 'None'], answer: 1, explain: 'The `finally` block always executes before function exit, and its `return "B"` overrides `return "A"`.', label: 'AI-generated practice' },
    { id: 'p18', type: 'mcq', difficulty: 'E', q: 'Which file open mode erases all existing contents of a file if it already exists, or creates a new file if it does not?', options: ['"r"', '"r+"', '"w"', '"a"'], answer: 2, explain: 'Write mode `"w"` (and `"w+"`) truncates existing files to zero length and creates missing files.', label: 'AI-generated practice' },
    { id: 'p19', type: 'mcq', difficulty: 'E', q: 'What is the return type of `f.readlines()` on a text file?', options: ['str', 'list of strings', 'tuple of strings', 'dict'], answer: 1, explain: '`readlines()` returns a `list` where each element is one line (including its trailing `\\n`).', label: 'AI-generated practice' },
    { id: 'p20', type: 'mcq', difficulty: 'M', q: 'What is the primary advantage of opening a file with `with open("a.txt", "r") as f:`?', options: ['It opens the file in binary mode automatically', 'It prevents `FileNotFoundError`', 'It automatically closes the file when exiting the block, even if an exception occurs', 'It allows writing in read mode'], answer: 2, explain: 'The `with` context manager guarantees `f.close()` is invoked upon leaving the block.', label: 'AI-generated practice' },
    { id: 'p21', type: 'mcq', difficulty: 'M', q: 'In `f.seek(offset, whence)`, what does `whence = 2` represent?', options: ['Beginning of the file', 'Current file pointer position', 'End of the file', 'Second line of the file'], answer: 2, explain: '`whence=0` is start of file (BOF), `1` is current position, and `2` is end of file (EOF).', label: 'AI-generated practice' },
    { id: 'p22', type: 'mcq', difficulty: 'M', q: 'A file contains `ABCDEFGH`. After `f.read(3)` and `f.seek(5)`, what does `f.tell()` return?', options: ['3', '5', '6', '8'], answer: 1, explain: '`f.seek(5)` positions the file pointer directly at byte offset `5`, so `f.tell()` returns `5`.', label: 'AI-generated practice' },
    { id: 'p23', type: 'mcq', difficulty: 'E', q: 'Which exception terminates a loop calling `pickle.load(f)` when all objects in a binary file have been read?', options: ['FileNotFoundError', 'StopIteration', 'EOFError', 'IndexError'], answer: 2, explain: '`pickle.load(f)` raises `EOFError` once it reaches the end of the binary file.', label: 'AI-generated practice' },
    { id: 'p24', type: 'mcq', difficulty: 'M', q: 'Why is `newline=""` recommended in `open("data.csv", "w", newline="")` when using `csv.writer`?', options: ['To remove spaces from column names', 'To prevent extra blank rows from being inserted on Windows', 'To automatically convert strings to integers', 'To change the delimiter from comma to tab'], answer: 1, explain: 'Without `newline=""`, Windows text-mode translation doubles line endings written by `csv.writer`, creating blank lines.', label: 'AI-generated practice' },
    { id: 'p25', type: 'mcq', difficulty: 'E', q: 'For `a = np.array([[1, 2, 3], [4, 5, 6]])`, what are `a.ndim`, `a.shape`, and `a.size`?', options: ['2, (2, 3), 6', '2, (3, 2), 6', '3, (2, 3), 5', '1, (6,), 6'], answer: 0, explain: 'It is a 2D array (`ndim=2`) with 2 rows and 3 columns (`shape=(2, 3)`) and `2 × 3 = 6` total elements (`size=6`).', label: 'AI-generated practice' },
    { id: 'p26', type: 'mcq', difficulty: 'M', q: 'What is the default `dtype` of `np.zeros((2, 2))`?', options: ['int32', 'int64', 'float64', 'bool'], answer: 2, explain: '`np.zeros()` and `np.ones()` create `float64` arrays unless `dtype=int` is explicitly specified.', label: 'AI-generated practice' },
    { id: 'p27', type: 'mcq', difficulty: 'H', q: 'In NumPy, if `a = np.array([10, 20, 30, 40])`, `b = a[1:3]`, and `b[0] = 99`, what is `a[1]`?', options: ['20', '99', '10', 'Raises ValueError'], answer: 1, explain: 'Basic slicing in NumPy returns a **view** sharing memory with `a`, so mutating `b[0]` updates `a[1]` to `99`.', label: 'AI-generated practice' },
    { id: 'p28', type: 'mcq', difficulty: 'M', q: 'For `s = pd.Series([10, 20, 30, 40], index=["a", "b", "c", "d"])`, how many elements are in `s.loc["a":"c"]` vs `s.iloc[0:2]`?', options: ['2 and 2', '3 and 2', '2 and 3', '3 and 3'], answer: 1, explain: '`loc["a":"c"]` is inclusive of `"c"` (3 items: a, b, c); `iloc[0:2]` excludes index 2 (2 items: positions 0, 1).', label: 'AI-generated practice' },
    { id: 'p29', type: 'mcq', difficulty: 'M', q: 'When adding two pandas `Series` objects with partially overlapping indices (`s1 + s2`), what value is placed at non-matching index labels?', options: ['0', 'None', 'NaN', 'Raises KeyError'], answer: 2, explain: 'pandas aligns arithmetic by index label and inserts `NaN` wherever a label is missing in either Series.', label: 'AI-generated practice' },
    { id: 'p30', type: 'mcq', difficulty: 'E', q: 'By default, how many rows does `df.head()` display?', options: ['3', '5', '10', 'All rows'], answer: 1, explain: 'Both `df.head()` and `df.tail()` default to `n = 5` rows.', label: 'AI-generated practice' },
    { id: 'p31', type: 'mcq', difficulty: 'M', q: 'To permanently delete a column named `"Temp"` from DataFrame `df` using `drop()`, which call is correct?', options: ['`df.drop("Temp", axis=0)`', '`df.drop("Temp", axis=1)`', '`df.drop("Temp", axis=1, inplace=True)`', '`df.drop("Temp", inplace=True)`'], answer: 2, explain: 'Columns require `axis=1`, and modifying `df` in-place requires `inplace=True` (or reassigning `df = ...`).', label: 'AI-generated practice' },
    { id: 'p32', type: 'mcq', difficulty: 'H', q: 'Which expression correctly filters rows of `df` where `Marks >= 80` AND `City == "Patna"`?', options: ['`df[df["Marks"] >= 80 and df["City"] == "Patna"]`', '`df[(df["Marks"] >= 80) & (df["City"] == "Patna")]`', '`df[df["Marks"] >= 80 & df["City"] == "Patna"]`', '`df[(df["Marks"] >= 80) && (df["City"] == "Patna")]`'], answer: 1, explain: 'pandas requires bitwise `&` with each comparison wrapped in parentheses.', label: 'AI-generated practice' },
    { id: 'p33', type: 'mcq', difficulty: 'E', q: 'Which `matplotlib.pyplot` function draws a frequency distribution histogram for continuous numeric data?', options: ['`plt.bar()`', '`plt.plot()`', '`plt.hist()`', '`plt.pie()`'], answer: 2, explain: '`plt.hist()` bins continuous numeric data into intervals and plots touching bars representing frequencies.', label: 'AI-generated practice' },
    { id: 'p34', type: 'mcq', difficulty: 'M', q: 'Why might `plt.savefig("out.png")` produce a completely blank white image?', options: ['Because `plt.title()` was omitted', 'Because `plt.savefig()` was called AFTER `plt.show()`', 'Because `plt.legend()` was not called', 'Because PNG format is unsupported'], answer: 1, explain: '`plt.show()` clears the active figure once closed, so `plt.savefig()` must always be called BEFORE `plt.show()`.', label: 'AI-generated practice' },
    { id: 'p35', type: 'mcq', difficulty: 'E', q: 'When implementing a **Queue (FIFO)** with a Python list `q`, which pair of operations represents Enqueue and Dequeue?', options: ['`q.append(x)` and `q.pop()`', '`q.append(x)` and `q.pop(0)`', '`q.insert(0, x)` and `q.pop(0)`', '`q.remove(x)` and `q.pop()`'], answer: 1, explain: 'In a FIFO queue, new items enter at the rear (`append(x)`) and leave from the front (`pop(0)`).', label: 'AI-generated practice' },
    { id: 'p36', type: 'mcq', difficulty: 'E', q: 'In `mysql.connector`, what does `cur.fetchall()` return?', options: ['A single tuple', 'A list of tuples', 'A dictionary of columns', 'A pandas DataFrame'], answer: 1, explain: '`fetchall()` returns all remaining rows of the query result as a `list` of `tuple` objects.', label: 'AI-generated practice' },
    { id: 'p37', type: 'mcq', difficulty: 'M', q: 'After executing an `INSERT`, `UPDATE`, or `DELETE` query via `mysql.connector`, which call permanently saves the change to MySQL?', options: ['`cur.commit()`', '`conn.commit()`', '`cur.save()`', '`conn.flush()`'], answer: 1, explain: '`commit()` is a method of the **Connection** object (`conn.commit()`), not the cursor.', label: 'AI-generated practice' },
    { id: 'p38', type: 'mcq', difficulty: 'H', q: 'Which parameterized `mysql.connector` call is syntactically valid for selecting a student with `roll = 105`?', options: ['`cur.execute("SELECT * FROM student WHERE roll = %d", (105,))`', '`cur.execute("SELECT * FROM student WHERE roll = %s", (105))`', '`cur.execute("SELECT * FROM student WHERE roll = %s", (105,))`', '`cur.execute("SELECT * FROM student WHERE roll = ?", 105)`'], answer: 2, explain: '`mysql.connector` uses `%s` for all parameter types, and a 1-element tuple requires a trailing comma `(105,)`.', label: 'AI-generated practice' }
  ],
  flashcards: [
    { q: 'What is the strict parameter order in a Python `def` header?', a: 'Positional → default → `*args` (tuple) → keyword-only → `**kwargs` (dict).' },
    { q: 'What does LEGB stand for in Python scope resolution?', a: 'Local → Enclosing → Global → Built-in.' },
    { q: 'Why is `def f(x, lst=[]):` a bug in Python?', a: 'Default arguments are evaluated once at `def` time, so every call omitting `lst` mutates the same list.' },
    { q: 'Difference between `random.randint(1, 5)` and `random.randrange(1, 5)`?', a: '`randint(1, 5)` includes `5` (`{1,2,3,4,5}`); `randrange(1, 5)` excludes `5` (`{1,2,3,4}`).' },
    { q: 'Values of `math.floor(-4.2)` and `math.ceil(-4.2)`?', a: '`math.floor(-4.2) = -5`; `math.ceil(-4.2) = -4`.' },
    { q: 'Difference between `ValueError` and `TypeError`?', a: '`ValueError`: valid type, invalid value (`int("abc")`). `TypeError`: incompatible type (`"5" + 3`).' },
    { q: 'In `try/except/else/finally`, when do `else` and `finally` run?', a: '`else` runs ONLY if `try` raises no exception; `finally` runs ALWAYS (even on error or `return`).' },
    { q: 'Which text file modes truncate existing content vs raise `FileNotFoundError`?', a: '`"w"` and `"w+"` truncate existing files; `"r"` and `"r+"` raise `FileNotFoundError` if missing.' },
    { q: 'What do `whence = 0, 1, 2` mean in `f.seek(offset, whence)`?', a: '`0` = beginning of file, `1` = current position (binary), `2` = end of file (binary).' },
    { q: 'How do you read all objects from a `pickle` binary file?', a: 'Open in `"rb"` and loop `while True: try: obj = pickle.load(f) except EOFError: break`.' },
    { q: 'Why pass `newline=""` when opening a file for `csv.writer`?', a: 'Prevents Python’s text-mode newline translation from inserting extra blank lines on Windows.' },
    { q: 'What are the 4 core attributes of a NumPy `ndarray`?', a: '`ndim` (axes), `shape` (tuple of sizes), `size` (total elements), `dtype` (element type).' },
    { q: 'Key difference between pandas `loc` and `iloc` slicing?', a: '`loc` is label-based and INCLUSIVE of stop; `iloc` is integer-position-based and EXCLUSIVE of stop.' },
    { q: 'What do `axis=0` and `axis=1` refer to in a pandas `DataFrame`?', a: '`axis=0` refers to rows (index); `axis=1` refers to columns.' },
    { q: 'Difference between `s.size` and `s.count()` in pandas?', a: '`s.size` counts all elements including `NaN`; `s.count()` counts only non-`NaN` elements.' },
    { q: 'Why must `plt.savefig()` be called before `plt.show()`?', a: '`plt.show()` clears/resets the figure after displaying, so saving after it writes a blank image.' },
    { q: 'List operations for Stack (LIFO) vs Queue (FIFO) in Python?', a: 'Stack: `append()` + `pop()`; Queue: `append()` + `pop(0)`.' },
    { q: 'Which object owns `commit()` in `mysql.connector`, and what placeholder is used?', a: 'Connection owns `conn.commit()` (not cursor); `%s` is used for all types, with `(val,)` for 1-tuples.' }
  ]
});
})();
