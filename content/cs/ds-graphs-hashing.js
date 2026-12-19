/* FULL CHAPTER — Graphs and Hashing: graph terminology, degrees, handshaking lemma, special graph classes;
   graph representations (adjacency matrix, adjacency list, incidence matrix, edge list) with space/time comparisons;
   Breadth-First Search (BFS), unweighted shortest paths and bipartiteness; Depth-First Search (DFS), timestamps,
   edge classification (tree, back, forward, cross), cycle detection and connected components; spanning trees,
   Cayley's formula and topological sorting (Kahn's BFS and DFS finish-time algorithms); hashing fundamentals,
   direct-address tables and hash functions (division, mid-square, folding, multiplication); load factor, Pigeonhole
   Principle and Separate Chaining; Open Addressing (Linear Probing, Quadratic Probing, Double Hashing) with
   clustering analysis and probe-count numericals; tombstone deletion, rehashing/dynamic resizing and hashing
   applications; exam facts, traps and revision strategy. Covers syllabus chapters DS.5 (Graphs) and DS.6 (Hashing)
   for Bihar STET Paper II and BPSC TRE Computer Science.
   Written for Bihar Exam Academy 2027 (original explanations).
   Practice questions are AI-generated (labelled). */
(function () {
var S = 'font-family:var(--sans)';
function t(x, y, s, o) { o = o || {}; return '<text x="' + x + '" y="' + y + '" font-size="' + (o.size || 13) + '"' + (o.anchor ? ' text-anchor="' + o.anchor + '"' : '') + (o.bold ? ' font-weight="700"' : '') + (o.mono ? ' font-family="var(--mono)"' : '') + ' fill="' + (o.fill || 'var(--ink)') + '">' + s + '</text>'; }
function rect(x, y, w, h, fill, rx, stroke) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (rx == null ? 4 : rx) + '" fill="' + fill + '" stroke="' + (stroke || 'var(--line)') + '"/>'; }
function line(x1, y1, x2, y2, col, w, dash) { return '<path d="M' + x1 + ',' + y1 + ' L' + x2 + ',' + y2 + '" stroke="' + (col || 'var(--ink2)') + '" stroke-width="' + (w || 1.5) + '" fill="none"' + (dash ? ' stroke-dasharray="5 4"' : '') + '/>'; }
function circ(cx, cy, r, fill, stroke) { return '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="' + (fill || 'var(--surface)') + '" stroke="' + (stroke || 'var(--ink2)') + '" stroke-width="1.6"/>'; }
function head(x1, y1, x2, y2, col) { var a = Math.atan2(y2 - y1, x2 - x1), h = 7; return '<path d="M' + x2 + ',' + y2 + ' L' + (x2 - h * Math.cos(a - 0.4)).toFixed(1) + ',' + (y2 - h * Math.sin(a - 0.4)).toFixed(1) + ' L' + (x2 - h * Math.cos(a + 0.4)).toFixed(1) + ',' + (y2 - h * Math.sin(a + 0.4)).toFixed(1) + ' Z" fill="' + (col || 'var(--ink2)') + '"/>'; }
function arrow(x1, y1, x2, y2, col, dash) { return line(x1, y1, x2, y2, col, col ? 1.8 : 1.4, dash) + head(x1, y1, x2, y2, col); }
var HI = 'var(--accent-soft, #fde8c8)', DIM = 'var(--surface2, #eef0f3)', OK = 'var(--ok-soft, #d8f0dc)', ACC = 'var(--accent, #c2410c)';

var graphTypesSvg = (function () {
  var o = '<svg viewBox="0 0 680 280" role="img" aria-label="Four fundamental graph types: Undirected complete graph K4, Weighted graph with edge costs, Bipartite graph K2,3 with two disjoint vertex sets, and a Directed Acyclic Graph (DAG) with one-way arrows." style="' + S + ';max-width:680px;width:100%">';
  // Panel 1: Undirected K4
  o += rect(10, 12, 322, 122, 'var(--surface)', 6) + t(171, 31, 'Undirected Complete Graph (K4: 4V, 6E)', { anchor: 'middle', size: 11, bold: true });
  var k4 = [[110, 56], [232, 56], [232, 114], [110, 114]];
  for (var i = 0; i < 4; i++) for (var j = i + 1; j < 4; j++) o += line(k4[i][0], k4[i][1], k4[j][0], k4[j][1], ACC, 1.4);
  k4.forEach(function (p, idx) { o += circ(p[0], p[1], 11, HI) + t(p[0], p[1] + 4, ['A', 'B', 'C', 'D'][idx], { anchor: 'middle', size: 10, bold: true }); });
  // Panel 2: Weighted Graph
  o += rect(348, 12, 322, 122, 'var(--surface)', 6) + t(509, 31, 'Weighted Graph (edges carry costs)', { anchor: 'middle', size: 11, bold: true });
  o += line(420, 62, 520, 52, 'var(--ink2)', 1.5) + t(470, 49, '4', { anchor: 'middle', size: 10, bold: true, fill: ACC });
  o += line(520, 52, 608, 86, 'var(--ink2)', 1.5) + t(572, 62, '7', { anchor: 'middle', size: 10, bold: true, fill: ACC });
  o += line(420, 62, 480, 114, 'var(--ink2)', 1.5) + t(438, 97, '2', { anchor: 'middle', size: 10, bold: true, fill: ACC });
  o += line(480, 114, 608, 86, 'var(--ink2)', 1.5) + t(550, 113, '5', { anchor: 'middle', size: 10, bold: true, fill: ACC });
  o += line(520, 52, 480, 114, 'var(--ink2)', 1.5) + t(512, 87, '3', { anchor: 'middle', size: 10, bold: true, fill: ACC });
  [[420, 62, '1'], [520, 52, '2'], [608, 86, '3'], [480, 114, '4']].forEach(function (p) { o += circ(p[0], p[1], 11, OK) + t(p[0], p[1] + 4, p[2], { anchor: 'middle', size: 10, bold: true }); });
  // Panel 3: Bipartite K2,3
  o += rect(10, 148, 322, 122, 'var(--surface)', 6) + t(171, 167, 'Bipartite Graph (U = {u1,u2}, W = {w1,w2,w3})', { anchor: 'middle', size: 11, bold: true });
  var u = [[90, 200], [90, 244]], w = [[250, 188], [250, 222], [250, 256]];
  u.forEach(function (a) { w.forEach(function (b) { o += line(a[0], a[1], b[0], b[1], 'var(--ink2)', 1.2); }); });
  u.forEach(function (p, idx) { o += circ(p[0], p[1], 11, HI) + t(p[0], p[1] + 4, 'u' + (idx + 1), { anchor: 'middle', size: 9, bold: true }); });
  w.forEach(function (p, idx) { o += circ(p[0], p[1], 11, OK) + t(p[0], p[1] + 4, 'w' + (idx + 1), { anchor: 'middle', size: 9, bold: true }); });
  // Panel 4: DAG
  o += rect(348, 148, 322, 122, 'var(--surface)', 6) + t(509, 167, 'Directed Acyclic Graph (DAG — no directed cycle)', { anchor: 'middle', size: 11, bold: true });
  o += arrow(406, 220, 468, 194, ACC) + arrow(406, 224, 468, 248, ACC);
  o += arrow(492, 194, 558, 218, ACC) + arrow(492, 248, 558, 226, ACC);
  o += arrow(584, 222, 626, 222, ACC);
  [[394, 222, 'A'], [480, 190, 'B'], [480, 250, 'C'], [570, 222, 'D'], [638, 222, 'E']].forEach(function (p) { o += circ(p[0], p[1], 11, DIM) + t(p[0], p[1] + 4, p[2], { anchor: 'middle', size: 10, bold: true }); });
  return o + '</svg>';
})();

var graphRepSvg = (function () {
  var o = '<svg viewBox="0 0 680 230" role="img" aria-label="A 4-vertex undirected graph with edges 0-1, 0-2, 1-2, 1-3 shown side by side with its 4x4 Adjacency Matrix and its Adjacency List representation." style="' + S + ';max-width:680px;width:100%">';
  // Left: Graph
  o += rect(8, 12, 174, 206, 'var(--surface)', 6) + t(95, 32, 'Undirected Graph G', { anchor: 'middle', size: 12, bold: true });
  var pts = [[60, 82, '0'], [134, 82, '1'], [60, 164, '2'], [134, 164, '3']];
  o += line(60, 82, 134, 82, ACC, 1.8) + line(60, 82, 60, 164, ACC, 1.8) + line(134, 82, 60, 164, ACC, 1.8) + line(134, 82, 134, 164, ACC, 1.8);
  pts.forEach(function (p) { o += circ(p[0], p[1], 13, HI) + t(p[0], p[1] + 4, p[2], { anchor: 'middle', size: 11, bold: true }); });
  o += t(95, 204, 'V = 4, E = 4', { anchor: 'middle', size: 11, fill: 'var(--ink2)' });
  // Middle: Adjacency Matrix
  o += rect(196, 12, 214, 206, 'var(--surface)', 6) + t(303, 32, 'Adjacency Matrix O(V^2)', { anchor: 'middle', size: 12, bold: true });
  var mat = [[0, 1, 1, 0], [1, 0, 1, 1], [1, 1, 0, 0], [0, 1, 0, 0]];
  for (var c = 0; c < 4; c++) o += t(258 + c * 34, 58, String(c), { anchor: 'middle', size: 11, bold: true, fill: ACC });
  for (var r = 0; r < 4; r++) {
    o += t(228, 86 + r * 30, String(r), { anchor: 'middle', size: 11, bold: true, fill: ACC });
    for (var cc = 0; cc < 4; cc++) {
      var val = mat[r][cc];
      o += rect(243 + cc * 34, 68 + r * 30, 30, 24, val ? OK : DIM, 3) + t(258 + cc * 34, 84 + r * 30, String(val), { anchor: 'middle', size: 11, mono: true, bold: !!val });
    }
  }
  o += t(303, 204, 'Symmetric; 8 ones = 2E', { anchor: 'middle', size: 11, fill: 'var(--ink2)' });
  // Right: Adjacency List
  o += rect(424, 12, 248, 206, 'var(--surface)', 6) + t(548, 32, 'Adjacency List O(V + E)', { anchor: 'middle', size: 12, bold: true });
  var lists = [['0', ['1', '2']], ['1', ['0', '2', '3']], ['2', ['0', '1']], ['3', ['1']]];
  lists.forEach(function (row, ri) {
    var y = 66 + ri * 34;
    o += rect(438, y, 28, 24, HI, 3) + t(452, y + 16, row[0], { anchor: 'middle', size: 11, bold: true });
    var x = 482;
    row[1].forEach(function (nb) {
      o += arrow(x - 16, y + 12, x, y + 12, 'var(--ink2)');
      o += rect(x, y, 30, 24, OK, 3) + t(x + 15, y + 16, nb, { anchor: 'middle', size: 11, mono: true, bold: true });
      x += 46;
    });
    o += arrow(x - 16, y + 12, x - 2, y + 12, 'var(--ink2)') + t(x + 12, y + 16, 'NULL', { anchor: 'middle', size: 9, mono: true, fill: 'var(--ink2)' });
  });
  o += t(548, 204, 'Total list nodes = 2E = 8', { anchor: 'middle', size: 11, fill: 'var(--ink2)' });
  return o + '</svg>';
})();

var bfsSvg = (function () {
  var o = '<svg viewBox="0 0 680 250" role="img" aria-label="Breadth-First Search from vertex A showing levels L0 (A), L1 (B, C), L2 (D, E), and L3 (F), alongside the FIFO queue states at each step." style="' + S + ';max-width:680px;width:100%">';
  o += rect(10, 12, 355, 226, 'var(--surface)', 6) + t(187, 32, 'BFS Level-by-Level Expansion from A', { anchor: 'middle', size: 12, bold: true });
  // Level bands
  o += rect(22, 46, 72, 174, HI, 4) + t(58, 62, 'L0 (d=0)', { anchor: 'middle', size: 10, bold: true, fill: ACC });
  o += rect(106, 46, 76, 174, OK, 4) + t(144, 62, 'L1 (d=1)', { anchor: 'middle', size: 10, bold: true });
  o += rect(194, 46, 76, 174, DIM, 4) + t(232, 62, 'L2 (d=2)', { anchor: 'middle', size: 10, bold: true });
  o += rect(282, 46, 72, 174, HI, 4) + t(318, 62, 'L3 (d=3)', { anchor: 'middle', size: 10, bold: true, fill: ACC });
  // Edges (tree solid, non-tree dashed)
  o += line(58, 134, 144, 100, ACC, 2) + line(58, 134, 144, 174, ACC, 2);
  o += line(144, 100, 232, 100, ACC, 2) + line(144, 100, 232, 174, ACC, 2);
  o += line(144, 174, 232, 174, 'var(--ink2)', 1.3, true);
  o += line(232, 100, 318, 134, ACC, 2) + line(232, 174, 318, 134, 'var(--ink2)', 1.3, true);
  [[58, 134, 'A', HI], [144, 100, 'B', OK], [144, 174, 'C', OK], [232, 100, 'D', DIM], [232, 174, 'E', DIM], [318, 134, 'F', HI]].forEach(function (n) {
    o += circ(n[0], n[1], 14, 'var(--surface)', ACC) + t(n[0], n[1] + 4, n[2], { anchor: 'middle', size: 12, bold: true });
  });
  // Right: Queue trace
  o += rect(380, 12, 290, 226, 'var(--surface)', 6) + t(525, 32, 'FIFO Queue Trace', { anchor: 'middle', size: 12, bold: true });
  var steps = [
    ['Init', 'Q = [ A ]'],
    ['Pop A', 'Add B, C → Q = [ B, C ]'],
    ['Pop B', 'Add D, E → Q = [ C, D, E ]'],
    ['Pop C', 'E visited → Q = [ D, E ]'],
    ['Pop D', 'Add F → Q = [ E, F ]'],
    ['Pop E, F', 'Done → Order: A, B, C, D, E, F']
  ];
  steps.forEach(function (st, i) {
    var y = 48 + i * 30;
    o += rect(392, y, 66, 23, HI, 3) + t(425, y + 15, st[0], { anchor: 'middle', size: 10, bold: true });
    o += rect(464, y, 194, 23, DIM, 3) + t(472, y + 15, st[1], { size: 10, mono: true });
  });
  return o + '</svg>';
})();

var dfsSvg = (function () {
  var o = '<svg viewBox="0 0 680 245" role="img" aria-label="Depth-First Search on a directed graph showing discovery and finish timestamps (d/f) and all four edge types: Tree edge, Back edge indicating a cycle, Forward edge, and Cross edge." style="' + S + ';max-width:680px;width:100%">';
  o += rect(10, 12, 420, 220, 'var(--surface)', 6) + t(220, 32, 'DFS Timestamps (d/f) & Edge Classification', { anchor: 'middle', size: 12, bold: true });
  // Tree edges (solid ACC)
  o += arrow(130, 82, 82, 134, ACC) + arrow(82, 166, 82, 192, ACC) + arrow(150, 82, 234, 134, ACC) + arrow(246, 166, 246, 192, ACC);
  // Back edge C -> A (dashed ACC)
  o += '<path d="M 64,200 Q 22,135 122,72" stroke="' + ACC + '" stroke-width="1.8" stroke-dasharray="5 4" fill="none"/>' + head(92, 92, 122, 72, ACC);
  o += t(36, 136, 'Back', { size: 10, bold: true, fill: ACC });
  // Forward edge A -> E (curved right)
  o += '<path d="M 156,74 Q 290,82 262,196" stroke="var(--ink2)" stroke-width="1.5" stroke-dasharray="3 3" fill="none"/>' + head(272, 166, 262, 196, 'var(--ink2)');
  o += t(284, 122, 'Forward', { size: 10, bold: true, fill: 'var(--ink2)' });
  // Cross edge D -> B
  o += arrow(228, 150, 102, 150, 'var(--ink2)', true) + t(165, 144, 'Cross', { anchor: 'middle', size: 10, bold: true, fill: 'var(--ink2)' });
  var nodes = [
    [140, 70, 'A', '1/10'],
    [82, 150, 'B', '2/5'],
    [82, 206, 'C', '3/4'],
    [246, 150, 'D', '6/9'],
    [246, 206, 'E', '7/8']
  ];
  nodes.forEach(function (n) {
    o += circ(n[0], n[1], 15, OK, ACC) + t(n[0], n[1] + 4, n[2], { anchor: 'middle', size: 11, bold: true });
    o += t(n[0] + 22, n[1] + 4, n[3], { size: 10, mono: true, fill: 'var(--ink2)' });
  });
  // Legend box
  o += rect(444, 12, 226, 220, 'var(--surface)', 6) + t(557, 32, 'Edge Type Rules', { anchor: 'middle', size: 12, bold: true });
  var leg = [
    ['Tree edge', 'Discovers WHITE vertex', OK],
    ['Back edge', 'Points to GRAY ancestor', HI],
    ['Forward edge', 'Points to BLACK descendant', DIM],
    ['Cross edge', 'Points to other BLACK node', DIM]
  ];
  leg.forEach(function (item, idx) {
    var y = 48 + idx * 44;
    o += rect(456, y, 202, 36, item[2], 4);
    o += t(466, y + 15, item[0], { size: 11, bold: true });
    o += t(466, y + 29, item[1], { size: 10, fill: 'var(--ink2)' });
  });
  return o + '</svg>';
})();

var chainingSvg = (function () {
  var o = '<svg viewBox="0 0 680 250" role="img" aria-label="Separate Chaining hash table of size m = 7 with h(k) = k mod 7 storing keys 15, 22, 8, 10, 17, 20, showing linked-list chains at buckets 1, 3, and 6." style="' + S + ';max-width:680px;width:100%">';
  o += t(340, 22, 'Separate Chaining (m = 7, h(k) = k mod 7, keys: 15, 22, 8, 10, 17, 20)', { anchor: 'middle', size: 12, bold: true });
  var buckets = [
    ['0', []],
    ['1', ['15', '22', '8']],
    ['2', []],
    ['3', ['10', '17']],
    ['4', []],
    ['5', []],
    ['6', ['20']]
  ];
  buckets.forEach(function (b, i) {
    var y = 38 + i * 29;
    o += rect(36, y, 52, 23, b[1].length ? HI : DIM, 3) + t(62, y + 16, '[' + b[0] + ']', { anchor: 'middle', size: 11, mono: true, bold: true });
    var x = 114;
    if (!b[1].length) {
      o += arrow(88, y + 12, 112, y + 12, 'var(--ink2)') + t(134, y + 16, 'NULL', { anchor: 'middle', size: 10, mono: true, fill: 'var(--ink2)' });
    } else {
      b[1].forEach(function (k) {
        o += arrow(x - 26, y + 12, x, y + 12, ACC);
        o += rect(x, y, 52, 23, OK, 3) + t(x + 26, y + 16, k, { anchor: 'middle', size: 11, mono: true, bold: true });
        x += 78;
      });
      o += arrow(x - 26, y + 12, x - 4, y + 12, 'var(--ink2)') + t(x + 16, y + 16, 'NULL', { anchor: 'middle', size: 10, mono: true, fill: 'var(--ink2)' });
    }
  });
  o += rect(452, 54, 212, 152, 'var(--surface)', 6);
  o += t(558, 76, 'Chaining Summary', { anchor: 'middle', size: 12, bold: true });
  o += t(466, 102, 'n = 6 keys, m = 7 buckets', { size: 11 });
  o += t(466, 124, 'Load factor a = 6/7 = 0.86', { size: 11, fill: ACC, bold: true });
  o += t(466, 148, 'Bucket 1 has 3 colliding keys', { size: 11 });
  o += t(466, 170, '(15, 22, 8 all = 1 mod 7)', { size: 10, fill: 'var(--ink2)' });
  o += t(466, 194, 'a can exceed 1 (no table-full)', { size: 10, fill: 'var(--ink2)' });
  return o + '</svg>';
})();

var openAddrSvg = (function () {
  var o = '<svg viewBox="0 0 680 230" role="img" aria-label="Side-by-side comparison of Linear Probing versus Double Hashing for m = 7 and keys 10, 17, 24, 31, showing a contiguous primary cluster in Linear Probing versus spread-out slots in Double Hashing." style="' + S + ';max-width:680px;width:100%">';
  o += t(340, 22, 'Open Addressing (m = 7, keys: 10, 17, 24, 31 — all have h1(k) = k mod 7 = 3)', { anchor: 'middle', size: 12, bold: true });
  // Left: Linear Probing
  o += rect(16, 38, 316, 176, 'var(--surface)', 6) + t(174, 58, 'Linear Probing: (k mod 7 + i) mod 7', { anchor: 'middle', size: 11, bold: true, fill: ACC });
  var lin = ['—', '—', '—', '10', '17', '24', '31'];
  lin.forEach(function (v, idx) {
    var x = 28 + idx * 42;
    o += t(x + 19, 84, String(idx), { anchor: 'middle', size: 10, mono: true, fill: 'var(--ink2)' });
    o += rect(x, 90, 38, 34, v === '—' ? DIM : HI, 4) + t(x + 19, 112, v, { anchor: 'middle', size: 11, mono: true, bold: v !== '—' });
  });
  o += line(154, 134, 320, 134, ACC, 2) + t(237, 152, 'Primary Cluster (slots 3–6)', { anchor: 'middle', size: 11, bold: true, fill: ACC });
  o += t(174, 176, 'Probes: 1 + 2 + 3 + 4 = 10 total probes', { anchor: 'middle', size: 11 });
  o += t(174, 198, 'Next key with h1 = 3 must walk 4 slots!', { anchor: 'middle', size: 10, fill: 'var(--ink2)' });
  // Right: Double Hashing
  o += rect(348, 38, 316, 176, 'var(--surface)', 6) + t(506, 58, 'Double Hashing: h2(k) = 5 - (k mod 5)', { anchor: 'middle', size: 11, bold: true });
  // 10 -> 3 (1 probe); 17 -> h2=3 -> 3,6 (2 probes); 24 -> h2=1 -> 3,4 (2 probes); 31 -> h2=4 -> 3,0 (2 probes)
  var dbl = ['31', '—', '—', '10', '24', '—', '17'];
  dbl.forEach(function (v, idx) {
    var x = 360 + idx * 42;
    o += t(x + 19, 84, String(idx), { anchor: 'middle', size: 10, mono: true, fill: 'var(--ink2)' });
    o += rect(x, 90, 38, 34, v === '—' ? DIM : OK, 4) + t(x + 19, 112, v, { anchor: 'middle', size: 11, mono: true, bold: v !== '—' });
  });
  o += t(506, 152, 'Different step sizes break up clusters', { anchor: 'middle', size: 11, bold: true });
  o += t(506, 176, 'Probes: 1 + 2 + 2 + 2 = 7 total probes', { anchor: 'middle', size: 11 });
  o += t(506, 198, 'h2(17)=3, h2(24)=1, h2(31)=4 → spread out', { anchor: 'middle', size: 10, fill: 'var(--ink2)' });
  return o + '</svg>';
})();

BEA.reg.lesson({
  id: 'cs-ds-graphs-hashing',
  title: 'Graphs and Hashing: Representations, BFS/DFS, Topological Sort, Hash Functions and Collision Resolution',
  kind: 'full',
  verifiedNote: 'Every numerical example, traversal trace, handshaking calculation, and hash-table probe sequence has been verified step by step against standard textbook definitions in Cormen et al. (CLRS, Introduction to Algorithms, 3rd/4th ed.), Mark Allen Weiss (Data Structures and Algorithm Analysis), Sartaj Sahni, Seymour Lipschutz (Schaum Outline), and NCERT Computer Science. All practice questions are AI-generated (labelled).',
  intro: {
    about: 'A complete, exam-ready chapter covering both syllabus unit DS.5 (Graphs) and syllabus unit DS.6 (Hashing). In the first half you will master graph terminology, degrees and the Handshaking Lemma, graph representations (Adjacency Matrix, Adjacency List, Incidence Matrix), Breadth-First Search (BFS), Depth-First Search (DFS) with timestamps and edge classification, spanning trees with Cayley’s formula, and topological sorting on DAGs. In the second half you will master direct-address tables vs hash tables, classical hash functions, load factor and the Pigeonhole Principle, Separate Chaining, Open Addressing (Linear Probing, Quadratic Probing, Double Hashing), tombstone deletion, dynamic rehashing, and real-world hashing applications.',
    why: 'Graphs and Hashing are the two highest-leverage topics in the Data Structures section of Bihar STET Paper II (Computer Science) and BPSC TRE Higher Secondary Computer Science. Examiners routinely ask direct numericals on the Handshaking Lemma, space/time comparison of adjacency matrices vs lists, BFS/DFS traversal orders and data structures, DAG topological sort, spanning-tree edge counts, load-factor complexity formulas, and step-by-step collision resolution with linear probing, quadratic probing, and double hashing.',
    outcomes: [
      'Classify graphs (undirected, directed, weighted, simple, complete, bipartite, connected, DAG) and apply the Handshaking Lemma and edge-count formulas cleanly.',
      'Choose between Adjacency Matrix, Adjacency List, and Incidence Matrix based on graph density and exact space/time trade-offs.',
      'Trace Breadth-First Search (BFS) using a queue to find shortest paths in unweighted graphs and test bipartiteness in O(V + E) time.',
      'Trace Depth-First Search (DFS) with discovery/finish timestamps, classify Tree/Back/Forward/Cross edges, detect cycles, and count connected components.',
      'Compute spanning-tree counts using Cayley’s formula and produce valid topological orderings of a DAG using both Kahn’s BFS algorithm and DFS finish times.',
      'Design and evaluate hash functions (division, mid-square, folding, multiplication) and justify why prime table sizes reduce collisions.',
      'Solve step-by-step insertion, search, probe-count, and tombstone-deletion numericals for Separate Chaining, Linear Probing, Quadratic Probing, and Double Hashing.'
    ],
    prereq: [
      'DS.1–DS.3 Arrays, linked lists, stacks (LIFO), and queues (FIFO)',
      'DS.4 Trees (root, parent, child, acyclic connected structure, recursion)',
      'Basic modular arithmetic (remainder k mod m, prime numbers, greatest common divisor)'
    ]
  },
  topics: [
    {
      id: 't1',
      title: '1. Graph terminology, degrees, handshaking lemma and special graph classes',
      level: 1,
      blocks: [
        { t: 'p', text: 'A **graph** is a non-linear data structure denoted as `G = (V, E)`, where `V` is a finite, non-empty set of **vertices** (also called **nodes**) and `E` is a finite set of **edges** (also called **arcs** or **links**) connecting pairs of vertices. While arrays and linked lists model linear sequences and trees model strict parent-child hierarchies, graphs model arbitrary many-to-many relationships: road highways between Bihar cities, friendships on a social network, hyperlinks on the web, prerequisite dependencies between university courses, and packet-routing meshes on the Internet.' },
        { t: 'p', text: 'We write `|V|` (often abbreviated `V` or `n`) for the number of vertices (the **order** of the graph) and `|E|` (often abbreviated `E` or `m`) for the number of edges (the **size** of the graph). Two vertices `u` and `v` joined by an edge are called **adjacent** (or **neighbours**), and the edge is said to be **incident** on both `u` and `v`.' },
        { t: 'callout', kind: 'analogy', title: 'Cities and roads across Bihar', text: 'Think of Patna, Gaya, Muzaffarpur, Bhagalpur and Darbhanga as **vertices**. A two-way highway between Patna and Gaya is an **undirected edge**; a one-way flyover ramp is a **directed edge**; the distance in kilometres printed on the highway signboard is the **edge weight**. Unlike a tree, a road map naturally contains round-trip loops (**cycles**) and multiple alternative routes between two cities.' },
        { t: 'svg', svg: graphTypesSvg, title: 'Core graph families: Complete (K_{4}), Weighted, Bipartite (K_{2,3}) and DAG', caption: 'Every graph problem starts by identifying whether edges have direction, weights, cycles, or bipartition.' },
        { t: 'h', text: 'Directed, undirected, weighted and simple graphs' },
        { t: 'terms', items: [
          ['Undirected graph', 'Every edge is an unordered pair `{u, v}` representing a two-way connection; `(u, v)` and `(v, u)` denote the same edge. Maximum simple edges = `V(V - 1) / 2`.'],
          ['Directed graph (digraph)', 'Every edge is an ordered pair `(u, v)` with a **tail** `u` and a **head** `v`, representing a one-way link from `u` to `v`. Maximum simple edges (without self-loops) = `V(V - 1)`.'],
          ['Weighted graph', 'Each edge carries a numerical **weight** or **cost** `w(u, v)` representing distance, latency, bandwidth, fare, or probability. An unweighted graph is a special case where every edge has weight `1`.'],
          ['Self-loop & parallel edges', 'A **self-loop** connects a vertex to itself `(u, u)`. **Parallel (multiple) edges** are two or more edges joining the same pair of endpoints. A **multigraph** allows parallel edges; a **pseudograph** allows both self-loops and parallel edges.'],
          ['Simple graph', 'A graph with **no self-loops** and **no parallel edges**. Unless an exam question explicitly states otherwise, graph algorithms assume a simple graph.']
        ] },
        { t: 'h', text: 'Degree, in-degree, out-degree and the Handshaking Lemma' },
        { t: 'p', text: 'In an **undirected graph**, the **degree** `deg(v)` of a vertex `v` is the number of edges incident on `v` (a self-loop, if present, contributes `2` to the degree because both of its endpoints touch `v`). A vertex of degree `0` is an **isolated vertex**, and a vertex of degree `1` is a **pendant vertex** (or leaf). If every vertex in `G` has the exact same degree `k`, the graph is called a **k-regular graph**.' },
        { t: 'p', text: 'Because every undirected edge has exactly two endpoints, summing the degrees of all vertices counts every edge exactly twice. This gives the famous **Handshaking Lemma**: `Σ deg(v) = 2|E|` over all `v ∈ V`. An immediate and favourite exam corollary is that **in any undirected graph, the number of vertices of odd degree is always even**. Why? Because the sum of all degrees (`2|E|`) is even, the sum of all even degrees is even, so the remaining sum of odd degrees must also be even — which is possible only if there is an even count of odd numbers!' },
        { t: 'p', text: 'In a **directed graph**, degree splits into two separate counts: **in-degree** `deg^{-}(v)` (number of edges entering `v`) and **out-degree** `deg^{+}(v)` (number of edges leaving `v`). Every directed edge leaves one vertex and enters one vertex, so the directed Handshaking Lemma states: `Σ deg^{+}(v) = Σ deg^{-}(v) = |E|`. A vertex with in-degree `0` is called a **source**, and a vertex with out-degree `0` is called a **sink**.' },
        { t: 'h', text: 'Walks, paths, cycles and special graph classes' },
        { t: 'list', items: [
          '**Walk vs Trail vs Path:** A **walk** is any alternating sequence of vertices and edges; a **trail** repeats no edges; a **simple path** repeats no vertices (and therefore no edges). A **cycle** is a closed simple path of length at least `3` in a simple undirected graph (or length `≥ 1` in a digraph) that starts and ends at the same vertex.',
          '**Complete graph (`K_{n}`):** A simple undirected graph in which every distinct pair of vertices is joined by an edge. It is `(n - 1)`-regular and has exactly `n(n - 1) / 2` edges. Examples: `K_{3}` is a triangle (`3` edges), `K_{4}` has `6` edges, `K_{5}` has `10` edges.',
          '**Connected vs Disconnected (Undirected):** An undirected graph is **connected** if a path exists between every pair of vertices; otherwise it breaks into two or more maximal connected subgraphs called **connected components**. Any connected graph on `V` vertices needs at least `V - 1` edges.',
          '**Strongly vs Weakly Connected (Directed):** A digraph is **strongly connected** if for every ordered pair `(u, v)`, there is a directed path from `u` to `v` AND from `v` to `u`. It is **weakly connected** if replacing every directed arrow with an undirected edge makes the underlying graph connected.',
          '**Bipartite graph:** A graph whose vertex set `V` can be partitioned into two disjoint sets `U` and `W` (`U ∩ W = ∅`, `U ∪ W = V`) such that every edge connects a vertex in `U` to a vertex in `W` (no edge stays inside `U` or inside `W`). Key theorem: **a graph is bipartite if and only if it contains no odd-length cycle**. A **complete bipartite graph `K_{m,n}`** has `m + n` vertices and `m × n` edges (maximum edges for `n` vertices is `⌊n^{2} / 4⌋`).',
          '**Directed Acyclic Graph (DAG):** A directed graph containing **no directed cycles**. DAGs model task scheduling, course prerequisites, build systems (`make`), and expression trees with shared subexpressions. Every finite non-empty DAG has at least one vertex with in-degree `0` and at least one vertex with out-degree `0`.'
        ] },
        { t: 'table', title: 'Quick reference: edge bounds for a simple graph with V vertices', head: ['Graph class', 'Minimum edges', 'Maximum edges', 'Key property'], rows: [
          ['Simple undirected graph', '0 (null graph)', 'V(V - 1) / 2', 'Handshaking: Σ deg(v) = 2E'],
          ['Connected undirected graph', 'V - 1 (a tree)', 'V(V - 1) / 2 (complete K_{V})', 'Single connected component'],
          ['Simple directed graph (no loops)', '0', 'V(V - 1)', 'Σ in-deg = Σ out-deg = E'],
          ['Simple bipartite graph (m + n = V)', '0', 'm × n ≤ ⌊V^{2} / 4⌋', 'No odd-length cycles; 2-colourable'],
          ['Directed Acyclic Graph (DAG)', '0', 'V(V - 1) / 2', 'Admits at least one topological sort']
        ] },
        { t: 'example', n: '1.1', level: 1, title: 'Applying the Handshaking Lemma and odd-degree theorem', problem: 'An undirected simple graph has 8 vertices with degrees 3, 3, 4, 2, 2, 4, 3, and 3. (a) How many edges does the graph have? (b) Can a graph exist with 5 vertices all of degree 3?', recognise: 'Sum of degrees equals 2E; number of odd-degree vertices must be even.', method: 'Sum the given degrees and divide by 2 for (a); check parity of odd-degree count for (b).', steps: [
          '(a) Sum of degrees = 3 + 3 + 4 + 2 + 2 + 4 + 3 + 3 = 24.',
          'By the Handshaking Lemma, 2E = 24, so E = 24 / 2 = 12 edges.',
          'Sanity check: there are 4 vertices of odd degree (3, 3, 3, 3), which is an even count, so this degree sequence is parity-valid.',
          '(b) For 5 vertices all of degree 3, Σ deg(v) = 5 × 3 = 15, which is odd. Since 2E must always be even (and 5 odd-degree vertices is an odd count), no such graph can exist.'
        ], answer: '(a) 12 edges. (b) No, impossible because Σ deg(v) = 15 is odd.', verify: 'In any undirected graph, 2E is even; 24 / 2 = 12 is an integer, whereas 15 / 2 = 7.5 is not.' },
        { t: 'example', n: '1.2', level: 2, title: 'Edge counts in Complete (K_{9}) and Complete Bipartite (K_{4,5}) graphs', problem: 'Compare the number of vertices, edges, and vertex degrees of the complete graph K_{9} and the complete bipartite graph K_{4,5}.', recognise: 'K_{n} has n(n - 1)/2 edges; K_{m,n} has m + n vertices and m × n edges.', method: 'Substitute n = 9 into K_{n} and m = 4, n = 5 into K_{m,n}.', steps: [
          'For K_{9}: V = 9 vertices, every vertex connects to the other 8 vertices, so deg(v) = 8 for all v.',
          'Edges in K_{9}: E = 9 × (9 - 1) / 2 = 9 × 8 / 2 = 36 edges.',
          'For K_{4,5}: V = 4 + 5 = 9 vertices split into set U (size 4) and set W (size 5).',
          'Edges in K_{4,5}: E = 4 × 5 = 20 edges. Each vertex in U has degree 5; each vertex in W has degree 4.'
        ], answer: 'K_{9}: 9 vertices, 36 edges, all degrees 8. K_{4,5}: 9 vertices, 20 edges, degrees 5 (in U) and 4 (in W).', verify: 'For K_{4,5}, Σ deg = 4 × 5 + 5 × 4 = 20 + 20 = 40 = 2 × 20. Also 20 = ⌊9^{2} / 4⌋, the maximum possible edges in any 9-vertex bipartite graph.' },
        { t: 'callout', kind: 'trap', title: 'Maximum edges in a DAG vs a general digraph', text: 'A simple directed graph on `V` vertices can have up to `V(V - 1)` edges because both `(u, v)` and `(v, u)` are allowed. A **DAG** can have at most `V(V - 1) / 2` edges, because including both `(u, v)` and `(v, u)` creates a 2-cycle! Never answer `V(V - 1)` for a DAG.' },
        { t: 'hinglish', text: '**Hinglish recap:** Graph `G = (V, E)` mein `V` vertices aur `E` edges hote hain. Undirected graph ka sabse zaroori formula **Handshaking Lemma** hai: `Σ deg(v) = 2E`, isliye odd degree wale vertices hamesha even ginti mein honge. Directed graph mein `Σ in-degree = Σ out-degree = E`. Bipartite graph mein koi bhi **odd-length cycle** nahi hoti, aur **DAG** (Directed Acyclic Graph) mein koi bhi directed cycle nahi hoti.' }
      ]
    },
    {
      id: 't2',
      title: '2. Graph representations: Adjacency Matrix, Adjacency List and Incidence Matrix',
      level: 1,
      blocks: [
        { t: 'p', text: 'Before any graph algorithm (BFS, DFS, shortest path, or MST) can run on a computer, the abstract set `G = (V, E)` must be stored in memory. The choice of representation directly controls both memory consumption and running time — for example, BFS runs in `O(V + E)` with an Adjacency List but degrades to `O(V^{2})` with an Adjacency Matrix. Three classical representations appear in every syllabus and exam: **Adjacency Matrix**, **Adjacency List**, and **Incidence Matrix** (plus the lightweight **Edge List** used by Kruskal’s algorithm).' },
        { t: 'svg', svg: graphRepSvg, title: 'Same 4-vertex graph stored as an Adjacency Matrix vs an Adjacency List', caption: 'In an undirected graph, the Adjacency Matrix is symmetric across the main diagonal and the Adjacency List stores each edge twice (total 2E nodes).' },
        { t: 'h', text: '1. Adjacency Matrix' },
        { t: 'p', text: 'An **Adjacency Matrix** represents a graph of `V` vertices (numbered `0` to `V - 1`) using a two-dimensional `V × V` array `A`. For an unweighted graph, `A[i][j] = 1` if there is an edge from vertex `i` to vertex `j`, and `0` otherwise. For a weighted graph, `A[i][j]` stores the edge weight `w(i, j)` (and `∞` or `0` or `NULL` when no edge exists).' },
        { t: 'list', items: [
          '**Symmetry:** For an undirected graph, `A[i][j] = A[j][i]`, so the matrix is **symmetric** and the main diagonal `A[i][i]` is all zeros (assuming no self-loops). The sum of row `i` equals `deg(i)`.',
          '**Directed graphs:** The matrix is generally asymmetric. The sum of row `i` equals `out-degree(i)`, and the sum of column `j` equals `in-degree(j)`.',
          '**Strengths:** Checking whether edge `(u, v)` exists takes **`O(1)`** time (a single array lookup `A[u][v]`), and adding or deleting an edge also takes `O(1)`. Ideal for **dense graphs** where `E ≈ V^{2}`.',
          '**Weaknesses:** Always consumes **`Θ(V^{2})`** space regardless of how few edges exist. Finding all neighbours of a vertex `u` requires scanning the entire row of length `V`, costing **`Θ(V)`** even if `u` has only one neighbour!'
        ] },
        { t: 'h', text: '2. Adjacency List' },
        { t: 'p', text: 'An **Adjacency List** stores an array `Adj` of size `V`, where `Adj[u]` is a linked list (or dynamic array/vector) containing only the vertices adjacent to `u`. For a weighted graph, each list node stores a pair `(v, weight)`. In an **undirected graph**, each edge `{u, v}` appears twice — `v` in `Adj[u]` and `u` in `Adj[v]` — so the total number of list nodes is `2E`. In a **directed graph**, each edge `(u, v)` appears once (in `Adj[u]`), so the total number of list nodes is `E`.' },
        { t: 'list', items: [
          '**Space complexity:** **`O(V + E)`** — dramatic savings for **sparse graphs** (such as road networks, social networks, and web graphs where `E ≪ V^{2}`).',
          '**Iterating neighbours:** Visiting all neighbours of `u` takes **`O(deg(u))`** time (or `O(out-deg(u))` in a digraph), which is why BFS and DFS sum over all vertices to achieve `O(V + E)`.',
          '**Edge lookup:** Testing whether `(u, v)` exists requires scanning `Adj[u]`, costing **`O(deg(u))`** (up to `O(V)` in the worst case), unless each list is stored as a hash set or balanced BST.',
          '**Reverse edges in digraphs:** Finding `in-degree(u)` requires scanning all `V` lists in `O(V + E)` time unless a separate reverse-adjacency list is maintained.'
        ] },
        { t: 'h', text: '3. Incidence Matrix and Edge List' },
        { t: 'p', text: 'An **Incidence Matrix** `M` is a `V × E` two-dimensional matrix whose rows represent vertices and whose columns represent edges. For an **undirected graph**, `M[i][e] = 1` if vertex `i` is an endpoint of edge `e`, and `0` otherwise (a self-loop is written as `2`); thus every column has sum `2`, and row `i` sums to `deg(i)`. For a **directed graph**, the standard convention puts `-1` at the tail (leaving vertex), `+1` at the head (entering vertex), and `0` elsewhere — so every column sums to `0`. Because its size is `V × E`, an Incidence Matrix takes **`O(V · E)`** space and is mainly used in electrical network analysis, linear algebra on graphs, and multigraphs (where parallel edges can be represented cleanly in separate columns, unlike a simple 0/1 Adjacency Matrix).' },
        { t: 'p', text: 'Finally, an **Edge List** simply stores an array of all `E` edges as tuples `(u, v)` or `(u, v, w)`. It uses just `O(E)` space and makes sorting edges by weight trivial (ideal for Kruskal’s MST and Bellman-Ford), though checking adjacency or finding neighbours takes `O(E)`.' },
        { t: 'table', title: 'Space and time complexity comparison of graph representations', head: ['Operation / Metric', 'Adjacency Matrix', 'Adjacency List', 'Incidence Matrix'], rows: [
          ['Space complexity', 'O(V^{2})', 'O(V + E)', 'O(V · E)'],
          ['Check if edge (u, v) exists', 'O(1)', 'O(deg(u))', 'O(E)'],
          ['Find all neighbours of u', 'O(V)', 'O(deg(u))', 'O(E)'],
          ['Add an edge', 'O(1)', 'O(1) (prepend)', 'O(V) (add column)'],
          ['Delete an edge (u, v)', 'O(1)', 'O(deg(u))', 'O(V · E)'],
          ['Add a new vertex', 'O(V^{2}) (resize)', 'O(1) amortised', 'O(V · E)'],
          ['Best suited for', 'Dense graphs (E ≈ V^{2})', 'Sparse graphs (E ≪ V^{2})', 'Multigraphs, algebraic analysis']
        ] },
        { t: 'example', n: '2.1', level: 1, title: 'Memory comparison: Adjacency Matrix vs Adjacency List on a sparse graph', problem: 'An undirected road network has V = 1,000 cities and E = 3,000 roads. Compare the memory needed by (a) a 4-byte-integer Adjacency Matrix and (b) a linked Adjacency List where each head pointer takes 4 bytes and each list node (vertex ID + next pointer) takes 8 bytes.', recognise: 'Sparse graph (E = 3V ≪ V^{2}) → Adjacency List should be far smaller.', method: 'Matrix = V^{2} × 4 bytes; Undirected List = V × 4 + 2E × 8 bytes.', steps: [
          '(a) Adjacency Matrix cells = 1,000 × 1,000 = 1,000,000 entries.',
          'Memory for matrix = 1,000,000 × 4 bytes = 4,000,000 bytes (approx. 3.81 MB).',
          '(b) Adjacency List head array = 1,000 × 4 bytes = 4,000 bytes.',
          'Undirected edges stored twice: 2E = 2 × 3,000 = 6,000 list nodes.',
          'Memory for list nodes = 6,000 × 8 bytes = 48,000 bytes.',
          'Total Adjacency List memory = 4,000 + 48,000 = 52,000 bytes (approx. 50.8 KB).'
        ], answer: 'Adjacency Matrix: 4,000,000 bytes (~3.81 MB). Adjacency List: 52,000 bytes (~50.8 KB) — about 77× smaller.', verify: 'Out of 1,000,000 matrix cells, only 6,000 are non-zero (0.6 % density), so 99.4 % of the matrix is wasted zeros.' },
        { t: 'example', n: '2.2', level: 2, title: 'Constructing Adjacency Matrix, Adjacency List and Incidence Matrix for a digraph', problem: 'A directed graph has vertices {A, B, C, D} and five edges: e_{1}=(A,B), e_{2}=(A,C), e_{3}=(B,D), e_{4}=(C,D), e_{5}=(D,A). Write its Adjacency Matrix, Adjacency List, and Incidence Matrix (using -1 for tail/leaving and +1 for head/entering), and verify degrees.', recognise: 'Directed graph: row sums of Adj Matrix = out-degree, column sums = in-degree; each column of Incidence Matrix sums to 0.', method: 'Fill A[u][v] = 1 for each directed edge (u, v), list outgoing neighbours, and fill M[u][e] = -1, M[v][e] = +1.', steps: [
          'Adjacency Matrix rows (columns A, B, C, D): A:[0,1,1,0], B:[0,0,0,1], C:[0,0,0,1], D:[1,0,0,0].',
          'Row sums (out-degrees): A = 2, B = 1, C = 1, D = 1 (sum = 5 = E).',
          'Column sums (in-degrees): A = 1, B = 1, C = 1, D = 2 (sum = 5 = E).',
          'Adjacency List: A → [B, C], B → [D], C → [D], D → [A] (total list nodes = 2 + 1 + 1 + 1 = 5 = E).',
          'Incidence Matrix (4 × 5, columns e_{1}..e_{5}): Row A: [-1, -1, 0, 0, +1]; Row B: [+1, 0, -1, 0, 0]; Row C: [0, +1, 0, -1, 0]; Row D: [0, 0, +1, +1, -1].'
        ], answer: 'Total 1s in Adjacency Matrix = 5; total list nodes = 5; every column of the 4 × 5 Incidence Matrix has one -1 and one +1.', verify: 'Notice Σ out-deg = Σ in-deg = 5, and in the Incidence Matrix every column sums to -1 + 1 = 0.' },
        { t: 'callout', kind: 'shortcut', title: 'Matrix powers count walks!', text: 'A favourite advanced MCQ fact: if `A` is the Adjacency Matrix of a graph, then the `(i, j)` entry of **`A^{k}`** (the matrix raised to the `k`-th power) equals the **exact number of walks of length `k`** from vertex `i` to vertex `j`. In particular, the diagonal entry `(A^{2})[i][i]` in an undirected simple graph equals `deg(i)`.' },
        { t: 'hinglish', text: '**Hinglish recap:** Dense graph (bahut saari edges) ke liye **Adjacency Matrix** achha hai kyunki edge check `O(1)` mein hota hai, par space hamesha `O(V^{2})` lagta hai. Sparse graph (kam edges, jaise road map ya social network) ke liye **Adjacency List** best hai — space sirf `O(V + E)` lagta hai aur BFS/DFS tez chalta hai. **Incidence Matrix** ka size `V × E` hota hai (rows = vertices, columns = edges).' }
      ]
    },
    {
      id: 't3',
      title: '3. Breadth-First Search (BFS): queue traversal, shortest paths and bipartiteness',
      level: 2,
      blocks: [
        { t: 'p', text: '**Breadth-First Search (BFS)** is a systematic graph traversal algorithm that explores a graph **level by level** (like ripples spreading outward when you drop a pebble in a pond). Starting from a chosen **source vertex `s`**, BFS first visits `s` (distance `0`), then visits all direct neighbours of `s` (distance `1`), then all unvisited neighbours of those vertices (distance `2`), and so on until every vertex reachable from `s` has been explored.' },
        { t: 'p', text: 'The core data structure that enforces this level-by-level order is a **FIFO Queue** (First-In, First-Out). Because graphs can contain cycles — unlike trees — BFS must also maintain a `visited` boolean array (or CLRS three-colour array: **WHITE** = undiscovered, **GRAY** = discovered and currently in the queue, **BLACK** = completely processed) so that no vertex is enqueued more than once. Crucially, a vertex MUST be marked **visited immediately when it is enqueued**, NOT when it is dequeued; marking on dequeue allows the same vertex to be pushed into the queue multiple times before it is popped.' },
        { t: 'svg', svg: bfsSvg, title: 'BFS level-by-level expansion and FIFO queue trace from source A', caption: 'Solid arrows form the BFS shortest-path tree; dashed edges are non-tree cross edges connecting already-visited vertices.' },
        { t: 'h', text: 'Step-by-step BFS algorithm' },
        { t: 'list', items: [
          '**Step 1 (Initialise):** Mark all vertices as unvisited (`dist[v] = ∞`, `parent[v] = NULL`). Set `visited[s] = true`, `dist[s] = 0`, and enqueue `s` into an empty queue `Q`.',
          '**Step 2 (Main loop):** While `Q` is not empty, dequeue the front vertex `u`. Process (print) `u`.',
          '**Step 3 (Explore neighbours):** For every neighbour `v` in `Adj[u]`, if `visited[v]` is false, mark `visited[v] = true`, set `dist[v] = dist[u] + 1`, `parent[v] = u`, and enqueue `v` at the rear of `Q`.',
          '**Step 4 (Disconnected graphs):** If the graph has multiple components and you want to visit all vertices, wrap Steps 1–3 in an outer loop over every vertex `v ∈ V` and start a new BFS whenever `visited[v]` is still false.'
        ] },
        { t: 'h', text: 'Time and space complexity of BFS' },
        { t: 'p', text: 'Every reachable vertex is enqueued and dequeued **at most once**, contributing `O(V)` queue operations. When `u` is dequeued, BFS scans its adjacency list `Adj[u]`. Across the entire run, each adjacency list is scanned at most once: total edge inspections are `2E` in an undirected graph and `E` in a directed graph. Therefore, with an **Adjacency List**, BFS runs in **`O(V + E)`** time. With an **Adjacency Matrix**, scanning the entire row of `u` takes `Θ(V)` per vertex, giving **`O(V^{2})`** time. Auxiliary space is **`O(V)`** for the `visited` array, `dist`/`parent` arrays, and the queue (which can hold up to `V - 1` vertices in a star graph).' },
        { t: 'h', text: 'Key properties and applications of BFS' },
        { t: 'list', items: [
          '**Shortest path in unweighted graphs:** Because BFS explores all vertices at distance `k` before discovering any vertex at distance `k + 1`, the very first time BFS discovers a vertex `v`, `dist[v]` is guaranteed to be the **minimum number of edges** from `s` to `v`. Tracing `parent` pointers back to `s` recovers the shortest path. (Warning: BFS does NOT guarantee shortest paths in **weighted** graphs with unequal weights — use Dijkstra or Bellman-Ford there.)',
          '**BFS Tree:** The `parent` pointers form a rooted spanning tree of the connected component of `s`. In an undirected graph, every non-tree edge connects vertices whose BFS levels differ by **at most 1** (either same level or adjacent levels) — BFS never produces a back edge jumping two or more levels.',
          '**Testing bipartiteness (2-colouring):** Colour `s` Red; every time BFS discovers a neighbour `v` of `u`, give `v` the opposite colour. If BFS ever sees an edge `(u, v)` where `u` and `v` already have the **same colour**, the graph contains an odd cycle and is **not bipartite**.',
          '**Other real-world uses:** Finding all connected components of an undirected graph, peer-to-peer broadcasting, web crawlers (exploring pages within `k` clicks), social-network "degrees of separation", and finding shortest augmenting paths in the Edmonds-Karp maximum-flow algorithm.'
        ] },
        { t: 'example', n: '3.1', level: 2, title: 'Complete BFS trace and unweighted shortest path', problem: 'Perform BFS starting from vertex A on the undirected graph with adjacency lists (in alphabetical order): A:[B, C], B:[A, D, E], C:[A, E], D:[B, F], E:[B, C, F], F:[D, E]. Give the BFS visit order, shortest distance of every vertex from A, and one shortest path from A to F.', recognise: 'BFS uses a FIFO queue and marks vertices visited upon enqueue.', method: 'Maintain Queue Q, visited set, dist[], and parent[] step by step.', steps: [
          'Init: visited = {A}, dist[A] = 0, parent[A] = NULL, Q = [A].',
          'Dequeue A (visit A): unvisited neighbours B, C → mark visited, dist[B] = 1 (parent A), dist[C] = 1 (parent A). Q = [B, C].',
          'Dequeue B (visit B): A already visited; unvisited neighbours D, E → mark visited, dist[D] = 2 (parent B), dist[E] = 2 (parent B). Q = [C, D, E].',
          'Dequeue C (visit C): neighbours A and E are both already visited (no enqueues). Q = [D, E].',
          'Dequeue D (visit D): B visited; unvisited neighbour F → mark visited, dist[F] = 3 (parent D). Q = [E, F].',
          'Dequeue E (visit E): B, C, F all visited. Q = [F]. Dequeue F (visit F): D, E all visited. Q = [].'
        ], answer: 'BFS order: A, B, C, D, E, F. Distances from A: A=0, B=1, C=1, D=2, E=2, F=3. Shortest path A → B → D → F (length 3).', verify: 'All 6 vertices visited once; no shorter path from A to F exists because F is not adjacent to A, B, or C.' },
        { t: 'example', n: '3.2', level: 2, title: 'Using BFS to test whether a graph is bipartite', problem: 'Test bipartiteness using BFS 2-colouring on (a) the 4-cycle 1–2–3–4–1, and (b) the same graph after adding chord edge 2–4.', recognise: 'Bipartite iff 2-colourable with no same-colour edge.', method: 'Start BFS at vertex 1 with colour Red (R) and alternate Red/Blue (B) across each level.', steps: [
          '(a) Start at 1 (R), Q = [1]. Pop 1 → colour neighbours 2 (B) and 4 (B), Q = [2, 4].',
          'Pop 2 (B) → neighbour 1 is R (ok), discover 3 (R), Q = [4, 3].',
          'Pop 4 (B) → neighbours 1 (R) and 3 (R) both differ from B (ok). Pop 3 (R) → all neighbours B. No conflict → Bipartite with sets {1, 3} and {2, 4}.',
          '(b) Now add edge 2–4. Pop 1 (R) → colour 2 (B) and 4 (B). When popping 2 (B), neighbour 4 is already coloured B (same colour!). Conflict detected immediately.'
        ], answer: '(a) Bipartite ({1, 3} and {2, 4}). (b) Not bipartite (edge 2–4 creates the odd 3-cycle 1–2–4–1).', verify: 'A cycle of even length 4 is bipartite; adding 2–4 introduces triangles of odd length 3.' },
        { t: 'callout', kind: 'mistake', title: 'Marking visited on dequeue instead of enqueue', text: 'In Example 3.1, vertex `E` is adjacent to both `B` and `C`. Because `E` is marked visited when `B` enqueues it, `C` skips `E` later. If a student mistakenly marks vertices visited only when dequeued, `C` pushes a duplicate copy of `E` into the queue, wasting time and corrupting `parent` pointers.' },
        { t: 'hinglish', text: '**Hinglish recap:** BFS mein **Queue (FIFO)** use hoti hai aur graph **level by level** explore hota hai. Time complexity Adjacency List ke saath **`O(V + E)`** aur Adjacency Matrix ke saath **`O(V^{2})`** hoti hai. Unweighted graph mein shortest path nikalne ke liye BFS sabse best algorithm hai, aur isi se 2-colouring karke check karte hain ki graph **bipartite** hai ya nahi.' }
      ]
    },
    {
      id: 't4',
      title: '4. Depth-First Search (DFS): recursion/stack, timestamps, edge types and cycle detection',
      level: 2,
      blocks: [
        { t: 'p', text: '**Depth-First Search (DFS)** explores a graph by plunging as deep as possible along each branch before **backtracking** to the most recent vertex that still has unexplored neighbours. Whereas BFS uses a FIFO queue to expand outward in concentric rings, DFS uses a **LIFO Stack** — either implicitly via the **function call stack (recursion)** or explicitly via an iterative stack data structure.' },
        { t: 'p', text: 'In the standard CLRS formulation, DFS maintains a global `time` counter starting at `0`, a three-colour status array (**WHITE** = unvisited, **GRAY** = discovered and currently active on the recursion stack, **BLACK** = completely finished and popped from the stack), and two timestamps for every vertex `u`: its **discovery time `d[u]`** (recorded when `u` turns GRAY) and its **finish time `f[u]`** (recorded when all neighbours of `u` have been explored and `u` turns BLACK). Every vertex therefore receives two distinct integers from `1` to `2V`, with `1 ≤ d[u] < f[u] ≤ 2V`.' },
        { t: 'svg', svg: dfsSvg, title: 'DFS tree with discovery/finish timestamps (d/f) and edge classification', caption: 'In a directed graph, DFS classifies every edge into one of four categories; a Back edge (pointing to a GRAY ancestor) proves a cycle exists.' },
        { t: 'h', text: 'Parenthesis Theorem and the four DFS edge types' },
        { t: 'p', text: 'Because DFS uses a stack, the discovery/finish intervals `[d[u], f[u]]` and `[d[v], f[v]]` of any two vertices behave like properly nested parentheses (**Parenthesis Theorem**): either the intervals are **completely disjoint** (neither vertex is a descendant of the other in the DFS forest), or one interval is **strictly contained** inside the other (`d[u] < d[v] < f[v] < f[u]`, meaning `v` is a descendant of `u`). Using vertex colours at the moment edge `(u, v)` is first inspected, DFS partitions all edges of a directed graph into four mutually exclusive classes:' },
        { t: 'table', title: 'Classification of edge (u, v) when first explored during DFS', head: ['Edge type', 'Colour of v when (u, v) is explored', 'Timestamp relation', 'Appears in undirected DFS?'], rows: [
          ['Tree edge', 'WHITE (newly discovered)', 'd[u] < d[v] < f[v] < f[u]', 'Yes'],
          ['Back edge', 'GRAY (currently on recursion stack)', 'd[v] ≤ d[u] < f[u] ≤ f[v]', 'Yes (proves a cycle)'],
          ['Forward edge', 'BLACK (finished descendant of u)', 'd[u] < d[v] < f[v] < f[u]', 'No (impossible in undirected)'],
          ['Cross edge', 'BLACK (finished non-descendant)', 'd[v] < f[v] < d[u] < f[u]', 'No (impossible in undirected)']
        ] },
        { t: 'callout', kind: 'exam', title: 'Undirected DFS has ONLY Tree and Back edges!', text: 'A classic STET / GATE / TRE conceptual question: in an **undirected** graph, DFS produces **only Tree edges and Back edges** — Forward edges and Cross edges never occur (any edge to an already-visited vertex must go to an ancestor, because if it had been finished earlier it would already have traversed this undirected edge in the opposite direction!).' },
        { t: 'h', text: 'Complexity, cycle detection and connected components' },
        { t: 'p', text: 'Just like BFS, DFS visits every vertex once and inspects every adjacency list once, giving **`O(V + E)`** time with an **Adjacency List** and **`O(V^{2})`** time with an **Adjacency Matrix**. Auxiliary space is **`O(V)`** for the colour/timestamp arrays and the recursion stack (whose depth reaches `V` on a long path graph). Notice that DFS does **not** guarantee shortest paths in unweighted graphs — it can take a long winding detour before hitting the target.' },
        { t: 'list', items: [
          '**Cycle detection in a directed graph:** A directed graph contains a cycle **if and only if** DFS encounters at least one **Back edge** — an edge `(u, v)` pointing to a vertex `v` that is currently **GRAY** (on the active recursion stack). Reaching a **BLACK** vertex is NOT a cycle (it is merely a forward or cross edge).',
          '**Cycle detection in an undirected graph:** While running DFS from `u` with parent `p`, if we see an edge to an already-visited neighbour `v` such that **`v ≠ p`** (not the immediate parent we just came from), then the graph has a cycle.',
          '**Connected components (undirected):** Run an outer loop over all vertices `v = 1..V`. Each time `v` is still WHITE, increment `components++` and call `DFS(v)`. The number of top-level DFS calls equals the exact number of connected components (the trees formed are called a **DFS forest**).',
          '**Advanced DFS applications:** Finding **Strongly Connected Components (SCCs)** in a digraph via Kosaraju’s (two DFS passes) or Tarjan’s (single DFS pass) algorithm, finding **articulation points (cut vertices)** and **bridges** in `O(V + E)`, solving mazes/backtracking puzzles, and computing **topological sort** (Topic 5).'
        ] },
        { t: 'example', n: '4.1', level: 2, title: 'Tracing DFS timestamps and classifying all four edge types', problem: 'Run recursive DFS starting at A (exploring neighbours in alphabetical order) on the directed graph A:[B, D, E], B:[C], C:[A], D:[B, E], E:[]. Compute (d[v], f[v]) for every vertex and classify every edge.', recognise: 'Track global clock (1..2V) and colour (WHITE/GRAY/BLACK) on entry and exit of each recursive call.', method: 'Increment time on discovery (d) and on finish (f); inspect target colour at the moment each edge is tested.', steps: [
          'Call DFS(A): time = 1 → d[A] = 1 (A = GRAY). Test A → B (WHITE) → Tree edge.',
          'Call DFS(B): time = 2 → d[B] = 2 (B = GRAY). Test B → C (WHITE) → Tree edge.',
          'Call DFS(C): time = 3 → d[C] = 3 (C = GRAY). Test C → A: A is GRAY → Back edge (cycle A → B → C → A). Finish C: f[C] = 4 (BLACK).',
          'Return to B: no more neighbours. Finish B: f[B] = 5 (BLACK).',
          'Return to A: next neighbour A → D (WHITE) → Tree edge. Call DFS(D): d[D] = 6 (GRAY).',
          'In D: test D → B (B is BLACK, [2,5] disjoint from D) → Cross edge. Test D → E (WHITE) → Tree edge. Call DFS(E): d[E] = 7, no neighbours, f[E] = 8 (BLACK). Finish D: f[D] = 9 (BLACK).',
          'Return to A: final neighbour A → E (E is BLACK, d[A]=1 < d[E]=7 so E is a descendant) → Forward edge. Finish A: f[A] = 10 (BLACK).'
        ], answer: 'Timestamps: A(1/10), B(2/5), C(3/4), D(6/9), E(7/8). Tree: A→B, B→C, A→D, D→E; Back: C→A; Cross: D→B; Forward: A→E.', verify: 'All 10 timestamps (1..2V = 1..10) are used once; intervals [3,4] ⊂ [2,5] ⊂ [1,10] and [7,8] ⊂ [6,9] ⊂ [1,10] obey the Parenthesis Theorem.' },
        { t: 'example', n: '4.2', level: 2, title: 'Counting connected components and detecting cycles with undirected DFS', problem: 'An undirected graph has 7 vertices {1..7} and edges {1-2, 2-3, 1-3, 4-5, 5-6}. Use DFS to find all connected components and determine which component contains a cycle.', recognise: 'Outer loop over unvisited vertices counts components; any visited neighbour other than parent indicates a cycle.', method: 'Run DFS from the smallest unvisited vertex until all 7 vertices are visited.', steps: [
          'Start DFS(1, parent=NULL): visits 1 → 2 (parent 1) → 3 (parent 2). At 3, neighbour 1 is already visited and 1 ≠ parent(3) = 2 → Cycle detected (1–2–3–1)! Component 1 = {1, 2, 3}.',
          'Next unvisited vertex is 4. Start DFS(4, parent=NULL): visits 4 → 5 (parent 4) → 6 (parent 5). At 6, only neighbour is 5 = parent(6) → no cycle. Component 2 = {4, 5, 6}.',
          'Next unvisited vertex is 7. Start DFS(7, parent=NULL): no neighbours → no cycle. Component 3 = {7}.'
        ], answer: '3 connected components: {1, 2, 3}, {4, 5, 6}, and {7}. Only component {1, 2, 3} contains a cycle.', verify: 'Notice component 1 has 3 vertices and 3 edges (≥ V, so a cycle is forced), component 2 has 3 vertices and 2 edges (a tree), and component 3 has 1 vertex and 0 edges.' },
        { t: 'callout', kind: 'trap', title: 'Iterative DFS vs Recursive DFS visit order', text: 'When implementing DFS iteratively with an explicit stack, pushing neighbours `[B, C, D]` in left-to-right order causes `D` to be popped **first** (LIFO). To match the exact visit order of recursive DFS, push neighbours onto the stack in **reverse** order (`D, C, B`). Also remember that in a directed graph, encountering a visited (BLACK) vertex does NOT mean there is a cycle — only a **GRAY** (in-stack) vertex proves a cycle.' },
        { t: 'hinglish', text: '**Hinglish recap:** DFS mein **Stack** ya **Recursion** use hoti hai — pehle ek raaste par jitna gehra ja sakte ho jaao, phir **backtrack** karo. Time complexity wahi hai: Adjacency List mein **`O(V + E)`** aur Matrix mein **`O(V^{2})`**. Directed graph mein cycle pakadne ka pakka rule: agar **GRAY** (abhi stack par maujood) vertex par edge jaye (**Back edge**), toh cycle pakki hai. Undirected DFS mein sirf Tree aur Back edges hote hain.' }
      ]
    },
    {
      id: 't5',
      title: '5. Spanning trees, Cayley’s formula and Topological Sorting on DAGs',
      level: 3,
      blocks: [
        { t: 'p', text: 'Two of the most tested structural ideas built directly on top of BFS and DFS are **Spanning Trees** (for connected undirected graphs) and **Topological Sorting** (for Directed Acyclic Graphs). Both appear regularly as formula numericals and step-by-step ordering MCQs in Bihar STET and BPSC TRE.' },
        { t: 'h', text: 'Spanning trees and Cayley’s formula' },
        { t: 'p', text: 'Given a connected, undirected graph `G = (V, E)`, a **spanning tree** `T = (V, E_{T})` is a subgraph that includes **all `V` vertices** of `G`, is **connected**, and contains **no cycles** (it is a tree). Every spanning tree of a graph on `V` vertices satisfies three ironclad properties:' },
        { t: 'list', items: [
          '**Exact edge count:** A spanning tree always has **exactly `V - 1` edges**. To turn a connected graph with `E` edges into a spanning tree, you must remove exactly **`E - (V - 1) = E - V + 1`** edges (this quantity is called the **circuit rank** or fundamental cycle count).',
          '**Minimally connected & maximally acyclic:** Removing **any single edge** from a spanning tree disconnects it into two components; adding **any single non-tree edge** creates **exactly one cycle**.',
          '**Existence & count:** A disconnected graph has **no spanning tree** (only a **spanning forest** with `V - k` edges where `k` is the number of connected components). For a **complete graph `K_{n}`** on `n` labelled vertices, **Cayley’s Formula** states that the exact number of distinct spanning trees is **`n^{n-2}`** (for `n ≥ 2`). Thus `K_{2}` has `1`, `K_{3}` has `3`, `K_{4}` has `16`, and `K_{5}` has `125` spanning trees.',
          '**Minimum Spanning Tree (MST):** When edges have weights, a spanning tree whose sum of edge weights is minimum is an **MST**. **Kruskal’s algorithm** sorts edges by weight and greedily adds the lightest edge that does not form a cycle (using Disjoint-Set Union, `O(E log E)`). **Prim’s algorithm** grows a single tree from a start vertex by repeatedly adding the lightest edge crossing the cut to an unvisited vertex (`O(E log V)` with a binary heap, or `O(V^{2})` with an adjacency matrix). If all edge weights are **distinct**, the MST is guaranteed to be **unique**.'
        ] },
        { t: 'h', text: 'Topological Sorting of a Directed Acyclic Graph (DAG)' },
        { t: 'p', text: 'A **topological sort** (or **topological ordering**) of a directed graph `G = (V, E)` is a linear ordering of all its vertices such that **for every directed edge `(u, v) ∈ E`, vertex `u` appears strictly before vertex `v` in the ordering**. Think of dressing in the morning (socks before shoes, shirt before jacket) or taking college courses (Data Structures before Algorithms): every prerequisite must come before the task that depends on it.' },
        { t: 'p', text: 'A directed graph has a valid topological ordering **if and only if it is a DAG** (has no directed cycle). If there were a cycle `u → v → … → u`, no vertex on the cycle could appear first! Also note that a DAG may have **multiple valid topological orders**; its topological order is **unique** if and only if the DAG contains a **Hamiltonian directed path** (a directed path passing through every vertex, meaning consecutive vertices in the order are always linked by an edge).' },
        { t: 'h', text: 'Two standard O(V + E) algorithms for Topological Sort' },
        { t: 'table', title: 'Comparison of Kahn’s BFS algorithm vs DFS Finish-Time algorithm', head: ['Aspect', 'Kahn’s Algorithm (BFS / In-degree)', 'DFS Reverse Finish-Time Algorithm'], rows: [
          ['Core idea', 'Repeatedly remove a vertex with `in-degree = 0` and decrement neighbours’ in-degrees', 'Run full DFS; push each vertex onto a stack when it finishes (`f[u]`), then pop all'],
          ['Data structure', 'Queue (or Min-Heap for lexicographically smallest order) + `in-degree[]` array', 'Recursion stack + Output stack (or reverse list of finish times)'],
          ['Time complexity', 'O(V + E) with Adjacency List', 'O(V + E) with Adjacency List'],
          ['Cycle detection', 'If fewer than `V` vertices are output, the graph has a cycle!', 'If DFS sees a Back edge (to a GRAY vertex), the graph has a cycle!']
        ] },
        { t: 'example', n: '5.1', level: 2, title: 'Spanning tree edge removal and Cayley’s Formula numericals', problem: '(a) A connected undirected graph has 10 vertices and 24 edges. How many edges must be removed to form a spanning tree? (b) How many distinct labelled spanning trees exist in K_{4}, K_{5}, and K_{6}?', recognise: 'Spanning tree has V - 1 edges; complete graph K_{n} has n^{n-2} spanning trees.', method: 'Compute E - (V - 1) for (a) and n^{n-2} for (b).', steps: [
          '(a) A spanning tree on V = 10 vertices must have V - 1 = 9 edges.',
          'Edges to remove = 24 - 9 = 15 edges.',
          '(b) By Cayley’s Formula (n^{n-2}):',
          'For K_{4} (n = 4): 4^{4-2} = 4^{2} = 16 spanning trees.',
          'For K_{5} (n = 5): 5^{5-2} = 5^{3} = 125 spanning trees.',
          'For K_{6} (n = 6): 6^{6-2} = 6^{4} = 1,296 spanning trees.'
        ], answer: '(a) 15 edges must be removed. (b) K_{4}: 16; K_{5}: 125; K_{6}: 1,296.', verify: 'For K_{3} (a triangle), removing any 1 of the 3 edges gives a spanning tree, matching 3^{3-2} = 3^{1} = 3.' },
        { t: 'example', n: '5.2', level: 3, title: 'Topological sort of a course-prerequisite DAG using both Kahn’s BFS and DFS', problem: 'Find a valid topological ordering of the 6-vertex DAG with edges C1→C3, C1→C4, C2→C4, C2→C5, C3→C6, C4→C6, C5→C6 using (a) Kahn’s BFS algorithm (FIFO queue, alphabetical order) and (b) DFS reverse finish-time algorithm.', recognise: 'Directed edges with no cycles → DAG. Both Kahn’s and DFS produce valid (possibly different) topological orders.', method: 'Track in-degrees for Kahn’s; track finish times for DFS and reverse them.', steps: [
          '(a) Initial in-degrees: C1=0, C2=0, C3=1, C4=2, C5=1, C6=3. Enqueue zero-in-degree vertices: Q = [C1, C2].',
          'Dequeue C1 (out: C1): decrement C3 (1→0, enqueue) and C4 (2→1). Q = [C2, C3].',
          'Dequeue C2 (out: C1, C2): decrement C4 (1→0, enqueue) and C5 (1→0, enqueue). Q = [C3, C4, C5].',
          'Dequeue C3 (out: C1, C2, C3): decrement C6 (3→2). Dequeue C4 (out: C1..C4): decrement C6 (2→1). Dequeue C5 (out: C1..C5): decrement C6 (1→0, enqueue C6).',
          'Dequeue C6 → Kahn’s order: C1, C2, C3, C4, C5, C6 (6 vertices output → confirmed DAG).',
          '(b) DFS starting C1..C6: DFS(C1) visits C3 → C6 (finishes 1st, f=4) → C3 finishes (f=5) → visits C4 (f=7) → C1 finishes (f=8). Then DFS(C2) visits C5 (f=11) → C2 finishes (f=12).',
          'Sort by decreasing finish time: C2(12), C5(11), C1(8), C4(7), C3(5), C6(4) → DFS order: C2, C5, C1, C4, C3, C6.'
        ], answer: 'Kahn’s order: C1, C2, C3, C4, C5, C6. DFS order: C2, C5, C1, C4, C3, C6 (both valid!).', verify: 'Check every edge (u, v) in both orders: C1 precedes C3 & C4; C2 precedes C4 & C5; C3, C4, C5 all precede C6.' },
        { t: 'callout', kind: 'mistake', title: 'Using discovery time instead of reverse finish time in DFS topological sort', text: 'Students often mistakenly output vertices in DFS **discovery order** (`d[u]`). That fails whenever an edge points to a vertex discovered earlier in another branch! Always use **decreasing finish time (`f[u]`)** — equivalently, push each vertex onto a stack right before returning from `DFS(u)`, then pop the stack.' },
        { t: 'hinglish', text: '**Hinglish recap:** Connected undirected graph ke **spanning tree** mein hamesha **`V - 1`** edges hote hain aur koi cycle nahi hoti; complete graph `K_{n}` ke total spanning trees **`n^{n-2}`** (Cayley’s formula) hote hain. **Topological sort** sirf **DAG** par lagta hai — ya toh **Kahn’s BFS** (in-degree `0` wale vertices queue mein daalo) ya **DFS reverse finish time** se `O(V + E)` mein nikal jaata hai.' }
      ]
    },
    {
      id: 't6',
      title: '6. Hashing fundamentals: Direct-Address Tables vs Hash Tables and Hash Functions',
      level: 1,
      blocks: [
        { t: 'p', text: 'In syllabus unit DS.6, we move from graph traversal to the fastest average-case lookup structure in computer science: **Hashing**. Searching an unsorted array takes `O(n)` time; searching a sorted array with Binary Search or a balanced BST (AVL / Red-Black tree) takes `O(log n)` time. **Hashing** achieves **`O(1)` average time** for `insert`, `search`, and `delete` by computing a key’s array index **directly from the key’s value** instead of comparing keys one by one.' },
        { t: 'h', text: 'Direct-Address Table vs Hash Table' },
        { t: 'p', text: 'Suppose every key comes from a small universe `U = {0, 1, 2, …, 99}` (for instance, roll numbers `0..99` in a single classroom). We can simply allocate an array `T[0..99]` and store record `k` directly at `T[k]`. That is a **Direct-Address Table**: `insert`, `search`, and `delete` all take **worst-case `O(1)`** with zero collisions. However, what if keys are 12-digit Aadhaar numbers, 10-digit mobile numbers, or arbitrary variable names in a compiler? The universe `|U|` is astronomical (`10^{12}` or more) even though we may store only `n = 5,000` active records! Allocating an array of size `|U|` is completely impossible.' },
        { t: 'p', text: 'A **Hash Table** solves this by allocating a compact array `T[0 .. m - 1]` of size `m` (proportional to the actual number of stored keys `n`, not `|U|`) and using a deterministic **hash function** `h : U → {0, 1, …, m - 1}` that maps any key `k` from the huge universe `U` into a valid slot index `h(k)` (called the **hash value** or **home address**). When two distinct keys `k_{1} ≠ k_{2}` map to the same slot `h(k_{1}) = h(k_{2})`, we get a **collision** (the two keys are called **synonyms**).' },
        { t: 'callout', kind: 'analogy', title: 'Library shelf numbering vs Direct Addressing', text: 'If a library had only 100 possible book IDs (`0..99`), it could build 100 permanent cubbies — one per ID (**direct addressing**). In reality, books have 13-digit ISBNs. Instead of building `10^{13}` cubbies, a librarian applies a rule (say, take the last 3 digits `ISBN mod 997`) to assign each book to one of 997 shelves (**hashing**). Two books occasionally land on the same shelf (**collision**), which the library handles with a clear tie-breaking rule (**collision resolution**).' },
        { t: 'h', text: 'Properties of a good hash function' },
        { t: 'list', items: [
          '**Deterministic:** The same key `k` must **always** produce the exact same hash index `h(k)` (never depend on random numbers or timestamps).',
          '**Uniform distribution (Simple Uniform Hashing):** Keys should be spread as evenly as possible across all `m` buckets `{0, …, m - 1}` to minimise collisions.',
          '**Fast to compute:** Computing `h(k)` should take `O(1)` time (for fixed-size keys) or `O(|k|)` (linear in string length), using cheap arithmetic or bitwise operations.',
          '**Uses all parts of the key (Avalanche effect):** Changing even a single digit or character of `k` should change `h(k)` unpredictably, preventing patterned keys (like `EMP001, EMP002, EMP003`) from clustering.'
        ] },
        { t: 'h', text: 'Classical hash functions' },
        { t: 'table', title: 'Four classical hash functions tested in STET and BPSC TRE', head: ['Method', 'Formula / Rule', 'How it works', 'Key design note'], rows: [
          ['Division Method', 'h(k) = k mod m', 'Take the remainder when key `k` is divided by table size `m`.', 'Fastest & most common; choose **`m` as a prime** not close to a power of 2 or 10.'],
          ['Mid-Square Method', 'h(k) = middle r digits of k^{2}', 'Square the key `k`, then extract the middle digits (or bits) to form an index in `0..m-1`.', 'All digits of `k` influence the middle of `k^{2}`; watch for integer overflow on large keys.'],
          ['Folding Method', 'Split `k` into chunks, sum them, drop carry', '**Shift folding** adds chunks directly; **Boundary folding** reverses alternate chunks before adding.', 'Great when keys are long (e.g., 10-digit phone or account numbers).'],
          ['Multiplication Method', 'h(k) = ⌊m · (k · A mod 1)⌋', 'Multiply `k` by constant `A ∈ (0, 1)` (Knuth suggests `A ≈ (√5 - 1)/2 ≈ 0.6180339887`), take fractional part, multiply by `m`, floor.', 'Choice of `m` is **not critical** — powers of 2 (`m = 2^{p}`) work very cleanly!']
        ] },
        { t: 'h', text: 'Why table size m should be prime in the Division Method' },
        { t: 'p', text: 'Choosing `m` carelessly in `h(k) = k mod m` can destroy uniformity. If **`m = 2^{p}`** (a power of 2), then `k mod 2^{p}` simply extracts the **lowest `p` bits** of `k` and completely ignores all higher bits! If **`m = 10^{p}`**, it extracts only the last `p` decimal digits (so keys ending in `0` or `5` all collide). Even worse, if `m = 2^{p} - 1` and keys are ASCII strings interpreted in base `2^{p}`, permuting characters of a string produces the exact same remainder (`"cat"` and `"act"` collide!). Picking **`m` as a prime number not close to an exact power of 2** ensures every bit of `k` participates in the remainder and breaks up arithmetic progressions (like keys spaced by 4 or 8 bytes in memory).' },
        { t: 'p', text: 'For **string keys** (like `"patna"` or `"score"`), modern hash tables convert characters into an integer using a **polynomial rolling hash**: `h(s) = (s[0]·p^{L-1} + s[1]·p^{L-2} + … + s[L-1]) mod m` (evaluated efficiently in `O(L)` via Horner’s rule with a small prime base `p = 31` or `37`). Simply summing ASCII codes (`s[0] + s[1] + …`) is a poor string hash because anagrams (`"listen"` and `"silent"`) always collide.' },
        { t: 'example', n: '6.1', level: 1, title: 'Computing Division, Mid-Square, and Folding hashes for key k = 4567', problem: 'Compute the hash value of key k = 4567 using: (a) Division method with prime m = 97, (b) Mid-Square method for table size m = 100 (2 middle digits), (c) Shift Folding with 2-digit chunks (m = 100), and (d) Boundary Folding with 2-digit chunks (m = 100).', recognise: 'Apply each method’s exact arithmetic formula carefully.', method: 'Divide by 97 for (a); square and pick middle 2 digits for (b); split 45|67 and add for (c)/(d).', steps: [
          '(a) Division (m = 97): 4567 ÷ 97 = 47 remainder 8 (since 47 × 97 = 4559, and 4567 - 4559 = 8). So h(4567) = 8.',
          '(b) Mid-Square (m = 100): 4567^{2} = 20,857,489 (8 digits: 208[57]489). Extracting the 2 middle digits gives h(4567) = 57.',
          '(c) Shift Folding: split 4567 into 45 and 67. Sum = 45 + 67 = 112. Drop the leading carry (112 mod 100) → h(4567) = 12.',
          '(d) Boundary Folding: reverse the second chunk (67 → 76). Sum = 45 + 76 = 121. Drop carry (121 mod 100) → h(4567) = 21.'
        ], answer: '(a) 8, (b) 57, (c) 12, (d) 21.', verify: '47 × 97 + 8 = 4559 + 8 = 4567; 4567 × 4567 = 20,857,489; 45 + 67 = 112; 45 + 76 = 121.' },
        { t: 'example', n: '6.2', level: 2, title: 'Computing the Multiplication Method hash with Knuth’s constant', problem: 'Using the Multiplication Method h(k) = ⌊m · (k · A mod 1)⌋ with m = 1,000 and Knuth’s constant A ≈ 0.6180339887, find h(12345).', recognise: 'Multiply k by A, keep only the fractional part, multiply by m, and take the floor.', method: 'Compute k·A, strip the integer part, scale by 1,000, and floor.', steps: [
          'Multiply k × A = 12345 × 0.6180339887 ≈ 7629.62959.',
          'Extract the fractional part: (k · A mod 1) = 7629.62959 - 7629 = 0.62959.',
          'Scale by m = 1,000: 1000 × 0.62959 = 629.59.',
          'Take the floor: ⌊629.59⌋ = 629.'
        ], answer: 'h(12345) = 629.', verify: '12345 × 0.618 = 7629.21 and 12345 × 0.00003399 ≈ 0.4196, summing to 7629.6296 → fractional part 0.6296 → slot 629.' },
        { t: 'hinglish', text: '**Hinglish recap:** Direct-address table tab kaam karta hai jab key range chhoti ho, par bade universe ke liye **Hash Table** aur **Hash Function** `h(k)` use hota hai jo average **`O(1)`** mein search deta hai. Sabse popular **Division Method** (`k mod m`) hai jisme `m` ko **prime number** (power of 2 se door) rakhna chahiye; **Multiplication Method** mein `m` prime hona zaroori nahi hota.' }
      ]
    },
    {
      id: 't7',
      title: '7. Load factor, Pigeonhole Principle, collisions and Separate Chaining',
      level: 2,
      blocks: [
        { t: 'p', text: 'No matter how clever a hash function is, collisions are mathematically unavoidable whenever the key universe `|U|` exceeds the table size `m`. By the **Pigeonhole Principle**, if you map `|U| > m` possible keys into `m` slots, at least two distinct keys must hash to the same slot — and if you actually insert `n > m` keys into `m` buckets, at least one bucket is guaranteed to hold **`⌈n / m⌉ ≥ 2`** keys. Even when `n` is much smaller than `m`, the **Birthday Paradox** makes collisions appear surprisingly early: in a table of `m = 365` slots, inserting just `23` random keys already gives more than a `50 %` probability of at least one collision!' },
        { t: 'h', text: 'Load factor (α)' },
        { t: 'p', text: 'The single most important performance metric of any hash table is its **load factor**, denoted by **`α = n / m`**, where `n` is the number of keys currently stored in the table and `m` is the total number of slots (buckets). Intuitively, `α` measures how full the table is — and in Separate Chaining, `α` equals the **exact average length of a bucket chain**. Notice a vital distinction: in **Open Addressing** (Topic 8), every key lives directly inside the array of `m` slots, so **`0 ≤ α ≤ 1`** always; in **Separate Chaining**, chains can grow outside the array, so **`α` can be greater than `1`**.' },
        { t: 'svg', svg: chainingSvg, title: 'Separate Chaining (Open Hashing) with m = 7 and h(k) = k mod 7', caption: 'Keys 15, 22, and 8 all hash to slot 1 and are linked together in bucket 1; empty slots simply store NULL.' },
        { t: 'h', text: 'Separate Chaining (Open Hashing / Closed Addressing)' },
        { t: 'p', text: 'In **Separate Chaining** (also called **Open Hashing** because keys overflow *outside* the table array, or **Closed Addressing** because every key stays strictly at its own home bucket `h(k)`), each slot `T[i]` stores a pointer to the head of a **linked list** (chain) containing all keys that hashed to index `i`. Let us trace the three core operations:' },
        { t: 'list', items: [
          '**Insert(k):** Compute `i = h(k)` and insert `k` at the **head** of list `T[i]`. Assuming we do not check for duplicates (or we assume `k` is new), insertion takes **worst-case `O(1)`** time! (If duplicates must be prevented, we first scan the chain in `O(1 + α)` time.)',
          '**Search(k):** Compute `i = h(k)` and traverse the linked list at `T[i]` comparing each node against `k`. Stop as soon as `k` is found, or at `NULL` if absent.',
          '**Delete(k):** Compute `i = h(k)`, locate `k` in `T[i]`, and unlink its node. With a **doubly linked list** (when given a pointer to the node), deletion is `O(1)`; searching and deleting by key takes the same time as `Search(k)`. Unlike Open Addressing, Separate Chaining needs **no tombstone markers** for deletion!'
        ] },
        { t: 'h', text: 'Time complexity under Simple Uniform Hashing (SUHA)' },
        { t: 'p', text: 'Under the **Simple Uniform Hashing Assumption (SUHA)** — each key is equally likely to hash to any of the `m` slots independently of other keys — the expected length of every chain is `α = n / m`. Textbooks give two exact expected-probe formulas that you must memorise for exams:' },
        { t: 'table', title: 'Complexity of Separate Chaining (n keys, m buckets, α = n / m)', head: ['Operation', 'Average case (SUHA)', 'Worst case (all keys collide)', 'Notes'], rows: [
          ['Insert (at head, no dup check)', 'O(1)', 'O(1)', 'Pointer update at `T[h(k)]`'],
          ['Unsuccessful Search', 'Θ(1 + α)', 'Θ(n)', 'Must inspect hash slot + entire chain of average length `α`'],
          ['Successful Search', 'Θ(1 + α / 2)', 'Θ(n)', 'On average finds the target halfway down the chain (`1 + α/2`)'],
          ['Delete (by key)', 'Θ(1 + α / 2)', 'Θ(n)', 'Clean linked-list unlink; no tombstones needed']
        ] },
        { t: 'p', text: 'If we keep `m = Θ(n)` (so `α = n / m = O(1)` is bounded by a small constant such as `α ≤ 1`), then **all three operations run in `O(1)` expected time**. In the pathological worst case where a poor hash function sends all `n` keys into the same single bucket, the hash table degenerates into one linked list of length `n`, giving **`Θ(n)`** search time. Modern production libraries (such as Java 8+ `HashMap`) even convert a long bucket chain (length `≥ 8`) into a balanced **Red-Black Tree**, capping worst-case lookup at `O(log n)`!' },
        { t: 'callout', kind: 'trap', title: 'Open Hashing vs Open Addressing — do NOT mix up the names!', text: 'Examiners love this terminology trap: **Separate Chaining** is called **Open Hashing** (records are stored *outside* the table array), whereas **Linear/Quadratic Probing and Double Hashing** are called **Open Addressing** or **Closed Hashing** (all records are stored *inside* the table array). Remember: **Open Hashing = Separate Chaining**; **Closed Hashing = Open Addressing**.' },
        { t: 'example', n: '7.1', level: 1, title: 'Building a Separate Chaining table and computing average search probes', problem: 'Insert keys 15, 22, 8, 10, 17, 20 (in that order, appending to each bucket chain) into a Separate Chaining hash table of size m = 7 using h(k) = k mod 7. Find the load factor α, theoretical expected successful/unsuccessful search costs, and actual average comparisons for a successful search across the 6 stored keys.', recognise: 'Compute k mod 7 for each key, group into buckets, then compute α = n/m and exact node positions.', method: 'Hash each key mod 7; sum 1-based positions of all 6 keys and divide by 6.', steps: [
          '15 mod 7 = 1 → Bucket 1: [15].',
          '22 mod 7 = 1 → Bucket 1: [15 → 22].',
          '8 mod 7 = 1 → Bucket 1: [15 → 22 → 8].',
          '10 mod 7 = 3 → Bucket 3: [10].',
          '17 mod 7 = 3 → Bucket 3: [10 → 17].',
          '20 mod 7 = 6 → Bucket 6: [20]. Buckets 0, 2, 4, 5 are empty.',
          'Load factor α = n / m = 6 / 7 ≈ 0.857. Theoretical SUHA: unsuccessful = 1 + α ≈ 1.86; successful = 1 + α/2 ≈ 1.43.',
          'Actual comparisons to find each stored key: 15(1), 22(2), 8(3), 10(1), 17(2), 20(1). Total = 1 + 2 + 3 + 1 + 2 + 1 = 10. Average = 10 / 6 ≈ 1.67 comparisons.'
        ], answer: 'α = 6/7 ≈ 0.86; theoretical successful = 1.43, unsuccessful = 1.86; actual average successful = 10/6 ≈ 1.67 comparisons.', verify: 'Total keys across buckets = 3 + 2 + 1 = 6 = n. Average bucket length = 6/7 = α.' },
        { t: 'example', n: '7.2', level: 2, title: 'Choosing minimum prime table size from a target load factor', problem: 'A hash table using Separate Chaining must store n = 1,200 keys such that the expected number of comparisons for an unsuccessful search (1 + α) does not exceed 2.5. Find the smallest prime table size m that satisfies this requirement, and state the minimum guaranteed max-bucket size by the Pigeonhole Principle.', recognise: 'Set 1 + n/m ≤ 2.5, solve for m, then find the smallest prime ≥ that bound.', method: 'Solve α ≤ 1.5 → m ≥ n / 1.5, then test integers upward for primality.', steps: [
          'Requirement: 1 + α ≤ 2.5 ⇒ α ≤ 1.5.',
          'Substitute α = n / m: 1200 / m ≤ 1.5 ⇒ m ≥ 1200 / 1.5 = 800.',
          'Check candidates ≥ 800 for primality: 800 (even), 801 (div by 3), 803 (11 × 73), 805 (div by 5), 807 (div by 3), 809 (not divisible by any prime ≤ √809 ≈ 28.4 → PRIME!).',
          'With m = 809 and n = 1200, Pigeonhole Principle guarantees at least one bucket holds ⌈1200 / 809⌉ = ⌈1.483⌉ = 2 keys.'
        ], answer: 'Smallest prime m = 809 (giving α ≈ 1.483 and unsuccessful search ≈ 2.483 ≤ 2.5); at least one bucket must have ≥ 2 keys.', verify: '1200 / 809 = 1.4833, so 1 + 1.4833 = 2.4833 ≤ 2.5, whereas for m = 797, 1 + 1200/797 = 2.5056 > 2.5.' },
        { t: 'hinglish', text: '**Hinglish recap:** Load factor **`α = n / m`** batata hai ki table kitni bhari hai. **Pigeonhole Principle** kehta hai ki agar `n > m` keys hain toh collision 100 % hoga. **Separate Chaining** (Open Hashing) mein har bucket par linked list hoti hai: insert `O(1)`, unsuccessful search **`1 + α`**, successful search **`1 + α / 2`**, worst case `O(n)`. Isme `α > 1` bhi chal sakta hai aur deletion bilkul aasaan hai.' }
      ]
    },
    {
      id: 't8',
      title: '8. Open Addressing (Closed Hashing): Linear Probing, Quadratic Probing and Double Hashing',
      level: 3,
      blocks: [
        { t: 'p', text: 'In **Open Addressing** (also called **Closed Hashing**), **all keys are stored directly inside the hash table array `T[0 .. m - 1]` itself** — there are no linked lists and no dynamic pointer allocations. When a new key `k` hashes to a slot `h(k)` that is already occupied, we systematically inspect (**probe**) a deterministic sequence of alternative slots `h(k, 0), h(k, 1), h(k, 2), …, h(k, m - 1)` until we find an empty slot. Because every key occupies one array cell, the load factor **can never exceed 1** (`0 ≤ α = n / m ≤ 1`), and Open Addressing shines in cache-friendly environments (contiguous array memory) as long as `α` stays comfortably below `0.7`.' },
        { t: 'svg', svg: openAddrSvg, title: 'Linear Probing (primary clustering) vs Double Hashing on the same colliding keys', caption: 'When four keys all hash to slot 3, Linear Probing piles them into contiguous slots 3–6 (10 probes), whereas Double Hashing uses distinct step sizes to scatter them (7 probes).' },
        { t: 'h', text: '1. Linear Probing and Primary Clustering' },
        { t: 'p', text: '**Linear Probing** searches sequentially forward one slot at a time, wrapping around the end of the array: **`h(k, i) = (h′(k) + i) mod m`** for `i = 0, 1, 2, …, m - 1`. It is trivially easy to implement and has excellent CPU cache locality because consecutive probes hit adjacent memory addresses.' },
        { t: 'p', text: 'However, Linear Probing suffers severely from **Primary Clustering**: long contiguous runs of occupied slots build up and **grow faster the longer they become**. Why? Any key whose home hash lands *anywhere* inside a cluster of length `L` must walk all the way to the end of the cluster and extend it to length `L + 1` — and even worse, two separate clusters can merge into one giant cluster! Under Knuth’s classic analysis for Linear Probing, expected probes grow as `½(1 + 1/(1 - α))` for a successful search and `½(1 + 1/(1 - α)^{2})` for an unsuccessful search (at `α = 0.9`, an unsuccessful search already averages `50.5` probes!).' },
        { t: 'h', text: '2. Quadratic Probing and Secondary Clustering' },
        { t: 'p', text: '**Quadratic Probing** breaks up contiguous runs by jumping in quadratic increments: **`h(k, i) = (h′(k) + c_{1}·i + c_{2}·i^{2}) mod m`** (most commonly `c_{1} = 0, c_{2} = 1`, giving `(h′(k) + i^{2}) mod m` so offsets are `+0, +1, +4, +9, +16, …`). This eliminates primary clustering, because keys hashing to nearby slots `h` and `h + 1` no longer pile into the exact same contiguous block.' },
        { t: 'p', text: 'Quadratic Probing has two subtle drawbacks you must know for exams: (1) **Secondary Clustering** — two distinct keys with the **same home address** `h′(k_{1}) = h′(k_{2})` still follow the exact same probe sequence; and (2) **Incomplete table coverage** — unlike Linear Probing (which visits all `m` slots), Quadratic Probing may cycle through only a subset of slots and fail to find an empty slot even when the table is not full! Key theorem: **if `m` is prime and the table is at most half full (`α ≤ 0.5`, i.e., `n < m / 2`), Quadratic Probing with `(h′(k) + i^{2}) mod m` is guaranteed to find an empty slot within `⌈m / 2⌉` probes**.' },
        { t: 'h', text: '3. Double Hashing (Best Open Addressing Scheme)' },
        { t: 'p', text: '**Double Hashing** uses **two independent hash functions** `h_{1}(k)` (for the home slot) and `h_{2}(k)` (for the probe step size): **`h(k, i) = (h_{1}(k) + i · h_{2}(k)) mod m`**. Because the step size `h_{2}(k)` depends on the key `k` itself, two keys with the same home slot `h_{1}(k_{1}) = h_{1}(k_{2})` almost always have **different step sizes** `h_{2}(k_{1}) ≠ h_{2}(k_{2})` and immediately diverge! Thus Double Hashing eliminates **both primary clustering and secondary clustering**, approaching ideal uniform hashing (`Θ(m^{2})` distinct probe sequences instead of `Θ(m)`).' },
        { t: 'p', text: 'Two mandatory rules govern the second hash function `h_{2}(k)`: (1) **`h_{2}(k)` must NEVER evaluate to `0`** (otherwise every probe stays stuck at `h_{1}(k)` forever!), and (2) **`h_{2}(k)` must be relatively prime to `m` (`gcd(h_{2}(k), m) = 1`)** so the probe sequence visits every single slot `0..m - 1` before repeating. The textbook recipe is to pick **`m` prime** and set **`h_{2}(k) = R - (k mod R)`** where `R` is a prime smaller than `m` (or `h_{2}(k) = 1 + (k mod (m - 1))`); this guarantees `1 ≤ h_{2}(k) ≤ m - 1`, automatically satisfying both rules!' },
        { t: 'table', title: 'Comparison of Open Addressing collision-resolution strategies', head: ['Technique', 'Probe formula h(k, i)', 'Primary clustering?', 'Secondary clustering?', 'Visits all m slots?'], rows: [
          ['Linear Probing', '(h′(k) + i) mod m', 'Yes (severe)', 'Yes', 'Always (for any m)'],
          ['Quadratic Probing', '(h′(k) + c_{1}i + c_{2}i^{2}) mod m', 'No', 'Yes (mild)', 'Only guaranteed if `m` prime & `α ≤ 0.5`'],
          ['Double Hashing', '(h_{1}(k) + i · h_{2}(k)) mod m', 'No', 'No', 'Always if `gcd(h_{2}(k), m) = 1` and `h_{2}(k) ≠ 0`']
        ] },
        { t: 'p', text: 'Under **Uniform Hashing** (closely approximated by Double Hashing) with load factor `α < 1`, CLRS proves that the expected number of probes is at most **`1 / (1 - α)`** for an unsuccessful search (and insertion), and at most **`(1 / α) · ln(1 / (1 - α))`** for a successful search. For example, at `α = 0.5` (half full), an unsuccessful search averages at most `1 / 0.5 = 2` probes, and a successful search averages at most `2 ln 2 ≈ 1.39` probes!' },
        { t: 'example', n: '8.1', level: 2, title: 'Linear Probing insertion trace and probe count (m = 10)', problem: 'Insert keys 23, 43, 13, 27, 33, 53 (in order) into an initially empty hash table of size m = 10 using Linear Probing with h(k, i) = (k mod 10 + i) mod 10. Show the final slot of each key and total number of probes.', recognise: 'Linear Probing steps +1 mod 10 on every collision until an empty slot is found.', method: 'Compute k mod 10 and increment index by 1 for each occupied slot encountered.', steps: [
          'Insert 23: 23 mod 10 = 3 (empty) → T[3] = 23 (1 probe).',
          'Insert 43: 43 mod 10 = 3 (occupied) → probe 4 (empty) → T[4] = 43 (2 probes).',
          'Insert 13: 13 mod 10 = 3 (occ) → 4 (occ) → 5 (empty) → T[5] = 13 (3 probes).',
          'Insert 27: 27 mod 10 = 7 (empty) → T[7] = 27 (1 probe).',
          'Insert 33: 33 mod 10 = 3 (occ) → 4 (occ) → 5 (occ) → 6 (empty) → T[6] = 33 (4 probes).',
          'Insert 53: 53 mod 10 = 3 (occ) → 4 → 5 → 6 → 7 (occupied by 27!) → 8 (empty) → T[8] = 53 (6 probes).'
        ], answer: 'Final slots: T[3]=23, T[4]=43, T[5]=13, T[6]=33, T[7]=27, T[8]=53. Total probes = 1 + 2 + 3 + 1 + 4 + 6 = 17 (avg 2.83).', verify: 'Notice how key 53 had to jump across key 27 at slot 7 — a textbook demonstration of primary cluster merging.' },
        { t: 'example', n: '8.2', level: 3, title: 'Quadratic Probing trace and secondary clustering (m = 11)', problem: 'Insert keys 22, 33, 44, 55, 11 into an empty hash table of size m = 11 using Quadratic Probing h(k, i) = (k mod 11 + i^{2}) mod 11. Find the final slot of each key and total probes.', recognise: 'All five keys are multiples of 11, so h′(k) = 0 for all; probe offsets are 0, 1, 4, 9, 16 mod 11.', method: 'Evaluate (0 + i^{2}) mod 11 for i = 0, 1, 2, 3, 4.', steps: [
          'Insert 22: i=0 → (0 + 0) mod 11 = 0 (empty) → T[0] = 22 (1 probe).',
          'Insert 33: i=0 → 0 (occ); i=1 → (0 + 1) mod 11 = 1 (empty) → T[1] = 33 (2 probes).',
          'Insert 44: i=0 → 0, i=1 → 1, i=2 → (0 + 4) mod 11 = 4 (empty) → T[4] = 44 (3 probes).',
          'Insert 55: i=0 → 0, i=1 → 1, i=2 → 4, i=3 → (0 + 9) mod 11 = 9 (empty) → T[9] = 55 (4 probes).',
          'Insert 11: i=0 → 0, i=1 → 1, i=2 → 4, i=3 → 9, i=4 → (0 + 16) mod 11 = 5 (empty) → T[5] = 11 (5 probes).'
        ], answer: 'Final slots: T[0]=22, T[1]=33, T[4]=44, T[5]=11, T[9]=55. Total probes = 1 + 2 + 3 + 4 + 5 = 15.', verify: 'Since m = 11 is prime and n = 5 ≤ ⌊11/2⌋ = 5 (α ≤ 0.5), Quadratic Probing is mathematically guaranteed to succeed.' },
        { t: 'example', n: '8.3', level: 3, title: 'Double Hashing insertion trace and comparison with Linear Probing (m = 7)', problem: 'Insert keys 10, 17, 24, 31 into an empty hash table of size m = 7 using Double Hashing with h_{1}(k) = k mod 7 and h_{2}(k) = 5 - (k mod 5). Show each key’s slot, probe count, and compare total probes against Linear Probing.', recognise: 'All four keys have h_{1}(k) = 3, but each has a different step size h_{2}(k).', method: 'Compute h_{1}(k), and on collision compute h_{2}(k) and step (h_{1} + i · h_{2}) mod 7.', steps: [
          'Insert 10: h_{1}(10) = 10 mod 7 = 3 (empty) → T[3] = 10 (1 probe).',
          'Insert 17: h_{1}(17) = 3 (occ). h_{2}(17) = 5 - (17 mod 5) = 5 - 2 = 3. i=1 → (3 + 3) mod 7 = 6 (empty) → T[6] = 17 (2 probes).',
          'Insert 24: h_{1}(24) = 3 (occ). h_{2}(24) = 5 - (24 mod 5) = 5 - 4 = 1. i=1 → (3 + 1) mod 7 = 4 (empty) → T[4] = 24 (2 probes).',
          'Insert 31: h_{1}(31) = 3 (occ). h_{2}(31) = 5 - (31 mod 5) = 5 - 1 = 4. i=1 → (3 + 4) mod 7 = 0 (empty) → T[0] = 31 (2 probes).'
        ], answer: 'Final slots: T[0]=31, T[3]=10, T[4]=24, T[6]=17. Total probes = 1 + 2 + 2 + 2 = 7 (vs 1 + 2 + 3 + 4 = 10 for Linear Probing).', verify: 'Notice h_{2}(k) ∈ {1, 2, 3, 4, 5}, never 0, and always coprime to prime m = 7.' },
        { t: 'hinglish', text: '**Hinglish recap:** Open Addressing (Closed Hashing) mein saari keys table array ke **andar** hi rakhi jaati hain, isliye `α ≤ 1` zaroori hai. **Linear Probing** (`+1`) mein **primary clustering** hoti hai; **Quadratic Probing** (`+i^{2}`) primary clustering hatata hai par **secondary clustering** reh jaati hai (`m` prime aur `α ≤ 0.5` chahiye); **Double Hashing** (`+ i·h_{2}(k)`) dono clustering khatam karta hai — bas yaad rakho `h_{2}(k)` kabhi `0` nahi hona chahiye aur `m` se coprime hona chahiye.' }
      ]
    },
    {
      id: 't9',
      title: '9. Deletion in Open Addressing (Tombstones), Rehashing and Hashing Applications',
      level: 2,
      blocks: [
        { t: 'p', text: 'Two operational details separate a textbook sketch of a hash table from a working system — and both are favourite conceptual questions in STET and BPSC TRE: **how deletion works in Open Addressing without breaking search chains**, and **how a hash table grows dynamically when its load factor gets too high**.' },
        { t: 'h', text: 'Deletion in Open Addressing: the Tombstone (DELETED) marker' },
        { t: 'p', text: 'Suppose keys `10`, `17`, and `24` all hash to slot `3` in a Linear Probing table (`m = 7`), so they end up in slots `3`, `4`, and `5`. Now suppose we delete `17` from slot `4`. What happens if we simply erase slot `4` and mark it **`EMPTY`**? The next time someone calls `Search(24)`, the algorithm hashes `24` to slot `3` (sees `10`), steps to slot `4`, sees **`EMPTY`**, and **prematurely concludes that `24` is not in the table** — even though `24` is sitting right there in slot `5`!' },
        { t: 'p', text: 'To prevent breaking probe chains, every slot in an Open Addressing table has **three distinct states**, not two: **`EMPTY`** (never used), **`OCCUPIED`** (holds a live key), and **`DELETED`** (also called a **tombstone** — previously held a key that was deleted). The three operations treat tombstones with precise rules:' },
        { t: 'list', items: [
          '**Search(k):** Continues probing past **both** `OCCUPIED` (non-matching) slots **and** `DELETED` tombstones; stops **only** when it finds `k`, hits a truly **`EMPTY`** slot, or completes all `m` probes.',
          '**Delete(k):** Runs `Search(k)`. If `k` is found at slot `j`, replaces `T[j]` with the **`DELETED` (tombstone)** marker instead of `EMPTY`.',
          '**Insert(k):** Probes forward to verify `k` is not already present (if duplicates are disallowed), while remembering the **first `DELETED` slot** encountered along the way. Once it reaches `EMPTY`, it inserts `k` into that first remembered tombstone slot (reusing dead space!) or into the `EMPTY` slot if no tombstone was seen.'
        ] },
        { t: 'callout', kind: 'trap', title: 'Why heavy deletions degrade Open Addressing even when n is small', text: 'Tombstones keep `Search` correct, but they **do not terminate unsuccessful searches**! If a table undergoes thousands of insertions and deletions, nearly every empty slot turns into a `DELETED` tombstone, forcing every unsuccessful search to scan almost all `m` slots in **`O(m)`** time even if only 5 live keys remain. The cure is **rehashing** (which drops all tombstones) or using **Separate Chaining** when deletions are frequent.' },
        { t: 'h', text: 'Rehashing and Dynamic Resizing' },
        { t: 'p', text: 'As `n` grows, `α = n / m` climbs, causing chain lengths (in chaining) or probe lengths (in open addressing) to blow up. **Rehashing** solves this automatically: whenever `α` crosses a preset **load-factor threshold** (typically **`α > 0.7`** or **`0.75`** in Open Addressing — Java `HashMap` uses `0.75`, Python `dict` uses `2/3 ≈ 0.67`), the table allocates a **new array of roughly double the size** (specifically, the smallest prime `m′ ≥ 2m`), resets every slot to `EMPTY` (wiping out all tombstones!), and **re-computes `h_{new}(k) = k mod m′`** for every live key and inserts it into the new table.' },
        { t: 'p', text: 'A single rehash takes **`O(m + n) = O(n)`** time. Why does insertion still have **`O(1)` amortised time**? Because after doubling the table size from `m` to `~2m`, at least `Ω(m)` cheap `O(1)` insertions must occur before the next rehash is triggered — so spreading the `O(n)` copy cost across those `Ω(n)` insertions charges only `O(1)` extra work per insertion!' },
        { t: 'h', text: 'Real-world applications of Hashing' },
        { t: 'table', title: 'Where hashing powers modern computing systems', head: ['Application', 'How hashing is used', 'Key property relied on'], rows: [
          ['Compiler Symbol Tables', 'Maps variable/function identifiers to type, scope, and memory address', 'Fast `O(1)` lookup during lexical & semantic analysis'],
          ['Dictionaries, Sets & DB Indexes', 'Python `dict`/`set`, Java `HashMap`, C++ `unordered_map`, SQL hash joins & equality indexes', 'Average `O(1)` exact-match lookup (note: hash indexes do NOT support range queries like `BETWEEN` — use B+ trees for ranges!)'],
          ['Caches & Memoisation', 'CPU/web caches, DNS caches, and LRU cache (Hash Map + Doubly Linked List)', '`O(1)` cache hit/miss check'],
          ['Cryptographic Password Storage', 'Stores `Hash(password + salt)` using slow cryptographic hashes (SHA-256, bcrypt, Argon2) instead of plaintext', '**One-way (pre-image resistant)** and **collision-resistant**; salt defeats rainbow tables'],
          ['Bloom Filters', 'Space-efficient bit array using `k` independent hash functions to test set membership', '**Zero false negatives**, small controllable **false positive** rate (used in browsers, databases, CDNs)'],
          ['String Matching & Deduplication', 'Rabin-Karp substring search (rolling hash), Git commit IDs (SHA-1/SHA-256), file integrity checksums', 'Compact fingerprint detects identical or modified content instantly']
        ] },
        { t: 'example', n: '9.1', level: 2, title: 'Tracing Tombstone Deletion, Search, Reuse and Rehashing', problem: 'A Linear Probing table of size m = 7 (h(k) = k mod 7) holds keys 10 (slot 3), 17 (slot 4), and 24 (slot 5). (a) Trace Delete(17), Search(24), and Insert(31) using a DELETED tombstone marker, and explain what would fail without it. (b) If the table later rehashes to the smallest prime ≥ 2m, what is the new size m′ and where do 10, 24, and 31 land?', recognise: 'DELETED keeps probe chains intact for Search and is reusable by Insert; rehashing picks next prime ≥ 2m and recomputes k mod m′.', method: 'Track slot states (EMPTY / OCCUPIED / DELETED) for (a); compute next prime ≥ 14 and k mod m′ for (b).', steps: [
          '(a) Delete(17): 17 mod 7 = 3 (10) → 4 (17 found) → mark T[4] = DELETED (tombstone).',
          'Search(24): 24 mod 7 = 3 (10) → 4 (DELETED — do NOT stop, keep probing!) → 5 (24 found!). Without a tombstone (if T[4] were set to EMPTY), Search(24) would stop at slot 4 and wrongly return "not found".',
          'Insert(31): 31 mod 7 = 3 (10) → 4 (DELETED — remember slot 4) → 5 (24) → 6 (EMPTY — 31 is not a duplicate). Write 31 into the remembered tombstone slot T[4] = 31!',
          '(b) Rehashing: 2m = 14; smallest prime ≥ 14 is m′ = 17 (15 = 3×5, 16 = 2^{4}, 17 is prime).',
          'Recompute h_{new}(k) = k mod 17: 10 mod 17 = 10, 24 mod 17 = 7, 31 mod 17 = 14. All tombstones disappear.'
        ], answer: '(a) T[4] becomes DELETED, Search(24) succeeds at T[5], Insert(31) reuses T[4]. (b) m′ = 17; new slots: 10→10, 24→7, 31→14.', verify: 'Under m′ = 17, all three formerly colliding keys (10, 24, 31) now land in completely separate slots (10, 7, 14) with zero collisions!' },
        { t: 'hinglish', text: '**Hinglish recap:** Open Addressing mein delete karte waqt slot ko seedha `EMPTY` mat karo, warna aage rakhi hui keys `Search` ko milengi hi nahi — wahan **`DELETED` (tombstone)** marker lagao. Jab load factor `α` threshold (jaise `0.7` ya `0.75`) se upar jaye, toh table ka size lagbhag **double (agla prime)** karke **Rehashing** ki jaati hai, jisse amortised insert `O(1)` rehta hai aur saare tombstones bhi saaf ho jaate hain.' }
      ]
    },
    {
      id: 't10',
      title: '10. Exam facts, graph/hashing traps and revision strategy',
      level: 2,
      blocks: [
        { t: 'p', text: 'Before moving on to full practice tests, consolidate every formula, traversal rule, and collision-resolution trap from DS.5 (Graphs) and DS.6 (Hashing) using the interactive graph lab and the rapid-recognition tables below.' },
        { t: 'lab', lab: 'graph', name: 'Graph algorithms lab', text: 'Run BFS, DFS, Prim, Kruskal and Dijkstra step by step on custom graphs.' },
        { t: 'table', title: 'High-frequency STET / BPSC TRE traps in Graphs & Hashing', head: ['Common exam trap', 'Exact textbook truth'], rows: [
          ['"BFS finds shortest paths in any graph"', 'False — BFS guarantees shortest paths **only in unweighted graphs** (or equal-weight graphs). Use Dijkstra / Bellman-Ford for weighted graphs.'],
          ['"DFS uses a Queue and BFS uses a Stack"', 'Backwards! **BFS = Queue (FIFO)**; **DFS = Stack / Recursion (LIFO)**.'],
          ['"In directed DFS, seeing any visited vertex means a cycle"', 'False — only an edge to a **GRAY** vertex (currently on the recursion stack — a **Back edge**) proves a cycle; a **BLACK** vertex is a forward or cross edge.'],
          ['"Topological sort works on any directed graph and is always unique"', 'False — works **only on DAGs** (no directed cycles), and is unique **only if** the DAG has a Hamiltonian directed path.'],
          ['"Open Hashing means Linear Probing"', 'False — **Open Hashing = Separate Chaining**; **Closed Hashing = Open Addressing** (Linear, Quadratic, Double Hashing).'],
          ['"In Open Addressing, load factor α can be greater than 1"', 'False — Open Addressing stores all keys inside the `m` slots, so **`α ≤ 1`** always. Only **Separate Chaining** allows `α > 1`.'],
          ['"Hash tables are great for range queries (e.g., 20 ≤ key ≤ 50)"', 'False — hashing destroys key order, so range queries take `O(n + m)`. Use a **BST or B+ Tree** for range queries.'],
          ['"Deleting a key in Linear Probing just sets the slot to EMPTY"', 'False — setting it to `EMPTY` breaks probe chains for later keys; you must place a **`DELETED` (tombstone)** marker.']
        ] },
        { t: 'callout', kind: 'recognise', title: 'How to spot DS.5 & DS.6 exam questions in 5 seconds', text: 'See **degrees / odd vertices** → Handshaking Lemma (`Σ deg = 2E`). See **dense vs sparse memory** → Matrix `O(V^{2})` vs List `O(V + E)`. See **unweighted shortest path / level order / bipartite** → **BFS (Queue)**. See **timestamps / back edge / cycle / topological sort** → **DFS (Stack)** or **Kahn’s BFS**. See **`K_{n}` spanning trees** → Cayley `n^{n-2}`. See **average chaining probes** → `1 + α` (unsuccessful) / `1 + α/2` (successful). See **primary vs secondary clustering** → Linear (primary), Quadratic (secondary), Double Hashing (neither).' },
        { t: 'callout', kind: 'shortcut', title: '3-step exam revision plan for DS.5 & DS.6', text: '1. **Memorise the 12 core formulas** from the Formula Sheet below (especially `Σ deg = 2E`, `n^{n-2}`, `O(V + E)` vs `O(V^{2})`, `α = n/m`, `1 + α`, `1 + α/2`, and `1/(1 - α)`). 2. **Hand-trace one example of each algorithm** on paper without peeking: BFS queue, DFS `(d/f)` timestamps, Kahn’s topological sort, Linear Probing, Quadratic Probing, and Double Hashing. 3. **Solve all 36 MCQs below** under a 30-minute timer and review any missed explanations using the 18 flashcards.' },
        { t: 'hinglish', text: '**Hinglish recap:** STET aur BPSC TRE mein DS.5 (Graphs) aur DS.6 (Hashing) milakar sabse zyada scoring numericals aur direct conceptual MCQs dete hain. Upar ke **Graph algorithms lab** mein BFS aur DFS ek baar khud chala kar dekh lo, aur Linear Probing vs Double Hashing ke 2–3 numericals haath se solve kar lo — dono chapters bilkul 100 % pakke ho jaayenge!' }
      ]
    }
  ],
  summary: {
    points: [
      'A graph G = (V, E) obeys the Handshaking Lemma: Σ deg(v) = 2|E| in undirected graphs (forcing an even count of odd-degree vertices) and Σ in-deg = Σ out-deg = |E| in directed graphs.',
      'Adjacency Matrix uses O(V^{2}) space with O(1) edge lookup (best for dense graphs); Adjacency List uses O(V + E) space with O(deg(u)) neighbour iteration (best for sparse graphs); Incidence Matrix uses O(V · E) space.',
      'BFS uses a FIFO Queue to explore level by level in O(V + E) time (list) or O(V^{2}) (matrix), finding unweighted shortest paths and testing bipartiteness (no odd cycles).',
      'DFS uses a LIFO Stack / recursion in O(V + E) time, assigns discovery/finish timestamps (1..2V), classifies Tree/Back/Forward/Cross edges (only Tree & Back in undirected graphs), detects cycles via Back edges (GRAY ancestors), and counts connected components.',
      'A spanning tree of a connected graph has V - 1 edges; K_{n} has n^{n-2} labelled spanning trees (Cayley’s formula). Topological sort exists iff a digraph is a DAG and runs in O(V + E) via Kahn’s BFS (in-degree 0) or DFS reverse finish times.',
      'Hashing maps keys from a huge universe U to table slots 0..m - 1 via h(k) (division k mod m with prime m, mid-square, folding, or multiplication) for O(1) average lookup.',
      'Load factor α = n / m governs performance. Separate Chaining (Open Hashing) allows α > 1 with O(1) insert, 1 + α unsuccessful search, and 1 + α/2 successful search under SUHA.',
      'Open Addressing (Closed Hashing) requires α ≤ 1: Linear Probing suffers primary clustering; Quadratic Probing suffers secondary clustering (guaranteed when m prime and α ≤ 0.5); Double Hashing avoids both when h_{2}(k) ≠ 0 and gcd(h_{2}(k), m) = 1.',
      'Open Addressing requires DELETED (tombstone) markers so deletions do not break search chains; Rehashing doubles the table to the next prime when α crosses ~0.7–0.75, keeping amortised insertion O(1).'
    ],
    terms: [
      ['Handshaking Lemma', 'In any undirected graph, the sum of all vertex degrees equals twice the number of edges (Σ deg(v) = 2E).'],
      ['Bipartite graph', 'A graph whose vertices split into two disjoint sets with all edges crossing between sets; equivalently, contains no odd-length cycle.'],
      ['DAG', 'Directed Acyclic Graph — a directed graph with no directed cycles, admitting at least one topological ordering.'],
      ['Back edge', 'A DFS edge pointing to a currently active (GRAY) ancestor on the recursion stack; proves the graph contains a cycle.'],
      ['Spanning tree', 'A connected, acyclic subgraph containing all V vertices and exactly V - 1 edges.'],
      ['Load factor (α)', 'Ratio n / m of stored keys n to table slots m; measures fullness and controls expected search probes.'],
      ['Separate Chaining', 'Open hashing collision strategy where each table bucket holds a linked list of colliding keys.'],
      ['Open Addressing', 'Closed hashing strategy storing all keys directly in the table array via probing (Linear, Quadratic, Double Hashing).'],
      ['Primary clustering', 'Growth of long contiguous occupied blocks in Linear Probing that severely slows probes.'],
      ['Tombstone (DELETED)', 'Special marker left in an Open Addressing slot upon deletion so Search continues probing past it while Insert can reuse it.']
    ],
    mistakes: [
      'Confusing BFS (Queue) and DFS (Stack/Recursion), or claiming BFS solves weighted shortest paths.',
      'Marking a vertex visited on dequeue instead of enqueue in BFS (causing duplicate queue entries).',
      'Treating a visited BLACK vertex in directed DFS as a cycle (only a GRAY ancestor / Back edge proves a cycle).',
      'Using DFS discovery order instead of reverse finish order for topological sorting.',
      'Mixing up Open Hashing (Separate Chaining) with Open Addressing (Closed Hashing).',
      'Choosing a power-of-2 table size m in the division method k mod m instead of a prime number.',
      'Setting a deleted slot to EMPTY instead of DELETED (tombstone) in Open Addressing.'
    ]
  },
  formulaSheet: [
    ['Handshaking Lemma (undirected)', 'Σ deg(v) = 2E'],
    ['Directed degree sum', 'Σ in-deg(v) = Σ out-deg(v) = E'],
    ['Max edges: simple undirected / directed / DAG', 'V(V - 1)/2  |  V(V - 1)  |  V(V - 1)/2'],
    ['Max edges in bipartite graph (K_{m,n})', 'm × n ≤ ⌊V^{2} / 4⌋'],
    ['Spanning tree edges / edges to remove', 'V - 1 edges  |  remove E - V + 1'],
    ['Cayley’s formula (spanning trees of K_{n})', 'n^{n-2}'],
    ['BFS / DFS / Topological Sort time', 'O(V + E) with Adjacency List; O(V^{2}) with Adjacency Matrix'],
    ['Load factor', 'α = n / m  (α ≤ 1 in Open Addressing; α > 1 allowed in Chaining)'],
    ['Separate Chaining expected probes (SUHA)', 'Unsuccessful: 1 + α  |  Successful: 1 + α / 2'],
    ['Linear / Quadratic / Double Hashing', '(h + i) mod m  |  (h + c_{1}i + c_{2}i^{2}) mod m  |  (h_{1} + i·h_{2}) mod m'],
    ['Uniform Open Addressing expected probes', 'Unsuccessful: ≤ 1 / (1 - α)  |  Successful: ≤ (1 / α) ln(1 / (1 - α))']
  ],
  exam: {
    focus: [
      'Handshaking Lemma, odd-degree parity, and maximum edges in simple, complete, bipartite, directed, and DAG graphs.',
      'Space and time trade-offs between Adjacency Matrix O(V^{2}), Adjacency List O(V + E), and Incidence Matrix O(V · E).',
      'BFS (Queue, unweighted shortest path, bipartite check) vs DFS (Stack, timestamps, Back edge cycle detection, connected components).',
      'Spanning tree edge count (V - 1), Cayley’s formula (n^{n-2}), and Kahn’s / DFS topological sorting on DAGs.',
      'Division/Mid-Square/Folding/Multiplication hash functions, prime table size justification, and load factor α = n / m.',
      'Step-by-step insertion, probe counting, clustering types, tombstone deletion, and rehashing across Chaining, Linear, Quadratic, and Double Hashing.'
    ],
    note: 'No official STET/TRE PYQ texts are included because verified papers with official keys are not in the repository; all 36 practice questions below are AI-generated (labelled).'
  },
  sources: [
    { label: 'Thomas H. Cormen, Charles E. Leiserson, Ronald L. Rivest & Clifford Stein, Introduction to Algorithms (CLRS), 3rd/4th ed. — Chapters 11 (Hash Tables) & 22/20 (Elementary Graph Algorithms)' },
    { label: 'Mark Allen Weiss, Data Structures and Algorithm Analysis in C++ / Java — Chapters 5 (Hashing) & 9 (Graph Algorithms)' },
    { label: 'Seymour Lipschutz, Data Structures (Schaum’s Outline Series) — Chapters 8 (Graphs) & 9 (Sorting and Searching / Hashing)' },
    { label: 'Ellis Horowitz, Sartaj Sahni & Susan Anderson-Freed, Fundamentals of Data Structures in C — Chapters 6 (Graphs) & 8 (Hashing)' }
  ],
  practice: [
    { id: 'p1', type: 'mcq', difficulty: 'E', q: 'In any undirected graph G = (V, E), the sum of degrees of all vertices equals:', options: ['|E|', '2|E|', '|V| - 1', '|V|(|V| - 1)/2'], answer: 1, explain: 'By the Handshaking Lemma, every edge contributes 1 to the degree of each of its two endpoints, so Σ deg(v) = 2|E|.', label: 'AI-generated practice' },
    { id: 'p2', type: 'mcq', difficulty: 'E', q: 'An undirected graph has 6 vertices with degrees 2, 3, 3, 4, 2, and 2. How many edges does it have?', options: ['6', '8', '10', '16'], answer: 1, explain: 'Sum of degrees = 2 + 3 + 3 + 4 + 2 + 2 = 16; by Handshaking Lemma, E = 16 / 2 = 8 edges.', label: 'AI-generated practice' },
    { id: 'p3', type: 'mcq', difficulty: 'M', q: 'Which of the following degree sequences is IMPOSSIBLE for any simple undirected graph?', options: ['(3, 3, 2, 2)', '(4, 3, 3, 2, 2)', '(3, 3, 3, 2, 2)', '(2, 2, 2, 2)'], answer: 2, explain: 'In (3, 3, 3, 2, 2), the sum of degrees is 13 (odd) and there are 3 odd-degree vertices; every undirected graph must have an even number of odd-degree vertices.', label: 'AI-generated practice' },
    { id: 'p4', type: 'mcq', difficulty: 'E', q: 'What is the maximum number of edges in a simple undirected graph with 10 vertices?', options: ['45', '50', '90', '100'], answer: 0, explain: 'A complete simple undirected graph K_{10} has V(V - 1)/2 = 10 × 9 / 2 = 45 edges.', label: 'AI-generated practice' },
    { id: 'p5', type: 'mcq', difficulty: 'M', q: 'A simple graph is bipartite if and only if it contains:', options: ['No cycles at all', 'No even-length cycles', 'No odd-length cycles', 'At least one cycle of length 3'], answer: 2, explain: 'A fundamental theorem of graph theory states that a graph is 2-colourable (bipartite) iff it has no odd-length cycle.', label: 'AI-generated practice' },
    { id: 'p6', type: 'mcq', difficulty: 'M', q: 'How many edges does the complete bipartite graph K_{5,6} have?', options: ['11', '30', '55', '60'], answer: 1, explain: 'K_{m,n} connects every vertex in set U (size 5) to every vertex in set W (size 6), giving 5 × 6 = 30 edges.', label: 'AI-generated practice' },
    { id: 'p7', type: 'mcq', difficulty: 'H', q: 'What is the maximum possible number of edges in a Directed Acyclic Graph (DAG) with V vertices?', options: ['V - 1', 'V(V - 1)/2', 'V(V - 1)', 'V^{2}'], answer: 1, explain: 'In a DAG, for every unordered pair {u, v} at most one direction (u → v or v → u) can exist without creating a 2-cycle, so max edges = V(V - 1)/2.', label: 'AI-generated practice' },
    { id: 'p8', type: 'mcq', difficulty: 'E', q: 'What is the space complexity of storing a graph with V vertices and E edges using an Adjacency Matrix?', options: ['O(V)', 'O(V + E)', 'O(V^{2})', 'O(V · E)'], answer: 2, explain: 'An Adjacency Matrix always allocates a V × V 2D array regardless of E, taking Θ(V^{2}) space.', label: 'AI-generated practice' },
    { id: 'p9', type: 'mcq', difficulty: 'E', q: 'What is the time complexity to check whether an edge (u, v) exists in an Adjacency Matrix?', options: ['O(1)', 'O(deg(u))', 'O(V)', 'O(V + E)'], answer: 0, explain: 'Checking A[u][v] is a direct 2D array index lookup taking O(1) time.', label: 'AI-generated practice' },
    { id: 'p10', type: 'mcq', difficulty: 'M', q: 'In an Adjacency List representation of an UNDIRECTED graph with V vertices and E edges, what is the total number of linked-list nodes across all V lists?', options: ['E', '2E', 'V + E', 'V^{2}'], answer: 1, explain: 'Each undirected edge {u, v} is stored twice (v in Adj[u] and u in Adj[v]), giving exactly 2E list nodes.', label: 'AI-generated practice' },
    { id: 'p11', type: 'mcq', difficulty: 'M', q: 'An Incidence Matrix for a graph with V vertices and E edges has dimensions:', options: ['V × V', 'E × E', 'V × E', '2V × E'], answer: 2, explain: 'An Incidence Matrix has one row per vertex (V rows) and one column per edge (E columns), so size V × E.', label: 'AI-generated practice' },
    { id: 'p12', type: 'mcq', difficulty: 'E', q: 'Which data structure is used internally to implement Breadth-First Search (BFS)?', options: ['Stack', 'Queue', 'Priority Queue', 'Binary Search Tree'], answer: 1, explain: 'BFS explores vertices level by level using a FIFO Queue.', label: 'AI-generated practice' },
    { id: 'p13', type: 'mcq', difficulty: 'E', q: 'What is the time complexity of BFS on a graph represented by an Adjacency List?', options: ['O(V)', 'O(E)', 'O(V + E)', 'O(V^{2})'], answer: 2, explain: 'Each vertex is enqueued/dequeued at most once O(V) and each adjacency list is scanned once O(E), totalling O(V + E).', label: 'AI-generated practice' },
    { id: 'p14', type: 'mcq', difficulty: 'M', q: 'BFS is guaranteed to find the shortest path from a source vertex to all other reachable vertices when the graph is:', options: ['Any weighted graph', 'A weighted graph with negative edges', 'An unweighted graph (all edge weights equal)', 'A disconnected graph only'], answer: 2, explain: 'BFS discovers vertices in non-decreasing order of edge count, giving exact shortest paths in unweighted graphs.', label: 'AI-generated practice' },
    { id: 'p15', type: 'mcq', difficulty: 'E', q: 'Depth-First Search (DFS) is naturally implemented using which data structure?', options: ['FIFO Queue', 'LIFO Stack (or Recursion)', 'Min-Heap', 'Hash Table'], answer: 1, explain: 'DFS dives deep along a branch and backtracks via a LIFO Stack (explicitly or via the recursive call stack).', label: 'AI-generated practice' },
    { id: 'p16', type: 'mcq', difficulty: 'M', q: 'During DFS on a directed graph, a cycle exists if and only if DFS encounters at least one:', options: ['Tree edge', 'Back edge', 'Forward edge', 'Cross edge'], answer: 1, explain: 'A Back edge points to a currently active (GRAY) ancestor on the recursion stack, which closes a directed cycle.', label: 'AI-generated practice' },
    { id: 'p17', type: 'mcq', difficulty: 'H', q: 'Which two edge types can NEVER occur during DFS on an UNDIRECTED graph?', options: ['Tree and Back edges', 'Forward and Cross edges', 'Back and Cross edges', 'Tree and Forward edges'], answer: 1, explain: 'In an undirected graph, every edge discovered during DFS is strictly either a Tree edge or a Back edge; Forward and Cross edges are impossible.', label: 'AI-generated practice' },
    { id: 'p18', type: 'mcq', difficulty: 'H', q: 'In DFS on a graph with 6 vertices, every vertex receives a discovery time d[v] and finish time f[v]. What is the largest finish time assigned?', options: ['6', '11', '12', '36'], answer: 2, explain: 'Each of the V = 6 vertices increments the clock twice (once at discovery, once at finish), so timestamps run from 1 to 2V = 12.', label: 'AI-generated practice' },
    { id: 'p19', type: 'mcq', difficulty: 'E', q: 'A connected undirected graph has 14 vertices and 30 edges. How many edges must be removed to obtain a spanning tree?', options: ['13', '16', '17', '29'], answer: 2, explain: 'A spanning tree on 14 vertices has V - 1 = 13 edges, so 30 - 13 = 17 edges must be removed.', label: 'AI-generated practice' },
    { id: 'p20', type: 'mcq', difficulty: 'M', q: 'Using Cayley’s Formula, how many distinct labelled spanning trees does the complete graph K_{5} have?', options: ['25', '64', '125', '625'], answer: 2, explain: 'Cayley’s Formula gives n^{n-2} = 5^{5-2} = 5^{3} = 125 spanning trees.', label: 'AI-generated practice' },
    { id: 'p21', type: 'mcq', difficulty: 'E', q: 'Topological sorting is defined only for which class of graphs?', options: ['Undirected connected graphs', 'Complete graphs', 'Directed Acyclic Graphs (DAGs)', 'Bipartite graphs'], answer: 2, explain: 'A linear ordering with all edges going forward exists iff the directed graph contains no directed cycles (a DAG).', label: 'AI-generated practice' },
    { id: 'p22', type: 'mcq', difficulty: 'M', q: 'In Kahn’s BFS algorithm for topological sort, which vertices are placed into the queue initially?', options: ['Vertices with out-degree 0', 'Vertices with in-degree 0', 'Vertices with maximum degree', 'All vertices simultaneously'], answer: 1, explain: 'Vertices with in-degree 0 have no unsatisfied prerequisites, so they can be scheduled first.', label: 'AI-generated practice' },
    { id: 'p23', type: 'mcq', difficulty: 'M', q: 'When computing a topological sort using DFS, in what order should vertices be listed?', options: ['Increasing discovery time', 'Decreasing discovery time', 'Increasing finish time', 'Decreasing finish time'], answer: 3, explain: 'For every edge (u, v) in a DAG, f[u] > f[v], so listing vertices in decreasing order of finish time produces a valid topological sort.', label: 'AI-generated practice' },
    { id: 'p24', type: 'mcq', difficulty: 'E', q: 'What is the average-case time complexity for searching a key in a well-designed hash table with constant load factor α = O(1)?', options: ['O(1)', 'O(log n)', 'O(n)', 'O(n log n)'], answer: 0, explain: 'With a uniform hash function and α = O(1), hash table search takes O(1) expected time.', label: 'AI-generated practice' },
    { id: 'p25', type: 'mcq', difficulty: 'M', q: 'In the Division hash function h(k) = k mod m, what is the best choice for table size m?', options: ['A power of 2 (e.g., 256)', 'A power of 10 (e.g., 1000)', 'A prime number not close to a power of 2', 'Any even number'], answer: 2, explain: 'A prime m far from powers of 2 ensures all bits of k influence the remainder and prevents patterned keys from clustering.', label: 'AI-generated practice' },
    { id: 'p26', type: 'mcq', difficulty: 'M', q: 'Using the Mid-Square hash method for table size m = 100 (extracting the 2 middle digits of k^{2}), what is h(1234)?', options: ['22', '27', '52', '75'], answer: 0, explain: '1234^{2} = 1,522,756 (7 digits: 15[22]756 or 015[22]756); the two middle digits are 22.', label: 'AI-generated practice' },
    { id: 'p27', type: 'mcq', difficulty: 'E', q: 'A hash table has m = 20 buckets and currently stores n = 15 keys. What is its load factor α?', options: ['0.25', '0.75', '1.33', '5.00'], answer: 1, explain: 'Load factor α = n / m = 15 / 20 = 0.75.', label: 'AI-generated practice' },
    { id: 'p28', type: 'mcq', difficulty: 'M', q: 'Under Simple Uniform Hashing in Separate Chaining with load factor α, the expected number of comparisons for an UNSUCCESSFUL search is:', options: ['1', 'α / 2', '1 + α / 2', '1 + α'], answer: 3, explain: 'An unsuccessful search computes h(k) (1) and traverses the entire chain of average length α, costing 1 + α.', label: 'AI-generated practice' },
    { id: 'p29', type: 'mcq', difficulty: 'M', q: 'Which collision resolution technique is also known as "Open Hashing"?', options: ['Linear Probing', 'Quadratic Probing', 'Double Hashing', 'Separate Chaining'], answer: 3, explain: 'Separate Chaining stores colliding keys outside the table array in linked lists, so it is called Open Hashing (while probing methods are Closed Hashing / Open Addressing).', label: 'AI-generated practice' },
    { id: 'p30', type: 'mcq', difficulty: 'E', q: 'Which collision resolution technique suffers most severely from Primary Clustering?', options: ['Separate Chaining', 'Linear Probing', 'Quadratic Probing', 'Double Hashing'], answer: 1, explain: 'Linear Probing probes adjacent slots (+1), causing contiguous occupied runs to grow and merge into primary clusters.', label: 'AI-generated practice' },
    { id: 'p31', type: 'mcq', difficulty: 'M', q: 'Insert keys 12, 22, 32, 42 into an empty hash table of size m = 10 using Linear Probing h(k) = k mod 10. Where is key 42 stored?', options: ['Slot 2', 'Slot 4', 'Slot 5', 'Slot 6'], answer: 2, explain: '12→2, 22→3, 32→4, 42→5 (all hash to 2 and step linearly).', label: 'AI-generated practice' },
    { id: 'p32', type: 'mcq', difficulty: 'H', q: 'Insert keys 14, 21, 28 into an empty hash table of size m = 7 using Quadratic Probing h(k, i) = (k mod 7 + i^{2}) mod 7. At which index is 28 stored?', options: ['Slot 1', 'Slot 2', 'Slot 4', 'Slot 6'], answer: 2, explain: 'All three have k mod 7 = 0: 14 → (0+0)=0; 21 → (0+1)=1; 28 → (0+4)=4.', label: 'AI-generated practice' },
    { id: 'p33', type: 'mcq', difficulty: 'H', q: 'In Double Hashing with m = 11, h_{1}(k) = k mod 11, and h_{2}(k) = 7 - (k mod 7), keys 22 and 33 are inserted in order. Where does 33 land?', options: ['Slot 0', 'Slot 2', 'Slot 4', 'Slot 5'], answer: 1, explain: '22 mod 11 = 0 → T[0]=22. For 33: h_{1}(33)=0 (occupied), h_{2}(33) = 7 - (33 mod 7) = 7 - 5 = 2; i=1 → (0 + 2) mod 11 = 2.', label: 'AI-generated practice' },
    { id: 'p34', type: 'mcq', difficulty: 'M', q: 'Why must the second hash function h_{2}(k) in Double Hashing NEVER return 0?', options: ['Because 0 causes division by zero', 'Because i · h_{2}(k) stays 0 for every i, causing an infinite loop at the same slot', 'Because slot 0 is reserved for metadata', 'Because it causes primary clustering'], answer: 1, explain: 'If h_{2}(k) = 0, then (h_{1}(k) + i · 0) mod m = h_{1}(k) for all i, so probing never leaves the colliding slot.', label: 'AI-generated practice' },
    { id: 'p35', type: 'mcq', difficulty: 'M', q: 'When deleting a key from an Open Addressing hash table, why is the slot marked DELETED (tombstone) rather than EMPTY?', options: ['To save memory', 'To prevent future insertions from using that slot', 'So searches for keys displaced further down the probe chain do not stop prematurely', 'To double the load factor'], answer: 2, explain: 'Search stops at EMPTY; marking a deleted slot DELETED allows Search to keep probing to find keys placed later in the chain.', label: 'AI-generated practice' },
    { id: 'p36', type: 'mcq', difficulty: 'H', q: 'In an Open Addressing table with uniform hashing and load factor α = 0.75, what is the theoretical upper bound 1 / (1 - α) on the expected number of probes for an unsuccessful search?', options: ['1.33', '2.00', '4.00', '8.00'], answer: 2, explain: '1 / (1 - 0.75) = 1 / 0.25 = 4.00 probes.', label: 'AI-generated practice' }
  ],
  flashcards: [
    { q: 'State the Handshaking Lemma for undirected and directed graphs.', a: 'Undirected: Σ deg(v) = 2|E| (even count of odd-degree vertices). Directed: Σ in-deg(v) = Σ out-deg(v) = |E|.' },
    { q: 'Maximum edges in a simple undirected graph, simple digraph, and DAG on V vertices?', a: 'Undirected: V(V - 1)/2; Digraph: V(V - 1); DAG: V(V - 1)/2.' },
    { q: 'Necessary and sufficient condition for a graph to be bipartite?', a: 'It contains no odd-length cycle (equivalently, it is 2-colourable via BFS/DFS).' },
    { q: 'Adjacency Matrix vs Adjacency List: space and edge-check time?', a: 'Matrix: O(V^{2}) space, O(1) edge check. List: O(V + E) space, O(deg(u)) edge check.' },
    { q: 'Data structure, time complexity, and main shortest-path guarantee of BFS?', a: 'FIFO Queue; O(V + E) with list (O(V^{2}) matrix); guarantees shortest paths in unweighted graphs.' },
    { q: 'Data structure and timestamp range of DFS on V vertices?', a: 'LIFO Stack / recursion; discovery d[v] and finish f[v] assign 2V distinct integers from 1 to 2V.' },
    { q: 'How does DFS detect a cycle in a directed graph vs an undirected graph?', a: 'Directed: any Back edge to a GRAY (active stack) ancestor. Undirected: any visited neighbour that is not the immediate parent.' },
    { q: 'Which DFS edge types can exist in an undirected graph?', a: 'Only Tree edges and Back edges (Forward and Cross edges cannot occur in undirected DFS).' },
    { q: 'Edges in a spanning tree and Cayley’s Formula for K_{n}?', a: 'A spanning tree has V - 1 edges; K_{n} has n^{n-2} labelled spanning trees.' },
    { q: 'Two O(V + E) algorithms for Topological Sort on a DAG?', a: 'Kahn’s BFS (repeatedly dequeue in-degree 0 vertices) and DFS (list vertices in decreasing finish-time order).' },
    { q: 'Why should table size m be prime in the Division hash function h(k) = k mod m?', a: 'Avoids ignoring high bits (as happens with m = 2^{p} or 10^{p}) and spreads patterned keys uniformly.' },
    { q: 'Multiplication hash formula and why m is flexible?', a: 'h(k) = ⌊m · (k · A mod 1)⌋ with A ≈ 0.6180339887; m can be any value including a power of 2.' },
    { q: 'Load factor α formula and allowed range in Chaining vs Open Addressing?', a: 'α = n / m. Chaining (Open Hashing) allows α > 1; Open Addressing (Closed Hashing) requires α ≤ 1.' },
    { q: 'Separate Chaining expected search probes under SUHA?', a: 'Unsuccessful: 1 + α; Successful: 1 + α / 2; Worst case: Θ(n).' },
    { q: 'Primary clustering vs Secondary clustering?', a: 'Primary (Linear Probing): long contiguous occupied blocks grow and merge. Secondary (Quadratic Probing): keys with the same home hash share the same probe sequence.' },
    { q: 'Guarantee condition for Quadratic Probing (h + i^{2}) mod m?', a: 'If m is prime and table is at most half full (α ≤ 0.5), insertion always finds an empty slot.' },
    { q: 'Two mandatory rules for h_{2}(k) in Double Hashing?', a: 'h_{2}(k) must never be 0, and gcd(h_{2}(k), m) must equal 1 (e.g., m prime and h_{2}(k) = R - (k mod R) for prime R < m).' },
    { q: 'Why are tombstones (DELETED) needed in Open Addressing, and how does rehashing fix them?', a: 'Setting a deleted slot to EMPTY breaks probe chains for Search; DELETED keeps chains intact, and rehashing (doubling to next prime at α ≈ 0.7–0.75) clears all tombstones.' }
  ]
});
})();
