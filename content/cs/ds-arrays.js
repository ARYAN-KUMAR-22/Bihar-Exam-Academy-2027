/* FULL CHAPTER — Data structure basics and arrays: what a data structure is and how data structures are classified
   (primitive and non-primitive, linear and non-linear, static and dynamic); abstract data types and the standard
   operations; one-dimensional arrays and address calculation; two-dimensional arrays in row-major and column-major
   order; multi-dimensional arrays and reverse address problems; insertion, deletion and traversal with shifting;
   special matrices (diagonal, triangular, tridiagonal, symmetric); sparse matrices (triplet form, transpose, linked
   form); an introduction to time and space complexity of array operations and dynamic arrays; arrays in C, Python
   and Java.
   Covers syllabus chapter DS.1 (STET Paper II and BPSC TRE CS units on data structures: basics, ADT, arrays, address
   calculation, sparse matrix, complexity).
   Written for Bihar Exam Academy 2027 (original explanations). Worked examples with an `engine` spec are recomputed by
   tests/tests.html ("Arrays chapter") with app/js/engines.js. Practice questions are AI-generated (labelled). */
(function () {
var S = 'font-family:var(--sans)';
function t(x, y, s, o) { o = o || {}; return '<text x="' + x + '" y="' + y + '" font-size="' + (o.size || 13) + '"' + (o.anchor ? ' text-anchor="' + o.anchor + '"' : '') + (o.bold ? ' font-weight="700"' : '') + (o.mono ? ' font-family="var(--mono)"' : '') + ' fill="' + (o.fill || 'var(--ink)') + '">' + s + '</text>'; }
function rect(x, y, w, h, fill, rx, stroke) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (rx == null ? 4 : rx) + '" fill="' + fill + '" stroke="' + (stroke || 'var(--line)') + '"/>'; }
function line(x1, y1, x2, y2, col, w, dash) { return '<path d="M' + x1 + ',' + y1 + ' L' + x2 + ',' + y2 + '" stroke="' + (col || 'var(--ink2)') + '" stroke-width="' + (w || 1.4) + '" fill="none"' + (dash ? ' stroke-dasharray="5 4"' : '') + '/>'; }
var HI = 'var(--accent-soft, #fde8c8)', DIM = 'var(--surface2, #eef0f3)', OK = 'var(--ok-soft, #d8f0dc)';
function cell(x, y, w, h, s, fill, o) { o = o || {}; return rect(x, y, w, h, fill || 'var(--surface)', 2) + t(x + w / 2, y + h / 2 + 4, s, { anchor: 'middle', size: o.size || 12, bold: o.bold, mono: o.mono }); }
function arrow(x1, y1, x2, y2) { var a = Math.atan2(y2 - y1, x2 - x1), h = 7; return line(x1, y1, x2, y2) + '<path d="M' + x2 + ',' + y2 + ' L' + (x2 - h * Math.cos(a - 0.4)).toFixed(1) + ',' + (y2 - h * Math.sin(a - 0.4)).toFixed(1) + ' L' + (x2 - h * Math.cos(a + 0.4)).toFixed(1) + ',' + (y2 - h * Math.sin(a + 0.4)).toFixed(1) + ' Z" fill="var(--ink2)"/>'; }

/* 1. Classification */
var classSvg = (function () {
  var o = '<svg viewBox="0 0 680 270" role="img" aria-label="Classification of data structures. Data structures split into primitive (int, float, char, boolean, pointer) and non-primitive. Non-primitive splits into linear (array, linked list, stack, queue) and non-linear (tree, graph). Hash tables are listed separately." style="' + S + '">';
  o += t(340, 22, 'How data structures are classified', { anchor: 'middle', bold: true, size: 14 });
  var B = function (x, y, w, s, f) { return rect(x - w / 2, y - 15, w, 30, f || 'var(--surface)', 6) + t(x, y + 4, s, { anchor: 'middle', size: 12, bold: true }); };
  o += line(340, 62, 170, 105) + line(340, 62, 500, 105) + line(500, 120, 410, 165) + line(500, 120, 600, 165);
  o += B(340, 52, 170, 'Data structures', HI) + B(170, 112, 150, 'Primitive') + B(500, 112, 170, 'Non-primitive') + B(410, 172, 120, 'Linear', OK) + B(600, 172, 120, 'Non-linear', OK);
  o += t(170, 145, 'int, float, char,', { anchor: 'middle', size: 11 }) + t(170, 160, 'boolean, pointer', { anchor: 'middle', size: 11 });
  o += t(410, 205, 'array, linked list,', { anchor: 'middle', size: 11 }) + t(410, 220, 'stack, queue', { anchor: 'middle', size: 11 });
  o += t(600, 205, 'tree, graph', { anchor: 'middle', size: 11 }) + t(600, 220, '(hierarchy, network)', { anchor: 'middle', size: 11 });
  o += t(340, 256, 'Also: static (fixed size, e.g. array) vs dynamic (grows at run time, e.g. linked list)', { anchor: 'middle', size: 12 });
  return o + '</svg>';
})();

/* 3. 1-D array in memory */
var memSvg = (function () {
  var o = '<svg viewBox="0 0 680 210" role="img" aria-label="A one-dimensional integer array A of 6 elements, each 4 bytes, starting at base address 1000. A[0] is at 1000, A[1] at 1004, A[2] at 1008 and so on up to A[5] at 1020. Address of A[i] = 1000 + 4 times i." style="' + S + '">';
  o += t(340, 22, 'int A[6] at base address 1000 (4 bytes per element)', { anchor: 'middle', bold: true, size: 14 });
  var vals = [12, 7, 25, 3, 18, 40];
  vals.forEach(function (v, i) { var x = 70 + i * 90; o += cell(x, 70, 90, 44, String(v), i === 3 ? HI : 'var(--surface)', { size: 14, bold: true }); o += t(x + 45, 60, 'A[' + i + ']', { anchor: 'middle', size: 12, mono: true }); o += t(x + 45, 134, String(1000 + 4 * i), { anchor: 'middle', size: 12, mono: true }); });
  o += t(30, 96, 'value', { size: 11, fill: 'var(--ink2)' }) + t(20, 138, 'address', { size: 11, fill: 'var(--ink2)' });
  o += t(340, 172, 'Address of A[i] = Base + w × (i − LB) = 1000 + 4 × i', { anchor: 'middle', size: 13, bold: true, mono: true });
  o += t(340, 196, 'A[3] = 1000 + 4 × 3 = 1012: one multiplication and one addition, whatever i is (O(1) access)', { anchor: 'middle', size: 12 });
  return o + '</svg>';
})();

/* 4. Row-major vs column-major */
var orderSvg = (function () {
  var o = '<svg viewBox="0 0 680 300" role="img" aria-label="A 3 by 4 matrix with elements a00 to a23. Row-major order stores row 0, then row 1, then row 2. Column-major order stores column 0, then column 1, and so on. Element a12 is position 6 in row-major and position 7 in column-major (counting from 0)." style="' + S + '">';
  o += t(340, 22, 'A[3][4]: the same matrix, two storage orders', { anchor: 'middle', bold: true, size: 14 });
  for (var i = 0; i < 3; i++) for (var j = 0; j < 4; j++) o += cell(40 + j * 44, 48 + i * 34, 44, 34, 'a' + i + j, (i === 1 && j === 2) ? HI : 'var(--surface)', { mono: true });
  o += t(128, 166, '3 rows × 4 columns', { anchor: 'middle', size: 11 });
  var row = [], col = [];
  for (i = 0; i < 3; i++) for (j = 0; j < 4; j++) row.push('a' + i + j);
  for (j = 0; j < 4; j++) for (i = 0; i < 3; i++) col.push('a' + i + j);
  o += t(250, 66, 'Row-major (C, C++, Java, Python NumPy default): row by row', { size: 12, bold: true });
  row.forEach(function (s, k) { o += cell(250 + k * 35, 76, 35, 28, s, s === 'a12' ? HI : (Math.floor(k / 4) % 2 ? DIM : 'var(--surface)'), { size: 10, mono: true }); o += t(267 + k * 35, 118, String(k), { anchor: 'middle', size: 10, fill: 'var(--ink2)' }); });
  o += t(250, 156, 'Column-major (Fortran, MATLAB, R): column by column', { size: 12, bold: true });
  col.forEach(function (s, k) { o += cell(250 + k * 35, 166, 35, 28, s, s === 'a12' ? HI : (Math.floor(k / 3) % 2 ? DIM : 'var(--surface)'), { size: 10, mono: true }); o += t(267 + k * 35, 208, String(k), { anchor: 'middle', size: 10, fill: 'var(--ink2)' }); });
  o += t(340, 246, 'a12 is element 1 × 4 + 2 = 6 in row-major and 2 × 3 + 1 = 7 in column-major (from 0)', { anchor: 'middle', size: 12, bold: true });
  o += t(340, 272, 'Row-major offset = i × (columns) + j · Column-major offset = j × (rows) + i', { anchor: 'middle', size: 12, mono: true });
  return o + '</svg>';
})();

/* 7. Lower triangular storage */
var triSvg = (function () {
  var o = '<svg viewBox="0 0 680 260" role="img" aria-label="A 4 by 4 lower triangular matrix. Only the 10 elements on or below the diagonal are stored, row by row, in a one-dimensional array of size 10: a11, a21, a22, a31, a32, a33, a41, a42, a43, a44. The zeros above the diagonal are not stored." style="' + S + '">';
  o += t(340, 22, 'Lower triangular 4 × 4: store only n(n + 1)/2 = 10 elements', { anchor: 'middle', bold: true, size: 14 });
  for (var i = 1; i <= 4; i++) for (var j = 1; j <= 4; j++) o += cell(40 + (j - 1) * 46, 40 + (i - 1) * 36, 46, 36, i >= j ? 'a' + i + j : '0', i >= j ? (i === 3 && j === 2 ? HI : OK) : DIM, { mono: true, size: 11 });
  var L = ['a11', 'a21', 'a22', 'a31', 'a32', 'a33', 'a41', 'a42', 'a43', 'a44'];
  o += t(270, 54, 'Row-major 1-D array B[1..10]', { size: 12, bold: true });
  L.forEach(function (s, k) { o += cell(270 + k * 38, 64, 38, 30, s, s === 'a32' ? HI : OK, { size: 10, mono: true }); o += t(289 + k * 38, 110, String(k + 1), { anchor: 'middle', size: 10, fill: 'var(--ink2)' }); });
  o += t(270, 148, 'Index of a[i][j] (i ≥ j, from 1) = i(i − 1)/2 + j', { size: 13, bold: true, mono: true });
  o += t(270, 172, 'a32 → 3 × 2 / 2 + 2 = 5 ✓ (rows 1 and 2 hold 1 + 2 = 3 elements)', { size: 12 });
  o += t(270, 196, 'Zeros above the diagonal (grey) are never stored:', { size: 12 });
  o += t(270, 214, 'saves n(n − 1)/2 = 6 of the 16 cells', { size: 12 });
  return o + '</svg>';
})();

/* 8. Sparse matrix triplets */
var sparseSvg = (function () {
  var o = '<svg viewBox="0 0 680 250" role="img" aria-label="A 4 by 5 sparse matrix with 5 non-zero values, and its triplet table. The first row of the table holds 4 rows, 5 columns, 5 values. Then each non-zero is stored as row, column, value: (0,1,3), (1,3,8), (2,0,5), (2,4,6), (3,2,9)." style="' + S + '">';
  o += t(340, 22, 'Sparse matrix → triplet (row, column, value) table', { anchor: 'middle', bold: true, size: 14 });
  var M = [[0, 3, 0, 0, 0], [0, 0, 0, 8, 0], [5, 0, 0, 0, 6], [0, 0, 9, 0, 0]];
  M.forEach(function (r, i) { r.forEach(function (v, j) { o += cell(40 + j * 40, 50 + i * 36, 40, 36, String(v), v ? HI : 'var(--surface)', { bold: !!v }); }); });
  o += t(140, 210, '4 × 5 = 20 cells, only 5 non-zero', { anchor: 'middle', size: 12 });
  o += arrow(255, 120, 320, 120);
  var T = [['Row', 'Col', 'Value'], ['4', '5', '5'], ['0', '1', '3'], ['1', '3', '8'], ['2', '0', '5'], ['2', '4', '6'], ['3', '2', '9']];
  T.forEach(function (r, i) { r.forEach(function (v, j) { o += cell(340 + j * 64, 38 + i * 26, 64, 26, v, i === 0 ? DIM : i === 1 ? OK : 'var(--surface)', { bold: i < 2, size: 11 }); }); });
  o += t(540, 78, '← header: rows, columns,', { size: 11 }) + t(552, 92, 'number of non-zeros', { size: 11 });
  o += t(340, 236, 'Triplet form uses 3 × (5 + 1) = 18 cells instead of 20; it pays off when non-zeros &lt; (rows × cols)/3 − 1', { anchor: 'middle', size: 12 });
  return o + '</svg>';
})();

BEA.reg.lesson({
  id: 'cs-ds-arrays', kind: 'full', exams: ['STET', 'TRE'], estMinutes: 360,
  title: 'Data Structure Basics and Arrays: Classification, ADTs, Address Calculation, Special and Sparse Matrices, Complexity',
  sources: [{ label: 'Lipschutz, Data Structures (Schaum’s Outline): arrays, records, address calculation and sparse matrices' }, { label: 'Horowitz, Sahni & Anderson-Freed, Fundamentals of Data Structures in C: arrays, polynomials, sparse matrices' }, { label: 'Tanenbaum, Langsam & Augenstein, Data Structures Using C and C++' }, { label: 'NCERT Computer Science Class 11–12 (lists and arrays in Python); STET and TRE CS syllabi as reported' }],
  verifiedNote: 'Formulas are standard textbook results. Every address, shift count, matrix index, triplet table and growth count marked with an engine tag is re-computed by app/js/engines.js in tests/tests.html. No previous-year questions are claimed.',
  intro: {
    about: 'This chapter is the foundation of the whole data structures subject. It explains what a data structure is, how data structures are classified, what an abstract data type is, and then studies the first and simplest data structure, the array, in full: how it sits in memory, how to calculate the address of any element in one, two or more dimensions, how insertion and deletion work, how to save memory for special and sparse matrices, and how to describe the cost of these operations.',
    why: 'Address calculation in row-major and column-major order is one of the most common numerical questions in STET and TRE papers, and sparse and triangular matrices appear regularly. Everything later (linked lists, stacks, queues, trees, hashing) is compared with the array, so this chapter sets the vocabulary.',
    outcomes: ['Classify a data structure as primitive or non-primitive, linear or non-linear, static or dynamic', 'Explain an abstract data type and list the standard operations', 'Calculate the address of A[i] in a 1-D array with any lower bound', 'Calculate addresses in 2-D arrays in row-major and column-major order', 'Extend the method to 3-D and n-D arrays', 'Solve reverse problems: find the base address, element size or number of columns', 'Count shifts for insertion and deletion and state their cost', 'Store lower, upper, diagonal and tridiagonal matrices in a 1-D array and find any element', 'Represent a sparse matrix as triplets and transpose it', 'State the time and space complexity of array operations and the amortised cost of dynamic arrays'],
    prereq: ['Basic C or Python: variables, loops and indexes', 'Multiplication and simple algebra', 'The idea of memory addresses (from Computer Fundamentals)']
  },
  topics: [
  { id: 's1', title: '1. What a data structure is and how data structures are classified', level: 1, blocks: [
    { t: 'p', text: 'A program works on **data**: marks of students, names in a phone book, roads on a map. A **data structure** is a particular way of **organising and storing data in memory so that it can be used efficiently**. The same data can be organised in many ways, and the choice decides how fast the program can search, insert, delete or sort. For example, 10,000 roll numbers kept in a sorted array can be searched in about 14 comparisons with binary search, while the same numbers kept in an unsorted linked list may need 10,000 comparisons.' },
    { t: 'p', text: 'Niklaus Wirth summed this up in the title of his book: **Algorithms + Data Structures = Programs**. An algorithm is the method; a data structure is the way the data is arranged for that method. Choosing them together is the heart of programming.' },
    { t: 'svg', title: 'Classification of data structures', svg: classSvg, caption: 'Primitive types are built into the language; non-primitive structures are built from them.' },
    { t: 'table', title: 'The main classifications', head: ['Basis', 'Types', 'Examples'], rows: [['Built into the language?', 'Primitive (basic, directly operated by machine instructions) / Non-primitive (built from primitives)', 'int, float, char, boolean, pointer / array, list, tree'], ['Arrangement of elements', 'Linear (elements in a sequence, each has one next) / Non-linear (hierarchy or network)', 'array, linked list, stack, queue / tree, graph'], ['Size', 'Static (size fixed when created) / Dynamic (grows and shrinks at run time)', 'C array / linked list, Python list'], ['Type of elements', 'Homogeneous (all elements of one type) / Heterogeneous (mixed types)', 'array / structure (record), Python list'], ['Memory', 'Contiguous (one block) / Linked (scattered nodes joined by pointers)', 'array / linked list, tree']] },
    { t: 'p', text: '**Linear** means each element (except the last) has exactly one successor, so the data can be visited in a single sequence. A stack and a queue are linear even though they restrict where you may insert and delete. **Non-linear** means an element can have several successors: a tree node has several children, a graph vertex has several neighbours. A non-linear structure cannot be visited in one obvious order, which is why trees need traversals and graphs need BFS and DFS.' },
    { t: 'p', text: '**Static** structures have a size fixed when they are created; a C array declared as int A[100] always takes 100 places, even if only 10 are used, and can never hold 101. **Dynamic** structures allocate memory as they grow, so they never waste fixed space and have no fixed limit, at the cost of extra pointers and slower access. Python lists and Java ArrayList look dynamic to the programmer but are built on arrays that are reallocated when full (Section 9).' },
    { t: 'example', n: '1.1', level: 1, title: 'Classifying common structures',
      problem: 'Classify (a) an array of 50 marks, (b) a family tree, (c) a queue at a ticket counter, (d) a road map between cities, (e) a student record with name, roll number and percentage.',
      steps: ['(a) Array: non-primitive, linear, static, homogeneous, contiguous.', '(b) Family tree: non-linear (a parent has several children): a tree.', '(c) Queue: linear; the first to join is the first served (FIFO).', '(d) Road map: non-linear network: a graph.', '(e) Record: non-primitive, heterogeneous (text, integer, real), a structure or record.'],
      answer: 'Linear: (a), (c). Non-linear: (b), (d). Heterogeneous record: (e).', verify: 'Ask: does each element have exactly one next element? Yes → linear ✓.' },
    { t: 'example', n: '1.2', level: 1, title: 'Wasted space in a static array',
      problem: 'A program declares int A[1000] (4 bytes each) but stores only 120 marks. How much memory is wasted?',
      steps: ['Total reserved = 1000 × 4 = 4000 bytes.', 'Used = 120 × 4 = 480 bytes.', 'Wasted = 4000 − 480 = 3520 bytes, 88% of the array.'],
      answer: '3520 bytes', verify: 'A dynamic structure would use only what is needed (plus pointer overhead) ✓.' },
    { t: 'callout', kind: 'analogy', text: 'Data structures are like ways of arranging books: a single shelf in order (array), a chain of notes each saying where the next book is (linked list), a pile where you only take from the top (stack), a family-tree chart (tree), or a map of which libraries are connected by roads (graph).' },
    { t: 'callout', kind: 'warn', text: 'A stack and a queue are LINEAR data structures. Exam options often list them with trees and graphs; do not mark them non-linear just because they have special rules.' },
    { t: 'callout', kind: 'tip', text: 'Memory hook: Linear = Line (array, linked list, stack, queue). Non-linear = Network or tree (tree, graph).' },
    { t: 'hinglish', text: 'Data structure matlab data ko memory mein is tarah rakhna ki kaam tez ho. Primitive: int, float, char. Non-primitive: array, list, tree. Linear (ek line mein): array, linked list, stack, queue. Non-linear: tree, graph. Static ka size fix, dynamic ka size run time par badalta hai.' },
    { t: 'check', id: 's1c', q: { type: 'mcq', q: 'Which of these is a non-linear data structure?', options: ['Stack', 'Queue', 'Graph', 'Array'], answer: 2, explain: 'A graph vertex can have many neighbours; the others are linear.' } }
  ] },
  { id: 's2', title: '2. Abstract data types and the standard operations', level: 1, blocks: [
    { t: 'p', text: 'An **abstract data type (ADT)** describes a type of data by **what values it can hold and what operations it allows**, together with the rules those operations obey, **without saying how they are implemented**. It is the “what”, not the “how”. A **data structure** is a concrete implementation of an ADT: it decides the memory layout and writes the code for each operation.' },
    { t: 'p', text: 'For example, the **Stack ADT** says: it holds a sequence of items; push(x) puts x on top; pop() removes and returns the top item; peek() returns the top without removing it; isEmpty() tells whether it is empty; and the last item pushed is the first popped (LIFO). Nothing here mentions arrays or pointers. The stack can be implemented with an array (with a top index) or with a linked list (with a top pointer). A program that uses only push, pop and peek works unchanged with either implementation. This separation is called **data abstraction** and is the same idea as encapsulation in object-oriented programming.' },
    { t: 'table', title: 'Some ADTs and their possible implementations', head: ['ADT', 'Key operations', 'Common implementations'], rows: [['List', 'insert, delete, get(i), find, length', 'array, linked list'], ['Stack', 'push, pop, peek, isEmpty', 'array with top index, linked list'], ['Queue', 'enqueue, dequeue, front, isEmpty', 'circular array, linked list'], ['Priority queue', 'insert, deleteMax/deleteMin', 'binary heap, sorted list'], ['Set / Map (dictionary)', 'insert, delete, search by key', 'hash table, balanced BST'], ['Graph', 'add vertex/edge, neighbours', 'adjacency matrix, adjacency list']] },
    { t: 'p', text: '**Standard operations** on any data structure (asked as a list in exams): **traversal** (visit every element once, for example to print or sum them), **searching** (find an element with a given value or key), **insertion** (add a new element), **deletion** (remove an element), **sorting** (arrange in order) and **merging** (combine two structures into one). Some books add **creation** and **updating**. The cost of each operation depends on the structure: an array gives instant access by index but slow insertion in the middle; a linked list is the opposite.' },
    { t: 'p', text: 'An algorithm for an ADT operation should be **correct** (gives the right answer for every valid input), **finite** (stops), **definite** (each step is clear) and **efficient** (uses little time and memory). Efficiency is measured by **time complexity** and **space complexity**, introduced in Section 9 and studied fully in ALG.1.' },
    { t: 'example', n: '2.1', level: 1, title: 'Interface versus implementation',
      problem: 'A Queue ADT is first implemented with an array, then changed to a linked list. Which parts of a program that uses the queue must change?',
      steps: ['The program calls only enqueue, dequeue, front and isEmpty.', 'Their meaning (FIFO) is the same in both implementations.', 'Only the code inside the queue module changes.'],
      answer: 'None of the user program changes; only the queue’s own code changes', verify: 'This is exactly what an ADT promises: the interface hides the implementation ✓.' },
    { t: 'example', n: '2.2', level: 2, title: 'Which operation is cheap?',
      problem: 'For an unsorted array of n elements, give the worst-case number of element visits for (a) printing all elements, (b) reading A[i], (c) searching for a value that is absent.',
      steps: ['(a) Traversal visits every element: n.', '(b) Indexing uses the address formula: 1 access, independent of n.', '(c) An unsuccessful linear search compares with all n elements.'],
      answer: '(a) n, (b) 1, (c) n', verify: 'In order: O(n), O(1), O(n) ✓.' },
    { t: 'callout', kind: 'analogy', text: 'An ADT is like a TV remote: you know what each button does (volume up, next channel), but not the circuit inside. Two TVs with different electronics can share the same kind of remote.' },
    { t: 'callout', kind: 'warn', text: 'An ADT is not a data structure. “Stack” is an ADT; “stack implemented with an array” is a data structure. Questions that ask “which is an ADT?” want the abstract name.' },
    { t: 'callout', kind: 'tip', text: 'Six standard operations: Traverse, Search, Insert, Delete, Sort, Merge (“TSIDSM”).' },
    { t: 'hinglish', text: 'ADT batata hai kya kya operations honge (what), kaise banega (how) nahi. Stack ADT: push, pop, peek. Usko array se banao ya linked list se, use karne wale program ko farq nahi padta. Standard operations: traverse, search, insert, delete, sort, merge.' },
    { t: 'check', id: 's2c', q: { type: 'mcq', q: 'An abstract data type specifies:', options: ['the memory layout of the data', 'the operations and their behaviour, not the implementation', 'the programming language to use', 'only the size of the data'], answer: 1, explain: 'An ADT is the “what”; a data structure is the “how”.' } }
  ] },
  { id: 's3', title: '3. One-dimensional arrays and address calculation', level: 1, blocks: [
    { t: 'p', text: 'An **array** is a collection of a **fixed number of elements of the same type**, stored in **consecutive (contiguous) memory locations**, and accessed by an **index**. The first element’s address is the **base address**. Because every element has the same size w bytes, the address of any element can be computed directly, so reading or writing A[i] takes the same short time whatever i is: **random access in O(1)**.' },
    { t: 'svg', title: 'An integer array in memory', svg: memSvg, caption: 'Each element sits w bytes after the previous one.' },
    { t: 'formula', name: 'Address of an element of a 1-D array', html: 'Address(A[i]) = B + w × (i − LB)', vars: [['B', 'base address (address of the first element A[LB])'], ['w', 'size of one element in bytes (or words)'], ['LB', 'lower bound: the first index (0 in C, Java and Python; can be any integer in Pascal-style declarations)'], ['i', 'index of the element wanted']] },
    { t: 'p', text: 'The number of elements of an array A[LB … UB] is **UB − LB + 1**, and it occupies **(UB − LB + 1) × w** bytes. In C, int A[10] has LB = 0 and UB = 9: 10 elements. Pascal-style arrays such as A[−5 … 5] have negative lower bounds; the same formula works because i − LB counts how many elements come before A[i]. Exam questions also use “words” instead of bytes; just keep the unit given.' },
    { t: 'example', n: '3.1', level: 1, title: 'A C array',
      engine: { fn: 'arrAddr', args: [500, 4, [[0, 9]], [7], 'row'], expect: { address: 528, total: 10, bytes: 40 } },
      problem: 'int A[10] starts at address 500 and each int takes 4 bytes. Find the address of A[7], the number of elements and the total bytes.',
      steps: ['LB = 0, so i − LB = 7.', 'Address = 500 + 4 × 7 = 528.', 'Elements = 9 − 0 + 1 = 10; bytes = 10 × 4 = 40.'],
      answer: 'A[7] at 528; 10 elements; 40 bytes', verify: 'A[9], the last element, is at 500 + 36 = 536, and 536 + 4 = 540 = 500 + 40 ✓.' },
    { t: 'example', n: '3.2', level: 1, title: 'A lower bound of 1',
      engine: { fn: 'arrAddr', args: [2000, 4, [[1, 50]], [25], 'row'], expect: { address: 2096, offset: 24 } },
      problem: 'A[1 … 50] has base address 2000 and 4 bytes per element. Find the address of A[25].',
      steps: ['Elements before A[25]: 25 − 1 = 24.', 'Address = 2000 + 4 × 24 = 2096.'],
      answer: '2096', verify: 'A common mistake is 2000 + 4 × 25 = 2100, which forgets the lower bound ✓.' },
    { t: 'example', n: '3.3', level: 2, title: 'A negative lower bound',
      engine: { fn: 'arrAddr', args: [1200, 2, [[-5, 5]], [3], 'row'], expect: { address: 1216, total: 11 } },
      problem: 'An array A[−5 … 5] of 2-byte elements starts at 1200. Find the address of A[3] and the number of elements.',
      steps: ['i − LB = 3 − (−5) = 8.', 'Address = 1200 + 2 × 8 = 1216.', 'Elements = 5 − (−5) + 1 = 11.'],
      answer: 'A[3] at 1216; 11 elements', verify: 'A[0] is the 6th element, at 1200 + 2 × 5 = 1210, and A[3] is 3 places later: 1210 + 6 = 1216 ✓.' },
    { t: 'p', text: '**Why arrays start at 0 in C.** With LB = 0 the formula becomes simply B + w × i, which saves a subtraction on every access. In C the array name itself is the base address, and A[i] is defined as *(A + i): the pointer A moved forward by i elements. That is why A[i] and i[A] mean the same thing in C, and why reading A[10] from int A[10] is not caught: it silently reads the memory just past the array (no bounds checking). Java and Python check bounds and raise an error (ArrayIndexOutOfBoundsException, IndexError).' },
    { t: 'callout', kind: 'analogy', text: 'An array is like houses numbered on one side of a straight road, all the same width. If house 0 is at the 1000-metre mark and each house is 4 metres wide, house 7 starts at 1000 + 4 × 7 = 1028 metres. You walk straight there without passing the others.' },
    { t: 'callout', kind: 'warn', text: 'Always subtract the lower bound. For A[1 … n], A[i] is at B + w(i − 1), not B + w·i.' },
    { t: 'callout', kind: 'tip', text: 'Number of elements = UB − LB + 1. The “+ 1” is the most forgotten part of the formula.' },
    { t: 'hinglish', text: 'Array mein same type ke elements lagaataar memory mein hote hain. Address(A[i]) = Base + w × (i − LB). Isliye kisi bhi element tak seedha pahunch sakte hain: O(1). Elements ki sankhya = UB − LB + 1.' },
    { t: 'check', id: 's3c', q: { type: 'mcq', q: 'A[1 … 100] of 2-byte elements starts at 300. The address of A[40] is:', options: ['380', '378', '340', '382'], answer: 1, explain: '300 + 2 × (40 − 1) = 378.' } }
  ] },
  { id: 's4', title: '4. Two-dimensional arrays: row-major and column-major order', level: 2, blocks: [
    { t: 'p', text: 'A **two-dimensional array** A[m][n] represents a table (a matrix) with m rows and n columns: m × n elements in all. Memory, however, is a single long line of addresses, so the table must be **laid out in one dimension**. There are two standard ways. In **row-major order** the whole first row is stored, then the whole second row, and so on. In **column-major order** the whole first column is stored, then the second column, and so on. C, C++, Java and Python (NumPy by default) use row-major order; Fortran, MATLAB and R use column-major order.' },
    { t: 'svg', title: 'Row-major and column-major layouts', svg: orderSvg, caption: 'The highlighted element a12 lands at a different position in each order.' },
    { t: 'formula', name: 'Row-major address', html: 'Address(A[i][j]) = B + w × [ (i − L<sub>r</sub>) × N + (j − L<sub>c</sub>) ]', vars: [['L<sub>r</sub>, L<sub>c</sub>', 'lower bounds of the row and column indexes'], ['N', 'number of columns = U<sub>c</sub> − L<sub>c</sub> + 1'], ['w', 'bytes per element']] },
    { t: 'formula', name: 'Column-major address', html: 'Address(A[i][j]) = B + w × [ (j − L<sub>c</sub>) × M + (i − L<sub>r</sub>) ]', vars: [['M', 'number of rows = U<sub>r</sub> − L<sub>r</sub> + 1']] },
    { t: 'p', text: 'The reasoning is the same as for a street of houses. In row-major order, to reach A[i][j] you skip (i − L<sub>r</sub>) complete rows, each holding N elements, and then (j − L<sub>c</sub>) elements of row i. In column-major order you skip (j − L<sub>c</sub>) complete columns of M elements each, then (i − L<sub>r</sub>) elements down column j. Notice: **row-major multiplies by the number of columns; column-major multiplies by the number of rows.**' },
    { t: 'steps', title: 'Method for any 2-D address question', items: ['Write down B, w and both index ranges.', 'Compute M (rows) and N (columns) with U − L + 1.', 'Compute the offsets i − L<sub>r</sub> and j − L<sub>c</sub>.', 'Row-major: elements before = (row offset) × N + (column offset). Column-major: (column offset) × M + (row offset).', 'Address = B + w × (elements before).'] },
    { t: 'example', n: '4.1', level: 1, title: 'Row-major with lower bounds of 1',
      engine: { fn: 'arrAddr', args: [100, 2, [[1, 10], [1, 15]], [5, 8], 'row'], expect: { address: 234, offset: 67 } },
      problem: 'A[1 … 10][1 … 15] is stored in row-major order from base address 100, 2 bytes per element. Find the address of A[5][8].',
      steps: ['M = 10 rows, N = 15 columns.', 'Row offset = 5 − 1 = 4; column offset = 8 − 1 = 7.', 'Elements before = 4 × 15 + 7 = 67.', 'Address = 100 + 2 × 67 = 234.'],
      answer: '234', verify: '4 full rows are 60 elements; 7 more in row 5 make 67 ✓.' },
    { t: 'example', n: '4.2', level: 1, title: 'The same element in column-major',
      engine: { fn: 'arrAddr', args: [100, 2, [[1, 10], [1, 15]], [5, 8], 'col'], expect: { address: 248, offset: 74 } },
      problem: 'Find the address of A[5][8] for the same array stored in column-major order.',
      steps: ['Column offset = 7, each column holds M = 10 elements.', 'Elements before = 7 × 10 + 4 = 74.', 'Address = 100 + 2 × 74 = 248.'],
      answer: '248', verify: 'Different order, different answer; both are correct for their order ✓.' },
    { t: 'example', n: '4.3', level: 2, title: 'Negative lower bounds',
      engine: { fn: 'arrAddr', args: [1000, 4, [[-2, 2], [2, 22]], [1, 5], 'row'], expect: { address: 1264, sizes: [5, 21] } },
      problem: 'A[−2 … 2][2 … 22] has base address 1000 and 4 bytes per element. Find the address of A[1][5] in row-major order.',
      steps: ['M = 2 − (−2) + 1 = 5 rows; N = 22 − 2 + 1 = 21 columns.', 'Row offset = 1 − (−2) = 3; column offset = 5 − 2 = 3.', 'Elements before = 3 × 21 + 3 = 66.', 'Address = 1000 + 4 × 66 = 1264.'],
      answer: '1264', verify: 'Total size 5 × 21 × 4 = 420 bytes, and 1264 is inside 1000 … 1419 ✓.' },
    { t: 'example', n: '4.4', level: 2, title: 'Negative lower bounds, column-major',
      engine: { fn: 'arrAddr', args: [1000, 4, [[-2, 2], [2, 22]], [1, 5], 'col'], expect: { address: 1072, offset: 18 } },
      problem: 'Find the address of A[1][5] in the same array stored in column-major order.',
      steps: ['Column offset = 3, each column has M = 5 elements: 3 × 5 = 15.', 'Plus row offset 3: 18 elements before.', 'Address = 1000 + 4 × 18 = 1072.'],
      answer: '1072', verify: 'Column-major multiplies by the number of rows (5), not columns ✓.' },
    { t: 'example', n: '4.5', level: 2, title: 'A matrix of 10 rows and 20 columns',
      engine: { fn: 'arrAddr', args: [4000, 2, [[1, 10], [1, 20]], [4, 6], 'row'], expect: { address: 4130, last: 4398 } },
      problem: 'A[1 … 10][1 … 20] of 2-byte elements starts at 4000. Find the address of A[4][6] in row-major order and the address of the last element.',
      steps: ['Elements before A[4][6] = 3 × 20 + 5 = 65; address = 4000 + 130 = 4130.', 'Total elements 200; last element is number 199 from 0: 4000 + 2 × 199 = 4398.'],
      answer: 'A[4][6] at 4130; last element at 4398', verify: 'In column-major the same A[4][6] would be at 4000 + 2 × (5 × 10 + 3) = 4106 ✓.' },
    { t: 'p', text: '**Why the order matters in practice.** Programs run fastest when they read memory in the order it is stored, because the cache brings in neighbouring bytes together (locality of reference, COA.3). In C, a loop with the row index outside and the column index inside (for i … for j … A[i][j]) walks memory in order; swapping the loops jumps N elements at every step and can be several times slower on large matrices.' },
    { t: 'callout', kind: 'analogy', text: 'Reading a page of a book line by line is row-major; reading a newspaper column by column is column-major. The words are the same; the order you meet them differs.' },
    { t: 'callout', kind: 'warn', text: 'Row-major: multiply the ROW offset by the number of COLUMNS. Column-major: multiply the COLUMN offset by the number of ROWS. Mixing these up is the classic mistake.' },
    { t: 'callout', kind: 'tip', text: 'If no order is given in a C question, assume row-major, because C stores arrays row by row.' },
    { t: 'hinglish', text: 'Do-dimensional array memory mein ek line mein rakha jaata hai. Row-major: pehle poori pehli row, phir doosri (C, Java, Python). Column-major: pehle poora pehla column (Fortran). Row-major address = B + w[(i − Lr) × columns + (j − Lc)]. Column-major = B + w[(j − Lc) × rows + (i − Lr)].' },
    { t: 'check', id: 's4c', q: { type: 'mcq', q: 'Which language stores 2-D arrays in column-major order?', options: ['C', 'Java', 'Fortran', 'Python (NumPy default)'], answer: 2, explain: 'Fortran, MATLAB and R use column-major order.' } }
  ] },
  { id: 's5', title: '5. Multi-dimensional arrays and reverse address problems', level: 3, blocks: [
    { t: 'p', text: 'The same idea extends to any number of dimensions. An array A[L₁ … U₁][L₂ … U₂] … [Lₖ … Uₖ] has sizes Sₘ = Uₘ − Lₘ + 1 and S₁ × S₂ × … × Sₖ elements. In **row-major** order the **last** index changes fastest; in **column-major** order the **first** index changes fastest. The number of elements before A[i₁][i₂]…[iₖ] is a sum: each index offset (iₘ − Lₘ) is multiplied by the product of the sizes of all the dimensions that change faster than it.' },
    { t: 'formula', name: 'Row-major address for a 3-D array A[S₁][S₂][S₃]', html: 'B + w × [ (i − L₁)·S₂·S₃ + (j − L₂)·S₃ + (k − L₃) ]', vars: [['S₂, S₃', 'sizes of the 2nd and 3rd dimensions']] },
    { t: 'formula', name: 'Column-major address for a 3-D array', html: 'B + w × [ (k − L₃)·S₁·S₂ + (j − L₂)·S₁ + (i − L₁) ]', vars: [['S₁, S₂', 'sizes of the 1st and 2nd dimensions']] },
    { t: 'p', text: 'One way to picture a 3-D array A[pages][rows][columns] is a book of tables: row-major order stores page 0 completely (row by row), then page 1, and so on. To reach A[i][j][k] you skip i whole pages (each S₂ × S₃ elements), then j whole rows of page i (each S₃ elements), then k elements.' },
    { t: 'example', n: '5.1', level: 2, title: 'A 3-D array in both orders',
      engine: { fn: 'arrAddr', args: [2000, 4, [[1, 5], [1, 4], [1, 3]], [3, 2, 2], 'row'], expect: { address: 2112, offset: 28, total: 60 } },
      problem: 'A[1 … 5][1 … 4][1 … 3] has base 2000 and 4 bytes per element. Find the address of A[3][2][2] in row-major order.',
      steps: ['Sizes S₁ = 5, S₂ = 4, S₃ = 3; total 60 elements.', 'Offsets: 3 − 1 = 2, 2 − 1 = 1, 2 − 1 = 1.', 'Elements before = 2 × (4 × 3) + 1 × 3 + 1 = 24 + 3 + 1 = 28.', 'Address = 2000 + 4 × 28 = 2112.'],
      answer: '2112', verify: 'Each “page” of a 4 × 3 table holds 12 elements; two full pages are 24 ✓.' },
    { t: 'example', n: '5.2', level: 3, title: 'The same element in column-major',
      engine: { fn: 'arrAddr', args: [2000, 4, [[1, 5], [1, 4], [1, 3]], [3, 2, 2], 'col'], expect: { address: 2108, offset: 27 } },
      problem: 'Find the address of A[3][2][2] in the same array stored in column-major order.',
      steps: ['In column-major order the first index changes fastest.', 'Elements before = (2 − 1) × (5 × 4) + (2 − 1) × 5 + (3 − 1) = 20 + 5 + 2 = 27.', 'Address = 2000 + 4 × 27 = 2108.'],
      answer: '2108', verify: 'Weights are 1 for the first index, 5 for the second and 20 for the third ✓.' },
    { t: 'example', n: '5.3', level: 3, title: 'A C-style 3-D array',
      engine: { fn: 'arrAddr', args: [1500, 8, [[0, 3], [0, 4], [0, 5]], [2, 3, 4], 'row'], expect: { address: 2156, offset: 82, bytes: 960 } },
      problem: 'double A[4][5][6] (8 bytes each) starts at 1500. Find the address of A[2][3][4] and the size of the array.',
      steps: ['C uses row-major order with lower bounds 0.', 'Elements before = 2 × (5 × 6) + 3 × 6 + 4 = 60 + 18 + 4 = 82.', 'Address = 1500 + 8 × 82 = 2156.', 'Size = 4 × 5 × 6 × 8 = 960 bytes.'],
      answer: 'A[2][3][4] at 2156; 960 bytes', verify: 'The last element A[3][4][5] is at 1500 + 8 × 119 = 2452 ✓.' },
    { t: 'p', text: '**Reverse problems.** Some questions give an address and ask for something else: the base address, the element size, or a dimension. Write the general formula with the unknown as a letter and solve the equation. These need no new theory, only care with the offsets.' },
    { t: 'example', n: '5.4', level: 2, title: 'Finding the base address',
      engine: { fn: 'arrAddr', args: [2080, 4, [[0, 19], [0, 49]], [5, 10], 'row'], expect: { address: 3120 } },
      problem: 'A[20][50] is stored in row-major order with 4 bytes per element. A[5][10] is at address 3120. What is the base address?',
      steps: ['Elements before A[5][10] = 5 × 50 + 10 = 260.', '3120 = B + 4 × 260 = B + 1040.', 'B = 3120 − 1040 = 2080.'],
      answer: 'Base address 2080', verify: 'Putting B = 2080 back gives 2080 + 1040 = 3120 ✓.' },
    { t: 'example', n: '5.5', level: 3, title: 'Finding the number of columns',
      engine: { fn: 'arrAddr', args: [1000, 1, [[0, 4], [0, 9]], [2, 3], 'row'], expect: { address: 1023 } },
      problem: 'A character array A[5][C] (1 byte each) is stored row-major from address 1000. A[2][3] is at 1023. Find C.',
      steps: ['Address = 1000 + 1 × (2 × C + 3) = 1023.', '2C + 3 = 23, so C = 10.'],
      answer: 'C = 10 columns', verify: 'With 10 columns: 1000 + 2 × 10 + 3 = 1023 ✓.' },
    { t: 'callout', kind: 'analogy', text: 'A 3-D array is like a building: floor, corridor, room. To reach room k of corridor j on floor i, you climb past i whole floors, walk past j whole corridors, then count k rooms.' },
    { t: 'callout', kind: 'warn', text: 'In row-major order the LAST index changes fastest, so it has weight 1. In column-major order the FIRST index has weight 1. Getting the weights backwards gives a wrong but believable answer.' },
    { t: 'callout', kind: 'tip', text: 'Check every answer: it must lie between the base address and base + w × (total − 1).' },
    { t: 'hinglish', text: 'Teen ya zyada dimension mein bhi wahi tarika: har index ka offset × uske baad wale (row-major) ya pehle wale (column-major) dimensions ke size ka guna. Reverse sawaal mein formula likho, ek cheez unknown rakho, aur equation hal karo.' },
    { t: 'check', id: 's5c', q: { type: 'mcq', q: 'In row-major order of A[4][5][6] (lower bounds 0), how many elements come before A[1][0][0]?', options: ['6', '24', '30', '120'], answer: 2, explain: 'One full “page” of 5 × 6 = 30 elements.' } }
  ] },
  { id: 's6', title: '6. Traversal, insertion and deletion in arrays', level: 2, blocks: [
    { t: 'p', text: 'Because an array occupies one unbroken block, its elements must stay **packed together without gaps**. Reading or changing A[i] is instant, but **inserting** a new element in the middle needs room to be made by **shifting** every later element one place to the right, and **deleting** an element leaves a hole that is closed by shifting every later element one place to the left. The number of shifts, not the comparison count, decides the cost.' },
    { t: 'steps', title: 'Insert x at position p in an array holding n elements (positions 1 … n)', items: ['Check that there is space (n < capacity); otherwise report overflow.', 'For k = n down to p: A[k + 1] = A[k]. Move from the END backwards, or values are overwritten.', 'A[p] = x.', 'n = n + 1.', 'Shifts = n − p + 1 (counting with the old n).'] },
    { t: 'steps', title: 'Delete the element at position p', items: ['Check that the array is not empty (underflow) and 1 ≤ p ≤ n.', 'Save item = A[p] if it is needed.', 'For k = p to n − 1: A[k] = A[k + 1]. Move from the FRONT forwards.', 'n = n − 1.', 'Shifts = n − p (counting with the old n).'] },
    { t: 'example', n: '6.1', level: 1, title: 'One insertion and one deletion',
      engine: { fn: 'arrOps', args: [[10, 20, 30, 40, 50], [['i', 2, 15], ['d', 4]]], expect: { array: [10, 15, 20, 40, 50], shifts: 6 } },
      problem: 'The array holds 10, 20, 30, 40, 50. Insert 15 at position 2, then delete the element at position 4. Show the array and count the shifts.',
      steps: ['Insert 15 at 2: move 50, 40, 30, 20 one place right (4 shifts) → 10, 15, 20, 30, 40, 50.', 'Delete position 4 (value 30): move 40 and 50 one place left (2 shifts) → 10, 15, 20, 40, 50.', 'Total shifts = 4 + 2 = 6.'],
      answer: '10, 15, 20, 40, 50 after 6 shifts', verify: 'Insertion shifts n − p + 1 = 5 − 2 + 1 = 4; deletion shifts n − p = 6 − 4 = 2 ✓.' },
    { t: 'example', n: '6.2', level: 1, title: 'Best and worst positions',
      engine: { fn: 'arrOps', args: [[5, 10, 15, 20, 25, 30], [['i', 1, 1]]], expect: { shifts: 6, array: [1, 5, 10, 15, 20, 25, 30] } },
      problem: 'An array holds 6 elements. How many shifts does inserting at the front need? At the end?',
      steps: ['At the front (p = 1): all 6 elements move: 6 shifts.', 'At the end (p = 7): nothing moves: 0 shifts.'],
      answer: 'Front: 6 shifts (worst). End: 0 shifts (best).', verify: 'This is why appending to an array is O(1) but inserting at the front is O(n) ✓.' },
    { t: 'example', n: '6.3', level: 2, title: 'Deleting twice from the front',
      engine: { fn: 'arrOps', args: [[5, 10, 15, 20, 25, 30], [['d', 2], ['d', 1]]], expect: { array: [15, 20, 25, 30], shifts: 8 } },
      problem: 'From 5, 10, 15, 20, 25, 30 delete position 2, then position 1. Count the shifts.',
      steps: ['Delete position 2 (10): 4 elements move left → 5, 15, 20, 25, 30.', 'Delete position 1 (5): 4 elements move left → 15, 20, 25, 30.', 'Total 8 shifts.'],
      answer: '15, 20, 25, 30 after 8 shifts', verify: 'Each deletion moves the elements after it: 6 − 2 = 4 and 5 − 1 = 4 ✓.' },
    { t: 'p', text: '**Average cost.** If the insertion position is equally likely to be any of the n + 1 places, the average number of shifts is (n + (n − 1) + … + 0)/(n + 1) = **n/2**. For deletion from any of the n positions the average is (n − 1)/2. Both are **O(n)**. Linear search in an unsorted array costs (n + 1)/2 comparisons on average when the key is present and n when it is absent. **Traversal** (visit each element once) is always exactly n steps, Θ(n). **Merging** two sorted arrays of sizes m and n into a third array takes m + n moves.' },
    { t: 'example', n: '6.4', level: 2, title: 'Average cost of a search',
      engine: { fn: 'linearAvg', args: [100], expect: { successful: 50.5, unsuccessful: 100 } },
      problem: 'An unsorted array has 100 distinct elements. What is the average number of comparisons in a successful linear search, and in an unsuccessful one?',
      steps: ['Successful: the key is equally likely at positions 1 … 100: average (1 + 100)/2 = 50.5.', 'Unsuccessful: every element is compared: 100.'],
      answer: '50.5 and 100', verify: 'Both grow linearly with n: O(n) ✓.' },
    { t: 'p', text: '**A useful trick.** If the order of elements does not matter (for example a set of roll numbers), delete A[p] by copying the LAST element into position p and reducing n by one. This needs **one move instead of n − p**. Similarly, an unordered insert just appends at the end in O(1). Order costs time; when you do not need it, do not pay for it.' },
    { t: 'callout', kind: 'analogy', text: 'Inserting into an array is like a new student squeezing into the middle of a bench that is already full: everyone to the right must shuffle along one seat.' },
    { t: 'callout', kind: 'warn', text: 'For insertion, shift from the LAST element backwards (right to left). Shifting from the insertion point forwards copies the same value into every later cell.' },
    { t: 'callout', kind: 'tip', text: 'Shifts for insert at p = n − p + 1; for delete at p = n − p. Both average about n/2: O(n).' },
    { t: 'hinglish', text: 'Array mein beech mein insert karne ke liye baad wale saare elements ek jagah right khiskaane padte hain (n − p + 1 shifts), aur delete karne par left (n − p shifts). Isliye insert/delete O(n), lekin A[i] padhna O(1). Order zaroori na ho to aakhri element ko khaali jagah par rakh do: ek hi move.' },
    { t: 'check', id: 's6c', q: { type: 'mcq', q: 'An array holds 20 elements. How many elements move when the element at position 5 is deleted?', options: ['5', '15', '16', '20'], answer: 1, explain: 'n − p = 20 − 5 = 15 elements move left.' } }
  ] },
  { id: 's7', title: '7. Special matrices: triangular, diagonal, tridiagonal and symmetric', level: 3, blocks: [
    { t: 'p', text: 'Many matrices in real problems have a fixed pattern of zeros. Storing all n² cells wastes memory on values we already know. A **special matrix** is stored by keeping only the cells that can be non-zero, packed into a one-dimensional array, together with a formula that maps (i, j) to a position k in that array. The four patterns in the syllabus are:' },
    { t: 'table', title: 'Special square matrices of order n', head: ['Matrix', 'Non-zero cells', 'Count stored', 'Zero when'], rows: [
      ['Lower triangular', 'on and below the main diagonal', 'n(n + 1)/2', 'i &lt; j'],
      ['Upper triangular', 'on and above the main diagonal', 'n(n + 1)/2', 'i &gt; j'],
      ['Diagonal', 'only the main diagonal', 'n', 'i ≠ j'],
      ['Tridiagonal (band)', 'main diagonal and the two next to it', '3n − 2', '|i − j| &gt; 1'],
      ['Symmetric', 'a<sub>ij</sub> = a<sub>ji</sub>; store one triangle', 'n(n + 1)/2', '(nothing is zero; half is repeated)']] },
    { t: 'svg', title: 'Packing a lower triangular matrix row by row', svg: triSvg, caption: 'Only the 10 shaded cells of a 4 × 4 lower triangular matrix are stored; a32 is the 5th of them.' },
    { t: 'p', text: '**Lower triangular, row-major (1-based).** Before row i there are rows 1 … i − 1, holding 1 + 2 + … + (i − 1) = i(i − 1)/2 cells. Inside row i, a<sub>ij</sub> is the j-th stored cell. So k = i(i − 1)/2 + j. **Lower triangular, column-major:** before column j sit columns 1 … j − 1, holding n + (n − 1) + … + (n − j + 2) cells = (j − 1)n − (j − 1)(j − 2)/2, and inside column j the element is the (i − j + 1)-th. **Upper triangular** is the mirror image: row-major upper behaves like column-major lower with i and j swapped, and column-major upper gives k = j(j − 1)/2 + i.' },
    { t: 'formula', name: 'Position of a<sub>ij</sub> (1-based, i ≥ j) in a lower triangular matrix, row-major', html: 'k = i(i − 1)/2 + j', vars: [['k', 'position in the 1-D array, counting from 1'], ['address', 'B + w × (k − 1)']] },
    { t: 'formula', name: 'Lower triangular, column-major', html: 'k = (j − 1)·n − (j − 1)(j − 2)/2 + (i − j + 1)', vars: [['n', 'order of the matrix']] },
    { t: 'formula', name: 'Tridiagonal matrix, row-major (|i − j| ≤ 1)', html: 'k = 2i + j − 2', vars: [['3n − 2', 'cells stored']] },
    { t: 'example', n: '7.1', level: 2, title: 'Lower triangular, row-major',
      engine: { fn: 'matIndex', args: [10, 7, 4, 'lower', 'row'], expect: { k: 25, count: 55, saved: 45 } },
      problem: 'A 10 × 10 lower triangular matrix is stored row by row in a 1-D array. Find the position of a<sub>74</sub> and the memory saved.',
      steps: ['Rows 1 … 6 hold 1 + 2 + … + 6 = 21 cells.', 'a<sub>74</sub> is the 4th cell of row 7: k = 21 + 4 = 25.', 'Stored = 10 × 11/2 = 55 cells instead of 100: 45 cells saved.'],
      answer: 'Position 25; 45 cells saved', verify: 'Formula: 7 × 6/2 + 4 = 25 ✓.' },
    { t: 'example', n: '7.2', level: 3, title: 'The same element, column-major',
      engine: { fn: 'matIndex', args: [10, 7, 4, 'lower', 'col'], expect: { k: 31 } },
      problem: 'Find the position of a<sub>74</sub> when the same matrix is stored column by column.',
      steps: ['Columns 1, 2 and 3 hold 10 + 9 + 8 = 27 cells.', 'Column 4 starts at row 4, so a<sub>74</sub> is its (7 − 4 + 1) = 4th cell.', 'k = 27 + 4 = 31.'],
      answer: 'Position 31', verify: 'Formula: 3 × 10 − 3 × 2/2 + 4 = 30 − 3 + 4 = 31 ✓.' },
    { t: 'example', n: '7.3', level: 2, title: 'Upper triangular, row-major',
      engine: { fn: 'matIndex', args: [10, 3, 8, 'upper', 'row'], expect: { k: 25 } },
      problem: 'A 10 × 10 upper triangular matrix is stored row by row. Find the position of a<sub>38</sub>.',
      steps: ['Row 1 holds 10 cells (columns 1 … 10); row 2 holds 9 (columns 2 … 10).', 'Row 3 starts at column 3, so a<sub>38</sub> is its (8 − 3 + 1) = 6th cell.', 'k = 10 + 9 + 6 = 25.'],
      answer: 'Position 25', verify: 'Formula (i − 1)n − (i − 1)(i − 2)/2 + (j − i + 1) = 2 × 10 − (2 × 1)/2 + 6 = 20 − 1 + 6 = 25 ✓.' },
    { t: 'example', n: '7.4', level: 3, title: 'A tridiagonal matrix',
      engine: { fn: 'matIndex', args: [100, 50, 51, 'tri'], expect: { k: 149, count: 298 } },
      problem: 'A 100 × 100 tridiagonal matrix is stored row-major in a 1-D array. Find the position of a<sub>50,51</sub> and the number of cells stored.',
      steps: ['Row 1 has 2 cells; rows 2 … 49 have 3 each: 2 + 48 × 3 = 146 cells before row 50.', 'Row 50 holds a<sub>50,49</sub>, a<sub>50,50</sub>, a<sub>50,51</sub>; ours is the 3rd: k = 149.', 'Formula check: 2 × 50 + 51 − 2 = 149.', 'Cells = 3 × 100 − 2 = 298.'],
      answer: 'Position 149; 298 cells', verify: '298 instead of 10,000 cells: about 3% of the space ✓.' },
    { t: 'example', n: '7.5', level: 1, title: 'An element that is always zero',
      engine: { fn: 'matIndex', args: [5, 2, 4, 'lower', 'row'], expect: { k: null, zero: true, count: 15 } },
      problem: 'In a 5 × 5 lower triangular matrix, where is a<sub>24</sub> stored?',
      steps: ['i = 2 &lt; j = 4, so the cell is above the diagonal.', 'It is always 0 and is NOT stored; the access function returns 0 without touching the array.'],
      answer: 'Not stored (it is 0)', verify: 'Only 5 × 6/2 = 15 cells are stored ✓.' },
    { t: 'p', text: '**Diagonal matrix:** store a<sub>ii</sub> at position i; n cells. **Symmetric matrix:** a<sub>ij</sub> = a<sub>ji</sub>, so store only the lower triangle; to read a<sub>ij</sub> with i &lt; j, read a<sub>ji</sub> instead. The same n(n + 1)/2 formula works, and the saving approaches half for large n.' },
    { t: 'callout', kind: 'analogy', text: 'A staircase-shaped bookshelf: shelf 1 holds 1 book, shelf 2 holds 2, and so on. To find book j on shelf i, count all the books on the shelves below (i(i − 1)/2) and add j.' },
    { t: 'callout', kind: 'warn', text: 'Check whether the question counts positions from 0 or from 1. The 1-based k becomes the 0-based index k − 1, and the address is B + w(k − 1).' },
    { t: 'callout', kind: 'tip', text: 'Self-check a triangular formula with a tiny 3 × 3 matrix written out by hand: a11 = 1, a21 = 2, a22 = 3, a31 = 4, a32 = 5, a33 = 6 (lower, row-major).' },
    { t: 'hinglish', text: 'Special matrix mein bahut se cells hamesha zero hote hain, isliye sirf non-zero hissa 1-D array mein rakhte hain. Lower triangular row-major: k = i(i − 1)/2 + j. Kul n(n + 1)/2 cells. Tridiagonal mein 3n − 2 cells, k = 2i + j − 2. Symmetric mein ek triangle hi kaafi hai.' },
    { t: 'check', id: 's7c', q: { type: 'mcq', q: 'How many cells are stored for a 20 × 20 lower triangular matrix?', options: ['200', '210', '400', '58'], answer: 1, explain: 'n(n + 1)/2 = 20 × 21/2 = 210.' } }
  ] },
  { id: 's8', title: '8. Sparse matrices: triplet form, transpose and linked representation', level: 3, blocks: [
    { t: 'p', text: 'A **sparse matrix** is one in which **most elements are zero**, with no fixed pattern (unlike a triangular matrix). Examples are a road map stored as a city-to-city distance table, a Facebook-style friend table, or the term-document tables used by search engines: millions of cells, almost all zero. Storing every zero wastes memory and time. Instead we store only the non-zero values together with their positions.' },
    { t: 'p', text: '**Triplet (3-tuple) representation.** Use an array of rows, each holding (row, column, value). Row 0 is a **header** holding (number of rows, number of columns, number of non-zero values). The triplets are kept **sorted by row, then by column**, so the matrix can be scanned in the same order as a normal row-major traversal. With t non-zero values the triplet array needs 3(t + 1) cells, against r × c for the dense matrix.' },
    { t: 'svg', title: 'A 4 × 5 sparse matrix and its triplet table', svg: sparseSvg, caption: 'Five non-zero values out of 20 cells; the triplet table keeps 6 rows of 3 cells.' },
    { t: 'example', n: '8.1', level: 2, title: 'Build the triplet table',
      engine: { fn: 'sparse', args: [[[0, 3, 0, 0, 0], [0, 0, 0, 8, 0], [5, 0, 0, 0, 6], [0, 0, 9, 0, 0]]], expect: { nonZero: 5, triplets: [[0, 1, 3], [1, 3, 8], [2, 0, 5], [2, 4, 6], [3, 2, 9]], tripletCells: 18, sparsity: 0.75 } },
      problem: 'Write the triplet representation (0-based) of the 4 × 5 matrix with rows 0 3 0 0 0 / 0 0 0 8 0 / 5 0 0 0 6 / 0 0 9 0 0. Find the storage and the sparsity.',
      steps: ['Header: (4, 5, 5).', 'Scan row by row: (0, 1, 3), (1, 3, 8), (2, 0, 5), (2, 4, 6), (3, 2, 9).', 'Cells = 3 × (5 + 1) = 18 against 4 × 5 = 20 for the dense form.', 'Sparsity = zeros / total = 15/20 = 0.75 (75%).'],
      answer: '6 rows × 3 columns = 18 cells; sparsity 75%', verify: 'Five values, sorted by row then column ✓.' },
    { t: 'p', text: '**When is the triplet form worth it?** Only when 3(t + 1) &lt; r × c, that is t &lt; r·c/3 − 1. For the small 4 × 5 example the saving is only 2 cells, but for a 1000 × 1000 matrix with 5000 non-zeros it is 15,003 cells instead of 1,000,000.' },
    { t: 'example', n: '8.2', level: 2, title: 'Break-even check',
      engine: { fn: 'sparse', args: [[[0, 0, 3, 0], [0, 0, 0, 0], [5, 0, 0, 7], [0, 2, 0, 0]]], expect: { nonZero: 4, denseCells: 16, tripletCells: 15, worthIt: true } },
      problem: 'A 4 × 4 matrix has 4 non-zero values. Is the triplet form smaller than the dense form?',
      steps: ['Dense: 16 cells.', 'Triplet: 3 × (4 + 1) = 15 cells.', '15 &lt; 16, so it is (just) smaller.'],
      answer: 'Yes: 15 cells against 16', verify: 'With 5 non-zeros it would need 18 cells, more than 16: not worth it ✓.' },
    { t: 'p', text: '**Simple transpose.** The transpose swaps each (row, col, value) to (col, row, value). Swapping alone breaks the sorted order, so the simple method scans the triplet list once for each column c = 0 … cols − 1 and copies out the triplets whose column is c. That costs O(cols × t). The **fast transpose** first counts how many values each column has, computes the starting position of each column in the result, then places every triplet directly in one pass: O(cols + t).' },
    { t: 'example', n: '8.3', level: 3, title: 'Transpose in triplet form',
      engine: { fn: 'sparse', args: [[[0, 3, 0, 0, 0], [0, 0, 0, 8, 0], [5, 0, 0, 0, 6], [0, 0, 9, 0, 0]]], expect: { transpose: [[0, 2, 5], [1, 0, 3], [2, 3, 9], [3, 1, 8], [4, 2, 6]] } },
      problem: 'Write the sorted triplet table of the transpose of the matrix in Example 8.1.',
      steps: ['Swap row and column in each triplet: (1,0,3), (3,1,8), (0,2,5), (4,2,6), (2,3,9).', 'Sort by the new row (old column): (0,2,5), (1,0,3), (2,3,9), (3,1,8), (4,2,6).', 'Header becomes (5, 4, 5).'],
      answer: '(0,2,5), (1,0,3), (2,3,9), (3,1,8), (4,2,6)', verify: 'Fast transpose: column counts 1,1,1,1,1 give start positions 0,1,2,3,4 ✓.' },
    { t: 'steps', title: 'Fast transpose in four steps', items: ['count[c] = number of triplets with column c, for every column.', 'start[0] = 0; start[c] = start[c − 1] + count[c − 1].', 'For each triplet (r, c, v) in order: put (c, r, v) at position start[c], then start[c] = start[c] + 1.', 'Write the header (cols, rows, t).'] },
    { t: 'p', text: '**Linked representation.** When values are inserted and deleted often, an array of triplets needs shifting (Section 6). A linked form avoids this: each non-zero becomes a node (row, col, value, next). One simple design keeps an array of row-head pointers, each pointing to a linked list of that row’s non-zero nodes in column order. A fuller design (the orthogonal list) gives each node a right pointer and a down pointer, so both rows and columns can be walked. The cost is extra memory for the pointers.' },
    { t: 'lab', lab: 'array', name: 'Array and matrix storage lab', text: 'Work out the address of any element of a 1-D, 2-D or 3-D array in either order, count shifts for insertions and deletions, find positions in triangular and tridiagonal matrices, and build the triplet form and transpose of a sparse matrix.' },
    { t: 'callout', kind: 'analogy', text: 'A class register where only absentees are written down: instead of ticking 60 names every day, you note “Roll 12, day 5, absent”. That note is a triplet.' },
    { t: 'callout', kind: 'warn', text: 'Do not forget the header row: storage is 3(t + 1), not 3t. Also keep triplets sorted by row, then column; questions often test the transposed table’s order.' },
    { t: 'callout', kind: 'tip', text: 'Sparsity = number of zeros ÷ total cells. A matrix is usually called sparse when sparsity is above about two-thirds.' },
    { t: 'hinglish', text: 'Sparse matrix mein zyada tar zero hote hain. Sirf non-zero ko (row, column, value) triplet mein rakho, upar header (rows, cols, count). Jagah 3(t + 1). Transpose mein row-column swap karke dobara sort karo; fast transpose O(cols + t) mein karta hai.' },
    { t: 'check', id: 's8c', q: { type: 'mcq', q: 'A 6 × 6 matrix has 8 non-zero values. How many cells does its triplet form (with header) need?', options: ['24', '27', '36', '18'], answer: 1, explain: '3 × (8 + 1) = 27 cells, less than 36.' } }
  ] },
  { id: 's9', title: '9. Introduction to complexity for array operations', level: 2, blocks: [
    { t: 'p', text: 'Different ways of solving the same problem take different amounts of **time** and **memory**. We measure them not in seconds (which depend on the computer) but by how the number of basic steps grows with the input size n. **Big-O** gives an upper bound on growth: O(1) constant, O(log n) logarithmic, O(n) linear, O(n log n), O(n²) quadratic. Chapter ALG.1 covers the full theory; here we apply it to arrays.' },
    { t: 'table', title: 'Cost of array operations', head: ['Operation', 'Unsorted array', 'Sorted array', 'Why'], rows: [
      ['Read or write A[i]', 'O(1)', 'O(1)', 'address formula'],
      ['Search for a key', 'O(n) linear', 'O(log n) binary', 'binary search halves the range'],
      ['Insert at the end', 'O(1)', 'O(n)', 'sorted order may need shifting'],
      ['Insert at position p', 'O(n)', 'O(n)', 'n − p + 1 shifts'],
      ['Delete at position p', 'O(n)', 'O(n)', 'n − p shifts'],
      ['Traverse all elements', 'Θ(n)', 'Θ(n)', 'each element visited once'],
      ['Find minimum', 'O(n)', 'O(1)', 'sorted: it is A[1]'],
      ['Merge two arrays (m, n)', 'O(m + n)', 'O(m + n)', 'one pass over each']] },
    { t: 'p', text: '**Counting steps in loops.** A single loop that runs n times does O(n) work. Two nested loops, each running n times, do n × n = n² iterations. A loop whose variable doubles (i = i × 2) runs about log₂ n times.' },
    { t: 'example', n: '9.1', level: 1, title: 'Two nested loops',
      engine: { fn: 'loopCount', args: [16, 'i=1; i<=n; i++', 'j=1; j<=n; j++'], expect: { count: 256 } },
      problem: 'How many times does the inner statement run when n = 16? for (i = 1; i &lt;= n; i++) for (j = 1; j &lt;= n; j++) sum += A[i][j];',
      steps: ['The outer loop runs 16 times.', 'For each, the inner loop runs 16 times.', 'Total = 16 × 16 = 256.'],
      answer: '256 times: O(n²)', verify: 'Visiting every cell of a 16 × 16 matrix once is 256 visits ✓.' },
    { t: 'p', text: '**Dynamic arrays and amortized cost.** Python lists, Java ArrayList and C++ vector grow automatically. When the array is full, a new array of **double the capacity** is allocated and all elements are copied. A single append can therefore cost O(n), but such copies are rare. Spread over many appends, the total work per append stays a small constant: the **amortized** cost is O(1).' },
    { t: 'example', n: '9.2', level: 3, title: 'Amortized cost of appends',
      engine: { fn: 'dynArray', args: [10], expect: { copies: 15, total: 25, amortized: 2.5, resizes: 4, capacity: 16 } },
      problem: 'A dynamic array starts with capacity 1 and doubles when full. Count the copies and the average cost per append for 10 appends.',
      steps: ['Resizes happen when inserting the 2nd, 3rd, 5th and 9th elements, copying 1, 2, 4 and 8 elements: 15 copies.', 'Plus 10 writes for the new elements: 25 steps.', 'Average = 25/10 = 2.5 steps per append; final capacity 16.'],
      answer: '15 copies, 2.5 steps per append on average', verify: 'Copies 1 + 2 + 4 + 8 = 15 &lt; 2n, so the average stays below 3 ✓.' },
    { t: 'example', n: '9.3', level: 3, title: 'The same with 100 appends',
      engine: { fn: 'dynArray', args: [100], expect: { copies: 127, capacity: 128 } },
      problem: 'Repeat for 100 appends.',
      steps: ['Copies = 1 + 2 + 4 + … + 64 = 127.', 'Total = 127 + 100 = 227; average 2.27.', 'Capacity reaches 128.'],
      answer: '127 copies; about 2.27 steps per append', verify: 'Average stays bounded by 3 however large n grows: O(1) amortized ✓.' },
    { t: 'p', text: '**Space complexity** counts extra memory. Reversing an array in place with two indexes uses O(1) extra space; copying it into a new reversed array uses O(n). An r × c matrix needs O(r·c) space, a triplet form O(t), a lower triangular packing n(n + 1)/2 = O(n²) but about half the constant.' },
    { t: 'callout', kind: 'analogy', text: 'Finding a word in a dictionary by flipping pages from the start is O(n); opening near the middle and halving each time is O(log n). Same book, very different effort.' },
    { t: 'callout', kind: 'warn', text: 'O(1) access does not mean O(1) insertion. Arrays are fast to read and slow to change in the middle.' },
    { t: 'callout', kind: 'tip', text: 'Remember: random access O(1), search O(n) or O(log n) if sorted, insert/delete O(n), append O(1) amortized.' },
    { t: 'hinglish', text: 'Complexity ka matlab: n badhne par steps kitni tezi se badhte hain. Array mein A[i] padhna O(1), search O(n) (sorted mein binary search O(log n)), insert/delete O(n). Dynamic array double hota hai, isliye append ka average (amortized) O(1).' },
    { t: 'check', id: 's9c', q: { type: 'mcq', q: 'What is the time complexity of binary search on a sorted array of n elements?', options: ['O(1)', 'O(log n)', 'O(n)', 'O(n log n)'], answer: 1, explain: 'Each comparison halves the remaining range.' } }
  ] },
  { id: 's10', title: '10. Arrays in C, Java and Python', level: 2, blocks: [
    { t: 'p', text: 'The exams use C as the main language, with Python for TRE Classes 11–12. The same idea of an array appears differently in each language.' },
    { t: 'table', title: 'Arrays across languages', head: ['Feature', 'C', 'Java', 'Python'], rows: [
      ['Declaration', 'int a[5];', 'int[] a = new int[5];', 'a = [0]*5 (list) or array.array(\'i\', …)'],
      ['First index', '0', '0', '0 (negative indexes count from the end)'],
      ['Size fixed?', 'yes', 'yes (ArrayList grows)', 'no, lists grow'],
      ['Bounds checked?', 'no: undefined behaviour', 'yes: ArrayIndexOutOfBoundsException', 'yes: IndexError'],
      ['Element types', 'one type', 'one type', 'list: any mix; array/NumPy: one type'],
      ['2-D storage', 'row-major block', 'array of row arrays', 'list of lists; NumPy row-major']] },
    { t: 'p', text: '**C pointers and arrays.** In C the array name a is (in most expressions) a pointer to its first element. a[i] means *(a + i), and pointer arithmetic automatically multiplies i by the element size, which is exactly the formula B + w·i. Because of this, i[a] also compiles and means the same as a[i]. sizeof(a) gives the whole array size in bytes, but inside a function that receives a, sizeof gives only the pointer size, so the length must be passed separately.' },
    { t: 'p', text: '**Initialisation in C.** int a[5] = {1, 2}; sets a[0] = 1, a[1] = 2 and the remaining three to 0. int a[] = {4, 5, 6}; lets the compiler count 3 elements. A local array without an initialiser contains garbage values; a global or static array is zero-filled. Passing a 2-D array to a function needs every dimension except the first: void f(int m[][4]).' },
    { t: 'p', text: '**Python lists versus arrays.** A Python list stores references to objects, so it can mix types and grow, but uses more memory. The array module and NumPy store raw values of one type contiguously, like C. List slicing a[1:4] copies elements 1, 2, 3; a[::-1] reverses. Appending is amortized O(1) (Section 9); inserting at the front with insert(0, x) is O(n).' },
    { t: 'callout', kind: 'analogy', text: 'A C array is a row of numbered lockers with no guard: you can open locker 100 of a 10-locker row and get someone else’s things. Java and Python put a guard who stops you.' },
    { t: 'callout', kind: 'warn', text: 'In C, int a[5] has valid indexes 0 to 4. Writing a[5] is a classic off-by-one error that compiles without complaint and can corrupt other variables.' },
    { t: 'callout', kind: 'tip', text: 'For an MCQ on a[i] in C, rewrite it as *(a + i) and compute the address B + w·i.' },
    { t: 'hinglish', text: 'C mein array ka naam pehle element ka pointer jaisa hai: a[i] = *(a + i). C bounds check nahi karta, Java aur Python error dete hain. Python list alag-alag type rakh sakti hai aur badh sakti hai; NumPy array C jaisa ek type, lagaatar memory.' },
    { t: 'check', id: 's10c', q: { type: 'mcq', q: 'In C, after int a[5] = {1, 2};, what is a[3]?', options: ['Garbage', '0', '2', 'Compile error'], answer: 1, explain: 'With a partial initialiser the remaining elements are set to 0.' } }
  ] }
],
  exam: {
    prelims: ['Classification: primitive and non-primitive, linear and non-linear, static and dynamic data structures', 'ADT: what operations do, not how; operations traverse, search, insert, delete, sort, merge', '1-D address B + w(i − L); number of elements U − L + 1', '2-D row-major B + w[(i − Lr)·N + (j − Lc)] and column-major B + w[(j − Lc)·M + (i − Lr)]', '3-D addresses and reverse problems (find the base, a size or a bound)', 'Shifts: insert n − p + 1, delete n − p; average about n/2', 'Triangular matrices n(n + 1)/2 cells, k = i(i − 1)/2 + j; tridiagonal 3n − 2 cells', 'Sparse matrices: triplet form 3(t + 1) cells, transpose, fast transpose', 'Costs: access O(1), search O(n) or O(log n), insert/delete O(n), append amortized O(1)', 'C arrays: a[i] = *(a + i), no bounds checking, partial initialisation fills 0'],
    mains: [], pyqIds: [],
    note: 'No previous-year question text on this topic is available in this project’s verified sources, so none is shown as a PYQ. Data structure basics and arrays (classification, address calculation, sparse matrices, complexity) are listed under data structures in the STET and TRE Computer Science syllabi (as reported; see the Official syllabus register).'
  },
  summary: {
    points: ['A data structure organises data so that the needed operations are efficient; an ADT states the operations without fixing the storage.', 'Arrays store elements of one type in one contiguous block, so A[i] is found by a formula in O(1).', '1-D: address = B + w(i − L), and the array has U − L + 1 elements.', 'Row-major (C, Java, Python) stores row by row: B + w[(i − Lr)·columns + (j − Lc)]; column-major (Fortran, MATLAB) stores column by column: B + w[(j − Lc)·rows + (i − Lr)].', 'For k dimensions, each index offset is multiplied by the product of the sizes of the faster-changing dimensions.', 'Inserting at position p shifts n − p + 1 elements; deleting shifts n − p; both are O(n).', 'Triangular matrices keep n(n + 1)/2 cells; row-major lower k = i(i − 1)/2 + j; tridiagonal keeps 3n − 2 cells with k = 2i + j − 2.', 'A sparse matrix is stored as sorted (row, col, value) triplets plus a header: 3(t + 1) cells; worthwhile only when this is less than r × c.', 'Fast transpose uses column counts and starting positions to run in O(cols + t).', 'Dynamic arrays double their capacity, so appends cost O(1) amortized even though one append may copy everything.', 'C does not check bounds; a[i] means *(a + i); Java and Python raise an error on a bad index.'],
    dates: [['1957', 'First FORTRAN compiler released by IBM (column-major arrays)'], ['1972', 'C language developed by Dennis Ritchie at Bell Labs (row-major arrays, a[i] = *(a + i))'], ['1991', 'First public release of Python by Guido van Rossum']],
    terms: [['Data structure', 'a way of organising data in memory for efficient operations'], ['ADT', 'abstract data type: a set of values and operations, independent of implementation'], ['Base address', 'address of the first element of an array'], ['Row-major', 'rows stored one after another'], ['Column-major', 'columns stored one after another'], ['Lower bound', 'smallest valid index of a dimension'], ['Shift', 'moving one element one place to open or close a gap'], ['Triangular matrix', 'all elements above (lower) or below (upper) the diagonal are zero'], ['Tridiagonal matrix', 'non-zeros only on the main diagonal and its two neighbours'], ['Sparse matrix', 'a matrix with mostly zero elements'], ['Triplet', '(row, column, value) record of one non-zero element'], ['Amortized cost', 'average cost per operation over a long sequence']],
    memory: ['Row-major multiplies by COLUMNS; column-major multiplies by ROWS.', 'Size = U − L + 1, always add the 1.', 'Insert shifts n − p + 1; delete shifts n − p.', 'Triangle: i(i − 1)/2 + j; band: 2i + j − 2; triplets: 3(t + 1).']
  },
  formulaSheet: [['Elements in one dimension', 'U − L + 1'], ['1-D address', 'B + w(i − L)'], ['2-D row-major', 'B + w[(i − Lr)·N + (j − Lc)]'], ['2-D column-major', 'B + w[(j − Lc)·M + (i − Lr)]'], ['3-D row-major', 'B + w[(i − L₁)S₂S₃ + (j − L₂)S₃ + (k − L₃)]'], ['3-D column-major', 'B + w[(k − L₃)S₁S₂ + (j − L₂)S₁ + (i − L₁)]'], ['Array size in bytes', 'w × (product of the sizes)'], ['Shifts to insert at p', 'n − p + 1'], ['Shifts to delete at p', 'n − p'], ['Average shifts', 'about n/2 (O(n))'], ['Linear search, average successful', '(n + 1)/2'], ['Triangular cells', 'n(n + 1)/2'], ['Lower, row-major (1-based)', 'k = i(i − 1)/2 + j'], ['Lower, column-major (1-based)', 'k = (j − 1)n − (j − 1)(j − 2)/2 + (i − j + 1)'], ['Upper, column-major (1-based)', 'k = j(j − 1)/2 + i'], ['Tridiagonal cells and position', '3n − 2; k = 2i + j − 2'], ['Triplet storage', '3(t + 1) cells'], ['Sparsity', 'zeros ÷ (r × c)'], ['Dynamic array copies for n appends (doubling)', 'less than 2n']],
  practice: [
    { id: 'q1', type: 'mcq', difficulty: 'E', q: 'Which of these is a non-linear data structure?', options: ['Array', 'Stack', 'Queue', 'Tree'], answer: 3, explain: 'Trees and graphs are non-linear; arrays, stacks, queues and linked lists are linear.', label: 'AI-generated practice' },
    { id: 'q2', type: 'mcq', difficulty: 'E', q: 'An abstract data type (ADT) specifies:', options: ['the memory layout', 'the operations and their behaviour, not the implementation', 'the programming language', 'the size in bytes'], answer: 1, explain: 'An ADT is a logical description: values and operations. Arrays or linked lists can implement it.', label: 'AI-generated practice' },
    { id: 'q3', type: 'mcq', difficulty: 'E', q: 'How many elements does A[−3 … 6] have?', options: ['9', '10', '3', '6'], answer: 1, explain: 'U − L + 1 = 6 − (−3) + 1 = 10.', label: 'AI-generated practice', engine: { fn: 'arrAddr', args: [0, 1, [[-3, 6]], [0]], expect: { total: 10 } } },
    { id: 'q4', type: 'mcq', difficulty: 'E', q: 'int A[10] starts at 500 with 4-byte integers. What is the address of A[7]?', options: ['507', '528', '532', '524'], answer: 1, explain: '500 + 4 × 7 = 528.', label: 'AI-generated practice', engine: { fn: 'arrAddr', args: [500, 4, [[0, 9]], [7]], expect: { address: 528 } } },
    { id: 'q5', type: 'mcq', difficulty: 'E', q: 'Accessing A[i] in an array takes:', options: ['O(1)', 'O(log n)', 'O(n)', 'O(n²)'], answer: 0, explain: 'The address comes from a formula: constant time.', label: 'AI-generated practice' },
    { id: 'q6', type: 'mcq', difficulty: 'E', q: 'Which language stores 2-D arrays in row-major order?', options: ['Fortran', 'MATLAB', 'C', 'R'], answer: 2, explain: 'C, C++, Java and Python use row-major; Fortran, MATLAB and R use column-major.', label: 'AI-generated practice' },
    { id: 'q7', type: 'mcq', difficulty: 'E', q: 'An array holds 8 elements. How many shifts are needed to insert at position 3?', options: ['3', '5', '6', '8'], answer: 2, explain: 'n − p + 1 = 8 − 3 + 1 = 6.', label: 'AI-generated practice', engine: { fn: 'arrOps', args: [[1, 2, 3, 4, 5, 6, 7, 8], [['i', 3, 99]]], expect: { shifts: 6 } } },
    { id: 'q8', type: 'mcq', difficulty: 'E', q: 'How many cells are needed to store a 10 × 10 lower triangular matrix without zeros?', options: ['45', '50', '55', '100'], answer: 2, explain: 'n(n + 1)/2 = 10 × 11/2 = 55.', label: 'AI-generated practice', engine: { fn: 'matIndex', args: [10, 7, 4, 'lower', 'row'], expect: { count: 55 } } },
    { id: 'q9', type: 'mcq', difficulty: 'E', q: 'In C, a[i] is equivalent to:', options: ['&a + i', '*(a + i)', 'a + i', '*a + i'], answer: 1, explain: 'The array name decays to a pointer; a[i] means *(a + i).', label: 'AI-generated practice' },
    { id: 'q10', type: 'mcq', difficulty: 'E', q: 'A matrix in which most elements are zero is called:', options: ['diagonal', 'sparse', 'dense', 'identity'], answer: 1, explain: 'Sparse matrices are stored as triplets to save space.', label: 'AI-generated practice' },
    { id: 'q11', type: 'mcq', difficulty: 'M', q: 'A[1 … 10][1 … 15] is row-major from base 100, 2 bytes per element. Address of A[5][8]?', options: ['234', '248', '232', '250'], answer: 0, explain: '100 + 2[(4)(15) + 7] = 100 + 134 = 234.', label: 'AI-generated practice', engine: { fn: 'arrAddr', args: [100, 2, [[1, 10], [1, 15]], [5, 8], 'row'], expect: { address: 234 } } },
    { id: 'q12', type: 'mcq', difficulty: 'M', q: 'For the same array stored column-major, the address of A[5][8] is:', options: ['234', '248', '244', '258'], answer: 1, explain: '100 + 2[(7)(10) + 4] = 100 + 148 = 248.', label: 'AI-generated practice', engine: { fn: 'arrAddr', args: [100, 2, [[1, 10], [1, 15]], [5, 8], 'col'], expect: { address: 248 } } },
    { id: 'q13', type: 'mcq', difficulty: 'M', q: 'A[1 … 10][1 … 20], 2-byte elements, base 4000, column-major. Address of A[4][6]?', options: ['4130', '4106', '4112', '4098'], answer: 1, explain: '4000 + 2[(5)(10) + 3] = 4000 + 106 = 4106.', label: 'AI-generated practice', engine: { fn: 'arrAddr', args: [4000, 2, [[1, 10], [1, 20]], [4, 6], 'col'], expect: { address: 4106 } } },
    { id: 'q14', type: 'mcq', difficulty: 'M', q: 'A[−2 … 2][2 … 22], 4-byte elements, base 1000, row-major. Address of A[1][5]?', options: ['1072', '1264', '1252', '1300'], answer: 1, explain: '21 columns; elements before = 3 × 21 + 3 = 66; 1000 + 264 = 1264.', label: 'AI-generated practice', engine: { fn: 'arrAddr', args: [1000, 4, [[-2, 2], [2, 22]], [1, 5], 'row'], expect: { address: 1264 } } },
    { id: 'q15', type: 'mcq', difficulty: 'M', q: 'An array A[1 … 50] of 4-byte elements starts at 2000. Address of A[25]?', options: ['2100', '2096', '2025', '2104'], answer: 1, explain: '2000 + 4 × (25 − 1) = 2096.', label: 'AI-generated practice', engine: { fn: 'arrAddr', args: [2000, 4, [[1, 50]], [25]], expect: { address: 2096 } } },
    { id: 'q16', type: 'mcq', difficulty: 'M', q: 'From 10, 20, 30, 40, 50 insert 15 at position 2 and then delete position 4. Total shifts?', options: ['4', '5', '6', '7'], answer: 2, explain: 'Insert moves 4 elements; delete (array now 6 long) moves 2: 6.', label: 'AI-generated practice', engine: { fn: 'arrOps', args: [[10, 20, 30, 40, 50], [['i', 2, 15], ['d', 4]]], expect: { shifts: 6 } } },
    { id: 'q17', type: 'mcq', difficulty: 'M', q: 'In a 10 × 10 lower triangular matrix stored row-major (1-based), where is a<sub>74</sub>?', options: ['25', '28', '31', '35'], answer: 0, explain: '7 × 6/2 + 4 = 21 + 4 = 25.', label: 'AI-generated practice', engine: { fn: 'matIndex', args: [10, 7, 4, 'lower', 'row'], expect: { k: 25 } } },
    { id: 'q18', type: 'mcq', difficulty: 'M', q: 'How many cells does a 100 × 100 tridiagonal matrix need when only the band is stored?', options: ['300', '298', '297', '200'], answer: 1, explain: '3n − 2 = 298.', label: 'AI-generated practice', engine: { fn: 'matIndex', args: [100, 50, 51, 'tri'], expect: { count: 298 } } },
    { id: 'q19', type: 'mcq', difficulty: 'M', q: 'A 4 × 5 matrix has 5 non-zero elements. How many cells does its triplet form with header need?', options: ['15', '18', '20', '16'], answer: 1, explain: '3(t + 1) = 3 × 6 = 18.', label: 'AI-generated practice', engine: { fn: 'sparse', args: [[[0, 3, 0, 0, 0], [0, 0, 0, 8, 0], [5, 0, 0, 0, 6], [0, 0, 9, 0, 0]]], expect: { tripletCells: 18 } } },
    { id: 'q20', type: 'mcq', difficulty: 'M', q: 'The sparsity of that 4 × 5 matrix with 5 non-zeros is:', options: ['25%', '50%', '75%', '80%'], answer: 2, explain: '15 zeros out of 20 cells = 75%.', label: 'AI-generated practice', engine: { fn: 'sparse', args: [[[0, 3, 0, 0, 0], [0, 0, 0, 8, 0], [5, 0, 0, 0, 6], [0, 0, 9, 0, 0]]], expect: { sparsity: 0.75 } } },
    { id: 'q21', type: 'mcq', difficulty: 'M', q: 'The average number of comparisons for a successful linear search in 100 distinct elements is:', options: ['50', '50.5', '100', '7'], answer: 1, explain: '(n + 1)/2 = 50.5.', label: 'AI-generated practice', engine: { fn: 'linearAvg', args: [100], expect: { successful: 50.5 } } },
    { id: 'q22', type: 'mcq', difficulty: 'M', q: 'How many times does the inner statement of two nested loops, each running 1 … n, execute for n = 16?', options: ['32', '128', '256', '16'], answer: 2, explain: '16 × 16 = 256.', label: 'AI-generated practice', engine: { fn: 'loopCount', args: [16, 'i=1; i<=n; i++', 'j=1; j<=n; j++'], expect: { count: 256 } } },
    { id: 'q23', type: 'mcq', difficulty: 'M', q: 'Which operation on an unsorted array is O(1)?', options: ['Search for a key', 'Insert at the front', 'Append at the end (with free space)', 'Delete the first element'], answer: 2, explain: 'Appending needs no shifting; the others are O(n).', label: 'AI-generated practice' },
    { id: 'q24', type: 'mcq', difficulty: 'M', q: 'In C, which statement about int a[5]; is TRUE?', options: ['a[5] is the last element', 'The compiler checks bounds at run time', 'Valid indexes are 0 to 4', 'A local array is filled with zeros automatically'], answer: 2, explain: 'C indexes start at 0; there is no bounds check, and local arrays hold garbage until set.', label: 'AI-generated practice' },
    { id: 'q25', type: 'mcq', difficulty: 'H', q: 'A[1 … 5][1 … 4][1 … 3], 4-byte elements, base 2000, row-major. Address of A[3][2][2]?', options: ['2108', '2112', '2116', '2124'], answer: 1, explain: 'Elements before = 2 × 12 + 1 × 3 + 1 = 28; 2000 + 112 = 2112.', label: 'AI-generated practice', engine: { fn: 'arrAddr', args: [2000, 4, [[1, 5], [1, 4], [1, 3]], [3, 2, 2], 'row'], expect: { address: 2112 } } },
    { id: 'q26', type: 'mcq', difficulty: 'H', q: 'For the same 3-D array stored column-major, the address of A[3][2][2] is:', options: ['2108', '2112', '2104', '2120'], answer: 0, explain: 'Elements before = 1 × 20 + 1 × 5 + 2 = 27; 2000 + 108 = 2108.', label: 'AI-generated practice', engine: { fn: 'arrAddr', args: [2000, 4, [[1, 5], [1, 4], [1, 3]], [3, 2, 2], 'col'], expect: { address: 2108 } } },
    { id: 'q27', type: 'mcq', difficulty: 'H', q: 'double A[4][5][6] (8 bytes) in C starts at 1500. Address of A[2][3][4]?', options: ['2156', '2252', '2148', '1582'], answer: 0, explain: '2 × 30 + 3 × 6 + 4 = 82 elements; 1500 + 656 = 2156.', label: 'AI-generated practice', engine: { fn: 'arrAddr', args: [1500, 8, [[0, 3], [0, 4], [0, 5]], [2, 3, 4], 'row'], expect: { address: 2156 } } },
    { id: 'q28', type: 'mcq', difficulty: 'H', q: 'A[20][50] is row-major with 4-byte elements, and A[5][10] is at 3120. The base address is:', options: ['2080', '2100', '1040', '2120'], answer: 0, explain: '3120 − 4 × (5 × 50 + 10) = 3120 − 1040 = 2080.', label: 'AI-generated practice', engine: { fn: 'arrAddr', args: [2080, 4, [[0, 19], [0, 49]], [5, 10], 'row'], expect: { address: 3120 } } },
    { id: 'q29', type: 'mcq', difficulty: 'H', q: 'char A[5][C] is row-major from 1000 and A[2][3] is at 1023. What is C?', options: ['8', '10', '11', '12'], answer: 1, explain: '1000 + 2C + 3 = 1023 gives C = 10.', label: 'AI-generated practice', engine: { fn: 'arrAddr', args: [1000, 1, [[0, 4], [0, 9]], [2, 3], 'row'], expect: { address: 1023 } } },
    { id: 'q30', type: 'mcq', difficulty: 'H', q: 'In a 10 × 10 lower triangular matrix stored column-major (1-based), the position of a<sub>74</sub> is:', options: ['25', '28', '31', '34'], answer: 2, explain: 'Columns 1–3 hold 10 + 9 + 8 = 27; a74 is 4th in column 4: 31.', label: 'AI-generated practice', engine: { fn: 'matIndex', args: [10, 7, 4, 'lower', 'col'], expect: { k: 31 } } },
    { id: 'q31', type: 'mcq', difficulty: 'H', q: 'In a 10 × 10 upper triangular matrix stored row-major (1-based), the position of a<sub>38</sub> is:', options: ['22', '25', '27', '36'], answer: 1, explain: 'Rows 1 and 2 hold 10 + 9 = 19; a38 is 6th in row 3: 25.', label: 'AI-generated practice', engine: { fn: 'matIndex', args: [10, 3, 8, 'upper', 'row'], expect: { k: 25 } } },
    { id: 'q32', type: 'mcq', difficulty: 'H', q: 'In a 100 × 100 tridiagonal matrix stored row-major (1-based), the position of a<sub>50,51</sub> is:', options: ['148', '149', '150', '151'], answer: 1, explain: 'k = 2i + j − 2 = 100 + 51 − 2 = 149.', label: 'AI-generated practice', engine: { fn: 'matIndex', args: [100, 50, 51, 'tri'], expect: { k: 149 } } },
    { id: 'q33', type: 'mcq', difficulty: 'H', q: 'After transposing the triplets (0,1,3), (1,3,8), (2,0,5), (2,4,6), (3,2,9) and sorting, the FIRST triplet is:', options: ['(1, 0, 3)', '(0, 2, 5)', '(0, 1, 3)', '(2, 0, 5)'], answer: 1, explain: 'Old column 0 holds only (2, 0, 5), which becomes (0, 2, 5).', label: 'AI-generated practice', engine: { fn: 'sparse', args: [[[0, 3, 0, 0, 0], [0, 0, 0, 8, 0], [5, 0, 0, 0, 6], [0, 0, 9, 0, 0]]], expect: { transpose: [[0, 2, 5], [1, 0, 3], [2, 3, 9], [3, 1, 8], [4, 2, 6]] } } },
    { id: 'q34', type: 'mcq', difficulty: 'H', q: 'A dynamic array starting at capacity 1 doubles when full. How many element copies are made during 10 appends?', options: ['9', '10', '15', '16'], answer: 2, explain: 'Copies at sizes 1, 2, 4, 8: 1 + 2 + 4 + 8 = 15.', label: 'AI-generated practice', engine: { fn: 'dynArray', args: [10], expect: { copies: 15 } } },
    { id: 'q35', type: 'mcq', difficulty: 'H', q: 'The time complexity of the fast transpose of a sparse matrix with c columns and t non-zeros is:', options: ['O(c × t)', 'O(c + t)', 'O(t log t)', 'O(r × c)'], answer: 1, explain: 'One pass to count per column, one to compute starts, one to place: O(c + t).', label: 'AI-generated practice' },
    { id: 'q36', type: 'mcq', difficulty: 'H', q: 'Deleting positions 2 and then 1 from 5, 10, 15, 20, 25, 30 needs how many shifts in total?', options: ['6', '7', '8', '9'], answer: 2, explain: 'First deletion moves 4, second moves 4: 8.', label: 'AI-generated practice', engine: { fn: 'arrOps', args: [[5, 10, 15, 20, 25, 30], [['d', 2], ['d', 1]]], expect: { shifts: 8 } } }
  ],
  flashcards: [
    { q: 'Linear vs non-linear data structures?', a: 'Linear: elements in a sequence (array, linked list, stack, queue). Non-linear: hierarchy or network (tree, graph).' },
    { q: 'What is an ADT?', a: 'A set of values with operations, described without saying how they are stored.' },
    { q: 'Number of elements in A[L … U]?', a: 'U − L + 1.' },
    { q: '1-D address formula?', a: 'B + w(i − L).' },
    { q: '2-D row-major address?', a: 'B + w[(i − Lr) × columns + (j − Lc)].' },
    { q: '2-D column-major address?', a: 'B + w[(j − Lc) × rows + (i − Lr)].' },
    { q: 'Which languages are column-major?', a: 'Fortran, MATLAB, R. C, C++, Java and Python are row-major.' },
    { q: 'Shifts to insert at position p (n elements)?', a: 'n − p + 1.' },
    { q: 'Shifts to delete position p?', a: 'n − p.' },
    { q: 'Cells in an n × n triangular matrix?', a: 'n(n + 1)/2.' },
    { q: 'Lower triangular, row-major position (1-based)?', a: 'k = i(i − 1)/2 + j.' },
    { q: 'Tridiagonal matrix: cells and position?', a: '3n − 2 cells; k = 2i + j − 2.' },
    { q: 'Triplet form storage?', a: '3(t + 1) cells: header (rows, cols, t) plus one row per non-zero.' },
    { q: 'Fast transpose cost?', a: 'O(columns + t).' },
    { q: 'Amortized cost of append to a doubling dynamic array?', a: 'O(1); total copies stay below 2n.' },
    { q: 'What does a[i] mean in C?', a: '*(a + i): the address a + i × sizeof(element). No bounds check.' },
    { q: 'int a[5] = {1, 2}; what are a[2..4]?', a: 'All 0.' }
  ]
});
})();
