/* FULL CHAPTER — Object-Oriented Programming Concepts and C++ Essentials: procedural vs object-oriented programming,
   classes, objects, data members, member functions, message passing, static vs dynamic binding; the four pillars of
   OOP (encapsulation, abstraction, inheritance with IS-A vs HAS-A, compile-time and run-time polymorphism); C++
   classes, access specifiers (private/protected/public, class vs struct defaults), this pointer, static members and
   const methods; constructors (default, parameterised, copy with shallow vs deep copy, initializer list) and
   destructors with exact call order; friend functions/classes, inline functions, default arguments, function
   overloading and resolution rules; operator overloading (member vs friend, non-overloadable operators, unary prefix
   and postfix, binary); inheritance types (single, multilevel, multiple, hierarchical, hybrid), visibility modes table,
   Diamond Problem and virtual base classes; run-time polymorphism (virtual functions, override, vtable/vptr layout,
   pure virtual functions, abstract classes, virtual destructors); templates (function & class), exception handling
   (try/throw/catch, catch(...), stack unwinding) and STL overview (containers, iterators, algorithms); exam facts,
   C++ output-prediction traps and revision strategy.
   Covers syllabus chapters OOP.1 (OOP concepts) and OOP.2 (C++ essentials) for Bihar STET Paper II (CS) and BPSC TRE.
   Written for Bihar Exam Academy 2027 (original textbook-standard explanations).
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

var pillarsSvg = (function () {
  var o = '<svg viewBox="0 0 680 235" role="img" aria-label="The four pillars of Object-Oriented Programming: Encapsulation bundles data and methods with data hiding; Abstraction exposes essential interfaces and hides internal complexity; Inheritance reuses and extends base classes via IS-A relationships; Polymorphism enables one interface to take many forms at compile time and run time." style="' + S + ';max-width:680px;width:100%">';
  o += rect(170, 12, 340, 34, HI, 8, ACC) + t(340, 34, 'Object-Oriented Programming (Four Pillars)', { anchor: 'middle', size: 14, bold: true });
  var cols = [
    ['Encapsulation', 'Data + Methods', 'Data hiding via', 'private / protected', 'Capsule / Safe', DIM],
    ['Abstraction', 'Essential View', 'Hide internals,', 'show interface', 'Car Dashboard', OK],
    ['Inheritance', 'Reusability', 'Base -> Derived', 'IS-A hierarchy', 'Family / Taxonomy', HI],
    ['Polymorphism', 'Many Forms', 'Overloading (CT)', 'Virtual / Override (RT)', 'Same Button, Diff Act', DIM]
  ];
  cols.forEach(function (c, i) {
    var x = 14 + i * 166;
    o += arrow(x + 78, 46, x + 78, 66, ACC);
    o += rect(x, 68, 154, 154, c[5], 8);
    o += t(x + 77, 94, c[0], { anchor: 'middle', size: 14, bold: true });
    o += rect(x + 12, 106, 130, 24, 'var(--surface)', 4) + t(x + 77, 122, c[1], { anchor: 'middle', size: 11, bold: true, fill: ACC });
    o += t(x + 77, 150, c[2], { anchor: 'middle', size: 11 });
    o += t(x + 77, 168, c[3], { anchor: 'middle', size: 11 });
    o += t(x + 77, 202, c[4], { anchor: 'middle', size: 10, fill: 'var(--ink2)' });
  });
  return o + '</svg>';
})();

var ctorOrderSvg = (function () {
  var o = '<svg viewBox="0 0 680 230" role="img" aria-label="Constructor and destructor execution order in C++ inheritance: construction runs top-down from Base to Member objects to Derived; destruction runs in exact reverse order from Derived to Member objects to Base." style="' + S + ';max-width:680px;width:100%">';
  o += rect(16, 14, 310, 202, 'var(--surface)', 8) + t(171, 38, 'Construction Order (Top-Down)', { anchor: 'middle', size: 13, bold: true, fill: ACC });
  var stepsUp = [
    ['1. Base Class Constructor', 'Base()', OK],
    ['2. Member Object Constructors', 'Member m1(), m2() (decl. order)', DIM],
    ['3. Derived Class Constructor', 'Derived()', HI]
  ];
  stepsUp.forEach(function (s, i) {
    var y = 54 + i * 54;
    o += rect(34, y, 274, 38, s[2], 6);
    o += t(171, y + 16, s[0], { anchor: 'middle', size: 11, bold: true });
    o += t(171, y + 31, s[1], { anchor: 'middle', size: 10, mono: true, fill: 'var(--ink2)' });
    if (i < 2) o += arrow(171, y + 38, 171, y + 54, ACC);
  });
  o += rect(354, 14, 310, 202, 'var(--surface)', 8) + t(509, 38, 'Destruction Order (Exact Reverse)', { anchor: 'middle', size: 13, bold: true, fill: ACC });
  var stepsDn = [
    ['1. Derived Class Destructor', '~Derived()', HI],
    ['2. Member Object Destructors', '~m2(), ~m1() (reverse decl.)', DIM],
    ['3. Base Class Destructor', '~Base()', OK]
  ];
  stepsDn.forEach(function (s, i) {
    var y = 54 + i * 54;
    o += rect(372, y, 274, 38, s[2], 6);
    o += t(509, y + 16, s[0], { anchor: 'middle', size: 11, bold: true });
    o += t(509, y + 31, s[1], { anchor: 'middle', size: 10, mono: true, fill: 'var(--ink2)' });
    if (i < 2) o += arrow(509, y + 38, 509, y + 54, ACC);
  });
  return o + '</svg>';
})();

var inheritSvg = (function () {
  var o = '<svg viewBox="0 0 680 310" role="img" aria-label="Five types of inheritance in C++ (Single, Multilevel, Multiple, Hierarchical, and Hybrid) plus the Diamond Problem where D inherits two copies of A via B and C, solved by virtual public A so only one shared A subobject exists." style="' + S + ';max-width:680px;width:100%">';
  function node(cx, cy, lbl, fill) { return rect(cx - 18, cy - 12, 36, 24, fill || HI, 5) + t(cx, cy + 4, lbl, { anchor: 'middle', size: 11, bold: true }); }
  // Single
  o += rect(10, 10, 122, 134, 'var(--surface)', 6) + t(71, 28, '1. Single', { anchor: 'middle', size: 11, bold: true });
  o += node(71, 56, 'A', OK) + arrow(71, 96, 71, 68, ACC) + node(71, 112, 'B', HI);
  // Multilevel
  o += rect(144, 10, 122, 134, 'var(--surface)', 6) + t(205, 28, '2. Multilevel', { anchor: 'middle', size: 11, bold: true });
  o += node(205, 48, 'A', OK) + arrow(205, 76, 205, 60, ACC) + node(205, 88, 'B', DIM) + arrow(205, 116, 205, 100, ACC) + node(205, 128, 'C', HI);
  // Multiple
  o += rect(278, 10, 126, 134, 'var(--surface)', 6) + t(341, 28, '3. Multiple', { anchor: 'middle', size: 11, bold: true });
  o += node(310, 56, 'A', OK) + node(372, 56, 'B', OK) + arrow(332, 100, 314, 68, ACC) + arrow(350, 100, 368, 68, ACC) + node(341, 112, 'C', HI);
  // Hierarchical
  o += rect(416, 10, 126, 134, 'var(--surface)', 6) + t(479, 28, '4. Hierarchical', { anchor: 'middle', size: 11, bold: true });
  o += node(479, 56, 'A', OK) + arrow(452, 100, 470, 68, ACC) + arrow(506, 100, 488, 68, ACC) + node(448, 112, 'B', HI) + node(510, 112, 'C', HI);
  // Hybrid
  o += rect(554, 10, 116, 134, 'var(--surface)', 6) + t(612, 28, '5. Hybrid', { anchor: 'middle', size: 11, bold: true });
  o += node(586, 52, 'A', OK) + node(640, 52, 'X', OK) + arrow(586, 80, 586, 64, ACC) + node(586, 92, 'B', DIM) + arrow(602, 118, 590, 104, ACC) + arrow(622, 118, 636, 64, ACC) + node(612, 128, 'C', HI);
  // Diamond Problem (left bottom) vs Virtual Base Solution (right bottom)
  o += rect(10, 158, 322, 142, 'var(--surface)', 6) + t(171, 178, 'Diamond Problem (Ambiguous: 2 copies of A)', { anchor: 'middle', size: 11, bold: true, fill: ACC });
  o += node(115, 204, 'A(1)', DIM) + node(227, 204, 'A(2)', DIM);
  o += arrow(115, 232, 115, 216, ACC) + arrow(227, 232, 227, 216, ACC);
  o += node(115, 244, 'B', HI) + node(227, 244, 'C', HI);
  o += arrow(155, 274, 126, 256, ACC) + arrow(187, 274, 216, 256, ACC) + node(171, 282, 'D', OK);
  o += t(171, 224, 'd.x -> Error!', { anchor: 'middle', size: 10, mono: true, fill: ACC });

  o += rect(348, 158, 322, 142, 'var(--surface)', 6) + t(509, 178, 'Virtual Base Fix (1 shared copy of A)', { anchor: 'middle', size: 11, bold: true });
  o += node(509, 204, 'A', OK);
  o += arrow(462, 234, 495, 214, ACC, true) + arrow(556, 234, 523, 214, ACC, true);
  o += t(448, 220, 'virtual', { anchor: 'end', size: 9, mono: true, fill: 'var(--ink2)' });
  o += t(570, 220, 'virtual', { anchor: 'start', size: 9, mono: true, fill: 'var(--ink2)' });
  o += node(456, 246, 'B', HI) + node(562, 246, 'C', HI);
  o += arrow(494, 274, 468, 258, ACC) + arrow(524, 274, 550, 258, ACC) + node(509, 282, 'D', DIM);
  o += t(509, 252, 'd.x -> OK!', { anchor: 'middle', size: 10, mono: true });
  return o + '</svg>';
})();

var vtableSvg = (function () {
  var o = '<svg viewBox="0 0 680 245" role="img" aria-label="C++ vptr and vtable memory layout for run-time polymorphism. A Base object holds a hidden vptr pointing to Base vtable (Base::show, Base::area). A Derived object holds a hidden vptr pointing to Derived vtable (Derived::show overrides Base::show, while Base::area is inherited). A Base pointer holding the address of Derived follows vptr at run time to invoke Derived::show." style="' + S + ';max-width:680px;width:100%">';
  // Base* ptr
  o += rect(14, 162, 118, 44, HI, 6, ACC) + t(73, 180, 'Base* ptr', { anchor: 'middle', size: 12, bold: true, mono: true }) + t(73, 198, 'ptr->show()', { anchor: 'middle', size: 11, mono: true, fill: ACC });
  o += arrow(132, 184, 166, 174, ACC);
  // Objects column
  o += t(246, 20, 'Objects in Memory (Stack / Heap)', { anchor: 'middle', size: 12, bold: true });
  // Base object
  o += rect(168, 32, 156, 80, 'var(--surface)', 6) + t(246, 48, 'Base objB', { anchor: 'middle', size: 11, bold: true, mono: true });
  o += rect(178, 56, 136, 24, OK, 4) + t(246, 72, 'vptr (hidden)', { anchor: 'middle', size: 11, bold: true, mono: true });
  o += rect(178, 84, 136, 20, DIM, 4) + t(246, 98, 'int baseData', { anchor: 'middle', size: 10, mono: true });
  // Derived object
  o += rect(168, 128, 156, 102, 'var(--surface)', 6) + t(246, 144, 'Derived objD', { anchor: 'middle', size: 11, bold: true, mono: true });
  o += rect(178, 152, 136, 24, HI, 4, ACC) + t(246, 168, 'vptr (hidden)', { anchor: 'middle', size: 11, bold: true, mono: true });
  o += rect(178, 180, 136, 20, DIM, 4) + t(246, 194, 'int baseData', { anchor: 'middle', size: 10, mono: true });
  o += rect(178, 204, 136, 20, DIM, 4) + t(246, 218, 'int derivedData', { anchor: 'middle', size: 10, mono: true });

  // vtables column
  o += t(528, 20, 'vtable (1 per polymorphic class)', { anchor: 'middle', size: 12, bold: true });
  // Base vtable
  o += rect(410, 32, 250, 76, 'var(--surface)', 6) + t(535, 48, 'Base vtable', { anchor: 'middle', size: 11, bold: true });
  o += rect(422, 56, 226, 22, OK, 4) + t(535, 71, '&Base::show()', { anchor: 'middle', size: 11, mono: true });
  o += rect(422, 82, 226, 22, DIM, 4) + t(535, 97, '&Base::area()', { anchor: 'middle', size: 11, mono: true });
  // Derived vtable
  o += rect(410, 136, 250, 76, 'var(--surface)', 6) + t(535, 152, 'Derived vtable', { anchor: 'middle', size: 11, bold: true });
  o += rect(422, 160, 226, 22, HI, 4, ACC) + t(535, 175, '&Derived::show()  [overridden]', { anchor: 'middle', size: 11, bold: true, mono: true, fill: ACC });
  o += rect(422, 186, 226, 22, DIM, 4) + t(535, 201, '&Base::area()     [inherited]', { anchor: 'middle', size: 11, mono: true });

  o += arrow(314, 68, 410, 68, 'var(--ink2)');
  o += arrow(314, 164, 410, 170, ACC);
  o += t(362, 158, 'dynamic', { anchor: 'middle', size: 10, bold: true, fill: ACC });
  o += t(362, 184, 'dispatch', { anchor: 'middle', size: 10, fill: ACC });
  return o + '</svg>';
})();

var stlSvg = (function () {
  var o = '<svg viewBox="0 0 680 250" role="img" aria-label="C++ Standard Template Library taxonomy showing four container families (Sequence: vector, deque, list; Associative ordered O(log n): set, map; Unordered hash avg O(1): unordered_set, unordered_map; Container Adapters: stack, queue, priority_queue) connected via Iterators to generic Algorithms such as sort, find and binary_search." style="' + S + ';max-width:680px;width:100%">';
  o += rect(170, 10, 340, 32, HI, 8, ACC) + t(340, 31, 'C++ STL Containers (Standard Template Library)', { anchor: 'middle', size: 13, bold: true });
  var fams = [
    ['Sequence', 'Linear order', 'vector, deque', 'list, array', OK],
    ['Associative', 'Sorted RB-Tree', 'set, multiset', 'map, multimap', DIM],
    ['Unordered', 'Hash Table', 'unordered_set', 'unordered_map', HI],
    ['Adapters', 'Restricted API', 'stack (LIFO)', 'queue, prio_q', DIM]
  ];
  fams.forEach(function (f, i) {
    var x = 14 + i * 166;
    o += arrow(x + 78, 42, x + 78, 60, ACC);
    o += rect(x, 62, 154, 110, f[4], 6);
    o += t(x + 77, 84, f[0], { anchor: 'middle', size: 13, bold: true });
    o += t(x + 77, 102, f[1], { anchor: 'middle', size: 10, fill: 'var(--ink2)' });
    o += rect(x + 10, 112, 134, 22, 'var(--surface)', 4) + t(x + 77, 127, f[2], { anchor: 'middle', size: 10, mono: true });
    o += rect(x + 10, 140, 134, 22, 'var(--surface)', 4) + t(x + 77, 155, f[3], { anchor: 'middle', size: 10, mono: true });
  });
  o += rect(14, 194, 290, 44, OK, 6) + t(159, 213, 'Iterators (Glue Layer)', { anchor: 'middle', size: 12, bold: true }) + t(159, 230, 'begin(), end(), ++it, *it', { anchor: 'middle', size: 10, mono: true });
  o += arrow(304, 216, 374, 216, ACC) + t(339, 208, 'feeds', { anchor: 'middle', size: 10, fill: ACC });
  o += rect(376, 194, 290, 44, HI, 6, ACC) + t(521, 213, 'Algorithms (<algorithm>)', { anchor: 'middle', size: 12, bold: true }) + t(521, 230, 'sort(), find(), binary_search(), reverse()', { anchor: 'middle', size: 10, mono: true });
  return o + '</svg>';
})();

BEA.reg.lesson({
  id: 'cs-oop-cpp',
  title: 'Object-Oriented Programming Concepts and C++ Essentials',
  kind: 'full',
  verifiedNote: 'All C++ syntax, language rules, object-model mechanics, and output traces conform to ISO C++ (C++11 through C++20) and standard references: Bjarne Stroustrup (The C++ Programming Language, 4th ed.), E. Balagurusamy (Object-Oriented Programming with C++), Lippman, Lajoie & Moo (C++ Primer, 5th ed.), and NCERT Class 11–12 Computer Science (C++). Practice questions are AI-generated (labelled).',
  intro: {
    about: 'A complete, textbook-standard chapter covering both OOP theory (OOP.1) and C++ essentials (OOP.2): procedural vs object-oriented paradigms, the four pillars of OOP, C++ classes, access specifiers, this and static members, constructors and destructors, friend and inline functions, function and operator overloading, all five inheritance types with visibility modes and the Diamond Problem, run-time polymorphism via vtable/vptr and abstract classes, plus templates, exception handling, and the Standard Template Library (STL).',
    why: 'Object-Oriented Programming and C++ form one of the highest-weightage core units in Bihar STET Paper II (Computer Science) and BPSC TRE Higher Secondary Computer Science. Examiners regularly combine conceptual questions (pillars, IS-A vs HAS-A, friend properties, non-overloadable operators) with short C++ output-prediction traps (constructor/destructor order, virtual vs non-virtual dispatch, private inheritance, shallow copy, and exception catch matching).',
    outcomes: [
      'Contrast Procedural Oriented Programming (POP) with Object-Oriented Programming (OOP) and distinguish classes, objects, message passing, and static vs dynamic binding.',
      'Explain and apply the four pillars of OOP — Encapsulation, Abstraction, Inheritance (IS-A vs HAS-A), and Polymorphism (compile-time vs run-time).',
      'Design C++ classes using private, protected, and public access specifiers, the this pointer, static members, and const member functions.',
      'Trace default, parameterised, and copy constructors (shallow vs deep copy), member initializer lists, and exact constructor/destructor call order.',
      'Apply friend functions/classes, inline functions, default arguments, function overloading resolution rules, and unary/binary operator overloading.',
      'Map all five inheritance types, evaluate public/protected/private visibility modes, and resolve the Diamond Problem with virtual base classes.',
      'Explain virtual functions, vtable/vptr dynamic dispatch, pure virtual functions, abstract classes, and why polymorphic base destructors must be virtual.',
      'Write and trace C++ templates, try/throw/catch exception handling with stack unwinding, and choose the right STL containers, iterators, and algorithms.'
    ],
    prereq: [
      'Basic C/C++ syntax: variables, data types, control flow (if, loops), functions, arrays, pointers, and references',
      'Basic understanding of stack vs heap memory allocation (new and delete)'
    ]
  },
  topics: [
    {
      id: 't1',
      title: '1. Procedural vs Object-Oriented Programming: paradigms, classes, objects and binding',
      level: 1,
      blocks: [
        { t: 'p', text: 'Before Object-Oriented Programming (OOP) became the dominant software engineering paradigm, large programs were written using **Procedural Oriented Programming (POP)** — exemplified by languages such as **C**, **Pascal**, **COBOL**, and **FORTRAN**. In POP, a problem is viewed as a sequence of actions to be performed: read input, compute results, and print output. The programmer breaks the problem down into smaller functions using a **top-down decomposition** approach, starting from `main()` and splitting work into helper procedures.' },
        { t: 'p', text: 'While POP works cleanly for small scripts and mathematical utilities, it hits severe scaling limits in large, multi-developer systems. Because POP places primary emphasis on **functions (algorithms)** rather than **data**, shared data is typically placed in **global variables** so multiple functions can access it. Any function in the program can accidentally corrupt a global variable, making bugs hard to isolate. Moreover, when a data structure changes (for example, adding a new field to a student record), every function touching that structure may have to be audited and rewritten. Finally, POP does not naturally model real-world entities that combine both state and behaviour.' },
        { t: 'callout', kind: 'analogy', title: 'Open ledger vs locked bank teller windows', text: 'In **POP**, a bank keeps its cash register open on a shared table and gives every clerk (function) direct access to grab or modify notes. One careless clerk can corrupt the balance. In **OOP**, each account is a locked **object** with its own private balance; outside code cannot touch the balance directly and must send a **message** such as `deposit(500)` or `withdraw(200)` through verified teller methods.' },
        { t: 'h', text: 'Procedural (POP) vs Object-Oriented Programming (OOP)' },
        { t: 'table', title: 'Core differences between POP and OOP', head: ['Dimension', 'Procedural Programming (POP)', 'Object-Oriented Programming (OOP)'], rows: [
          ['Primary focus', 'Functions / procedures (how to do it)', 'Data and objects (what entities exist and interact)'],
          ['Design approach', '**Top-down** (decompose main task into functions)', '**Bottom-up** (design classes/objects, then assemble system)'],
          ['Data security', 'Low — global data moves openly across functions', 'High — **data hiding** via `private` and `protected` members'],
          ['Basic building block', 'Function / procedure', 'Class and Object'],
          ['Code reusability', 'Limited to function calls and libraries', 'Strong — **inheritance**, composition, and templates'],
          ['Overloading & polymorphism', 'Not natively supported (e.g., standard C)', 'Supported — function, operator, and run-time polymorphism'],
          ['Real-world modelling', 'Weak — separates data (`struct`) from logic', 'Natural — bundles state and behaviour in one unit'],
          ['Classic examples', 'C, FORTRAN, Pascal, COBOL', 'C++, Java, Python, C#, Smalltalk, Simula (first OOP language)']
        ] },
        { t: 'h', text: 'Core OOP building blocks: classes, objects, members and message passing' },
        { t: 'list', items: [
          '**Class:** A user-defined **blueprint** (or template) that specifies what data (**attributes / data members**) and what operations (**methods / member functions**) objects of that type will possess. Defining a class occupies **zero runtime object memory** until an object is instantiated.',
          '**Object:** A concrete **runtime instance** of a class that occupies memory and has three defining properties: **State** (values of its data members), **Behaviour** (its member functions), and **Identity** (a distinct memory address that separates it from other objects even if their states are identical).',
          '**Data members (attributes / instance variables):** Variables declared inside a class that store the state of an object (for example, `rollNo`, `marks`, `balance`).',
          '**Member functions (methods):** Functions declared inside a class that operate on the class\'s data members and define the object\'s interface (for example, `calculateGrade()`, `deposit()`).',
          '**Message passing:** The mechanism by which objects communicate with one another. In C++, invoking `acc.withdraw(1000);` sends the message `withdraw` with argument `1000` to the receiver object `acc`. The receiver decides how to execute the request using its own method implementation.'
        ] },
        { t: 'h', text: 'Static (early) binding vs Dynamic (late) binding' },
        { t: 'p', text: '**Binding** refers to linking a function call to the exact block of compiled machine code that will execute for that call. Understanding when this link happens is essential for both OOP.1 theory and C++ polymorphism.' },
        { t: 'table', title: 'Static binding vs Dynamic binding', head: ['Feature', 'Static Binding (Early / Compile-Time)', 'Dynamic Binding (Late / Run-Time)'], rows: [
          ['When resolved?', 'At **compile time**', 'At **run time**'],
          ['Decision basis', 'Static (declared) type of the variable/pointer', 'Actual (dynamic) type of the object pointed to'],
          ['C++ mechanisms', 'Normal function calls, **function overloading**, **operator overloading**, templates', '**`virtual` functions** called via base-class pointer or reference'],
          ['Execution speed', 'Faster (direct call or inlined, zero indirection)', 'Slight overhead (one `vptr` / `vtable` pointer lookup)'],
          ['Flexibility', 'Fixed before program runs', 'High — supports extensible plugins and polymorphic hierarchies']
        ] },
        { t: 'callout', kind: 'exam', title: 'STET & TRE quick hits on OOP history and terms', text: 'Remember four favourite factual MCQs: (1) **Simula 67** is widely recognised as the first object-oriented programming language; **Smalltalk** was the first *pure* OOP language. (2) **C++** was developed by **Bjarne Stroustrup** at Bell Labs (originally "C with Classes", 1979; renamed C++ in 1983). (3) C++ is a **hybrid (multi-paradigm)** language, NOT a pure OOP language, because `main()` and global functions can exist outside classes. (4) POP uses **top-down** design; OOP uses **bottom-up** design.' },
        { t: 'hinglish', text: '**Hinglish recap:** POP (jaise C) mein dhyan functions par hota hai aur global data insecure rehta hai (top-down approach). OOP (jaise C++) mein dhyan data aur **objects** par hota hai (bottom-up approach). **Class** sirf ek naksha (blueprint) hai jo memory nahi leta; **Object** us naksha se bana asli ghar hai jiske paas state, behaviour aur identity hoti hai. Compile-time par function judna **static binding** hai, aur run-time par `virtual` ke zariye judna **dynamic binding**.' }
      ]
    },
    {
      id: 't2',
      title: '2. The Four Pillars of OOP: Encapsulation, Abstraction, Inheritance and Polymorphism',
      level: 1,
      blocks: [
        { t: 'p', text: 'Every object-oriented design rests on **four foundational pillars**: **Encapsulation**, **Abstraction**, **Inheritance**, and **Polymorphism**. Exam questions frequently test subtle distinctions between pairs of pillars — especially **Encapsulation vs Abstraction** and **Inheritance (IS-A) vs Composition (HAS-A)** — so it pays to know both the formal definitions and the exact C++ mechanisms behind each pillar.' },
        { t: 'svg', svg: pillarsSvg, title: 'The Four Pillars of Object-Oriented Programming', caption: 'Encapsulation protects state, Abstraction simplifies the interface, Inheritance reuses and extends structure, and Polymorphism lets one interface drive many implementations.' },
        { t: 'h', text: 'Pillar 1: Encapsulation (wrapping + data hiding)' },
        { t: 'p', text: '**Encapsulation** is the bundling of data members and the member functions that operate on that data into a single logical unit (a **class**), coupled with restricting direct external access to the internal state (**data hiding**). In C++, encapsulation is enforced using **access specifiers** (`private` and `protected` for sensitive data; `public` getter/setter methods that validate invariants before modifying state). For instance, a `BankAccount` class keeps `balance` `private` so no external code can execute `acc.balance = -50000;`; instead, `withdraw(amount)` checks `amount > 0 && amount <= balance` first.' },
        { t: 'h', text: 'Pillar 2: Abstraction (showing essentials, hiding implementation)' },
        { t: 'p', text: '**Abstraction** means presenting only the **essential features** of an entity to the user while hiding the complex **background implementation details**. When you drive a car, you interact with the steering wheel, accelerator, and brake pedal (the abstract interface) without needing to know how fuel injection or hydraulic brake lines operate internally. In C++, abstraction is achieved at two levels: **class-level abstraction** (public header interface vs private implementation) and **interface-level abstraction** using **abstract classes with pure virtual functions** (`virtual void pay() = 0;`).' },
        { t: 'callout', kind: 'trap', title: 'Encapsulation vs Abstraction — the classic MCQ distinction', text: '**Abstraction** solves the problem at the **design level** (*"What does this object do?"* — hiding complexity). **Encapsulation** solves the problem at the **implementation level** (*"How do we protect its internal data?"* — wrapping data + methods and hiding data with `private`). Encapsulation is the mechanism that helps enforce abstraction.' },
        { t: 'h', text: 'Pillar 3: Inheritance (reusability, extensibility and IS-A vs HAS-A)' },
        { t: 'p', text: '**Inheritance** is the mechanism by which a new class (**derived / child / subclass**) acquires the properties and behaviours of an existing class (**base / parent / superclass**), and can add new features or override existing ones. Inheritance promotes **code reusability**, reduces duplication, and enables **run-time polymorphism**.' },
        { t: 'p', text: 'A crucial design distinction tested in exams is **IS-A** versus **HAS-A** relationships:' },
        { t: 'list', items: [
          '**IS-A relationship (Inheritance):** Represents specialization/generalization. Example: a `Car` **IS-A** `Vehicle`; a `SavingsAccount` **IS-A** `BankAccount`. Implemented in C++ via `class Car : public Vehicle`.',
          '**HAS-A relationship (Composition / Aggregation):** Represents whole-part ownership where one class contains an object (or pointer) of another class as a data member. Example: a `Car` **HAS-A** `Engine`; a `Department` **HAS-A** `Professor`.',
          '**Composition vs Aggregation (strong vs weak HAS-A):** In **Composition** (strong ownership), the part cannot exist independently of the whole — if `House` is destroyed, its `Room` objects are destroyed too (stored by value). In **Aggregation** (weak ownership), the part can outlive the whole — if a `Team` is dissolved, its `Player` objects still exist (stored by pointer/reference).'
        ] },
        { t: 'h', text: 'Pillar 4: Polymorphism (one interface, many forms)' },
        { t: 'p', text: '**Polymorphism** (Greek: *poly* = many, *morph* = forms) allows the same function name, operator, or base-class interface to behave differently depending on the data types or runtime object involved. C++ supports two distinct categories of polymorphism:' },
        { t: 'table', title: 'Compile-time vs Run-time Polymorphism in C++', head: ['Category', 'Also called', 'C++ mechanisms', 'Binding time', 'Example'], rows: [
          ['Compile-time polymorphism', 'Static / Early binding / Ad-hoc & Parametric', '**Function overloading**, **Operator overloading**, **Templates**', 'Compile time', '`add(2, 3)` vs `add(2.5, 3.5)`; `c1 + c2` for `Complex`'],
          ['Run-time polymorphism', 'Dynamic / Late binding / Subtype', '**`virtual` functions** + **function overriding** via base pointer/reference', 'Run time (via `vtable`/`vptr`)', '`Shape* s = new Circle(); s->area();` calls `Circle::area()`']
        ] },
        { t: 'table', title: 'Four Pillars of OOP at a glance', head: ['Pillar', 'Core goal', 'Primary C++ mechanism', 'Real-world analogy'], rows: [
          ['Encapsulation', 'Bundle data + methods; enforce data hiding', '`class`, `private`/`protected`, getters/setters', 'Medicine capsule / locked bank vault'],
          ['Abstraction', 'Expose essential interface; hide internals', 'Public API, abstract classes (`= 0`)', 'ATM screen / car steering and pedals'],
          ['Inheritance', 'Reuse and extend existing classes (IS-A)', '`class Derived : public Base`', 'Biological taxonomy / Parent → Child'],
          ['Polymorphism', 'Same name/interface, different behaviour', 'Overloading (CT), `virtual` overriding (RT)', 'Play button playing audio, video, or animation']
        ] },
        { t: 'example', n: '2.1', level: 1, title: 'Classifying real-world relationships: IS-A vs HAS-A', problem: 'Classify each pair as Inheritance (IS-A), Composition (strong HAS-A), or Aggregation (weak HAS-A): (a) `Manager` and `Employee`, (b) `HumanBody` and `Heart`, (c) `Library` and `Student`.', recognise: 'Check whether X *is a kind of* Y (IS-A), or X *contains* Y with shared or independent lifetime (HAS-A).', method: 'Apply the "is a kind of" test first; if false, check lifetime dependency.', steps: [
          '(a) Every `Manager` is a specialised kind of `Employee` → **IS-A (Inheritance)** (`class Manager : public Employee`).',
          '(b) A `HumanBody` contains a `Heart`, and the `Heart` does not exist independently in the domain model once the body is destroyed → **Composition (strong HAS-A)**.',
          '(c) A `Library` has registered `Student`s, but students continue to exist if the library closes → **Aggregation (weak HAS-A)**.'
        ], answer: '(a) Inheritance (IS-A), (b) Composition (strong HAS-A), (c) Aggregation (weak HAS-A).', verify: 'Saying "a HumanBody IS-A Heart" makes no sense, confirming HAS-A; saying "a Manager IS-A Employee" is exact.' },
        { t: 'callout', kind: 'analogy', title: 'Overloading vs Overriding in one image', text: '**Overloading** is one chef with three recipes all named `cook` — `cook(rice)`, `cook(noodles, sauce)`, `cook(egg, 3)` — chosen by ingredients (parameters) before cooking starts (compile time). **Overriding** is a franchise manual (`Base`) defining `makeTea()`, while the Patna branch (`Derived`) writes its own `makeTea()` with ginger and cardamom — chosen by which branch you actually visit (run time).' },
        { t: 'hinglish', text: '**Hinglish recap:** OOP ke 4 pillars pakke kar lo: **Encapsulation** = data aur functions ko ek class mein band karke `private` se safe rakhna; **Abstraction** = user ko sirf zaroori interface dikhana aur andar ki complexity chhupana; **Inheritance** = purani class ke features nayi class mein reuse karna (**IS-A**), jabki ek class ke andar doosri ka object rakhna **HAS-A** (Composition/Aggregation) hai; **Polymorphism** = ek hi naam, alag-alag kaam — compile-time par overloading aur run-time par `virtual` overriding.' }
      ]
    },
    {
      id: 't3',
      title: '3. C++ Classes, Access Specifiers, this Pointer and static Members',
      level: 1,
      blocks: [
        { t: 'p', text: 'In C++, a **class** is declared with the `class` keyword followed by the class name, a body enclosed in braces `{ ... }`, and a mandatory **trailing semicolon** (`;`). Omitting the semicolon after the closing brace of a class or struct definition is one of the most common syntax errors tested in beginner C++ questions. Member functions can either be defined **inside** the class body (making them implicitly `inline`) or declared inside and defined **outside** using the **scope resolution operator (`::`)**.' },
        { t: 'h', text: 'Access specifiers: private, protected, public — and class vs struct' },
        { t: 'p', text: 'C++ provides three access specifiers that control visibility of class members:' },
        { t: 'table', title: 'Visibility of C++ access specifiers', head: ['Specifier', 'Accessible inside same class?', 'Accessible in derived class?', 'Accessible from outside (`main`, non-friends)?'], rows: [
          ['`private`', 'Yes (and `friend`s)', '**No**', '**No**'],
          ['`protected`', 'Yes (and `friend`s)', '**Yes** (on derived objects)', '**No**'],
          ['`public`', 'Yes', '**Yes**', '**Yes**']
        ] },
        { t: 'callout', kind: 'exam', title: 'The #1 class vs struct exam question in C++', text: 'In C++, `class` and `struct` are nearly identical — BOTH can have member functions, constructors, destructors, access specifiers, and inheritance! The **only two differences** are defaults: (1) default **member access** is **`private`** in `class` and **`public`** in `struct`; (2) default **inheritance mode** is **`private`** for `class` and **`public`** for `struct`.' },
        { t: 'code', lang: 'cpp', title: 'Class definition, scope resolution (::), this pointer, and static members', code: '#include <iostream>\nusing namespace std;\n\nclass Student {\n    int roll;                  // private by default\n    double marks;\n    static int count;          // declaration only (shared across all objects)\n\npublic:\n    Student(int roll, double marks) {\n        this->roll = roll;     // resolves parameter shadowing\n        this->marks = marks;\n        ++count;\n    }\n    Student& addBonus(double b) {\n        this->marks += b;\n        return *this;          // enables method chaining\n    }\n    double getMarks() const {  // const member function: cannot modify non-mutable members\n        return marks;\n    }\n    static int getCount();     // declared inside, defined outside\n};\n\nint Student::count = 0;        // mandatory out-of-class definition (before C++17 inline static)\n\nint Student::getCount() {      // no "static" keyword repeated here; no "this" pointer!\n    return count;\n}' },
        { t: 'h', text: 'The `this` pointer' },
        { t: 'p', text: 'Whenever a **non-static** member function is called on an object (`s1.addBonus(5)`), the compiler secretly passes the memory address of the invoking object as a hidden first parameter named **`this`**. Inside a non-const member function of `class Student`, the type of `this` is **`Student* const`** — a constant pointer to `Student` (meaning you cannot reassign `this = &other;`, though you can modify `*this`). Inside a `const` member function, its type becomes **`const Student* const`**.' },
        { t: 'list', items: [
          '**Shadowing resolution:** When a parameter has the same name as a data member (`this->roll = roll;`), `this->` disambiguates the member.',
          '**Method chaining:** Returning `*this` by reference (`Student&`) lets callers chain calls like `s1.addBonus(2).addBonus(3);`.',
          '**Self-assignment guard:** In copy assignment `operator=`, `if (this == &other) return *this;` prevents destroying an object when assigning it to itself (`a = a;`).',
          '**Not available in `static` or `friend` functions:** Neither `static` member functions nor `friend` functions belong to a single object instance, so using `this` inside them is a **compile-time error**.'
        ] },
        { t: 'h', text: '`static` data members and `static` member functions' },
        { t: 'p', text: 'A **`static` data member** belongs to the **class itself**, not to any individual object. Exactly **one copy** exists in static memory and is shared by every object of that class — even when **zero objects** have been created! Because it is stored outside individual objects, **`sizeof(ClassName)` does NOT include `static` data members**. Prior to C++17 (`inline static`), every non-const static data member must be defined once outside the class (`int Student::count = 0;`) or the linker throws an undefined reference error. By default, static data members are zero-initialized.' },
        { t: 'p', text: 'A **`static` member function** can be invoked directly using the class name and scope resolution operator (`Student::getCount()`) without creating any object. It has **no `this` pointer**, cannot be declared `const` or `virtual`, and can **directly access only `static` data members and other `static` member functions** of the class.' },
        { t: 'h', text: '`const` member functions, `mutable`, and `sizeof` an empty class' },
        { t: 'p', text: 'Appending `const` after a member function\'s parameter list (`double getMarks() const`) promises that the method will not modify any regular data member of the object. A `const` object (`const Student s(1, 90);`) can **only** call `const` member functions. If a specific member (like a cache or access counter) must still be modifiable inside a `const` method, declare that member **`mutable`**.' },
        { t: 'callout', kind: 'trap', title: 'What is `sizeof` an empty class in C++?', text: 'In C++, `class Empty {};` has **`sizeof(Empty) == 1`** (never `0`!). The C++ standard requires every distinct object to have a unique memory address, so the compiler inserts 1 dummy byte. Similarly, a class containing only `static` data members and member functions still has size **1 byte** (member functions live in the code segment, not inside objects).' },
        { t: 'example', n: '3.1', level: 1, title: 'Computing `sizeof` a class with static members and methods', problem: 'Given `class Box { int x; static int y; void show() {} };` on a 32-bit/64-bit system where `sizeof(int) == 4`, what is `sizeof(Box)`?', recognise: 'Only non-static data members contribute to an object\'s memory layout (plus alignment padding and `vptr` if virtual).', method: 'Count non-static data members; exclude `static` variables and non-virtual member functions.', steps: [
          '`int x` is a non-static data member → contributes `4` bytes.',
          '`static int y` is stored once in static/global memory, NOT inside each `Box` object → contributes `0` bytes to `sizeof(Box)`.',
          '`void show()` is a non-virtual member function stored in the code segment → contributes `0` bytes to `sizeof(Box)`.',
          'No virtual functions exist, so there is no hidden `vptr`.'
        ], answer: '`sizeof(Box)` is **4 bytes**.', verify: 'If `int x` were removed, `Box` would have zero non-static data members and `sizeof(Box)` would become **1 byte** (empty-class rule).' },
        { t: 'example', n: '3.2', level: 2, title: 'Tracing a shared `static` counter across objects', problem: 'Suppose `class Counter { public: static int n; Counter() { ++n; } ~Counter() { --n; } }; int Counter::n = 0;`. Trace the value of `Counter::n` for: `Counter a; { Counter b, c; cout << Counter::n; } cout << Counter::n;`', recognise: '`static int n` is shared by all `Counter` objects; local objects `b` and `c` are destroyed at the closing brace `}`.', method: 'Update `n` at each constructor and destructor point.', steps: [
          '`Counter a;` constructs `a` → `n` becomes `1`.',
          'Inside the inner block `{ ... }`, `Counter b, c;` constructs `b` (`n = 2`) then `c` (`n = 3`).',
          'First `cout << Counter::n;` prints **`3`**.',
          'Leaving the inner block destroys `c` (`n = 2`) then `b` (`n = 1`).',
          'Second `cout << Counter::n;` prints **`1`**.'
        ], answer: 'Output is **`31`** (or `3` then `1`).', verify: 'Only `a` remains alive after the inner block ends, so `n == 1`.' },
        { t: 'hinglish', text: '**Hinglish recap:** C++ mein `class` ka default access `private` aur `struct` ka default `public` hota hai — bas yahi mukhya fark hai. `this` pointer current object ka address rakhta hai aur `static` functions mein nahi hota. `static` data member ki poori class mein sirf **ek hi copy** hoti hai, jo `sizeof(Class)` mein count nahi hoti. Khali class (`class E {};`) ka `sizeof` hamesha **1 byte** hota hai, 0 nahi!' }
      ]
    },
    {
      id: 't4',
      title: '4. Constructors & Destructors: types, shallow vs deep copy, initializer lists and call order',
      level: 2,
      blocks: [
        { t: 'p', text: 'A **constructor** is a special member function automatically invoked whenever an object is created, ensuring the object starts in a valid state. Its name is identical to the class name, it has **no return type** (not even `void`), it is usually `public`, it can be **overloaded**, it **cannot be `virtual`** or `static`, and it is **not inherited** by derived classes (though C++11 allows explicit `using Base::Base;`).' },
        { t: 'h', text: 'Types of constructors in C++' },
        { t: 'list', items: [
          '**Default constructor:** Takes **zero arguments** (or has default values for *all* parameters, e.g., `Point(int x = 0, int y = 0)`). If you declare *no* constructors at all, the compiler synthesizes an implicit default constructor. **Trap:** the moment you write *any* parameterised constructor, the compiler stops generating the implicit default constructor — calling `Box b;` then becomes a compile error unless you also provide `Box() = default;`!',
          '**Parameterised constructor:** Accepts one or more arguments to initialize data members with custom values (`Box(int l, int w)`).',
          '**Copy constructor:** Initializes a new object as a copy of an existing object of the same class. Exact signature: **`ClassName(const ClassName& other)`**. Why MUST the parameter be passed by **reference (`&`)**? If it were passed by value (`ClassName(ClassName other)`), passing the argument itself would invoke the copy constructor again, causing **infinite recursion** (a compile-time error in C++).',
          '**When is the copy constructor invoked?** In three classic situations: (1) direct/copy initialization `Box b2 = b1;` or `Box b2(b1);` (note: `b2 = b1;` when `b2` already exists calls the *copy assignment operator*, NOT the copy constructor!), (2) passing an object **by value** to a function, and (3) returning an object **by value** from a function (subject to RVO/copy elision).'
        ] },
        { t: 'h', text: 'Shallow copy vs Deep copy (and the Rule of Three)' },
        { t: 'p', text: 'If you do not write a copy constructor, C++ generates a default copy constructor that performs a **memberwise (shallow) copy**. For plain integers or `std::string`, shallow copy works fine. However, if a class owns a **raw pointer to heap memory** (`int* ptr = new int(10);`), a shallow copy copies only the *pointer address*, so both `obj1.ptr` and `obj2.ptr` point to the **exact same heap block**! Modifying `obj2` silently mutates `obj1`, and when both objects go out of scope, the destructor executes `delete ptr;` twice on the same address — causing a **double-free crash (undefined behaviour)**.' },
        { t: 'p', text: 'A **deep copy** allocates a brand-new heap block in the copy constructor and copies the pointed-to *contents*, so each object owns an independent resource. This gives rise to the **Rule of Three**: if a class requires a custom **Destructor**, it almost certainly also requires a custom **Copy Constructor** and **Copy Assignment Operator (`operator=`)** (extended to the **Rule of Five** in C++11 with move constructor and move assignment).' },
        { t: 'code', lang: 'cpp', title: 'Deep copy constructor vs shallow copy, plus member initializer list', code: '#include <iostream>\nusing namespace std;\n\nclass Buffer {\n    const int id;          // MUST be initialized in initializer list\n    int* data;\npublic:\n    // Parameterised constructor using member initializer list\n    Buffer(int i, int val) : id(i), data(new int(val)) {}\n\n    // Deep copy constructor (allocates fresh heap memory)\n    Buffer(const Buffer& other) : id(other.id), data(new int(*other.data)) {}\n\n    // Destructor (frees owned heap memory)\n    ~Buffer() {\n        delete data;\n    }\n    void set(int v) { *data = v; }\n    int get() const { return *data; }\n};' },
        { t: 'h', text: 'Constructor initializer list (and its classic exam trap)' },
        { t: 'p', text: 'A **member initializer list** (`ClassName(int a, int b) : x(a), y(b) {}`) initializes data members *directly* before the constructor body runs, avoiding default-construction followed by assignment. An initializer list is **mandatory** in four situations: (1) **`const` data members**, (2) **reference (`&`) data members**, (3) **member objects** whose class lacks a default constructor, and (4) calling a **parameterised base-class constructor**.' },
        { t: 'callout', kind: 'trap', title: 'Initializer list order trap!', text: 'Data members are ALWAYS initialized in the **order they are declared in the class**, NEVER in the order they appear in the initializer list! If a class declares `int a; int b;` and writes `Foo(int v) : b(v), a(b + 1) {}`, `a` is initialized **first** using the uninitialized garbage value of `b`!' },
        { t: 'h', text: 'Destructors and exact construction/destruction order' },
        { t: 'p', text: 'A **destructor** has the class name prefixed by a tilde (**`~ClassName()`**). It takes **no parameters**, has **no return type**, **cannot be overloaded** (a class has at most one destructor), and **can (and should for polymorphic bases) be `virtual`**. It runs automatically when a stack object exits scope, when `delete` is called on a heap object, or when the program terminates for static/global objects.' },
        { t: 'svg', svg: ctorOrderSvg, title: 'Constructor and Destructor Execution Order in C++', caption: 'Construction always builds from the foundation upward (Base -> Members -> Derived); destruction tears down in exact reverse order (Derived -> Members -> Base).' },
        { t: 'example', n: '4.1', level: 2, title: 'Tracing constructor and destructor order in multilevel inheritance', problem: 'Classes `A`, `B : public A`, and `C : public B` each print their name in their constructor (e.g., `"A "`) and `"~A "` in their destructor. What does `{ C obj; }` print?', recognise: 'Multilevel inheritance construction runs Base → Intermediate → Derived; destruction runs in exact reverse.', method: 'List constructor calls top-down, then reverse the list for destructors when `obj` leaves the block `{ ... }`.', steps: [
          'Creating `C obj;` first invokes `A()` → prints `A `.',
          'Next invokes `B()` → prints `B `.',
          'Finally invokes `C()` → prints `C `.',
          'At `}`, `obj` goes out of scope: `~C()` runs → prints `~C `, then `~B()` → prints `~B `, then `~A()` → prints `~A `.'
        ], answer: '`A B C ~C ~B ~A`', verify: 'Destructors are the exact mirror image of constructors (LIFO / stack order).' },
        { t: 'example', n: '4.2', level: 2, title: 'Copy constructor vs Copy assignment operator', problem: 'Given `Point p1(1, 2); Point p2 = p1; Point p3; p3 = p1;`, which lines invoke the copy constructor and which invoke the copy assignment operator?', recognise: 'Creating a *new* object from an existing one uses the copy constructor; overwriting an *already-constructed* object uses `operator=`.', method: 'Check whether each target variable is being declared for the first time.', steps: [
          '`Point p1(1, 2);` → parameterised constructor.',
          '`Point p2 = p1;` → `p2` is being newly created, so despite the `=` symbol, this calls the **copy constructor**!',
          '`Point p3;` → default constructor.',
          '`p3 = p1;` → `p3` already exists, so this calls the **copy assignment operator (`operator=`)**.'
        ], answer: 'Copy constructor: `Point p2 = p1;`. Copy assignment: `p3 = p1;`.', verify: 'The `=` sign inside a declaration is *copy initialization* (copy constructor), not assignment.' },
        { t: 'example', n: '4.3', level: 3, title: 'Member declaration order vs initializer list order', problem: 'What is printed by `class Demo { int x; int y; public: Demo(int v) : y(v), x(10) { cout << x << "," << y; } };` vs `class Bad { int x; int y; public: Bad(int v) : y(v), x(y) {} };`?', recognise: 'Members initialize strictly in class declaration order (`x` before `y`), ignoring initializer-list order.', method: 'Trace `x` first, then `y`.', steps: [
          'In `Demo(5)`, `x` is initialized first to `10` (independent of `y`), then `y` is initialized to `5` → prints **`10,5`** safely.',
          'In `Bad(5)`, `x` is initialized first using `y`, which has NOT been initialized yet → `x` receives an indeterminate (garbage) value (undefined behaviour), even though `y(v)` was written to the left of `x(y)`!'
        ], answer: '`Demo(5)` prints `10,5`; `Bad(5)` has undefined behaviour because `x` reads uninitialized `y`.', verify: 'Always write initializer lists in the exact same order as member declarations in the class.' },
        { t: 'hinglish', text: '**Hinglish recap:** Constructor ka naam class jaisa hota hai aur return type nahi hota. Agar tumne ek bhi parameterised constructor likh diya, toh compiler default constructor banana band kar deta hai. Copy constructor `Class(const Class&)` mein reference (`&`) zaroori hai warna infinite recursion ho jaayega. Raw pointer hone par **deep copy** karo warna double-free crash hoga. Order yaad rakho: Constructor **Base → Derived**, Destructor **Derived → Base** (ulta)!' }
      ]
    },
    {
      id: 't5',
      title: '5. friend Functions & Classes, inline Functions, Default Arguments and Function Overloading',
      level: 2,
      blocks: [
        { t: 'p', text: 'C++ extends C functions with four powerful mechanisms heavily tested in STET and BPSC TRE: **`friend` functions and classes** (controlled access across encapsulation boundaries), **`inline` functions** (zero-overhead small functions), **default arguments**, and **function overloading** (compile-time polymorphism).' },
        { t: 'h', text: '`friend` functions and `friend` classes' },
        { t: 'p', text: 'A **`friend` function** is a non-member function granted special permission by a class to access its **`private`** and **`protected`** members. Similarly, declaring `friend class B;` inside `class A` allows every member function of `B` to access the `private` and `protected` members of `A`. Friends are indispensable when a single operation needs private access to two different classes simultaneously (e.g., multiplying a `Matrix` by a `Vector`) or when overloading stream operators (`<<`, `>>`).' },
        { t: 'callout', kind: 'exam', title: 'Five golden properties of `friend` (memorise for MCQs!)', text: '(1) **Not a member:** A `friend` function is NOT in the scope of the class and has **no `this` pointer** — it must receive objects as parameters (`obj.x`). (2) **Placement-independent:** Placing `friend` under `private:`, `protected:`, or `public:` makes **zero difference**. (3) **Not symmetric (mutual):** If `A` declares `B` as a friend, `B` can read `A`\'s privates, but `A` CANNOT read `B`\'s privates unless `B` also befriends `A`. (4) **Not transitive:** If `A` befriends `B` and `B` befriends `C`, `C` is NOT a friend of `A`. (5) **Not inherited:** A friend of `Base` is NOT automatically a friend of `Derived`.' },
        { t: 'code', lang: 'cpp', title: 'friend function accessing private members of two classes', code: '#include <iostream>\nusing namespace std;\n\nclass B; // forward declaration\n\nclass A {\n    int x;\npublic:\n    A(int v) : x(v) {}\n    friend int sum(const A&, const B&); // access specifier does not matter\n};\n\nclass B {\n    int y;\npublic:\n    B(int v) : y(v) {}\n    friend int sum(const A&, const B&);\n};\n\nint sum(const A& a, const B& b) {       // regular non-member function (no "friend" here)\n    return a.x + b.y;\n}' },
        { t: 'h', text: '`inline` functions vs `#define` macros' },
        { t: 'p', text: 'Marking a small function **`inline`** requests the compiler to substitute the function\'s body directly at each call site instead of performing a regular stack-frame call and return. This removes function-call overhead for tiny hot functions. Crucially, `inline` is a **request, not a binding command**: the compiler may ignore it if the function is recursive, contains loops/static variables, is too large, or is called via a function pointer. Excessive inlining increases executable size (**code bloat**).' },
        { t: 'table', title: 'inline functions vs preprocessor #define macros', head: ['Feature', '`inline` function', '`#define` macro'], rows: [
          ['Processed by', 'C++ **Compiler**', '**Preprocessor** (pure text substitution)'],
          ['Type checking', 'Full compile-time type safety', 'None'],
          ['Side-effect bug (`SQ(x++)`)', 'Evaluates argument **once** (safe)', 'Evaluates argument **twice** (bug!)'],
          ['Scope & access', 'Follows C++ scoping; can be a class member', 'Global until `#undef`; ignores class scope']
        ] },
        { t: 'h', text: 'Default arguments' },
        { t: 'p', text: 'A function can specify **default values** for parameters (`double interest(double p, int t = 1, double r = 5.0);`). The strict **right-to-left rule** applies: once a parameter has a default value, **every parameter to its right MUST also have a default value**. Thus `void f(int a = 1, int b)` is a **compile error**, whereas `void f(int a, int b = 2)` is valid. If a function has both a declaration (prototype) and a definition, put the default arguments in the **declaration only** (repeating them in the definition is a compile error).' },
        { t: 'h', text: 'Function overloading: rules, resolution and ambiguity' },
        { t: 'p', text: '**Function overloading** lets multiple functions share the same name in the same scope provided their **parameter lists (signatures)** differ in at least one of: (1) **number of parameters**, (2) **data types of parameters**, or (3) **order of parameter types**. **Critical exam rule:** functions that differ **ONLY in return type** (`int f(int)` and `double f(int)`) CANNOT be overloaded — the compiler rejects them as a redefinition error because a caller can ignore a return value (`f(5);`).' },
        { t: 'p', text: 'When resolving an overloaded call, the compiler follows a strict priority ladder: (1) **Exact match** (including trivial conversions like `T` to `const T`), (2) **Integral/floating promotions** (`char`/`short`/`bool` → `int`, `float` → `double`), (3) **Standard conversions** (`int` → `double`, `int` → `long`), (4) **User-defined conversions** (converting constructors / conversion operators). If two overloads tie at the same level, the compiler reports an **ambiguity error**.' },
        { t: 'example', n: '5.1', level: 2, title: 'Spotting function overloading ambiguity traps', problem: 'Which of the following calls cause a compile-time ambiguity error? (a) `void g(int); void g(int, int = 0);` called as `g(5);` (b) `void h(float); void h(double);` called as `h(3.5);` (c) `void k(float); void k(long);` called as `k(3.5);`', recognise: 'Check exact match first, then check whether two candidates tie at standard conversion or default-argument match.', method: 'Evaluate each call against every overload.', steps: [
          '(a) `g(5)` matches `g(int)` AND `g(int, int = 0)` equally well → **Ambiguity error!**',
          '(b) The literal `3.5` has type `double` in C++ (not `float`; `3.5f` is `float`). So `h(double)` is an **exact match** → **Valid** (calls `h(double)`).',
          '(c) `3.5` is `double`; converting `double → float` and `double → long` are both standard conversions of equal rank → **Ambiguity error!**'
        ], answer: '(a) Ambiguous, (b) Valid (calls `h(double)`), (c) Ambiguous.', verify: 'In C++, unsuffixed decimal literals like `3.5` are always `double`.' },
        { t: 'callout', kind: 'mistake', title: 'Four things that do NOT create a distinct overload', text: 'You CANNOT overload based solely on: (1) **return type** (`int f(int)` vs `double f(int)`), (2) **top-level `const`** on pass-by-value parameters (`void f(int)` vs `void f(const int)` are identical!), (3) **typedef/using aliases** (`int` vs `int32_t` on 32-bit int), or (4) **default arguments** alone (`void f(int)` vs `void f(int, int = 1)` compiles, then fails ambiguously on `f(1)`).' },
        { t: 'hinglish', text: '**Hinglish recap:** `friend` ke 3 golden rules rat lo: **not inherited, not transitive, not symmetric** (dost ka beta ya dost ka dost tumhara dost nahi hota!). Default arguments hamesha **right se left** diye jaate hain. Function overloading mein sirf **return type** badalne se overload nahi hota — parameters ki sankhya, type ya order alag hona chahiye.' }
      ]
    },
    {
      id: 't6',
      title: '6. Operator Overloading: syntax, member vs friend, non-overloadable operators and examples',
      level: 2,
      blocks: [
        { t: 'p', text: '**Operator overloading** is a form of **compile-time polymorphism** that gives user-defined types (classes and structs) natural, intuitive operator syntax — allowing expressions like `c3 = c1 + c2;` for `Complex` numbers or `cout << obj;` for printing. Under the hood, an overloaded operator is simply a function whose name is the keyword **`operator`** followed by the operator symbol (e.g., `operator+`, `operator++`, `operator==`).' },
        { t: 'h', text: 'Strict rules of operator overloading' },
        { t: 'list', items: [
          '**Only existing C++ operators** can be overloaded — you cannot invent new symbols like `**` or `@`.',
          '**Precedence, associativity, and arity (operand count) CANNOT be changed:** `+` remains binary and lower precedence than `*`.',
          '**At least one operand must be a user-defined type** (`class`, `struct`, or `enum`) — you cannot redefine `int + int`.',
          '**No default arguments** are allowed in operator functions (except `operator()`).'
        ] },
        { t: 'callout', kind: 'exam', title: 'Operators that CANNOT be overloaded (guaranteed MCQ!)', text: 'Memorise the classic five non-overloadable C++ operators: **`::`** (scope resolution), **`.`** (member access / dot), **`.*`** (pointer-to-member access), **`?:`** (ternary conditional), and **`sizeof`** (plus `typeid` and `alignof`). All other operators — including `new`, `delete`, `[]`, `()`, `->`, and `,` — CAN be overloaded!' },
        { t: 'h', text: 'Member vs `friend` (non-member) operator functions' },
        { t: 'p', text: 'Most operators can be overloaded either as a **member function** (where the left-hand operand is implicitly `*this`) or as a **`friend` / non-member function** (where every operand is passed explicitly as a parameter). Count the arguments carefully:' },
        { t: 'table', title: 'Parameter counts for member vs friend operator functions', head: ['Operator kind', 'As Member function', 'As `friend` (non-member) function', 'Call translation'], rows: [
          ['Unary prefix (e.g., `-a`, `++a`)', '**0 parameters** (`operator-()`)', '**1 parameter** (`operator-(A&)`)', '`a.operator-()` or `operator-(a)`'],
          ['Unary postfix (e.g., `a++`, `a--`)', '**1 dummy `int`** (`operator++(int)`)', '**2 params** (`operator++(A&, int)`)', '`a.operator++(0)`'],
          ['Binary (e.g., `a + b`, `a == b`)', '**1 parameter** (`operator+(const A&)`)', '**2 params** (`operator+(const A&, const A&)`)', '`a.operator+(b)` or `operator+(a, b)`']
        ] },
        { t: 'p', text: 'When is a **`friend` (non-member)** operator **mandatory**? Whenever the **left-hand operand** is NOT an object of your class! Two classic cases: (1) stream insertion `cout << obj` and extraction `cin >> obj` (left operand is `ostream`/`istream`, which you cannot modify), and (2) commutative scalar arithmetic like `5 + c1` (left operand is `int`). Conversely, four operators **MUST be non-static member functions** (never friends): **`=`** (assignment), **`[]`** (subscript), **`()`** (function call), and **`->`** (member pointer arrow).' },
        { t: 'code', lang: 'cpp', title: 'Overloading binary +, unary prefix/postfix ++, and stream << for Complex', code: '#include <iostream>\nusing namespace std;\n\nclass Complex {\n    double re, im;\npublic:\n    Complex(double r = 0, double i = 0) : re(r), im(i) {}\n\n    // Binary + as member function (1 explicit parameter)\n    Complex operator+(const Complex& rhs) const {\n        return Complex(re + rhs.re, im + rhs.im);\n    }\n    // Prefix ++c : increments first, returns reference to *this\n    Complex& operator++() {\n        ++re; ++im;\n        return *this;\n    }\n    // Postfix c++ : dummy int parameter; returns old copy by value\n    Complex operator++(int) {\n        Complex old = *this;\n        ++re; ++im;\n        return old;\n    }\n    // Stream insertion << MUST be a friend (left operand is ostream&)\n    friend ostream& operator<<(ostream& os, const Complex& c) {\n        os << c.re << " + " << c.im << "i";\n        return os;\n    }\n};' },
        { t: 'example', n: '6.1', level: 2, title: 'Tracing prefix vs postfix `operator++`', problem: 'Using the `Complex` class above, trace `Complex a(2, 3); Complex b = a++; Complex c = ++a;`. What are the `(re, im)` values of `a`, `b`, and `c`?', recognise: 'Postfix `a++` calls `operator++(int)` and returns the *old* value; prefix `++a` calls `operator++()` and returns the *updated* value.', method: 'Evaluate line by line.', steps: [
          '`a` starts at `(2, 3)`.',
          '`Complex b = a++;` calls `a.operator++(0)`: saves `old = (2, 3)`, increments `a` to `(3, 4)`, returns `(2, 3)` → `b` is **`(2, 3)`**, `a` is now **`(3, 4)`**.',
          '`Complex c = ++a;` calls `a.operator++()`: increments `a` to `(4, 5)`, returns `*this` → `c` is **`(4, 5)`**, `a` is **`(4, 5)`**.'
        ], answer: '`a = (4, 5)`, `b = (2, 3)`, `c = (4, 5)`.', verify: 'Notice prefix `++a` avoids creating a temporary copy, which is why STL guidelines prefer `++it` over `it++` for iterators.' },
        { t: 'example', n: '6.2', level: 1, title: 'Spotting legal vs illegal operator overloads', problem: 'Which of the following operators CANNOT be overloaded in C++: (1) `sizeof`, (2) `new`, (3) `?:`, (4) `[]`, (5) `::`, (6) `->`, (7) `.*`?', recognise: 'Check against the 5 forbidden operators: `::`, `.`, `.*`, `?:`, `sizeof`.', method: 'Classify each item directly.', steps: [
          'Forbidden (cannot be overloaded): **`sizeof`** (1), **`?:`** (3), **`::`** (5), **`.*`** (7).',
          'Allowed: **`new`** (2), **`[]`** (4, must be member), **`->`** (6, must be member).'
        ], answer: 'Cannot be overloaded: `sizeof`, `?:`, `::`, and `.*`.', verify: 'Remember the mnemonic: **Dot, Dot-Star, Scope, Sizeof, Question-Colon** (`.`, `.*`, `::`, `sizeof`, `?:`).' },
        { t: 'callout', kind: 'shortcut', title: '5-second mnemonic for non-overloadable operators', text: 'Remember **"S-S-D-D-T"**: **S**cope (`::`), **S**izeof (`sizeof`), **D**ot (`.`), **D**ot-star (`.*`), **T**ernary (`?:`). And for **member-only** operators, remember **`= [] () ->`** (the four access/assignment brackets and arrows).' },
        { t: 'hinglish', text: '**Hinglish recap:** Operator overloading compile-time polymorphism hai. Paanch operators kabhi overload nahi ho sakte: **`::`, `.`, `.*`, `?:`, `sizeof`**. Member unary operator mein **0** aur binary mein **1** parameter hota hai; `friend` unary mein **1** aur binary mein **2** hote hain. Postfix `++` aur `--` ko prefix se alag pehchanne ke liye ek dummy **`int`** parameter lagaya jaata hai. `<<` aur `>>` hamesha `friend` bante hain.' }
      ]
    },
    {
      id: 't7',
      title: '7. Inheritance in C++: 5 types, visibility modes, Diamond Problem and virtual base classes',
      level: 2,
      blocks: [
        { t: 'p', text: 'Inheritance allows a derived class to reuse and specialize a base class using the syntax `class Derived : <visibility_mode> Base { ... };`. If `<visibility_mode>` is omitted, C++ defaults to **`private`** for a `class` and **`public`** for a `struct`. C++ supports **five structural types of inheritance**, and — unlike Java — directly supports **multiple inheritance** of classes.' },
        { t: 'svg', svg: inheritSvg, title: 'Five Inheritance Types and the Diamond Problem Fix', caption: 'Single, Multilevel, Multiple, Hierarchical and Hybrid inheritance; virtual public A merges the duplicate A subobjects in diamond inheritance.' },
        { t: 'h', text: 'The five types of inheritance in C++' },
        { t: 'list', items: [
          '**1. Single inheritance:** One derived class inherits from one base class (`A → B`).',
          '**2. Multilevel inheritance:** A chain of inheritance where a derived class becomes the base for another class (`A → B → C`).',
          '**3. Multiple inheritance:** One derived class inherits directly from two or more base classes (`A, B → C`, written `class C : public A, public B`).',
          '**4. Hierarchical inheritance:** Multiple derived classes inherit from a single common base class (`A → B` and `A → C`).',
          '**5. Hybrid (multipath) inheritance:** A combination of two or more types — most famously combining hierarchical and multiple inheritance into a **diamond shape** (`A → B`, `A → C`, and `B, C → D`).'
        ] },
        { t: 'h', text: 'Visibility modes: `public`, `protected` and `private` inheritance' },
        { t: 'p', text: 'The **visibility mode** controls how the `public` and `protected` members of the base class appear inside the derived class. **Crucial rule:** `private` members of a base class are **NEVER directly accessible** inside the derived class under *any* inheritance mode (though they still exist in the derived object\'s memory layout and are accessed via the base class\'s public/protected methods).' },
        { t: 'table', title: 'C++ Inheritance Visibility Mode Matrix', head: ['Base class member', '`public` inheritance', '`protected` inheritance', '`private` inheritance'], rows: [
          ['`public`', 'Becomes **`public`**', 'Becomes **`protected`**', 'Becomes **`private`**'],
          ['`protected`', 'Becomes **`protected`**', 'Becomes **`protected`**', 'Becomes **`private`**'],
          ['`private`', 'Not directly accessible', 'Not directly accessible', 'Not directly accessible']
        ] },
        { t: 'callout', kind: 'shortcut', title: 'The "Minimum-Access" rule for visibility modes', text: 'Think of `public > protected > private` as an openness scale. Inherited visibility is simply **`min(base_member_access, inheritance_mode)`** (for `public` and `protected` base members). For example, `public` base member under `protected` inheritance → `min(public, protected) = protected`; `protected` under `private` → `private`!' },
        { t: 'h', text: 'The Diamond Problem and Virtual Base Classes' },
        { t: 'p', text: 'In diamond (multipath) inheritance (`B` and `C` both inherit from `A`, and `D` inherits from both `B` and `C`), an object of `D` contains **two separate subobjects of `A`** — one via `B` and one via `C`. This causes two problems: (1) wasted duplicate memory, and (2) **compile-time ambiguity** when accessing any member of `A` (`d.x` is ambiguous between `B::x` and `C::x`).' },
        { t: 'p', text: 'C++ solves the Diamond Problem with **virtual inheritance (virtual base classes)**: both `B` and `C` inherit from `A` using the `virtual` keyword (`class B : virtual public A`, `class C : virtual public A`). The compiler ensures `D` contains **only one shared copy of `A`**. **Crucial constructor rule:** in virtual inheritance, the **most-derived class (`D`)** is directly responsible for calling the **virtual base class (`A`) constructor** first, and the calls to `A()` inside `B` and `C` are ignored when constructing a `D` object!' },
        { t: 'code', lang: 'cpp', title: 'Solving the Diamond Problem with virtual base classes', code: '#include <iostream>\nusing namespace std;\n\nclass A {\npublic:\n    int x;\n    A(int v = 0) : x(v) { cout << "A(" << v << ") "; }\n};\nclass B : virtual public A { public: B() : A(1) { cout << "B "; } };\nclass C : virtual public A { public: C() : A(2) { cout << "C "; } };\nclass D : public B, public C {\npublic:\n    D() : A(99), B(), C() { cout << "D "; } // D directly initializes virtual base A!\n};\n\nint main() {\n    D obj;                 // Output: A(99) B C D\n    cout << obj.x;         // Unambiguous! Prints 99\n}' },
        { t: 'example', n: '7.1', level: 1, title: 'Visibility mode lookup across two levels of inheritance', problem: 'Given `class Base { public: int p; protected: int q; private: int r; };`, `class Mid : protected Base {};`, and `class Leaf : public Mid {};`, what is the accessibility of `p`, `q`, and `r` inside `Leaf` and inside `main()`?', recognise: 'Apply the visibility matrix step by step from `Base → Mid`, then `Mid → Leaf`.', method: 'Use `min(member, mode)` at each inheritance hop.', steps: [
          'In `Mid` (`protected` inheritance from `Base`): `p` (`public`) becomes **`protected`**; `q` (`protected`) stays **`protected`**; `r` (`private`) is **inaccessible**.',
          'In `Leaf` (`public` inheritance from `Mid`): `p` and `q` remain **`protected`** — so member functions of `Leaf` CAN access `p` and `q`, while `r` remains inaccessible.',
          'In `main()` (outside the hierarchy): `protected` members cannot be accessed via an object, so `leafObj.p`, `leafObj.q`, and `leafObj.r` are ALL **compile errors**.'
        ], answer: 'Inside `Leaf`: `p` and `q` are `protected` (accessible); `r` is inaccessible. Inside `main()`: none of `p`, `q`, `r` is accessible.', verify: 'Once a member drops to `protected` (or `private`), a later `public` inheritance can never widen it back to `public`.' },
        { t: 'example', n: '7.2', level: 2, title: 'Multiple inheritance constructor order and ambiguity', problem: 'Given `class X { public: X() { cout << "X"; } void f() { cout << "Xf"; } };`, `class Y { public: Y() { cout << "Y"; } void f() { cout << "Yf"; } };`, and `class Z : public Y, public X { public: Z() { cout << "Z"; } };`. What does `Z z;` print, and how do you call `X`\'s `f()`?', recognise: 'Multiple base classes are constructed in the **left-to-right order listed in the class header** (`public Y, public X`), regardless of initializer-list order.', method: 'Trace base list left-to-right, then `Z`, and use scope resolution for `f()`.', steps: [
          'Header lists `public Y, public X` → `Y()` runs first (`Y`), then `X()` (`X`), then `Z()` (`Z`) → prints **`YXZ`**.',
          'Calling `z.f()` directly is a **compile-time ambiguity error** because both `X` and `Y` define `f()`.',
          'Disambiguate with scope resolution: **`z.X::f();`** prints `Xf`.'
        ], answer: '`Z z;` prints **`YXZ`**; call `X`\'s method via **`z.X::f()`**.', verify: 'Virtual base classes (if any) always run before non-virtual base classes, then non-virtual bases run left-to-right.' },
        { t: 'hinglish', text: '**Hinglish recap:** Inheritance ke 5 types hain: Single, Multilevel, Multiple, Hierarchical, Hybrid. Visibility mode mein bas `min(base, mode)` lagao — `private` members kabhi directly inherit hokar accessible nahi hote. Diamond problem mein `D` ke paas `A` ki 2 copies aa jaati hain; isko **`virtual public A`** lagakar theek karte hain taaki sirf 1 shared copy bane aur `D` seedha `A` ka constructor chalaye.' }
      ]
    },
    {
      id: 't8',
      title: '8. Run-time Polymorphism: virtual functions, vtable/vptr, abstract classes and virtual destructors',
      level: 3,
      blocks: [
        { t: 'p', text: 'In C++, a **base-class pointer (`Base*`)** or **base-class reference (`Base&`)** can legally point to or refer to an object of any publicly derived class (`Base* ptr = new Derived();`). This is called **upcasting**. However, if you call a **non-virtual** member function through `ptr->show()`, C++ uses **static (early) binding** based solely on the pointer\'s declared type (`Base*`) and invokes `Base::show()` — completely ignoring the `Derived` override!' },
        { t: 'p', text: 'To achieve **run-time polymorphism (dynamic / late binding)**, declare the base class function **`virtual`**. Now `ptr->show()` inspects the **actual runtime object** at `*ptr` and dispatches to `Derived::show()`. Note that once a function is `virtual` in a base class, it automatically stays `virtual` in all derived classes (even if the `virtual` keyword is omitted there). In modern C++ (C++11+), always mark overriding methods with **`override`** so the compiler catches accidental signature mismatches, and use **`final`** to prevent further overriding or inheritance.' },
        { t: 'h', text: 'How C++ implements dynamic dispatch: `vtable` and `vptr`' },
        { t: 'p', text: 'Every class that declares or inherits at least one `virtual` function gets a hidden static lookup table created by the compiler called the **`vtable` (virtual method table)** — **one `vtable` per polymorphic class** (NOT one per object). Each slot in the `vtable` stores a function pointer to the most-derived version of a virtual function for that class. In turn, every **object** of a polymorphic class receives a hidden pointer member called the **`vptr` (virtual pointer)** — **one `vptr` per object** — initialized by the constructor to point to its class\'s `vtable`.' },
        { t: 'svg', svg: vtableSvg, title: 'vptr and vtable Memory Layout for Dynamic Dispatch', caption: 'When ptr->show() runs, the CPU reads objD.vptr -> Derived vtable -> &Derived::show(). Adding a virtual function increases sizeof(object) by one pointer size (typically 8 bytes on 64-bit systems).' },
        { t: 'callout', kind: 'trap', title: 'Object Slicing — why run-time polymorphism needs pointers or references!', text: 'If you copy a `Derived` object **by value** into a `Base` variable (`Base b = d;`), the extra `Derived` data members and `Derived` `vptr` are **sliced off**! Calling `b.show()` will ALWAYS call `Base::show()`, even if `show()` is `virtual`. Dynamic dispatch ONLY works through a **pointer (`Base*`)** or **reference (`Base&`)**.' },
        { t: 'h', text: 'Pure virtual functions and Abstract classes' },
        { t: 'p', text: 'A **pure virtual function** is a virtual function assigned `= 0` in the base class: **`virtual double area() const = 0;`**. Any class containing **at least one pure virtual function** automatically becomes an **abstract class**.' },
        { t: 'list', items: [
          '**Cannot be instantiated:** Writing `Shape s;` is a compile-time error.',
          '**Pointers and references ARE allowed:** `Shape* s = new Circle(5);` is completely valid and is the core pattern for polymorphic interfaces.',
          '**Can have constructors, data members, and normal methods:** Unlike a pure Java interface, a C++ abstract class can hold state and concrete helper functions.',
          '**Derived class requirement:** A derived class remains abstract itself unless it overrides **every** inherited pure virtual function.'
        ] },
        { t: 'h', text: 'Virtual destructors (and why constructors CANNOT be virtual)' },
        { t: 'p', text: 'Whenever a base class has virtual functions and derived objects may be deleted through a base pointer (`Base* p = new Derived(); delete p;`), the **base class destructor MUST be declared `virtual`** (`virtual ~Base() {}`). If `~Base()` is non-virtual, `delete p;` uses static binding and calls **only `~Base()`** — skipping `~Derived()`, leaking any resources owned by `Derived`, and triggering **undefined behaviour**! With `virtual ~Base()`, `delete p;` dynamically dispatches to `~Derived()` first, which then automatically invokes `~Base()`.' },
        { t: 'p', text: 'Conversely, **a constructor CANNOT be `virtual`** because the `vptr` is only set up *inside* the constructor; before the constructor runs, there is no valid object or `vtable` to dispatch on.' },
        { t: 'code', lang: 'cpp', title: 'Abstract class, virtual override, and virtual destructor', code: '#include <iostream>\nusing namespace std;\n\nclass Shape {\npublic:\n    virtual double area() const = 0;       // pure virtual -> Shape is abstract\n    virtual ~Shape() { cout << "~Shape "; }// virtual destructor prevents leaks\n};\n\nclass Rect : public Shape {\n    double w, h;\npublic:\n    Rect(double w, double h) : w(w), h(h) {}\n    double area() const override { return w * h; }\n    ~Rect() override { cout << "~Rect "; }\n};\n\nint main() {\n    Shape* s = new Rect(4, 5);\n    cout << s->area() << " ";              // dynamic dispatch -> 20\n    delete s;                              // Output: 20 ~Rect ~Shape\n}' },
        { t: 'example', n: '8.1', level: 2, title: 'Virtual vs non-virtual dispatch through a base pointer', problem: 'Given `class Base { public: void f() { cout << "Bf "; } virtual void g() { cout << "Bg "; } };` and `class Der : public Base { public: void f() { cout << "Df "; } void g() override { cout << "Dg "; } };`, what does `Der d; Base* p = &d; p->f(); p->g();` print?', recognise: '`f()` is non-virtual (static binding → pointer type `Base*`); `g()` is `virtual` (dynamic binding → object type `Der`).', method: 'Evaluate each call separately.', steps: [
          '`p->f()`: `f()` is NOT virtual → bound at compile time to `Base::f()` → prints **`Bf `**.',
          '`p->g()`: `g()` IS virtual → bound at run time via `d`\'s `vptr` to `Der::g()` → prints **`Dg `**.'
        ], answer: '**`Bf Dg`**', verify: 'Even if `Base& r = d;`, `r.f()` prints `Bf` and `r.g()` prints `Dg`.' },
        { t: 'example', n: '8.2', level: 3, title: 'Effect of missing `virtual` on a base destructor', problem: 'In `class Base { public: ~Base() { cout << "~B "; } }; class Der : public Base { public: ~Der() { cout << "~D "; } };`, compare the output of `Base* p = new Der(); delete p;` when `~Base()` is non-virtual vs `virtual`.', recognise: '`delete p;` through a `Base*` calls `~Der()` only if `~Base()` is `virtual`.', method: 'Trace static vs dynamic binding on `delete p;`.', steps: [
          'When `~Base()` is **non-virtual**: `delete p;` statically binds to `~Base()` only → `~Der()` is skipped (undefined behaviour / resource leak). Typical output: **`~B`** only.',
          'When `~Base()` is **`virtual`**: `delete p;` dynamically dispatches to `~Der()`, then chains to `~Base()` → output: **`~D ~B`**.'
        ], answer: 'Non-virtual: `~B` only (leak/UB). Virtual: **`~D ~B`** (clean full destruction).', verify: 'Rule of thumb: any class intended for polymorphic deletion MUST have a `virtual` destructor.' },
        { t: 'example', n: '8.3', level: 2, title: 'Object slicing with pass-by-value vs pass-by-reference', problem: '`Base` has `virtual void id() { cout << "B"; }` and `Der : public Base` overrides `void id() { cout << "D"; }`. Compare `void showVal(Base b) { b.id(); }` and `void showRef(Base& b) { b.id(); }` when called with `Der d;`.', recognise: 'Pass-by-value copies only the `Base` part (slicing); pass-by-reference preserves the dynamic type.', method: 'Check whether the parameter is a value or a reference.', steps: [
          '`showVal(d)` slices `d` into a plain `Base` object `b` → `b.id()` prints **`B`**.',
          '`showRef(d)` binds reference `b` directly to `d` without copying → `b.id()` dynamically dispatches to `Der::id()` and prints **`D`**.'
        ], answer: '`showVal(d)` prints **`B`**; `showRef(d)` prints **`D`**.', verify: 'Always accept polymorphic base types by pointer or reference (`const Base&`), never by value.' },
        { t: 'hinglish', text: '**Hinglish recap:** Base pointer se derived ka overridden function chalane ke liye base mein **`virtual`** lagana zaroori hai — warna static binding se base wala hi chalega. Andar se compiler har polymorphic class ka ek **`vtable`** aur har object mein ek **`vptr`** banata hai. `= 0` lagane se **pure virtual function** aur **abstract class** banti hai (iska object nahi ban sakta, pointer ban sakta hai). Polymorphic base class ka destructor hamesha **`virtual`** rakho; constructor kabhi `virtual` nahi hota!' }
      ]
    },
    {
      id: 't9',
      title: '9. Templates, Exception Handling and Standard Template Library (STL) Overview',
      level: 3,
      blocks: [
        { t: 'p', text: 'Modern C++ rests on three productivity pillars beyond classic OOP: **Templates** (type-safe generic programming), **Exception Handling** (structured separation of error detection from error handling), and the **Standard Template Library (STL)** (reusable, high-performance containers, iterators, and algorithms built on templates).' },
        { t: 'h', text: 'Function templates and Class templates' },
        { t: 'p', text: 'A **template** is a compile-time blueprint that generates type-specific functions or classes on demand (**generic programming** — a form of **compile-time polymorphism**). Both `template <typename T>` and `template <class T>` are completely equivalent in template parameter lists.' },
        { t: 'list', items: [
          '**Function template:** `template <typename T> T maxVal(T a, T b) { return (a > b) ? a : b; }`. When you call `maxVal(3, 7)`, the compiler deduces `T = int` and instantiates `maxVal<int>`. **Trap:** `maxVal(3, 4.5)` fails template argument deduction because `int` and `double` conflict for a single `T`; you must specify `maxVal<double>(3, 4.5)` or use two type parameters `<typename T, typename U>`.',
          '**Class template:** `template <typename T> class Box { T val; public: Box(T v) : val(v) {} T get() const { return val; } };`. Before C++17 CTAD, you always supply the type explicitly: `Box<int> b1(10); Box<string> b2("Patna");`. Each distinct instantiation (`Box<int>` vs `Box<double>`) is a separate class with its **own independent copy** of any `static` data members!'
        ] },
        { t: 'h', text: 'Exception handling: `try`, `throw`, `catch` and stack unwinding' },
        { t: 'p', text: 'C++ exception handling uses three keywords: **`try`** (encloses code that might fail), **`throw`** (signals an error by throwing a value or exception object), and **`catch`** (handles a matching exception type). When a `throw` executes inside a `try` block, normal execution stops immediately and C++ performs **stack unwinding**: it walks up the call stack looking for a matching `catch` block, **automatically calling the destructors of all local stack objects** constructed in exited scopes (this is why RAII / smart pointers prevent leaks during exceptions!).' },
        { t: 'list', items: [
          '**No implicit conversions in `catch`:** Throwing an `int` (`throw 10;`) will NOT be caught by `catch (double)`! Type matching is strict (except derived-to-base polymorphism and `const` qualification).',
          '**Order of `catch` blocks matters:** Always place **derived exception classes BEFORE base exception classes** (e.g., `catch (const out_of_range&)` before `catch (const exception&)`), because C++ checks `catch` blocks top-to-bottom and picks the first match.',
          '**Catch-all handler `catch (...)`:** Catches any exception of any type and **MUST be the very last** `catch` block (placing another `catch` after `catch (...)` is a compile error).',
          '**Unhandled exception:** If no matching `catch` is found up to `main()`, C++ calls **`std::terminate()`**, which aborts the program. Inside a `catch` block, bare **`throw;`** rethrows the exact original exception.'
        ] },
        { t: 'code', lang: 'cpp', title: 'Function template, exception handling with catch(...), and STL usage', code: '#include <iostream>\n#include <vector>\n#include <map>\n#include <algorithm>\nusing namespace std;\n\ntemplate <typename T>\nT safeDiv(T a, T b) {\n    if (b == 0) throw runtime_error("Division by zero");\n    return a / b;\n}\n\nint main() {\n    try {\n        cout << safeDiv<double>(9, 2) << "\\n";  // 4.5\n        cout << safeDiv(5, 0) << "\\n";          // throws runtime_error\n    } catch (const runtime_error& e) {\n        cout << "Caught: " << e.what() << "\\n";\n    } catch (...) {                              // catch-all MUST be last\n        cout << "Unknown error\\n";\n    }\n\n    vector<int> v = {40, 10, 30, 20};\n    sort(v.begin(), v.end());                    // O(n log n) -> {10, 20, 30, 40}\n    map<string, int> marks;                      // sorted by key (RB-tree)\n    marks["Asha"] = 92; marks["Ravi"] = 88;\n}' },
        { t: 'h', text: 'Standard Template Library (STL) overview' },
        { t: 'p', text: 'The **STL** consists of three tightly cooperating components: **Containers** (data structures storing elements), **Iterators** (pointer-like objects such as `v.begin()`, `v.end()` that traverse containers), and **Algorithms** (generic functions in `<algorithm>` such as `sort`, `find`, `binary_search`, `reverse` that operate on iterator ranges without knowing the container internals).' },
        { t: 'svg', svg: stlSvg, title: 'C++ STL Container Taxonomy, Iterators and Algorithms', caption: 'Iterators decouple containers from algorithms, so one std::find works across vector, list, set and deque.' },
        { t: 'table', title: 'High-frequency STL containers and time complexities', head: ['Container', 'Category', 'Underlying structure', 'Ordering / Uniqueness', 'Key operations'], rows: [
          ['`vector<T>`', 'Sequence', 'Dynamic contiguous array', 'Insertion order', 'Random access $O(1)$; `push_back` amortized $O(1)$; mid insert $O(n)$'],
          ['`list<T>`', 'Sequence', 'Doubly linked list', 'Insertion order', 'Insert/erase at iterator $O(1)$; no random `[]` access'],
          ['`set<T>` / `map<K,V>`', 'Associative', 'Balanced BST (**Red-Black Tree**)', '**Sorted** by key; **unique** keys', 'Insert, search, delete **$O(\\log n)$**'],
          ['`unordered_map` / `unordered_set`', 'Unordered', '**Hash table**', 'Unsorted; unique keys', 'Insert, search, delete avg **$O(1)$**, worst $O(n)$'],
          ['`stack<T>`', 'Adapter', 'Wraps `deque` (default)', '**LIFO** (Last-In First-Out)', '`push`, `pop`, `top` in $O(1)$; no iterators'],
          ['`queue<T>`', 'Adapter', 'Wraps `deque` (default)', '**FIFO** (First-In First-Out)', '`push`, `pop`, `front`, `back` in $O(1)$; no iterators'],
          ['`priority_queue<T>`', 'Adapter', 'Binary **max-heap** on `vector`', 'Largest element at `top()`', '`top` $O(1)$; `push`/`pop` **$O(\\log n)$**']
        ] },
        { t: 'example', n: '9.1', level: 2, title: 'Exception catch matching — no implicit `int` to `double` conversion', problem: 'What does `try { throw 10; } catch (double d) { cout << "D"; } catch (int i) { cout << "I"; } catch (...) { cout << "A"; }` print? What if `catch (int i)` were removed?', recognise: 'C++ does NOT perform implicit numeric conversions when matching `catch` handlers.', method: 'Check each `catch` clause top-to-bottom for an exact type match to `int`.', steps: [
          '`throw 10;` throws an exception of exact type `int`.',
          '`catch (double d)` does NOT match `int` (no implicit `int → double` conversion in `catch`!).',
          '`catch (int i)` matches exactly → prints **`I`**.',
          'If `catch (int i)` were removed, `catch (double d)` would still be skipped, and **`catch (...)`** would catch it and print **`A`**.'
        ], answer: 'Prints **`I`** (or **`A`** if `catch (int)` is removed).', verify: 'Never expect `catch (double)` to catch an `int` or `catch (int)` to catch a `char`.' },
        { t: 'example', n: '9.2', level: 2, title: 'Template instantiation and independent `static` variables', problem: 'Given `template <typename T> void ping() { static int c = 0; cout << ++c; }`, what does `ping<int>(); ping<int>(); ping<double>();` print?', recognise: 'Each distinct template instantiation (`ping<int>` vs `ping<double>`) is compiled as a completely separate function with its own `static` variable.', method: 'Maintain separate counters `c_int` and `c_double`.', steps: [
          'First `ping<int>()`: `c_int` goes `0 → 1` → prints `1`.',
          'Second `ping<int>()`: `c_int` goes `1 → 2` → prints `2`.',
          'First `ping<double>()`: separate `c_double` goes `0 → 1` → prints `1`.'
        ], answer: '**`121`**', verify: 'The same rule holds for `static` data members in class templates: `Box<int>::count` and `Box<double>::count` are distinct variables.' },
        { t: 'example', n: '9.3', level: 1, title: 'Choosing the right STL container for exam scenarios', problem: 'Pick the best STL container for: (a) fast random indexing by position `0..n-1` with dynamic resizing, (b) maintaining unique roll numbers in sorted ascending order with $O(\\log n)$ lookup, (c) LIFO undo history.', recognise: 'Match access pattern, ordering requirement, and complexity to the STL taxonomy.', method: 'Check sequence vs associative vs adapter.', steps: [
          '(a) Contiguous dynamic array with $O(1)$ `[]` indexing → **`std::vector`**.',
          '(b) Unique keys kept sorted automatically in a Red-Black Tree with $O(\\log n)$ search → **`std::set`** (or `std::map` if storing key→value pairs).',
          '(c) Strict Last-In First-Out access → **`std::stack`**.'
        ], answer: '(a) `vector`, (b) `set`, (c) `stack`.', verify: 'Remember `std::sort` requires **random-access iterators** (`vector`, `deque`, `array`), so `std::sort` does NOT work on `std::list` (use `myList.sort()` instead).' },
        { t: 'hinglish', text: '**Hinglish recap:** Template compile-time par alag-alag types ke liye code generate karta hai (`Box<int>` aur `Box<double>` alag classes hoti hain). Exception handling mein `catch` implicit type conversion (`int` → `double`) nahi karta, `catch(...)` hamesha sabse aakhir mein aata hai, aur **stack unwinding** sabhi local objects ke destructors chalata hai. STL mein `vector` (dynamic array), `map`/`set` (sorted RB-tree, $O(\\log n)$), `unordered_map` (hash table, avg $O(1)$), aur `stack`/`queue` adapters yaad rakho.' }
      ]
    },
    {
      id: 't10',
      title: '10. Exam Facts, C++ Output-Prediction Traps and Revision Strategy',
      level: 3,
      blocks: [
        { t: 'p', text: 'In Bihar STET Paper II and BPSC TRE Higher Secondary Computer Science, OOP and C++ questions fall into two predictable buckets: **conceptual one-liners** (which can be answered in 5 seconds if you know the exact rule) and **short 5–12 line C++ output-prediction snippets** designed to catch students who guess intuitively instead of tracing the C++ standard rules. This final topic consolidates the top traps, gives you two multi-concept trace drills, and lays out a fast revision plan.' },
        { t: 'h', text: 'Master table of high-frequency C++ & OOP exam traps' },
        { t: 'table', title: 'High-frequency STET / TRE OOP & C++ traps', head: ['Common misconception / trap', 'Exact C++ standard truth'], rows: [
          ['"In C++, `struct` cannot have methods or inheritance"', 'False — `struct` has full class capabilities; only defaults differ (`public` vs `private`).'],
          ['"`sizeof` an empty class is 0 bytes"', 'False — `sizeof(Empty)` is **1 byte** so every object has a unique address.'],
          ['"`static` data members increase `sizeof(obj)`"', 'False — `static` members live in static memory, NOT inside objects.'],
          ['"`Base* p = new Der(); p->f();` always calls `Der::f()`"', 'False — calls `Der::f()` **only if `f()` is `virtual`** in `Base`; otherwise calls `Base::f()`.'],
          ['"Constructors can be `virtual`"', 'False — **constructors CANNOT be `virtual`**; **destructors CAN (and should) be `virtual`** for polymorphic bases.'],
          ['"Initializer list runs in the order written after `:`"', 'False — members initialize strictly in **class declaration order**.'],
          ['"`private` members of Base become accessible in Derived under `public` inheritance"', 'False — `private` base members are **never directly accessible** in Derived under any mode.'],
          ['"`friend` is inherited / transitive / symmetric"', 'False — friendship is **not inherited, not transitive, and not symmetric**.'],
          ['"All C++ operators can be overloaded"', 'False — **`::`, `.`, `.*`, `?:`, `sizeof`** CANNOT be overloaded.'],
          ['"Functions differing only in return type can be overloaded"', 'False — overloading requires a different **parameter list** (count, type, or order).'],
          ['"`catch(double)` catches `throw 5;`"', 'False — `catch` does **no implicit numeric conversion**; use `catch(int)` or `catch(...)`.'],
          ['"A virtual function adds no size to objects"', 'False — a polymorphic class adds a hidden **`vptr`** to every object (typically +4 or +8 bytes).']
        ] },
        { t: 'example', n: '10.1', level: 3, title: 'Multi-concept trace: virtual dispatch + destructor order + static counter', problem: 'Predict the exact output of the following C++ program:\n`class Base { public: Base() { cout << "B "; } virtual void show() { cout << "Bs "; } virtual ~Base() { cout << "~B "; } };`\n`class Der : public Base { public: Der() { cout << "D "; } void show() override { cout << "Ds "; } ~Der() { cout << "~D "; } };`\n`int main() { Base* p = new Der(); p->show(); delete p; }`', recognise: 'Combine three rules: (1) construction is Base → Derived, (2) `show()` is virtual → dynamic dispatch, (3) `~Base()` is virtual → Derived → Base destruction.', method: 'Trace each statement in `main()` sequentially.', steps: [
          '`Base* p = new Der();` constructs `Base` first (`B `), then `Der` (`D `).',
          '`p->show();` follows `Der`\'s `vptr` because `show()` is `virtual` → calls `Der::show()` (`Ds `).',
          '`delete p;` follows `Der`\'s `vptr` because `~Base()` is `virtual` → calls `~Der()` (`~D `), then `~Base()` (`~B `).'
        ], answer: '**`B D Ds ~D ~B`**', verify: 'If `virtual` were removed from `show()`, `Ds` would change to `Bs`. If `virtual` were removed from `~Base()`, `~D` would disappear (undefined behaviour).' },
        { t: 'example', n: '10.2', level: 3, title: 'Spotting compile-time errors in a tricky class snippet', problem: 'Identify ALL compile-time errors in: `class T { const int k; public: T(int v) { k = v; } static void f() { cout << this->k; } };`', recognise: 'Check `const` member initialization rules and `static` member function rules.', method: 'Inspect constructor and static method separately.', steps: [
          'Error 1: `const int k;` is NOT initialized in a **member initializer list**; assigning `k = v;` inside the constructor body is illegal (`const` cannot be assigned after initialization). Fix: `T(int v) : k(v) {}`.',
          'Error 2: `static void f()` has **no `this` pointer** and cannot access non-static member `k`. Fix: make `f()` non-static or access only static members.'
        ], answer: 'Two compile errors: (1) `const` member `k` assigned in body instead of initializer list; (2) `this->k` used inside a `static` member function.', verify: 'Both errors are caught by the compiler before execution.' },
        { t: 'callout', kind: 'recognise', title: 'How to spot OOP.1 & OOP.2 exam questions in 5 seconds', text: 'See **data hiding / wrapping** → Encapsulation. See **essential features / hiding details / `= 0`** → Abstraction. See **IS-A vs HAS-A** → Inheritance vs Composition. See **`Base* p = new Der()`** → check if function is **`virtual`**! See **Diamond / two copies of A** → **`virtual` base class**. See **non-overloadable operator** → **`:: . .* ?: sizeof`**. See **sorted unique keys $O(\\log n)$** → **`std::map` / `std::set`**.' },
        { t: 'callout', kind: 'shortcut', title: 'Three-step revision strategy before the exam', text: '1. **Day 1 (Theory & Tables):** Drill the POP vs OOP table, 4 Pillars table, Access Specifiers & Visibility Mode matrix, and 5 `friend` properties.\n2. **Day 2 (Code Traces):** Hand-trace 10 short snippets covering constructor/destructor order, initializer-list order, `virtual` vs non-virtual dispatch, shallow vs deep copy, and `try/catch` matching.\n3. **Exam Morning (10 minutes):** Scan the Formula/Rules Sheet and all 18 Flashcards below — every high-frequency C++ trap is packed there.' },
        { t: 'hinglish', text: '**Hinglish recap:** Exam mein C++ output question dekhte hi jaldbazi mat karo — 3 cheezein check karo: (1) kya function **`virtual`** hai? (2) constructor **Base → Derived** aur destructor **Derived → Base** chal raha hai? (3) kya `private` inheritance, `const` member, ya `static` function mein `this` ka koi trap hai? In 3 checks se 95% C++ output questions bilkul sahi nikal jaate hain!' }
      ]
    }
  ],
  summary: {
    points: [
      'POP is function-centric and top-down with vulnerable global data; OOP is object-centric and bottom-up with data hiding, classes (blueprints), objects (state, behaviour, identity), and message passing.',
      'Four pillars: Encapsulation (bundling + data hiding), Abstraction (showing essential interface), Inheritance (reusability via IS-A; contrast with HAS-A composition/aggregation), Polymorphism (compile-time overloading/templates vs run-time virtual overriding).',
      'In C++, class defaults to private access/inheritance while struct defaults to public. Empty class size is 1 byte; static data members are shared per class and excluded from sizeof(object); static methods have no this pointer.',
      'Constructors (default, parameterised, copy) run Base -> Members -> Derived; destructors run Derived -> Members -> Base. Copy constructor takes const T& to prevent infinite recursion; raw pointers require deep copy (Rule of Three). Member initializer lists execute in class declaration order.',
      'friend is not inherited, not transitive, and not symmetric. inline is a compiler request (type-safe vs #define macros). Default arguments go right-to-left. Function overloading requires distinct parameter lists (return type alone cannot overload).',
      'Non-overloadable operators: ::, ., .*, ?:, sizeof. Member-only operators: =, [], (), ->. Stream operators (<<, >>) must be friends. Postfix ++/-- takes a dummy int parameter.',
      'Five inheritance types: single, multilevel, multiple, hierarchical, hybrid. Inherited visibility is min(base_member, mode) for public/protected; base private members are never directly accessible. Virtual base classes resolve the Diamond Problem with one shared base subobject initialized by the most-derived class.',
      'Run-time polymorphism uses virtual functions via base pointer/reference (avoiding object slicing), implemented with one vtable per polymorphic class and one vptr per object. Pure virtual (= 0) creates an abstract class. Polymorphic base destructors must be virtual.',
      'Templates enable compile-time generic programming (separate static variables per instantiation). Exception handling uses try/throw/catch with stack unwinding, strict type matching (no implicit int->double), derived-before-base order, and catch(...) last. STL provides containers (vector, map/set RB-tree O(log n), unordered_map hash avg O(1), stack/queue adapters), iterators, and algorithms.'
    ],
    terms: [
      ['Class vs Object', 'Class is a user-defined blueprint (no instance memory); Object is a runtime instance with state, behaviour, and identity.'],
      ['Static vs Dynamic binding', 'Static (early) binding resolves calls at compile time (overloading); Dynamic (late) binding resolves virtual calls at run time via vtable/vptr.'],
      ['Encapsulation vs Abstraction', 'Encapsulation bundles data + methods and hides data (implementation); Abstraction exposes essential interface and hides complexity (design).'],
      ['IS-A vs HAS-A', 'IS-A models inheritance (Car IS-A Vehicle); HAS-A models composition/aggregation (Car HAS-A Engine).'],
      ['Shallow vs Deep copy', 'Shallow copy duplicates pointer addresses (risking double-free); Deep copy allocates fresh memory and copies pointed-to data.'],
      ['this pointer', 'Hidden ClassName* const pointer passed to non-static member functions holding the address of the invoking object.'],
      ['vtable and vptr', 'vtable is a per-class table of virtual function pointers; vptr is a hidden per-object pointer linking an object to its class vtable.'],
      ['Pure virtual / Abstract class', 'A virtual function with = 0 makes its class abstract (cannot be instantiated, can have pointers/references).'],
      ['Virtual base class', 'Inheriting with virtual public Base resolves Diamond Problem ambiguity by sharing one base subobject.'],
      ['Stack unwinding', 'Automatic destruction of local stack objects as C++ exits scopes while searching for a matching catch block.']
    ],
    mistakes: [
      'Assuming struct in C++ cannot have member functions, constructors, or inheritance (only default access/inheritance differs).',
      'Writing sizeof(EmptyClass) = 0 instead of 1, or adding static data members into sizeof(Class).',
      'Passing copy constructor parameter by value (Class(Class)) instead of const reference (Class(const Class&)).',
      'Expecting initializer list items to execute in the order listed after ":" instead of class declaration order.',
      'Assuming Base* p = new Der(); p->fn(); calls Der::fn() when fn() is NOT declared virtual in Base.',
      'Forgetting virtual on a polymorphic base destructor, causing ~Derived() to be skipped on delete basePtr.',
      'Passing polymorphic objects by value (triggering object slicing) instead of by pointer or reference.',
      'Placing catch(...) before specific catch handlers, or expecting catch(double) to catch an int exception.'
    ]
  },
  formulaSheet: [
    ['Default access / inheritance', 'class -> private | struct -> public'],
    ['Empty class size', 'sizeof(Empty) == 1 byte (static members & non-virtual methods add 0 bytes)'],
    ['Visibility mode rule', 'Inherited access = min(base_member, mode) for public/protected; base private = inaccessible'],
    ['Constructor -> Destructor order', 'Ctor: Virtual Base -> Base -> Members -> Derived | Dtor: Exact reverse'],
    ['Non-overloadable operators (5)', '::   .   .*   ?:   sizeof   (also typeid, alignof)'],
    ['Member-only operators (4)', '=   []   ()   ->'],
    ['Operator param counts', 'Unary: 0 (member) / 1 (friend) | Binary: 1 (member) / 2 (friend) | Postfix ++/--: dummy int'],
    ['Pure virtual / Abstract class', 'virtual void fn() = 0;  (no instantiation; Base* / Base& allowed)'],
    ['STL key complexities', 'vector[]: O(1) | set/map (RB-tree): O(log n) | unordered_map (hash): avg O(1) | sort: O(n log n)']
  ],
  exam: {
    focus: [
      'Conceptual MCQs on POP vs OOP, the four pillars (Encapsulation vs Abstraction, IS-A vs HAS-A), and static vs dynamic binding.',
      'C++ class essentials: class vs struct defaults, sizeof empty class and static members, this pointer, and const member functions.',
      'Constructor/destructor call order traces, shallow vs deep copy, copy constructor signature, and initializer-list rules.',
      'friend properties (not inherited, not transitive, not symmetric), overloading rules, non-overloadable operators, and member vs friend operators.',
      'Visibility mode matrix, Diamond Problem with virtual base classes, virtual functions (vtable/vptr), pure virtual/abstract classes, and virtual destructors.',
      'Templates, try/throw/catch matching (catch(...) last, stack unwinding), and STL container complexities (vector, map, set, unordered_map, stack, queue).'
    ],
    note: 'No official STET/TRE PYQ texts are reproduced here because verified papers with official keys are not in the repository; all practice items below are AI-generated (labelled).'
  },
  sources: [
    { label: 'Bjarne Stroustrup, The C++ Programming Language, 4th ed. (Addison-Wesley)' },
    { label: 'E. Balagurusamy, Object-Oriented Programming with C++, 8th ed. (McGraw-Hill)' },
    { label: 'Stanley B. Lippman, Josée Lajoie & Barbara E. Moo, C++ Primer, 5th ed. (Addison-Wesley)' },
    { label: 'NCERT Class 11 & Class 12 Computer Science (C++ OOP & Data Structures)' }
  ],
  practice: [
    { id: 'p1', type: 'mcq', difficulty: 'E', q: 'Which design approach is primarily followed by Object-Oriented Programming (OOP)?', options: ['Top-down approach', 'Bottom-up approach', 'Linear procedural approach', 'Random-access approach'], answer: 1, explain: 'POP uses a top-down approach (decomposing main into functions), whereas OOP uses a bottom-up approach (designing classes/objects first).', label: 'AI-generated practice' },
    { id: 'p2', type: 'mcq', difficulty: 'E', q: 'Which of the following is widely recognised as the first object-oriented programming language?', options: ['C++', 'Java', 'Simula 67', 'COBOL'], answer: 2, explain: 'Simula 67 introduced classes, objects, and inheritance; Smalltalk was the first pure OOP language.', label: 'AI-generated practice' },
    { id: 'p3', type: 'mcq', difficulty: 'E', q: 'Bundling data members and member functions into a single class while restricting direct access to internal data is called:', options: ['Polymorphism', 'Encapsulation', 'Inheritance', 'Dynamic binding'], answer: 1, explain: 'Encapsulation wraps data and methods together and enforces data hiding using access specifiers.', label: 'AI-generated practice' },
    { id: 'p4', type: 'mcq', difficulty: 'E', q: 'Showing only essential features of an object while hiding complex implementation details is known as:', options: ['Abstraction', 'Composition', 'Overloading', 'Message passing'], answer: 0, explain: 'Abstraction hides background complexity and exposes only the essential interface.', label: 'AI-generated practice' },
    { id: 'p5', type: 'mcq', difficulty: 'E', q: 'Inheritance models which type of relationship between a derived class and its base class?', options: ['HAS-A relationship', 'USES-A relationship', 'IS-A relationship', 'PART-OF relationship'], answer: 2, explain: 'Inheritance represents specialization (IS-A, e.g., Car IS-A Vehicle); composition/aggregation represents HAS-A.', label: 'AI-generated practice' },
    { id: 'p6', type: 'mcq', difficulty: 'M', q: 'A `University` has `Department`s that cannot exist if the university is permanently destroyed. This strong whole-part relationship is called:', options: ['Generalization', 'Aggregation', 'Composition', 'Multiple inheritance'], answer: 2, explain: 'Composition is a strong HAS-A relationship where the part\'s lifetime depends on the whole.', label: 'AI-generated practice' },
    { id: 'p7', type: 'mcq', difficulty: 'E', q: 'What is the default access specifier for members of a `class` and a `struct` in C++, respectively?', options: ['public, private', 'private, public', 'protected, public', 'private, protected'], answer: 1, explain: 'In C++, class members default to private, while struct members default to public.', label: 'AI-generated practice' },
    { id: 'p8', type: 'mcq', difficulty: 'E', q: 'What is `sizeof(Empty)` in C++ for `class Empty {};`?', options: ['0 bytes', '1 byte', '4 bytes', '8 bytes'], answer: 1, explain: 'An empty class in C++ has size 1 byte so that every distinct object has a unique memory address.', label: 'AI-generated practice' },
    { id: 'p9', type: 'mcq', difficulty: 'M', q: 'Given `class Test { int a; static int b; double c; };` (assuming `int` = 4 B, `double` = 8 B, 8-byte alignment), which member does NOT contribute to `sizeof(Test)`?', options: ['`int a`', '`static int b`', '`double c`', 'All three contribute'], answer: 1, explain: 'Static data members exist once per class in static memory, not inside individual object instances.', label: 'AI-generated practice' },
    { id: 'p10', type: 'mcq', difficulty: 'M', q: 'Which statement about the `this` pointer in C++ is TRUE?', options: ['It is available inside `static` member functions', 'It is a modifiable pointer (`ClassName*`) that can be reassigned', 'It is an implicit `ClassName* const` pointer passed to non-static member functions', 'It is passed automatically to `friend` functions'], answer: 2, explain: 'Inside non-static, non-const member functions, `this` has type `ClassName* const`; static and friend functions have no `this` pointer.', label: 'AI-generated practice' },
    { id: 'p11', type: 'mcq', difficulty: 'M', q: 'Why must a C++ copy constructor take its parameter by reference (`const T&`) rather than by value (`T`)?', options: ['References are faster to type', 'Passing by value would recursively invoke the copy constructor infinitely', 'C++ forbids passing class objects by value to any function', 'Constructors cannot accept parameters'], answer: 1, explain: 'Passing an object by value invokes the copy constructor to make the parameter copy, causing infinite recursion.', label: 'AI-generated practice' },
    { id: 'p12', type: 'mcq', difficulty: 'M', q: 'If a class defines one parameterised constructor `Box(int x)` and no other constructors, what happens when you write `Box b;`?', options: ['Compiler automatically generates a default constructor and initializes `x` to 0', 'Compile-time error: no matching default constructor', 'Runtime exception is thrown', '`b` is created with garbage value without error'], answer: 1, explain: 'Declaring any user-defined constructor suppresses the compiler-synthesized default constructor.', label: 'AI-generated practice' },
    { id: 'p13', type: 'mcq', difficulty: 'M', q: 'Which of the following MUST be initialized using a constructor member initializer list?', options: ['Static data members', 'Global variables', '`const` and reference (`&`) non-static data members', 'Local variables inside member functions'], answer: 2, explain: '`const` and reference data members cannot be assigned in the constructor body and must be initialized in the initializer list.', label: 'AI-generated practice' },
    { id: 'p14', type: 'mcq', difficulty: 'H', q: 'In `class C { int a; int b; public: C(int v) : b(v), a(b + 1) {} };`, which member is initialized first?', options: ['`b`, because it appears first in the initializer list', '`a`, because it is declared first in the class (reading uninitialized `b`)', 'Both are initialized simultaneously', 'Neither is initialized until the body runs'], answer: 1, explain: 'Members are always initialized in their class declaration order (`a` then `b`), regardless of initializer-list order.', label: 'AI-generated practice' },
    { id: 'p15', type: 'mcq', difficulty: 'M', q: 'When a class manages a raw heap pointer (`int* p = new int(5);`) and relies on the compiler\'s default copy constructor, destroying both the original and the copy causes:', options: ['Automatic deep copy', 'Double-free undefined behaviour because both pointers share the same heap address', 'Compile-time syntax error', 'Memory leak only, with no crash risk'], answer: 1, explain: 'The default copy constructor performs a shallow copy; both destructors call `delete p` on the same address.', label: 'AI-generated practice' },
    { id: 'p16', type: 'mcq', difficulty: 'E', q: 'In single inheritance (`class Derived : public Base`), what is the execution order of constructors and destructors?', options: ['Ctor: Derived then Base; Dtor: Base then Derived', 'Ctor: Base then Derived; Dtor: Derived then Base', 'Ctor: Base then Derived; Dtor: Base then Derived', 'Order is unspecified in C++'], answer: 1, explain: 'Constructors execute top-down (Base -> Derived); destructors execute in exact reverse (Derived -> Base).', label: 'AI-generated practice' },
    { id: 'p17', type: 'mcq', difficulty: 'E', q: 'Which of the following is NOT true about `friend` functions in C++?', options: ['A friend function can access private and protected members of the class', 'Friendship is inherited by derived classes', 'Friendship is not transitive', 'Friendship is not symmetric'], answer: 1, explain: 'Friendship is NOT inherited, NOT transitive, and NOT symmetric.', label: 'AI-generated practice' },
    { id: 'p18', type: 'mcq', difficulty: 'E', q: 'Which default-argument function declaration is VALID in C++?', options: ['`void f(int a = 1, int b);`', '`void f(int a = 1, int b, int c = 3);`', '`void f(int a, int b = 2, int c = 3);`', '`void f(int a = 1, int b = 2, int c);`'], answer: 2, explain: 'Default arguments must be assigned strictly from right to left without gaps.', label: 'AI-generated practice' },
    { id: 'p19', type: 'mcq', difficulty: 'E', q: 'Two functions in the same scope CANNOT be overloaded if they differ ONLY in their:', options: ['Number of parameters', 'Data types of parameters', 'Order of parameter types', 'Return type'], answer: 3, explain: 'Return type is not part of a function\'s overload signature; differing only in return type is a compile error.', label: 'AI-generated practice' },
    { id: 'p20', type: 'mcq', difficulty: 'M', q: 'Why is an `inline` function generally safer than a `#define` macro in C++?', options: ['`inline` forces the compiler to always expand the function', '`inline` performs compile-time type checking and evaluates arguments only once', '`inline` works only with recursive functions', '`inline` is expanded by the preprocessor'], answer: 1, explain: 'Unlike text-substitution macros, `inline` functions are type-checked by the compiler and avoid double-evaluation bugs like `SQ(x++)`.', label: 'AI-generated practice' },
    { id: 'p21', type: 'mcq', difficulty: 'E', q: 'Which of the following operators CANNOT be overloaded in C++?', options: ['`new`', '`[]`', '`?:`', '`->`'], answer: 2, explain: 'The five classic non-overloadable operators are `::`, `.`, `.*`, `?:`, and `sizeof`.', label: 'AI-generated practice' },
    { id: 'p22', type: 'mcq', difficulty: 'M', q: 'Which of the following operators MUST be overloaded as a non-static member function (cannot be a `friend`)?', options: ['`+`', '`<<`', '`=`', '`==`'], answer: 2, explain: 'The four member-only operators are `=`, `[]`, `()`, and `->`. Stream operator `<<` must be a non-member/friend.', label: 'AI-generated practice' },
    { id: 'p23', type: 'mcq', difficulty: 'M', q: 'How does C++ distinguish an overloaded postfix increment (`obj++`) from prefix increment (`++obj`)?', options: ['By return type (`void` vs `int`)', 'By adding a dummy `int` parameter to the postfix operator function', 'By declaring postfix as `static`', 'By declaring prefix as `friend`'], answer: 1, explain: 'Prefix is `operator++()`; postfix takes a dummy `int` parameter: `operator++(int)`.', label: 'AI-generated practice' },
    { id: 'p24', type: 'mcq', difficulty: 'M', q: 'When overloading a binary operator (such as `+`) as a member function vs a `friend` function, how many explicit parameters does it take respectively?', options: ['2 and 1', '1 and 2', '0 and 1', '1 and 1'], answer: 1, explain: 'As a member function, `*this` is the implicit left operand (1 explicit parameter); as a friend function, both operands are explicit (2 parameters).', label: 'AI-generated practice' },
    { id: 'p25', type: 'mcq', difficulty: 'M', q: 'Under `protected` inheritance (`class D : protected B`), `public` and `protected` members of `B` become what in `D`?', options: ['`public` and `protected`', '`protected` and `protected`', '`private` and `private`', '`public` and `private`'], answer: 1, explain: 'Under protected inheritance, both public and protected base members become protected in the derived class.', label: 'AI-generated practice' },
    { id: 'p26', type: 'mcq', difficulty: 'M', q: 'Under `private` inheritance (`class D : private B`), how are `private` members of `B` accessed directly inside `D`?', options: ['As `private` members of `D`', 'As `protected` members of `D`', 'They are NEVER directly accessible inside `D` under any inheritance mode', 'Via `this->` only'], answer: 2, explain: 'Private members of a base class are never directly accessible in a derived class regardless of inheritance mode.', label: 'AI-generated practice' },
    { id: 'p27', type: 'mcq', difficulty: 'E', q: 'Which C++ feature resolves the Diamond Problem in multipath hybrid inheritance?', options: ['`static` base class', '`inline` inheritance', '`virtual` base class (`virtual public Base`)', '`friend` inheritance'], answer: 2, explain: 'Virtual inheritance ensures that only one shared copy of the common grandparent base subobject exists in the most-derived class.', label: 'AI-generated practice' },
    { id: 'p28', type: 'mcq', difficulty: 'H', q: 'In Diamond inheritance (`B : virtual public A`, `C : virtual public A`, `D : public B, public C`), which class constructor directly invokes `A`\'s constructor when creating a `D` object?', options: ['`B` only', '`C` only', 'Both `B` and `C`', 'The most-derived class `D`'], answer: 3, explain: 'With virtual base classes, the most-derived class (`D`) directly initializes the virtual base (`A`) first; calls from `B` and `C` to `A` are skipped.', label: 'AI-generated practice' },
    { id: 'p29', type: 'mcq', difficulty: 'H', q: 'Given `class B { public: void f() { cout << "B"; } }; class D : public B { public: void f() { cout << "D"; } };`, what does `B* p = new D(); p->f();` print?', options: ['`D`', '`B`', '`BD`', 'Compile-time error'], answer: 1, explain: 'Because `f()` is NOT `virtual` in `B`, static binding uses the pointer\'s declared type (`B*`) and prints `B`.', label: 'AI-generated practice' },
    { id: 'p30', type: 'mcq', difficulty: 'M', q: 'In C++ dynamic polymorphism, how many `vtable`s and `vptr`s exist for a polymorphic class with 50 objects?', options: ['50 vtables and 1 vptr', '1 vtable and 50 vptrs', '50 vtables and 50 vptrs', '1 vtable and 1 vptr'], answer: 1, explain: 'The compiler creates one `vtable` per polymorphic class, and each object stores one hidden `vptr` pointing to its class\'s `vtable`.', label: 'AI-generated practice' },
    { id: 'p31', type: 'mcq', difficulty: 'E', q: 'A class containing at least one pure virtual function (`virtual void f() = 0;`) is called:', options: ['A concrete class', 'A static class', 'An abstract class', 'A template class'], answer: 2, explain: 'Any class with one or more pure virtual functions (`= 0`) is an abstract class and cannot be instantiated directly.', label: 'AI-generated practice' },
    { id: 'p32', type: 'mcq', difficulty: 'H', q: 'Why should a polymorphic base class declare its destructor `virtual`?', options: ['So constructors can also be virtual', 'To ensure `delete basePtr;` calls `~Derived()` before `~Base()` instead of skipping `~Derived()`', 'To reduce `sizeof(Base)`', 'To allow overloading the destructor'], answer: 1, explain: 'Deleting a derived object through a base pointer with a non-virtual destructor causes undefined behaviour and skips `~Derived()`, leaking derived resources.', label: 'AI-generated practice' },
    { id: 'p33', type: 'mcq', difficulty: 'H', q: 'What happens when a `Derived` object is passed by value to a function expecting `Base b` and `b.virtualFn()` is called?', options: ['Dynamic dispatch calls `Derived::virtualFn()`', 'Object slicing occurs and `Base::virtualFn()` is called', 'Compile-time error', 'Runtime `bad_cast` exception'], answer: 1, explain: 'Copying `Derived` by value into `Base` slices off derived members and resets `vptr` to `Base`\'s vtable.', label: 'AI-generated practice' },
    { id: 'p34', type: 'mcq', difficulty: 'H', q: 'What does `try { throw 5; } catch (double) { cout << "D"; } catch (...) { cout << "A"; }` print?', options: ['`D`', '`A`', '`DA`', 'Program terminates without printing'], answer: 1, explain: 'C++ does not apply implicit `int -> double` conversion in `catch` clauses, so `catch(double)` is skipped and `catch(...)` prints `A`.', label: 'AI-generated practice' },
    { id: 'p35', type: 'mcq', difficulty: 'M', q: 'During C++ exception propagation, the process of automatically calling destructors for local stack objects as scopes are exited is called:', options: ['Object slicing', 'Stack unwinding', 'Dynamic casting', 'Garbage collection'], answer: 1, explain: 'Stack unwinding destroys all local objects in reverse order of construction while searching up the call stack for a matching `catch`.', label: 'AI-generated practice' },
    { id: 'p36', type: 'mcq', difficulty: 'E', q: 'Which STL container stores unique keys in sorted order using a balanced Red-Black Tree with $O(\\log n)$ search?', options: ['`std::vector`', '`std::unordered_map`', '`std::map`', '`std::stack`'], answer: 2, explain: '`std::map` (and `std::set`) uses a Red-Black Tree for sorted unique keys in $O(\\log n)$; `unordered_map` uses a hash table with average $O(1)$ lookup.', label: 'AI-generated practice' }
  ],
  flashcards: [
    { q: 'POP vs OOP design direction?', a: 'POP is top-down (function-centric); OOP is bottom-up (object/data-centric).' },
    { q: 'Encapsulation vs Abstraction in one line?', a: 'Encapsulation wraps data + methods and hides data (implementation); Abstraction exposes essential interface and hides complexity (design).' },
    { q: 'IS-A vs HAS-A relationship?', a: 'IS-A = Inheritance (Car IS-A Vehicle); HAS-A = Composition/Aggregation (Car HAS-A Engine).' },
    { q: 'Only two differences between `class` and `struct` in C++?', a: 'Default member access (`private` vs `public`) and default inheritance mode (`private` vs `public`).' },
    { q: 'What is `sizeof` an empty class in C++ and why?', a: '1 byte, so every distinct object has a unique memory address.' },
    { q: 'Why can `static` member functions NOT use `this`?', a: 'Static functions belong to the class, not an object instance, so no `this` pointer is passed; they access only static members.' },
    { q: 'Why must a copy constructor take `const ClassName&`?', a: 'Passing by value would call the copy constructor recursively forever (compile error).' },
    { q: 'In what order do constructor initializer lists execute?', a: 'Strictly in the order data members are declared in the class — NOT the order written after `:`.' },
    { q: 'Constructor vs Destructor order in inheritance?', a: 'Constructors: Virtual Base -> Base -> Members -> Derived. Destructors: exact reverse.' },
    { q: 'Three properties that `friend` does NOT have?', a: 'Not inherited, not transitive, and not symmetric (and access specifier placement does not matter).' },
    { q: 'Which 5 C++ operators CANNOT be overloaded?', a: '`::` (scope), `.` (dot), `.*` (dot-star), `?:` (ternary), and `sizeof`.' },
    { q: 'Which 4 operators MUST be member functions (never `friend`)?', a: '`=`, `[]`, `()`, and `->`.' },
    { q: 'How is postfix `operator++` distinguished from prefix `operator++`?', a: 'Postfix takes a dummy `int` parameter (`operator++(int)`).' },
    { q: 'How do you fix the Diamond Problem in C++?', a: 'Inherit the common base virtually (`virtual public Base`); the most-derived class initializes it.' },
    { q: 'How many `vtable`s and `vptr`s exist for a polymorphic class?', a: '1 `vtable` per polymorphic class; 1 hidden `vptr` inside each object.' },
    { q: 'What makes a class abstract in C++?', a: 'Having at least one pure virtual function (`virtual void f() = 0;`); it cannot be instantiated, but pointers/references to it are allowed.' },
    { q: 'Why must a polymorphic base destructor be `virtual`?', a: 'So `delete basePtr;` invokes `~Derived()` before `~Base()` instead of skipping `~Derived()` and causing UB/leaks.' },
    { q: 'Underlying structures of `map`/`set` vs `unordered_map` in STL?', a: '`map`/`set` = Red-Black Tree (sorted, $O(\\log n)$); `unordered_map` = Hash Table (unsorted, avg $O(1)$).' }
  ]
});
})();
