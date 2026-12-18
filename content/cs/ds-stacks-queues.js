/* FULL CHAPTER — Stacks and queues: the stack ADT (LIFO), push, pop and peek; overflow and underflow; array and
   linked implementations; two stacks in one array; infix, prefix and postfix notation; infix to postfix and infix to
   prefix conversion; postfix and prefix evaluation; postfix or prefix back to infix; balanced brackets; recursion and
   the call stack; Tower of Hanoi; stack permutations; the queue ADT (FIFO); linear array queues and their problem;
   circular queues (both conventions); deques (input- and output-restricted); priority queues; a queue built from two
   stacks; applications.
   Covers syllabus chapter DS.3 (STET Paper II and BPSC TRE CS units on data structures: stack operations, overflow and
   underflow, array and linked implementations, infix to postfix and prefix, postfix evaluation, recursion, balanced
   parentheses; queue, circular queue, deque and priority queue).
   Written for Bihar Exam Academy 2027 (original explanations). Worked examples with an `engine` spec are recomputed by
   tests/tests.html ("Stacks and queues chapter") with app/js/engines.js. Practice questions are AI-generated (labelled). */
(function () {
var S = 'font-family:var(--sans)';
function t(x, y, s, o) { o = o || {}; return '<text x="' + x + '" y="' + y + '" font-size="' + (o.size || 13) + '"' + (o.anchor ? ' text-anchor="' + o.anchor + '"' : '') + (o.bold ? ' font-weight="700"' : '') + (o.mono ? ' font-family="var(--mono)"' : '') + ' fill="' + (o.fill || 'var(--ink)') + '">' + s + '</text>'; }
function rect(x, y, w, h, fill, rx, stroke) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (rx == null ? 4 : rx) + '" fill="' + fill + '" stroke="' + (stroke || 'var(--line)') + '"/>'; }
function line(x1, y1, x2, y2, col, w, dash) { return '<path d="M' + x1 + ',' + y1 + ' L' + x2 + ',' + y2 + '" stroke="' + (col || 'var(--ink2)') + '" stroke-width="' + (w || 1.4) + '" fill="none"' + (dash ? ' stroke-dasharray="5 4"' : '') + '/>'; }
var HI = 'var(--accent-soft, #fde8c8)', DIM = 'var(--surface2, #eef0f3)', OK = 'var(--ok-soft, #d8f0dc)', ACC = 'var(--accent, #c2410c)';
function cell(x, y, w, h, s, fill, o) { o = o || {}; return rect(x, y, w, h, fill || 'var(--surface)', 2) + t(x + w / 2, y + h / 2 + 4, s, { anchor: 'middle', size: o.size || 12, bold: o.bold, mono: o.mono }); }
function head(x1, y1, x2, y2, col) { var a = Math.atan2(y2 - y1, x2 - x1), h = 7; return '<path d="M' + x2 + ',' + y2 + ' L' + (x2 - h * Math.cos(a - 0.4)).toFixed(1) + ',' + (y2 - h * Math.sin(a - 0.4)).toFixed(1) + ' L' + (x2 - h * Math.cos(a + 0.4)).toFixed(1) + ',' + (y2 - h * Math.sin(a + 0.4)).toFixed(1) + ' Z" fill="' + (col || 'var(--ink2)') + '"/>'; }
function arrow(x1, y1, x2, y2, col, dash) { return line(x1, y1, x2, y2, col, col ? 2 : 1.4, dash) + head(x1, y1, x2, y2, col); }
function curve(d, x1, y1, x2, y2, col, dash) { return '<path d="' + d + '" stroke="' + (col || 'var(--ink2)') + '" stroke-width="' + (col ? 2 : 1.4) + '" fill="none"' + (dash ? ' stroke-dasharray="5 4"' : '') + '/>' + head(x1, y1, x2, y2, col); }
// a vertical array stack drawn bottom-up: cells of MAX slots at x, bottom y; items array; returns svg
function vstack(x, yb, max, items, label, hiTop) {
  var o = '', h = 30, w = 70;
  for (var i = 0; i < max; i++) { var y = yb - (i + 1) * h, has = i < items.length; o += cell(x, y, w, h, has ? items[i] : '', has ? (hiTop && i === items.length - 1 ? HI : 'var(--surface)') : DIM, { bold: true, size: 13 }) + t(x - 8, y + 19, String(i), { anchor: 'end', size: 11, mono: true, fill: 'var(--ink2)' }); }
  var ty = items.length ? yb - items.length * h + 15 : yb + 14;
  o += arrow(x + w + 46, ty, x + w + 4, ty, ACC) + t(x + w + 50, ty + 4, 'top = ' + (items.length - 1), { size: 12, bold: true, fill: ACC });
  o += t(x + w / 2, yb + 34, label, { anchor: 'middle', size: 12, bold: true });
  return o;
}

/* 1. Push and pop on an array stack */
var stackSvg = (function () {
  var o = '<svg viewBox="0 0 680 280" role="img" aria-label="Three snapshots of an array stack with MAX 5. First: 10, 20, 30 with top 2. After push 40: 10, 20, 30, 40 with top 3. After pop, which returns 40: 10, 20, 30 with top 2 again." style="' + S + '">';
  o += t(340, 20, 'Stack (MAX = 5): both push and pop happen at the top', { anchor: 'middle', bold: true, size: 14 });
  o += vstack(40, 210, 5, ['10', '20', '30'], 'start', true);
  o += vstack(270, 210, 5, ['10', '20', '30', '40'], 'after push(40)', true);
  o += vstack(500, 210, 5, ['10', '20', '30'], 'after pop() → 40', true);
  o += t(170, 268, 'push: top = top + 1; A[top] = x', { anchor: 'middle', size: 12, mono: true }) + t(510, 268, 'pop: x = A[top]; top = top − 1', { anchor: 'middle', size: 12, mono: true });
  return o + '</svg>';
})();

/* 2. Two stacks in one array */
var twoSvg = (function () {
  var o = '<svg viewBox="0 0 680 210" role="img" aria-label="An array of 8 cells, indexes 0 to 7. Stack 1 holds 1, 2, 3 in cells 0 to 2 and grows to the right; top1 is 2. Stack 2 holds 9, 8 in cells 7 and 6 and grows to the left; top2 is 6. Cells 3 to 5 are free. Overflow happens when top1 + 1 equals top2." style="' + S + '">';
  o += t(340, 22, 'Two stacks share one array and grow towards each other', { anchor: 'middle', bold: true, size: 14 });
  var v = ['1', '2', '3', '', '', '', '8', '9'];
  for (var i = 0; i < 8; i++) { var x = 60 + i * 70; o += cell(x, 80, 70, 40, v[i], i < 3 ? OK : i > 5 ? HI : DIM, { bold: true, size: 14 }) + t(x + 35, 138, String(i), { anchor: 'middle', size: 11, mono: true, fill: 'var(--ink2)' }); }
  o += arrow(235, 55, 235, 78, ACC) + t(235, 48, 'top1 = 2', { anchor: 'middle', size: 12, bold: true, fill: ACC });
  o += arrow(515, 55, 515, 78, ACC) + t(515, 48, 'top2 = 6', { anchor: 'middle', size: 12, bold: true, fill: ACC });
  o += arrow(80, 160, 200, 160) + t(140, 178, 'stack 1 grows →', { anchor: 'middle', size: 12 });
  o += arrow(600, 160, 480, 160) + t(540, 178, '← stack 2 grows', { anchor: 'middle', size: 12 });
  o += t(340, 160, 'free: 3 cells', { anchor: 'middle', size: 12, fill: 'var(--ink2)' });
  o += t(340, 200, 'Overflow only when top1 + 1 = top2 (the whole array is full)', { anchor: 'middle', size: 12, bold: true });
  return o + '</svg>';
})();

/* 3. Expression tree for A + B * C − D / E */
var treeSvg = (function () {
  var o = '<svg viewBox="0 0 680 315" role="img" aria-label="Expression tree of A + B * C − D / E. The root is minus. Its left child is plus with children A and times; times has children B and C. Its right child is divide with children D and E. Preorder gives prefix − + A * B C / D E; postorder gives postfix A B C * + D E / −." style="' + S + '">';
  o += t(340, 20, 'One expression tree, three notations', { anchor: 'middle', bold: true, size: 14 });
  var N = { r: [340, 50, '−'], p: [220, 110, '+'], d: [460, 110, '/'], a: [160, 170, 'A'], m: [280, 170, '*'], dd: [410, 170, 'D'], e: [510, 170, 'E'], b: [240, 225, 'B'], c: [320, 225, 'C'] };
  [['r', 'p'], ['r', 'd'], ['p', 'a'], ['p', 'm'], ['d', 'dd'], ['d', 'e'], ['m', 'b'], ['m', 'c']].forEach(function (e) { o += line(N[e[0]][0], N[e[0]][1], N[e[1]][0], N[e[1]][1]); });
  Object.keys(N).forEach(function (k) { var n = N[k], op = /[−+*/]/.test(n[2]); o += '<circle cx="' + n[0] + '" cy="' + n[1] + '" r="17" fill="' + (op ? HI : 'var(--surface)') + '" stroke="var(--line)"/>' + t(n[0], n[1] + 5, n[2], { anchor: 'middle', bold: true, size: 15 }); });
  o += t(600, 70, 'operators inside,', { anchor: 'middle', size: 12 }) + t(600, 86, 'operands at leaves', { anchor: 'middle', size: 12 });
  o += t(340, 262, 'Inorder (infix): A + B * C − D / E', { anchor: 'middle', size: 12, mono: true }) + t(340, 282, 'Preorder (prefix): − + A * B C / D E', { anchor: 'middle', size: 12, mono: true }) + t(340, 302, 'Postorder (postfix): A B C * + D E / −', { anchor: 'middle', size: 12, mono: true });
  return o + '</svg>';
})();

/* 4. Call stack for fact(4) */
var callSvg = (function () {
  var o = '<svg viewBox="0 0 680 270" role="img" aria-label="The call stack while computing fact(4). Frames are pushed for fact(4), fact(3), fact(2) and fact(1), with fact(1) on top. fact(1) returns 1, then fact(2) returns 2, fact(3) returns 6 and fact(4) returns 24 as the frames are popped." style="' + S + '">';
  o += t(340, 20, 'Recursion uses the call stack: fact(4)', { anchor: 'middle', bold: true, size: 14 });
  var F = ['main', 'fact(4): n = 4', 'fact(3): n = 3', 'fact(2): n = 2', 'fact(1): n = 1'];
  F.forEach(function (f, i) { var y = 205 - i * 36; o += cell(60, y, 210, 34, f, i === 4 ? HI : i === 0 ? DIM : 'var(--surface)', { mono: true, size: 12, bold: i === 4 }); });
  o += t(165, 262, 'calls push frames (depth 4)', { anchor: 'middle', size: 12 });
  o += arrow(290, 225, 290, 65, ACC) + t(298, 150, 'call', { size: 12, fill: ACC, bold: true });
  var R = ['fact(1) returns 1 (base case)', 'fact(2) returns 2 × 1 = 2', 'fact(3) returns 3 × 2 = 6', 'fact(4) returns 4 × 6 = 24'];
  R.forEach(function (r, i) { o += t(370, 92 + i * 36, (i + 1) + '. ' + r, { size: 13, mono: i === 0 }); });
  o += arrow(350, 84, 350, 200) + t(362, 230, 'returns pop frames in reverse order', { size: 12 });
  return o + '</svg>';
})();

/* 5. Linear queue problem */
var linSvg = (function () {
  var o = '<svg viewBox="0 0 680 210" role="img" aria-label="A linear array queue of size 5. Cells 0, 1 and 2 are empty because 10, 20 and 30 were dequeued. Cells 3 and 4 hold 40 and 50. front is 3 and rear is 4. A new enqueue reports overflow because rear equals MAX minus 1, although three cells are free." style="' + S + '">';
  o += t(340, 22, 'Linear queue: “full” although 3 cells are free', { anchor: 'middle', bold: true, size: 14 });
  var v = ['', '', '', '40', '50'];
  for (var i = 0; i < 5; i++) { var x = 120 + i * 90; o += cell(x, 70, 90, 44, v[i], i < 3 ? DIM : OK, { bold: true, size: 15 }) + t(x + 45, 132, String(i), { anchor: 'middle', size: 11, mono: true, fill: 'var(--ink2)' }); if (i < 3) o += t(x + 45, 97, 'free', { anchor: 'middle', size: 11, fill: 'var(--ink2)' }); }
  o += arrow(435, 50, 435, 68, ACC) + t(435, 44, 'front = 3', { anchor: 'middle', size: 12, bold: true, fill: ACC });
  o += arrow(525, 50, 525, 68, ACC) + t(525, 44, 'rear = 4', { anchor: 'middle', size: 12, bold: true, fill: ACC });
  o += t(255, 160, '10, 20, 30 already dequeued', { anchor: 'middle', size: 12 });
  o += t(340, 192, 'enqueue(60): rear == MAX − 1 → overflow. A circular queue reuses cells 0 to 2.', { anchor: 'middle', size: 12, bold: true });
  return o + '</svg>';
})();

/* 6. Circular queue ring */
var circSvg = (function () {
  var o = '<svg viewBox="0 0 680 330" role="img" aria-label="A circular queue of 8 cells drawn as a ring, indexes 0 to 7. Cells 6, 7, 0 and 1 hold 40, 50, 60 and 70. front is 6 and rear is 1. The next enqueue goes to index (1 + 1) mod 8 = 2." style="' + S + '">';
  o += t(340, 20, 'Circular queue (MAX = 8): rear wraps from 7 to 0', { anchor: 'middle', bold: true, size: 14 });
  var cx = 230, cy = 180, R = 95, v = { 6: '40', 7: '50', 0: '60', 1: '70' };
  for (var i = 0; i < 8; i++) {
    var a = -Math.PI / 2 + i * Math.PI / 4, x = cx + R * Math.cos(a), y = cy + R * Math.sin(a), has = v[i] !== undefined;
    o += '<circle cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="24" fill="' + (has ? OK : DIM) + '" stroke="var(--line)"/>' + t(x.toFixed(1), (y + 5).toFixed(1), has ? v[i] : '', { anchor: 'middle', bold: true, size: 14 });
    var lx = cx + (R + 40) * Math.cos(a), ly = cy + (R + 40) * Math.sin(a);
    o += t(lx.toFixed(1), (ly + 4).toFixed(1), String(i), { anchor: 'middle', size: 12, mono: true, fill: 'var(--ink2)' });
  }
  o += t(cx, cy - 4, 'front = 6', { anchor: 'middle', size: 12, bold: true, fill: ACC }) + t(cx, cy + 14, 'rear = 1', { anchor: 'middle', size: 12, bold: true, fill: ACC });
  var L = ['enqueue: rear = (rear + 1) % MAX', 'dequeue: front = (front + 1) % MAX', 'empty: front == −1', 'full: (rear + 1) % MAX == front', 'next enqueue → index (1 + 1) % 8 = 2', 'count = (rear − front + MAX) % MAX + 1 = 4'];
  L.forEach(function (s, i) { o += t(410, 110 + i * 28, s, { size: 13, mono: i < 4 }); });
  return o + '</svg>';
})();

/* 7. Deque */
var dequeSvg = (function () {
  var o = '<svg viewBox="0 0 680 230" role="img" aria-label="A deque holding 3, 1, 2, 4 from front to rear, with insert and delete arrows at both ends. An input-restricted deque inserts only at the rear but deletes at both ends. An output-restricted deque deletes only at the front but inserts at both ends." style="' + S + '">';
  o += t(340, 22, 'Deque: insert and delete at both ends', { anchor: 'middle', bold: true, size: 14 });
  ['3', '1', '2', '4'].forEach(function (s, i) { o += cell(220 + i * 60, 70, 60, 44, s, 'var(--surface)', { bold: true, size: 15 }); });
  o += t(250, 134, 'front', { anchor: 'middle', size: 12, bold: true }) + t(430, 134, 'rear', { anchor: 'middle', size: 12, bold: true });
  o += arrow(140, 80, 214, 80) + t(132, 84, 'insert front', { anchor: 'end', size: 12 });
  o += arrow(214, 104, 140, 104) + t(132, 108, 'delete front', { anchor: 'end', size: 12 });
  o += arrow(540, 80, 466, 80) + t(548, 84, 'insert rear', { size: 12 });
  o += arrow(466, 104, 540, 104) + t(548, 108, 'delete rear', { size: 12 });
  o += cell(70, 160, 260, 50, '', DIM) + t(200, 180, 'Input-restricted deque', { anchor: 'middle', size: 13, bold: true }) + t(200, 199, 'insert: rear only · delete: both ends', { anchor: 'middle', size: 12 });
  o += cell(350, 160, 260, 50, '', DIM) + t(480, 180, 'Output-restricted deque', { anchor: 'middle', size: 13, bold: true }) + t(480, 199, 'delete: front only · insert: both ends', { anchor: 'middle', size: 12 });
  return o + '</svg>';
})();

BEA.reg.lesson({
  id: 'cs-ds-stacks-queues', kind: 'full', exams: ['STET', 'TRE'], estMinutes: 420,
  title: 'Stacks and Queues: Array and Linked Stacks, Expression Conversion and Evaluation, Recursion, Circular Queues, Deques and Priority Queues',
  sources: [{ label: 'Horowitz, Sahni & Anderson-Freed, Fundamentals of Data Structures in C (stacks, queues, circular queues, evaluation of expressions, multiple stacks)' }, { label: 'Lipschutz, Data Structures (Schaum’s Outline) (stacks, Polish notation, quicksort and recursion, Tower of Hanoi, queues, deques, priority queues)' }, { label: 'Knuth, The Art of Computer Programming, Vol. 1 (stacks, queues and deques; input- and output-restricted deques)' }, { label: 'Cormen, Leiserson, Rivest & Stein, Introduction to Algorithms (stacks and queues, amortized analysis)' }],
  verifiedNote: 'Standard textbook material. Every stack and queue state, overflow and underflow count, postfix and prefix form, expression value, bracket check, possible or impossible output order, Tower of Hanoi count, recursion call count and two-stack queue count marked with an engine is recomputed by the app’s engines. No previous-year questions are quoted; practice questions are AI-generated and labelled.',
  intro: {
    about: 'Stacks and queues are lists with rules about where you may add and remove items. A stack works last in, first out; a queue works first in, first out. This chapter builds both in arrays and in linked lists, then uses the stack for the most examined job in this unit, converting and evaluating expressions, and for brackets, recursion and the Tower of Hanoi. It ends with circular queues, deques, priority queues and a queue made of two stacks.',
    why: 'STET and TRE ask about push and pop sequences, overflow and underflow conditions, infix to postfix and prefix conversion, postfix evaluation, which output orders a stack can produce, circular queue full and empty conditions, and the difference between the kinds of deque and priority queue. Most of these are numerical: you must trace the stack or queue step by step.',
    outcomes: ['Trace any sequence of push, pop and peek and state the final stack and top', 'Write push and pop for an array stack with overflow and underflow checks, and for a linked stack', 'Share one array between two stacks and give the overflow condition', 'Convert infix expressions to postfix and to prefix with the stack method, and convert back', 'Evaluate postfix and prefix expressions with a stack trace', 'Check brackets with a stack and explain how recursion uses the call stack', 'Count Tower of Hanoi moves and recursive calls, and decide which output orders a stack can give', 'Trace linear and circular queues, including both full-condition conventions', 'Use deques, priority queues and a queue made of two stacks'],
    prereq: ['Arrays and indexes (DS.1)', 'Linked lists and pointers (DS.2)', 'Operator precedence in C or Python', 'Big-O notation for O(1) and O(n)']
  },
  topics: [
  { id: 's1', title: '1. The stack: last in, first out', level: 1, blocks: [
    { t: 'p', text: 'A **stack** is a linear list in which items are added and removed at **one end only**, called the **top**. The item that went in last is the first to come out, so a stack follows **LIFO** order: **last in, first out** (the same rule is sometimes written FILO, first in, last out). The other end, where the first item sits, is the **bottom**; nothing is ever inserted or removed there.' },
    { t: 'p', text: 'A stack is an **abstract data type (ADT)**: it is defined by what you can do with it, not by how it is stored. The standard operations are:' },
    { t: 'list', items: ['**push(x)**: put x on the top. The stack grows by one.', '**pop()**: remove the top item and return it. The stack shrinks by one.', '**peek()** (also called **top()**): return the top item without removing it.', '**isEmpty()**: true when the stack holds nothing.', '**isFull()**: true when an array stack has no free cell (a linked stack is full only when memory runs out).', '**size()**: the number of items.'] },
    { t: 'p', text: 'Every one of these operations touches only the top, so each takes **O(1)** time, however many items the stack holds. That is the whole point of a stack: it gives up access to the middle in exchange for very fast, very simple access to the one item you need next.' },
    { t: 'p', text: 'Two error conditions belong to the definition. **Overflow** is a push when the stack is already full. **Underflow** is a pop (or peek) when the stack is empty. A correct program checks for both before it changes anything. In exams, underflow is the one students forget: “pop from an empty stack” is an error, not a pop that returns nothing.' },
    { t: 'svg', title: 'Push and pop on an array stack', svg: stackSvg, caption: 'The top index moves up on a push and down on a pop; nothing below the top is touched.' },
    { t: 'p', text: 'To trace a sequence of operations, keep a column for the operation, one for the stack written bottom → top, and one for what was popped. Write the stack again after every line; it takes a few seconds and stops almost every mistake.' },
    { t: 'example', n: '1.1', level: 1, title: 'Tracing push and pop',
      engine: { fn: 'stackOps', args: [[['push', 'A'], ['push', 'B'], ['push', 'C'], ['pop'], ['push', 'D'], ['pop'], ['pop']]], expect: { stack: ['A'], popped: ['C', 'D', 'B'], maxSize: 3 } },
      problem: 'Starting with an empty stack, perform: push A, push B, push C, pop, push D, pop, pop. In what order do items come out, and what is left?',
      steps: ['push A → [A]', 'push B → [A, B]', 'push C → [A, B, C]', 'pop → C comes out, [A, B]', 'push D → [A, B, D]', 'pop → D comes out, [A, B]', 'pop → B comes out, [A]'],
      answer: 'Popped C, D, B; the stack holds A only (top = A). The largest size reached was 3.', verify: 'Each pop removed the most recently pushed item still present ✓.' },
    { t: 'example', n: '1.2', level: 1, title: 'An underflow in the middle',
      engine: { fn: 'stackOps', args: [[['push', 5], ['pop'], ['pop'], ['push', 7]]], expect: { stack: [7], popped: [5], underflows: 1 } },
      problem: 'Perform push 5, pop, pop, push 7 on an empty stack. Which operation fails, and what is the final stack?',
      steps: ['push 5 → [5]', 'pop → 5 comes out, stack empty (top = −1)', 'pop → the stack is empty: **underflow**, nothing is removed', 'push 7 → [7]'],
      answer: 'The second pop is an underflow; the final stack is [7]', verify: 'An underflow changes nothing, so push 7 still lands at index 0 ✓.' },
    { t: 'table', title: 'Where stacks appear', head: ['Use', 'What is pushed', 'Why LIFO fits'], rows: [['Function calls and recursion', 'A frame with parameters, local variables and the return address', 'The function called last must return first'], ['Undo in an editor', 'Each change', 'Undo reverses the most recent change'], ['Browser back button', 'Each visited page', 'Back goes to the page seen most recently'], ['Checking brackets', 'Each opening bracket', 'A closing bracket must match the latest unclosed opener'], ['Expression conversion and evaluation', 'Operators or values', 'The most recent operator or value is used next'], ['Depth-first search and backtracking', 'Choices still to explore', 'Go back to the most recent choice']] },
    { t: 'callout', kind: 'analogy', text: 'A pile of plates in a canteen: you put a clean plate on top and you take a plate from the top. The plate at the bottom was washed first but will be used last.' },
    { t: 'callout', kind: 'warn', text: 'peek does not remove anything. A common trick question mixes pop and peek; only pop changes the stack.' },
    { t: 'p', text: '**Counting questions.** If n items are pushed and m popped with no errors, the stack holds n − m items. If a stack starts empty and the operations never underflow, at every moment the number of pushes so far is at least the number of pops so far. This simple rule lets you spot an impossible sequence at once: “push, pop, pop” must underflow.' },
    { t: 'hinglish', text: 'Stack mein item sirf ek hi sire (top) se daalte aur nikaalte hain: jo baad mein aaya, wahi pehle niklega (LIFO). push upar rakhta hai, pop upar se nikaalta hai, peek sirf dekhta hai. Bhare stack mein push = overflow, khaali stack mein pop = underflow. Sab operations O(1) hain.' },
    { t: 'check', id: 's1c', q: { type: 'mcq', q: 'After push 1, push 2, pop, push 3, peek, the top of the stack is:', options: ['1', '2', '3', 'the stack is empty'], answer: 2, explain: 'Stack [1, 3]; peek returns 3 and leaves it there.' } }
  ] },
  { id: 's2', title: '2. Array implementation: top, overflow and two stacks in one array', level: 1, blocks: [
    { t: 'p', text: 'The simplest way to build a stack is an array A[0 … MAX − 1] and one integer **top** that holds the index of the top item. An empty stack has **top = −1**, because no index is in use. The items sit in A[0] … A[top], bottom to top, so the number of items is **top + 1**.' },
    { t: 'steps', title: 'push and pop in C', items: ['#define MAX 5   int A[MAX];   int top = −1;', 'void push(int x) { if (top == MAX − 1) { printf("Overflow"); return; }  A[++top] = x; }', 'int pop(void) { if (top == −1) { printf("Underflow"); return −1; }  return A[top−−]; }', 'int peek(void) { if (top == −1) { printf("Empty"); return −1; }  return A[top]; }', 'isEmpty: top == −1     isFull: top == MAX − 1     size: top + 1'] },
    { t: 'p', text: 'Look at the order inside push: **A[++top] = x** first increases top and then stores. In pop, **A[top−−]** first reads and then decreases. Swapping these (A[top++] = x) is a classic bug: the first item would go to A[−1]. Notice also that pop does not erase anything; the old value stays in the array but is no longer part of the stack, because it is above top.' },
    { t: 'formula', name: 'Array stack conditions', html: 'empty: top = −1   full: top = MAX − 1   items = top + 1', vars: [['top', 'index of the top item'], ['MAX', 'number of cells in the array']] },
    { t: 'example', n: '2.1', level: 1, title: 'A sequence that overflows',
      engine: { fn: 'stackOps', args: [[['push', 10], ['push', 20], ['push', 30], ['pop'], ['push', 40], ['peek'], ['push', 50], ['push', 60], ['pop'], ['pop']], 4], expect: { stack: [10, 20], popped: [30, 50, 40], overflows: 1, top: 1 } },
      problem: 'An array stack has MAX = 4. Perform push 10, push 20, push 30, pop, push 40, peek, push 50, push 60, pop, pop. Give every popped value, any overflow, and the final top.',
      steps: ['push 10, 20, 30 → [10, 20, 30], top = 2', 'pop → 30, top = 1', 'push 40 → [10, 20, 40], top = 2', 'peek → 40 (no change)', 'push 50 → [10, 20, 40, 50], top = 3 = MAX − 1: the stack is now full', 'push 60 → **overflow**, nothing changes', 'pop → 50, pop → 40; stack [10, 20], top = 1'],
      answer: 'Popped 30, 50, 40; one overflow (push 60); final top = 1 (the stack holds 10, 20)', verify: '6 pushes were tried and 1 overflowed, so 5 succeeded; 5 − 3 pops = 2 items = top + 1 ✓.' },
    { t: 'example', n: '2.2', level: 2, title: 'The address of the top element',
      engine: { fn: 'stackOps', args: [[['push', 4], ['push', 9], ['push', 2], ['push', 7], ['pop']], 10], expect: { top: 2, stack: [4, 9, 2] } },
      problem: 'A stack of 4-byte integers uses an array that starts at address 1000. After push 4, push 9, push 2, push 7, pop, what is top, and at what address is the top element?',
      steps: ['After the pushes top = 3; the pop makes top = 2.', 'The top element is A[2] = 2.', 'Address = base + top × size = 1000 + 2 × 4 = 1008 (the 1-D address rule from DS.1).'],
      answer: 'top = 2; the top element 2 is at address 1008', verify: 'A[0] at 1000, A[1] at 1004, A[2] at 1008 ✓.' },
    { t: 'p', text: '**Two stacks in one array.** If a program needs two stacks and we give each a fixed half of the memory, one may overflow while the other half sits empty. A better plan puts both in one array of size MAX: **stack 1 starts at index 0 and grows upward**, **stack 2 starts at index MAX − 1 and grows downward**. Initially top1 = −1 and top2 = MAX. They meet only when the whole array is full.' },
    { t: 'svg', title: 'Two stacks sharing one array', svg: twoSvg, caption: 'Each stack can use any free cell, so space is wasted only when both stacks are full together.' },
    { t: 'steps', title: 'Two stacks in A[0 … MAX − 1]', items: ['Start: top1 = −1, top2 = MAX.', 'push1(x): if top1 + 1 == top2 → overflow; else A[++top1] = x.', 'push2(x): if top1 + 1 == top2 → overflow; else A[−−top2] = x.', 'pop1: underflow if top1 == −1; pop2: underflow if top2 == MAX.', 'Free cells = top2 − top1 − 1.'] },
    { t: 'example', n: '2.3', level: 2, title: 'When do two stacks overflow?',
      engine: { fn: 'twoStacks', args: [6, [['push1', 1], ['push1', 2], ['push2', 9], ['push2', 8], ['push2', 7], ['push1', 3], ['push1', 4]]], expect: { top1: 2, top2: 3, overflows: 1, free: 0 } },
      problem: 'Two stacks share an array of 6 cells. Perform push1 1, push1 2, push2 9, push2 8, push2 7, push1 3, push1 4. Give top1, top2 and say which push fails.',
      steps: ['push1 1, 2 → A[0] = 1, A[1] = 2, top1 = 1', 'push2 9, 8, 7 → A[5] = 9, A[4] = 8, A[3] = 7, top2 = 3', 'push1 3 → top1 + 1 = 2 ≠ 3, so A[2] = 3, top1 = 2', 'push1 4 → top1 + 1 = 3 = top2: **overflow**'],
      answer: 'top1 = 2, top2 = 3; push1 4 overflows because all 6 cells are used', verify: 'Free = top2 − top1 − 1 = 3 − 2 − 1 = 0 ✓.' },
    { t: 'p', text: 'With **more than two** stacks in one array, the stacks can no longer all grow towards a free end. The usual method gives each stack a starting boundary and, when one overflows, shifts its neighbours to make room. This costs time, which is one reason linked stacks are preferred when the sizes are hard to predict.' },
    { t: 'callout', kind: 'analogy', text: 'Two families sharing one long bench: one sits from the left end, the other from the right end. Nobody is turned away until the bench is completely full.' },
    { t: 'callout', kind: 'tip', text: 'Quick rule for exam options: with top starting at −1, “full” is top == MAX − 1; with top starting at 0 (pointing to the next free cell), “full” is top == MAX and items = top. Read which convention the question uses.' },
    { t: 'hinglish', text: 'Array stack mein top = −1 matlab khaali, top = MAX − 1 matlab bhara. push mein pehle top badhao phir rakho (A[++top] = x), pop mein pehle padho phir top ghatao (A[top−−]). Do stack ek array mein: ek 0 se upar, doosra MAX − 1 se neeche; overflow tabhi jab top1 + 1 = top2.' },
    { t: 'check', id: 's2c', q: { type: 'mcq', q: 'In an array stack with top initialised to −1 and size MAX, the overflow condition is:', options: ['top == 0', 'top == MAX', 'top == MAX − 1', 'top == −1'], answer: 2, explain: 'The last usable index is MAX − 1.' } }
  ] },
  { id: 's3', title: '3. Linked implementation of a stack', level: 2, blocks: [
    { t: 'p', text: 'A stack can also be a singly linked list (DS.2) in which the **head of the list is the top**. Push inserts a new node at the beginning; pop deletes the first node. Both are O(1) because the head is always known, and nothing ever needs to be shifted or walked.' },
    { t: 'steps', title: 'Linked stack in C', items: ['struct node { int data; struct node *next; };   struct node *top = NULL;', 'push(x): p = malloc(sizeof(struct node)); if (p == NULL) → overflow (no memory); p->data = x; p->next = top; top = p;', 'pop(): if (top == NULL) → underflow; p = top; x = p->data; top = top->next; free(p); return x;', 'peek(): return top->data (after checking top != NULL).'] },
    { t: 'p', text: 'Why put the top at the **head** and not at the tail? Inserting at the tail is cheap with a tail pointer, but deleting the last node of a singly linked list needs the node before it, which means walking the whole list: O(n). At the head, both push and pop are O(1). This is the reason every textbook linked stack uses the head.' },
    { t: 'p', text: 'A linked stack has **no fixed size**: it grows until the heap is exhausted, so overflow happens only when malloc returns NULL. The price is memory. Every item carries a pointer, and each push and pop calls malloc and free, which are slower than writing to an array cell.' },
    { t: 'table', title: 'Array stack versus linked stack', head: ['Feature', 'Array stack', 'Linked stack'], rows: [['Size', 'Fixed MAX, chosen in advance', 'Grows and shrinks one node at a time'], ['Overflow', 'When top == MAX − 1', 'Only when no memory is left'], ['Memory per item', 'Just the data', 'Data + one pointer'], ['Unused memory', 'Empty cells above top', 'None'], ['push / pop time', 'O(1)', 'O(1) (plus malloc / free)'], ['Cache behaviour', 'Good: cells are adjacent', 'Poorer: nodes are scattered']] },
    { t: 'example', n: '3.1', level: 2, title: 'A linked stack never reports overflow',
      engine: { fn: 'stackOps', args: [[['push', 1], ['push', 2], ['push', 3], ['push', 4], ['push', 5], ['push', 6], ['pop'], ['pop']]], expect: { stack: [1, 2, 3, 4], overflows: 0, maxSize: 6 } },
      problem: 'Push 1 to 6 on a linked stack and then pop twice. How many nodes exist at the peak and at the end? Would an array stack with MAX = 5 have managed?',
      steps: ['Six pushes create six nodes: 6 → 5 → 4 → 3 → 2 → 1 (top first). Peak = 6.', 'Two pops free the nodes holding 6 and 5. Four nodes remain; top holds 4.', 'An array stack with MAX = 5 would overflow on push 6.'],
      answer: '6 nodes at the peak, 4 at the end (top = 4); the array stack with MAX 5 would overflow once', verify: '6 pushes − 2 pops = 4 ✓.' },
    { t: 'example', n: '3.2', level: 3, title: 'Which uses less memory?',
      engine: { fn: 'llMemory', args: [100, 4, 8, 'single', 500], expect: { total: 1200, arrayBytes: 2000, linkedSmallerUpTo: 166 } },
      problem: 'An array stack is declared for 500 four-byte integers. A linked stack uses 12-byte nodes (4 data + 8 pointer). With 100 items, which uses less memory? Up to how many items is the linked stack smaller?',
      steps: ['Array: 500 × 4 = 2000 bytes, whatever the number of items.', 'Linked with 100 items: 100 × 12 = 1200 bytes.', 'The linked stack is smaller while 12n &lt; 2000, i.e. n &lt; 166.7, so up to 166 items.'],
      answer: 'Linked uses 1200 bytes against 2000; it stays smaller up to 166 items', verify: '166 × 12 = 1992 &lt; 2000 but 167 × 12 = 2004 > 2000 ✓.' },
    { t: 'p', text: '**Stacks in languages.** C has no built-in stack; you write one of the two versions above. C++ has std::stack. Java has the class Stack (old) and the interface Deque with ArrayDeque (recommended), using push, pop and peek. In Python a list is the usual stack: **append(x)** pushes and **pop()** pops from the end, both O(1) on average; s[−1] peeks. Never use list.pop(0) or insert(0, x) for a stack in Python, because those shift every element and are O(n).' },
    { t: 'callout', kind: 'analogy', text: 'A linked stack is like a pile of letters on a spike: each new letter goes on top of the last one, and there is no fixed number of slots, only how tall the spike can be.' },
    { t: 'callout', kind: 'warn', text: 'In pop, save the node pointer before moving top, then free it. Writing top = top->next; free(top); frees the wrong node.' },
    { t: 'hinglish', text: 'Linked stack mein list ka head hi top hai. push = shuru mein node jodo, pop = pehla node hatao, dono O(1). Size fix nahi hota, overflow tabhi jab memory khatam ho. Har item ke saath ek pointer ki extra memory lagti hai. Python mein list.append aur list.pop stack ka kaam karte hain.' },
    { t: 'check', id: 's3c', q: { type: 'mcq', q: 'In a linked stack, the top of the stack is kept at:', options: ['the tail, so pop is O(n)', 'the head, so push and pop are O(1)', 'the middle node', 'a separate array'], answer: 1, explain: 'Insert and delete at the head are both O(1).' } }
  ] },
  { id: 's4', title: '4. Infix, prefix and postfix notation', level: 2, blocks: [
    { t: 'p', text: 'We normally write the operator between its two operands: A + B. This is **infix** notation. It is easy for people but awkward for a computer, because the order of work depends on **precedence** (which operator binds tighter), **associativity** (which side groups first among equal operators) and **brackets**. A + B * C means A + (B * C), not (A + B) * C, and the program has to know that.' },
    { t: 'p', text: 'In 1924 the Polish logician **Jan Łukasiewicz** introduced a notation in which the operator comes **before** its operands: + A B. This is **prefix** or **Polish notation**. Putting the operator **after** its operands, A B +, gives **postfix** or **reverse Polish notation (RPN)**. In both, the order of operations is fixed by the position of the symbols alone, so **no brackets and no precedence rules are needed**.' },
    { t: 'table', title: 'The same expressions in three notations', head: ['Infix', 'Prefix (Polish)', 'Postfix (reverse Polish)'], rows: [['A + B', '+ A B', 'A B +'], ['A + B * C', '+ A * B C', 'A B C * +'], ['(A + B) * C', '* + A B C', 'A B + C *'], ['A * B + C * D', '+ * A B * C D', 'A B * C D * +'], ['(A + B) * (C − D)', '* + A B − C D', 'A B + C D − *'], ['A − B − C', '− − A B C', 'A B − C −'], ['A ^ B ^ C', '^ A ^ B C', 'A B C ^ ^']] },
    { t: 'p', text: '**Precedence and associativity used in this unit** (the usual textbook convention): ^ (power) is highest and **right-associative**, so A ^ B ^ C = A ^ (B ^ C). Next come * and /, equal to each other and **left-associative**. Lowest are + and −, also equal and left-associative, so A − B − C = (A − B) − C. Brackets override everything.' },
    { t: 'table', title: 'Precedence table', head: ['Operator', 'Precedence', 'Associativity'], rows: [['( )', 'Overrides everything', '—'], ['^', '3 (highest)', 'Right to left'], ['* /', '2', 'Left to right'], ['+ −', '1 (lowest)', 'Left to right']] },
    { t: 'p', text: '**Hand method (bracket and move).** To convert by hand, first put brackets around every operation in the order it would be done. Then, for postfix, move each operator to just after its closing bracket; for prefix, move it to just before its opening bracket. Finally delete the brackets. For A + B * C: fully bracketed (A + (B * C)); postfix moves * after (B C) and + after everything: A B C * +; prefix gives + A * B C.' },
    { t: 'example', n: '4.1', level: 2, title: 'Bracket and move',
      engine: { fn: 'infixToPostfix', args: ['A+B*C-D/E'], expect: { postfix: 'A B C * + D E / -' } },
      problem: 'Convert A + B * C − D / E to postfix by the bracket method.',
      steps: ['* and / first: (B * C) and (D / E).', 'Then + and − left to right: ((A + (B * C)) − (D / E)).', 'Move each operator after its bracket pair: A B C * + D E / −.'],
      answer: 'A B C * + D E / −', verify: 'The operands keep their order A B C D E; only operators move ✓.' },
    { t: 'example', n: '4.2', level: 2, title: 'The same expression in prefix',
      engine: { fn: 'infixToPrefix', args: ['A+B*C-D/E'], expect: { prefix: '- + A * B C / D E' } },
      problem: 'Convert A + B * C − D / E to prefix.',
      steps: ['Fully bracketed: ((A + (B * C)) − (D / E)).', 'Move each operator before its bracket pair: − ( + ( A * ( B C ) ) / ( D E ) ).', 'Delete brackets: − + A * B C / D E.'],
      answer: '− + A * B C / D E', verify: 'The first operator in prefix (−) is the last one done in infix ✓.' },
    { t: 'svg', title: 'Expression tree', svg: treeSvg, caption: 'Read the tree inorder for infix, preorder for prefix and postorder for postfix (traversals from DS.4).' },
    { t: 'p', text: 'The tree view explains the rules. In an **expression tree** every operator is an internal node and every operand a leaf. A **postorder** walk (left, right, node) prints postfix; a **preorder** walk (node, left, right) prints prefix; an **inorder** walk gives infix, but needs brackets to be unambiguous. Converting between notations is the same as reading one tree in different orders.' },
    { t: 'example', n: '4.3', level: 2, title: 'Associativity decides the grouping',
      engine: { fn: 'exprConvert', args: ['A B - C -', 'postfix'], expect: { full: '((A - B) - C)', prefix: '- - A B C' } },
      problem: 'Show that A B − C − is the postfix of A − B − C, and give its prefix. Why is A B C − − different?',
      steps: ['A B − C −: A B − makes (A − B); then (A − B) C − makes ((A − B) − C).', 'That is the left-to-right grouping of A − B − C ✓. Prefix: − − A B C.', 'A B C − − makes B C − = (B − C) first, then A (B − C) − = A − (B − C), a different value.'],
      answer: 'A − B − C = ((A − B) − C), prefix − − A B C; A B C − − means A − (B − C)', verify: 'With A = 10, B = 4, C = 3: (10 − 4) − 3 = 3 but 10 − (4 − 3) = 9 ✓.' },
    { t: 'p', text: '**Why do compilers and calculators like postfix?** A postfix expression can be evaluated in one left-to-right pass with one stack (section 7). Early HP scientific calculators and the stack-based languages Forth and PostScript work this way, and compilers turn infix source code into postfix-like code for stack machines such as the Java Virtual Machine.' },
    { t: 'callout', kind: 'analogy', text: 'Infix is like a recipe that says “add sugar to (milk boiled with tea)”: you must find the bracket first. Postfix is the cook’s order of work: “milk, tea, boil, sugar, add”. You just do each step as you read it.' },
    { t: 'callout', kind: 'tip', text: 'Check any conversion by counting: n operands and n − 1 binary operators, and the operands must appear in the same left-to-right order in all three notations.' },
    { t: 'hinglish', text: 'Infix mein operator beech mein (A + B), prefix mein pehle (+ A B), postfix mein baad mein (A B +). Prefix/postfix mein brackets aur precedence ki zaroorat nahi. ^ sabse upar aur right-associative; * / beech mein; + − neeche, dono left-associative. Hand method: pura bracket lagao, operator ko bracket ke baad (postfix) ya pehle (prefix) le jao.' },
    { t: 'check', id: 's4c', q: { type: 'mcq', q: 'The postfix form of (A + B) * C is:', options: ['A B C + *', 'A B + C *', '* + A B C', 'A + B C *'], answer: 1, explain: '(A B +) then C *.' } }
  ] },
  { id: 's5', title: '5. Infix to postfix with a stack', level: 2, blocks: [
    { t: 'p', text: 'The bracket-and-move method works on paper, but a program needs a mechanical rule. The standard algorithm (often credited to **Edsger Dijkstra’s shunting-yard algorithm**, 1961) scans the infix expression once from left to right, sends operands straight to the output, and holds operators on a **stack** until it is their turn.' },
    { t: 'steps', title: 'Infix → postfix algorithm', items: ['Read the next symbol.', '**Operand** (A, B, 5 …): append it to the output.', '**(**: push it.', '**)**: pop operators to the output until “(” is on top; pop the “(” and throw both brackets away.', '**Operator op**: while the top of the stack is an operator with **higher** precedence than op, or **equal** precedence and op is left-associative, pop it to the output. Then push op. (Never pop past a “(”.)', 'At the end, pop every remaining operator to the output.'] },
    { t: 'p', text: 'Only operators and “(” ever go on the stack; operands never do. The precedence rule is the heart of it: an incoming operator may sit on top of a **weaker** one (it must be done first), but it forces out a **stronger** or equal one (that one is ready). For the right-associative ^, an equal ^ is **not** popped, so A ^ B ^ C stacks both ^ and gives A B C ^ ^.' },
    { t: 'example', n: '5.1', level: 2, title: 'A full trace',
      engine: { fn: 'infixToPostfix', args: ['A*(B+C)/D-E'], expect: { postfix: 'A B C + * D / E -' } },
      problem: 'Convert A * (B + C) / D − E to postfix, showing the stack after each symbol.',
      steps: ['A → output A', '* → stack: *', '( → stack: * (', 'B → output A B', '+ → top is “(”, so push: * ( +', 'C → output A B C', ') → pop + to output: A B C +; remove “(”; stack: *', '/ → * has equal precedence and / is left-associative: pop * (output A B C + *), push /', 'D → output A B C + * D', '− → / is higher: pop / (output … D /); push −', 'E → output … / E; end: pop −'],
      answer: 'A B C + * D / E −', verify: 'Bracket method: (((A * (B + C)) / D) − E) gives the same string ✓.' },
    { t: 'table', title: 'Trace table for A * (B + C) / D − E', head: ['Symbol', 'Stack (bottom → top)', 'Output'], rows: [['A', '—', 'A'], ['*', '*', 'A'], ['(', '* (', 'A'], ['B', '* (', 'A B'], ['+', '* ( +', 'A B'], ['C', '* ( +', 'A B C'], [')', '*', 'A B C +'], ['/', '/', 'A B C + *'], ['D', '/', 'A B C + * D'], ['−', '−', 'A B C + * D /'], ['E', '−', 'A B C + * D / E'], ['end', '—', 'A B C + * D / E −']] },
    { t: 'example', n: '5.2', level: 3, title: 'Right associativity of ^',
      engine: { fn: 'infixToPostfix', args: ['(A+B)*(C-D)^E^F'], expect: { postfix: 'A B + C D - E F ^ ^ *' } },
      problem: 'Convert (A + B) * (C − D) ^ E ^ F to postfix.',
      steps: ['(A + B) → A B +, stack empty again.', '* → push *.', '(C − D) → output A B + C D −, stack *.', '^ → top * is weaker, push: * ^.', 'E → output … E.', '^ → top is ^ with equal precedence, but ^ is right-associative, so do **not** pop: stack * ^ ^.', 'F → output … F. End: pop ^, ^, *.'],
      answer: 'A B + C D − E F ^ ^ *', verify: 'Grouping: (A + B) * ((C − D) ^ (E ^ F)): E ^ F is done first ✓.' },
    { t: 'example', n: '5.3', level: 2, title: 'Mixed precedence with brackets',
      engine: { fn: 'infixToPostfix', args: ['A*B-(C+D)/E^F'], expect: { postfix: 'A B * C D + E F ^ / -' } },
      problem: 'Convert A * B − (C + D) / E ^ F to postfix.',
      steps: ['A B * (the − pops * when it arrives).', 'Stack −; the bracket gives C D +.', '/ goes above − (stronger); ^ goes above / (stronger).', 'E, F go to output; at the end pop ^, /, −.'],
      answer: 'A B * C D + E F ^ / −', verify: '(A * B) − ((C + D) / (E ^ F)) ✓.' },
    { t: 'example', n: '5.4', level: 2, title: 'A bracket around a whole sum',
      engine: { fn: 'infixToPostfix', args: ['(A+B*C)/(D-E)'], expect: { postfix: 'A B C * + D E - /' } },
      problem: 'Convert (A + B * C) / (D − E) to postfix.',
      steps: ['Inside the first bracket: A B C * +.', '/ is pushed.', 'Second bracket: D E −.', 'End: pop /.'],
      answer: 'A B C * + D E − /', verify: 'Postorder of the tree with / at the root ✓.' },
    { t: 'p', text: '**Size of the stack.** The operator stack holds at most the operators and open brackets that are “waiting”. In exam questions you may be asked for the maximum number of symbols on the stack: read it off your trace table. For A * (B + C) / D − E the stack never holds more than 3 symbols (* ( +).' },
    { t: 'p', text: '**Unary minus and other operators.** Real compilers also handle unary minus, function calls and comparison operators, each with its own precedence. Exam questions stay with + − * / ^ and brackets, and sometimes % (same level as * and /). If a question gives its own precedence table, follow that table exactly; the algorithm does not change.' },
    { t: 'callout', kind: 'analogy', text: 'Think of the stack as a waiting room for operators. A stronger operator may enter and wait on top of a weaker one, but when a weaker (or equally strong, left-associative) operator arrives, everyone stronger in the room is sent out first.' },
    { t: 'callout', kind: 'warn', text: 'Brackets never appear in postfix or prefix output. If your answer contains “(”, something went wrong.' },
    { t: 'lab', lab: 'stack', name: 'Stack and queue lab', text: 'Type any infix expression and watch the stack and output after every symbol, then evaluate a postfix or prefix string.' },
    { t: 'hinglish', text: 'Infix se postfix: left se right padho. Operand seedha output mein. ( ko push karo, ) aane par ( tak sab pop karo. Operator aaye to stack ke upar jo usse zyada (ya barabar, left-associative ho to) precedence wala hai use pop karo, phir naya push karo. ^ right-associative hai, barabar ^ ko pop nahi karte. Aakhir mein sab pop.' },
    { t: 'check', id: 's5c', q: { type: 'mcq', q: 'While converting A + B * C to postfix, when * arrives the stack holds +. What happens?', options: ['+ is popped, then * is pushed', '* is pushed on top of +', '* goes to the output', 'both are popped'], answer: 1, explain: '* is stronger than +, so + waits below it.' } }
  ] },
  { id: 's6', title: '6. Infix to prefix, and converting back', level: 3, blocks: [
    { t: 'p', text: 'Prefix is postfix read “from the other side”. The usual stack method for infix → prefix therefore uses the postfix algorithm on the **reversed** expression:' },
    { t: 'steps', title: 'Infix → prefix by reversal', items: ['Reverse the infix expression, and swap every “(” with “)”.', 'Apply the infix → postfix algorithm, with one change: pop an operator only if its precedence is **strictly higher** than the incoming one (for ^, also pop an equal ^).', 'Reverse the result.'] },
    { t: 'p', text: 'Why the change in step 2? Reversing the expression also reverses the direction of associativity. A − B − C must become − − A B C (left grouping). After reversal it reads C − B − A; if we popped equal operators we would get C B − A −, whose reverse − A − B C means A − (B − C), the wrong grouping. Keeping equal operators on the stack fixes it. For ^, which is right-associative, the opposite holds.' },
    { t: 'example', n: '6.1', level: 3, title: 'Prefix by the reversal method',
      engine: { fn: 'infixToPrefix', args: ['(A-B/C)*(A/K-L)'], expect: { prefix: '* - A / B C - / A K L', beforeReverse: 'L K A / - C B / A - *' } },
      problem: 'Convert (A − B / C) * (A / K − L) to prefix.',
      steps: ['Reverse and swap brackets: ( L − K / A ) * ( C / B − A ).', 'First bracket: L, push −, K, push / (stronger), A, “)” pops / and − → L K A / −.', '* is pushed.', 'Second bracket: C, push /, B; − arrives: / is stronger, pop it (C B /); push −; A; “)” pops − → C B / A −.', 'End: pop * → L K A / − C B / A − *.', 'Reverse: * − A / B C − / A K L.'],
      answer: '* − A / B C − / A K L', verify: 'Bracket method: ((A − (B / C)) * ((A / K) − L)) → * − A / B C − / A K L ✓.' },
    { t: 'example', n: '6.2', level: 2, title: 'Left and right associativity in prefix',
      engine: { fn: 'infixToPrefix', args: ['A^B^C'], expect: { prefix: '^ A ^ B C', reversedInfix: 'C ^ B ^ A' } },
      problem: 'Convert A ^ B ^ C to prefix. Compare with A − B − C.',
      steps: ['Reverse: C ^ B ^ A.', 'C; push ^; B; the second ^ meets an equal ^: for ^ we pop it → C B ^, push ^; A; end → C B ^ A ^.', 'Reverse: ^ A ^ B C, which is A ^ (B ^ C) ✓.', 'For A − B − C the equal − is not popped: C B A − − reversed gives − − A B C, which is (A − B) − C ✓.'],
      answer: 'A ^ B ^ C → ^ A ^ B C;  A − B − C → − − A B C', verify: 'Both match the bracket method with the correct associativity ✓.' },
    { t: 'p', text: '**Postfix → infix.** Scan left to right with a stack of strings. Push each operand. On an operator, pop the **right** operand first, then the **left**, and push “(left op right)”. The last string is the infix expression. **Prefix → infix** is the same scan done **right to left**, where the first pop gives the **left** operand. The same scans can build postfix from prefix and prefix from postfix: just push “op left right” or “left right op” instead of the bracketed string.' },
    { t: 'example', n: '6.3', level: 2, title: 'Postfix back to infix',
      engine: { fn: 'exprConvert', args: ['A B C * + D E / -', 'postfix'], expect: { full: '((A + (B * C)) - (D / E))', infix: 'A + B * C - D / E' } },
      problem: 'Convert the postfix A B C * + D E / − to infix.',
      steps: ['Push A, B, C.', '* : pop C (right), B (left) → push (B * C).', '+ : pop (B * C), A → push (A + (B * C)).', 'Push D, E; / → (D / E).', '− : pop (D / E), then (A + (B * C)) → ((A + (B * C)) − (D / E)).'],
      answer: '((A + (B * C)) − (D / E)), i.e. A + B * C − D / E', verify: 'Converting this infix again gives the same postfix (example 4.1) ✓.' },
    { t: 'example', n: '6.4', level: 2, title: 'Prefix to postfix',
      engine: { fn: 'exprConvert', args: ['* + A B - C D', 'prefix'], expect: { postfix: 'A B + C D - *', infix: '(A + B) * (C - D)' } },
      problem: 'Convert the prefix * + A B − C D to postfix and to infix.',
      steps: ['Scan right to left: push D, C.', '− : first pop C (left), then D (right) → postfix C D −, infix (C − D).', 'Push B, A.', '+ : pop A (left), B (right) → A B +, (A + B).', '* : pop (A + B) (left), then (C − D) (right) → A B + C D − *.'],
      answer: 'Postfix A B + C D − *; infix (A + B) * (C − D)', verify: 'Postfix and prefix of the same tree have the operands A B C D in the same order ✓.' },
    { t: 'table', title: 'Which way to scan', head: ['Task', 'Scan', 'First pop is the'], rows: [['Evaluate or convert postfix', 'Left → right', 'right operand'], ['Evaluate or convert prefix', 'Right → left', 'left operand'], ['Infix → postfix', 'Left → right', '(operator stack)'], ['Infix → prefix', 'Reverse, then left → right, reverse', '(operator stack)']] },
    { t: 'callout', kind: 'analogy', text: 'Reading prefix right to left is like unpacking a tiffin from the top box down: what you reach first is the last thing that was packed, and it belongs on the left side of the next operator.' },
    { t: 'callout', kind: 'tip', text: 'A fast check for a prefix answer: the first symbol must be an operator, and the last two symbols must be operands. For postfix it is the other way round: the first two symbols are operands and the last one is an operator.' },
    { t: 'hinglish', text: 'Infix se prefix: expression ko ulta karo (brackets bhi palto), postfix wala algorithm chalao par barabar precedence ko pop mat karo (^ ko kar sakte ho), phir result ulta karo. Postfix se infix: left se scan, operator par pehla pop right operand. Prefix se infix: right se scan, pehla pop left operand.' },
    { t: 'check', id: 's6c', q: { type: 'mcq', q: 'The prefix form of (A + B) * C − D is:', options: ['− * + A B C D', '* + A B − C D', '− + A B * C D', 'A B + C * D −'], answer: 0, explain: '((A + B) * C) − D: − first, then * + A B C, then D.' } }
  ] },
  { id: 's7', title: '7. Evaluating postfix and prefix expressions', level: 2, blocks: [
    { t: 'p', text: 'Here the stack holds **values**, not operators. One pass, no precedence, no brackets: this is exactly why machines prefer postfix.' },
    { t: 'steps', title: 'Postfix evaluation', items: ['Scan left to right.', 'Number → push it.', 'Operator → pop **b** (the right operand), then pop **a** (the left operand), compute **a op b**, push the result.', 'At the end exactly one value must remain: the answer. (Too few values for an operator, or more than one value left, means the expression was not valid.)'] },
    { t: 'p', text: 'The order of the two pops matters for − , / and ^. The value popped **first** was pushed **last**, so it is the **right** operand. For “12 4 /” we pop 4 then 12 and compute 12 / 4 = 3, not 4 / 12.' },
    { t: 'example', n: '7.1', level: 1, title: 'A short postfix',
      engine: { fn: 'evalPostfix', args: ['2 3 4 * + 5 -'], expect: { value: 9 } },
      problem: 'Evaluate 2 3 4 * + 5 −.',
      steps: ['push 2, 3, 4 → [2, 3, 4]', '* : pop 4, pop 3 → 3 × 4 = 12 → [2, 12]', '+ : pop 12, pop 2 → 14 → [14]', 'push 5 → [14, 5]', '− : pop 5, pop 14 → 14 − 5 = 9 → [9]'],
      answer: '9', verify: 'Infix: 2 + 3 × 4 − 5 = 9 ✓.' },
    { t: 'example', n: '7.2', level: 2, title: 'Division order',
      engine: { fn: 'evalPostfix', args: ['5 6 2 + * 12 4 / -'], expect: { value: 37 } },
      problem: 'Evaluate 5 6 2 + * 12 4 / −.',
      steps: ['push 5, 6, 2; + → 6 + 2 = 8 → [5, 8]', '* → 5 × 8 = 40 → [40]', 'push 12, 4; / → pop 4, pop 12 → 12 / 4 = 3 → [40, 3]', '− → 40 − 3 = 37'],
      answer: '37', verify: 'Infix 5 × (6 + 2) − 12 / 4 = 40 − 3 = 37 ✓.' },
    { t: 'example', n: '7.3', level: 3, title: 'A long one with a power',
      engine: { fn: 'evalPostfix', args: ['6 2 3 + - 3 8 2 / + * 2 ^ 3 +'], expect: { value: 52 } },
      problem: 'Evaluate 6 2 3 + − 3 8 2 / + * 2 ^ 3 +.',
      steps: ['6 2 3 + → 2 + 3 = 5 → [6, 5]; − → 6 − 5 = 1 → [1]', '3 8 2 / → 8 / 2 = 4 → [1, 3, 4]; + → 3 + 4 = 7 → [1, 7]', '* → 1 × 7 = 7 → [7]', '2 ^ → 7 ^ 2 = 49 → [49]', '3 + → 49 + 3 = 52'],
      answer: '52', verify: 'The stack never held more than 4 values ([1, 3, 8, 2]) ✓.' },
    { t: 'example', n: '7.4', level: 3, title: 'Power and multiplication together',
      engine: { fn: 'evalPostfix', args: ['8 2 3 ^ / 2 3 * + 5 1 * -'], expect: { value: 2 } },
      problem: 'Evaluate 8 2 3 ^ / 2 3 * + 5 1 * −.',
      steps: ['2 3 ^ → 2³ = 8 → [8, 8]; / → 8 / 8 = 1 → [1]', '2 3 * → 6 → [1, 6]; + → 7 → [7]', '5 1 * → 5 → [7, 5]; − → 7 − 5 = 2'],
      answer: '2', verify: 'Infix: 8 / 2 ^ 3 + 2 × 3 − 5 × 1 = 1 + 6 − 5 = 2 ✓.' },
    { t: 'p', text: '**Prefix evaluation** is the mirror image: scan **right to left**, push numbers, and on an operator pop **a** first (now the **left** operand), then **b** (the right operand), and push a op b.' },
    { t: 'example', n: '7.5', level: 2, title: 'Evaluating prefix',
      engine: { fn: 'evalPrefix', args: ['- * 2 3 / 8 4'], expect: { value: 4 } },
      problem: 'Evaluate the prefix expression − * 2 3 / 8 4.',
      steps: ['Right to left: push 4, push 8.', '/ : pop 8 (left), pop 4 (right) → 8 / 4 = 2 → [2]', 'push 3, push 2 → [2, 3, 2]', '* : pop 2, pop 3 → 2 × 3 = 6 → [2, 6]', '− : pop 6 (left), pop 2 (right) → 6 − 2 = 4'],
      answer: '4', verify: 'Infix: (2 × 3) − (8 / 4) = 6 − 2 = 4 ✓.' },
    { t: 'example', n: '7.6', level: 1, title: 'A two-operator prefix',
      engine: { fn: 'evalPrefix', args: ['+ 9 * 2 6'], expect: { value: 21 } },
      problem: 'Evaluate + 9 * 2 6.',
      steps: ['push 6, 2; * → 2 × 6 = 12', 'push 9; + → 9 + 12 = 21'],
      answer: '21', verify: 'Infix 9 + 2 × 6 = 21 ✓.' },
    { t: 'formula', name: 'Valid postfix test', html: 'running count = (operands so far) − (binary operators so far) ≥ 1 after every operator, and = 1 at the end', vars: [['operand', 'adds 1 to the stack'], ['binary operator', 'removes 2 and adds 1: net −1']] },
    { t: 'callout', kind: 'analogy', text: 'Postfix evaluation is like a shopkeeper adding a bill on a slip: numbers are written down, and each time an operation is called, the last two numbers on the slip are combined into one.' },
    { t: 'callout', kind: 'warn', text: 'The commonest exam error is a − b written as b − a. Say it aloud: “first pop is the right side” for postfix.' },
    { t: 'hinglish', text: 'Postfix evaluate karna: left se scan, number push, operator aaye to do pop: pehla pop right operand (b), doosra left (a), a op b push karo. Aakhir mein ek hi value bachegi. Prefix mein right se scan karo aur pehla pop left operand hota hai.' },
    { t: 'check', id: 's7c', q: { type: 'mcq', q: 'The value of the postfix expression 9 3 / 2 − is:', options: ['1', '3', '−1', '0.5'], answer: 0, explain: '9 / 3 = 3; 3 − 2 = 1.' } }
  ] },
  { id: 's8', title: '8. More stack applications: brackets, recursion, Tower of Hanoi, output orders', level: 3, blocks: [
    { t: 'p', text: '**Balanced brackets.** An expression such as {[(a + b) * c] − d} is balanced when every opening bracket has a closing bracket **of the same type**, and they close in the reverse order of opening. A stack checks this in one pass.' },
    { t: 'steps', title: 'Bracket check', items: ['Scan the string; ignore everything that is not a bracket.', 'Opening bracket ( [ { → push it.', 'Closing bracket → if the stack is empty: unbalanced (extra closer). Otherwise pop; if the popped opener does not match the closer: unbalanced (mismatch).', 'At the end, the stack must be empty; anything left is an unclosed opener.'] },
    { t: 'example', n: '8.1', level: 2, title: 'Three bracket strings',
      engine: { fn: 'balanced', args: ['([)]'], expect: { balanced: false, at: 3 } },
      problem: 'Check {[()()]}, ([)] and (() with a stack.',
      steps: ['{[()()]}: push { [ ( ; ) pops ( ✓; push ( ; ) pops ( ✓; ] pops [ ✓; } pops { ✓; stack empty → **balanced** (deepest stack 3).', '([)]: push ( [ ; at position 3 “)” pops [ → **mismatch**, unbalanced.', '((): push ( ( ; ) pops one; end with “(” still on the stack → **unclosed**, unbalanced.'],
      answer: 'Only {[()()]} is balanced; ([)] fails at position 3; (() leaves one “(” open', verify: 'Simply counting brackets would wrongly accept ([)], since it has two openers and two closers ✓.' },
    { t: 'example', n: '8.2', level: 1, title: 'How deep does the stack get?',
      engine: { fn: 'balanced', args: ['{[()()]}'], expect: { balanced: true, maxDepth: 3 } },
      problem: 'What is the largest number of brackets on the stack while checking {[()()]}?',
      steps: ['After {, [, ( the stack holds 3.', 'Every later push is matched by a pop before the next opener.'],
      answer: '3', verify: 'The nesting depth of the expression is 3 ✓.' },
    { t: 'p', text: '**Recursion and the call stack.** When a function is called, the system pushes an **activation record** (stack frame) holding its parameters, local variables and the **return address**. When the function returns, its frame is popped and control goes back to the caller. A recursive function simply pushes many frames of itself. If the recursion never reaches its base case, frames keep being pushed until memory runs out: a **stack overflow** error.' },
    { t: 'svg', title: 'The call stack for fact(4)', svg: callSvg, caption: 'Calls push frames until the base case; returns pop them in reverse order.' },
    { t: 'example', n: '8.3', level: 2, title: 'Calls and depth for factorial',
      engine: { fn: 'recTrace', args: ['fact', 4], expect: { value: 24, calls: 4, maxDepth: 4, multiplications: 3 } },
      problem: 'int fact(int n) { if (n &lt;= 1) return 1; return n * fact(n − 1); }  For fact(4), how many calls are made, how deep does the stack get, and how many multiplications happen?',
      steps: ['Calls: fact(4), fact(3), fact(2), fact(1) = 4.', 'All four frames are on the stack at once when fact(1) runs: depth 4.', 'Multiplications: 4 × 6, 3 × 2, 2 × 1 = 3; fact(1) multiplies nothing.'],
      answer: 'Value 24; 4 calls; depth 4; 3 multiplications', verify: 'For n ≥ 1: calls = depth = n, multiplications = n − 1 ✓.' },
    { t: 'example', n: '8.4', level: 3, title: 'Naive Fibonacci makes many calls',
      engine: { fn: 'recTrace', args: ['fib', 5], expect: { value: 5, calls: 15, maxDepth: 5 } },
      problem: 'int fib(int n) { if (n &lt;= 1) return n; return fib(n − 1) + fib(n − 2); }  How many calls does fib(5) make, and what is the maximum stack depth?',
      steps: ['Let C(n) be the calls for fib(n): C(0) = C(1) = 1 and C(n) = 1 + C(n − 1) + C(n − 2).', 'C(2) = 3, C(3) = 5, C(4) = 9, C(5) = 1 + 9 + 5 = 15.', 'The deepest chain is fib(5) → fib(4) → fib(3) → fib(2) → fib(1): depth 5.'],
      answer: '15 calls, depth 5, value 5', verify: 'Formula C(n) = 2·F(n + 1) − 1 = 2 × 8 − 1 = 15 ✓. The calls grow exponentially, but the stack depth only linearly.' },
    { t: 'p', text: '**Tower of Hanoi** (a puzzle published by Édouard Lucas in 1883) is the classic recursion exercise. n disks of different sizes sit on peg A, largest at the bottom. Move them all to peg C, one disk at a time, never putting a larger disk on a smaller one, using peg B as a helper. The recursive idea: move the top n − 1 disks from A to B (using C), move the largest disk from A to C, then move the n − 1 disks from B to C (using A).' },
    { t: 'formula', name: 'Tower of Hanoi', html: 'T(n) = 2·T(n − 1) + 1, T(1) = 1  ⇒  T(n) = 2ⁿ − 1', vars: [['T(n)', 'minimum number of moves for n disks'], ['disk k', 'moves 2ⁿ⁻ᵏ times; disk 1 (smallest) moves 2ⁿ⁻¹ times'], ['move m', 'moves disk 1 + (number of times 2 divides m)']] },
    { t: 'example', n: '8.5', level: 2, title: 'Hanoi with 3 disks',
      engine: { fn: 'hanoi', args: [3], expect: { moves: 7, smallestDiskMoves: 4, maxDepth: 3 } },
      problem: 'List the moves for 3 disks from A to C, and give the count.',
      steps: ['Move disks 1–2 from A to B: 1 A→C, 2 A→B, 1 C→B.', 'Move disk 3 A→C.', 'Move disks 1–2 from B to C: 1 B→A, 2 B→C, 1 A→C.'],
      answer: '7 moves: 1 A→C, 2 A→B, 1 C→B, 3 A→C, 1 B→A, 2 B→C, 1 A→C', verify: '2³ − 1 = 7; disk 1 moves 4 times, disk 3 once ✓.' },
    { t: 'example', n: '8.6', level: 3, title: 'Which disk moves at move 8?',
      engine: { fn: 'hanoi', args: [5, 8], expect: { moves: 31, diskAt: 4 } },
      problem: 'With 5 disks, how many moves are needed, and which disk moves on the 8th move?',
      steps: ['T(5) = 2⁵ − 1 = 31.', '8 = 2³, so 2 divides 8 three times.', 'Disk = 1 + 3 = 4.'],
      answer: '31 moves; disk 4 moves at move 8', verify: 'Odd-numbered moves always move disk 1 ✓.' },
    { t: 'p', text: '**Which output orders can a stack produce?** Suppose 1, 2, 3 arrive in that order and, at any time, we may push the next arriving item or pop the top to the output. Some outputs are possible (3 2 1: push all, pop all) and some are not. The rule: once a number x has been output, any smaller numbers still on the stack must come out in **decreasing** order. So 3 1 2 is impossible: after 3 is output, 1 and 2 are on the stack with 2 above 1, and 2 must come out before 1.' },
    { t: 'example', n: '8.7', level: 3, title: 'Possible and impossible stack outputs',
      engine: { fn: 'seqPossible', args: [[1, 2, 3, 4], [4, 1, 3, 2], 'stack'], expect: { possible: false, count: 14, catalan: 14 } },
      problem: 'Input 1, 2, 3, 4 (in this order) passes through a stack. Is 4 1 3 2 a possible output? How many of the 24 orders are possible?',
      steps: ['To output 4 first, push 1, 2, 3, 4 and pop 4. The stack is now 1, 2, 3 with 3 on top.', 'The next output must be 3; 1 is buried, so 4 1 … is impossible.', 'The number of possible orders for n items is the Catalan number C(n) = (2n)! / ((n + 1)! · n!). For n = 4: 8! / (5! · 4!) = 40320 / 2880 = 14.'],
      answer: '4 1 3 2 is impossible; 14 of the 24 orders are possible', verify: 'For n = 3 the Catalan number is 5: only 3 1 2 of the 6 orders fails ✓.' },
    { t: 'callout', kind: 'analogy', text: 'A stack of trays at a buffet decides the serving order the same way: once you take a tray from deep in the pile, every tray above it must already have gone.' },
    { t: 'callout', kind: 'tip', text: 'Any recursive program can be rewritten with an explicit stack, and any stack-based loop with recursion. Depth-first search, quicksort’s partitions and the undo history are all stack problems in disguise.' },
    { t: 'hinglish', text: 'Brackets check: opener push, closer par pop aur match karo; ant mein stack khaali hona chahiye. Har function call ek frame push karta hai, return par pop; recursion ka base case na ho to stack overflow. Hanoi mein n disk ke liye 2ⁿ − 1 moves. Stack se 1…n ke kitne output order bante hain: Catalan number, n = 3 par 5, n = 4 par 14.' },
    { t: 'check', id: 's8c', q: { type: 'mcq', q: 'The minimum number of moves for the Tower of Hanoi with 6 disks is:', options: ['36', '63', '64', '127'], answer: 1, explain: '2⁶ − 1 = 63.' } }
  ] },
  { id: 's9', title: '9. The queue and the linear array queue', level: 1, blocks: [
    { t: 'p', text: 'A **queue** is a linear list in which items are inserted at one end, the **rear** (or tail), and removed from the other end, the **front** (or head). The item that has waited longest leaves first, so a queue follows **FIFO** order: **first in, first out**. Its operations are **enqueue(x)** (insert at the rear), **dequeue()** (remove and return the front item), **front()** or peek (read the front item), **isEmpty()** and **isFull()**. Each is O(1).' },
    { t: 'p', text: 'Queues model anything that is served in arrival order: print jobs, keyboard input buffers, processes waiting for the CPU, packets waiting at a router, and the nodes waiting to be visited in **breadth-first search** (DS.4 and the graphs chapter).' },
    { t: 'table', title: 'Stack versus queue', head: ['Feature', 'Stack', 'Queue'], rows: [['Order', 'LIFO', 'FIFO'], ['Insert', 'push at the top', 'enqueue at the rear'], ['Delete', 'pop from the top', 'dequeue from the front'], ['Ends used', 'One', 'Two'], ['Pointers (array)', 'top', 'front and rear'], ['Typical use', 'Function calls, undo, expressions, DFS', 'Scheduling, buffers, BFS']] },
    { t: 'p', text: '**Linear array queue.** Keep an array Q[0 … MAX − 1] and two indexes. In the common textbook version **front = rear = −1** means empty. Enqueue: if rear == MAX − 1 → overflow; otherwise, if the queue was empty set front = 0, then rear = rear + 1 and Q[rear] = x. Dequeue: if front == −1 → underflow; otherwise x = Q[front]; if front == rear the queue has just become empty, so reset front = rear = −1; else front = front + 1. The number of items is **rear − front + 1** (when not empty).' },
    { t: 'steps', title: 'Linear queue in C', items: ['int Q[MAX], front = −1, rear = −1;', 'enqueue(x): if (rear == MAX − 1) overflow; else { if (front == −1) front = 0; Q[++rear] = x; }', 'dequeue(): if (front == −1) underflow; else { x = Q[front]; if (front == rear) front = rear = −1; else front++; return x; }'] },
    { t: 'p', text: '**The problem.** Both indexes only ever move to the right. After some dequeues, the cells at the front are free, but once rear reaches MAX − 1 the queue reports overflow anyway. Space is wasted although the queue is not full. Shifting every item left after each dequeue would fix it but costs O(n) per dequeue. The real cure is the circular queue (section 10).' },
    { t: 'svg', title: 'Why a linear queue wastes space', svg: linSvg, caption: 'rear has hit the end of the array, so enqueue fails while three cells sit unused.' },
    { t: 'example', n: '9.1', level: 1, title: 'A linear queue that overflows too early',
      engine: { fn: 'queueOps', args: [[['enq', 10], ['enq', 20], ['enq', 30], ['enq', 40], ['enq', 50], ['deq'], ['deq'], ['enq', 60], ['enq', 70], ['deq']], 5, 'linear'], expect: { queue: [40, 50], front: 3, rear: 4, overflows: 2, deleted: [10, 20, 30] } },
      problem: 'A linear queue has MAX = 5. Perform enqueue 10, 20, 30, 40, 50, dequeue, dequeue, enqueue 60, enqueue 70, dequeue. Give the deleted items, the overflows and the final front and rear.',
      steps: ['Five enqueues fill indexes 0–4: front = 0, rear = 4.', 'Two dequeues remove 10 and 20: front = 2.', 'enqueue 60: rear == MAX − 1 → **overflow** (cells 0 and 1 are free!). enqueue 70: overflow again.', 'dequeue removes 30: front = 3, rear = 4.'],
      answer: 'Deleted 10, 20, 30; two overflows; front = 3, rear = 4; the queue holds 40, 50', verify: 'Items = rear − front + 1 = 4 − 3 + 1 = 2 ✓.' },
    { t: 'example', n: '9.2', level: 1, title: 'Emptying resets the indexes',
      engine: { fn: 'queueOps', args: [[['enq', 1], ['enq', 2], ['deq'], ['deq'], ['enq', 3]], 3, 'linear'], expect: { queue: [3], front: 0, rear: 0, deleted: [1, 2] } },
      problem: 'With MAX = 3: enqueue 1, enqueue 2, dequeue, dequeue, enqueue 3. Where does 3 go?',
      steps: ['enqueue 1, 2: front = 0, rear = 1.', 'dequeue 1: front = 1. dequeue 2: front == rear, so the queue is empty: reset front = rear = −1.', 'enqueue 3: front = 0, rear = 0, Q[0] = 3.'],
      answer: '3 goes to index 0; front = rear = 0', verify: 'Without the reset, front would be 2 and rear 2, and the next enqueue would overflow at once ✓.' },
    { t: 'p', text: '**Linked queue.** A singly linked list with a **front pointer to the first node** and a **rear pointer to the last node** gives a queue with no size limit. Enqueue inserts after rear (O(1) because of the tail pointer); dequeue deletes the first node (O(1)). When the last node is removed, rear must also be set to NULL. This is the same head-delete, tail-insert pair from DS.2.' },
    { t: 'callout', kind: 'analogy', text: 'A queue at a railway ticket counter: people join at the back and are served from the front. A linear array queue is a counter where nobody is allowed to step forward, so the line runs out of floor even when the front is empty.' },
    { t: 'callout', kind: 'warn', text: 'For a linked queue, dequeue at the head and enqueue at the tail, never the other way round: deleting the tail of a singly linked list is O(n).' },
    { t: 'hinglish', text: 'Queue FIFO hai: rear par enqueue, front se dequeue. Linear array queue mein front aur rear sirf aage badhte hain, isliye rear = MAX − 1 hone par overflow ho jaata hai chahe aage ki jagah khaali ho. Items = rear − front + 1. Linked queue mein front se delete, rear ke baad insert, dono O(1).' },
    { t: 'check', id: 's9c', q: { type: 'mcq', q: 'In a linear array queue, why can enqueue report overflow while cells are free?', options: ['front never decreases and rear stops at MAX − 1', 'the queue is LIFO', 'dequeue erases the array', 'front starts at MAX'], answer: 0, explain: 'Freed cells before front are never reused.' } }
  ] },
  { id: 's10', title: '10. Circular queue', level: 2, blocks: [
    { t: 'p', text: 'A **circular queue** treats the array as a ring: after index MAX − 1 comes index 0 again. Every index moves forward with the **modulo** operator: **rear = (rear + 1) % MAX** and **front = (front + 1) % MAX**. Freed cells at the front are reused as soon as rear wraps round, so there is no false overflow.' },
    { t: 'svg', title: 'A circular queue', svg: circSvg, caption: 'Items 40, 50, 60, 70 occupy indexes 6, 7, 0, 1: the queue has wrapped round the end of the array.' },
    { t: 'p', text: 'The hard part is telling **full** from **empty**, because in both cases rear is just behind front on the ring. Textbooks use one of two conventions. Exam questions say which one, or let you work it out from the starting values; read them carefully.' },
    { t: 'table', title: 'Two circular queue conventions', head: ['', 'Convention 1: front = rear = −1', 'Convention 2: front = rear = 0 (one cell kept empty)'], rows: [['Empty', 'front == −1', 'front == rear'], ['Full', '(rear + 1) % MAX == front', '(rear + 1) % MAX == front'], ['Enqueue', 'if empty set front = 0; rear = (rear + 1) % MAX; Q[rear] = x', 'rear = (rear + 1) % MAX; Q[rear] = x'], ['Dequeue', 'x = Q[front]; if front == rear reset to −1, else front = (front + 1) % MAX', 'front = (front + 1) % MAX; x = Q[front]'], ['Capacity', 'MAX items', 'MAX − 1 items'], ['Count', '(rear − front + MAX) % MAX + 1 when not empty', '(rear − front + MAX) % MAX']] },
    { t: 'p', text: 'In convention 2, front points to the cell **just before** the first item, and one cell is always left empty. That wasted cell is what lets the two tests front == rear (empty) and (rear + 1) % MAX == front (full) never clash. A third way keeps a separate **count** variable: empty when count = 0, full when count = MAX, and then all MAX cells are used.' },
    { t: 'example', n: '10.1', level: 2, title: 'The same operations, circular',
      engine: { fn: 'queueOps', args: [[['enq', 10], ['enq', 20], ['enq', 30], ['enq', 40], ['enq', 50], ['deq'], ['deq'], ['enq', 60], ['enq', 70], ['deq']], 5, 'circular'], expect: { queue: [40, 50, 60, 70], front: 3, rear: 1, overflows: 0 } },
      problem: 'Repeat example 9.1 with a circular queue (convention 1, MAX = 5).',
      steps: ['After five enqueues: front = 0, rear = 4. Two dequeues: front = 2.', 'enqueue 60: (4 + 1) % 5 = 0 ≠ front 2, so rear = 0, Q[0] = 60.', 'enqueue 70: (0 + 1) % 5 = 1 ≠ 2, so rear = 1, Q[1] = 70.', 'dequeue 30: front = 3.'],
      answer: 'No overflow; front = 3, rear = 1; the queue holds 40, 50, 60, 70', verify: 'Count = (1 − 3 + 5) % 5 + 1 = 3 + 1 = 4 ✓.' },
    { t: 'example', n: '10.2', level: 3, title: 'One cell kept empty',
      engine: { fn: 'queueOps', args: [[['enq', 10], ['enq', 20], ['enq', 30], ['enq', 40], ['enq', 50], ['deq'], ['deq'], ['enq', 60], ['enq', 70], ['deq']], 5, 'gap'], expect: { queue: [40, 60, 70], front: 3, rear: 1, overflows: 1, capacity: 4 } },
      problem: 'Repeat the same operations with convention 2 (front = rear = 0 at the start, MAX = 5).',
      steps: ['enqueue 10, 20, 30, 40 go to indexes 1, 2, 3, 4; rear = 4.', 'enqueue 50: (4 + 1) % 5 = 0 == front → **overflow** (only 4 items fit).', 'dequeue: front = 1, removes 10; dequeue: front = 2, removes 20.', 'enqueue 60: rear = 0; enqueue 70: rear = 1.', 'dequeue: front = 3, removes 30.'],
      answer: 'One overflow (50); front = 3, rear = 1; the queue holds 40, 60, 70', verify: 'Count = (1 − 3 + 5) % 5 = 3 ✓.' },
    { t: 'example', n: '10.3', level: 2, title: 'Wrapping round with letters',
      engine: { fn: 'queueOps', args: [[['enq', 'A'], ['enq', 'B'], ['enq', 'C'], ['deq'], ['enq', 'D'], ['enq', 'E'], ['deq'], ['enq', 'F'], ['enq', 'G']], 6, 'circular'], expect: { queue: ['C', 'D', 'E', 'F', 'G'], front: 2, rear: 0, count: 5 } },
      problem: 'A circular queue (convention 1) has MAX = 6. Perform enqueue A, B, C, dequeue, enqueue D, E, dequeue, enqueue F, G. Give front, rear and the contents.',
      steps: ['A, B, C at 0, 1, 2; dequeue A → front = 1.', 'D, E at 3, 4; dequeue B → front = 2.', 'F at 5; G: rear = (5 + 1) % 6 = 0, so G goes to index 0.'],
      answer: 'front = 2, rear = 0; the queue is C, D, E, F, G', verify: 'Count = (0 − 2 + 6) % 6 + 1 = 5 ✓; one more enqueue fills the ring, a second would overflow.' },
    { t: 'formula', name: 'Circular queue formulas', html: 'next = (i + 1) mod MAX   full: (rear + 1) mod MAX = front', vars: [['i', 'front or rear'], ['MAX', 'array size'], ['count', '(rear − front + MAX) mod MAX, + 1 in convention 1']] },
    { t: 'callout', kind: 'analogy', text: 'A circular queue is like the seats on a merry-go-round: when the last seat is passed you come back to the first one, so no seat is lost.' },
    { t: 'callout', kind: 'tip', text: 'If an exam question says “a circular queue of size n can hold at most n − 1 elements”, it is using convention 2. If it starts with front = rear = −1, all n cells can be used.' },
    { t: 'hinglish', text: 'Circular queue array ko gol maanta hai: index badhao (i + 1) % MAX se. Full: (rear + 1) % MAX == front. Empty: convention 1 mein front == −1, convention 2 mein front == rear (aur ek cell hamesha khaali, isliye MAX − 1 items). Count = (rear − front + MAX) % MAX, convention 1 mein + 1.' },
    { t: 'check', id: 's10c', q: { type: 'mcq', q: 'In a circular queue of size 8 with rear = 7, the next enqueue goes to index:', options: ['8', '0', '1', 'overflow always'], answer: 1, explain: '(7 + 1) % 8 = 0, provided front is not 0.' } }
  ] },
  { id: 's11', title: '11. Deques, priority queues and a queue from two stacks', level: 3, blocks: [
    { t: 'p', text: 'A **deque** (double-ended queue, pronounced “deck”) allows insertion and deletion at **both** ends. It can act as a stack (use one end) or as a queue (insert at one end, delete at the other). Knuth named two restricted forms: an **input-restricted deque** allows insertion at **one end only** (the rear) but deletion at both; an **output-restricted deque** allows deletion at **one end only** (the front) but insertion at both.' },
    { t: 'svg', title: 'A deque and its restricted forms', svg: dequeSvg, caption: 'All four operations are O(1) in a circular array or a doubly linked list.' },
    { t: 'example', n: '11.1', level: 2, title: 'Tracing a deque',
      engine: { fn: 'dequeOps', args: [[], [['ir', 1], ['ir', 2], ['if', 3], ['ir', 4], ['df'], ['dr']]], expect: { deque: [1, 2], deleted: [3, 4] } },
      problem: 'Start with an empty deque: insert rear 1, insert rear 2, insert front 3, insert rear 4, delete front, delete rear. What is deleted and what is left?',
      steps: ['1, 2 at the rear → [1, 2]', 'insert front 3 → [3, 1, 2]', 'insert rear 4 → [3, 1, 2, 4]', 'delete front → 3; delete rear → 4'],
      answer: 'Deleted 3 then 4; the deque holds 1, 2', verify: 'The deque was used as a stack at each end ✓.' },
    { t: 'example', n: '11.2', level: 3, title: 'What an input-restricted deque cannot do',
      engine: { fn: 'seqPossible', args: [[1, 2, 3, 4], [4, 2, 1, 3], 'input'], expect: { possible: false, count: 22 } },
      problem: 'Input 1, 2, 3, 4 (in order) enters an input-restricted deque. Can the output be 4 2 1 3? How many of the 24 orders are possible?',
      steps: ['To output 4 first, all four must be inside: the deque is 1 2 3 4 (front to rear).', 'Next we can delete only from an end: 1 (front) or 3 (rear). 2 is in the middle, so 4 2 … is impossible.', 'Checking all 24 orders this way, only 4 2 1 3 and 4 2 3 1 fail.'],
      answer: '4 2 1 3 is impossible; 22 of the 24 orders are possible', verify: '4 1 3 2 works: delete rear 4, front 1, rear 3, then 2 ✓.' },
    { t: 'example', n: '11.3', level: 3, title: 'What an output-restricted deque cannot do',
      engine: { fn: 'seqPossible', args: [[1, 2, 3, 4], [4, 1, 3, 2], 'output'], expect: { possible: false, count: 22 } },
      problem: 'Input 1, 2, 3, 4 enters an output-restricted deque (delete at the front only). Is 4 1 3 2 possible?',
      steps: ['4 must be output first, so all four are inside, with 4 at the front (it was inserted at the front last).', 'Next 1 must be just behind 4, then 3, then 2. So the deque must read 4 1 3 2.', 'Inserting 1, 2, 3 at the ends in order: 1; then 2 at an end; then 3 at an end. 3 can never sit between 1 and 2, so the order 1 3 2 cannot be built.'],
      answer: 'Impossible; the two impossible orders are 4 1 3 2 and 4 2 3 1', verify: '4 2 1 3 is possible: rear 1, front 2, rear 3, front 4 → 4 2 1 3 ✓.' },
    { t: 'p', text: '**Priority queue.** Each item carries a **priority**, and dequeue removes the item with the **highest priority**, not the oldest. Items of equal priority are usually served in arrival (FIFO) order. In many textbooks a smaller priority number means a higher priority (priority 1 is served before priority 3); some questions use the opposite, so read the question.' },
    { t: 'table', title: 'Implementing a priority queue', head: ['Structure', 'Insert', 'Delete highest', 'Note'], rows: [['Unsorted array or list', 'O(1)', 'O(n): search for the best', 'Simple'], ['Sorted array or list', 'O(n): find the place', 'O(1)', 'Good when deletes dominate'], ['Binary heap (DS.4)', 'O(log n)', 'O(log n)', 'Standard choice'], ['One queue per priority level', 'O(1)', 'O(levels)', 'Used by CPU schedulers']] },
    { t: 'example', n: '11.4', level: 2, title: 'Priority queue order',
      engine: { fn: 'pqOps', args: [[['ins', 'A', 3], ['ins', 'B', 1], ['ins', 'C', 2], ['ins', 'D', 1], ['del'], ['del'], ['ins', 'E', 0], ['del']]], expect: { deleted: ['B', 'D', 'E'], remaining: ['A', 'C'] } },
      problem: 'A priority queue serves the smallest number first, FIFO among equals. Insert A(3), B(1), C(2), D(1); delete; delete; insert E(0); delete. Which items come out?',
      steps: ['First delete: B and D have priority 1; B arrived first → B.', 'Second delete: D (priority 1).', 'E has priority 0, the best of all → E.'],
      answer: 'B, D, E; A and C remain', verify: 'A FIFO queue would have given A, B, C instead ✓.' },
    { t: 'p', text: '**A queue built from two stacks.** Use stack S1 for arrivals and S2 for departures. Enqueue pushes onto S1. Dequeue pops from S2; only if S2 is empty, first pop **every** item from S1 and push it onto S2, which reverses their order so the oldest is on top. Each item is pushed and popped at most twice in total, so a sequence of n operations costs O(n): **O(1) amortized** per operation, even though one dequeue may take O(n).' },
    { t: 'example', n: '11.5', level: 3, title: 'Counting stack operations',
      engine: { fn: 'twoStackQueue', args: [[['enq', 1], ['enq', 2], ['enq', 3], ['deq'], ['enq', 4], ['deq'], ['deq'], ['deq']]], expect: { deleted: [1, 2, 3, 4], pushes: 8, pops: 8, transfers: 2 } },
      problem: 'With the two-stack queue, perform enqueue 1, 2, 3, dequeue, enqueue 4, dequeue, dequeue, dequeue. Count all push and pop operations on the stacks.',
      steps: ['enqueue 1, 2, 3: 3 pushes on S1.', 'dequeue: S2 is empty, move 3, 2, 1 to S2 (3 pops + 3 pushes), then pop 1 from S2.', 'enqueue 4: push on S1.', 'dequeue, dequeue: pop 2, pop 3 from S2.', 'dequeue: S2 empty; move 4 (1 pop + 1 push); pop 4.', 'Pushes = 3 + 3 + 1 + 1 = 8; pops = 3 + 1 + 1 + 1 + 1 + 1 = 8.'],
      answer: 'Output 1, 2, 3, 4 (FIFO); 8 pushes and 8 pops, 16 stack operations', verify: '4 items × (2 pushes + 2 pops) = 16 ✓.' },
    { t: 'p', text: '**Uses.** Deques: the undo list of an editor with a size limit (drop the oldest from one end), the sliding-window maximum, and work-stealing schedulers. Priority queues: CPU scheduling by priority, Dijkstra’s shortest-path and Prim’s algorithm, Huffman coding, and event simulation. Circular queues: keyboard and network buffers and round-robin scheduling. In Python, collections.deque gives O(1) appends and pops at both ends, and heapq gives a priority queue; in Java, ArrayDeque and PriorityQueue.' },
    { t: 'callout', kind: 'analogy', text: 'A hospital emergency room is a priority queue: a serious case is seen before someone who arrived earlier with a minor injury, but among patients with the same urgency, the earlier one goes first.' },
    { t: 'callout', kind: 'warn', text: 'A priority queue is not FIFO, and a deque is not a priority queue. Learn the one-line definitions: deque = both ends; priority queue = best priority first.' },
    { t: 'hinglish', text: 'Deque mein dono siron se daalna-nikaalna hota hai. Input-restricted: daalna sirf rear par; output-restricted: nikaalna sirf front se. Priority queue mein sabse zyada priority wala pehle nikalta hai, barabar priority mein jo pehle aaya. Heap se insert aur delete O(log n). Do stack se queue: S1 mein push, S2 khaali ho to S1 ka sab S2 mein ulta daalo; har operation amortized O(1).' },
    { t: 'check', id: 's11c', q: { type: 'mcq', q: 'An output-restricted deque allows:', options: ['insertion at one end only', 'deletion at one end only', 'no deletion', 'deletion from the middle'], answer: 1, explain: 'Output (deletion) is restricted to one end; insertion is allowed at both.' } }
  ] }
  ],
  exam: {
    prelims: ['Stack definition, LIFO, push, pop, peek, isEmpty, isFull; all O(1)', 'Overflow (top == MAX − 1) and underflow (top == −1); tracing push and pop sequences', 'Two stacks in one array: overflow when top1 + 1 == top2', 'Linked stack: top is the head; no overflow until memory runs out', 'Infix, prefix (Polish, Łukasiewicz 1924) and postfix (reverse Polish); precedence and associativity of ^ * / + −', 'Infix → postfix and infix → prefix with a stack; postfix and prefix → infix', 'Postfix evaluation (left to right; first pop is the right operand) and prefix evaluation (right to left)', 'Balanced brackets with a stack; recursion and the call stack; stack overflow', 'Tower of Hanoi: 2ⁿ − 1 moves; recursive call counts', 'Possible stack output orders; Catalan number (2n)! / ((n + 1)! n!)', 'Queue (FIFO), linear queue and its false overflow; linked queue', 'Circular queue: (i + 1) % MAX, full and empty conditions, count formula, the two conventions', 'Deque, input- and output-restricted deques; priority queue and its implementations', 'Queue from two stacks: O(1) amortized'],
    mains: [], pyqIds: [],
    note: 'No previous-year question text on this topic is available in this project’s verified sources, so none is shown as a PYQ. Stacks and queues (push, pop, overflow and underflow, array and linked implementations, infix to postfix and prefix, postfix evaluation, recursion, balanced parentheses, circular queue, deque and priority queue) are listed under data structures in the STET and TRE Computer Science syllabi (as reported; see the Official syllabus register).'
  },
  summary: {
    points: ['A stack is LIFO: push, pop and peek at the top only, each O(1). Overflow = push on a full stack; underflow = pop on an empty one.', 'Array stack: top = −1 when empty, full at top = MAX − 1; push is A[++top] = x, pop is A[top−−]. Two stacks can share one array from opposite ends.', 'Linked stack: the head is the top; push and pop at the head; no fixed size.', 'Infix needs precedence and brackets; prefix (operator first) and postfix (operator last) do not.', 'Infix → postfix: operands to output, operators wait on a stack and are popped by an incoming operator of lower or equal (left-associative) precedence; brackets are matched and dropped.', 'Infix → prefix: reverse (swapping brackets), convert while popping only strictly higher precedence, reverse again.', 'Postfix evaluation scans left to right and the first pop is the right operand; prefix scans right to left and the first pop is the left operand.', 'Stacks check brackets, run recursion (one frame per call), solve the Tower of Hanoi in 2ⁿ − 1 moves and allow only Catalan-many output orders.', 'A queue is FIFO: enqueue at the rear, dequeue at the front. A linear array queue overflows falsely; a circular queue wraps with (i + 1) % MAX.', 'Circular queue full test (rear + 1) % MAX == front; empty is front == −1 or front == rear, depending on the convention.', 'Deques use both ends; input-restricted inserts at one end, output-restricted deletes at one end.', 'A priority queue serves the best priority first (a heap gives O(log n)); two stacks make a queue with O(1) amortized cost.'],
    dates: [['1883', 'Édouard Lucas publishes the Tower of Hanoi puzzle'], ['1924', 'Jan Łukasiewicz introduces prefix (Polish) notation'], ['1961', 'Dijkstra describes the shunting-yard algorithm for converting infix expressions']],
    terms: [['LIFO / FIFO', 'last in, first out (stack) / first in, first out (queue)'], ['top', 'index or pointer of the stack’s newest item'], ['overflow / underflow', 'insert into a full structure / delete from an empty one'], ['postfix (RPN)', 'operator after its operands: A B +'], ['prefix (Polish)', 'operator before its operands: + A B'], ['activation record', 'stack frame pushed for each function call'], ['circular queue', 'array queue whose indexes wrap with mod MAX'], ['deque', 'queue with insert and delete at both ends'], ['priority queue', 'queue that removes the highest-priority item first']],
    memory: ['Stack = plates: top only.', 'Queue = ticket line: back in, front out.', 'Postfix: first pop is the right operand.', 'Circular: plus one, mod MAX.', 'Full when rear is just behind front.']
  },
  formulaSheet: [
    ['Array stack', 'empty: top = −1; full: top = MAX − 1; items = top + 1'],
    ['Two stacks in one array', 'overflow when top1 + 1 = top2; free = top2 − top1 − 1'],
    ['Linear queue', 'empty: front = −1; full: rear = MAX − 1; items = rear − front + 1'],
    ['Circular queue (front = rear = −1)', 'next = (i + 1) % MAX; full: (rear + 1) % MAX = front; count = (rear − front + MAX) % MAX + 1'],
    ['Circular queue (one cell empty)', 'empty: front = rear; full: (rear + 1) % MAX = front; count = (rear − front + MAX) % MAX; capacity MAX − 1'],
    ['Precedence', '^ (right-assoc.) > * / > + − (left-assoc.)'],
    ['Postfix evaluation', 'b = pop, a = pop, push a op b'],
    ['Prefix evaluation', 'scan right to left; a = pop, b = pop, push a op b'],
    ['Tower of Hanoi', 'T(n) = 2T(n − 1) + 1 = 2ⁿ − 1; move m moves disk 1 + (times 2 divides m)'],
    ['Naive Fibonacci calls', 'C(n) = 2·F(n + 1) − 1'],
    ['Stack output orders', 'Catalan C(n) = (2n)! / ((n + 1)! · n!): 1, 2, 5, 14, 42, 132'],
    ['Queue from two stacks', 'each item pushed twice and popped twice: O(1) amortized']
  ],
  practice: [
    { id: 'q1', type: 'mcq', difficulty: 'E', q: 'A stack works on the principle:', options: ['FIFO', 'LIFO', 'Round robin', 'Random access'], answer: 1, explain: 'Last in, first out: the newest item is removed first.', label: 'AI-generated practice' },
    { id: 'q2', type: 'mcq', difficulty: 'E', q: 'On an empty stack: push 1, push 2, push 3, pop. The value returned by pop is:', options: ['1', '2', '3', 'underflow'], answer: 2, explain: '3 was pushed last.', label: 'AI-generated practice', engine: { fn: 'stackOps', args: [[['push', 1], ['push', 2], ['push', 3], ['pop']]], expect: { popped: [3] } } },
    { id: 'q3', type: 'mcq', difficulty: 'E', q: 'A queue works on the principle:', options: ['LIFO', 'FIFO', 'Highest priority first', 'Last come, first served'], answer: 1, explain: 'First in, first out.', label: 'AI-generated practice' },
    { id: 'q4', type: 'mcq', difficulty: 'E', q: 'For an array stack whose top starts at −1, underflow occurs when pop is called with:', options: ['top == MAX − 1', 'top == 0', 'top == −1', 'top == MAX'], answer: 2, explain: 'top = −1 means the stack is empty.', label: 'AI-generated practice' },
    { id: 'q5', type: 'mcq', difficulty: 'E', q: 'The postfix form of A + B is:', options: ['+ A B', 'A + B', 'A B +', 'B A +'], answer: 2, explain: 'The operator follows its operands.', label: 'AI-generated practice', engine: { fn: 'infixToPostfix', args: ['A+B'], expect: { postfix: 'A B +' } } },
    { id: 'q6', type: 'mcq', difficulty: 'E', q: 'The value of the postfix expression 2 3 + 4 * is:', options: ['14', '20', '24', '9'], answer: 1, explain: '2 + 3 = 5, then 5 × 4 = 20.', label: 'AI-generated practice', engine: { fn: 'evalPostfix', args: ['2 3 + 4 *'], expect: { value: 20 } } },
    { id: 'q7', type: 'mcq', difficulty: 'E', q: 'Which data structure does a program use to manage function calls?', options: ['Queue', 'Stack', 'Heap', 'Graph'], answer: 1, explain: 'Each call pushes a frame; each return pops it.', label: 'AI-generated practice' },
    { id: 'q8', type: 'mcq', difficulty: 'E', q: 'Breadth-first search of a graph uses a:', options: ['stack', 'queue', 'priority queue only', 'deque only'], answer: 1, explain: 'Vertices are visited in the order they were discovered: FIFO.', label: 'AI-generated practice' },
    { id: 'q9', type: 'mcq', difficulty: 'E', q: 'An array stack has top = 4 (top started at −1). How many items does it hold?', options: ['3', '4', '5', '6'], answer: 2, explain: 'Items = top + 1 = 5.', label: 'AI-generated practice' },
    { id: 'q10', type: 'mcq', difficulty: 'E', q: 'In a linked-list stack, push inserts the new node:', options: ['at the end of the list', 'at the beginning of the list', 'in sorted order', 'in the middle'], answer: 1, explain: 'The head is the top, so push and pop are O(1).', label: 'AI-generated practice' },
    { id: 'q11', type: 'mcq', difficulty: 'E', q: 'In Python, which pair of list operations is used as push and pop of a stack?', options: ['insert(0, x) and pop(0)', 'append(x) and pop()', 'append(x) and pop(0)', 'extend(x) and remove(x)'], answer: 1, explain: 'Both work at the end of the list in O(1) average time.', label: 'AI-generated practice' },
    { id: 'q12', type: 'mcq', difficulty: 'E', q: 'A circular queue has MAX = 10 and rear = 9. If the queue is not full, the next element is stored at index:', options: ['10', '0', '1', '9'], answer: 1, explain: '(9 + 1) % 10 = 0.', label: 'AI-generated practice' },
    { id: 'q13', type: 'mcq', difficulty: 'M', q: 'On an empty stack: push 1, push 2, pop, push 3, push 4, pop, pop, push 5. The popped values, in order, are:', options: ['2, 4, 3', '2, 3, 4', '1, 4, 3', '4, 3, 2'], answer: 0, explain: '2 is popped first; then 4 and 3. The stack ends as [1, 5].', label: 'AI-generated practice', engine: { fn: 'stackOps', args: [[['push', 1], ['push', 2], ['pop'], ['push', 3], ['push', 4], ['pop'], ['pop'], ['push', 5]]], expect: { popped: [2, 4, 3], stack: [1, 5] } } },
    { id: 'q14', type: 'mcq', difficulty: 'M', q: 'The postfix form of A * (B + C) − D / E is:', options: ['A B C + * D E / −', 'A B + C * D E / −', 'A B C * + D E − /', '− * A + B C / D E'], answer: 0, explain: '(B + C) → B C +; times A → A B C + *; D / E → D E /; then −.', label: 'AI-generated practice', engine: { fn: 'infixToPostfix', args: ['A*(B+C)-D/E'], expect: { postfix: 'A B C + * D E / -' } } },
    { id: 'q15', type: 'mcq', difficulty: 'M', q: 'The prefix form of A * B + C / D is:', options: ['+ * A B / C D', '* + A B / C D', 'A B * C D / +', '+ A * B / C D'], answer: 0, explain: '(A * B) + (C / D): + first, then * A B and / C D.', label: 'AI-generated practice', engine: { fn: 'infixToPrefix', args: ['A*B+C/D'], expect: { prefix: '+ * A B / C D' } } },
    { id: 'q16', type: 'mcq', difficulty: 'M', q: 'The value of the postfix expression 4 5 + 2 3 * − is:', options: ['3', '−3', '15', '9'], answer: 0, explain: '4 + 5 = 9; 2 × 3 = 6; 9 − 6 = 3 (first pop 6 is the right operand).', label: 'AI-generated practice', engine: { fn: 'evalPostfix', args: ['4 5 + 2 3 * -'], expect: { value: 3 } } },
    { id: 'q17', type: 'mcq', difficulty: 'M', q: 'The value of 3 4 * 2 5 * + is:', options: ['70', '22', '27', '17'], answer: 1, explain: '12 + 10 = 22.', label: 'AI-generated practice', engine: { fn: 'evalPostfix', args: ['3 4 * 2 5 * +'], expect: { value: 22 } } },
    { id: 'q18', type: 'mcq', difficulty: 'M', q: 'The value of the prefix expression * + 2 3 − 7 4 is:', options: ['15', '9', '−15', '25'], answer: 0, explain: '(2 + 3) × (7 − 4) = 5 × 3 = 15.', label: 'AI-generated practice', engine: { fn: 'evalPrefix', args: ['* + 2 3 - 7 4'], expect: { value: 15 } } },
    { id: 'q19', type: 'mcq', difficulty: 'M', q: 'Checking {(a+b]*c} with a stack, the check fails:', options: ['at the end, with “{” unclosed', 'at “]”, which does not match “(”', 'at “}”', 'it does not fail'], answer: 1, explain: '“]” pops “(”: a mismatch at position 6.', label: 'AI-generated practice', engine: { fn: 'balanced', args: ['{(a+b]*c}'], expect: { balanced: false, at: 6 } } },
    { id: 'q20', type: 'mcq', difficulty: 'M', q: 'A circular queue of size 4 uses front = rear = 0 at the start (one cell is kept empty). Enqueue 1, 2, 3, 4, 5. How many enqueues fail?', options: ['0', '1', '2', '3'], answer: 2, explain: 'Only 3 items fit (size − 1), so 4 and 5 both overflow.', label: 'AI-generated practice', engine: { fn: 'queueOps', args: [[['enq', 1], ['enq', 2], ['enq', 3], ['enq', 4], ['enq', 5]], 4, 'gap'], expect: { overflows: 2, queue: [1, 2, 3] } } },
    { id: 'q21', type: 'mcq', difficulty: 'M', q: 'The minimum number of moves to solve the Tower of Hanoi with 4 disks is:', options: ['8', '15', '16', '31'], answer: 1, explain: '2⁴ − 1 = 15.', label: 'AI-generated practice', engine: { fn: 'hanoi', args: [4], expect: { moves: 15 } } },
    { id: 'q22', type: 'mcq', difficulty: 'M', q: 'How many calls does the naive recursive fib(6) make (fib(0) = 0, fib(1) = 1 are base cases)?', options: ['13', '21', '25', '64'], answer: 2, explain: 'C(n) = 2·F(n + 1) − 1 = 2 × 13 − 1 = 25.', label: 'AI-generated practice', engine: { fn: 'recTrace', args: ['fib', 6], expect: { calls: 25 } } },
    { id: 'q23', type: 'mcq', difficulty: 'M', q: 'Two stacks share an array A[0 … n − 1], growing from opposite ends. Overflow occurs when:', options: ['top1 = n/2', 'top1 + 1 = top2', 'top1 = top2 + 1', 'top2 = n − 1'], answer: 1, explain: 'They have met: no free cell remains.', label: 'AI-generated practice' },
    { id: 'q24', type: 'mcq', difficulty: 'M', q: 'A linear array queue has front = 2 and rear = 6. How many items does it hold?', options: ['4', '5', '6', '8'], answer: 1, explain: 'rear − front + 1 = 5.', label: 'AI-generated practice' },
    { id: 'q25', type: 'mcq', difficulty: 'M', q: 'A priority queue serves the smallest number first and is FIFO among equals. Insert P1(3), P2(1), P3(4), P4(1), then delete three times. The order of deletion is:', options: ['P1, P2, P3', 'P2, P4, P1', 'P4, P2, P1', 'P2, P4, P3'], answer: 1, explain: 'P2 and P4 (priority 1, P2 first), then P1 (3).', label: 'AI-generated practice', engine: { fn: 'pqOps', args: [[['ins', 'P1', 3], ['ins', 'P2', 1], ['ins', 'P3', 4], ['ins', 'P4', 1], ['del'], ['del'], ['del']]], expect: { deleted: ['P2', 'P4', 'P1'] } } },
    { id: 'q26', type: 'mcq', difficulty: 'M', q: 'The postfix form of A − B + C is:', options: ['A B C + −', 'A B − C +', '+ − A B C', 'A B C − +'], answer: 1, explain: '− and + are equal and left-associative: (A − B) + C.', label: 'AI-generated practice', engine: { fn: 'infixToPostfix', args: ['A-B+C'], expect: { postfix: 'A B - C +' } } },
    { id: 'q27', type: 'mcq', difficulty: 'H', q: 'The postfix form of A + (B * C − (D / E ^ F) * G) * H is:', options: ['A B C * D E F ^ / G * − H * +', 'A B C * D E F / ^ G * − H * +', 'A B C D E F ^ / * G * − H * +', 'A B C * D E F ^ / − G * H * +'], answer: 0, explain: 'E ^ F first, then / by D, * G, subtracted from B * C, times H, plus A.', label: 'AI-generated practice', engine: { fn: 'infixToPostfix', args: ['A+(B*C-(D/E^F)*G)*H'], expect: { postfix: 'A B C * D E F ^ / G * - H * +' } } },
    { id: 'q28', type: 'mcq', difficulty: 'H', q: 'The prefix form of A * (B + C) / D − E is:', options: ['− / * A + B C D E', '/ * A + B C − D E', '− * A / + B C D E', '* A / + B C − D E'], answer: 0, explain: '(((A * (B + C)) / D) − E): − first, then /, then * A + B C, then D, then E.', label: 'AI-generated practice', engine: { fn: 'infixToPrefix', args: ['A*(B+C)/D-E'], expect: { prefix: '- / * A + B C D E' } } },
    { id: 'q29', type: 'mcq', difficulty: 'H', q: 'Input 1, 2, 3, 4 passes through a stack in that order. Is the output 2 4 3 1 possible?', options: ['Yes', 'No'], answer: 0, explain: 'push 1, push 2, pop 2, push 3, push 4, pop 4, pop 3, pop 1.', label: 'AI-generated practice', engine: { fn: 'seqPossible', args: [[1, 2, 3, 4], [2, 4, 3, 1], 'stack'], expect: { possible: true } } },
    { id: 'q30', type: 'mcq', difficulty: 'H', q: 'Input 1, 2, 3, 4, 5 passes through a stack in that order. Which output is impossible?', options: ['3 4 2 1 5', '4 5 3 1 2', '1 2 3 4 5', '5 4 3 2 1'], answer: 1, explain: 'After 4, 5, 3 are output, 1 and 2 are on the stack with 2 on top, so 2 must come before 1.', label: 'AI-generated practice', engine: { fn: 'seqPossible', args: [[1, 2, 3, 4, 5], [4, 5, 3, 1, 2], 'stack'], expect: { possible: false } } },
    { id: 'q31', type: 'mcq', difficulty: 'H', q: 'How many different output orders can a stack produce from the input 1, 2, 3, 4, 5, 6?', options: ['42', '132', '429', '720'], answer: 1, explain: 'Catalan number C(6) = 12! / (7! · 6!) = 132.', label: 'AI-generated practice', engine: { fn: 'seqPossible', args: [[1, 2, 3, 4, 5, 6], [1, 2, 3, 4, 5, 6], 'stack'], expect: { catalan: 132, count: 132 } } },
    { id: 'q32', type: 'mcq', difficulty: 'H', q: 'Input 1, 2, 3, 4 enters an output-restricted deque (deletion at the front only). Which output is impossible?', options: ['4 2 1 3', '4 1 3 2', '1 2 3 4', '4 3 2 1'], answer: 1, explain: '3 can never be placed between 1 and 2, since insertions happen only at the ends.', label: 'AI-generated practice', engine: { fn: 'seqPossible', args: [[1, 2, 3, 4], [4, 1, 3, 2], 'output'], expect: { possible: false } } },
    { id: 'q33', type: 'mcq', difficulty: 'H', q: 'A queue built from two stacks receives 4 enqueues followed by 4 dequeues. How many push and pop operations are done on the stacks in total?', options: ['8', '12', '16', '20'], answer: 2, explain: '4 pushes; one transfer of 4 pops + 4 pushes; 4 pops: 16.', label: 'AI-generated practice', engine: { fn: 'twoStackQueue', args: [[['enq', 1], ['enq', 2], ['enq', 3], ['enq', 4], ['deq'], ['deq'], ['deq'], ['deq']]], expect: { stackOps: 16, transfers: 1 } } },
    { id: 'q34', type: 'mcq', difficulty: 'H', q: 'A circular queue of size n detects full by (rear + 1) % n == front and empty by front == rear. At most how many elements can it hold?', options: ['n', 'n − 1', 'n + 1', 'n / 2'], answer: 1, explain: 'One cell must stay empty, or full and empty would look the same.', label: 'AI-generated practice' },
    { id: 'q35', type: 'mcq', difficulty: 'H', q: 'The value of the postfix expression 2 3 1 * + 9 − is:', options: ['−4', '4', '14', '−14'], answer: 0, explain: '3 × 1 = 3; 2 + 3 = 5; 5 − 9 = −4.', label: 'AI-generated practice', engine: { fn: 'evalPostfix', args: ['2 3 1 * + 9 -'], expect: { value: -4 } } },
    { id: 'q36', type: 'mcq', difficulty: 'H', q: 'In the optimal solution of the Tower of Hanoi with 4 disks, which disk moves on the 6th move?', options: ['disk 1', 'disk 2', 'disk 3', 'disk 4'], answer: 1, explain: '6 = 2 × 3: 2 divides it once, so disk 1 + 1 = 2.', label: 'AI-generated practice', engine: { fn: 'hanoi', args: [4, 6], expect: { diskAt: 2 } } }
  ],
  flashcards: [
    { q: 'Stack order?', a: 'LIFO: last in, first out.' },
    { q: 'Queue order?', a: 'FIFO: first in, first out.' },
    { q: 'Array stack empty and full tests (top starts at −1)?', a: 'Empty: top == −1. Full: top == MAX − 1.' },
    { q: 'Overflow vs underflow?', a: 'Overflow: insert into a full structure. Underflow: delete from an empty one.' },
    { q: 'Where is the top of a linked stack?', a: 'At the head of the list, so push and pop are O(1).' },
    { q: 'Two stacks in one array: overflow test?', a: 'top1 + 1 == top2.' },
    { q: 'Precedence and associativity of ^?', a: 'Highest; right-associative: A ^ B ^ C = A ^ (B ^ C).' },
    { q: 'Infix → postfix: when is an operator popped?', a: 'When the incoming operator has lower precedence, or equal precedence and is left-associative.' },
    { q: 'Infix → prefix method?', a: 'Reverse and swap brackets, convert (pop only strictly higher precedence, or ^ on ^), reverse the result.' },
    { q: 'Postfix evaluation: which operand is popped first?', a: 'The right operand: b = pop, a = pop, push a op b.' },
    { q: 'Prefix evaluation direction?', a: 'Right to left; the first pop is the left operand.' },
    { q: 'Tower of Hanoi moves for n disks?', a: '2ⁿ − 1.' },
    { q: 'Number of stack output orders of n items?', a: 'Catalan number (2n)! / ((n + 1)! n!): 1, 2, 5, 14, 42, 132.' },
    { q: 'Circular queue next index?', a: '(i + 1) % MAX.' },
    { q: 'Circular queue full test?', a: '(rear + 1) % MAX == front.' },
    { q: 'Input-restricted vs output-restricted deque?', a: 'Input-restricted: insert at one end only. Output-restricted: delete at one end only.' },
    { q: 'Best structure for a priority queue?', a: 'A binary heap: insert and delete in O(log n).' }
  ]
});
})();
