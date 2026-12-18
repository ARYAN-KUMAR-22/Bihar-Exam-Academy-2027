/* FULL CHAPTER — Linked lists: nodes, pointers and dynamic memory; singly linked lists (creation, traversal,
   counting, searching); insertion at the beginning, end, a position and in sorted order; deletion of the first, last,
   a given position or a given value; reversal, the middle node, the k-th node from the end and loop detection
   (Floyd); doubly linked lists; circular lists and the Josephus problem; header (sentinel) nodes; applications
   (polynomials, sparse matrices, stacks and queues, adjacency lists); comparison with arrays; linked lists in C,
   Java and Python.
   Covers syllabus chapter DS.2 (STET Paper II and BPSC TRE CS units on data structures: singly, doubly and circular
   linked lists; insertion, deletion, traversal, reversal, searching; applications; comparison with arrays).
   Written for Bihar Exam Academy 2027 (original explanations). Worked examples with an `engine` spec are recomputed by
   tests/tests.html ("Linked lists chapter") with app/js/engines.js. Practice questions are AI-generated (labelled). */
(function () {
var S = 'font-family:var(--sans)';
function t(x, y, s, o) { o = o || {}; return '<text x="' + x + '" y="' + y + '" font-size="' + (o.size || 13) + '"' + (o.anchor ? ' text-anchor="' + o.anchor + '"' : '') + (o.bold ? ' font-weight="700"' : '') + (o.mono ? ' font-family="var(--mono)"' : '') + ' fill="' + (o.fill || 'var(--ink)') + '">' + s + '</text>'; }
function rect(x, y, w, h, fill, rx, stroke) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (rx == null ? 4 : rx) + '" fill="' + fill + '" stroke="' + (stroke || 'var(--line)') + '"/>'; }
function line(x1, y1, x2, y2, col, w, dash) { return '<path d="M' + x1 + ',' + y1 + ' L' + x2 + ',' + y2 + '" stroke="' + (col || 'var(--ink2)') + '" stroke-width="' + (w || 1.4) + '" fill="none"' + (dash ? ' stroke-dasharray="5 4"' : '') + '/>'; }
var HI = 'var(--accent-soft, #fde8c8)', DIM = 'var(--surface2, #eef0f3)', OK = 'var(--ok-soft, #d8f0dc)';
function cell(x, y, w, h, s, fill, o) { o = o || {}; return rect(x, y, w, h, fill || 'var(--surface)', 2) + t(x + w / 2, y + h / 2 + 4, s, { anchor: 'middle', size: o.size || 12, bold: o.bold, mono: o.mono }); }
function head(x1, y1, x2, y2, col) { var a = Math.atan2(y2 - y1, x2 - x1), h = 7; return '<path d="M' + x2 + ',' + y2 + ' L' + (x2 - h * Math.cos(a - 0.4)).toFixed(1) + ',' + (y2 - h * Math.sin(a - 0.4)).toFixed(1) + ' L' + (x2 - h * Math.cos(a + 0.4)).toFixed(1) + ',' + (y2 - h * Math.sin(a + 0.4)).toFixed(1) + ' Z" fill="' + (col || 'var(--ink2)') + '"/>'; }
function arrow(x1, y1, x2, y2, col, dash) { return line(x1, y1, x2, y2, col, col ? 2 : 1.4, dash) + head(x1, y1, x2, y2, col); }
function curve(d, x1, y1, x2, y2, col, dash) { return '<path d="' + d + '" stroke="' + (col || 'var(--ink2)') + '" stroke-width="' + (col ? 2 : 1.4) + '" fill="none"' + (dash ? ' stroke-dasharray="5 4"' : '') + '/>' + head(x1, y1, x2, y2, col); }
// a singly linked node: data box + next box; returns svg; (x, y) top-left; w data width, 30 next width, h 36
function node(x, y, d, nx, fill, w) { w = w || 46; return cell(x, y, w, 36, d, fill, { bold: true, size: 13 }) + cell(x + w, y, 34, 36, nx == null ? '•' : nx, fill, { size: 11, mono: true }); }
var ACC = 'var(--accent, #c2410c)';

/* 1. Nodes scattered in memory */
var memSvg = (function () {
  var o = '<svg viewBox="0 0 680 230" role="img" aria-label="A singly linked list 10, 20, 30 stored at scattered addresses. The head pointer holds 2000. The node at 2000 holds 10 and next 3500. The node at 3500 holds 20 and next 1200. The node at 1200 holds 30 and next NULL." style="' + S + '">';
  o += t(340, 22, 'A linked list: nodes anywhere in memory, joined by addresses', { anchor: 'middle', bold: true, size: 14 });
  o += cell(30, 92, 70, 36, '2000', HI, { mono: true, bold: true }) + t(65, 82, 'head', { anchor: 'middle', size: 12, bold: true });
  var X = [170, 340, 510], A = ['2000', '3500', '1200'], D = ['10', '20', '30'], N = ['3500', '1200', 'NULL'];
  X.forEach(function (x, i) { o += cell(x, 92, 60, 36, D[i], 'var(--surface)', { bold: true, size: 14 }) + cell(x + 60, 92, 70, 36, N[i], i === 2 ? DIM : OK, { mono: true, size: 12 }); o += t(x + 65, 82, 'address ' + A[i], { anchor: 'middle', size: 11, mono: true }); o += t(x + 30, 146, 'data', { anchor: 'middle', size: 11 }) + t(x + 95, 146, 'next', { anchor: 'middle', size: 11 }); });
  o += arrow(100, 110, 168, 110) + arrow(300, 110, 338, 110) + arrow(470, 110, 508, 110);
  o += t(340, 185, 'struct node { int data; struct node *next; };', { anchor: 'middle', size: 13, mono: true });
  o += t(340, 210, 'Addresses need not be in order: only the next fields hold the list together.', { anchor: 'middle', size: 12 });
  return o + '</svg>';
})();

/* 2. Insert after p */
var insertSvg = (function () {
  var o = '<svg viewBox="0 0 680 240" role="img" aria-label="Inserting a node holding 25 after node p, which holds 20, in the list 10, 20, 30. Step 1 sets new next to p next, so 25 points to 30. Step 2 sets p next to new, so 20 points to 25. The old link from 20 to 30 is shown dashed." style="' + S + '">';
  o += t(340, 22, 'Insert 25 after p: link the new node first, then p', { anchor: 'middle', bold: true, size: 14 });
  o += node(40, 60, '10') + node(240, 60, '20') + node(470, 60, '30', 'NULL', DIM);
  o += arrow(120, 78, 238, 78) + arrow(320, 78, 468, 78, null, true);
  o += t(280, 52, 'p', { anchor: 'middle', bold: true, size: 13, fill: ACC });
  o += node(355, 160, '25', null, HI) + t(395, 215, 'new', { anchor: 'middle', bold: true, size: 13, fill: ACC });
  o += curve('M435,178 C470,178 490,140 500,98', 500, 98, 500, 98, ACC) + t(505, 150, '① new→next = p→next', { size: 12, fill: ACC, bold: true });
  o += curve('M305,96 C305,140 330,178 353,178', 353, 178, 353, 178, ACC) + t(150, 150, '② p→next = new', { size: 12, fill: ACC, bold: true });
  o += t(340, 232, 'Doing ② first would lose the address of 30 (and the rest of the list).', { anchor: 'middle', size: 12 });
  return o + '</svg>';
})();

/* 3. Reversal with three pointers */
var reverseSvg = (function () {
  var o = '<svg viewBox="0 0 680 230" role="img" aria-label="Reversing the list 1, 2, 3, 4 with three pointers. After two iterations, node 2 points back to node 1, node 1 points to NULL, prev is at node 2, curr is at node 3 and next is at node 4. Nodes 3 and 4 still point forward." style="' + S + '">';
  o += t(340, 22, 'Reversing 1 → 2 → 3 → 4: the state after two iterations', { anchor: 'middle', bold: true, size: 14 });
  var X = [60, 200, 370, 510];
  o += node(X[0], 80, '1', 'NULL', OK) + node(X[1], 80, '2', null, OK) + node(X[2], 80, '3') + node(X[3], 80, '4', 'NULL', DIM);
  o += curve('M240,98 C215,140 130,140 100,118', 100, 118, 100, 118, ACC);
  o += arrow(450, 98, 508, 98);
  o += t(X[1] + 40, 70, 'prev', { anchor: 'middle', bold: true, fill: ACC }) + t(X[2] + 40, 70, 'curr', { anchor: 'middle', bold: true, fill: ACC }) + t(X[3] + 40, 70, 'next', { anchor: 'middle', bold: true, fill: ACC });
  o += t(160, 170, 'already reversed: 2 → 1 → NULL', { anchor: 'middle', size: 12 }) + t(480, 170, 'still to do: 3 → 4 → NULL', { anchor: 'middle', size: 12 });
  o += t(340, 205, 'Loop: next = curr→next; curr→next = prev; prev = curr; curr = next.', { anchor: 'middle', size: 12, mono: true });
  return o + '</svg>';
})();

/* 4. Doubly linked list insertion */
var doubleSvg = (function () {
  var o = '<svg viewBox="0 0 680 250" role="img" aria-label="A doubly linked list 10, 20, 30, each node with prev, data and next fields. A new node 25 is inserted between 20 and 30, which needs four link changes: new prev to 20, new next to 30, 30 prev to new, and 20 next to new." style="' + S + '">';
  o += t(340, 22, 'Doubly linked list: insert 25 between 20 and 30 (four links)', { anchor: 'middle', bold: true, size: 14 });
  function dn(x, y, d, f) { return cell(x, y, 28, 34, '•', f, { size: 11 }) + cell(x + 28, y, 40, 34, d, f, { bold: true }) + cell(x + 68, y, 28, 34, '•', f, { size: 11 }); }
  o += dn(40, 60, '10') + dn(250, 60, '20') + dn(520, 60, '30');
  o += arrow(136, 72, 248, 72) + arrow(248, 86, 136, 86) + arrow(346, 72, 518, 72, null, true) + arrow(518, 86, 346, 86, null, true);
  o += t(20, 82, 'NULL', { size: 10, mono: true, anchor: 'end' }) + t(660, 82, 'NULL', { size: 10, mono: true, anchor: 'end' });
  o += dn(385, 160, '25', HI);
  o += arrow(399, 160, 330, 96, ACC) + t(300, 135, '① new→prev = p', { size: 11, fill: ACC, bold: true, anchor: 'end' });
  o += arrow(467, 160, 530, 96, ACC) + t(540, 135, '② new→next = p→next', { size: 11, fill: ACC, bold: true });
  o += t(340, 225, '③ p→next→prev = new    ④ p→next = new   (p is the node 20)', { anchor: 'middle', size: 12, bold: true, fill: ACC });
  return o + '</svg>';
})();

/* 5. Circular list with tail pointer */
var circSvg = (function () {
  var o = '<svg viewBox="0 0 680 220" role="img" aria-label="A circular singly linked list 5, 8, 2, 9 where the last node 9 points back to the first node 5. A single pointer named tail points to node 9; tail next is the first node, so both ends are reached in one step." style="' + S + '">';
  o += t(340, 22, 'Circular list with only a tail pointer', { anchor: 'middle', bold: true, size: 14 });
  var X = [70, 220, 370, 520], D = ['5', '8', '2', '9'];
  X.forEach(function (x, i) { o += node(x, 80, D[i], null, i === 3 ? HI : i === 0 ? OK : 'var(--surface)'); if (i < 3) o += arrow(x + 80, 98, X[i + 1] - 2, 98); });
  o += curve('M600,98 C650,98 650,170 400,170 C150,170 40,170 40,110 C40,98 55,98 68,98', 68, 98, 68, 98, ACC);
  o += t(560, 62, 'tail', { anchor: 'middle', bold: true, fill: ACC }) + arrow(560, 66, 560, 78, ACC);
  o += t(340, 200, 'first node = tail→next; insert at front or back in O(1); no NULL anywhere', { anchor: 'middle', size: 12 });
  return o + '</svg>';
})();

/* 6. Polynomial as a list */
var polySvg = (function () {
  var o = '<svg viewBox="0 0 680 200" role="img" aria-label="The polynomial 5 x cubed plus 4 x plus 2 stored as a linked list of three nodes: coefficient 5 exponent 3, coefficient 4 exponent 1, coefficient 2 exponent 0, in decreasing order of exponent." style="' + S + '">';
  o += t(340, 22, '5x³ + 4x + 2 as a linked list (decreasing powers)', { anchor: 'middle', bold: true, size: 14 });
  var X = [80, 290, 500], C = ['5', '4', '2'], P = ['3', '1', '0'];
  X.forEach(function (x, i) { o += cell(x, 80, 40, 36, C[i], 'var(--surface)', { bold: true, size: 14 }) + cell(x + 40, 80, 40, 36, P[i], OK, { bold: true, size: 14 }) + cell(x + 80, 80, 34, 36, i === 2 ? 'NULL' : '•', i === 2 ? DIM : 'var(--surface)', { size: 10, mono: true }); o += t(x + 20, 134, 'coef', { anchor: 'middle', size: 11 }) + t(x + 60, 134, 'exp', { anchor: 'middle', size: 11 }) + t(x + 97, 134, 'next', { anchor: 'middle', size: 11 }); if (i < 2) o += arrow(x + 114, 98, X[i + 1] - 2, 98); });
  o += t(340, 175, 'A missing power (x²) simply has no node, so sparse polynomials stay small.', { anchor: 'middle', size: 12 });
  return o + '</svg>';
})();

/* 7. Floyd loop detection */
var floydSvg = (function () {
  var o = '<svg viewBox="0 0 680 290" role="img" aria-label="A list of 10 nodes where node 10 links back to node 4, forming a loop of 7 nodes. The slow pointer moves one node and the fast pointer two nodes per step; they meet at node 8 after 7 steps. Starting one pointer again from node 1 and moving both one step at a time, they meet at node 4, where the loop starts." style="' + S + '">';
  o += t(340, 22, 'Floyd’s tortoise and hare: 10 nodes, node 10 links back to node 4', { anchor: 'middle', bold: true, size: 14 });
  var pos = { 1: [40, 150], 2: [110, 150], 3: [180, 150], 4: [250, 150] }, cx = 420, cy = 150, R = 95;
  for (var k = 5; k <= 10; k++) { var ang = Math.PI - (k - 4) * (2 * Math.PI / 7); pos[k] = [Math.round(cx + R * Math.cos(ang)), Math.round(cy - R * Math.sin(ang))]; }
  pos[4] = [cx - R, cy];
  for (var i = 1; i <= 10; i++) { var a = pos[i], b = pos[i === 10 ? 4 : i + 1], dx = b[0] - a[0], dy = b[1] - a[1], L = Math.sqrt(dx * dx + dy * dy); o += arrow(Math.round(a[0] + dx / L * 17), Math.round(a[1] + dy / L * 17), Math.round(b[0] - dx / L * 19), Math.round(b[1] - dy / L * 19)); }
  for (i = 1; i <= 10; i++) { o += '<circle cx="' + pos[i][0] + '" cy="' + pos[i][1] + '" r="16" fill="' + (i === 4 ? OK : i === 8 ? HI : 'var(--surface)') + '" stroke="var(--line)"/>' + t(pos[i][0], pos[i][1] + 5, String(i), { anchor: 'middle', bold: true }); }
  o += t(pos[8][0] + 24, pos[8][1] + 5, 'meet (step 7)', { size: 12, bold: true, fill: ACC });
  o += t(pos[4][0] - 22, pos[4][1] + 34, 'loop starts here', { anchor: 'end', size: 12, bold: true, fill: ACC });
  o += t(340, 278, 'slow: 1 node per step, fast: 2 nodes per step; then restart one from node 1 and move both by 1', { anchor: 'middle', size: 12 });
  return o + '</svg>';
})();

BEA.reg.lesson({
  id: 'cs-ds-linked-lists', kind: 'full', exams: ['STET', 'TRE'], estMinutes: 420,
  title: 'Linked Lists: Singly, Doubly and Circular Lists, Insertion, Deletion, Reversal, Searching and Applications',
  sources: [{ label: 'Horowitz, Sahni & Anderson-Freed, Fundamentals of Data Structures in C (linked lists, polynomials, sparse matrices)' }, { label: 'Knuth, The Art of Computer Programming, Vol. 1 (linked allocation, circular and doubly linked lists)' }, { label: 'Cormen, Leiserson, Rivest & Stein, Introduction to Algorithms (linked lists, sentinels)' }, { label: 'Kernighan & Ritchie, The C Programming Language (structures, pointers, malloc and free)' }],
  verifiedNote: 'Standard textbook material. Every count of moves, comparisons and link changes, every list after an operation, reversal trace, middle and k-th-from-end node, loop meeting point, Josephus order and polynomial result marked with an engine is recomputed by the app’s engines. No previous-year questions are quoted; practice questions are AI-generated and labelled.',
  intro: {
    about: 'A linked list stores items in separate nodes joined by pointers, so it can grow and shrink one node at a time without shifting anything. This chapter builds the singly linked list from scratch, then every insertion and deletion case, reversal and the classic pointer tricks, doubly and circular lists, and real uses such as polynomials, and ends by comparing lists with arrays.',
    why: 'Linked lists are the base for stacks, queues, graphs (adjacency lists) and hash tables. STET and TRE ask about node structure, the order of pointer updates, the cost of each operation, circular and doubly linked lists, and array-versus-list comparisons.',
    outcomes: ['Draw a linked list in memory and write its node structure in C', 'Traverse, count and search a list and count the comparisons', 'Insert at the beginning, the end, a position and in sorted order, in the correct pointer order', 'Delete the first or last node, a position or a value, and free it safely', 'Reverse a list with three pointers and trace each step', 'Find the middle node, the k-th node from the end and detect a loop', 'Insert and delete in doubly linked lists with all four link changes', 'Use circular lists with a tail pointer and solve the Josephus problem', 'Add and multiply polynomials stored as lists', 'Compare arrays and linked lists on time and memory'],
    prereq: ['Arrays and the idea of shifting (DS.1)', 'C structures and pointers, or Python objects and references', 'Big-O notation for O(1) and O(n)']
  },
  topics: [
  { id: 's1', title: '1. Nodes, pointers and dynamic memory', level: 1, blocks: [
    { t: 'p', text: 'An array keeps its elements in one unbroken block of memory. That gives instant access to A[i], but the size must be decided in advance and inserting in the middle means shifting everything after it (DS.1). A **linked list** solves the second problem in a different way: each item lives in its own small block called a **node**, and every node stores, besides the data, the **address of the next node**. The nodes can be anywhere in memory; the addresses (pointers, or links) chain them into a sequence.' },
    { t: 'p', text: 'A node of a singly linked list has two fields: **data** (the information) and **next** (a pointer to the following node). A separate pointer variable, usually called **head** (or start, or first), holds the address of the first node. The last node’s next field holds **NULL**, a special value meaning “points nowhere”, which marks the end of the list. An empty list is simply head = NULL.' },
    { t: 'svg', title: 'A linked list in memory', svg: memSvg, caption: 'The nodes sit at unrelated addresses; head and the next fields hold the chain together.' },
    { t: 'p', text: 'In C a node is a **self-referential structure**: a structure that contains a pointer to a structure of its own type. Nodes are created while the program runs with **malloc** (memory allocation) from a region called the **heap**, and returned with **free** when they are no longer needed. This is **dynamic memory allocation**: the list takes exactly as many nodes as it needs at each moment.' },
    { t: 'steps', title: 'Creating one node in C', items: ['struct node *p = (struct node *) malloc(sizeof(struct node));', 'if (p == NULL) → no memory is left (overflow); report it.', 'p->data = 25;  p->next = NULL;', 'Link it into the list (sections 3 and 4).', 'When it is removed: free(p); then set p = NULL so it is not used again.'] },
    { t: 'formula', name: 'Memory used by a linked list', html: 'size = n × (d + k·p)', vars: [['n', 'number of nodes'], ['d', 'bytes of data per node'], ['p', 'bytes per pointer'], ['k', 'pointers per node: 1 for singly, 2 for doubly linked']] },
    { t: 'example', n: '1.1', level: 1, title: 'Memory for a singly linked list',
      engine: { fn: 'llMemory', args: [1000, 4, 8, 'single'], expect: { nodeBytes: 12, total: 12000, pointerBytes: 8000 } },
      problem: 'A singly linked list holds 1000 integers. An int takes 4 bytes and a pointer 8 bytes (a 64-bit machine). How much memory do the nodes use, and how much of it is pointers?',
      steps: ['One node = 4 (data) + 8 (next) = 12 bytes.', 'All nodes = 1000 × 12 = 12,000 bytes.', 'Pointers = 1000 × 8 = 8,000 bytes, two-thirds of the total.'],
      answer: '12,000 bytes, of which 8,000 bytes are pointers', verify: 'An int array of 1000 elements would need only 4,000 bytes ✓.' },
    { t: 'example', n: '1.2', level: 2, title: 'The same list, doubly linked',
      engine: { fn: 'llMemory', args: [1000, 4, 8, 'double'], expect: { nodeBytes: 20, total: 20000, overhead: 80 } },
      problem: 'If each node also keeps a prev pointer, how much memory is needed, and what percentage of each node is pointer space?',
      steps: ['Node = 4 + 2 × 8 = 20 bytes.', 'Total = 1000 × 20 = 20,000 bytes.', 'Pointer share = 16/20 = 80%.'],
      answer: '20,000 bytes; 80% pointers', verify: 'Small data with large pointers is where linked lists waste the most memory ✓.' },
    { t: 'p', text: '**Why pay this price?** Because a linked list can grow one node at a time until the heap is full, never needs a big contiguous block, and lets us insert or delete at a known place by changing just one or two pointers, with no shifting. The cost is the pointer memory, and that we can no longer jump to the i-th item: we must walk from the head.' },
    { t: 'callout', kind: 'analogy', text: 'A treasure hunt: each clue (node) tells you something and also where the next clue is hidden. The clues can be anywhere in the city, but you can only find clue 5 by following clues 1 to 4.' },
    { t: 'callout', kind: 'warn', text: 'NULL is not 0 data; it is the “no next node” marker. Always check p != NULL before reading p->data or p->next, or the program crashes.' },
    { t: 'callout', kind: 'tip', text: 'In exam figures, a box split in two is a singly linked node (data | next); a box split in three is a doubly linked node (prev | data | next).' },
    { t: 'hinglish', text: 'Linked list mein har item ek alag node mein hota hai. Node = data + next (agle node ka address). head pehle node ko point karta hai, aakhri node ka next NULL hota hai. Node malloc se bante hain aur free se hat-te hain. Fayda: size badh-ghat sakta hai, shifting nahi; nuksaan: pointer ki extra memory aur A[i] jaisa seedha access nahi.' },
    { t: 'check', id: 's1c', q: { type: 'mcq', q: 'In C, a structure that contains a pointer to its own type is called:', options: ['a union', 'a self-referential structure', 'a nested array', 'a typedef'], answer: 1, explain: 'struct node { int data; struct node *next; } refers to its own type.' } }
  ] },
  { id: 's2', title: '2. Creating, traversing, counting and searching a singly linked list', level: 1, blocks: [
    { t: 'p', text: '**Traversal** means visiting every node once, in order. Start a temporary pointer at the head and keep moving it with p = p->next until it becomes NULL. We never move head itself during a traversal, because head is the only way back to the start; losing it loses the whole list.' },
    { t: 'steps', title: 'Traverse and print', items: ['p = head;', 'while (p != NULL) { print p->data; p = p->next; }', 'The loop runs once per node: n times for n nodes.'] },
    { t: 'p', text: '**Counting** the nodes is the same loop with count++ inside. **Summing**, **finding the largest value** and **printing** are all one traversal: Θ(n) time and O(1) extra space. Printing in **reverse order** is easiest with recursion: print the rest of the list first, then the current node.' },
    { t: 'p', text: '**Searching** for a key walks node by node, comparing each data field with the key, and stops at the first match. If the key is at position k (counting from 1), it takes k comparisons; if the key is absent, all n nodes are compared. The average for a successful search is (n + 1)/2, just as in an unsorted array. Even if the list is **sorted**, binary search is not practical: to reach the middle node we would have to walk n/2 links anyway.' },
    { t: 'example', n: '2.1', level: 1, title: 'Searching a list',
      engine: { fn: 'llOps', args: [[12, 7, 25, 3, 18], [['s', 3], ['s', 40]]], expect: { comparisons: 9 } },
      problem: 'Search the list 12 → 7 → 25 → 3 → 18 for 3, then for 40. Count the comparisons for each search.',
      steps: ['Search 3: compare with 12, 7, 25, 3 → found at position 4 after 4 comparisons.', 'Search 40: compare with all 5 nodes; p becomes NULL → not found after 5 comparisons.', 'Total = 4 + 5 = 9 comparisons.'],
      answer: '3 found at position 4 (4 comparisons); 40 not found (5 comparisons)', verify: 'A successful search takes as many comparisons as the position; an unsuccessful one takes n ✓.' },
    { t: 'p', text: '**Creating a list from input.** To build a list in the same order as the input, keep a tail pointer to the last node and attach each new node after it (O(1) per node). If you instead insert every new node at the head, the list comes out in **reverse** input order, which is a common exam trick: inserting 1, 2, 3 at the beginning gives 3 → 2 → 1.' },
    { t: 'example', n: '2.2', level: 1, title: 'Building by inserting at the head',
      engine: { fn: 'llOps', args: [[], [['ib', 1], ['ib', 2], ['ib', 3], ['ib', 4]]], expect: { list: [4, 3, 2, 1], moves: 0 } },
      problem: 'Starting from an empty list, the values 1, 2, 3, 4 are each inserted at the beginning. What is the final list, and how many pointer moves does building it take?',
      steps: ['After 1: 1.', 'After 2: 2 → 1.', 'After 3: 3 → 2 → 1.', 'After 4: 4 → 3 → 2 → 1.', 'Each insertion at the head needs no traversal: 0 moves.'],
      answer: '4 → 3 → 2 → 1, built with 0 moves', verify: 'Head insertion reverses the input order ✓.' },
    { t: 'p', text: 'A C function that counts nodes: int count(struct node *p) { int c = 0; while (p) { c++; p = p->next; } return c; }. Because p is a copy of head (C passes arguments by value), moving it inside the function does not change the caller’s head.' },
    { t: 'callout', kind: 'analogy', text: 'Searching a linked list is like finding a friend in a queue at a ticket counter while you are only allowed to ask each person “who is behind you?”: you must go one by one from the front.' },
    { t: 'callout', kind: 'warn', text: 'Never write head = head->next to traverse. Use a separate pointer; otherwise the start of the list is lost.' },
    { t: 'callout', kind: 'tip', text: 'Search cost: k comparisons if found at position k, n if not found, average (n + 1)/2; O(n) even when the list is sorted.' },
    { t: 'hinglish', text: 'Traversal: p = head se shuru karo, p = p->next karte jao jab tak p NULL na ho. Search mein har node se compare karo; position k par mile to k comparisons, na mile to n. Sorted list mein bhi binary search kaam ka nahi, kyunki beech tak pahunchne ke liye bhi chalna padta hai.' },
    { t: 'check', id: 's2c', q: { type: 'mcq', q: 'What is the worst-case time to search a sorted singly linked list of n nodes?', options: ['O(1)', 'O(log n)', 'O(n)', 'O(n log n)'], answer: 2, explain: 'There is no random access, so even a sorted list is searched node by node.' } }
  ] },
  { id: 's3', title: '3. Insertion: at the beginning, the end, a position and in sorted order', level: 2, blocks: [
    { t: 'p', text: 'Inserting into a linked list never shifts data. We create the new node, then change a few pointers. What costs time is **reaching the place**: the predecessor node, after which the new node goes. There are four standard cases.' },
    { t: 'table', title: 'Insertion cases in a singly linked list of n nodes', head: ['Case', 'Pointer steps', 'Moves to reach the place', 'Time'], rows: [
      ['At the beginning', 'new->next = head; head = new;', '0', 'O(1)'],
      ['At the end (no tail pointer)', 'walk to last; last->next = new; new->next = NULL;', 'n − 1', 'O(n)'],
      ['At the end (with tail pointer)', 'tail->next = new; tail = new;', '0', 'O(1)'],
      ['At position k (2 ≤ k ≤ n)', 'walk to node k − 1 = p; new->next = p->next; p->next = new;', 'k − 2', 'O(k)'],
      ['In a sorted list', 'walk while the next value is smaller; then as above', 'until the place', 'O(n)']] },
    { t: 'svg', title: 'The order of the two pointer changes', svg: insertSvg, caption: 'Set the new node’s next first; only then redirect p.' },
    { t: 'p', text: 'The **order of pointer updates** is the most-tested point. To insert new after p, write **new->next = p->next first**, then **p->next = new**. If you change p->next first, the only copy of the address of the old successor is overwritten and the rest of the list becomes unreachable (a memory leak). The same rule applies at the head: new->next = head, then head = new.' },
    { t: 'example', n: '3.1', level: 1, title: 'Beginning and end',
      engine: { fn: 'llOps', args: [[10, 20, 30, 40], [['ie', 50]]], expect: { list: [10, 20, 30, 40, 50], moves: 3 } },
      problem: 'Insert 50 at the end of 10 → 20 → 30 → 40 when only a head pointer is kept. How many times does the pointer move?',
      steps: ['Start p at the first node (10).', 'Move to 20, 30, 40: 3 moves; p->next is NULL, so p is the last node.', 'p->next = new; new->next = NULL.'],
      answer: '10 → 20 → 30 → 40 → 50 after 3 moves', verify: 'For n nodes the walk is n − 1 moves; with a tail pointer it would be 0 ✓.' },
    { t: 'example', n: '3.2', level: 2, title: 'At a given position',
      engine: { fn: 'llOps', args: [[10, 20, 30, 40], [['ip', 3, 25]]], expect: { list: [10, 20, 25, 30, 40], moves: 1 } },
      problem: 'Insert 25 so that it becomes the 3rd node of 10 → 20 → 30 → 40.',
      steps: ['The new node must follow node 2, so walk to node 2: start at node 1, one move.', 'p = node 20. new->next = p->next (30).', 'p->next = new.', 'List: 10 → 20 → 25 → 30 → 40.'],
      answer: '10 → 20 → 25 → 30 → 40 (1 move)', verify: 'Position k needs k − 2 moves from the head: 3 − 2 = 1 ✓.' },
    { t: 'example', n: '3.3', level: 2, title: 'Keeping a list sorted',
      engine: { fn: 'llOps', args: [[10, 20, 40, 50], [['is', 30], ['is', 60], ['is', 5]]], expect: { list: [5, 10, 20, 30, 40, 50, 60], comparisons: 9 } },
      problem: 'Insert 30, then 60, then 5 into the sorted list 10 → 20 → 40 → 50, keeping it sorted. Count the comparisons.',
      steps: ['30: compare with 10, 20 (smaller) and 40 (larger) → insert before 40: 3 comparisons.', '60: compare with 10, 20, 30, 40, 50, all smaller → insert at the end: 5 comparisons.', '5: compare with 10 (larger) → insert at the head: 1 comparison.', 'Total 3 + 5 + 1 = 9.'],
      answer: '5 → 10 → 20 → 30 → 40 → 50 → 60 after 9 comparisons', verify: 'Inserting n items one by one into a sorted list is insertion sort: O(n²) overall ✓.' },
    { t: 'p', text: 'For **position 1** the general code fails, because there is no node 0 to stand on. That is why textbooks write the head case separately, or use a **header (dummy) node** so that every real node has a predecessor (section 9). Also check the position is valid (1 to n + 1) and that malloc did not return NULL.' },
    { t: 'callout', kind: 'analogy', text: 'Adding a person into a human chain holding hands: the newcomer first takes the hand of the person who will be after them, and only then does the person before let go and take the newcomer’s other hand. Let go first, and the chain breaks.' },
    { t: 'callout', kind: 'warn', text: 'p->next = new; new->next = p->next; is WRONG: the second line makes new point to itself. The correct order is the reverse.' },
    { t: 'callout', kind: 'tip', text: 'Moves to reach the predecessor: beginning 0, position k → k − 2, end → n − 1 (0 with a tail pointer).' },
    { t: 'hinglish', text: 'Insert mein shifting nahi hoti, bas pointer badalte hain. Sabse zaroori: pehle new->next = p->next, phir p->next = new. Ulta karoge to baaki list kho jaayegi. Shuru mein insert O(1), end mein O(n) (tail pointer ho to O(1)), sorted list mein O(n).' },
    { t: 'check', id: 's3c', q: { type: 'mcq', q: 'To insert node q after node p, the correct sequence is:', options: ['p->next = q; q->next = p->next;', 'q->next = p->next; p->next = q;', 'q->next = p; p->next = q;', 'p = q; q->next = NULL;'], answer: 1, explain: 'Save the old successor in q->next before redirecting p->next.' } }
  ] },
  { id: 's4', title: '4. Deletion: first, last, a position or a value', level: 2, blocks: [
    { t: 'p', text: 'To delete a node from a singly linked list we must change the next field of its **predecessor** so that it skips the node, and then **free** the node’s memory. Because a singly linked node does not know its predecessor, we must reach the predecessor by walking from the head (except when deleting the first node).' },
    { t: 'table', title: 'Deletion cases in a singly linked list of n nodes', head: ['Case', 'Pointer steps', 'Moves', 'Time'], rows: [
      ['First node', 'temp = head; head = head->next; free(temp);', '0', 'O(1)'],
      ['Last node', 'walk to second-last p; free(p->next); p->next = NULL;', 'n − 2', 'O(n), even with a tail pointer'],
      ['Position k (k ≥ 2)', 'walk to node k − 1 = p; temp = p->next; p->next = temp->next; free(temp);', 'k − 2', 'O(k)'],
      ['A given value', 'walk with two pointers (prev, curr) until curr->data matches; prev->next = curr->next;', 'up to n − 1', 'O(n)']] },
    { t: 'p', text: 'Note the last row of the table for the **last node**: even if we keep a tail pointer, the tail cannot be moved back one node in a singly linked list, so we must still walk to the second-last node. A doubly linked list fixes this (section 7).' },
    { t: 'example', n: '4.1', level: 2, title: 'Three deletions in a row',
      engine: { fn: 'llOps', args: [[10, 20, 30, 40, 50], [['db'], ['de'], ['dp', 2]]], expect: { list: [20, 40], moves: 2 } },
      problem: 'From 10 → 20 → 30 → 40 → 50 delete the first node, then the last node, then the node at position 2. Show the list after each step and the total moves.',
      steps: ['Delete first: head moves to 20 → list 20 → 30 → 40 → 50 (0 moves).', 'Delete last: walk from 20 to 40, the second-last node (2 moves); 40->next = NULL → 20 → 30 → 40.', 'Delete position 2: the predecessor is node 1 (20), reached with 0 moves; 20->next = 40 → 20 → 40.', 'Total moves = 2.'],
      answer: '20 → 40 after 2 moves', verify: 'Deleting the last of 4 nodes needs n − 2 = 2 moves ✓.' },
    { t: 'example', n: '4.2', level: 2, title: 'Delete by value',
      engine: { fn: 'llOps', args: [[10, 20, 30, 40, 50], [['dv', 40], ['dv', 99]]], expect: { list: [10, 20, 30, 50], comparisons: 8 } },
      problem: 'Delete 40 from 10 → 20 → 30 → 40 → 50, then try to delete 99. Count the comparisons.',
      steps: ['40: compare with 10, 20, 30, 40 → found at position 4 (4 comparisons); prev is 30, so 30->next = 50.', 'List: 10 → 20 → 30 → 50.', '99: compare with all 4 nodes → not found (4 comparisons); the list is unchanged.', 'Total 8 comparisons.'],
      answer: '10 → 20 → 30 → 50; 8 comparisons', verify: 'The two-pointer walk keeps prev one node behind curr ✓.' },
    { t: 'p', text: '**Freeing memory correctly.** Save the address of the node to delete in a temporary pointer before unlinking it, then call free(temp). Forgetting free causes a **memory leak** (memory that can no longer be used or returned). Using a pointer after its node was freed is a **dangling pointer** bug; set it to NULL after freeing. Deleting from an **empty list** (head == NULL) is **underflow** and must be checked first.' },
    { t: 'p', text: '**A trick question:** “Delete a node when you are given only a pointer to it (not to the head).” Copy the data of the next node into this node and delete the next node instead. This works for any node except the last one, which has no next node to copy from.' },
    { t: 'callout', kind: 'analogy', text: 'Removing a wagon from the middle of a train: the coupling of the wagon in front is attached to the wagon behind, and then the removed wagon is taken away to the yard (free).' },
    { t: 'callout', kind: 'warn', text: 'Delete the last node of a singly linked list is O(n) even with a tail pointer, because you need the second-last node.' },
    { t: 'callout', kind: 'tip', text: 'Always handle three special cases: empty list, deleting the only node (head becomes NULL), and value not found.' },
    { t: 'hinglish', text: 'Delete ke liye pichhle node (predecessor) ka next badalna padta hai, phir free karna. Pehla node O(1), aakhri node O(n) kyunki doosra-aakhri dhoondhna padta hai. free na karo to memory leak; free ke baad pointer use karo to dangling pointer. Khaali list se delete = underflow.' },
    { t: 'check', id: 's4c', q: { type: 'mcq', q: 'In a singly linked list with both head and tail pointers, which operation is still O(n)?', options: ['Insert at the beginning', 'Insert at the end', 'Delete the first node', 'Delete the last node'], answer: 3, explain: 'Deleting the last node needs its predecessor, which can only be reached by walking.' } }
  ] },
  { id: 's5', title: '5. Reversing a linked list', level: 2, blocks: [
    { t: 'p', text: '**Reversal** turns head → 1 → 2 → 3 → NULL into head → 3 → 2 → 1 → NULL by turning every arrow around. No data moves; only the next fields change. The iterative method uses **three pointers**: prev (the part already reversed), curr (the node being turned around) and next (to remember the rest before we break the link).' },
    { t: 'steps', title: 'Iterative reversal', items: ['prev = NULL; curr = head;', 'while (curr != NULL) {', '    next = curr->next;      /* remember the rest */', '    curr->next = prev;      /* turn the arrow */', '    prev = curr; curr = next;  /* step forward */', '}', 'head = prev;  /* the old last node */'] },
    { t: 'svg', title: 'Reversal in progress', svg: reverseSvg, caption: 'After two iterations: 2 → 1 → NULL is done, curr is at 3.' },
    { t: 'example', n: '5.1', level: 2, title: 'Trace the three pointers',
      engine: { fn: 'llReverse', args: [[1, 2, 3, 4]], expect: { reversed: [4, 3, 2, 1], iterations: 4, head: 4 } },
      problem: 'Reverse 1 → 2 → 3 → 4 and show the reversed part after each iteration.',
      steps: ['Iteration 1: curr = 1, next = 2; 1->next = NULL; reversed part 1.', 'Iteration 2: curr = 2, next = 3; 2->next = 1; reversed part 2 → 1.', 'Iteration 3: curr = 3, next = 4; 3->next = 2; reversed part 3 → 2 → 1.', 'Iteration 4: curr = 4, next = NULL; 4->next = 3; reversed part 4 → 3 → 2 → 1.', 'curr = NULL, so stop; head = prev = 4.'],
      answer: '4 → 3 → 2 → 1 after 4 iterations; head = 4', verify: 'One link is changed per node: n changes, O(n) time, O(1) extra space ✓.' },
    { t: 'example', n: '5.2', level: 1, title: 'Five nodes',
      engine: { fn: 'llReverse', args: [[10, 20, 30, 40, 50]], expect: { reversed: [50, 40, 30, 20, 10], linkChanges: 5 } },
      problem: 'How many next fields change when 10 → 20 → 30 → 40 → 50 is reversed, and what is the result?',
      steps: ['Every node’s next is rewritten exactly once.', 'The first node’s next becomes NULL; every other node points to its old predecessor.'],
      answer: '50 → 40 → 30 → 20 → 10; 5 links change', verify: 'head moves from 10 to 50 ✓.' },
    { t: 'p', text: '**Recursive reversal.** reverse(p): if p is NULL or p->next is NULL, return p (it is the new head). Otherwise rest = reverse(p->next); then p->next->next = p; p->next = NULL; return rest. It is elegant but uses O(n) stack space for the recursion, so for very long lists the iterative version is safer.' },
    { t: 'p', text: '**Printing in reverse without reversing** is a different task: a recursive print (print the rest, then this node) or pushing every value on a stack and then popping does it, leaving the list unchanged. In a **doubly linked list** reversal swaps the prev and next of every node; in a circular list the last node must be made to point to the new first node.' },
    { t: 'callout', kind: 'analogy', text: 'Turning around a line of people each pointing at the person ahead: one by one, each person turns to point at the person who was behind them. You must remember who was ahead before you turn, or you lose them.' },
    { t: 'callout', kind: 'warn', text: 'Forgetting next = curr->next before curr->next = prev cuts the list off after the first node.' },
    { t: 'callout', kind: 'tip', text: 'Reversal facts: iterative O(n) time and O(1) space; recursive O(n) time and O(n) stack space; head ends at the old last node.' },
    { t: 'hinglish', text: 'Reverse karne ke liye teen pointer: prev, curr, next. Har node par: next = curr->next; curr->next = prev; prev = curr; curr = next. Ant mein head = prev. Time O(n), extra space O(1). Recursive tareeke mein stack ki O(n) jagah lagti hai.' },
    { t: 'check', id: 's5c', q: { type: 'mcq', q: 'How much extra space does iterative reversal of a singly linked list use?', options: ['O(1)', 'O(log n)', 'O(n)', 'O(n²)'], answer: 0, explain: 'Only three pointers, whatever the length.' } }
  ] },
  { id: 's6', title: '6. Pointer tricks: middle node, k-th from the end and loop detection', level: 3, blocks: [
    { t: 'p', text: 'Several favourite questions use **two pointers moving at different speeds or with a gap**, so that one pass is enough even though the length n is not known in advance.' },
    { t: 'p', text: '**Middle node.** Move slow by one node and fast by two nodes per step, starting both at head, while fast and fast->next are not NULL. When fast reaches the end, slow is at the middle. For an odd length n it stops at node (n + 1)/2; for an even length this loop stops at the **second** of the two middle nodes, node n/2 + 1. (Some versions test fast->next->next instead and stop at the first middle; read the loop condition in the question.)' },
    { t: 'example', n: '6.1', level: 2, title: 'Middle and k-th from the end',
      engine: { fn: 'llFind', args: [[3, 8, 1, 9, 4, 7, 2], 3], expect: { middle: 9, middlePos: 4, kthFromEnd: 4 } },
      problem: 'For 3 → 8 → 1 → 9 → 4 → 7 → 2, find the middle node with slow/fast pointers and the 3rd node from the end.',
      steps: ['Slow/fast positions: (1,1) → (2,3) → (3,5) → (4,7); fast->next is NULL, stop. Slow is at node 4, value 9.', '3rd from the end of 7 nodes is node 7 − 3 + 1 = 5, value 4.', 'Gap method: move a lead pointer 3 nodes ahead, then move both until the lead falls off the end; the trailing pointer is at 4.'],
      answer: 'Middle 9 (node 4); 3rd from the end 4', verify: '3 loop iterations, about n/2 ✓.' },
    { t: 'example', n: '6.2', level: 3, title: 'An even-length list',
      engine: { fn: 'llFind', args: [[3, 8, 1, 9, 4, 7, 2, 6], 2], expect: { middle: 4, middlePos: 5, kthFromEnd: 2 } },
      problem: 'Add 6 at the end (8 nodes). Which node does the same loop return, and what is the 2nd node from the end?',
      steps: ['Slow/fast: (1,1) → (2,3) → (3,5) → (4,7) → (5,9); fast passed the end, stop. Slow is at node 5, value 4.', 'With 8 nodes the two middles are nodes 4 and 5; this loop gives the second, node 5.', '2nd from the end = node 7, value 2.'],
      answer: 'Middle 4 (node 5, the second middle); 2nd from the end 2', verify: 'n/2 + 1 = 5 ✓.' },
    { t: 'p', text: '**Loop (cycle) detection.** A bug can make the last node point back to an earlier node instead of NULL, so a traversal never ends. **Floyd’s cycle-finding algorithm** (the tortoise and the hare) moves slow by 1 and fast by 2. If there is no loop, fast reaches NULL. If there is a loop, fast enters it first and gains one node per step on slow, so they must **meet** inside the loop. To find where the loop **starts**, put one pointer back at head and move both one node at a time; they meet at the first node of the loop. It needs O(n) time and O(1) space.' },
    { t: 'svg', title: 'A list with a loop', svg: floydSvg, caption: 'Slow and fast meet at node 8; the restart phase meets at node 4, the start of the loop.' },
    { t: 'example', n: '6.3', level: 3, title: 'Finding the loop',
      engine: { fn: 'floyd', args: [10, 4], expect: { loop: true, meetAt: 8, steps: 7, loopStart: 4, loopLength: 7 } },
      problem: 'Nodes 1 to 10 are linked in order and node 10 points back to node 4. Trace Floyd’s algorithm.',
      steps: ['(slow, fast) after each step: (2,3), (3,5), (4,7), (5,9), (6,4), (7,6), (8,8): they meet at node 8 after 7 steps.', 'Phase 2: one pointer at node 1, one at node 8, both move 1: (2,9), (3,10), (4,4) → they meet at node 4.', 'Loop length = nodes 4 to 10 = 7.'],
      answer: 'Loop found; meeting point 8; loop starts at node 4; loop length 7', verify: 'The tail before the loop has 3 nodes, and phase 2 took 3 steps ✓.' },
    { t: 'example', n: '6.4', level: 3, title: 'Another loop',
      engine: { fn: 'floyd', args: [8, 3], expect: { meetAt: 7, steps: 6, loopStart: 3 } },
      problem: 'Nodes 1 to 8, with node 8 pointing back to node 3. Where do slow and fast meet, and where does the loop start?',
      steps: ['(2,3), (3,5), (4,7), (5,3), (6,5), (7,7): meet at node 7 after 6 steps.', 'Phase 2 from nodes 1 and 7: (2,8), (3,3) → loop starts at node 3.'],
      answer: 'Meet at node 7; loop starts at node 3', verify: 'Loop length 8 − 3 + 1 = 6 ✓.' },
    { t: 'callout', kind: 'analogy', text: 'Two runners on a track that ends in a circular lap: if the track were straight, the fast runner would simply finish. On a circle the fast runner laps the slow one and they meet.' },
    { t: 'callout', kind: 'warn', text: 'Check fast != NULL && fast->next != NULL before moving fast two steps, or the program crashes on lists without a loop.' },
    { t: 'callout', kind: 'tip', text: 'Middle: slow 1, fast 2. k-th from the end: give one pointer a k-node head start. Loop: slow 1, fast 2, then restart one at head.' },
    { t: 'hinglish', text: 'Do pointer ki chaal: slow ek kadam, fast do kadam. Fast end par pahunche to slow beech mein. k-th from end ke liye ek pointer ko k node aage bhejo. Loop ho to slow aur fast loop ke andar milte hain (Floyd); phir ek ko head se chalao, dono jahan milen wahi loop ki shuruaat.' },
    { t: 'check', id: 's6c', q: { type: 'mcq', q: 'Floyd’s cycle detection uses how much extra memory?', options: ['O(1)', 'O(log n)', 'O(n)', 'O(n²)'], answer: 0, explain: 'Only two pointers are needed.' } }
  ] },
  { id: 's7', title: '7. Doubly linked lists', level: 2, blocks: [
    { t: 'p', text: 'In a **doubly linked list** every node has three fields: **prev** (address of the previous node), **data** and **next**. The first node’s prev and the last node’s next are NULL. Because each node knows both neighbours, we can traverse **forwards and backwards**, and we can delete a node when we hold a pointer to that node alone, without searching for its predecessor.' },
    { t: 'p', text: 'In C: struct dnode { struct dnode *prev; int data; struct dnode *next; };. Many implementations keep both a **head** and a **tail** pointer. Then insertion and deletion at either end are O(1), which makes the doubly linked list the natural structure for a **deque** (double-ended queue, DS.3), a browser’s back and forward history, or a music player’s previous and next buttons.' },
    { t: 'svg', title: 'Inserting into a doubly linked list', svg: doubleSvg, caption: 'Four pointers change; the two on the new node are set first.' },
    { t: 'steps', title: 'Insert new after node p (p is not the last node)', items: ['new->prev = p;', 'new->next = p->next;', 'p->next->prev = new;', 'p->next = new;', 'If p is the last node, skip step 3 and update tail = new.'] },
    { t: 'steps', title: 'Delete node x (x is neither first nor last)', items: ['x->prev->next = x->next;', 'x->next->prev = x->prev;', 'free(x);', 'If x is the first node: head = x->next; head->prev = NULL. If x is the last: tail = x->prev; tail->next = NULL.'] },
    { t: 'example', n: '7.1', level: 2, title: 'Operations with head and tail pointers',
      engine: { fn: 'llOps', args: [[10, 20, 30, 40], [['ie', 50], ['de'], ['dp', 2]], { kind: 'double', tail: true }], expect: { list: [10, 30, 40], moves: 0 } },
      problem: 'A doubly linked list 10 ⇄ 20 ⇄ 30 ⇄ 40 has head and tail pointers. Insert 50 at the end, delete the last node, then delete position 2. How many traversal moves are needed?',
      steps: ['Insert at the end: tail->next = new; new->prev = tail; tail = new: 0 moves.', 'Delete the last node: tail = tail->prev; tail->next = NULL; free the old tail: 0 moves (no search for the second-last node).', 'Delete position 2: the predecessor is node 1, so 0 moves; 10->next = 30; 30->prev = 10.', 'Result 10 ⇄ 30 ⇄ 40.'],
      answer: '10 ⇄ 30 ⇄ 40 with 0 moves', verify: 'In a singly linked list the same delete-last would have needed n − 2 = 3 moves ✓.' },
    { t: 'example', n: '7.2', level: 1, title: 'Counting link changes',
      problem: 'How many pointer fields are changed when a node is inserted in the middle of a doubly linked list, and how many when a middle node is deleted?',
      steps: ['Insertion: new->prev, new->next, the next node’s prev and p’s next: 4.', 'Deletion: the previous node’s next and the next node’s prev: 2 (then free).'],
      answer: 'Insert 4 pointer changes; delete 2', verify: 'A singly linked list needs 2 changes to insert and 1 to delete ✓.' },
    { t: 'table', title: 'Singly versus doubly linked lists', head: ['Feature', 'Singly', 'Doubly'], rows: [['Pointers per node', '1', '2'], ['Traversal', 'forward only', 'both directions'], ['Delete a node given only its pointer', 'needs the predecessor: O(n)', 'O(1)'], ['Delete the last node with a tail pointer', 'O(n)', 'O(1)'], ['Links changed to insert in the middle', '2', '4'], ['Memory per node (4-byte int, 8-byte pointers)', '12 bytes', '20 bytes']] },
    { t: 'p', text: '**Memory-saving variant (for interest).** An **XOR linked list** stores prev XOR next in a single field, so a node needs one pointer field but can still be walked both ways. It is rarely used, because ordinary pointer tools and garbage collectors cannot follow such links.' },
    { t: 'callout', kind: 'analogy', text: 'A doubly linked list is a train in which every coach has a door to both neighbouring coaches, so the guard can walk forwards or backwards.' },
    { t: 'callout', kind: 'warn', text: 'When inserting at the end or deleting the last node, there is no p->next->prev to update; forgetting this special case causes a NULL pointer access.' },
    { t: 'callout', kind: 'tip', text: 'Doubly: insert in the middle changes 4 pointers, delete changes 2; each node costs one extra pointer.' },
    { t: 'hinglish', text: 'Doubly linked list ke har node mein prev, data, next teen field hote hain. Aage-peeche dono taraf chal sakte hain, aur kisi node ko seedha delete kar sakte hain. Beech mein insert par 4 pointer badalte hain, delete par 2. Kimat: har node mein ek extra pointer.' },
    { t: 'check', id: 's7c', q: { type: 'mcq', q: 'Which advantage does a doubly linked list have over a singly linked list?', options: ['Less memory per node', 'Deleting a node in O(1) given only a pointer to it', 'Random access in O(1)', 'No NULL pointers'], answer: 1, explain: 'The node’s prev pointer gives the predecessor directly.' } }
  ] },
  { id: 's8', title: '8. Circular linked lists and the Josephus problem', level: 3, blocks: [
    { t: 'p', text: 'In a **circular linked list** the last node’s next points back to the **first node** instead of NULL, so the nodes form a ring. There is no natural end: a traversal must stop when it comes back to the node it started from, which is why the loop is usually written as do { … p = p->next; } while (p != start);.' },
    { t: 'p', text: 'A neat design keeps **only a tail pointer** (sometimes called last). The first node is then tail->next, so both ends are one step away. Inserting at the front: new->next = tail->next; tail->next = new. Inserting at the end: the same two steps and then tail = new. Deleting the first node: tail->next = tail->next->next. All are O(1). Deleting the last node still needs the second-last node, so it costs O(n) in a singly circular list.' },
    { t: 'svg', title: 'A circular list with a tail pointer', svg: circSvg, caption: 'tail→next is the first node; the last node points back to the first.' },
    { t: 'example', n: '8.1', level: 2, title: 'Operations on a circular list',
      engine: { fn: 'llOps', args: [[10, 20, 30], [['ib', 5], ['ie', 40], ['db'], ['de']], { kind: 'circular' }], expect: { list: [10, 20, 30], moves: 2 } },
      problem: 'A circular list 10 → 20 → 30 (→ back to 10) is held by a tail pointer. Insert 5 at the front, 40 at the end, then delete the first and the last node. Count the moves.',
      steps: ['Insert 5 at the front: 5 goes between tail (30) and 10: 0 moves → 5, 10, 20, 30.', 'Insert 40 at the end: same as front, then tail = 40: 0 moves → 5, 10, 20, 30, 40.', 'Delete the first (5): tail->next = 10: 0 moves.', 'Delete the last (40): walk from 10 to 30, the second-last node: 2 moves; 30 becomes the tail.'],
      answer: '10 → 20 → 30 (circular), 2 moves in all', verify: 'Only delete-last needed a walk ✓.' },
    { t: 'p', text: '**Uses of circular lists:** round-robin CPU scheduling (each process gets a time slice in turn, OS.2), a multiplayer game’s turn order, a music playlist on repeat, buffers that wrap around, and the **circular doubly linked list** used in many libraries, where every node has prev and next and the ring has no NULL at all.' },
    { t: 'p', text: '**The Josephus problem.** n people stand in a circle numbered 1 to n. Starting from person 1, count k people around the circle; the k-th person leaves. Counting resumes from the next person, and this repeats until one person remains. A circular linked list models it directly: move k − 1 steps, delete the node, continue. For k = 2 there is a formula: write n = 2^m + L with 2^m the largest power of 2 not above n; the survivor is **2L + 1**.' },
    { t: 'example', n: '8.2', level: 2, title: 'Josephus with n = 7, k = 3',
      engine: { fn: 'josephus', args: [7, 3], expect: { order: [3, 6, 2, 7, 5, 1], survivor: 4 } },
      problem: 'Seven people in a circle; every 3rd person leaves, starting the count at person 1. In what order do they leave, and who survives?',
      steps: ['Count 1, 2, 3 → 3 leaves. Count from 4: 4, 5, 6 → 6 leaves.', 'From 7: 7, 1, 2 → 2 leaves. From 4: 4, 5, 7 → 7 leaves.', 'From 1: 1, 4, 5 → 5 leaves. From 1: 1, 4, 1 → 1 leaves.', 'Person 4 remains.'],
      answer: 'Order 3, 6, 2, 7, 5, 1; survivor 4', verify: 'Six deletions from a ring of 7 leave one node ✓.' },
    { t: 'example', n: '8.3', level: 3, title: 'The k = 2 formula',
      engine: { fn: 'josephus', args: [13, 2], expect: { survivor: 11 } },
      problem: 'Thirteen people, every 2nd person leaves. Who survives? Check with the formula.',
      steps: ['First round removes 2, 4, 6, 8, 10, 12; then 1 (after 13 the count wraps), 5, 9, 13, 7, 3.', 'Formula: 13 = 8 + 5, so L = 5 and the survivor is 2 × 5 + 1 = 11.'],
      answer: 'Person 11', verify: 'For n = 41, k = 3 the survivor is 31, the position Josephus is said to have chosen ✓.' },
    { t: 'callout', kind: 'analogy', text: 'A circular list is like children playing passing-the-parcel in a ring: after the last child, the parcel goes back to the first.' },
    { t: 'callout', kind: 'warn', text: 'A while (p != NULL) loop never ends on a circular list. Stop when you return to the starting node.' },
    { t: 'callout', kind: 'tip', text: 'Keep a tail pointer, not a head pointer, in a circular list: the head is tail->next, so both ends are O(1).' },
    { t: 'hinglish', text: 'Circular list mein aakhri node pehle node ko point karta hai; kahin NULL nahi. Sirf tail pointer rakho to tail->next pehla node hai, aur dono sire par insert O(1). Josephus problem: gol ghere mein har k-wan aadmi bahar; k = 2 par bachne wala 2L + 1 (n = 2^m + L).' },
    { t: 'check', id: 's8c', q: { type: 'mcq', q: 'In a circular singly linked list kept by a tail pointer, the first node is:', options: ['tail', 'tail->next', 'NULL', 'tail->prev'], answer: 1, explain: 'The last node links back to the first.' } }
  ] },
  { id: 's9', title: '9. Header nodes, and stacks and queues built from lists', level: 2, blocks: [
    { t: 'p', text: 'A **header node** (also called a dummy or sentinel node) is an extra node placed at the start of the list that holds no real data (or holds useful information such as the count of nodes). head always points to the header, and the first real node is header->next. The list is never truly empty: an empty list is a header whose next is NULL (or, in a **circular header list**, a header that points to itself).' },
    { t: 'p', text: '**Why bother?** With a header, every real node has a predecessor, so inserting or deleting at position 1 uses exactly the same code as any other position. The special cases “insert into an empty list” and “delete the first node” disappear, which removes many bugs. The cost is one extra node.' },
    { t: 'table', title: 'Kinds of header lists', head: ['Kind', 'Last node points to', 'Empty list'], rows: [['Grounded header list', 'NULL', 'header->next == NULL'], ['Circular header list', 'the header', 'header->next == header']] },
    { t: 'p', text: '**A stack as a linked list.** Push = insert at the beginning; pop = delete the first node. Both are O(1) and there is no fixed capacity (overflow only when malloc fails). The top of the stack is head. **A queue as a linked list.** Keep front and rear pointers: enqueue = insert at the rear (O(1) with the rear pointer), dequeue = delete at the front (O(1)). DS.3 studies both structures in detail.' },
    { t: 'example', n: '9.1', level: 1, title: 'A stack using head insertions',
      engine: { fn: 'llOps', args: [[], [['ib', 4], ['ib', 7], ['ib', 9], ['db'], ['ib', 2]]], expect: { list: [2, 7, 4], moves: 0 } },
      problem: 'Push 4, push 7, push 9, pop, push 2 on a stack stored as a linked list (top = head). Show the final list.',
      steps: ['Push 4: 4. Push 7: 7 → 4. Push 9: 9 → 7 → 4.', 'Pop removes the head 9: 7 → 4.', 'Push 2: 2 → 7 → 4.', 'Every step works at the head: 0 moves.'],
      answer: '2 → 7 → 4 (top is 2)', verify: 'Last in, first out: 9 was pushed last and popped first ✓.' },
    { t: 'example', n: '9.2', level: 2, title: 'A queue with front and rear',
      engine: { fn: 'llOps', args: [[], [['ie', 4], ['ie', 7], ['ie', 9], ['db'], ['ie', 2]], { tail: true }], expect: { list: [7, 9, 2], moves: 0 } },
      problem: 'Enqueue 4, 7, 9, dequeue once, enqueue 2, on a linked queue with front (head) and rear (tail) pointers.',
      steps: ['Enqueue at the rear: 4 → 7 → 9.', 'Dequeue removes the front 4: 7 → 9.', 'Enqueue 2: 7 → 9 → 2.', 'With the rear pointer no walk is needed: 0 moves.'],
      answer: '7 → 9 → 2 (front 7, rear 2)', verify: 'First in, first out: 4 entered first and left first ✓.' },
    { t: 'callout', kind: 'analogy', text: 'A header node is like the cover page of a register: it holds no student’s entry, but there is always a page before the first entry, so adding a new first entry works like adding any other.' },
    { t: 'callout', kind: 'warn', text: 'With a header node, do not count the header when reporting the length, and start traversals from header->next.' },
    { t: 'callout', kind: 'tip', text: 'Linked stack: push and pop at the head. Linked queue: enqueue at the rear, dequeue at the front. Never the other way round, or one operation becomes O(n).' },
    { t: 'hinglish', text: 'Header (dummy) node list ke shuru mein ek khaali node hai; isse pehle node ka insert/delete bhi baaki jaisa ho jaata hai. Stack = head par push/pop (O(1)). Queue = rear par enqueue, front se dequeue, dono O(1) agar front aur rear pointer rakhein.' },
    { t: 'check', id: 's9c', q: { type: 'mcq', q: 'For a queue implemented as a singly linked list with front and rear pointers, where should deletion happen to keep it O(1)?', options: ['At the rear', 'At the front', 'In the middle', 'Anywhere'], answer: 1, explain: 'Deleting at the rear needs the second-last node (O(n)); deleting at the front is O(1).' } }
  ] },
  { id: 's10', title: '10. Applications: polynomials, sparse matrices and graphs', level: 3, blocks: [
    { t: 'p', text: '**Polynomials.** A polynomial such as 5x³ + 4x + 2 is stored as a list of terms, one node per non-zero term, each node holding a **coefficient**, an **exponent** and a next pointer, kept in **decreasing order of exponent**. Missing powers take no space, so x¹⁰⁰⁰ + 1 needs just two nodes, while an array indexed by power would need 1001 cells.' },
    { t: 'svg', title: 'A polynomial as a list', svg: polySvg, caption: 'One node per non-zero term, in decreasing powers.' },
    { t: 'steps', title: 'Adding two polynomial lists P and Q', items: ['Point p at P’s first term and q at Q’s first term.', 'If p’s exponent > q’s: copy p’s term to the result and move p.', 'If q’s exponent > p’s: copy q’s term and move q.', 'If equal: add the coefficients; if the sum is not 0, append one term; move both.', 'When one list ends, copy the rest of the other.', 'Time O(m + n) for m and n terms.'] },
    { t: 'example', n: '10.1', level: 2, title: 'Adding two polynomials',
      engine: { fn: 'polyAdd', args: [[[3, 4], [2, 2], [1, 0]], [[5, 3], [-2, 2], [4, 1]]], expect: { text: '3x^4 + 5x^3 + 4x + 1', comparisons: 4 } },
      problem: 'Add P = 3x⁴ + 2x² + 1 and Q = 5x³ − 2x² + 4x using the list method. Count the exponent comparisons.',
      steps: ['4 vs 3: copy 3x⁴ (move p). 2 vs 3: copy 5x³ (move q).', '2 vs 2: 2 + (−2) = 0, so no term (move both).', '0 vs 1: copy 4x (move q). Q is finished: copy 1.', '4 comparisons; result 3x⁴ + 5x³ + 4x + 1.'],
      answer: '3x⁴ + 5x³ + 4x + 1', verify: 'The x² terms cancel, so the result has 4 nodes, not 5 ✓.' },
    { t: 'example', n: '10.2', level: 2, title: 'Terms that cancel',
      engine: { fn: 'polyAdd', args: [[[4, 3], [3, 2], [-5, 0]], [[2, 3], [-3, 2], [6, 1], [5, 0]]], expect: { text: '6x^3 + 6x', nodes: 2 } },
      problem: 'Add (4x³ + 3x² − 5) and (2x³ − 3x² + 6x + 5).',
      steps: ['x³: 4 + 2 = 6.', 'x²: 3 − 3 = 0, dropped.', 'x: only Q has 6x.', 'constant: −5 + 5 = 0, dropped.'],
      answer: '6x³ + 6x (2 nodes)', verify: 'Substitute x = 1: (4 + 3 − 5) + (2 − 3 + 6 + 5) = 2 + 10 = 12 = 6 + 6 ✓.' },
    { t: 'p', text: '**Multiplication.** Multiply every term of P by every term of Q (m × n products: coefficients multiply, exponents add), then combine the terms with equal exponents. Kept sorted, the result list is built by inserting each product in order and adding coefficients when the exponent already exists.' },
    { t: 'example', n: '10.3', level: 3, title: 'Multiplying two polynomials',
      engine: { fn: 'polyMul', args: [[[3, 2], [2, 0]], [[1, 1], [-4, 0]]], expect: { text: '3x^3 − 12x^2 + 2x − 8', products: 4 } },
      problem: 'Multiply (3x² + 2) by (x − 4).',
      steps: ['3x² · x = 3x³; 3x² · (−4) = −12x²; 2 · x = 2x; 2 · (−4) = −8.', 'No two products have the same exponent, so nothing combines.'],
      answer: '3x³ − 12x² + 2x − 8 (4 products)', verify: 'At x = 1: (3 + 2)(1 − 4) = −15, and 3 − 12 + 2 − 8 = −15 ✓.' },
    { t: 'example', n: '10.4', level: 3, title: 'Products that combine',
      engine: { fn: 'polyMul', args: [[[1, 2], [1, 1], [1, 0]], [[1, 1], [-1, 0]]], expect: { text: 'x^3 − 1', products: 6, nodes: 2 } },
      problem: 'Multiply (x² + x + 1)(x − 1).',
      steps: ['Products: x³, −x², x², −x, x, −1 (6 products).', 'Combine: −x² + x² = 0 and −x + x = 0.', 'Result x³ − 1.'],
      answer: 'x³ − 1', verify: 'This is the identity a³ − b³ = (a − b)(a² + ab + b²) ✓.' },
    { t: 'p', text: '**Other applications.** **Sparse matrices** in linked form (DS.1 section 8) keep one node per non-zero value with row, column and value, linked along rows (and columns). **Graphs** are commonly stored as **adjacency lists**: an array of lists, one list per vertex holding its neighbours (DS.5). **Hash tables** with chaining keep a linked list of keys per bucket. Very **large integers** can be stored digit by digit in a list. **Operating systems** keep free memory blocks and ready processes in linked lists, and **undo** features keep a list of past states.' },
    { t: 'lab', lab: 'linkedlist', name: 'Linked list lab', text: 'Run insertions, deletions and searches on singly, doubly and circular lists, trace a reversal, find the middle node, detect a loop, solve Josephus problems, and add or multiply polynomials stored as lists.' },
    { t: 'callout', kind: 'analogy', text: 'Storing a polynomial as a list is like a shop’s bill that lists only the items you bought, not every item in the shop with quantity 0.' },
    { t: 'callout', kind: 'warn', text: 'When coefficients add to 0, do not create a node with coefficient 0; drop the term.' },
    { t: 'callout', kind: 'tip', text: 'Polynomial addition is a merge of two sorted lists: O(m + n). Multiplication makes m × n products before combining.' },
    { t: 'hinglish', text: 'Polynomial ko list mein rakhte hain: har node mein coefficient, exponent, next, ghatte hue power ke kram mein. Jodna do sorted list ka merge hai: same power par coefficient jodo, 0 ho to node mat banao. Guna mein har term se har term (m × n products), phir same power jodo.' },
    { t: 'check', id: 's10c', q: { type: 'mcq', q: 'How many nodes does x¹⁰⁰ + 3x + 7 need in linked-list form?', options: ['3', '101', '100', '7'], answer: 0, explain: 'One node per non-zero term.' } }
  ] },
  { id: 's11', title: '11. Arrays versus linked lists, and lists in C, Java and Python', level: 2, blocks: [
    { t: 'p', text: 'Neither structure is better everywhere. An **array** gives O(1) access by index, uses no pointer memory and keeps elements next to each other, which makes it very cache-friendly and fast to scan. A **linked list** grows and shrinks one node at a time, never needs a large contiguous block and lets you insert or delete at a known place without shifting. The choice depends on which operations the program does most.' },
    { t: 'table', title: 'Array versus singly linked list (n elements)', head: ['Operation or property', 'Array', 'Linked list'], rows: [
      ['Access the i-th element', 'O(1)', 'O(i)'],
      ['Search (unsorted)', 'O(n)', 'O(n)'],
      ['Search (sorted)', 'O(log n) binary search', 'O(n)'],
      ['Insert or delete at the front', 'O(n) shifting', 'O(1)'],
      ['Insert at the end', 'O(1) if space (amortized for dynamic arrays)', 'O(1) with a tail pointer'],
      ['Insert or delete in the middle (place known)', 'O(n) shifting', 'O(1) pointer changes'],
      ['Memory per element', 'data only', 'data + pointer(s)'],
      ['Size', 'fixed (static) or resized by copying', 'grows node by node'],
      ['Memory layout', 'contiguous, cache-friendly', 'scattered']] },
    { t: 'example', n: '11.1', level: 3, title: 'When does a list use less memory?',
      engine: { fn: 'llMemory', args: [500, 4, 4, 'single', 800], expect: { nodeBytes: 8, total: 4000, arrayBytes: 3200, linkedSmallerUpTo: 399 } },
      problem: 'A program reserves a static int array of 800 elements (4 bytes each). Pointers are 4 bytes. With 500 values stored, which uses less memory: the array or a singly linked list? Up to how many values is the list smaller?',
      steps: ['Array: 800 × 4 = 3200 bytes, whatever the number of values.', 'List node: 4 + 4 = 8 bytes; 500 nodes = 4000 bytes, more than the array.', 'The list is smaller while 8n < 3200, that is n < 400: up to 399 values.'],
      answer: 'The array (3200 bytes against 4000); the list is smaller only up to 399 values', verify: 'At n = 400 both need 3200 bytes ✓.' },
    { t: 'p', text: '**In C** you build lists by hand with struct, malloc and free, as in this chapter. **In Java** the class java.util.LinkedList is a doubly linked list; ArrayList is a dynamic array. Java has no explicit free: unreachable nodes are reclaimed by the garbage collector. **In Python** the built-in list is a dynamic array, not a linked list; a linked list is written as a class Node with data and next attributes, where None plays the role of NULL. collections.deque is a linked structure of blocks with O(1) appends and pops at both ends.' },
    { t: 'steps', title: 'A minimal Python linked list', items: ['class Node:', '    def __init__(self, data): self.data = data; self.next = None', 'head = Node(10); head.next = Node(20); head.next.next = Node(30)', 'p = head', 'while p is not None: print(p.data); p = p.next'] },
    { t: 'callout', kind: 'analogy', text: 'An array is a row of seats in a cinema (find seat 15 at once, but squeezing someone in shifts everyone); a linked list is a chain of people holding hands in a park (anyone can join anywhere, but to find the 15th person you count from the front).' },
    { t: 'callout', kind: 'warn', text: 'Python’s list is NOT a linked list; it is a dynamic array with O(1) indexing. Exam options sometimes try to confuse the two.' },
    { t: 'callout', kind: 'tip', text: 'Choose an array for frequent indexing, binary search or scanning; choose a linked list for frequent insertions and deletions at known places and unpredictable sizes.' },
    { t: 'hinglish', text: 'Array: A[i] O(1), pointer ki memory nahi, cache ke liye achha, lekin beech mein insert/delete O(n). Linked list: size badhta-ghatta hai, jagah pata ho to insert/delete O(1), lekin i-th element tak pahunchna O(n) aur har node mein pointer ki memory. Python ki list asal mein dynamic array hai.' },
    { t: 'check', id: 's11c', q: { type: 'mcq', q: 'Which statement is TRUE?', options: ['Binary search is efficient on a linked list', 'A linked list needs contiguous memory', 'Accessing the i-th element of an array is O(1)', 'An array uses more memory per element than a linked list'], answer: 2, explain: 'Arrays compute the address of A[i] directly.' } }
  ] }
],
  exam: {
    prelims: ['Node structure (data | next; prev | data | next), head, NULL, self-referential structures, malloc and free', 'Traversal, counting and searching: O(n) even for sorted lists; comparisons k if found at position k', 'Insertion cases and their costs; the order new->next = p->next, then p->next = new', 'Deletion cases; delete-last O(n) in a singly list even with a tail pointer; memory leaks and dangling pointers', 'Iterative reversal with prev, curr, next: O(n) time, O(1) space', 'Middle node and k-th from the end with two pointers; Floyd’s loop detection', 'Doubly linked lists: 4 links to insert, 2 to delete, O(1) deletion given the node', 'Circular lists with a tail pointer; Josephus problem; round-robin scheduling', 'Header nodes; stacks and queues as linked lists', 'Polynomials as lists; array versus linked list comparison'],
    mains: [], pyqIds: [],
    note: 'No previous-year question text on this topic is available in this project’s verified sources, so none is shown as a PYQ. Linked lists (singly, doubly and circular; insertion, deletion, traversal, reversal, searching; applications; comparison with arrays) are listed under data structures in the STET and TRE Computer Science syllabi (as reported; see the Official syllabus register).'
  },
  summary: {
    points: ['A linked list is a chain of nodes; each node holds data and the address of the next node; head points to the first node and the last node’s next is NULL.', 'Nodes are created with malloc and released with free; the list grows one node at a time and needs no contiguous block.', 'Traversal, counting and searching are O(n); there is no random access, so binary search does not help.', 'Insert after p in the order new->next = p->next; p->next = new. Head insertion is O(1); tail insertion is O(n) without a tail pointer and O(1) with one.', 'Deletion changes the predecessor’s next and frees the node; deleting the last node of a singly list is O(n) even with a tail pointer.', 'Iterative reversal uses prev, curr and next: O(n) time, O(1) extra space; recursion uses O(n) stack.', 'Slow and fast pointers find the middle node and detect loops (Floyd); a k-node gap finds the k-th node from the end.', 'A doubly linked list stores prev and next: two-way traversal and O(1) deletion of a known node, at the cost of one more pointer per node.', 'A circular list links the last node to the first; with only a tail pointer both ends are O(1). It models round-robin and the Josephus problem.', 'Header nodes remove the special cases at the front; stacks push and pop at the head; queues enqueue at the rear and dequeue at the front.', 'Polynomials are lists of (coefficient, exponent) nodes in decreasing power; adding them is a merge in O(m + n).'],
    dates: [['1955–1956', 'Linked lists developed by Allen Newell, Cliff Shaw and Herbert A. Simon for their Information Processing Language (IPL)'], ['1958', 'LISP, a list-processing language built on linked lists, designed by John McCarthy']],
    terms: [['Node', 'one element of a linked list: data plus link(s)'], ['Head', 'pointer to the first node'], ['NULL', 'pointer value meaning no node'], ['Self-referential structure', 'a structure with a pointer to its own type'], ['Dynamic memory allocation', 'getting memory at run time with malloc and returning it with free'], ['Memory leak', 'memory that was allocated but can no longer be reached or freed'], ['Dangling pointer', 'a pointer to memory that has already been freed'], ['Doubly linked list', 'nodes with both prev and next links'], ['Circular list', 'the last node links back to the first'], ['Header node', 'a dummy node before the first real node'], ['Sentinel', 'another name for a dummy node that marks a boundary'], ['Adjacency list', 'a graph stored as one list of neighbours per vertex']],
    memory: ['Link the new node first, then its predecessor.', 'Singly: delete-last is O(n) even with a tail.', 'Doubly: insert 4 links, delete 2 links.', 'Circular: keep tail; head is tail->next.', 'Slow 1, fast 2: middle and loops.']
  },
  formulaSheet: [['Memory of n nodes', 'n × (data + k × pointer), k = 1 singly, 2 doubly'], ['Search comparisons', 'k if found at position k; n if absent; average (n + 1)/2'], ['Moves to insert at position k', 'k − 2 (0 at the head)'], ['Moves to insert at the end', 'n − 1 without a tail pointer; 0 with one'], ['Moves to delete the last node (singly)', 'n − 2'], ['Insert after p', 'new->next = p->next; p->next = new'], ['Delete after p', 'temp = p->next; p->next = temp->next; free(temp)'], ['Reverse (loop body)', 'next = curr->next; curr->next = prev; prev = curr; curr = next'], ['Middle node (slow/fast)', 'node ⌊n/2⌋ + 1'], ['k-th from the end', 'node n − k + 1'], ['Doubly insert after p', 'new->prev = p; new->next = p->next; p->next->prev = new; p->next = new'], ['Doubly delete x', 'x->prev->next = x->next; x->next->prev = x->prev'], ['Circular list first node', 'tail->next'], ['Josephus, k = 2', 'n = 2^m + L ⇒ survivor 2L + 1'], ['Polynomial addition', 'O(m + n) comparisons at most m + n − 1'], ['Polynomial multiplication', 'm × n products, then combine equal powers'], ['List smaller than an array of capacity c', 'n × node < c × data']],
  practice: [
    { id: 'q1', type: 'mcq', difficulty: 'E', q: 'In a singly linked list, the next field of the last node contains:', options: ['the address of the head', 'NULL', 'the address of the previous node', '0 as data'], answer: 1, explain: 'NULL marks the end of a non-circular list.', label: 'AI-generated practice' },
    { id: 'q2', type: 'mcq', difficulty: 'E', q: 'Which function returns memory to the heap in C?', options: ['malloc', 'calloc', 'free', 'sizeof'], answer: 2, explain: 'free releases memory obtained with malloc or calloc.', label: 'AI-generated practice' },
    { id: 'q3', type: 'mcq', difficulty: 'E', q: 'Inserting a node at the beginning of a singly linked list takes:', options: ['O(1)', 'O(log n)', 'O(n)', 'O(n²)'], answer: 0, explain: 'Only the new node’s next and head change.', label: 'AI-generated practice', engine: { fn: 'llOps', args: [[10, 20, 30, 40], [['ib', 5]]], expect: { moves: 0 } } },
    { id: 'q4', type: 'mcq', difficulty: 'E', q: 'Values 1, 2, 3, 4 are inserted one by one at the beginning of an empty list. The list reads:', options: ['1 2 3 4', '4 3 2 1', '1 4 3 2', '2 1 4 3'], answer: 1, explain: 'Each new value becomes the head, reversing the order.', label: 'AI-generated practice', engine: { fn: 'llOps', args: [[], [['ib', 1], ['ib', 2], ['ib', 3], ['ib', 4]]], expect: { list: [4, 3, 2, 1] } } },
    { id: 'q5', type: 'mcq', difficulty: 'E', q: 'A doubly linked list node has how many pointer fields?', options: ['0', '1', '2', '3'], answer: 2, explain: 'prev and next.', label: 'AI-generated practice' },
    { id: 'q6', type: 'mcq', difficulty: 'E', q: 'In a circular linked list:', options: ['the first node points to NULL', 'the last node points to the first node', 'every node points to itself', 'there is no head'], answer: 1, explain: 'That closes the ring.', label: 'AI-generated practice' },
    { id: 'q7', type: 'mcq', difficulty: 'E', q: 'Searching 12 → 7 → 25 → 3 → 18 for 3 needs how many comparisons?', options: ['3', '4', '5', '1'], answer: 1, explain: '12, 7, 25, 3: found at position 4.', label: 'AI-generated practice', engine: { fn: 'llOps', args: [[12, 7, 25, 3, 18], [['s', 3]]], expect: { comparisons: 4 } } },
    { id: 'q8', type: 'mcq', difficulty: 'E', q: 'Which is an advantage of a linked list over an array?', options: ['O(1) access by index', 'Less memory per element', 'Size can change at run time without copying', 'Better cache locality'], answer: 2, explain: 'Nodes are added and removed one at a time.', label: 'AI-generated practice' },
    { id: 'q9', type: 'mcq', difficulty: 'E', q: 'Using memory after it has been freed is called:', options: ['memory leak', 'dangling pointer access', 'overflow', 'underflow'], answer: 1, explain: 'The pointer still holds an address that is no longer valid.', label: 'AI-generated practice' },
    { id: 'q10', type: 'mcq', difficulty: 'E', q: 'Which Python type is a dynamic array rather than a linked list?', options: ['list', 'a Node class chain', 'collections.deque', 'None of these'], answer: 0, explain: 'Python’s list is a dynamic array with O(1) indexing.', label: 'AI-generated practice' },
    { id: 'q11', type: 'mcq', difficulty: 'M', q: 'To insert q after p in a singly linked list, which order is correct?', options: ['p->next = q; q->next = p->next;', 'q->next = p->next; p->next = q;', 'q->next = p; p->next = NULL;', 'p->next = q->next; q->next = p;'], answer: 1, explain: 'Save p’s old successor in q->next first.', label: 'AI-generated practice' },
    { id: 'q12', type: 'mcq', difficulty: 'M', q: 'Inserting 50 at the end of 10 → 20 → 30 → 40 with only a head pointer needs how many pointer moves?', options: ['0', '3', '4', '5'], answer: 1, explain: 'Walk from 10 to 40: 3 moves (n − 1).', label: 'AI-generated practice', engine: { fn: 'llOps', args: [[10, 20, 30, 40], [['ie', 50]]], expect: { moves: 3 } } },
    { id: 'q13', type: 'mcq', difficulty: 'M', q: 'Insert 30, 60, then 5 into the sorted list 10 → 20 → 40 → 50. Total comparisons?', options: ['7', '8', '9', '10'], answer: 2, explain: '3 + 5 + 1 = 9.', label: 'AI-generated practice', engine: { fn: 'llOps', args: [[10, 20, 40, 50], [['is', 30], ['is', 60], ['is', 5]]], expect: { comparisons: 9 } } },
    { id: 'q14', type: 'mcq', difficulty: 'M', q: 'From 10 → 20 → 30 → 40 → 50, delete the first node, the last node, then position 2. The result is:', options: ['20 → 40', '20 → 30', '30 → 40', '20 → 30 → 40'], answer: 0, explain: 'After the first two deletions 20 → 30 → 40; removing position 2 (30) leaves 20 → 40.', label: 'AI-generated practice', engine: { fn: 'llOps', args: [[10, 20, 30, 40, 50], [['db'], ['de'], ['dp', 2]]], expect: { list: [20, 40] } } },
    { id: 'q15', type: 'mcq', difficulty: 'M', q: 'With head and tail pointers on a singly linked list, which operation is O(n)?', options: ['Insert at head', 'Insert at tail', 'Delete head', 'Delete tail'], answer: 3, explain: 'The second-last node must be found by walking.', label: 'AI-generated practice' },
    { id: 'q16', type: 'mcq', difficulty: 'M', q: 'After reversing 10 → 20 → 30 → 40 → 50 iteratively, head points to:', options: ['10', '30', '50', 'NULL'], answer: 2, explain: 'The old last node becomes the first.', label: 'AI-generated practice', engine: { fn: 'llReverse', args: [[10, 20, 30, 40, 50]], expect: { head: 50 } } },
    { id: 'q17', type: 'mcq', difficulty: 'M', q: 'The slow/fast method (while fast and fast->next are not NULL) on 3 → 8 → 1 → 9 → 4 → 7 → 2 returns the middle value:', options: ['1', '9', '4', '7'], answer: 1, explain: 'Node 4 of 7, value 9.', label: 'AI-generated practice', engine: { fn: 'llFind', args: [[3, 8, 1, 9, 4, 7, 2]], expect: { middle: 9 } } },
    { id: 'q18', type: 'mcq', difficulty: 'M', q: 'The 3rd node from the end of 3 → 8 → 1 → 9 → 4 → 7 → 2 holds:', options: ['4', '7', '1', '9'], answer: 0, explain: 'Node 7 − 3 + 1 = 5, value 4.', label: 'AI-generated practice', engine: { fn: 'llFind', args: [[3, 8, 1, 9, 4, 7, 2], 3], expect: { kthFromEnd: 4 } } },
    { id: 'q19', type: 'mcq', difficulty: 'M', q: 'How many pointer fields change when a node is inserted in the middle of a doubly linked list?', options: ['2', '3', '4', '6'], answer: 2, explain: 'new->prev, new->next, successor’s prev and predecessor’s next.', label: 'AI-generated practice' },
    { id: 'q20', type: 'mcq', difficulty: 'M', q: 'A singly linked list stores 1000 ints (4 bytes) with 8-byte pointers. Total node memory?', options: ['4,000 bytes', '8,000 bytes', '12,000 bytes', '20,000 bytes'], answer: 2, explain: '1000 × (4 + 8) = 12,000.', label: 'AI-generated practice', engine: { fn: 'llMemory', args: [1000, 4, 8, 'single'], expect: { total: 12000 } } },
    { id: 'q21', type: 'mcq', difficulty: 'M', q: 'In a circular singly linked list kept by a tail pointer, inserting at the front takes:', options: ['O(1)', 'O(log n)', 'O(n)', 'Not possible'], answer: 0, explain: 'The first node is tail->next; link the new node between tail and it.', label: 'AI-generated practice', engine: { fn: 'llOps', args: [[10, 20, 30], [['ib', 5]], { kind: 'circular' }], expect: { moves: 0 } } },
    { id: 'q22', type: 'mcq', difficulty: 'M', q: 'Josephus with n = 7, k = 3 (count starts at 1). The survivor is:', options: ['3', '4', '6', '7'], answer: 1, explain: 'People leave in the order 3, 6, 2, 7, 5, 1; 4 remains.', label: 'AI-generated practice', engine: { fn: 'josephus', args: [7, 3], expect: { survivor: 4 } } },
    { id: 'q23', type: 'mcq', difficulty: 'M', q: 'A stack implemented as a linked list should push and pop at:', options: ['the tail', 'the head', 'the middle', 'push at head, pop at tail'], answer: 1, explain: 'Both are then O(1).', label: 'AI-generated practice' },
    { id: 'q24', type: 'mcq', difficulty: 'M', q: '(3x⁴ + 2x² + 1) + (5x³ − 2x² + 4x) equals:', options: ['3x⁴ + 5x³ + 4x² + 4x + 1', '3x⁴ + 5x³ + 4x + 1', '8x⁴ + 4x + 1', '3x⁴ + 5x³ + 4x'], answer: 1, explain: 'The x² terms cancel.', label: 'AI-generated practice', engine: { fn: 'polyAdd', args: [[[3, 4], [2, 2], [1, 0]], [[5, 3], [-2, 2], [4, 1]]], expect: { text: '3x^4 + 5x^3 + 4x + 1' } } },
    { id: 'q25', type: 'mcq', difficulty: 'H', q: 'Nodes 1 to 10 in order, with node 10 pointing back to node 4. Slow (1 step) and fast (2 steps) start at node 1. Where do they first meet?', options: ['Node 4', 'Node 7', 'Node 8', 'Node 10'], answer: 2, explain: 'Positions (2,3), (3,5), (4,7), (5,9), (6,4), (7,6), (8,8).', label: 'AI-generated practice', engine: { fn: 'floyd', args: [10, 4], expect: { meetAt: 8 } } },
    { id: 'q26', type: 'mcq', difficulty: 'H', q: 'In the same list, after the meeting one pointer restarts at node 1 and both move one step. They meet at:', options: ['Node 3', 'Node 4', 'Node 8', 'Node 1'], answer: 1, explain: 'This phase always stops at the first node of the loop.', label: 'AI-generated practice', engine: { fn: 'floyd', args: [10, 4], expect: { loopStart: 4 } } },
    { id: 'q27', type: 'mcq', difficulty: 'H', q: 'Nodes 1 to 8 with node 8 pointing back to node 3. Floyd’s pointers first meet at:', options: ['Node 3', 'Node 5', 'Node 6', 'Node 7'], answer: 3, explain: 'Positions (2,3), (3,5), (4,7), (5,3), (6,5), (7,7).', label: 'AI-generated practice', engine: { fn: 'floyd', args: [8, 3], expect: { meetAt: 7 } } },
    { id: 'q28', type: 'mcq', difficulty: 'H', q: 'For an 8-node list, the loop “while (fast && fast->next) { slow = slow->next; fast = fast->next->next; }” leaves slow at node:', options: ['3', '4', '5', '6'], answer: 2, explain: 'It stops at the second middle, node n/2 + 1 = 5.', label: 'AI-generated practice', engine: { fn: 'llFind', args: [[3, 8, 1, 9, 4, 7, 2, 6]], expect: { middlePos: 5 } } },
    { id: 'q29', type: 'mcq', difficulty: 'H', q: 'Josephus with n = 13 and k = 2. The survivor is:', options: ['9', '11', '13', '7'], answer: 1, explain: '13 = 8 + 5, survivor 2 × 5 + 1 = 11.', label: 'AI-generated practice', engine: { fn: 'josephus', args: [13, 2], expect: { survivor: 11 } } },
    { id: 'q30', type: 'mcq', difficulty: 'H', q: 'Josephus with n = 100 and k = 2. The survivor is:', options: ['37', '64', '73', '99'], answer: 2, explain: '100 = 64 + 36, survivor 2 × 36 + 1 = 73.', label: 'AI-generated practice', engine: { fn: 'josephus', args: [100, 2], expect: { survivor: 73 } } },
    { id: 'q31', type: 'mcq', difficulty: 'H', q: '(x² + x + 1)(x − 1) computed with list multiplication gives how many terms before and after combining?', options: ['6 before, 2 after', '6 before, 4 after', '5 before, 2 after', '3 before, 3 after'], answer: 0, explain: '3 × 2 = 6 products; they combine to x³ − 1.', label: 'AI-generated practice', engine: { fn: 'polyMul', args: [[[1, 2], [1, 1], [1, 0]], [[1, 1], [-1, 0]]], expect: { products: 6, nodes: 2 } } },
    { id: 'q32', type: 'mcq', difficulty: 'H', q: 'A static int array has 800 cells (4 bytes each); list nodes take 8 bytes. Up to how many values is the linked list smaller?', options: ['400', '399', '800', '200'], answer: 1, explain: '8n < 3200 means n < 400, so at most 399.', label: 'AI-generated practice', engine: { fn: 'llMemory', args: [500, 4, 4, 'single', 800], expect: { linkedSmallerUpTo: 399 } } },
    { id: 'q33', type: 'mcq', difficulty: 'H', q: 'On a circular list 10 → 20 → 30 kept by a tail pointer: insert 5 at the front, 40 at the end, delete the first, delete the last. Total pointer moves?', options: ['0', '1', '2', '3'], answer: 2, explain: 'Only delete-last walks, from 10 to 30: 2 moves.', label: 'AI-generated practice', engine: { fn: 'llOps', args: [[10, 20, 30], [['ib', 5], ['ie', 40], ['db'], ['de']], { kind: 'circular' }], expect: { moves: 2 } } },
    { id: 'q34', type: 'mcq', difficulty: 'H', q: 'Given only a pointer to a middle node x of a singly linked list (no head), how can x be deleted?', options: ['It cannot be done', 'Copy x->next’s data into x and delete x->next', 'Set x = NULL', 'Free x directly'], answer: 1, explain: 'This works for any node except the last.', label: 'AI-generated practice' },
    { id: 'q35', type: 'mcq', difficulty: 'H', q: 'What does recursive reversal of a list of n nodes cost in extra space?', options: ['O(1)', 'O(log n)', 'O(n)', 'O(n²)'], answer: 2, explain: 'Each recursive call stays on the call stack until the end.', label: 'AI-generated practice' },
    { id: 'q36', type: 'mcq', difficulty: 'H', q: 'Delete 40, then try to delete 99, from 10 → 20 → 30 → 40 → 50. Total data comparisons?', options: ['7', '8', '9', '4'], answer: 1, explain: '4 to find 40; then 4 (all remaining nodes) for the missing 99.', label: 'AI-generated practice', engine: { fn: 'llOps', args: [[10, 20, 30, 40, 50], [['dv', 40], ['dv', 99]]], expect: { comparisons: 8 } } }
  ],
  flashcards: [
    { q: 'Fields of a singly linked node?', a: 'data and next (address of the next node).' },
    { q: 'What marks the end of a non-circular list?', a: 'The last node’s next is NULL.' },
    { q: 'Insert q after p: the order?', a: 'q->next = p->next; then p->next = q.' },
    { q: 'Cost of inserting at the end?', a: 'O(n) with only head; O(1) with a tail pointer.' },
    { q: 'Cost of deleting the last node (singly)?', a: 'O(n), even with a tail pointer.' },
    { q: 'Memory leak?', a: 'Allocated memory that can no longer be reached or freed.' },
    { q: 'Dangling pointer?', a: 'A pointer to memory that has been freed.' },
    { q: 'Iterative reversal loop?', a: 'next = curr->next; curr->next = prev; prev = curr; curr = next; finally head = prev.' },
    { q: 'How to find the middle node in one pass?', a: 'Slow moves 1, fast moves 2; when fast ends, slow is at the middle.' },
    { q: 'Floyd’s algorithm finds…?', a: 'Whether a list has a loop, and (with a restart from head) where the loop starts. O(n) time, O(1) space.' },
    { q: 'Doubly linked: links changed to insert and delete in the middle?', a: '4 to insert, 2 to delete.' },
    { q: 'Circular list: where is the first node if only tail is kept?', a: 'tail->next.' },
    { q: 'Josephus survivor for k = 2?', a: 'Write n = 2^m + L; survivor 2L + 1.' },
    { q: 'Why use a header node?', a: 'Every real node gets a predecessor, so front insertions and deletions need no special case.' },
    { q: 'Linked stack and queue ends?', a: 'Stack: push and pop at the head. Queue: enqueue at the rear, dequeue at the front.' },
    { q: 'Polynomial node fields?', a: 'coefficient, exponent, next; stored in decreasing exponent order.' },
    { q: 'Is Python’s list a linked list?', a: 'No, it is a dynamic array.' }
  ]
});
})();
