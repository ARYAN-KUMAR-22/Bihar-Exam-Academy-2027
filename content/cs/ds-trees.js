/* FULL CHAPTER — Trees: terminology; binary trees and their properties (levels, heights, n₀ = n₂ + 1, full, complete
   and perfect trees, counting tree shapes); array and linked representation and threaded trees; preorder, inorder,
   postorder and level-order traversal; rebuilding a tree from two traversals; expression trees; binary search trees
   (search, insert, delete, cost); AVL trees (balance factor, LL, RR, LR and RL rotations, height bounds); B-trees and
   B+ trees; heaps and priority queues; Huffman coding.
   Covers syllabus chapter DS.4 (STET Paper II and BPSC TRE CS units on data structures: trees, binary trees, tree
   traversals, binary search trees, AVL trees, B-trees, heaps).
   Written for Bihar Exam Academy 2027 (original explanations). Worked examples with an `engine` spec are recomputed by
   tests/tests.html ("Trees chapter") with app/js/engines.js. Practice questions are AI-generated (labelled). */
(function () {
var S = 'font-family:var(--sans)';
function t(x, y, s, o) { o = o || {}; return '<text x="' + x + '" y="' + y + '" font-size="' + (o.size || 13) + '"' + (o.anchor ? ' text-anchor="' + o.anchor + '"' : '') + (o.bold ? ' font-weight="700"' : '') + (o.mono ? ' font-family="var(--mono)"' : '') + ' fill="' + (o.fill || 'var(--ink)') + '">' + s + '</text>'; }
function rect(x, y, w, h, fill, rx, stroke) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (rx == null ? 4 : rx) + '" fill="' + fill + '" stroke="' + (stroke || 'var(--line)') + '"/>'; }
function line(x1, y1, x2, y2, col, w, dash) { return '<path d="M' + x1 + ',' + y1 + ' L' + x2 + ',' + y2 + '" stroke="' + (col || 'var(--ink2)') + '" stroke-width="' + (w || 1.4) + '" fill="none"' + (dash ? ' stroke-dasharray="5 4"' : '') + '/>'; }
var HI = 'var(--accent-soft, #fde8c8)', DIM = 'var(--surface2, #eef0f3)', OK = 'var(--ok-soft, #d8f0dc)';
function nd(x, y, s, fill, r) { r = r || 16; return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + (fill || 'var(--surface)') + '" stroke="var(--ink2)" stroke-width="1.4"/>' + t(x, y + 4, s, { anchor: 'middle', size: r < 14 ? 11 : 12, bold: true }); }
// Draw edges then nodes: P = {name: [x, y, label, fill]}, E = [[a, b, edgeLabel?]]
function tree(P, E, r) { var o = ''; E.forEach(function (e) { var a = P[e[0]], b = P[e[1]]; o += line(a[0], a[1], b[0], b[1]); if (e[2]) o += t((a[0] + b[0]) / 2 + (b[0] < a[0] ? -9 : 9), (a[1] + b[1]) / 2 - 2, e[2], { anchor: b[0] < a[0] ? 'end' : 'start', size: 11, fill: 'var(--ink2)' }); });
  Object.keys(P).forEach(function (k) { var p = P[k]; o += nd(p[0], p[1], p[2], p[3], r); }); return o; }

/* 1. Terminology */
var termSvg = (function () {
  var o = '<svg viewBox="0 0 680 320" role="img" aria-label="A general tree. Root A has three children B, C and D. B has children E and F. D has children G and H. H has one child I. Leaves are C, E, F, G and I. Levels 0 to 3; height 3; 9 nodes and 8 edges." style="' + S + '">';
  o += t(340, 22, 'A tree: root, children, leaves, levels', { anchor: 'middle', bold: true, size: 14 });
  var P = { A: [340, 60, 'A', HI], B: [200, 130, 'B'], C: [340, 130, 'C', OK], D: [480, 130, 'D'], E: [140, 200, 'E', OK], F: [260, 200, 'F', OK], G: [420, 200, 'G', OK], H: [540, 200, 'H'], I: [540, 265, 'I', OK] };
  o += tree(P, [['A', 'B'], ['A', 'C'], ['A', 'D'], ['B', 'E'], ['B', 'F'], ['D', 'G'], ['D', 'H'], ['H', 'I']]);
  [[60, 'Level 0'], [130, 'Level 1'], [200, 'Level 2'], [265, 'Level 3']].forEach(function (l) { o += t(40, l[0] + 4, l[1], { size: 11, fill: 'var(--ink2)' }); });
  o += t(600, 64, 'root', { size: 11, fill: 'var(--ink2)' }) + t(600, 80, '(orange)', { size: 11, fill: 'var(--ink2)' }) + t(600, 200, 'leaves', { size: 11, fill: 'var(--ink2)' }) + t(600, 216, '(green)', { size: 11, fill: 'var(--ink2)' });
  o += t(340, 306, '9 nodes, 8 edges · degree of A = 3 · height = 3 (path A–D–H–I) · B, C, D are siblings', { anchor: 'middle', size: 12 });
  return o + '</svg>';
})();

/* 2. Full, complete and perfect */
var kindsSvg = (function () {
  var o = '<svg viewBox="0 0 680 270" role="img" aria-label="Three binary trees. Full: every node has 0 or 2 children, 5 nodes. Complete: every level full except the last, which is filled from the left, 6 nodes. Perfect: every level completely full, 7 nodes." style="' + S + '">';
  o += t(340, 22, 'Full, complete and perfect binary trees', { anchor: 'middle', bold: true, size: 14 });
  o += t(113, 48, 'Full (strict)', { anchor: 'middle', bold: true, size: 13 }) + t(340, 48, 'Complete', { anchor: 'middle', bold: true, size: 13 }) + t(567, 48, 'Perfect', { anchor: 'middle', bold: true, size: 13 });
  o += tree({ a: [113, 80, ''], b: [63, 140, ''], c: [163, 140, ''], d: [33, 200, ''], e: [93, 200, ''] }, [['a', 'b'], ['a', 'c'], ['b', 'd'], ['b', 'e']], 12);
  o += tree({ a: [340, 80, ''], b: [290, 140, ''], c: [390, 140, ''], d: [260, 200, ''], e: [320, 200, ''], f: [360, 200, '', HI] }, [['a', 'b'], ['a', 'c'], ['b', 'd'], ['b', 'e'], ['c', 'f']], 12);
  o += tree({ a: [567, 80, ''], b: [517, 140, ''], c: [617, 140, ''], d: [492, 200, ''], e: [542, 200, ''], f: [592, 200, ''], g: [642, 200, ''] }, [['a', 'b'], ['a', 'c'], ['b', 'd'], ['b', 'e'], ['c', 'f'], ['c', 'g']], 12);
  o += t(113, 236, 'each node: 0 or 2 children', { anchor: 'middle', size: 11 }) + t(340, 236, 'last level filled from the left', { anchor: 'middle', size: 11 }) + t(567, 236, 'all levels full: 2ʰ⁺¹ − 1 nodes', { anchor: 'middle', size: 11 });
  o += t(113, 254, '(not complete)', { anchor: 'middle', size: 11, fill: 'var(--ink2)' }) + t(340, 254, '(not full: one node has 1 child)', { anchor: 'middle', size: 11, fill: 'var(--ink2)' }) + t(567, 254, '(both full and complete)', { anchor: 'middle', size: 11, fill: 'var(--ink2)' });
  return o + '</svg>';
})();

/* 3. Traversals */
var travSvg = (function () {
  var o = '<svg viewBox="0 0 680 320" role="img" aria-label="Binary tree with root A, children B and C; B has children D and E; C has children F and G. Preorder A B D E C F G. Inorder D B E A F C G. Postorder D E B F G C A. Level order A B C D E F G." style="' + S + '">';
  o += t(340, 22, 'The four traversals of one binary tree', { anchor: 'middle', bold: true, size: 14 });
  o += tree({ A: [340, 60, 'A', HI], B: [230, 120, 'B'], C: [450, 120, 'C'], D: [175, 180, 'D'], E: [285, 180, 'E'], F: [395, 180, 'F'], G: [505, 180, 'G'] }, [['A', 'B'], ['A', 'C'], ['B', 'D'], ['B', 'E'], ['C', 'F'], ['C', 'G']]);
  [['Preorder (root, left, right)', 'A B D E C F G'], ['Inorder (left, root, right)', 'D B E A F C G'], ['Postorder (left, right, root)', 'D E B F G C A'], ['Level order (top to bottom)', 'A B C D E F G']].forEach(function (r, i) {
    var y = 228 + i * 22; o += t(330, y, r[0], { anchor: 'end', size: 12, bold: true }) + t(350, y, r[1], { size: 13, mono: true }); });
  return o + '</svg>';
})();

/* 4. BST and a search path */
var bstSvg = (function () {
  var o = '<svg viewBox="0 0 680 270" role="img" aria-label="Binary search tree with root 50; 30 and 70 below it; 20, 40, 60 and 80 as leaves. Searching for 60 compares with 50 (go right), 70 (go left) and finds 60: three comparisons." style="' + S + '">';
  o += t(340, 22, 'A binary search tree and the search for 60', { anchor: 'middle', bold: true, size: 14 });
  o += tree({ a: [340, 60, '50', HI], b: [220, 120, '30'], c: [460, 120, '70', HI], d: [160, 180, '20'], e: [280, 180, '40'], f: [400, 180, '60', OK], g: [520, 180, '80'] }, [['a', 'b'], ['a', 'c'], ['b', 'd'], ['b', 'e'], ['c', 'f'], ['c', 'g']]);
  o += t(420, 84, '60 > 50: go right', { size: 11, fill: 'var(--ink2)' }) + t(560, 140, '60 &lt; 70: go left', { size: 11, fill: 'var(--ink2)' }) + t(400, 216, 'found', { anchor: 'middle', size: 11, bold: true });
  o += t(340, 250, 'Left subtree &lt; node &lt; right subtree at every node, so inorder gives 20 30 40 50 60 70 80.', { anchor: 'middle', size: 12 });
  return o + '</svg>';
})();

/* 5. AVL rotations */
var rotSvg = (function () {
  var o = '<svg viewBox="0 0 680 400" role="img" aria-label="AVL rotations. LL case: inserting 30, 20, 10 makes 30 unbalanced with balance factor plus 2; one right rotation at 30 gives 20 with children 10 and 30. LR case: inserting 30, 10, 20 makes 30 unbalanced; a left rotation at 10 then a right rotation at 30 gives 20 with children 10 and 30." style="' + S + '">';
  o += t(340, 22, 'AVL rotations: LL needs one rotation, LR needs two', { anchor: 'middle', bold: true, size: 14 });
  o += t(30, 48, 'LL case: insert 30, 20, 10', { size: 13, bold: true });
  o += tree({ a: [160, 75, '30', HI], b: [120, 130, '20'], c: [80, 185, '10'] }, [['a', 'b'], ['b', 'c']]);
  o += t(184, 70, '+2', { size: 12, bold: true }) + t(144, 125, '+1', { size: 11 }) + t(104, 180, '0', { size: 11 });
  o += line(250, 130, 360, 130, 'var(--ink)', 1.6) + t(355, 126, '▶', { anchor: 'end', size: 12 }) + t(305, 108, 'right rotation at 30', { anchor: 'middle', size: 11 });
  o += tree({ a: [480, 90, '20', OK], b: [420, 160, '10'], c: [540, 160, '30'] }, [['a', 'b'], ['a', 'c']]);
  o += t(504, 85, '0', { size: 11 });
  o += line(20, 212, 660, 212, 'var(--line)', 1, true);
  o += t(30, 240, 'LR case: insert 30, 10, 20', { size: 13, bold: true });
  o += tree({ a: [160, 268, '30', HI], b: [110, 322, '10'], c: [150, 376, '20'] }, [['a', 'b'], ['b', 'c']]);
  o += t(184, 263, '+2', { size: 12, bold: true }) + t(84, 317, '−1', { size: 11, anchor: 'end' });
  o += line(250, 322, 360, 322, 'var(--ink)', 1.6) + t(355, 318, '▶', { anchor: 'end', size: 12 }) + t(305, 288, 'left at 10,', { anchor: 'middle', size: 11 }) + t(305, 302, 'then right at 30', { anchor: 'middle', size: 11 });
  o += tree({ a: [480, 285, '20', OK], b: [420, 355, '10'], c: [540, 355, '30'] }, [['a', 'b'], ['a', 'c']]);
  return o + '</svg>';
})();

/* 6. B-tree of order 5 */
var btreeSvg = (function () {
  var w = 26, gap = 16;
  var o = '<svg viewBox="0 0 680 262" role="img" aria-label="B-tree of order 5 after inserting 1, 12, 8, 2, 25, 5, 14, 28, 17, 7, 52, 16, 48, 68, 3, 26, 29, 53, 55, 45. Root holds 17. Second level: 3, 8 and 28, 48. Leaves: 1 2; 5 7; 12 14 16; 25 26; 29 45; 52 53 55 68. All leaves are on the same level." style="' + S + '">';
  o += t(340, 22, 'A B-tree of order 5 (at most 4 keys per node)', { anchor: 'middle', bold: true, size: 14 });
  var box = function (x, y, ks, fill) { var s = ''; ks.forEach(function (k, i) { s += rect(x + i * w, y, w, 26, fill || 'var(--surface)', 0, 'var(--ink2)') + t(x + i * w + w / 2, y + 18, String(k), { anchor: 'middle', size: 12 }); }); return s; };
  var leaves = [[1, 2], [5, 7], [12, 14, 16], [25, 26], [29, 45], [52, 53, 55, 68]], cells = 0; leaves.forEach(function (l) { cells += l.length; });
  var x = (680 - (cells * w + (leaves.length - 1) * gap)) / 2, lx = [];
  leaves.forEach(function (l) { lx.push(x); x += l.length * w + gap; });
  var mid = [[3, 8], [28, 48]], mx = [150, 450], rootX = 340 - w / 2;
  o += line(rootX, 76, mx[0] + w, 140) + line(rootX + w, 76, mx[1] + w, 140);
  mid.forEach(function (m, j) { for (var i = 0; i <= m.length; i++) { var L = leaves[j * 3 + i], cx = lx[j * 3 + i] + L.length * w / 2; o += line(mx[j] + i * w, 166, cx, 200); } });
  o += box(rootX, 50, [17], HI) + box(mx[0], 140, mid[0]) + box(mx[1], 140, mid[1]);
  leaves.forEach(function (l, i) { o += box(lx[i], 200, l, OK); });
  o += t(340, 252, 'Keys inside a node are sorted; a node with k keys has k + 1 children; all leaves sit on one level.', { anchor: 'middle', size: 12 });
  return o + '</svg>';
})();

/* 7. Huffman tree */
var huffSvg = (function () {
  var o = '<svg viewBox="0 0 680 340" role="img" aria-label="Huffman tree for a 45, b 13, c 12, d 16, e 9, f 5. Root 100 has a (45) on the 0 side and 55 on the 1 side. 55 splits into 25 (c 12, b 13) and 30 (14, d 16); 14 splits into f 5 and e 9. Codes: a 0, c 100, b 101, f 1100, e 1101, d 111. Total 224 bits for 100 characters." style="' + S + '">';
  o += t(340, 22, 'Huffman tree: frequent symbols get short codes', { anchor: 'middle', bold: true, size: 14 });
  o += tree({ r: [340, 55, '100', HI], a: [200, 115, 'a:45', OK], n55: [480, 115, '55'], n25: [390, 175, '25'], n30: [570, 175, '30'], c: [345, 235, 'c:12', OK], b: [435, 235, 'b:13', OK], n14: [525, 235, '14'], d: [615, 235, 'd:16', OK], f: [480, 295, 'f:5', OK], e: [570, 295, 'e:9', OK] },
    [['r', 'a', '0'], ['r', 'n55', '1'], ['n55', 'n25', '0'], ['n55', 'n30', '1'], ['n25', 'c', '0'], ['n25', 'b', '1'], ['n30', 'n14', '0'], ['n30', 'd', '1'], ['n14', 'f', '0'], ['n14', 'e', '1']], 20);
  [['a', '0'], ['c', '100'], ['b', '101'], ['d', '111'], ['f', '1100'], ['e', '1101']].forEach(function (c, i) { o += t(40, 170 + i * 20, c[0] + ' = ' + c[1], { size: 13, mono: true }); });
  o += t(40, 150, 'Codes', { size: 12, bold: true });
  o += t(340, 332, '224 bits per 100 characters (2.24 bits each) against 300 bits with a fixed 3-bit code.', { anchor: 'middle', size: 12 });
  return o + '</svg>';
})();

BEA.reg.lesson({
  id: 'cs-ds-trees', kind: 'full', exams: ['STET', 'TRE'], estMinutes: 480,
  title: 'Trees: Binary Trees, Traversals, Expression Trees, Binary Search Trees, AVL Trees, B-Trees, Heaps and Huffman Coding',
  sources: [
    { label: 'Standard textbooks this chapter is aligned with (concepts, not copied text): Cormen, Leiserson, Rivest & Stein, Introduction to Algorithms (binary search trees, heaps and priority queues, B-trees, Huffman codes); Horowitz, Sahni & Anderson-Freed, Fundamentals of Data Structures in C (trees, threaded binary trees, expression trees); Weiss, Data Structures and Algorithm Analysis (AVL trees, B-trees, Huffman coding); Tanenbaum, Langsam & Augenstein, Data Structures Using C and C++.' },
    { label: 'Standard facts named in this chapter: a tree with n nodes has n − 1 edges; in a binary tree n₀ = n₂ + 1; a binary tree of height h has at most 2ʰ⁺¹ − 1 nodes; the number of binary tree shapes with n nodes is the Catalan number C(2n, n)/(n + 1); AVL trees were published by Adelson-Velsky and Landis (1962); B-trees by Bayer and McCreight (1972); Huffman coding by David Huffman (1952).' },
    { label: 'Syllabus: STET Computer Science (Paper II) and BPSC TRE Computer Science units on data structures, and the project’s chapter list DS.4 “Trees” (lines DS.4.1 to DS.4.5 of the earlier quick notes).' },
    { label: 'Calculation engine: app/js/engines.js (E.binTree, E.binTreeH, E.kAryTree, E.treeBuild, E.exprTree, E.bst, E.bstSearch, E.bstDelete, E.avlBounds, E.avlHeight, E.btree, E.btreeBounds, E.heapOps, E.heapBuild, E.huffman). Every worked answer with an engine tag is recomputed by the test page.' }
  ],
  verifiedNote: 'Original explanations written for this platform. Every count of nodes, edges, leaves and tree shapes, every traversal, rebuilt tree, expression conversion, BST search path and deletion, AVL rotation and height bound, B-tree after insertions, heap after each operation and Huffman code with an engine tag is recomputed by app/js/engines.js and checked on the test page. Conventions are stated where books differ: height counts edges (one node has height 0, root at level 0); the B-tree of order m holds at most m − 1 keys and a full node moves up its key at position ⌊(m − 1)/2⌋ from 0. No previous-year questions are shown: none from verified sources were available for this topic. Practice questions are AI-generated and labelled.',
  intro: {
    about: 'A tree stores data in a hierarchy: one root at the top, branching down to children, grandchildren and finally leaves. Folders on a computer, the chapters and sections of a book and the organisation chart of an office are all trees. This chapter starts from the words used for trees, moves to binary trees and the four ways to visit every node, and then covers the trees that make searching fast: binary search trees, AVL trees that keep themselves balanced, B-trees used by databases and file systems, heaps used for priority queues, and Huffman trees used for compression.',
    why: 'Trees are among the most asked topics in STET and TRE Computer Science: writing the preorder, inorder or postorder of a given tree, drawing a tree from two traversals, the number of leaves or nodes from a formula, building a BST or an AVL tree from a list of keys and naming the rotation, the result of deleting a node, the minimum number of nodes in an AVL tree of height h, splitting a B-tree node, the heap after an insert, and Huffman codes. Each of these is a numerical skill you can practise to full marks.',
    outcomes: ['Use tree words correctly: root, parent, child, sibling, leaf, degree, level, depth and height', 'Apply binary tree formulas: nodes at a level, maximum nodes, minimum height, n₀ = n₂ + 1, leaves of a full k-ary tree', 'Count the possible binary tree shapes with the Catalan number', 'Store a binary tree in an array or with links, and explain threaded trees', 'Write the preorder, inorder, postorder and level order of any binary tree', 'Rebuild a tree from inorder plus preorder or postorder', 'Build an expression tree and read prefix, infix and postfix from it', 'Search, insert into and delete from a binary search tree, and state the cost', 'Insert into an AVL tree, find the balance factor and apply LL, RR, LR and RL rotations', 'Find the minimum number of nodes in an AVL tree of height h and the most height for n nodes', 'Insert keys into a B-tree of order m with splits, and compare B-trees and B+ trees', 'Insert into and delete from a heap, and build Huffman codes and their average length'],
    prereq: ['Arrays, pointers and structures in C (C.4, C.5)', 'Stacks and queues (DS.3)', 'Recursion and Big-O (C.3, ALG.1)']
  },
  topics: [
  { id: 's1', title: '1. Tree terminology', level: 1, blocks: [
    { t: 'p', text: 'A **tree** is a set of nodes connected by edges in a hierarchy, with no cycles. Exactly one node, the **root**, has no parent; every other node has exactly one parent. Arrays, stacks, queues and linked lists are **linear**: each item has one item after it. A tree is **non-linear**: one node can lead to several. That is what makes it useful for anything that branches, like folders inside folders.' },
    { t: 'svg', title: 'Words used for a tree', svg: termSvg, caption: 'A general tree with 9 nodes; the root is orange and the leaves are green.' },
    { t: 'table', title: 'Tree vocabulary (using the diagram)', head: ['Word', 'Meaning', 'In the diagram'], rows: [
      ['Root', 'the only node with no parent', 'A'], ['Parent, child', 'a node directly above or below another', 'B is the parent of E and F'], ['Siblings', 'children of the same parent', 'B, C and D'],
      ['Leaf (external node)', 'a node with no children', 'C, E, F, G, I'], ['Internal node', 'a node with at least one child', 'A, B, D, H'], ['Degree of a node', 'the number of its children', 'A has degree 3, H has degree 1'],
      ['Degree of the tree', 'the largest degree of any node', '3'], ['Ancestors, descendants', 'nodes on the path up to the root, or anywhere below', 'ancestors of I: H, D, A'], ['Path, path length', 'a chain of edges; its number of edges', 'A–D–H–I has length 3'],
      ['Level, depth', 'number of edges from the root (root at level 0)', 'I is at level 3'], ['Height of a node', 'edges on the longest path down to a leaf', 'height of D is 2'], ['Height of the tree', 'height of the root', '3'], ['Subtree', 'a node together with all its descendants', 'D, G, H, I'], ['Forest', 'a set of separate trees', 'remove A: three trees']] },
    { t: 'p', text: 'Two facts hold for every tree. First, **a tree with n nodes has exactly n − 1 edges**, because every node except the root is joined to its parent by exactly one edge. Second, there is **exactly one path** between any two nodes. Some books count levels from 1 and height in nodes instead of edges. This chapter puts the root at **level 0** and counts **height in edges**, so a single node has height 0 and an empty tree has height −1. In an exam, read the question for its convention; if none is given, say which one you use.' },
    { t: 'example', n: '1.1', level: 1, title: 'Edges in a tree',
      engine: { fn: 'binTree', args: [7], expect: { edges: 6 } },
      problem: 'A tree has 7 nodes. How many edges does it have?',
      steps: ['Every node except the root has one edge to its parent.', 'Edges = 7 − 1.'],
      answer: '6 edges', verify: 'The diagram’s tree has 9 nodes and 8 edges; the same rule ✓.' },
    { t: 'p', text: 'A **k-ary tree** (or m-way tree) allows up to k children per node; a binary tree is the case k = 2. A **full k-ary tree** is one where every internal node has exactly k children. If such a tree has **i internal nodes**, it has **k·i + 1 nodes in total** (k children for each internal node, plus the root) and therefore **(k − 1)·i + 1 leaves**. This formula appears often in exams, for example as the number of matches in a knock-out tournament, or the leaves of a full ternary tree.' },
    { t: 'formula', name: 'Full k-ary tree with i internal nodes', html: 'Total nodes n = k·i + 1 &nbsp;&nbsp; Leaves L = (k − 1)·i + 1', vars: [['k', 'children of every internal node'], ['i', 'number of internal nodes'], ['L', 'number of leaves']] },
    { t: 'example', n: '1.2', level: 2, title: 'Leaves of a full ternary tree',
      engine: { fn: 'kAryTree', args: [3, 10], expect: { leaves: 21, total: 31 } },
      problem: 'A full 3-ary tree has 10 internal nodes. How many leaves and how many nodes does it have?',
      steps: ['Each internal node has 3 children: 3 × 10 = 30 child slots, all filled.', 'Every node except the root is somebody’s child, so n = 30 + 1 = 31.', 'Leaves = n − i = 31 − 10 = 21, which matches (3 − 1) × 10 + 1.'],
      answer: '21 leaves, 31 nodes', verify: 'Leaves + internal = 21 + 10 = 31 ✓.' },
    { t: 'example', n: '1.3', level: 2, title: 'A knock-out tournament as a tree',
      engine: { fn: 'kAryTree', args: [2, 15], expect: { leaves: 16, total: 31 } },
      problem: 'In a knock-out tournament each match (an internal node) has 2 players and only the winner goes on. If 15 matches are played, how many players started?',
      steps: ['The bracket is a full binary tree: k = 2, i = 15 matches.', 'Leaves = (2 − 1) × 15 + 1 = 16 players.'],
      answer: '16 players', verify: 'Each match knocks out one player; 16 players need 15 knock-outs to leave one winner ✓.' },
    { t: 'callout', kind: 'analogy', text: 'A family tree drawn upside down: the oldest ancestor is the root at the top, children hang below their parents, and people with no children are the leaves. Brothers and sisters are siblings; your grandparents are your ancestors.' },
    { t: 'callout', kind: 'warn', text: 'Height and depth are easily confused. Depth (level) is measured down from the root to the node; height is measured from the node down to its deepest leaf. The root has depth 0; every leaf has height 0.' },
    { t: 'callout', kind: 'tip', text: 'For any tree: edges = n − 1. For a full k-ary tree: leaves = (k − 1) × internal + 1. These two lines answer a large share of “how many nodes, leaves or edges” questions.' },
    { t: 'hinglish', text: 'Tree ek hierarchy hai: upar ek root, neeche children, aur jinke koi child nahi woh leaves. n nodes wale tree mein n − 1 edges. Level root se neeche gina jaata hai (root level 0), height node se neeche sabse door leaf tak. Full k-ary tree mein leaves = (k − 1) × internal + 1.' },
    { t: 'check', id: 's1c', q: { type: 'mcq', q: 'In the diagram, what is the degree of node D?', options: ['1', '2', '3', '0'], answer: 1, explain: 'D has two children, G and H.' } }
  ] },
  { id: 's2', title: '2. Binary trees and their properties', level: 2, blocks: [
    { t: 'p', text: 'A **binary tree** is a tree in which every node has **at most two children**, called the **left child** and the **right child**. The two positions are different: a node with only a left child is a different binary tree from a node with only a right child. A binary tree can also be **empty** (no nodes at all), which makes recursive definitions easy: a binary tree is either empty, or a root with a left binary tree and a right binary tree.' },
    { t: 'p', text: 'Counting nodes is the most common binary-tree numerical. At level 0 there is at most 1 node, at level 1 at most 2, at level 2 at most 4, and in general **at most 2ⁱ nodes at level i**, because each level can at most double. Adding the levels 0 to h gives **at most 1 + 2 + 4 + … + 2ʰ = 2ʰ⁺¹ − 1 nodes** in a tree of height h. At the other extreme, a tree of height h needs **at least h + 1 nodes** (one per level, a chain). Turning this around, a binary tree with n nodes has height at least **⌈log₂(n + 1)⌉ − 1** and at most **n − 1**.' },
    { t: 'formula', name: 'Binary tree counts (root at level 0, height h in edges)', html: 'Nodes at level i ≤ 2ⁱ &nbsp;&nbsp; Nodes n ≤ 2ʰ⁺¹ − 1 &nbsp;&nbsp; h ≥ ⌈log₂(n + 1)⌉ − 1 &nbsp;&nbsp; n₀ = n₂ + 1', vars: [['n₀', 'leaves (no children)'], ['n₂', 'nodes with two children'], ['h', 'height in edges']] },
    { t: 'example', n: '2.1', level: 1, title: 'Nodes in a binary tree of height 3',
      engine: { fn: 'binTreeH', args: [3], expect: { atLevel: 8, maxNodes: 15, minNodes: 4 } },
      problem: 'For a binary tree of height 3, find the most nodes at level 3, the most nodes in the whole tree and the fewest nodes in the whole tree.',
      steps: ['Level 3 can hold at most 2³ = 8 nodes.', 'The whole tree holds at most 1 + 2 + 4 + 8 = 15 = 2⁴ − 1 nodes.', 'At least one node per level: 3 + 1 = 4 nodes (a chain).'],
      answer: 'At most 8 at level 3; at most 15 in all; at least 4', verify: '15 = 2³⁺¹ − 1 ✓.' },
    { t: 'example', n: '2.2', level: 2, title: 'Smallest height for 10 nodes',
      engine: { fn: 'binTree', args: [10], expect: { minHeight: 3, maxHeight: 9 } },
      problem: 'What is the smallest and the largest possible height of a binary tree with 10 nodes?',
      steps: ['Height 2 holds at most 2³ − 1 = 7 nodes: not enough.', 'Height 3 holds up to 15 nodes: enough. So the smallest height is 3 = ⌈log₂ 11⌉ − 1.', 'The largest height is a chain: 10 − 1 = 9.'],
      answer: 'Smallest 3, largest 9', verify: '⌈log₂ 11⌉ = ⌈3.46⌉ = 4, minus 1 is 3 ✓.' },
    { t: 'p', text: 'The most famous binary-tree fact is **n₀ = n₂ + 1**: the number of leaves is always one more than the number of nodes with two children, whatever the shape. Proof: let n₁ be nodes with one child. Then n = n₀ + n₁ + n₂. Counting edges from the children’s side, every node except the root has one parent edge, so edges = n − 1. Counting from the parents’ side, edges = n₁ + 2n₂. So n₀ + n₁ + n₂ − 1 = n₁ + 2n₂, which gives n₀ = n₂ + 1. The nodes with one child do not matter at all.' },
    { t: 'example', n: '2.3', level: 2, title: 'Leaves from the two-child count',
      engine: { fn: 'kAryTree', args: [2, 9], expect: { leaves: 10 } },
      problem: 'A binary tree has 9 nodes with two children and 6 nodes with one child. How many leaves and how many nodes does it have?',
      steps: ['n₀ = n₂ + 1 = 9 + 1 = 10 leaves (the 6 one-child nodes do not change this).', 'n = n₀ + n₁ + n₂ = 10 + 6 + 9 = 25 nodes.'],
      answer: '10 leaves, 25 nodes', verify: 'Edges: n − 1 = 24, and n₁ + 2n₂ = 6 + 18 = 24 ✓.' },
    { t: 'svg', title: 'Three special shapes', svg: kindsSvg, caption: 'A perfect tree is both full and complete; heaps are complete trees.' },
    { t: 'table', title: 'Special binary trees', head: ['Name', 'Rule', 'Key fact'], rows: [
      ['Full (strict, proper)', 'every node has 0 or 2 children', 'n₁ = 0, so n = 2n₀ − 1 (always odd)'], ['Complete', 'all levels full except perhaps the last, which is filled from the left', 'fits an array with no gaps; height ⌊log₂ n⌋'],
      ['Perfect', 'every internal node has 2 children and all leaves are on the same level', 'exactly 2ʰ⁺¹ − 1 nodes and 2ʰ leaves'], ['Skewed (degenerate)', 'every node has at most one child', 'height n − 1, behaves like a linked list'], ['Balanced', 'left and right heights differ by at most 1 at every node (AVL sense)', 'height O(log n)']] },
    { t: 'callout', kind: 'analogy', text: 'A complete binary tree is like filling cinema seats row by row from the left: you never leave an empty seat in a row while someone sits in the next row. A perfect tree is a full house.' },
    { t: 'callout', kind: 'warn', text: 'Names differ between books. Some call a perfect tree “complete” or “full”. Read the rule given in the question. In this chapter: full = 0 or 2 children; complete = filled level by level from the left; perfect = every level full.' },
    { t: 'callout', kind: 'tip', text: 'In a full binary tree with n nodes, leaves = (n + 1)/2 and internal nodes = (n − 1)/2. So a full binary tree with 21 nodes has 11 leaves.' },
    { t: 'hinglish', text: 'Binary tree mein har node ke zyada se zyada 2 bachche: left aur right. Level i par max 2ⁱ nodes, height h ke tree mein max 2ʰ⁺¹ − 1 nodes. Leaves = do-bachche-wale nodes + 1 (n₀ = n₂ + 1). Full = 0 ya 2 bachche; complete = left se bhara; perfect = har level poora bhara.' },
    { t: 'check', id: 's2c', q: { type: 'mcq', q: 'A binary tree has 20 leaves. How many nodes have two children?', options: ['19', '20', '21', '10'], answer: 0, explain: 'n₀ = n₂ + 1, so n₂ = 20 − 1 = 19.' } }
  ] },
  { id: 's3', title: '3. Counting binary trees and storing them in memory', level: 2, blocks: [
    { t: 'p', text: 'How many differently shaped binary trees can be made with n nodes? For n = 1 there is 1 shape; for n = 2 there are 2 (the second node on the left or on the right); for n = 3 there are 5. In general the count is the **Catalan number Cₙ = C(2n, n) ÷ (n + 1)**: 1, 1, 2, 5, 14, 42, 132, 429, … for n = 0, 1, 2, 3, …. The same number counts the **binary search trees** that can hold n distinct keys, because once the shape is fixed the keys have only one valid placement (inorder must be sorted). If the n nodes carry **different labels** and any label may go anywhere, each shape can be labelled in n! ways, giving **n! × Cₙ** labelled binary trees.' },
    { t: 'formula', name: 'Number of binary tree shapes with n nodes', html: 'Cₙ = (2n)! ÷ ((n + 1)! × n!) &nbsp;&nbsp; labelled trees = n! × Cₙ', vars: [['n', 'number of nodes'], ['Cₙ', 'the n-th Catalan number']] },
    { t: 'example', n: '3.1', level: 2, title: 'Shapes with 3 nodes',
      engine: { fn: 'binTree', args: [3], expect: { shapes: 5, labelled: 30 } },
      problem: 'How many binary tree shapes have 3 nodes? How many binary trees can be made with 3 labelled nodes A, B, C? How many BSTs hold the keys 10, 20, 30?',
      steps: ['C₃ = 6! ÷ (4! × 3!) = 720 ÷ (24 × 6) = 5 shapes.', 'Labelled: 3! × 5 = 6 × 5 = 30.', 'BSTs: one for each shape, so 5.'],
      answer: '5 shapes, 30 labelled trees, 5 BSTs', verify: 'The 5 shapes: chain left-left, left-right, the balanced one, right-left, right-right ✓.' },
    { t: 'example', n: '3.2', level: 3, title: 'Shapes with 7 nodes',
      engine: { fn: 'binTree', args: [7], expect: { shapes: 429 } },
      problem: 'How many binary search trees can hold 7 distinct keys?',
      steps: ['C₇ = 14! ÷ (8! × 7!) = 3432 ÷ 8.', 'Work it as C(14, 7) = 3432, then divide by 7 + 1 = 8.'],
      answer: '429', verify: 'The Catalan sequence 1, 1, 2, 5, 14, 42, 132, 429 reaches 429 at n = 7 ✓.' },
    { t: 'p', text: '**Array (sequential) representation.** Number the positions level by level from the left, starting at the root. With 0-based indexes, the children of index i are at **2i + 1 and 2i + 2** and its parent is at **⌊(i − 1)/2⌋**; with 1-based indexes they are **2i, 2i + 1 and ⌊i/2⌋**. No pointers are needed, so a **complete** tree fits perfectly. But every missing node still takes a slot: a skewed tree of height h needs an array of 2ʰ⁺¹ − 1 slots to store only h + 1 nodes.' },
    { t: 'example', n: '3.3', level: 2, title: 'Array size for a skewed tree',
      engine: { fn: 'binTreeH', args: [3], expect: { maxNodes: 15 } },
      problem: 'A right-skewed binary tree has 4 nodes (height 3). How many array slots are needed to store it in the array representation, and how many are wasted?',
      steps: ['The deepest node is the right child chain: indexes (1-based) 1, 3, 7, 15.', 'So the array needs 2³⁺¹ − 1 = 15 slots.', 'Only 4 are used: 15 − 4 = 11 slots wasted.'],
      answer: '15 slots, 11 wasted', verify: 'Index of the right child of i (1-based) is 2i + 1: 1 → 3 → 7 → 15 ✓.' },
    { t: 'p', text: '**Linked representation.** Each node is a structure with the data and two pointers: `struct node { int data; struct node *left, *right; };`. Memory is used only for nodes that exist and the shape can change freely, which is why most trees use links. In a tree of n nodes there are 2n pointer fields but only n − 1 edges, so **n + 1 pointers are NULL**. A **threaded binary tree** puts those NULL links to use: a NULL right pointer is replaced by a **thread** to the node’s inorder successor (and a NULL left pointer by a thread to its inorder predecessor), with one bit per pointer to tell a thread from a real child. Inorder traversal then needs no stack and no recursion.' },
    { t: 'example', n: '3.4', level: 1, title: 'NULL links in a linked binary tree',
      engine: { fn: 'binTree', args: [10], expect: { nullLinks: 11, edges: 9 } },
      problem: 'A binary tree with 10 nodes is stored with left and right pointers. How many pointers are NULL?',
      steps: ['Pointer fields = 2 × 10 = 20.', 'Pointers in use = edges = 10 − 1 = 9.', 'NULL pointers = 20 − 9 = 11 = n + 1.'],
      answer: '11 NULL pointers', verify: 'A fully threaded tree turns 9 of these 11 NULLs into threads; two stay NULL, the left of the first inorder node and the right of the last ✓.' },
    { t: 'callout', kind: 'analogy', text: 'The array representation is like numbered houses on a planned street where house 2i is always the left child of house i: easy to find, but empty plots still have numbers. The linked representation is like a WhatsApp group where each member saves only the numbers of their own two children.' },
    { t: 'callout', kind: 'warn', text: 'Check whether the question numbers the array from 0 or from 1. From 1: children 2i and 2i + 1. From 0: children 2i + 1 and 2i + 2. Mixing them up is the most common error.' },
    { t: 'callout', kind: 'tip', text: 'Learn the first Catalan numbers by heart: 1, 1, 2, 5, 14, 42, 132, 429 (n = 0 to 7).' },
    { t: 'hinglish', text: 'n nodes se Catalan number Cₙ = C(2n, n)/(n + 1) shapes bante hain: 3 nodes → 5, 4 → 14. Array mein (0 se) bachche 2i + 1, 2i + 2; complete tree ke liye best. Linked mein n + 1 NULL pointers bachte hain; threaded tree unhe inorder successor ki taraf thread bana deta hai.' },
    { t: 'check', id: 's3c', q: { type: 'mcq', q: 'How many distinct binary search trees can be formed with 4 distinct keys?', options: ['14', '24', '16', '5'], answer: 0, explain: 'C₄ = 8! ÷ (5! × 4!) = 70 ÷ 5 = 14.' } }
  ] },
  { id: 's4', title: '4. Tree traversals', level: 1, blocks: [
    { t: 'p', text: 'To **traverse** a tree is to visit every node exactly once. A list has one natural order; a binary tree has several. The three **depth-first** orders differ only in **when the root is visited** compared with its two subtrees. **Preorder** visits the root first, then the left subtree, then the right subtree (**N L R**). **Inorder** visits the left subtree, then the root, then the right subtree (**L N R**). **Postorder** visits the left subtree, then the right subtree, then the root last (**L R N**). The **breadth-first** order, called **level order**, visits level 0, then level 1 from left to right, and so on.' },
    { t: 'svg', title: 'Four traversals of one tree', svg: travSvg, caption: 'Pre, in and post say where the root goes: first, middle or last.' },
    { t: 'steps', title: 'Recursive inorder traversal', items: ['inorder(node): if node is NULL, return.', 'inorder(node → left).', 'Visit node (print its data).', 'inorder(node → right).', 'For preorder move the visit before both calls; for postorder move it after both calls.'] },
    { t: 'example', n: '4.1', level: 1, title: 'Traversals of a seven-node tree',
      engine: { fn: 'treeBuild', args: [['D', 'B', 'E', 'A', 'F', 'C', 'G'], ['A', 'B', 'D', 'E', 'C', 'F', 'G'], 'pre'], expect: { post: ['D', 'E', 'B', 'F', 'G', 'C', 'A'], level: ['A', 'B', 'C', 'D', 'E', 'F', 'G'] } },
      problem: 'For the tree in the diagram (A with children B and C; B with D and E; C with F and G), write the postorder and level order.',
      steps: ['Postorder of B’s subtree: D, E, then B.', 'Postorder of C’s subtree: F, G, then C.', 'Then the root: D E B F G C A.', 'Level order: A; then B, C; then D, E, F, G.'],
      answer: 'Postorder D E B F G C A; level order A B C D E F G', verify: 'The root is last in postorder and first in level order ✓.' },
    { t: 'example', n: '4.2', level: 2, title: 'Traversals of a binary search tree',
      engine: { fn: 'bst', args: [[50, 30, 70, 20, 40, 60, 80]], expect: { pre: [50, 30, 20, 40, 70, 60, 80], in: [20, 30, 40, 50, 60, 70, 80], post: [20, 40, 30, 60, 80, 70, 50] } },
      problem: 'Insert 50, 30, 70, 20, 40, 60, 80 into an empty BST. Write its preorder, inorder and postorder.',
      steps: ['The tree: 50 at the root, 30 and 70 below it, 20 and 40 under 30, 60 and 80 under 70.', 'Preorder (N L R): 50, 30, 20, 40, 70, 60, 80.', 'Inorder (L N R): 20, 30, 40, 50, 60, 70, 80.', 'Postorder (L R N): 20, 40, 30, 60, 80, 70, 50.'],
      answer: 'Pre 50 30 20 40 70 60 80; in 20 30 40 50 60 70 80; post 20 40 30 60 80 70 50', verify: 'The inorder of a BST is always sorted ✓.' },
    { t: 'p', text: 'Recursion uses the system stack. **Without recursion**, inorder uses an explicit stack: go left as far as possible pushing each node; when you cannot go left, pop a node, visit it, and move to its right child; stop when both the stack is empty and the current pointer is NULL. **Level order uses a queue**: put the root in; repeatedly take the front node out, visit it, and add its left and right children to the back. Every traversal visits each node once, so each takes **Θ(n) time**. Extra space is O(h) for the depth-first orders (the stack holds one path) and up to O(n) for level order (the queue can hold a whole level).' },
    { t: 'steps', title: 'Quick hand method for any traversal', items: ['Draw a line around the tree starting left of the root, hugging every node, and come back to the root (an Euler tour).', 'Preorder: list each node when you pass its left side.', 'Inorder: list each node when you pass underneath it.', 'Postorder: list each node when you pass its right side.'] },
    { t: 'table', title: 'Which traversal is used for what', head: ['Traversal', 'Order', 'Typical use'], rows: [['Preorder', 'root, left, right', 'copy a tree, print a folder listing, prefix of an expression tree'], ['Inorder', 'left, root, right', 'sorted output of a BST, infix of an expression tree'], ['Postorder', 'left, right, root', 'delete or free a tree, folder sizes, evaluate an expression tree'], ['Level order', 'level by level', 'shortest path in unweighted trees, print by levels, check completeness']] },
    { t: 'callout', kind: 'analogy', text: 'Reading a book: preorder is reading the chapter title before its sections; postorder is a teacher who marks all the sections first and only then writes the chapter grade; level order is reading all chapter titles first, then all section titles.' },
    { t: 'callout', kind: 'warn', text: 'In inorder, the left subtree must be completely finished before the root. Students often write a node too early. Do one subtree at a time and finish it.' },
    { t: 'callout', kind: 'tip', text: 'The first node of preorder and the last node of postorder are always the root. The first node of inorder is the leftmost node, found by following left links from the root.' },
    { t: 'hinglish', text: 'Preorder = root, left, right. Inorder = left, root, right. Postorder = left, right, root. Level order = level by level, queue se. BST ka inorder hamesha sorted aata hai. Har traversal Θ(n) time leta hai.' },
    { t: 'check', id: 's4c', q: { type: 'mcq', q: 'Which traversal of a binary search tree prints its keys in ascending order?', options: ['Preorder', 'Inorder', 'Postorder', 'Level order'], answer: 1, explain: 'Inorder visits the smaller left subtree, then the node, then the larger right subtree.' } }
  ] },
  { id: 's5', title: '5. Rebuilding a tree from two traversals', level: 3, blocks: [
    { t: 'p', text: 'One traversal alone does not fix a tree: many different trees have the inorder D B E A F C G. But **inorder together with preorder** (or **inorder together with postorder**) fixes exactly one binary tree, provided all keys are distinct. The reason: preorder (or postorder) tells you **which node is the root**, and inorder then tells you **which nodes are on its left and which on its right**. Repeat on each side.' },
    { t: 'steps', title: 'Inorder + preorder → tree', items: ['The first key of preorder is the root.', 'Find the root in inorder. Keys to its left form the left subtree; keys to its right form the right subtree.', 'The next keys of preorder (as many as the left subtree has) are the left subtree’s preorder; the rest are the right subtree’s preorder.', 'Repeat on the left part and on the right part until each part is a single node or empty.', 'With postorder instead: the root is the last key, and you take the right subtree first when working backwards.'] },
    { t: 'example', n: '5.1', level: 2, title: 'From inorder and preorder',
      engine: { fn: 'treeBuild', args: [['D', 'B', 'H', 'E', 'A', 'I', 'F', 'J', 'C', 'G'], ['A', 'B', 'D', 'E', 'H', 'C', 'F', 'I', 'J', 'G'], 'pre'], expect: { post: ['D', 'H', 'E', 'B', 'I', 'J', 'F', 'G', 'C', 'A'], height: 3 } },
      problem: 'Inorder: D B H E A I F J C G. Preorder: A B D E H C F I J G. Draw the tree and write its postorder.',
      steps: ['Root = A. Inorder left of A: D B H E; right of A: I F J C G.', 'Left part: next in preorder is B. In D B H E, D is left of B and H E is right. Preorder of that right part is E H, so E is its root with H as left child.', 'Right part: next in preorder is C. In I F J C G, I F J is left of C and G is right. Preorder of I F J is F I J: F is the root with I left and J right.', 'Postorder: D, H E, B, then I J F, G, C, then A.'],
      answer: 'Postorder D H E B I J F G C A; the tree has height 3', verify: 'The deepest nodes H, I and J sit at level 3 ✓.' },
    { t: 'example', n: '5.2', level: 3, title: 'From inorder and postorder',
      engine: { fn: 'treeBuild', args: [['4', '2', '5', '1', '6', '7', '3', '8'], ['4', '5', '2', '6', '7', '8', '3', '1'], 'post'], expect: { pre: ['1', '2', '4', '5', '3', '7', '6', '8'], level: ['1', '2', '3', '4', '5', '7', '8', '6'] } },
      problem: 'Inorder: 4 2 5 1 6 7 3 8. Postorder: 4 5 2 6 7 8 3 1. Find the preorder and the level order.',
      steps: ['Root = last of postorder = 1. Left inorder 4 2 5; right inorder 6 7 3 8.', 'Left: postorder 4 5 2, root 2 with children 4 and 5.', 'Right: postorder 6 7 8 3, root 3. Inorder 6 7 | 3 | 8: left part 6 7, right part 8.', 'Left part of 3: postorder 6 7, root 7, and 6 is left of 7 in inorder, so 6 is 7’s left child.', 'Preorder: 1 2 4 5 3 7 6 8. Level order: 1; 2 3; 4 5 7 8; 6.'],
      answer: 'Preorder 1 2 4 5 3 7 6 8; level order 1 2 3 4 5 7 8 6', verify: 'Rebuilding again from the new preorder and the same inorder gives the same tree ✓.' },
    { t: 'example', n: '5.3', level: 2, title: 'A small one to practise',
      engine: { fn: 'treeBuild', args: [['B', 'D', 'A', 'E', 'C', 'F'], ['D', 'B', 'E', 'F', 'C', 'A'], 'post'], expect: { pre: ['A', 'B', 'D', 'C', 'E', 'F'] } },
      problem: 'Inorder B D A E C F, postorder D B E F C A. Find the preorder.',
      steps: ['Root A. Left: B D; right: E C F.', 'Left postorder D B: root B, and D is right of B in inorder, so D is B’s right child.', 'Right postorder E F C: root C with E on the left and F on the right.', 'Preorder: A B D C E F.'],
      answer: 'A B D C E F', verify: 'Postorder of the rebuilt tree is D B E F C A, as given ✓.' },
    { t: 'p', text: '**Preorder and postorder together do not always fix a tree.** For a root A with one child B, the preorder is A B and the postorder is B A whether B is the left or the right child. They do fix the tree when it is a **full** binary tree (every node has 0 or 2 children), because then there is no left-or-right doubt. Also, a **BST** can be rebuilt from its preorder (or postorder) alone, because its inorder is simply the sorted keys.' },
    { t: 'callout', kind: 'analogy', text: 'Preorder is the list of team captains announced first; inorder is the photo with every team member standing in left-to-right order. Knowing who the captain is and where they stand in the photo tells you who is on their left side and who is on their right.' },
    { t: 'callout', kind: 'warn', text: 'With postorder, the root is the last key, and when you work backwards through postorder the right subtree comes before the left subtree. Taking left first gives a wrong tree.' },
    { t: 'callout', kind: 'tip', text: 'Check your answer by writing the given traversal of the tree you drew. If it matches, the tree is right.' },
    { t: 'hinglish', text: 'Inorder + preorder (ya inorder + postorder) se ek hi tree banta hai. Preorder ka pehla (ya postorder ka aakhri) root hai; inorder mein root ke left wale left subtree, right wale right subtree. Preorder + postorder se sirf full binary tree pakka banta hai.' },
    { t: 'check', id: 's5c', q: { type: 'mcq', q: 'Which pair of traversals is NOT always enough to rebuild a binary tree with distinct keys?', options: ['Inorder and preorder', 'Inorder and postorder', 'Preorder and postorder', 'Inorder and level order'], answer: 2, explain: 'Without inorder, a single child cannot be placed on the left or right.' } }
  ] },
  { id: 's6', title: '6. Expression trees', level: 2, blocks: [
    { t: 'p', text: 'An arithmetic expression made of binary operators is naturally a binary tree. In an **expression tree** every **leaf is an operand** (a number or a variable) and every **internal node is an operator** whose left and right subtrees are its two operands. Operators that are applied later sit higher; the operator applied last is the root. Brackets are not needed in the tree, because the shape already shows what is done first.' },
    { t: 'p', text: 'The three traversals of an expression tree give the three ways of writing the expression. **Preorder gives prefix (Polish) notation**, **postorder gives postfix (reverse Polish) notation**, and **inorder gives infix**, but inorder loses the brackets, so a fully bracketed infix is written by putting brackets around every operator node. Evaluating the tree is a **postorder** job: evaluate the left subtree, evaluate the right subtree, then apply the operator at the root.' },
    { t: 'steps', title: 'Building an expression tree from postfix with a stack', items: ['Read the postfix expression from left to right.', 'Operand: make a one-node tree and push it.', 'Operator: pop the top tree (right operand), pop the next tree (left operand), make a new node with the operator and these two subtrees, and push it.', 'At the end, the one tree left on the stack is the expression tree.', 'To start from infix, first convert to postfix (DS.3) using the usual precedence: ^ highest and right-to-left; * and / next; + and − lowest, left-to-right.'] },
    { t: 'example', n: '6.1', level: 1, title: 'Tree of (a + b) * (c − d)',
      engine: { fn: 'exprTree', args: ['(a+b)*(c-d)'], expect: { prefix: '* + a b - c d', postfix: 'a b + c d - *', height: 2 } },
      problem: 'Draw the expression tree of (a + b) * (c − d) and write its prefix and postfix forms.',
      steps: ['The * is applied last, so it is the root.', 'Its left subtree is + with leaves a and b; its right subtree is − with leaves c and d.', 'Preorder: * + a b − c d.', 'Postorder: a b + c d − *.'],
      answer: 'Prefix * + a b − c d; postfix a b + c d − *', verify: 'The tree has 3 operators and 4 operands: 7 nodes and height 2 ✓.' },
    { t: 'example', n: '6.2', level: 2, title: 'Precedence decides the shape',
      engine: { fn: 'exprTree', args: ['(a+b)*c-d/e'], expect: { prefix: '- * + a b c / d e', postfix: 'a b + c * d e / -', infix: '(((a + b) * c) - (d / e))' } },
      problem: 'Build the tree for (a + b) * c − d / e. Give its prefix, postfix and fully bracketed infix.',
      steps: ['* and / are done before −, so − (the last operator) is the root.', 'Left of −: (a + b) * c, a * node whose left child is the + node.', 'Right of −: d / e.', 'Preorder: − * + a b c / d e. Postorder: a b + c * d e / −.'],
      answer: 'Prefix − * + a b c / d e; postfix a b + c * d e / −; infix (((a + b) * c) − (d / e))', verify: 'Postorder of the tree equals the postfix found with the operator stack ✓.' },
    { t: 'example', n: '6.3', level: 2, title: 'Evaluating an expression tree',
      engine: { fn: 'exprTree', args: ['(5+3)*(8-2)/4'], expect: { postfix: '5 3 + 8 2 - * 4 /', value: 12 } },
      problem: 'Evaluate (5 + 3) * (8 − 2) / 4 using its expression tree.',
      steps: ['* and / have equal precedence and go left to right, so / is the root with left subtree (5 + 3) * (8 − 2) and right leaf 4.', 'Postorder evaluation: 5 + 3 = 8; 8 − 2 = 6; 8 × 6 = 48; 48 ÷ 4 = 12.'],
      answer: '12', verify: 'Postfix 5 3 + 8 2 − * 4 / evaluated with a stack also gives 12 ✓.' },
    { t: 'example', n: '6.4', level: 3, title: 'Power is right-associative',
      engine: { fn: 'exprTree', args: ['2^3^2'], expect: { prefix: '^ 2 ^ 3 2', value: 512 } },
      problem: 'Build the tree of 2 ^ 3 ^ 2 and evaluate it.',
      steps: ['^ groups right to left: 2 ^ (3 ^ 2).', 'Root ^ with left leaf 2 and right subtree 3 ^ 2.', '3² = 9, then 2⁹ = 512.'],
      answer: '512 (the root’s right child is the inner ^)', verify: 'Grouping left to right would give (2³)² = 64, which is wrong ✓.' },
    { t: 'callout', kind: 'analogy', text: 'An expression tree is like the order of jobs on a building site: the foundation work (deep nodes) must finish before the roof (the root). Postorder is the site manager’s order: finish both supporting jobs, then the job that sits on them.' },
    { t: 'callout', kind: 'warn', text: 'When you pop for an operator, the first tree popped is the RIGHT operand. Swapping them changes a − b into b − a and a / b into b / a.' },
    { t: 'callout', kind: 'tip', text: 'Leaves = operands and internal nodes = operators. With only binary operators the tree is full, so operands = operators + 1.' },
    { t: 'hinglish', text: 'Expression tree mein leaves operands aur andar ke nodes operators. Jo operator sabse baad mein lagta hai woh root. Preorder = prefix, postorder = postfix, inorder = infix (brackets ke saath). Evaluate karna postorder se hota hai.' },
    { t: 'check', id: 's6c', q: { type: 'mcq', q: 'The postorder traversal of an expression tree gives the expression in:', options: ['prefix form', 'infix form', 'postfix form', 'none of these'], answer: 2, explain: 'Left operand, right operand, then the operator: postfix.' } }
  ] },
  { id: 's7', title: '7. Binary search trees: search and insert', level: 1, blocks: [
    { t: 'p', text: 'A **binary search tree (BST)** is a binary tree with an ordering rule at every node: **every key in the left subtree is smaller than the node’s key, and every key in the right subtree is larger**. (Duplicates are usually not allowed, or are sent consistently to one side.) The rule must hold for the whole subtree, not just the two children. Because of it, the **inorder traversal of a BST is always sorted**, and searching is like binary search: each comparison throws away one whole subtree.' },
    { t: 'svg', title: 'Searching a BST', svg: bstSvg, caption: 'Each comparison chooses one side; the search follows a single path from the root.' },
    { t: 'steps', title: 'Search and insert in a BST', items: ['Search(key): start at the root.', 'If the node is NULL, the key is not present.', 'If key = node key, found. If key < node key, go to the left child; otherwise go to the right child. Repeat.', 'Insert(key): search for the key; the search ends at a NULL link. Put the new node there. A new key always becomes a leaf.'] },
    { t: 'example', n: '7.1', level: 1, title: 'Building a BST from a list',
      engine: { fn: 'bstDelete', args: [[45, 15, 79, 90, 10, 55, 12, 20, 50], []], expect: { pre: [45, 15, 10, 12, 20, 79, 55, 50, 90], height: 3, leaves: 4 } },
      problem: 'Insert 45, 15, 79, 90, 10, 55, 12, 20, 50 into an empty BST. Give the preorder, the height and the number of leaves.',
      steps: ['45 is the root. 15 < 45 → left. 79 > 45 → right. 90 > 45, > 79 → right of 79.', '10 < 45, < 15 → left of 15. 55 > 45, < 79 → left of 79.', '12 < 45, < 15, > 10 → right of 10. 20 < 45, > 15 → right of 15. 50 > 45, < 79, < 55 → left of 55.', 'Preorder: 45 15 10 12 20 79 55 50 90. Longest path 45–15–10–12 (or 45–79–55–50): height 3. Leaves: 12, 20, 50, 90.'],
      answer: 'Preorder 45 15 10 12 20 79 55 50 90; height 3; 4 leaves', verify: 'Inorder is 10 12 15 20 45 50 55 79 90, which is sorted ✓.' },
    { t: 'example', n: '7.2', level: 1, title: 'Counting comparisons in a search',
      engine: { fn: 'bstSearch', args: [[45, 15, 79, 90, 10, 55, 12, 20, 50], 12], expect: { found: true, path: [45, 15, 10, 12], comparisons: 4 } },
      problem: 'In the BST of Example 7.1, how many key comparisons does a search for 12 make?',
      steps: ['12 < 45 → left to 15.', '12 < 15 → left to 10.', '12 > 10 → right to 12.', '12 = 12 → found.'],
      answer: '4 comparisons (path 45, 15, 10, 12)', verify: '12 is at depth 3, and a key at depth d needs d + 1 comparisons ✓.' },
    { t: 'example', n: '7.3', level: 2, title: 'An unsuccessful search',
      engine: { fn: 'bstSearch', args: [[50, 30, 70, 20, 40, 60, 80], 65], expect: { found: false, path: [50, 70, 60], comparisons: 3 } },
      problem: 'In the BST of the diagram (50, 30, 70, 20, 40, 60, 80), search for 65.',
      steps: ['65 > 50 → right to 70.', '65 < 70 → left to 60.', '65 > 60 → right child of 60 is NULL.'],
      answer: 'Not found after 3 comparisons; 65 would be inserted as the right child of 60', verify: 'An unsuccessful search ends where the key would be inserted ✓.' },
    { t: 'p', text: '**Cost.** Search and insert follow one root-to-leaf path, so they take **O(h)** time, where h is the height. How big is h? It depends entirely on the **order of insertion**. Random orders give trees of height about 2 ln n ≈ 1.39 log₂ n on average, so **O(log n)**. But inserting keys in sorted order makes every new key the right child of the previous one: the tree becomes a **skewed chain of height n − 1**, and search becomes **O(n)**, no better than a linked list. This worst case is the reason balanced trees (AVL, red-black, B-trees) exist.' },
    { t: 'example', n: '7.4', level: 2, title: 'Sorted input makes a skewed tree',
      engine: { fn: 'bstDelete', args: [[10, 20, 30, 40, 50], []], expect: { height: 4, leaves: 1, pre: [10, 20, 30, 40, 50] } },
      problem: 'Insert 10, 20, 30, 40, 50 in this order. What is the height, and how many comparisons does searching for 50 take?',
      steps: ['Each key is larger than all before it, so it goes right every time: a chain.', 'Height = 5 − 1 = 4; only one leaf (50).', 'Searching for 50 compares with all 5 keys.'],
      answer: 'Height 4; 5 comparisons for 50', verify: 'Inserting 30, 20, 40, 10, 50 instead would give height 2 ✓.' },
    { t: 'table', title: 'Other BST operations', head: ['Operation', 'How', 'Time'], rows: [['Minimum', 'follow left links from the root to the end', 'O(h)'], ['Maximum', 'follow right links to the end', 'O(h)'], ['Inorder successor of x', 'if x has a right subtree: its leftmost node; else the nearest ancestor whose left subtree holds x', 'O(h)'], ['Sorted output', 'inorder traversal', 'Θ(n)'], ['Range query a … b', 'inorder, skipping subtrees outside the range', 'O(h + number reported)']] },
    { t: 'callout', kind: 'analogy', text: 'A BST is the game of “guess my number” played on a map: each answer of “smaller” or “larger” sends you down one road and closes the other forever.' },
    { t: 'callout', kind: 'warn', text: 'Checking only each node against its two children is not enough. In a tree with 50 at the root, a key 55 placed as the right child of 30 (in the left subtree) breaks the BST rule even though 55 > 30.' },
    { t: 'callout', kind: 'tip', text: 'The shape of a BST depends on insertion order, but its inorder never does: it is always the keys in sorted order.' },
    { t: 'hinglish', text: 'BST mein har node ke left subtree mein chhote aur right subtree mein bade keys. Search aur insert ek hi path par chalte hain: O(h). Random order se h ≈ log n, lekin sorted order se chain banti hai aur h = n − 1, yaani O(n). Naya key hamesha leaf banta hai.' },
    { t: 'check', id: 's7c', q: { type: 'mcq', q: 'The worst-case time to search a BST with n nodes (no balancing) is:', options: ['O(1)', 'O(log n)', 'O(n)', 'O(n log n)'], answer: 2, explain: 'A skewed BST has height n − 1.' } }
  ] },
  { id: 's8', title: '8. Deleting from a binary search tree', level: 2, blocks: [
    { t: 'p', text: 'Deleting must keep the BST rule. First search for the key. Then there are **three cases**, depending on how many children the node has. A **leaf** is simply removed. A node with **one child** is removed and its only child takes its place (the child’s whole subtree moves up one level). A node with **two children** cannot just be removed, because two subtrees would need one parent link. Instead, its key is **replaced by its inorder successor** (the smallest key in its right subtree) or by its **inorder predecessor** (the largest key in its left subtree), and that successor or predecessor node, which has at most one child, is deleted instead.' },
    { t: 'steps', title: 'Delete(key) from a BST', items: ['Search for the node holding key. If it is not found, stop.', 'Case 1, no children: set the parent’s link to NULL.', 'Case 2, one child: set the parent’s link to that child.', 'Case 3, two children: find the inorder successor s (go right once, then left as far as possible). Copy s’s key into the node. Delete s from the right subtree; s has no left child, so this is case 1 or 2.', 'Using the inorder predecessor instead (go left once, then right as far as possible) is equally correct; the question will say which, and the successor is the usual default.'] },
    { t: 'example', n: '8.1', level: 1, title: 'Deleting a leaf',
      engine: { fn: 'bstDelete', args: [[50, 30, 70, 20, 40, 60, 80], [20]], expect: { pre: [50, 30, 40, 70, 60, 80], in: [30, 40, 50, 60, 70, 80] } },
      problem: 'From the BST 50, 30, 70, 20, 40, 60, 80, delete 20. Give the preorder.',
      steps: ['20 is a leaf (left child of 30).', 'Set 30’s left link to NULL.', 'Preorder: 50 30 40 70 60 80.'],
      answer: '50 30 40 70 60 80', verify: 'Inorder is still sorted: 30 40 50 60 70 80 ✓.' },
    { t: 'example', n: '8.2', level: 2, title: 'Deleting the root with two children',
      engine: { fn: 'bstDelete', args: [[50, 30, 70, 20, 40, 60, 80], [50]], expect: { pre: [60, 30, 20, 40, 70, 80], level: [60, 30, 70, 20, 40, 80] } },
      problem: 'In the same BST, delete 50 using the inorder successor. Give the new preorder.',
      steps: ['50 has two children. Its inorder successor is the leftmost node of the right subtree: go to 70, then left to 60; 60 has no left child.', 'Copy 60 into the root.', 'Delete the old 60 from the right subtree; it is a leaf.', 'Preorder: 60 30 20 40 70 80.'],
      answer: '60 30 20 40 70 80', verify: '60 is larger than everything on the left and smaller than everything on the right ✓.' },
    { t: 'example', n: '8.3', level: 2, title: 'The same deletion with the predecessor',
      engine: { fn: 'bstDelete', args: [[50, 30, 70, 20, 40, 60, 80], [50], 'pred'], expect: { pre: [40, 30, 20, 70, 60, 80] } },
      problem: 'Delete 50 using the inorder predecessor instead.',
      steps: ['The predecessor is the rightmost node of the left subtree: 30, then right to 40.', 'Copy 40 to the root and delete the old 40 (a leaf).', 'Preorder: 40 30 20 70 60 80.'],
      answer: '40 30 20 70 60 80', verify: 'Both answers are valid BSTs; only the method differs ✓.' },
    { t: 'example', n: '8.4', level: 3, title: 'When the successor has a child',
      engine: { fn: 'bstDelete', args: [[50, 30, 70, 20, 40, 60, 80, 65], [70]], expect: { pre: [50, 30, 20, 40, 80, 60, 65], level: [50, 30, 80, 20, 40, 60, 65] } },
      problem: 'Insert 50, 30, 70, 20, 40, 60, 80, 65, then delete 70 (successor method). Give the preorder.',
      steps: ['65 went to the right of 60. 70 has two children (60 and 80).', 'Successor of 70: go right to 80, then left as far as possible; 80 has no left child, so the successor is 80.', 'Copy 80 into 70’s place and delete the old 80, a leaf.', 'The node now holding 80 keeps 60 (with its child 65) on its left. Preorder: 50 30 20 40 80 60 65.'],
      answer: '50 30 20 40 80 60 65', verify: 'Inorder 20 30 40 50 60 65 80 is sorted ✓.' },
    { t: 'p', text: 'Deletion, like search and insertion, walks one path down and costs **O(h)**: O(log n) in a balanced tree and O(n) in a skewed one. A long series of deletions that always uses the successor slowly pushes the tree to lean left; some implementations alternate between successor and predecessor to avoid this. Balanced trees avoid the problem completely by fixing the height after every change.' },
    { t: 'callout', kind: 'analogy', text: 'Deleting a node with two children is like a manager leaving an office. The team is not split up; instead the most junior person of the senior side (the successor) is promoted into the manager’s chair, and that person’s small team closes the gap they left.' },
    { t: 'callout', kind: 'warn', text: 'The successor of a node with a right subtree is NOT simply its right child; it is the LEFTMOST node of the right subtree. In Example 8.2 the successor of 50 is 60, not 70.' },
    { t: 'callout', kind: 'tip', text: 'The inorder successor never has a left child, and the inorder predecessor never has a right child. That is why deleting it is always case 1 or case 2.' },
    { t: 'hinglish', text: 'BST se delete ke teen case: leaf ho to seedha hatao; ek bachcha ho to bachche ko upar le aao; do bachche hon to inorder successor (right subtree ka sabse chhota) se key badlo aur us successor ko hatao. Predecessor (left subtree ka sabse bada) bhi chalta hai. Time O(h).' },
    { t: 'check', id: 's8c', q: { type: 'mcq', q: 'In a BST, the inorder successor of a node that has a right subtree is:', options: ['its right child', 'the leftmost node of its right subtree', 'its parent', 'the rightmost node of its left subtree'], answer: 1, explain: 'The smallest key larger than the node is the leftmost node on its right side.' } }
  ] },
  { id: 's9', title: '9. AVL trees and the four rotations', level: 2, blocks: [
    { t: 'p', text: 'An **AVL tree** (Adelson-Velsky and Landis, 1962) is a BST that keeps itself balanced. For every node it stores or computes the **balance factor = height(left subtree) − height(right subtree)**, and it requires the balance factor of **every** node to be −1, 0 or +1. (An empty subtree has height −1, so a leaf has balance 0.) After an insertion or deletion, some node on the path back to the root may reach +2 or −2. The tree is then repaired by one or two **rotations**, which change a few links but keep the BST order and the inorder sequence exactly the same.' },
    { t: 'svg', title: 'LL and LR cases', svg: rotSvg, caption: 'A single right rotation fixes LL; LR needs a left rotation at the child first, then a right rotation at the unbalanced node.' },
    { t: 'table', title: 'The four cases (after inserting into the subtree named)', head: ['Case', 'Where the new key went', 'Balance of the unbalanced node z', 'Fix'], rows: [['LL', 'left subtree of z’s left child', '+2 (child +1)', 'single right rotation at z'], ['RR', 'right subtree of z’s right child', '−2 (child −1)', 'single left rotation at z'], ['LR', 'right subtree of z’s left child', '+2 (child −1)', 'left rotation at the child, then right rotation at z'], ['RL', 'left subtree of z’s right child', '−2 (child +1)', 'right rotation at the child, then left rotation at z']] },
    { t: 'steps', title: 'Inserting into an AVL tree', items: ['Insert the key as in an ordinary BST (it becomes a leaf).', 'Walk back up towards the root, updating heights and balance factors.', 'Stop at the FIRST node z whose balance is +2 or −2 (the lowest unbalanced ancestor).', 'Name the case by the first two steps from z towards the new key (L or R, then L or R) and apply the matching rotation.', 'After one fix during insertion, the subtree has its old height again, so no node above needs fixing.'] },
    { t: 'example', n: '9.1', level: 1, title: 'The LL case',
      engine: { fn: 'bst', args: [[30, 20, 10], true], expect: { pre: [20, 10, 30] } },
      problem: 'Insert 30, 20, 10 into an empty AVL tree.',
      steps: ['After 30 and 20 the tree is fine (30 has balance +1).', 'Inserting 10 goes left of 20, which is left of 30. Node 30: left height 1, right height −1, balance +2.', 'Path from 30 to 10 is Left, Left: LL case. Rotate right at 30: 20 becomes the root with children 10 and 30.'],
      answer: 'Root 20, children 10 and 30 (preorder 20 10 30)', verify: 'Inorder is still 10 20 30 ✓.' },
    { t: 'example', n: '9.2', level: 2, title: 'The LR case',
      engine: { fn: 'bst', args: [[30, 10, 20], true], expect: { pre: [20, 10, 30] } },
      problem: 'Insert 30, 10, 20 into an empty AVL tree.',
      steps: ['10 goes left of 30; 20 goes right of 10.', 'Node 30 has balance +2; the path to 20 is Left then Right: LR case.', 'First rotate left at 10 (20 moves up above 10), giving an LL shape; then rotate right at 30.'],
      answer: 'Root 20, children 10 and 30', verify: 'The middle key of the three always ends at the top ✓.' },
    { t: 'example', n: '9.3', level: 2, title: 'The RL case',
      engine: { fn: 'bst', args: [[10, 30, 20], true], expect: { pre: [20, 10, 30] } },
      problem: 'Insert 10, 30, 20 into an empty AVL tree.',
      steps: ['30 goes right of 10; 20 goes left of 30.', 'Node 10 has balance −2; the path is Right then Left: RL case.', 'Rotate right at 30, then left at 10.'],
      answer: 'Root 20, children 10 and 30', verify: 'RL is the mirror image of LR ✓.' },
    { t: 'example', n: '9.4', level: 3, title: 'A longer insertion sequence',
      engine: { fn: 'bst', args: [[10, 20, 30, 40, 50, 25], true], expect: { pre: [30, 20, 10, 25, 40, 50], in: [10, 20, 25, 30, 40, 50] } },
      problem: 'Insert 10, 20, 30, 40, 50, 25 into an empty AVL tree. Name each rotation and give the final preorder.',
      steps: ['Insert 30: node 10 has balance −2, path R R → left rotation at 10. Tree: 20 (10, 30).', 'Insert 40: fine. Insert 50: node 30 has balance −2, path R R → left rotation at 30. Tree: 20 (10, 40 (30, 50)).', 'Insert 25: it goes 20 → 40 → 30 → left of 30. Node 20 has balance −2; path from 20 is Right (to 40) then Left (to 30): RL case.', 'Right rotation at 40 (30 moves up), then left rotation at 20. 30 becomes the root: 30 (20 (10, 25), 40 (—, 50)).'],
      answer: 'Rotations RR, RR, RL; preorder 30 20 10 25 40 50', verify: 'Every balance factor is now −1, 0 or +1, and the inorder is sorted ✓.' },
    { t: 'example', n: '9.5', level: 2, title: 'Sorted input stays balanced',
      engine: { fn: 'bst', args: [[1, 2, 3, 4, 5, 6, 7], true], expect: { pre: [4, 2, 1, 3, 6, 5, 7] } },
      problem: 'Insert 1, 2, 3, 4, 5, 6, 7 into an AVL tree. What is the final tree?',
      steps: ['Each time the right side gets two deeper than the left, an RR rotation is done (after 3, 5, 6 and 7: four rotations).', 'The final tree is the perfect tree 4 (2 (1, 3), 6 (5, 7)).'],
      answer: 'Preorder 4 2 1 3 6 5 7, a perfect tree of height 2', verify: 'An ordinary BST would have made a chain of height 6 from the same input ✓.' },
    { t: 'p', text: '**Deletion** in an AVL tree first deletes as in a BST, then walks back up and fixes every unbalanced node on the way. Unlike insertion, one fix can lower the subtree’s height, so further rotations may be needed higher up: deletion can need **O(log n) rotations**, while insertion needs **at most one** (single or double). Each rotation is O(1), so search, insert and delete are all **O(log n) in the worst case**.' },
    { t: 'callout', kind: 'analogy', text: 'A rotation is like a see-saw with too many children on one side: you move the pivot one seat along. Nobody changes their left-to-right order in the line; only who is standing higher changes.' },
    { t: 'callout', kind: 'warn', text: 'Name the case from the UNBALANCED node down towards the new key, not from the new key upwards. And use the lowest unbalanced ancestor, not the root.' },
    { t: 'callout', kind: 'tip', text: 'Quick fix for a three-node zig-zag (LR or RL): the middle value of the three keys becomes the parent of the other two.' },
    { t: 'hinglish', text: 'AVL tree mein har node ka balance factor (left height − right height) −1, 0 ya +1 hona chahiye. Insert ke baad sabse neeche wala unbalanced node dhoondo, raaste ke pehle do kadam se case batao: LL → right rotation, RR → left rotation, LR → pehle left phir right, RL → pehle right phir left. Insert mein ek hi fix kaafi hai.' },
    { t: 'check', id: 's9c', q: { type: 'mcq', q: 'Keys 30, 10, 20 are inserted into an empty AVL tree. Which rotation is needed?', options: ['single right (LL)', 'single left (RR)', 'left-right (LR)', 'right-left (RL)'], answer: 2, explain: '20 is in the right subtree of 30’s left child: LR.' } }
  ] },
  { id: 's10', title: '10. AVL height bounds', level: 3, blocks: [
    { t: 'p', text: 'Why is an AVL tree guaranteed to be shallow? Turn the question around: **what is the smallest number of nodes N(h) an AVL tree of height h can have?** (Height in edges here: a single node has height 0.) The sparsest AVL tree of height h has a root, one subtree of height h − 1 (it must, to reach height h) and the other subtree as small as allowed, which is height h − 2. Each subtree is itself as sparse as possible. So' },
    { t: 'formula', name: 'Minimum nodes in an AVL tree of height h', html: 'N(h) = N(h − 1) + N(h − 2) + 1, &nbsp; N(0) = 1, &nbsp; N(1) = 2', vars: [['h', 'height in edges'], ['N(h)', 'fewest nodes possible']] },
    { t: 'p', text: 'This gives 1, 2, 4, 7, 12, 20, 33, 54, … and N(h) = F(h + 3) − 1, where F is the Fibonacci sequence (F(1) = F(2) = 1). Because Fibonacci numbers grow like φʰ with φ ≈ 1.618, the height of an AVL tree with n nodes is at most about **1.44 log₂(n + 2)**, which is O(log n). The **largest** number of nodes of height h is the perfect tree, 2^(h+1) − 1. So for a given n, the AVL height lies between ⌈log₂(n + 1)⌉ − 1 and the largest h with N(h) ≤ n.' },
    { t: 'example', n: '10.1', level: 2, title: 'Fewest nodes for height 5',
      engine: { fn: 'avlBounds', args: [5], expect: { minNodes: 20, maxNodes: 63, sequence: [1, 2, 4, 7, 12, 20] } },
      problem: 'What is the minimum and maximum number of nodes in an AVL tree of height 5?',
      steps: ['N(0) = 1, N(1) = 2.', 'N(2) = 2 + 1 + 1 = 4; N(3) = 4 + 2 + 1 = 7; N(4) = 7 + 4 + 1 = 12; N(5) = 12 + 7 + 1 = 20.', 'Maximum = perfect tree = 2⁶ − 1 = 63.'],
      answer: 'Minimum 20, maximum 63', verify: 'F(8) − 1 = 21 − 1 = 20 ✓.' },
    { t: 'example', n: '10.2', level: 2, title: 'Tallest AVL tree with 12 nodes',
      engine: { fn: 'avlHeight', args: [12], expect: { maxHeight: 4, minHeight: 3 } },
      problem: 'An AVL tree has 12 nodes. What are its maximum and minimum possible heights?',
      steps: ['Maximum: the largest h with N(h) ≤ 12. N(4) = 12 ≤ 12 but N(5) = 20 > 12, so h = 4.', 'Minimum: a complete tree, ⌈log₂(13)⌉ − 1 = 4 − 1 = 3.'],
      answer: 'Maximum height 4, minimum height 3', verify: 'A tree of height 2 holds at most 7 nodes, so 12 nodes need height at least 3 ✓.' },
    { t: 'example', n: '10.3', level: 3, title: 'Tallest AVL tree with 20 nodes',
      engine: { fn: 'avlHeight', args: [20], expect: { maxHeight: 5, minHeight: 4 } },
      problem: 'What is the maximum height of an AVL tree with 20 nodes? With 19 nodes?',
      steps: ['N(5) = 20 ≤ 20, so a 20-node AVL tree can have height 5.', 'With 19 nodes, N(5) = 20 > 19, so the maximum is 4.'],
      answer: '20 nodes: 5; 19 nodes: 4', verify: 'These “threshold” questions are just a lookup in 1, 2, 4, 7, 12, 20, 33 … ✓.' },
    { t: 'example', n: '10.4', level: 1, title: 'Height 3 needs at least 7 nodes',
      engine: { fn: 'avlBounds', args: [3], expect: { minNodes: 7, maxNodes: 15 } },
      problem: 'How few nodes can an AVL tree of height 3 have?',
      steps: ['N(3) = N(2) + N(1) + 1 = 4 + 2 + 1 = 7.'],
      answer: '7 (and at most 15)', verify: '7 = F(6) − 1 = 8 − 1 ✓.' },
    { t: 'table', title: 'Balanced search trees compared', head: ['Tree', 'Balance rule', 'Worst height', 'Rotations per insert'], rows: [['AVL', 'heights of the two subtrees differ by at most 1', '≈ 1.44 log₂ n', 'at most 1 (single or double)'], ['Red-black', 'no red node has a red child; every root-to-NULL path has the same number of black nodes', '≤ 2 log₂(n + 1)', 'at most 2'], ['B-tree (order m)', 'all leaves on one level; nodes at least half full', '≈ log₍m/2₎ n levels', 'splits instead of rotations']] },
    { t: 'p', text: 'AVL trees are more strictly balanced than **red-black trees**, so searches are a little faster, but they may do more work on updates. Red-black trees are used inside many language libraries (for example C++ std::map and Java TreeMap). For exams, remember the rule, the four rotations, the recurrence N(h) = N(h − 1) + N(h − 2) + 1, and that all operations are O(log n).' },
    { t: 'callout', kind: 'analogy', text: 'The sparsest AVL tree is like a family tree where each parent has one “tall” child and one child exactly one generation shorter. Counting such families gives the Fibonacci numbers.' },
    { t: 'callout', kind: 'warn', text: 'Check how height is defined. In this chapter a single node has height 0 and N(0) = 1. Some books count a single node as height 1; then the sequence starts N(1) = 1, N(2) = 2, and every answer shifts by one.' },
    { t: 'callout', kind: 'tip', text: 'Memorise the first values 1, 2, 4, 7, 12, 20, 33, 54, 88. Each is the sum of the previous two plus one.' },
    { t: 'hinglish', text: 'AVL tree ki height kabhi bahut badi nahi hoti. Height h ke liye kam se kam N(h) = N(h−1) + N(h−2) + 1 nodes chahiye: 1, 2, 4, 7, 12, 20, 33… Isliye height lagbhag 1.44 log₂ n se zyada nahi, yaani O(log n).' },
    { t: 'check', id: 's10c', q: { type: 'mcq', q: 'The minimum number of nodes in an AVL tree of height 4 (single node = height 0) is:', options: ['7', '10', '12', '15'], answer: 2, explain: '1, 2, 4, 7, 12: N(4) = 12.' } }
  ] },
  { id: 's11', title: '11. B-trees', level: 2, blocks: [
    { t: 'p', text: 'Search trees on a **disk** have a different cost model. Reading one block from a disk takes far longer than thousands of comparisons in memory, so the goal is to make the tree **very short and very wide**: each node fills a whole disk block and holds many keys. A **B-tree of order m** (Bayer and McCreight, 1972) is a multiway search tree in which:' },
    { t: 'list', items: ['every node has at most **m children** and at most **m − 1 keys**, kept in sorted order;', 'every node except the root has at least **⌈m/2⌉ children** (so at least ⌈m/2⌉ − 1 keys): nodes stay at least about half full;', 'the root has at least 2 children unless it is a leaf;', 'a node with k keys has k + 1 children, and the keys separate the key ranges of the children;', '**all leaves are on the same level**: the tree is perfectly balanced in height.'] },
    { t: 'svg', title: 'A B-tree of order 5', svg: btreeSvg, caption: 'Each node holds up to 4 keys; all leaves sit on one level.' },
    { t: 'steps', title: 'Inserting into a B-tree of order m', items: ['Search down to the leaf where the key belongs and insert it in sorted position.', 'If the leaf now has m keys (one too many), SPLIT it: the median key moves up into the parent, and the keys to its left and right form two separate nodes.', 'If the parent now overflows, split it in the same way, and so on upwards.', 'If the root splits, a new root is made with the one median key. This is the ONLY way the height grows, so the tree grows at the top and all leaves stay level.', 'For an even m the two middle keys are both “medians”; this chapter moves up the left one, at index ⌊(m − 1)/2⌋. Follow the rule your question gives.'] },
    { t: 'example', n: '11.1', level: 1, title: 'Order 3 with keys 1 to 7',
      engine: { fn: 'btree', args: [[1, 2, 3, 4, 5, 6, 7], 3], expect: { levels: [[[4]], [[2], [6]], [[1], [3], [5], [7]]], splits: 4, nodes: 7 } },
      problem: 'Insert 1, 2, 3, 4, 5, 6, 7 into an empty B-tree of order 3 (at most 2 keys per node). Draw the result.',
      steps: ['1, 2 fit in the root. Inserting 3 gives [1 2 3]: split, 2 moves up. Root [2], leaves [1] [3].', '4 joins [3]: [3 4]. 5 makes [3 4 5]: split, 4 moves up. Root [2 4], leaves [1] [3] [5].', '6 joins [5]: [5 6]. 7 makes [5 6 7]: split, 6 moves up; the root becomes [2 4 6], which overflows: split it, 4 moves up into a new root.', 'Result: root [4]; middle [2] [6]; leaves [1] [3] [5] [7].'],
      answer: '3 levels; 4 splits; root [4]', verify: 'All four leaves are on the same level ✓.' },
    { t: 'example', n: '11.2', level: 3, title: 'The classic order-5 exercise',
      engine: { fn: 'btree', args: [[1, 12, 8, 2, 25, 5, 14, 28, 17, 7, 52, 16, 48, 68, 3, 26, 29, 53, 55, 45], 5], expect: { levels: [[[17]], [[3, 8], [28, 48]], [[1, 2], [5, 7], [12, 14, 16], [25, 26], [29, 45], [52, 53, 55, 68]]], splits: 6, nodes: 9 } },
      problem: 'Insert 1, 12, 8, 2, 25, 5, 14, 28, 17, 7, 52, 16, 48, 68, 3, 26, 29, 53, 55, 45 into an empty B-tree of order 5. Give the final tree.',
      steps: ['Order 5: at most 4 keys per node; a node with 5 keys splits around its 3rd key.', '1 12 8 2 fill the root [1 2 8 12]. 25 gives five keys: split around 8. Root [8], leaves [1 2] [12 25].', '5 → [1 2 5]; 14 → [12 14 25]; 28 → [12 14 25 28]; 17 makes five: split around 17 → root [8 17], leaves [1 2 5] [12 14] [25 28].', '7 → [1 2 5 7]; 52 → [25 28 52]; 16 → [12 14 16]; 48 → [25 28 48 52]; 68 makes five: split around 48 → root [8 17 48], leaves … [25 28] [52 68].', '3 makes [1 2 3 5 7]: split around 3 → root [3 8 17 48]. 26 → [25 26 28]; 29 → [25 26 28 29]; 53, 55 → [52 53 55 68].', '45 makes [25 26 28 29 45]: split around 28 → the root would be [3 8 17 28 48], five keys: split around 17, a new root.'],
      answer: 'Root [17]; level 2: [3 8] [28 48]; leaves [1 2] [5 7] [12 14 16] [25 26] [29 45] [52 53 55 68]', verify: 'Every non-root node has between 2 and 4 keys, and all 6 leaves are on level 3 ✓.' },
    { t: 'example', n: '11.3', level: 2, title: 'How many levels for 1000 keys?',
      engine: { fn: 'btreeBounds', args: [1000, 5], expect: { minLevels: 5, maxLevels: 6, t: 3 } },
      problem: 'A B-tree of order 5 stores 1000 keys. What are the fewest and the most levels it can have?',
      steps: ['Fewest levels: every node full with 4 keys. L levels hold at most 5^L − 1 keys. 5⁴ − 1 = 624 < 1000 and 5⁵ − 1 = 3124 ≥ 1000, so at least 5 levels.', 'Most levels: nodes as empty as allowed. With t = ⌈5/2⌉ = 3, a B-tree of height h (edges) has at least 2t^h − 1 keys, so h ≤ log₃((1000 + 1)/2) = log₃ 500.5 ≈ 5.66, so h ≤ 5, which is 6 levels.'],
      answer: 'Between 5 and 6 levels', verify: 'A perfectly balanced BST would need about 10 levels for 1000 keys ✓.' },
    { t: 'formula', name: 'Height of a B-tree with n keys (minimum degree t = ⌈m/2⌉)', html: 'h ≤ log<sub>t</sub>((n + 1) / 2) &nbsp; and &nbsp; levels ≥ ⌈log<sub>m</sub>(n + 1)⌉', vars: [['m', 'order (maximum children)'], ['t', '⌈m/2⌉, minimum children of a non-root node'], ['h', 'height in edges (levels − 1)']] },
    { t: 'p', text: '**Deletion** from a B-tree keeps nodes at least half full. A key in an internal node is replaced by its predecessor or successor from a leaf. If a leaf drops below the minimum, it first tries to **borrow** a key from a sibling through the parent; if both siblings are at the minimum, it **merges** with a sibling and pulls the separating key down from the parent, which may make the parent underflow in turn. If the root loses its last key, its single child becomes the new root and the height drops by one.' },
    { t: 'callout', kind: 'analogy', text: 'A B-tree is like a library catalogue with a few drawers at the top, each card pointing to a cabinet, each cabinet pointing to a shelf. Three or four look-ups reach any of millions of books, because each look-up chooses among hundreds of options, not two.' },
    { t: 'callout', kind: 'warn', text: 'Order m means at most m CHILDREN, so at most m − 1 keys. Some books define order as the minimum degree t instead. Read the question’s definition before counting.' },
    { t: 'callout', kind: 'tip', text: 'A B-tree grows taller only when the root splits. That is why all leaves are always at the same depth.' },
    { t: 'hinglish', text: 'B-tree disk ke liye banaya gaya: chhota aur chauda. Order m mein har node mein zyada se zyada m − 1 keys aur m bachche; root ke alawa har node kam se kam aadha bhara. Node mein m keys ho jaayein to beech wali key upar jaati hai (split). Saare leaves ek hi level par rehte hain.' },
    { t: 'check', id: 's11c', q: { type: 'mcq', q: 'In a B-tree of order 5, the maximum number of keys in a node is:', options: ['2', '4', '5', '10'], answer: 1, explain: 'At most m children, so at most m − 1 = 4 keys.' } }
  ] },
  { id: 's12', title: '12. B+ trees and multiway search trees', level: 2, blocks: [
    { t: 'p', text: 'A **multiway (m-way) search tree** generalises the BST: a node holds up to m − 1 sorted keys k₁ < k₂ < … and up to m child pointers, and child i holds the keys that lie between kᵢ₋₁ and kᵢ. A B-tree is an m-way search tree with the extra balance rules of Section 11. The **B+ tree** is the variant used by almost every database index and many file systems.' },
    { t: 'p', text: 'In a **B+ tree** the internal nodes hold **only keys used for routing** (copies of keys), and **all data records, or pointers to them, live in the leaves**. Every key therefore appears in a leaf, and the leaves are **linked together in key order** like a sorted linked list. Two benefits follow. Internal nodes, holding no data, fit more keys per disk block, so the tree is even shorter. And a **range query** (all roll numbers from 100 to 250) finds the first leaf in O(log n) and then simply walks along the linked leaves, without going back up the tree.' },
    { t: 'table', title: 'B-tree versus B+ tree', head: ['Feature', 'B-tree', 'B+ tree'], rows: [['Where records are', 'in any node, internal or leaf', 'only in the leaves'], ['Keys repeated?', 'each key appears once', 'routing keys are copied in internal nodes'], ['Leaves linked?', 'no', 'yes, in sorted order'], ['Search ends at', 'possibly an internal node', 'always a leaf (every search costs the same)'], ['Range query', 'needs an inorder walk up and down', 'find the start, then follow leaf links'], ['Fan-out (keys per internal node)', 'smaller (data takes space)', 'larger, so fewer levels'], ['Typical use', 'textbook teaching, some file systems', 'database indexes (MySQL InnoDB, etc.), file systems']] },
    { t: 'steps', title: 'Inserting into a B+ tree', items: ['Find the correct leaf and insert the key there in order.', 'If the leaf overflows, split it into two leaves and COPY the first key of the right leaf up into the parent (the key also stays in the leaf). Fix the leaf links.', 'If an internal node overflows, split it and MOVE its middle key up (as in a B-tree; it does not stay below).', 'A root split adds a new root, so leaves stay on one level.'] },
    { t: 'example', n: '12.1', level: 2, title: 'Disk reads for a million records',
      engine: { fn: 'btreeBounds', args: [1000000, 100], expect: { minLevels: 4, maxLevels: 4, t: 50 } },
      problem: 'An index of order 100 holds 1,000,000 keys. How many levels (disk reads per search, without caching) does it need at best and at worst?',
      steps: ['Best case: full nodes with 99 keys. Three levels hold at most 100³ − 1 = 999,999 keys, one short. So at least 4 levels.', 'Worst case: t = 50. h ≤ log₅₀((10⁶ + 1)/2) = log₅₀ 500,000.5 ≈ 3.35, so h ≤ 3, which is 4 levels.', 'Either way a search reads 4 blocks. If the root is cached in memory, only 3 disk reads.'],
      answer: 'Exactly 4 levels, so 4 disk reads per search', verify: 'A balanced binary tree would need about log₂ 10⁶ ≈ 20 levels, so 20 disk reads ✓.' },
    { t: 'example', n: '12.2', level: 2, title: 'A small order',
      engine: { fn: 'btreeBounds', args: [100, 3], expect: { minLevels: 5, maxLevels: 6, t: 2 } },
      problem: 'How many levels can a B-tree of order 3 with 100 keys have?',
      steps: ['Full nodes have 2 keys; L levels hold at most 3^L − 1 keys. 3⁴ − 1 = 80 < 100 and 3⁵ − 1 = 242 ≥ 100, so at least 5 levels.', 'Most: t = 2, h ≤ log₂(101/2) = log₂ 50.5 ≈ 5.66, so h ≤ 5, which is 6 levels.'],
      answer: 'Between 5 and 6 levels', verify: 'A small order behaves almost like a binary tree, so the height is close to log₂ n ✓.' },
    { t: 'example', n: '12.3', level: 1, title: 'Counting pointers and keys',
      engine: { fn: 'kAryTree', args: [4, 5], expect: { leaves: 16, total: 21 } },
      problem: 'A full 4-way tree (every internal node has exactly 4 children) has 5 internal nodes. How many leaves does it have?',
      steps: ['Every internal node contributes 4 children; every node except the root is someone’s child.', 'Total nodes n = 4 × 5 + 1 = 21.', 'Leaves = 21 − 5 = 16, or by formula (m − 1)i + 1 = 3 × 5 + 1 = 16.'],
      answer: '16 leaves, 21 nodes', verify: 'Same formula as Section 1 with m = 4 ✓.' },
    { t: 'p', text: '**Order from block size.** In exam numericals the order is often computed: if a disk block is B bytes, a key takes K bytes and a child pointer P bytes, an internal node with m pointers and m − 1 keys must satisfy m·P + (m − 1)·K ≤ B. For B = 1024, K = 8 and P = 8: 16m − 8 ≤ 1024, so m ≤ 64.5, giving order 64. For a B+ tree leaf, count (key, record pointer) pairs plus one next-leaf pointer instead.' },
    { t: 'callout', kind: 'analogy', text: 'A B+ tree is like a dictionary with a thumb index on the edge: the tabs (internal nodes) only tell you where to open, all the actual words (data) are on the pages (leaves), and the pages follow each other in order, so reading “all words from ‘cat’ to ‘cow’” just means turning pages.' },
    { t: 'callout', kind: 'warn', text: 'When a B+ tree LEAF splits, the separator is COPIED up and stays in the leaf; when an INTERNAL node splits, the middle key MOVES up. Mixing these up gives wrong trees.' },
    { t: 'callout', kind: 'tip', text: 'Exam one-liner: B+ tree = data only in leaves + leaves linked = best for range queries and database indexing.' },
    { t: 'hinglish', text: 'B+ tree mein saara data leaves mein hota hai aur leaves aapas mein linked list ki tarah jude hote hain. Andar ke nodes sirf raasta batate hain. Isse fan-out bada, height chhoti, aur range query (100 se 250 tak) bahut tez. Database index ka standard yahi hai.' },
    { t: 'check', id: 's12c', q: { type: 'mcq', q: 'Which property makes a B+ tree especially good for range queries?', options: ['keys appear only once', 'data in internal nodes', 'leaves are linked in key order', 'it is a binary tree'], answer: 2, explain: 'After finding the first key, the query just follows leaf links.' } }
  ] },
  { id: 's13', title: '13. Heaps and priority queues', level: 1, blocks: [
    { t: 'p', text: 'A **binary heap** is a **complete binary tree** that satisfies the **heap property**. In a **max-heap** every node’s key is greater than or equal to its children’s keys, so the **largest key is at the root**. In a **min-heap** every node is less than or equal to its children, so the smallest is at the root. Unlike a BST, there is no left-right order: siblings can be in any order. Because the tree is complete, it is stored in an **array with no pointers** (1-based: children of i are 2i and 2i + 1, parent ⌊i/2⌋; 0-based: children 2i + 1 and 2i + 2, parent ⌊(i − 1)/2⌋). The height is ⌊log₂ n⌋.' },
    { t: 'steps', title: 'Insert and delete-root in a max-heap', items: ['Insert: put the new key in the next free array slot (bottom level, leftmost gap). Then “sift up”: while it is larger than its parent, swap them. At most ⌊log₂ n⌋ swaps.', 'Delete-max: the answer is the root. Move the LAST array element to the root and shrink the array. Then “sift down”: swap it with its LARGER child while it is smaller than that child.', 'Build-heap from an unordered array: sift down every internal node from the last one (index ⌊n/2⌋ − 1 in 0-based) back to the root. This takes only O(n) time, less than n separate inserts.', 'For a min-heap, reverse every comparison.'] },
    { t: 'example', n: '13.1', level: 1, title: 'Inserting into a max-heap',
      engine: { fn: 'heapOps', args: [[15, 10, 20, 5, 30], 'max'], expect: { heap: [30, 20, 15, 5, 10] } },
      problem: 'Insert 15, 10, 20, 5, 30 one by one into an empty max-heap. Give the final array.',
      steps: ['15 → [15]. 10 → [15, 10] (10 < 15, no swap).', '20 goes to index 2; 20 > parent 15: swap → [20, 10, 15].', '5 → [20, 10, 15, 5] (5 < its parent 10).', '30 goes to index 4, parent index 1 (10): swap → [20, 30, 15, 5, 10]; parent index 0 (20): swap → [30, 20, 15, 5, 10].'],
      answer: '[30, 20, 15, 5, 10]', verify: 'Every parent is larger than its children: 30 ≥ 20, 15; 20 ≥ 5, 10 ✓.' },
    { t: 'example', n: '13.2', level: 2, title: 'Two delete-max operations',
      engine: { fn: 'heapOps', args: [[15, 10, 20, 5, 30, 'd', 'd'], 'max'], expect: { heap: [15, 10, 5] } },
      problem: 'From the heap [30, 20, 15, 5, 10], perform delete-max twice. Show the array after each.',
      steps: ['First: remove 30; move the last element 10 to the root: [10, 20, 15, 5]. Larger child is 20: swap → [20, 10, 15, 5]. 10 has child 5 only, 10 > 5: stop.', 'Second: remove 20; move 5 to the root: [5, 10, 15]. Larger child is 15: swap → [15, 10, 5].'],
      answer: 'After the first delete [20, 10, 15, 5]; after the second [15, 10, 5]', verify: 'The deleted keys come out in decreasing order (30, 20): this is how heapsort works ✓.' },
    { t: 'example', n: '13.3', level: 2, title: 'A min-heap',
      engine: { fn: 'heapOps', args: [[7, 3, 9, 1, 'd'], 'min'], expect: { heap: [3, 7, 9] } },
      problem: 'Insert 7, 3, 9, 1 into an empty min-heap, then delete-min once.',
      steps: ['7 → [7]; 3 < 7: swap → [3, 7]; 9 → [3, 7, 9].', '1 goes to index 3, parent 7: swap → [3, 1, 9, 7]; parent 3: swap → [1, 3, 9, 7].', 'Delete-min removes 1; 7 moves to the root: [7, 3, 9]. Smaller child 3: swap → [3, 7, 9].'],
      answer: '[3, 7, 9]', verify: 'Min-heap: every parent ≤ its children ✓.' },
    { t: 'example', n: '13.4', level: 2, title: 'Build-heap in O(n)',
      engine: { fn: 'heapBuild', args: [[4, 10, 3, 5, 1]], expect: { heap: [10, 5, 3, 4, 1], swaps: 2 } },
      problem: 'Convert the array [4, 10, 3, 5, 1] into a max-heap using bottom-up build-heap.',
      steps: ['n = 5; the last internal node is index 1 (value 10). Children 5 and 1: 10 is already larger. No swap.', 'Index 0 (value 4): children 10 and 3; larger is 10: swap → [10, 4, 3, 5, 1]. 4 now at index 1 with children 5 and 1: swap with 5 → [10, 5, 3, 4, 1].'],
      answer: '[10, 5, 3, 4, 1] with 2 swaps', verify: 'Root 10 is the maximum and every parent dominates its children ✓.' },
    { t: 'table', title: 'Priority queue implementations', head: ['Structure', 'Insert', 'Find max', 'Delete max'], rows: [['Unsorted array', 'O(1)', 'O(n)', 'O(n)'], ['Sorted array', 'O(n)', 'O(1)', 'O(1)'], ['Binary heap', 'O(log n)', 'O(1)', 'O(log n)'], ['Balanced BST', 'O(log n)', 'O(log n)', 'O(log n)']] },
    { t: 'p', text: 'A **priority queue** serves the most important item first rather than the oldest. The binary heap is its standard implementation: CPU scheduling by priority, Dijkstra’s and Prim’s algorithms (ALG.4), event simulation, Huffman coding (next section) and **heapsort** (ALG.2) all use it. To find the k largest of n numbers, build a max-heap in O(n) and delete k times, O(n + k log n).' },
    { t: 'callout', kind: 'analogy', text: 'A max-heap is like a hospital emergency queue: the most serious patient is always at the front, but the others are only partly ordered. When someone new arrives, they are moved forward only past people less serious than themselves.' },
    { t: 'callout', kind: 'warn', text: 'A heap is NOT sorted, and searching for an arbitrary key in a heap is O(n). Only the root is special. Also, inorder traversal of a heap does not give sorted output; that is a BST property.' },
    { t: 'callout', kind: 'tip', text: 'In a max-heap the minimum is always in a leaf, that is, among the last ⌈n/2⌉ array positions.' },
    { t: 'hinglish', text: 'Heap ek complete binary tree hai jo array mein rakha jaata hai. Max-heap mein parent ≥ bachche, isliye sabse bada root par. Insert: neeche daalo aur upar chadhao (sift up). Delete: root hatao, aakhri element root par rakho aur neeche utaaro (sift down). Dono O(log n). Build-heap O(n) mein.' },
    { t: 'check', id: 's13c', q: { type: 'mcq', q: 'In a 1-based array max-heap, the children of the node at index 5 are at:', options: ['6 and 7', '10 and 11', '9 and 10', '11 and 12'], answer: 1, explain: 'Children of i are 2i and 2i + 1.' } }
  ] },
  { id: 's14', title: '14. Huffman coding', level: 2, blocks: [
    { t: 'p', text: '**Huffman coding** (David Huffman, 1952) builds a binary tree to compress data. Each symbol gets a **variable-length binary code**: frequent symbols get short codes and rare symbols get long codes. The codes are **prefix-free** (no code is the beginning of another code), because every symbol is a **leaf** of the tree. So an encoded bit stream can be decoded without separators: start at the root, go left on 0 and right on 1, and output a symbol each time you reach a leaf.' },
    { t: 'steps', title: 'Huffman’s greedy algorithm', items: ['Make one leaf per symbol, weighted by its frequency. Put all of them in a min-priority queue (a min-heap).', 'Remove the two nodes with the smallest weights. Make a new internal node with them as children and weight = their sum. Insert it back.', 'Repeat until one node remains: the root. With n symbols there are exactly n − 1 merges.', 'Label every left edge 0 and every right edge 1. A symbol’s code is the labels on the path from the root to its leaf.', 'Cost = Σ frequency × code length. This is the minimum possible for any prefix code.'] },
    { t: 'svg', title: 'Huffman tree for a:45 b:13 c:12 d:16 e:9 f:5', svg: huffSvg, caption: 'Left edges are 0, right edges 1. The most frequent symbol a gets a 1-bit code.' },
    { t: 'example', n: '14.1', level: 2, title: 'The standard six-symbol example',
      engine: { fn: 'huffman', args: [[['a', 45], ['b', 13], ['c', 12], ['d', 16], ['e', 9], ['f', 5]]], expect: { codes: { a: '0', c: '100', b: '101', f: '1100', e: '1101', d: '111' }, totalBits: 224, avgBits: 2.24, fixedBits: 3 } },
      problem: 'Frequencies (per 100 characters): a 45, b 13, c 12, d 16, e 9, f 5. Build the Huffman code and find the total bits for 100 characters.',
      steps: ['Merge the two smallest each time: 5 + 9 = 14; 12 + 13 = 25; 14 + 16 = 30; 25 + 30 = 55; 45 + 55 = 100.', 'Codes (0 = left = the smaller node): a 0, c 100, b 101, f 1100, e 1101, d 111.', 'Total = 45×1 + 13×3 + 12×3 + 16×3 + 9×4 + 5×4 = 45 + 39 + 36 + 48 + 36 + 20 = 224 bits.', 'A fixed-length code needs ⌈log₂ 6⌉ = 3 bits each: 300 bits.'],
      answer: '224 bits (2.24 bits per character), saving 25% over 300', verify: 'Sum of the internal node weights 14 + 25 + 30 + 55 + 100 = 224 also equals the total cost ✓.' },
    { t: 'example', n: '14.2', level: 2, title: 'Seven symbols',
      engine: { fn: 'huffman', args: [[['E', 25], ['T', 20], ['A', 15], ['O', 15], ['I', 10], ['N', 10], ['S', 5]]], expect: { totalBits: 270, avgBits: 2.7 } },
      problem: 'Frequencies: E 25, T 20, A 15, O 15, I 10, N 10, S 5 (total 100). Find the average code length.',
      steps: ['Merges: 5 + 10 = 15; 10 + 15 = 25; 15 + 15 = 30; 20 + 25 = 45; 25 + 30 = 55; 45 + 55 = 100.', 'Code lengths: E 2, T 2, A 3, O 3, N 3, I 4, S 4 (ties may swap which equal-weight symbols get which code, but not the total).', 'Total = 25×2 + 20×2 + 15×3 + 15×3 + 10×3 + 10×4 + 5×4 = 50 + 40 + 45 + 45 + 30 + 40 + 20 = 270.'],
      answer: 'Average 2.7 bits per symbol (270 bits per 100 symbols)', verify: 'Internal node sum: 15 + 25 + 30 + 45 + 55 + 100 = 270 ✓.' },
    { t: 'example', n: '14.3', level: 3, title: 'Probabilities instead of counts',
      engine: { fn: 'huffman', args: [[['A', 0.4], ['B', 0.3], ['C', 0.2], ['D', 0.1]]], expect: { avgBits: 1.9, fixedBits: 2 } },
      problem: 'Symbols A, B, C, D have probabilities 0.4, 0.3, 0.2, 0.1. Find the expected code length.',
      steps: ['0.1 + 0.2 = 0.3; 0.3 + 0.3 = 0.6; 0.4 + 0.6 = 1.0.', 'Lengths: A 1, B 2, C 3, D 3.', 'Expected length = 0.4×1 + 0.3×2 + 0.2×3 + 0.1×3 = 0.4 + 0.6 + 0.6 + 0.3 = 1.9 bits.'],
      answer: '1.9 bits per symbol (versus 2 bits fixed)', verify: 'Sum of internal weights 0.3 + 0.6 + 1.0 = 1.9 ✓.' },
    { t: 'example', n: '14.4', level: 3, title: 'A textbook file with seven characters',
      engine: { fn: 'huffman', args: [[['a', 10], ['e', 15], ['i', 12], ['s', 3], ['t', 4], ['sp', 13], ['nl', 1]]], expect: { totalBits: 146 } },
      problem: 'A file has a 10, e 15, i 12, s 3, t 4, space 13, newline 1 (58 characters). How many bits does Huffman coding need?',
      steps: ['Merges: 1 + 3 = 4; 4 + 4 = 8; 8 + 10 = 18; 12 + 13 = 25; 15 + 18 = 33; 25 + 33 = 58.', 'Sum of merged weights: 4 + 8 + 18 + 25 + 33 + 58 = 146.'],
      answer: '146 bits (a 3-bit fixed code needs 174)', verify: 'Lengths a 3, e 2, i 2, s 5, t 4, sp 2, nl 5: 30 + 30 + 24 + 15 + 16 + 26 + 5 = 146 ✓.' },
    { t: 'p', text: 'Huffman’s algorithm is a classic **greedy algorithm** (ALG.3): always merging the two least frequent items is provably optimal. With a min-heap, each of the n − 1 merges costs O(log n), so building the code takes **O(n log n)**. Huffman coding is used inside ZIP (deflate), JPEG and MP3 as the final compression stage.' },
    { t: 'callout', kind: 'analogy', text: 'Huffman coding is like giving nicknames: the friend you call ten times a day gets a one-syllable name, the cousin you call once a year keeps their full name. The total talking time is as small as possible.' },
    { t: 'callout', kind: 'warn', text: 'With ties, different choices give different codes, and both are correct. Exam answers usually check the TOTAL or AVERAGE bits, which are the same for every valid Huffman tree. If a question gives a rule (smaller on the left), follow it.' },
    { t: 'callout', kind: 'tip', text: 'Short-cut for the total cost: add up the weights of all the internal (merged) nodes. You never need to write out the codes.' },
    { t: 'hinglish', text: 'Huffman coding mein jo symbol zyada baar aata hai use chhota code milta hai. Har baar sabse chhote do weights jodo, n − 1 merges ke baad tree ban jaata hai. Left = 0, right = 1. Codes prefix-free hote hain. Total bits = saare merged weights ka jod.' },
    { t: 'lab', lab: 'tree', name: 'Tree lab', text: 'Build a BST or AVL tree, rebuild a tree from two traversals, draw expression trees, insert into a B-tree, run heap operations and build Huffman codes, with every step shown.' },
    { t: 'check', id: 's14c', q: { type: 'mcq', q: 'For frequencies 5, 9, 12, 13, 16, 45, the first two nodes merged by Huffman’s algorithm are:', options: ['45 and 16', '5 and 9', '12 and 13', '5 and 45'], answer: 1, explain: 'Always the two smallest: 5 and 9.' } }
  ] }
],
  exam: {
    prelims: ['Tree vocabulary: root, leaf, degree, level, depth, height; edges = n − 1', 'Binary tree counts: at most 2^l nodes on level l, at most 2^(h+1) − 1 nodes of height h, n₀ = n₂ + 1, n + 1 NULL links', 'Full, complete, perfect and skewed binary trees; leaves of a full m-ary tree (m − 1)i + 1', 'Number of binary tree shapes (Catalan number) and labelled trees', 'Preorder, inorder, postorder and level-order traversals; rebuilding a tree from inorder plus preorder or postorder', 'Expression trees: prefix, infix and postfix forms; evaluation', 'BST search, insert and delete (successor and predecessor); O(h) cost; skewed worst case', 'AVL balance factor, LL, RR, LR and RL rotations; minimum nodes N(h) = N(h − 1) + N(h − 2) + 1', 'B-tree of order m: node limits, insertion with splits, number of levels', 'B+ tree: data in leaves, linked leaves, database indexes', 'Binary heap: array indexes, insert, delete-max, build-heap in O(n), priority queues', 'Huffman coding: greedy merges, prefix codes, total and average bits'],
    mains: [], pyqIds: [],
    note: 'No previous-year question text on this topic is available in this project’s verified sources, so none is shown as a PYQ. Trees (binary trees, traversals, binary search trees, AVL trees, B-trees and heaps) are listed under data structures in the STET and TRE Computer Science syllabi (as reported; see the Official syllabus register).'
  },
  summary: {
    points: ['A tree with n nodes has n − 1 edges. Height = edges on the longest root-to-leaf path; a single node has height 0 here.', 'A binary tree has at most 2^l nodes on level l and at most 2^(h+1) − 1 nodes of height h; its height is between ⌈log₂(n + 1)⌉ − 1 and n − 1.', 'In any binary tree, leaves = nodes of degree 2 + 1 (n₀ = n₂ + 1), and there are n + 1 NULL links.', 'Full: 0 or 2 children. Complete: all levels full except the last, filled from the left. Perfect: all leaves on one level. A full m-ary tree with i internal nodes has (m − 1)i + 1 leaves.', 'There are C(n) = (2n)! ÷ ((n + 1)! n!) binary tree shapes with n nodes: 1, 2, 5, 14, 42, 132, 429.', 'Preorder = root, left, right; inorder = left, root, right; postorder = left, right, root; level order uses a queue.', 'Inorder plus preorder or postorder rebuilds a unique binary tree; preorder plus postorder does not (except for full trees).', 'Expression tree: leaves are operands, internal nodes operators; preorder gives prefix, postorder postfix; evaluate in postorder.', 'BST: left subtree < node < right subtree; inorder is sorted; search, insert and delete are O(h), O(n) when skewed.', 'BST delete: leaf → remove; one child → replace by the child; two children → copy the inorder successor (or predecessor) and delete it.', 'AVL: balance factor −1, 0 or +1 everywhere; LL → right rotation, RR → left, LR → left then right, RL → right then left; height ≈ 1.44 log₂ n.', 'Fewest nodes in an AVL tree of height h: 1, 2, 4, 7, 12, 20, 33, 54.', 'B-tree of order m: at most m − 1 keys, at least ⌈m/2⌉ − 1 keys in non-root nodes; split on overflow; all leaves on one level; built for disks.', 'B+ tree: records only in the leaves, leaves linked in order; best for range queries and database indexes.', 'Binary heap: complete tree in an array, parent ≥ children (max-heap); insert and delete O(log n), build O(n).', 'Huffman coding merges the two least frequent nodes n − 1 times; total bits = sum of merged weights; codes are prefix-free.'],
    dates: [['1952', 'Huffman coding published by David Huffman'], ['1962', 'AVL tree published by Georgy Adelson-Velsky and Evgenii Landis'], ['1964', 'Binary heap introduced by J. W. J. Williams (with heapsort)'], ['1972', 'B-tree published by Rudolf Bayer and Edward McCreight']],
    terms: [['Root', 'the top node, with no parent'], ['Leaf', 'a node with no children'], ['Degree', 'number of children of a node'], ['Depth', 'edges from the root to the node'], ['Height', 'edges on the longest path down to a leaf'], ['Complete binary tree', 'all levels full except the last, which fills from the left'], ['Traversal', 'visiting every node once in a fixed order'], ['Expression tree', 'leaves are operands, internal nodes operators'], ['BST', 'left subtree smaller, right subtree larger at every node'], ['Inorder successor', 'next larger key; leftmost node of the right subtree'], ['Balance factor', 'height(left) − height(right)'], ['Rotation', 'local relinking that keeps inorder and changes heights'], ['B-tree', 'balanced multiway tree with all leaves on one level'], ['B+ tree', 'B-tree variant with data in linked leaves'], ['Heap', 'complete tree with every parent ≥ its children (max-heap)'], ['Prefix code', 'no code is the start of another code']],
    memory: ['Edges n − 1; NULL links n + 1; n₀ = n₂ + 1.', 'Level l: 2^l. Height h: 2^(h+1) − 1.', 'Catalan: 1, 2, 5, 14, 42, 132, 429.', 'PRE root first, POST root last, IN root in the middle.', 'Inorder of a BST is sorted; delete with two children → successor.', 'AVL: LL right, RR left, LR left-right, RL right-left.', 'AVL fewest nodes: 1, 2, 4, 7, 12, 20, 33.', 'B-tree order m: m − 1 keys max; grows only at the root.', 'Heap (1-based): children 2i, 2i + 1; parent ⌊i/2⌋.', 'Huffman total = sum of internal node weights.']
  },
  formulaSheet: [['Edges in a tree', 'n − 1'], ['Nodes on level l (binary)', 'at most 2^l'], ['Nodes in a binary tree of height h', 'h + 1 to 2^(h+1) − 1'], ['Height of n nodes', '⌈log₂(n + 1)⌉ − 1 to n − 1'], ['Leaves and degree-2 nodes', 'n₀ = n₂ + 1'], ['NULL links in a binary tree', 'n + 1'], ['Full m-ary tree, i internal', 'leaves (m − 1)i + 1, total mi + 1'], ['Binary tree shapes', 'C(n) = (2n)! ÷ ((n + 1)! n!)'], ['Labelled binary trees', 'C(n) × n!'], ['BST operations', 'O(h): O(log n) balanced, O(n) skewed'], ['Comparisons to find a key at depth d', 'd + 1'], ['AVL fewest nodes', 'N(h) = N(h − 1) + N(h − 2) + 1, N(0) = 1, N(1) = 2'], ['AVL height', '≤ 1.44 log₂(n + 2)'], ['B-tree order m', 'keys ⌈m/2⌉ − 1 to m − 1 (non-root)'], ['B-tree height', 'h ≤ log_t((n + 1)/2), t = ⌈m/2⌉'], ['Order from block size', 'm·P + (m − 1)·K ≤ B'], ['Heap indexes (1-based)', 'children 2i, 2i + 1; parent ⌊i/2⌋'], ['Build-heap', 'O(n)'], ['Huffman cost', 'Σ fᵢ × lengthᵢ = sum of merged weights']],
  practice: [
    { id: 'q1', type: 'mcq', difficulty: 'E', q: 'A tree has 15 nodes. How many edges does it have?', options: ['13', '14', '15', '16'], answer: 1, explain: 'Every node except the root has exactly one edge to its parent: n − 1 = 14.', label: 'AI-generated practice', engine: { fn: 'binTree', args: [15], expect: { edges: 14, nullLinks: 16 } } },
    { id: 'q2', type: 'mcq', difficulty: 'E', q: 'The maximum number of nodes on level 4 of a binary tree (root at level 0) is:', options: ['8', '15', '16', '31'], answer: 2, explain: 'Each level can double: 2⁴ = 16.', label: 'AI-generated practice', engine: { fn: 'binTreeH', args: [4], expect: { atLevel: 16 } } },
    { id: 'q3', type: 'mcq', difficulty: 'E', q: 'The maximum number of nodes in a binary tree of height 4 (single node = height 0) is:', options: ['15', '16', '31', '32'], answer: 2, explain: '2^(4+1) − 1 = 31.', label: 'AI-generated practice', engine: { fn: 'binTreeH', args: [4], expect: { maxNodes: 31, minNodes: 5 } } },
    { id: 'q4', type: 'mcq', difficulty: 'M', q: 'A binary tree has 20 leaves. How many nodes of degree 2 does it have?', options: ['19', '20', '21', '40'], answer: 0, explain: 'n₀ = n₂ + 1, so n₂ = 20 − 1 = 19.', label: 'AI-generated practice' },
    { id: 'q5', type: 'mcq', difficulty: 'M', q: 'How many structurally different binary trees with 4 nodes are there?', options: ['5', '12', '14', '24'], answer: 2, explain: 'Catalan number C(4) = 8! ÷ (5! 4!) = 14.', label: 'AI-generated practice', engine: { fn: 'binTree', args: [4], expect: { shapes: 14 } } },
    { id: 'q6', type: 'mcq', difficulty: 'M', q: 'In a linked binary tree with 10 nodes, how many child pointers are NULL?', options: ['9', '10', '11', '20'], answer: 2, explain: '2n pointers, n − 1 used for edges: 2n − (n − 1) = n + 1 = 11.', label: 'AI-generated practice', engine: { fn: 'binTree', args: [10], expect: { nullLinks: 11 } } },
    { id: 'q7', type: 'mcq', difficulty: 'E', q: 'The inorder traversal of a binary search tree lists the keys:', options: ['in insertion order', 'in sorted order', 'level by level', 'in reverse order'], answer: 1, explain: 'Left (smaller), node, right (larger) at every node gives sorted order.', label: 'AI-generated practice' },
    { id: 'q8', type: 'mcq', difficulty: 'M', q: 'Preorder A B D E C F G and inorder D B E A F C G. The postorder is:', options: ['D E B F G C A', 'D B E F C G A', 'E D B G F C A', 'D E F G B C A'], answer: 0, explain: 'Root A; left subtree B (D, E); right subtree C (F, G). Postorder: D E B F G C A.', label: 'AI-generated practice', engine: { fn: 'treeBuild', args: [['D', 'B', 'E', 'A', 'F', 'C', 'G'], ['A', 'B', 'D', 'E', 'C', 'F', 'G'], 'pre'], expect: { post: ['D', 'E', 'B', 'F', 'G', 'C', 'A'] } } },
    { id: 'q9', type: 'mcq', difficulty: 'H', q: 'Inorder 4 2 5 1 6 7 3 8 and postorder 4 5 2 6 7 8 3 1. The preorder is:', options: ['1 2 4 5 3 6 7 8', '1 2 4 5 3 7 6 8', '1 2 3 4 5 6 7 8', '1 4 2 5 3 7 6 8'], answer: 1, explain: 'Root 1 (last in postorder). Left 2 (4, 5). Right: root 3 with left subtree 6 7 (root 7, left child 6) and right 8. Preorder 1 2 4 5 3 7 6 8.', label: 'AI-generated practice', engine: { fn: 'treeBuild', args: [[4, 2, 5, 1, 6, 7, 3, 8], [4, 5, 2, 6, 7, 8, 3, 1], 'post'], expect: { pre: ['1', '2', '4', '5', '3', '7', '6', '8'] } } },
    { id: 'q10', type: 'mcq', difficulty: 'E', q: 'Which pair of traversals does NOT always determine a unique binary tree?', options: ['inorder and preorder', 'inorder and postorder', 'preorder and postorder', 'inorder and level order'], answer: 2, explain: 'Without inorder you cannot tell whether a lone child is a left or a right child.', label: 'AI-generated practice' },
    { id: 'q11', type: 'mcq', difficulty: 'M', q: 'The prefix form of a * b + c / d − e is:', options: ['− + * a b / c d e', '+ * a b − / c d e', '* a + b / c − d e', 'a b * c d / + e −'], answer: 0, explain: '− is applied last (root), its left is + of (a * b) and (c / d), its right is e.', label: 'AI-generated practice', engine: { fn: 'exprTree', args: ['a*b+c/d-e'], expect: { prefix: '- + * a b / c d e' } } },
    { id: 'q12', type: 'mcq', difficulty: 'M', q: 'Evaluating the expression tree of 3 + 4 * 2 − 5 gives:', options: ['9', '6', '−3', '14'], answer: 1, explain: '4 × 2 = 8; 3 + 8 = 11; 11 − 5 = 6.', label: 'AI-generated practice', engine: { fn: 'exprTree', args: ['3+4*2-5'], expect: { value: 6, prefix: '- + 3 * 4 2 5' } } },
    { id: 'q13', type: 'mcq', difficulty: 'E', q: 'The postfix form of a + b * c is:', options: ['a b + c *', 'a b c * +', '+ a * b c', 'a b c + *'], answer: 1, explain: '* binds tighter: b c * first, then a … +.', label: 'AI-generated practice', engine: { fn: 'exprTree', args: ['a+b*c'], expect: { postfix: 'a b c * +' } } },
    { id: 'q14', type: 'mcq', difficulty: 'M', q: 'BST built from 50, 30, 70, 20, 40, 60, 80. Searching for 65 makes how many key comparisons before failing?', options: ['2', '3', '4', '7'], answer: 1, explain: '50 (go right), 70 (go left), 60 (go right, NULL): three.', label: 'AI-generated practice', engine: { fn: 'bstSearch', args: [[50, 30, 70, 20, 40, 60, 80], 65], expect: { found: false, comparisons: 3 } } },
    { id: 'q15', type: 'mcq', difficulty: 'E', q: 'Inserting n keys in increasing order into an empty BST gives a tree of height:', options: ['log₂ n', 'n/2', 'n − 1', '1'], answer: 2, explain: 'Every key goes to the right of the previous one: a chain.', label: 'AI-generated practice', engine: { fn: 'bstDelete', args: [[10, 20, 30, 40, 50], []], expect: { height: 4 } } },
    { id: 'q16', type: 'mcq', difficulty: 'M', q: 'Keys 45, 15, 79, 90, 10, 55, 12, 20, 50 are inserted into an empty BST. The preorder is:', options: ['45 15 10 12 20 79 55 50 90', '45 15 79 10 20 55 90 12 50', '10 12 15 20 45 50 55 79 90', '45 10 12 15 20 50 55 79 90'], answer: 0, explain: 'Root 45; left 15 (10 with right child 12, and 20); right 79 (55 with left child 50, and 90).', label: 'AI-generated practice', engine: { fn: 'bstDelete', args: [[45, 15, 79, 90, 10, 55, 12, 20, 50], []], expect: { pre: [45, 15, 10, 12, 20, 79, 55, 50, 90] } } },
    { id: 'q17', type: 'mcq', difficulty: 'M', q: 'In the BST 50, 30, 70, 20, 40, 60, 80, the root 50 is deleted using the inorder successor. The new root is:', options: ['40', '60', '70', '80'], answer: 1, explain: 'The successor is the leftmost node of the right subtree: 60.', label: 'AI-generated practice', engine: { fn: 'bstDelete', args: [[50, 30, 70, 20, 40, 60, 80], [50]], expect: { pre: [60, 30, 20, 40, 70, 80] } } },
    { id: 'q18', type: 'mcq', difficulty: 'H', q: 'BST from 50, 30, 70, 20, 40, 60, 80, 65. After deleting 70 (successor method), the preorder is:', options: ['50 30 20 40 65 60 80', '50 30 20 40 80 60 65', '50 30 20 40 60 65 80', '50 30 20 40 60 80 65'], answer: 1, explain: 'The successor of 70 is 80 (80 has no left child). 80 replaces 70 and keeps 60 (with 65) on its left.', label: 'AI-generated practice', engine: { fn: 'bstDelete', args: [[50, 30, 70, 20, 40, 60, 80, 65], [70]], expect: { pre: [50, 30, 20, 40, 80, 60, 65] } } },
    { id: 'q19', type: 'mcq', difficulty: 'E', q: 'The inorder predecessor of a node with a left subtree is:', options: ['its left child', 'the rightmost node of its left subtree', 'the leftmost node of its right subtree', 'its parent'], answer: 1, explain: 'The largest key smaller than the node is the rightmost node on its left side.', label: 'AI-generated practice' },
    { id: 'q20', type: 'mcq', difficulty: 'E', q: 'In an AVL tree, the balance factor of every node must be:', options: ['0 only', '0 or 1', '−1, 0 or +1', 'between −2 and +2'], answer: 2, explain: 'The two subtree heights may differ by at most 1.', label: 'AI-generated practice' },
    { id: 'q21', type: 'mcq', difficulty: 'M', q: 'Keys 30, 20, 10 are inserted into an empty AVL tree. The rotation needed and the new root are:', options: ['LL, right rotation; root 20', 'RR, left rotation; root 20', 'LR; root 10', 'none; root 30'], answer: 0, explain: '10 is in the left subtree of 30’s left child: LL, fixed by one right rotation at 30.', label: 'AI-generated practice', engine: { fn: 'bst', args: [[30, 20, 10], true], expect: { pre: [20, 10, 30] } } },
    { id: 'q22', type: 'mcq', difficulty: 'M', q: 'Keys 10, 20, 30, 40, 50, 25 are inserted into an empty AVL tree. The final root is:', options: ['20', '25', '30', '40'], answer: 2, explain: 'RR at 10, RR at 30, then 25 causes an RL case at 20, which brings 30 to the root.', label: 'AI-generated practice', engine: { fn: 'bst', args: [[10, 20, 30, 40, 50, 25], true], expect: { pre: [30, 20, 10, 25, 40, 50] } } },
    { id: 'q23', type: 'mcq', difficulty: 'H', q: 'The minimum number of nodes in an AVL tree of height 6 (single node = height 0) is:', options: ['20', '31', '33', '54'], answer: 2, explain: '1, 2, 4, 7, 12, 20, 33: N(6) = 20 + 12 + 1 = 33.', label: 'AI-generated practice', engine: { fn: 'avlBounds', args: [6], expect: { minNodes: 33, maxNodes: 127 } } },
    { id: 'q24', type: 'mcq', difficulty: 'H', q: 'The maximum possible height of an AVL tree with 7 nodes (single node = height 0) is:', options: ['2', '3', '4', '6'], answer: 1, explain: 'N(3) = 7 ≤ 7 and N(4) = 12 > 7, so at most 3.', label: 'AI-generated practice', engine: { fn: 'avlHeight', args: [7], expect: { maxHeight: 3, minHeight: 2 } } },
    { id: 'q25', type: 'mcq', difficulty: 'M', q: 'The worst-case time to search an AVL tree with n nodes is:', options: ['O(1)', 'O(log n)', 'O(n)', 'O(n log n)'], answer: 1, explain: 'An AVL tree’s height is at most about 1.44 log₂ n.', label: 'AI-generated practice' },
    { id: 'q26', type: 'mcq', difficulty: 'E', q: 'In a B-tree of order 5, every non-root node holds at least how many keys?', options: ['1', '2', '3', '4'], answer: 1, explain: 'At least ⌈5/2⌉ = 3 children, so at least 2 keys.', label: 'AI-generated practice' },
    { id: 'q27', type: 'mcq', difficulty: 'M', q: 'Keys 1 to 7 are inserted in order into an empty B-tree of order 3. How many node splits happen?', options: ['2', '3', '4', '5'], answer: 2, explain: 'Splits after 3, 5 and 7 (twice for 7, because the root also overflows): four.', label: 'AI-generated practice', engine: { fn: 'btree', args: [[1, 2, 3, 4, 5, 6, 7], 3], expect: { splits: 4, height: 3 } } },
    { id: 'q28', type: 'mcq', difficulty: 'H', q: 'Keys 5, 3, 21, 9, 1, 13, 2, 7, 10, 12, 4, 8 go into an empty B-tree of order 4 (a node splits when it gets 4 keys, the second key moving up). The final root holds:', options: ['[9]', '[5]', '[5, 12]', '[3, 9]'], answer: 1, explain: 'After the splits the root [2 5 9 12] overflows and splits around 5: root [5], children [2] and [9 12].', label: 'AI-generated practice', engine: { fn: 'btree', args: [[5, 3, 21, 9, 1, 13, 2, 7, 10, 12, 4, 8], 4], expect: { levels: [[[5]], [[2], [9, 12]], [[1], [3, 4], [7, 8], [10], [13, 21]]], splits: 5 } } },
    { id: 'q29', type: 'mcq', difficulty: 'M', q: 'At least how many levels does a B-tree of order 5 need to hold 1000 keys?', options: ['4', '5', '6', '10'], answer: 1, explain: 'Full nodes: L levels hold 5^L − 1 keys. 624 < 1000 ≤ 3124, so 5 levels.', label: 'AI-generated practice', engine: { fn: 'btreeBounds', args: [1000, 5], expect: { minLevels: 5, maxLevels: 6 } } },
    { id: 'q30', type: 'mcq', difficulty: 'E', q: 'In a B+ tree, the data records (or pointers to them) are stored:', options: ['only in the root', 'only in the internal nodes', 'only in the leaves', 'in every node'], answer: 2, explain: 'Internal nodes only route; the linked leaves hold the data.', label: 'AI-generated practice' },
    { id: 'q31', type: 'mcq', difficulty: 'M', q: 'A disk block is 1024 bytes, a key is 8 bytes and a child pointer is 8 bytes. The largest order m of a B-tree internal node is:', options: ['63', '64', '65', '128'], answer: 1, explain: '8m + 8(m − 1) ≤ 1024 → 16m ≤ 1032 → m ≤ 64.5, so 64.', label: 'AI-generated practice' },
    { id: 'q32', type: 'mcq', difficulty: 'E', q: 'In a max-heap, the largest key is always:', options: ['at the root', 'at a leaf', 'at the last array position', 'anywhere'], answer: 0, explain: 'Every parent is at least as large as its children.', label: 'AI-generated practice' },
    { id: 'q33', type: 'mcq', difficulty: 'M', q: 'In a 1-based array heap, the parent of the node at index 9 is at index:', options: ['3', '4', '5', '8'], answer: 1, explain: '⌊9/2⌋ = 4.', label: 'AI-generated practice' },
    { id: 'q34', type: 'mcq', difficulty: 'M', q: 'Inserting 15, 10, 20, 5, 30 one by one into an empty max-heap gives the array:', options: ['[30, 20, 15, 5, 10]', '[30, 15, 20, 5, 10]', '[30, 20, 15, 10, 5]', '[5, 10, 15, 20, 30]'], answer: 0, explain: '20 swaps with 15; 30 swaps with 10 and then 20.', label: 'AI-generated practice', engine: { fn: 'heapOps', args: [[15, 10, 20, 5, 30], 'max'], expect: { heap: [30, 20, 15, 5, 10] } } },
    { id: 'q35', type: 'mcq', difficulty: 'H', q: 'Max-heap [50, 30, 40, 10, 20, 35]. After one delete-max, the array is:', options: ['[40, 30, 35, 10, 20]', '[40, 35, 30, 10, 20]', '[35, 30, 40, 10, 20]', '[40, 30, 20, 10, 35]'], answer: 0, explain: '35 moves to the root; it swaps with the larger child 40 and lands at index 2 (no children).', label: 'AI-generated practice', engine: { fn: 'heapOps', args: [[50, 30, 40, 10, 20, 35, 'd'], 'max'], expect: { heap: [40, 30, 35, 10, 20] } } },
    { id: 'q36', type: 'mcq', difficulty: 'M', q: 'Bottom-up build-heap on n elements takes:', options: ['O(log n)', 'O(n)', 'O(n log n)', 'O(n²)'], answer: 1, explain: 'Most nodes are near the bottom and sift down only a short way; the total is O(n).', label: 'AI-generated practice', engine: { fn: 'heapBuild', args: [[4, 10, 3, 5, 1]], expect: { heap: [10, 5, 3, 4, 1] } } },
    { id: 'q37', type: 'mcq', difficulty: 'M', q: 'Huffman coding of a:45, b:13, c:12, d:16, e:9, f:5 (100 characters) needs how many bits in total?', options: ['224', '241', '250', '300'], answer: 0, explain: 'Merged weights 14 + 25 + 30 + 55 + 100 = 224.', label: 'AI-generated practice', engine: { fn: 'huffman', args: [[['a', 45], ['b', 13], ['c', 12], ['d', 16], ['e', 9], ['f', 5]]], expect: { totalBits: 224 } } },
    { id: 'q38', type: 'mcq', difficulty: 'H', q: 'Symbols with probabilities 0.4, 0.3, 0.2, 0.1 are Huffman coded. The expected code length is:', options: ['1.7 bits', '1.9 bits', '2.0 bits', '2.1 bits'], answer: 1, explain: 'Lengths 1, 2, 3, 3: 0.4 + 0.6 + 0.6 + 0.3 = 1.9.', label: 'AI-generated practice', engine: { fn: 'huffman', args: [[['A', 0.4], ['B', 0.3], ['C', 0.2], ['D', 0.1]]], expect: { avgBits: 1.9 } } },
    { id: 'q39', type: 'mcq', difficulty: 'E', q: 'Huffman codes can be decoded without separators because they are:', options: ['all the same length', 'prefix-free', 'sorted', 'in binary'], answer: 1, explain: 'No code is the start of another, since every symbol is a leaf.', label: 'AI-generated practice' }
  ],
  flashcards: [
    { q: 'Edges in a tree with n nodes?', a: 'n − 1.' },
    { q: 'Maximum nodes in a binary tree of height h?', a: '2^(h+1) − 1 (single node = height 0).' },
    { q: 'Relation between leaves and degree-2 nodes?', a: 'n₀ = n₂ + 1.' },
    { q: 'NULL links in a linked binary tree of n nodes?', a: 'n + 1.' },
    { q: 'Leaves of a full m-ary tree with i internal nodes?', a: '(m − 1)i + 1.' },
    { q: 'Number of binary tree shapes with n nodes?', a: 'Catalan C(n) = (2n)! ÷ ((n + 1)! n!): 1, 2, 5, 14, 42.' },
    { q: 'Preorder, inorder, postorder?', a: 'Root-L-R; L-root-R; L-R-root.' },
    { q: 'Which traversal pairs rebuild a unique binary tree?', a: 'Inorder with preorder, postorder or level order.' },
    { q: 'Expression tree traversals give?', a: 'Preorder → prefix, inorder → infix, postorder → postfix.' },
    { q: 'BST property?', a: 'Left subtree keys < node < right subtree keys, at every node.' },
    { q: 'BST delete with two children?', a: 'Copy the inorder successor (leftmost of right subtree), then delete that node.' },
    { q: 'BST worst-case search time?', a: 'O(n), for a skewed tree.' },
    { q: 'AVL rotations for LL, RR, LR, RL?', a: 'Right; left; left then right; right then left.' },
    { q: 'Fewest nodes in AVL trees of height 0 to 6?', a: '1, 2, 4, 7, 12, 20, 33.' },
    { q: 'B-tree of order m: keys per node?', a: 'At most m − 1; at least ⌈m/2⌉ − 1 except the root.' },
    { q: 'B-tree versus B+ tree?', a: 'B+ keeps all data in leaves and links the leaves; best for range queries.' },
    { q: 'Heap index formulas (1-based)?', a: 'Children 2i and 2i + 1; parent ⌊i/2⌋.' },
    { q: 'Huffman total bits short-cut?', a: 'Add the weights of all merged (internal) nodes.' }
  ]
});
})();
