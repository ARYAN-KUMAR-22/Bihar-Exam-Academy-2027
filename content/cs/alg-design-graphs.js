/* FULL CHAPTER — Algorithm Design Paradigms, Graph Algorithms and Complexity Classes (P, NP, NP-Complete):
   Divide and Conquer (template, Binary Search, Merge Sort, Quick Sort, Strassen's matrix multiplication,
   Karatsuba multiplication, Min-Max in 3n/2 - 2 comparisons); Greedy Method (greedy-choice property, optimal
   substructure, Activity Selection, Fractional Knapsack, Job Sequencing with Deadlines, Huffman Coding);
   Dynamic Programming fundamentals (overlapping subproblems, top-down memoisation vs bottom-up tabulation,
   Fibonacci, 0/1 Knapsack with greedy counterexample); Classic DP problems (Longest Common Subsequence and
   Matrix Chain Multiplication); Backtracking and Branch & Bound (state-space tree, N-Queens, Sum of Subsets,
   Graph Colouring, LC/FIFO/LIFO Branch & Bound for 0/1 Knapsack and TSP); Minimum Spanning Trees (cut property,
   Kruskal's with Union-Find, Prim's with priority queue); Single-Source Shortest Paths (Dijkstra's algorithm,
   negative-weight failure, Bellman-Ford and negative-cycle detection); All-Pairs Shortest Paths (Floyd-Warshall
   DP recurrence and matrix trace); Complexity Classes (P, NP, NP-Hard, NP-Complete, Cook-Levin theorem,
   polynomial-time reductions); master comparison table, exam traps and revision strategy.
   Covers syllabus chapters ALG.3 and ALG.4 (STET Paper II and BPSC TRE Higher Secondary Computer Science).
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

var paradigmSvg = (function () {
  var o = '<svg viewBox="0 0 680 245" role="img" aria-label="Comparison of Divide and Conquer, Greedy, and Dynamic Programming. Divide and Conquer splits into independent disjoint subproblems in a tree. Greedy commits to one locally best choice at each step along a single path. Dynamic Programming solves overlapping subproblems once and stores results in a shared table." style="' + S + ';max-width:680px;width:100%">';
  // Panel 1: Divide & Conquer
  o += rect(10, 12, 210, 220, 'var(--surface)', 8) + t(115, 34, 'Divide &amp; Conquer', { anchor: 'middle', size: 13, bold: true, fill: ACC });
  o += t(115, 50, 'Independent subproblems', { anchor: 'middle', size: 10.5, fill: 'var(--ink2)' });
  o += rect(85, 62, 60, 24, HI, 4) + t(115, 78, 'P(n)', { anchor: 'middle', size: 11, bold: true });
  o += arrow(102, 86, 65, 114) + arrow(128, 86, 165, 114);
  o += rect(34, 114, 62, 24, DIM, 4) + t(65, 130, 'P(n/2)', { anchor: 'middle', size: 10.5, bold: true });
  o += rect(134, 114, 62, 24, DIM, 4) + t(165, 130, 'P(n/2)', { anchor: 'middle', size: 10.5, bold: true });
  o += arrow(52, 138, 42, 164) + arrow(78, 138, 88, 164) + arrow(152, 138, 142, 164) + arrow(178, 138, 188, 164);
  [42, 88, 142, 188].forEach(function (x) { o += circ(x, 174, 10, OK) + t(x, 178, 'B', { anchor: 'middle', size: 9.5, bold: true }); });
  o += t(115, 206, 'No sharing; combine up', { anchor: 'middle', size: 10.5, fill: 'var(--ink2)' });
  o += t(115, 221, 'Merge Sort, Quick, Strassen', { anchor: 'middle', size: 10, fill: ACC });

  // Panel 2: Greedy
  o += rect(235, 12, 210, 220, 'var(--surface)', 8) + t(340, 34, 'Greedy Method', { anchor: 'middle', size: 13, bold: true, fill: ACC });
  o += t(340, 50, 'One local best choice/step', { anchor: 'middle', size: 10.5, fill: 'var(--ink2)' });
  o += circ(340, 74, 13, HI, ACC) + t(340, 78, 'S0', { anchor: 'middle', size: 10.5, bold: true });
  o += arrow(340, 87, 304, 116, ACC) + arrow(340, 87, 376, 116, 'var(--line)', true);
  o += circ(304, 128, 13, OK, ACC) + t(304, 132, 'S1', { anchor: 'middle', size: 10.5, bold: true });
  o += circ(376, 128, 12, DIM) + t(376, 132, 'x', { anchor: 'middle', size: 10, fill: 'var(--ink2)' });
  o += arrow(304, 141, 336, 166, ACC) + arrow(304, 141, 272, 166, 'var(--line)', true);
  o += circ(336, 178, 13, OK, ACC) + t(336, 182, 'S2', { anchor: 'middle', size: 10.5, bold: true });
  o += circ(272, 178, 12, DIM) + t(272, 182, 'x', { anchor: 'middle', size: 10, fill: 'var(--ink2)' });
  o += t(340, 206, 'Never reconsiders past choice', { anchor: 'middle', size: 10.5, fill: 'var(--ink2)' });
  o += t(340, 221, 'Kruskal, Prim, Huffman, Dijkstra', { anchor: 'middle', size: 10, fill: ACC });

  // Panel 3: Dynamic Programming
  o += rect(460, 12, 210, 220, 'var(--surface)', 8) + t(565, 34, 'Dynamic Programming', { anchor: 'middle', size: 13, bold: true, fill: ACC });
  o += t(565, 50, 'Overlapping subproblems', { anchor: 'middle', size: 10.5, fill: 'var(--ink2)' });
  o += circ(565, 72, 13, HI) + t(565, 76, 'F5', { anchor: 'middle', size: 10, bold: true });
  o += arrow(555, 83, 520, 108) + arrow(575, 83, 610, 108);
  o += circ(520, 118, 13, DIM) + t(520, 122, 'F4', { anchor: 'middle', size: 10, bold: true });
  o += circ(610, 118, 13, OK, ACC) + t(610, 122, 'F3', { anchor: 'middle', size: 10, bold: true });
  o += arrow(520, 131, 500, 158) + arrow(530, 128, 597, 121, ACC);
  o += arrow(610, 131, 565, 158) + arrow(610, 131, 632, 158);
  o += rect(482, 162, 166, 26, OK, 5, ACC) + t(565, 179, 'Memo / DP Table (store once)', { anchor: 'middle', size: 10, bold: true });
  o += t(565, 206, 'Bottom-up or memoised reuse', { anchor: 'middle', size: 10.5, fill: 'var(--ink2)' });
  o += t(565, 221, '0/1 Knapsack, LCS, MCM, Floyd', { anchor: 'middle', size: 10, fill: ACC });
  return o + '</svg>';
})();

var dpGridSvg = (function () {
  var o = '<svg viewBox="0 0 680 250" role="img" aria-label="Dynamic Programming table for 0/1 Knapsack with 4 items and capacity 5. Rows represent items 0 to 4 and columns represent capacities 0 to 5. Highlighted cells trace how dp[2][5] equals 7 by combining item 2 with value 4 and weight 3 plus dp[1][2] equals 3." style="' + S + ';max-width:680px;width:100%">';
  o += t(340, 22, '0/1 Knapsack DP Table: Items (w,v) = (2,3), (3,4), (4,5), (5,6), Capacity W = 5', { anchor: 'middle', size: 13, bold: true });
  var cols = ['w=0', 'w=1', 'w=2', 'w=3', 'w=4', 'w=5'];
  var rowLabels = ['i=0 (none)', 'i=1 (2,3)', 'i=2 (3,4)', 'i=3 (4,5)', 'i=4 (5,6)'];
  var grid = [
    [0, 0, 0, 0, 0, 0],
    [0, 0, 3, 3, 3, 3],
    [0, 0, 3, 4, 4, 7],
    [0, 0, 3, 4, 5, 7],
    [0, 0, 3, 4, 5, 7]
  ];
  var x0 = 135, y0 = 38, cw = 54, ch = 32;
  cols.forEach(function (c, j) {
    o += rect(x0 + j * cw, y0, cw, 26, DIM, 2) + t(x0 + j * cw + cw / 2, y0 + 17, c, { anchor: 'middle', size: 11, bold: true });
  });
  grid.forEach(function (row, i) {
    var y = y0 + 26 + i * ch;
    o += rect(25, y, 110, ch, DIM, 2) + t(80, y + 20, rowLabels[i], { anchor: 'middle', size: 11, bold: true });
    row.forEach(function (val, j) {
      var fill = 'var(--surface)', stroke = 'var(--line)';
      if ((i === 1 && j === 2) || (i === 2 && j === 5) || (i === 4 && j === 5)) { fill = OK; stroke = ACC; }
      else if (i === 0 && j === 0) { fill = HI; }
      o += rect(x0 + j * cw, y, cw, ch, fill, 2, stroke);
      o += t(x0 + j * cw + cw / 2, y + 20, String(val), { anchor: 'middle', size: 12, bold: (fill === OK), fill: (fill === OK ? ACC : 'var(--ink)') });
    });
  });
  // Arrow from dp[1][2] to dp[2][5]
  o += arrow(x0 + 2 * cw + 27, y0 + 26 + 1 * ch + 28, x0 + 5 * cw + 14, y0 + 26 + 2 * ch + 14, ACC);
  // Side legend box
  o += rect(476, 40, 192, 184, 'var(--surface)', 8);
  o += t(572, 62, 'Recurrence Transition', { anchor: 'middle', size: 12, bold: true, fill: ACC });
  o += t(488, 86, 'Skip item i:', { size: 11, bold: true });
  o += t(488, 102, 'dp[i-1][w]  (one row up)', { size: 10.5, mono: true, fill: 'var(--ink2)' });
  o += t(488, 126, 'Take item i (if w >= w_i):', { size: 11, bold: true });
  o += t(488, 142, 'v_i + dp[i-1][w - w_i]', { size: 10.5, mono: true, fill: ACC });
  o += t(488, 168, 'Example at dp[2][5]:', { size: 11, bold: true });
  o += t(488, 184, 'max(3, 4 + dp[1][2])', { size: 10.5, mono: true });
  o += t(488, 200, '= max(3, 4 + 3) = 7', { size: 11, bold: true, fill: ACC });
  o += t(340, 240, 'Optimal value = dp[4][5] = 7 by selecting Item 1 (w=2, v=3) and Item 2 (w=3, v=4).', { anchor: 'middle', size: 11, fill: 'var(--ink2)' });
  return o + '</svg>';
})();

var nQueensSvg = (function () {
  var o = '<svg viewBox="0 0 680 255" role="img" aria-label="4-Queens backtracking state-space tree on the left showing pruned dead ends when Q1 is placed in column 1 and the valid path (2, 4, 1, 3) when Q1 is placed in column 2, paired with the resulting 4 by 4 chessboard solution on the right." style="' + S + ';max-width:680px;width:100%">';
  o += t(225, 22, '4-Queens State-Space Tree (Pruned Backtracking)', { anchor: 'middle', size: 13, bold: true });
  // Root
  o += rect(190, 32, 70, 24, HI, 5, ACC) + t(225, 48, 'Start', { anchor: 'middle', size: 11, bold: true });
  // Level 1: Q1=1 and Q1=2
  o += arrow(205, 56, 110, 82) + arrow(245, 56, 325, 82, ACC);
  o += rect(72, 82, 76, 24, DIM, 4) + t(110, 98, 'R1: Col 1', { anchor: 'middle', size: 10.5, bold: true });
  o += rect(287, 82, 76, 24, OK, 4, ACC) + t(325, 98, 'R1: Col 2', { anchor: 'middle', size: 10.5, bold: true, fill: ACC });
  // Under R1:Col 1 -> R2:Col 3 (dead) and R2:Col 4 -> R3:Col 2 (dead)
  o += arrow(92, 106, 56, 134) + arrow(128, 106, 162, 134);
  o += rect(18, 134, 76, 24, DIM, 4) + t(56, 150, 'R2: Col 3', { anchor: 'middle', size: 10 });
  o += t(56, 174, 'X No R3', { anchor: 'middle', size: 10, bold: true, fill: ACC });
  o += rect(124, 134, 76, 24, DIM, 4) + t(162, 150, 'R2: Col 4', { anchor: 'middle', size: 10 });
  o += arrow(162, 158, 162, 184);
  o += rect(124, 184, 76, 24, DIM, 4) + t(162, 200, 'R3: Col 2', { anchor: 'middle', size: 10 });
  o += t(162, 224, 'X No R4 (Backtrack)', { anchor: 'middle', size: 10, bold: true, fill: ACC });
  // Under R1:Col 2 -> R2:Col 4 -> R3:Col 1 -> R4:Col 3 (SOLVED)
  o += arrow(325, 106, 325, 134, ACC);
  o += rect(287, 134, 76, 24, OK, 4, ACC) + t(325, 150, 'R2: Col 4', { anchor: 'middle', size: 10.5, bold: true });
  o += arrow(325, 158, 325, 184, ACC);
  o += rect(287, 184, 76, 24, OK, 4, ACC) + t(325, 200, 'R3: Col 1', { anchor: 'middle', size: 10.5, bold: true });
  o += arrow(325, 208, 325, 226, ACC);
  o += rect(260, 226, 130, 24, HI, 5, ACC) + t(325, 242, 'R4: Col 3  SOLVED', { anchor: 'middle', size: 10.5, bold: true, fill: ACC });

  // Right side: 4x4 board
  o += t(555, 22, 'Solution Board (2, 4, 1, 3)', { anchor: 'middle', size: 13, bold: true });
  var bx = 475, by = 40, cs = 40;
  var queens = { '0,1': 1, '1,3': 1, '2,0': 1, '3,2': 1 };
  for (var r = 0; r < 4; r++) {
    o += t(bx - 14, by + r * cs + 25, 'R' + (r + 1), { anchor: 'middle', size: 10.5, fill: 'var(--ink2)' });
    for (var c = 0; c < 4; c++) {
      if (r === 0) o += t(bx + c * cs + 20, by - 6, 'C' + (c + 1), { anchor: 'middle', size: 10.5, fill: 'var(--ink2)' });
      var isQ = queens[r + ',' + c];
      var fill = isQ ? OK : ((r + c) % 2 === 0 ? 'var(--surface)' : DIM);
      o += rect(bx + c * cs, by + r * cs, cs, cs, fill, 0, 'var(--line)');
      if (isQ) o += t(bx + c * cs + 20, by + r * cs + 26, 'Q', { anchor: 'middle', size: 18, bold: true, fill: ACC });
    }
  }
  o += t(555, 222, 'No shared row, col, or diagonal', { anchor: 'middle', size: 10.5, fill: 'var(--ink2)' });
  o += t(555, 238, 'Total 4-Queens solutions = 2', { anchor: 'middle', size: 10.5, bold: true, fill: ACC });
  return o + '</svg>';
})();

var mstGraphSvg = (function () {
  var o = '<svg viewBox="0 0 680 250" role="img" aria-label="Six-vertex undirected weighted graph A through F. Thick highlighted edges form the unique Minimum Spanning Tree: B-C (1), A-C (2), D-E (2), E-F (3), and B-D (5), giving total weight 13. Dashed edges A-B (4), C-D (8), C-E (10), and D-F (6) are excluded." style="' + S + ';max-width:680px;width:100%">';
  o += t(340, 22, '6-Vertex Weighted Graph &amp; Its Unique Minimum Spanning Tree (Weight = 13)', { anchor: 'middle', size: 13, bold: true });
  var pos = { A: [80, 125], B: [215, 65], C: [215, 185], D: [390, 65], E: [390, 185], F: [535, 125] };
  var edges = [
    ['A', 'B', 4, false, 138, 82],
    ['A', 'C', 2, true, 138, 170],
    ['B', 'C', 1, true, 232, 128],
    ['B', 'D', 5, true, 302, 54],
    ['C', 'D', 8, false, 290, 116],
    ['C', 'E', 10, false, 302, 202],
    ['D', 'E', 2, true, 408, 128],
    ['D', 'F', 6, false, 472, 82],
    ['E', 'F', 3, true, 472, 170]
  ];
  edges.forEach(function (e) {
    var p1 = pos[e[0]], p2 = pos[e[1]];
    o += line(p1[0], p1[1], p2[0], p2[1], e[3] ? ACC : 'var(--line)', e[3] ? 3.2 : 1.5, !e[3]);
    o += rect(e[4] - 12, e[5] - 11, 24, 18, e[3] ? HI : 'var(--surface)', 4, e[3] ? ACC : 'var(--line)');
    o += t(e[4], e[5] + 2, String(e[2]), { anchor: 'middle', size: 11, bold: e[3], fill: e[3] ? ACC : 'var(--ink2)' });
  });
  Object.keys(pos).forEach(function (k) {
    var p = pos[k];
    o += circ(p[0], p[1], 18, OK, ACC) + t(p[0], p[1] + 5, k, { anchor: 'middle', size: 14, bold: true });
  });
  // Legend
  o += rect(568, 48, 102, 152, 'var(--surface)', 6);
  o += t(619, 68, 'MST Edges', { anchor: 'middle', size: 11, bold: true, fill: ACC });
  o += t(619, 88, 'B-C : 1', { anchor: 'middle', size: 10.5, mono: true });
  o += t(619, 104, 'A-C : 2', { anchor: 'middle', size: 10.5, mono: true });
  o += t(619, 120, 'D-E : 2', { anchor: 'middle', size: 10.5, mono: true });
  o += t(619, 136, 'E-F : 3', { anchor: 'middle', size: 10.5, mono: true });
  o += t(619, 152, 'B-D : 5', { anchor: 'middle', size: 10.5, mono: true });
  o += line(580, 162, 658, 162, 'var(--line)', 1);
  o += t(619, 180, 'Sum = 13', { anchor: 'middle', size: 12, bold: true, fill: ACC });
  o += t(619, 194, 'V-1 = 5 edges', { anchor: 'middle', size: 9.5, fill: 'var(--ink2)' });
  o += t(340, 236, 'Solid orange = MST edges chosen by both Kruskal and Prim. Dashed grey = rejected cycle/heavier edges.', { anchor: 'middle', size: 11, fill: 'var(--ink2)' });
  return o + '</svg>';
})();

var complexityVennSvg = (function () {
  var o = '<svg viewBox="0 0 680 260" role="img" aria-label="Euler diagram of complexity classes assuming P does not equal NP. P sits inside NP. NP-Hard overlaps NP, and the intersection of NP and NP-Hard is NP-Complete, containing SAT, 3-SAT, Clique, Vertex Cover, Hamiltonian Cycle and TSP decision. Halting Problem lies in NP-Hard outside NP." style="' + S + ';max-width:680px;width:100%">';
  o += t(340, 22, 'Complexity Classes Landscape (Assuming P ≠ NP)', { anchor: 'middle', size: 14, bold: true });
  // NP ellipse
  o += '<ellipse cx="255" cy="148" rx="220" ry="96" fill="' + DIM + '" stroke="var(--ink2)" stroke-width="1.8"/>';
  o += t(100, 82, 'NP', { size: 15, bold: true });
  o += t(100, 98, 'Poly-time verifiable', { size: 10.5, fill: 'var(--ink2)' });
  // P ellipse inside NP
  o += '<ellipse cx="165" cy="166" rx="108" ry="56" fill="' + OK + '" stroke="' + ACC + '" stroke-width="1.8"/>';
  o += t(165, 146, 'P', { anchor: 'middle', size: 15, bold: true, fill: ACC });
  o += t(165, 164, 'Poly-time solvable', { anchor: 'middle', size: 10.5 });
  o += t(165, 180, 'Sorting, MST, Dijkstra,', { anchor: 'middle', size: 10, fill: 'var(--ink2)' });
  o += t(165, 194, 'BFS/DFS, Floyd-Warshall', { anchor: 'middle', size: 10, fill: 'var(--ink2)' });
  // NP-Hard ellipse overlapping NP
  o += '<ellipse cx="470" cy="130" rx="188" ry="86" fill="' + HI + '" fill-opacity="0.58" stroke="' + ACC + '" stroke-width="2"/>';
  o += t(555, 84, 'NP-Hard', { anchor: 'middle', size: 14, bold: true, fill: ACC });
  o += t(555, 102, 'At least as hard as', { anchor: 'middle', size: 10.5, fill: 'var(--ink2)' });
  o += t(555, 116, 'every problem in NP', { anchor: 'middle', size: 10.5, fill: 'var(--ink2)' });
  o += t(555, 142, 'Halting Problem', { anchor: 'middle', size: 10.5, bold: true });
  o += t(555, 158, 'TSP (Optimisation)', { anchor: 'middle', size: 10.5 });
  o += t(555, 174, '(Not necessarily in NP)', { anchor: 'middle', size: 9.5, fill: 'var(--ink2)' });
  // Intersection label: NP-Complete
  o += rect(295, 96, 165, 96, 'var(--surface)', 8, ACC);
  o += t(377, 114, 'NP-Complete', { anchor: 'middle', size: 12.5, bold: true, fill: ACC });
  o += t(377, 129, 'NP ∩ NP-Hard', { anchor: 'middle', size: 10, bold: true });
  o += t(377, 146, 'SAT, 3-SAT, Clique,', { anchor: 'middle', size: 10 });
  o += t(377, 160, 'Vertex Cover, Subset Sum,', { anchor: 'middle', size: 10 });
  o += t(377, 174, 'Ham. Cycle, TSP (Decision)', { anchor: 'middle', size: 10 });
  o += t(377, 187, 'Graph 3-Colouring', { anchor: 'middle', size: 10 });
  o += t(340, 252, 'If ANY single NP-Complete problem is solved in polynomial time, then P = NP.', { anchor: 'middle', size: 11, bold: true, fill: ACC });
  return o + '</svg>';
})();

BEA.reg.lesson({
  id: 'cs-alg-design-graphs',
  title: 'Algorithm Design Paradigms, Graph Algorithms and Complexity Classes (P, NP, NP-Complete)',
  kind: 'full',
  verifiedNote: 'All algorithms, recurrences, worked DP/graph traces and complexity-class theorems follow Cormen, Leiserson, Rivest & Stein (CLRS, Introduction to Algorithms, 3rd/4th ed.), Horowitz, Sahni & Rajasekaran (Fundamentals of Computer Algorithms), Kleinberg & Tardos (Algorithm Design), and Garey & Johnson (Computers and Intractability). Practice questions are AI-generated (labelled).',
  intro: {
    about: 'A complete, exam-ready chapter covering every core algorithm design paradigm — Divide and Conquer, Greedy Method, Dynamic Programming, Backtracking, and Branch & Bound — followed by classical weighted graph algorithms (Kruskal, Prim, Dijkstra, Bellman-Ford, Floyd-Warshall) and computational complexity classes (P, NP, NP-Hard, NP-Complete, Cook–Levin theorem, and polynomial-time reductions).',
    why: 'Algorithm design paradigms, weighted graph algorithms, and P/NP/NP-Complete theory form the backbone of higher-level Computer Science questions in Bihar STET Paper II and BPSC TRE Higher Secondary Computer Science. Examiners regularly test recurrence complexities (Strassen, Karatsuba, Min-Max), greedy vs DP distinctions (Fractional vs 0/1 Knapsack), exact MST/shortest-path traces, negative-edge behaviour of Dijkstra vs Bellman-Ford, and NP-Completeness reduction rules.',
    outcomes: [
      'Apply the Divide–Conquer–Combine template to Binary Search, Merge Sort, Quick Sort, Min-Max, Karatsuba and Strassen’s matrix multiplication and state their exact recurrences and time complexities.',
      'Solve Activity Selection, Fractional Knapsack, Job Sequencing with Deadlines and Huffman Coding using greedy strategies and verify when the greedy-choice property holds.',
      'Distinguish Dynamic Programming from Divide & Conquer and Greedy, contrast top-down memoisation with bottom-up tabulation, and trace full DP tables for 0/1 Knapsack, LCS and Matrix Chain Multiplication.',
      'Construct pruned state-space trees for Backtracking (N-Queens, Sum of Subsets, Graph Colouring) and explain LC, FIFO and LIFO Branch & Bound for 0/1 Knapsack and TSP.',
      'Compute Minimum Spanning Trees using both Kruskal’s (Union-Find) and Prim’s (priority queue) algorithms and prove correctness using the cut property.',
      'Trace Dijkstra’s, Bellman-Ford and Floyd-Warshall algorithms, explain why negative edges break Dijkstra, and detect negative-weight cycles.',
      'Classify decision and optimisation problems into P, NP, NP-Hard and NP-Complete, apply polynomial-time reductions in the right direction, and state the Cook–Levin theorem.'
    ],
    prereq: [
      'ALG.1 Algorithm analysis: asymptotic notations (O, Ω, Θ) and Master Theorem for recurrences',
      'ALG.2 Searching and sorting basics (Binary Search, Merge Sort, Quick Sort)',
      'DS.4 Trees and Graphs: adjacency matrix, adjacency list, BFS, DFS and heaps (priority queues)'
    ]
  },
  topics: [
    {
      id: 't1',
      title: '1. Divide and Conquer: template, sorting, Min-Max, Karatsuba and Strassen',
      level: 1,
      blocks: [
        { t: 'p', text: '**Divide and Conquer (D&C)** is a top-down algorithm design paradigm that solves a problem of size `n` in three disciplined stages: **Divide** the input into `a` smaller, *independent* (disjoint) subproblems of size `n / b`; **Conquer** each subproblem recursively until reaching a small **base case** solved directly; and **Combine** the subproblem solutions to produce the final answer. Because subproblems do not overlap, each subproblem is solved exactly once, and the running time typically obeys the Master Theorem recurrence `T(n) = aT(n / b) + f(n)`.' },
        { t: 'svg', svg: paradigmSvg, title: 'Divide & Conquer vs Greedy vs Dynamic Programming', caption: 'D&C splits into disjoint subproblems; Greedy commits to one local choice; DP caches overlapping subproblems.' },
        { t: 'h', text: 'Classic Divide and Conquer algorithms and their recurrences' },
        { t: 'p', text: 'Every classic D&C algorithm balances how much work happens during the divide/combine step `f(n)` against the branching factor `a` and size-reduction factor `b`. Reducing the number of recursive calls `a` even by one — as Karatsuba and Strassen do — lowers the exponent of `n` and beats naive quadratic or cubic algorithms asymptotically.' },
        { t: 'table', title: 'Core Divide and Conquer algorithms at a glance', head: ['Algorithm', 'Divide & Combine cost', 'Recurrence', 'Time complexity', 'Key insight'], rows: [
          ['Binary Search', 'Compare middle element: `O(1)`', '`T(n) = T(n/2) + O(1)`', '`O(log n)`', 'Discards half the sorted array each step; `a = 1, b = 2`'],
          ['Merge Sort', 'Split `O(1)`, merge two halves `O(n)`', '`T(n) = 2T(n/2) + O(n)`', '`O(n log n)` worst/avg/best', 'Guaranteed `O(n log n)`, stable, needs `O(n)` extra space'],
          ['Quick Sort', 'Partition around pivot `O(n)`, combine `O(1)`', 'Avg `2T(n/2) + O(n)`; Worst `T(n-1) + O(n)`', 'Avg `O(n log n)`, Worst `O(n^{2})`', 'In-place (`O(log n)` stack avg); worst case on sorted input with bad pivot'],
          ['Min-Max (D&C)', 'Split in half, 2 comparisons to combine', '`T(n) = 2T(n/2) + 2`', '`O(n)` with `3n/2 - 2` comps', 'Saves 25% comparisons over naive `2n - 2` linear scan'],
          ['Karatsuba Multiplication', '3 half-size mults + `O(n)` add/shift', '`T(n) = 3T(n/2) + O(n)`', '`O(n^{log_{2} 3}) ≈ O(n^{1.585})`', 'Beats grade-school `O(n^{2})` for large integers'],
          ['Strassen’s Matrix Mult.', '7 sub-matrix mults + 18 add/sub `O(n^{2})`', '`T(n) = 7T(n/2) + O(n^{2})`', '`O(n^{log_{2} 7}) ≈ O(n^{2.807})`', 'Replaces 8 recursive mults (`O(n^{3})`) with 7']
        ] },
        { t: 'h', text: 'Finding Minimum and Maximum simultaneously in 3n/2 − 2 comparisons' },
        { t: 'p', text: 'A naive linear scan finds `min` and `max` of `n` elements by comparing each of the remaining `n - 1` elements against both `currentMin` and `currentMax`, costing **2(n − 1) = 2n − 2** comparisons in the worst case. Divide and Conquer splits the array into two halves of size `n / 2`, recursively finds `(min_{1}, max_{1})` and `(min_{2}, max_{2})`, and combines them using just **2 comparisons** (`min(min_{1}, min_{2})` and `max(max_{1}, max_{2})`). With base cases `T(1) = 0` and `T(2) = 1`, solving `T(n) = 2T(n/2) + 2` for a power-of-2 `n` yields exactly **3n/2 − 2** comparisons — which is provably information-theoretically optimal!' },
        { t: 'example', n: '1.1', level: 1, title: 'D&C Min-Max comparison count for n = 8 elements', problem: 'Find the minimum and maximum of `[14, 3, 27, 9, 41, 6, 18, 2]` using Divide and Conquer and count the exact number of element comparisons.', recognise: 'Simultaneous Min-Max on `n = 8` (a power of 2) → compare in pairs first, then combine.', method: 'Pair up adjacent elements (4 comparisons), then find the min of the 4 winners and max of the 4 winners.', steps: [
          'Base pairs (4 comparisons): `(14, 3) → (3, 14)`, `(27, 9) → (9, 27)`, `(41, 6) → (6, 41)`, `(18, 2) → (2, 18)`.',
          'Combine left half `(3, 14)` and `(9, 27)` (2 comparisons): `min(3, 9) = 3`, `max(14, 27) = 27` → `(3, 27)`.',
          'Combine right half `(6, 41)` and `(2, 18)` (2 comparisons): `min(6, 2) = 2`, `max(41, 18) = 41` → `(2, 41)`.',
          'Combine top level `(3, 27)` and `(2, 41)` (2 comparisons): `min(3, 2) = 2`, `max(27, 41) = 41` → `(2, 41)`.',
          'Total comparisons = `4 + 2 + 2 + 2 = 10` (compared to `2(8) - 2 = 14` naively).'
        ], answer: 'Min = `2`, Max = `41`, using exactly `10` comparisons.', verify: 'Formula check: `3(8)/2 - 2 = 12 - 2 = 10` comparisons.' },
        { t: 'h', text: 'Karatsuba integer multiplication and Strassen’s matrix multiplication' },
        { t: 'p', text: 'To multiply two `n`-digit integers `X = a · 10^{n/2} + b` and `Y = c · 10^{n/2} + d`, the naive D&C split computes four half-size products (`ac`, `ad`, `bc`, `bd`), giving `T(n) = 4T(n/2) + O(n) = O(n^{2})` — no faster than schoolbook multiplication. **Karatsuba’s trick** observes that `ad + bc = (a + b)(c + d) - ac - bd`. By computing only **3** recursive products — `P_{1} = ac`, `P_{2} = bd`, and `P_{3} = (a + b)(c + d)` — we obtain `X · Y = P_{1} · 10^{n} + (P_{3} - P_{1} - P_{2}) · 10^{n/2} + P_{2}`. The recurrence drops to `T(n) = 3T(n/2) + O(n)`, which by Master Theorem Case 1 solves to **O(n^{log_{2} 3}) ≈ O(n^{1.585})**.' },
        { t: 'p', text: 'In 1969, **Volker Strassen** applied the exact same algebraic spirit to `n × n` matrix multiplication. Partitioning `A` and `B` into four `(n/2) × (n/2)` blocks normally requires **8** recursive multiplications and 4 additions, giving `T(n) = 8T(n/2) + O(n^{2}) = O(n^{3})`. Strassen constructed **7** clever block products (`M_{1}` through `M_{7}`) using 10 matrix additions/subtractions before multiplication and 8 afterwards (18 total `O(n^{2})` additions). Because scalar multiplication dominates asymptotically, `T(n) = 7T(n/2) + O(n^{2}) = O(n^{log_{2} 7}) ≈ O(n^{2.807})` (commonly rounded to **O(n^{2.81})** in exams).' },
        { t: 'example', n: '1.2', level: 2, title: 'Karatsuba multiplication and Strassen multiplication count', problem: '(a) Multiply `12 × 34` using Karatsuba’s 3-product formula. (b) How many scalar multiplications does pure Strassen’s algorithm perform for two `8 × 8` matrices compared to standard `O(n^{3})` multiplication?', recognise: '(a) Split 2-digit numbers into 1-digit halves; (b) `8 = 2^{3}`, so Strassen performs `7^{3}` scalar multiplications vs `8^{3}`.', method: 'Apply Karatsuba’s identity for (a) and `7^{k}` vs `8^{k}` (with `n = 2^{k}`) for (b).', steps: [
          '(a) Split `12 → a = 1, b = 2` and `34 → c = 3, d = 4` (`n/2 = 1`).',
          'Compute 3 products: `P_{1} = ac = 1 × 3 = 3`; `P_{2} = bd = 2 × 4 = 8`; `P_{3} = (1 + 2)(3 + 4) = 3 × 7 = 21`.',
          'Middle term: `P_{3} - P_{1} - P_{2} = 21 - 3 - 8 = 10`. Combine: `3 × 100 + 10 × 10 + 8 = 300 + 100 + 8 = 408`.',
          '(b) For `n = 8 = 2^{3}`, standard matrix multiplication uses `8^{3} = 512` scalar multiplications.',
          'Pure Strassen’s algorithm uses `7^{3} = 343` scalar multiplications (saving `169` multiplications, though adding extra matrix additions).'
        ], answer: '(a) `408`; (b) Strassen uses `343` scalar multiplications vs `512` for standard multiplication.', verify: '`12 × 34 = 408`; `7 × 7 × 7 = 343` and `8 × 8 × 8 = 512`.' },
        { t: 'callout', kind: 'trap', title: 'Exam trap: Strassen’s constant factor and matrix size', text: 'Strassen’s algorithm assumes `n` is a **power of 2** (otherwise pad with zero rows and columns) and has a **larger constant factor** due to 18 matrix additions/subtractions per level. In practice, libraries switch back to standard `O(n^{3})` multiplication once submatrices shrink below a crossover threshold (typically `n ≈ 32` to `128`).' },
        { t: 'hinglish', text: '**Hinglish recap:** Divide & Conquer ka mantra hai — problem ko **disjoint** (alag-alag) chhote hisson mein baanto, recursively solve karo, aur combine kar do. Exam ke 3 star facts yaad rakho: **Min-Max** mein `3n/2 - 2` comparisons lagte hain, **Karatsuba** 4 ki jagah **3** mults karta hai (`O(n^{1.585})`), aur **Strassen** 8 ki jagah **7** matrix mults karta hai (`O(n^{2.81})`).' }
      ]
    },
    {
      id: 't2',
      title: '2. Greedy Method: Activity Selection, Fractional Knapsack, Job Sequencing and Huffman Coding',
      level: 1,
      blocks: [
        { t: 'p', text: 'The **Greedy Method** solves optimisation problems by building a solution step by step, always making the choice that looks **locally optimal** right now — without ever looking ahead or reconsidering earlier decisions. A greedy algorithm is guaranteed to produce a **globally optimal** solution if and only if the problem satisfies two mathematical properties: the **Greedy-Choice Property** (a globally optimal solution can be assembled by making a locally optimal choice at each step) and **Optimal Substructure** (an optimal solution to the problem contains optimal solutions to its subproblems).' },
        { t: 'callout', kind: 'analogy', title: 'Cashier making change', text: 'With standard Indian currency denominations (`₹500, ₹200, ₹100, ₹50, ₹20, ₹10, ₹5, ₹2, ₹1`), always picking the **largest note that fits** yields the fewest coins/notes. That is greedy! Yet with weird denominations `{1, 3, 4}` for target `6`, greedy picks `4 + 1 + 1` (3 coins) while the true optimum is `3 + 3` (2 coins). Always verify the greedy-choice property before trusting greedy!' },
        { t: 'h', text: '1. Activity Selection Problem (Interval Scheduling)' },
        { t: 'p', text: 'Given `n` activities with start times `s_{i}` and finish times `f_{i}` sharing a single resource (such as one lecture hall), select the **maximum number of mutually compatible activities** (no two selected activities overlap, i.e., `s_{j} ≥ f_{i}`). Three tempting greedy rules fail: sorting by *earliest start time*, *shortest duration*, or *fewest conflicts* can all be broken by simple counterexamples. The **only optimal greedy rule** is to **sort activities by earliest finish time `f_{i}`** and repeatedly pick the next activity whose start time `s_{j}` is `≥` the finish time of the last selected activity. Picking the earliest-finishing activity leaves the maximum remaining time for future activities. Complexity: **O(n log n)** to sort, plus `O(n)` scan (or `O(n)` if already sorted by finish time).' },
        { t: 'example', n: '2.1', level: 1, title: 'Activity Selection trace', problem: 'Select the maximum number of non-overlapping activities from `A1(1, 4)`, `A2(3, 5)`, `A3(0, 6)`, `A4(5, 7)`, `A5(8, 9)`, `A6(5, 9)` where each pair is `(start, finish)`.', recognise: 'Maximise count of non-overlapping intervals → sort by earliest finish time `f_{i}`.', method: 'Pick the first activity, then greedily accept each activity with `start ≥ lastFinish`.', steps: [
          'Activities are already sorted by finish time: `A1(1,4), A2(3,5), A3(0,6), A4(5,7), A5(8,9), A6(5,9)`.',
          'Pick `A1(1, 4)` → `lastFinish = 4`.',
          'Check `A2(3, 5)`: `3 < 4` (overlap → skip). Check `A3(0, 6)`: `0 < 4` (overlap → skip).',
          'Check `A4(5, 7)`: `5 ≥ 4` → pick `A4`, `lastFinish = 7`.',
          'Check `A5(8, 9)`: `8 ≥ 7` → pick `A5`, `lastFinish = 9`. Check `A6(5, 9)`: `5 < 9` (skip).'
        ], answer: 'Maximum `3` activities: `{A1, A4, A5}`.', verify: 'Intervals `[1,4), [5,7), [8,9)` are pairwise disjoint; no 4th interval can fit because `A2, A3` clash with `A1` and `A6` clashes with `A4` and `A5`.' },
        { t: 'h', text: '2. Fractional Knapsack Problem' },
        { t: 'p', text: 'Given `n` items with weights `w_{i}` and profits `p_{i}`, and a knapsack of capacity `W`, we may take **any fraction `0 ≤ x_{i} ≤ 1`** of each item (like rice, gold dust, or oil) to maximise total profit `∑ p_{i} x_{i}` subject to `∑ w_{i} x_{i} ≤ W`. Sorting by largest profit alone or smallest weight alone fails. The optimal greedy strategy sorts items in **descending order of profit-to-weight ratio `p_{i} / w_{i}`** (profit per unit weight), takes whole items as long as they fit, and fills any remaining capacity with a fraction of the next highest-ratio item. Complexity: **O(n log n)** for sorting.' },
        { t: 'example', n: '2.2', level: 1, title: 'Fractional Knapsack numerical', problem: 'A knapsack has capacity `W = 50`. Three items are available: `I1(w = 10, p = 60)`, `I2(w = 20, p = 100)`, `I3(w = 30, p = 120)`. Find the maximum profit using the Fractional Knapsack greedy algorithm.', recognise: 'Fractions of items allowed → sort by descending `p_{i} / w_{i}` ratio.', method: 'Compute ratios, pack items in decreasing ratio order, and take a fraction of the last item to fill capacity.', steps: [
          'Compute profit/weight ratios: `I1 = 60/10 = 6`, `I2 = 100/20 = 5`, `I3 = 120/30 = 4`.',
          'Order by ratio: `I1 → I2 → I3`.',
          'Take all of `I1` (`x_{1} = 1`): weight used = `10`, remaining = `40`, profit = `60`.',
          'Take all of `I2` (`x_{2} = 1`): weight used = `30`, remaining = `20`, profit = `60 + 100 = 160`.',
          'Take fraction `x_{3} = 20 / 30 = 2/3` of `I3`: profit added = `(2/3) × 120 = 80`. Total profit = `160 + 80 = 240`.'
        ], answer: 'Maximum profit = `240` with solution vector `(1, 1, 2/3)`.', verify: 'Total weight = `10(1) + 20(1) + 30(2/3) = 10 + 20 + 20 = 50 = W`; total profit = `60 + 100 + 80 = 240`.' },
        { t: 'h', text: '3. Job Sequencing with Deadlines' },
        { t: 'p', text: 'Given `n` unit-time jobs (each taking exactly 1 unit of time), where job `J_{i}` has a deadline `d_{i} ≥ 1` and a profit `p_{i} > 0` earned only if `J_{i}` completes on or before `d_{i}`, schedule a subset of jobs on a single machine to maximise total profit. The greedy algorithm **sorts jobs in descending order of profit `p_{i}`**, then assigns each job to the **latest available free time slot `t ≤ d_{i}`** (keeping earlier slots open for tighter-deadline jobs). If no slot `1..d_{i}` is free, the job is discarded. Complexity is **O(n^{2})** with simple array scanning, or **O(n log n)** using Disjoint Set Union (Union-Find).' },
        { t: 'example', n: '2.3', level: 2, title: 'Job Sequencing with Deadlines trace', problem: 'Five unit-time jobs have `(deadline, profit)` as `J1(2, 100)`, `J2(1, 19)`, `J3(2, 27)`, `J4(1, 25)`, `J5(3, 15)`. Find the optimal job sequence and maximum profit.', recognise: 'Unit-time jobs with deadlines and profits → sort by profit descending, place in latest free slot `≤ d_{i}`.', method: 'Determine `maxDeadline = 3` (slots 1, 2, 3), sort by profit, and assign greedily.', steps: [
          'Sort by profit descending: `J1(d=2, p=100)`, `J3(d=2, p=27)`, `J4(d=1, p=25)`, `J2(d=1, p=19)`, `J5(d=3, p=15)`.',
          'Create 3 empty slots: `[ _, _, _ ]`.',
          'Place `J1(d=2)` in latest free slot `≤ 2` → Slot 2: `[ _, J1, _ ]`.',
          'Place `J3(d=2)`: Slot 2 is full, so use Slot 1 → `[ J3, J1, _ ]`.',
          'Check `J4(d=1)` and `J2(d=1)`: Slot 1 is already full → reject both.',
          'Place `J5(d=3)` in Slot 3 → `[ J3, J1, J5 ]`.'
        ], answer: 'Optimal sequence: `J3 → J1 → J5`; maximum profit = `27 + 100 + 15 = 142`.', verify: 'Every scheduled job finishes on or before its deadline (`J3` at 1 ≤ 2, `J1` at 2 ≤ 2, `J5` at 3 ≤ 3); no higher-profit trio exists since at most 2 jobs can finish by `t = 2`.' },
        { t: 'h', text: '4. Huffman Coding (Optimal Prefix-Free Codes)' },
        { t: 'p', text: '**Huffman Coding** constructs a **lossless, variable-length, prefix-free** binary code (no codeword is a prefix of another, enabling unambiguous decoding without separators) that minimises the total encoded length `∑ f_{i} · depth(i)`. Frequent characters receive **shorter** codes near the root; rare characters receive **longer** codes deeper in the binary tree. Using a **min-heap (min-priority queue)** of `n` leaf nodes weighted by frequency, Huffman’s algorithm repeats `n - 1` times: **extract the two minimum-frequency nodes `x` and `y`**, create an internal parent node with frequency `f(x) + f(y)` having `x` and `y` as children, and insert the new node back into the min-heap. Because there are `n - 1` merges and each heap extract/insert costs `O(log n)`, total time is **O(n log n)** (or `O(n)` if symbols arrive pre-sorted using two queues).' },
        { t: 'example', n: '2.4', level: 2, title: 'Huffman tree construction and average code length', problem: 'Build a Huffman code for six characters with frequencies `A:5, B:9, C:12, D:13, E:16, F:45` (total 100 characters). Compute the total encoded bits and compare with fixed-length encoding.', recognise: 'Optimal prefix-free binary code → repeatedly merge the two lowest-frequency nodes.', method: 'Run `n - 1 = 5` min-heap merges, assign `0` to left edges and `1` to right edges, and compute `∑ f_{i} · l_{i}`.', steps: [
          'Initial min-heap: `A(5), B(9), C(12), D(13), E(16), F(45)`.',
          'Merge 1: `A(5) + B(9) = AB(14)`. Heap: `C(12), D(13), AB(14), E(16), F(45)`.',
          'Merge 2: `C(12) + D(13) = CD(25)`. Heap: `AB(14), E(16), CD(25), F(45)`.',
          'Merge 3: `AB(14) + E(16) = ABE(30)`. Heap: `CD(25), ABE(30), F(45)`.',
          'Merge 4: `CD(25) + ABE(30) = CDABE(55)`. Heap: `F(45), CDABE(55)`.',
          'Merge 5: `F(45) + CDABE(55) = Root(100)`.',
          'Assign `0` (left) and `1` (right): `F = 0` (len 1), `C = 100` (len 3), `D = 101` (len 3), `A = 1100` (len 4), `B = 1101` (len 4), `E = 111` (len 3).',
          'Total bits = `45(1) + 12(3) + 13(3) + 5(4) + 9(4) + 16(3) = 45 + 36 + 39 + 20 + 36 + 48 = 224` bits.'
        ], answer: 'Total = `224` bits (`2.24` bits/symbol), saving `76` bits (`25.33%`) over 3-bit fixed-length coding (`300` bits).', verify: 'Sum of all internal node frequencies = `14 + 25 + 30 + 55 + 100 = 224` — a famous theorem that internal node sum always equals total encoded bits!' },
        { t: 'callout', kind: 'shortcut', title: 'Exam shortcut for Huffman total bits', text: 'You do not even need to assign 0s and 1s to find the total encoded bit length! The **sum of the weights of all `n - 1` newly created internal nodes** is ALWAYS equal to `∑ f_{i} · depth(i)`. Check Example 2.4: `14 + 25 + 30 + 55 + 100 = 224`.' },
        { t: 'hinglish', text: '**Hinglish recap:** Greedy har step par sabse best local choice uthata hai aur peeche mudkar nahi dekhta. Char classic problems ke sorting rules rat lo: **Activity Selection** → earliest finish time; **Fractional Knapsack** → highest `p/w` ratio; **Job Sequencing** → highest profit + latest free slot; **Huffman** → min-heap se 2 sabse chhoti frequencies merge karo (`O(n log n)`).' }
      ]
    },
    {
      id: 't3',
      title: '3. Dynamic Programming fundamentals: Memoisation vs Tabulation and 0/1 Knapsack',
      level: 2,
      blocks: [
        { t: 'p', text: '**Dynamic Programming (DP)** is an optimisation technique introduced by Richard Bellman for problems that exhibit two hallmarks: **Optimal Substructure** (the optimal solution can be constructed from optimal solutions of smaller subproblems) and **Overlapping Subproblems** (a naive recursive solution recomputes the exact same subproblems exponentially many times). Whereas Divide and Conquer splits a problem into *disjoint* subproblems, DP solves each distinct subproblem **once**, stores its answer in a table, and reuses it whenever needed — trading modest memory for an exponential speedup.' },
        { t: 'h', text: 'Top-Down Memoisation vs Bottom-Up Tabulation' },
        { t: 'p', text: 'Every DP solution can be implemented in two equivalent styles. **Top-Down Memoisation** keeps the natural recursive structure of the recurrence but adds a lookup cache (`memo[]`): before computing a state, check if it is already cached; if so, return it in `O(1)`. **Bottom-Up Tabulation** eliminates recursion completely by filling an explicit table iteratively from the smallest base cases up to the target state in topological order.' },
        { t: 'table', title: 'Top-Down Memoisation vs Bottom-Up Tabulation', head: ['Dimension', 'Top-Down (Memoisation)', 'Bottom-Up (Tabulation)'], rows: [
          ['Direction', 'Starts at main problem `n`, recurses down to base cases', 'Starts at base cases `0, 1`, iterates up to `n`'],
          ['Subproblems solved', 'Only states actually needed (lazy evaluation)', 'Every state in the table up to `n`'],
          ['Overhead', 'Function-call recursion stack (`O(n)` stack risk)', 'Tight loops, no recursion overhead, better cache locality'],
          ['Space optimisation', 'Harder to shrink table dimensions', 'Easy rolling-array optimisation (e.g., `O(n) → O(1)` for Fibonacci, `O(nW) → O(W)` for Knapsack)'],
          ['Ease of writing', 'Direct translation of recurrence relation', 'Requires choosing the right loop fill order']
        ] },
        { t: 'example', n: '3.1', level: 1, title: 'Fibonacci: Exponential Recursion vs O(n) Dynamic Programming', problem: 'Compare the number of subproblem evaluations required to compute `F(5)` (with `F(0) = 0, F(1) = 1, F(n) = F(n - 1) + F(n - 2)`) using (a) naive recursion and (b) DP memoisation/tabulation.', recognise: 'Fibonacci has overlapping subproblems (`F(3)` is computed twice, `F(2)` three times).', method: 'Count total recursive calls for naive recursion vs distinct states for DP.', steps: [
          'Naive recursion tree for `F(5)`: `F(5)` calls `F(4)` and `F(3)`; `F(4)` calls `F(3)` and `F(2)`; expanding completely produces `15` total function calls (`F(2)` alone is evaluated 3 times). In general, naive recursion takes `O(2^{n})` (tightly `Θ(1.618^{n})`).',
          'Bottom-up tabulation fills `dp = [0, 1, 1, 2, 3, 5]` in one loop of `4` additions (`i = 2..5`), visiting only `6` states total.',
          'Time drops from `O(2^{n})` to `O(n)`. Keeping only the last two variables `(prev2, prev1)` cuts space from `O(n)` to `O(1)`.'
        ], answer: '`F(5) = 5`; naive recursion makes `15` calls (`O(2^{n})`), while DP evaluates `6` states (`O(n)` time, `O(1)` space with rolling variables).', verify: '`0, 1, 1, 2, 3, 5` — 5th Fibonacci number is `5`.' },
        { t: 'h', text: '0/1 Knapsack: Why Greedy Fails and How DP Solves It' },
        { t: 'p', text: 'In the **0/1 Knapsack Problem**, each of `n` items has an integer weight `w_{i}` and value `v_{i}`, and a knapsack has integer capacity `W`. Unlike Fractional Knapsack, **you cannot break an item**: each item is either **taken completely (`x_{i} = 1`) or left behind (`x_{i} = 0`)**. Because indivisible items can leave unusable leftover capacity, the greedy-choice property breaks down completely!' },
        { t: 'callout', kind: 'mistake', title: 'Why Greedy fails on 0/1 Knapsack (Classic Counterexample)', text: 'Take `W = 50` with `I1(w=10, v=60, ratio=6)`, `I2(w=20, v=100, ratio=5)`, `I3(w=30, v=120, ratio=4)`. Greedy by `v/w` ratio packs `I1` and `I2` (weight `30`, value `160`), leaving `20` units of space — too small for `I3`! The optimal 0/1 solution skips `I1` and takes `I2 + I3` (weight `50`, value **`220`**). Greedy by highest value or lowest weight also fails on other inputs.' },
        { t: 'p', text: 'To solve 0/1 Knapsack optimally with DP, define `dp[i][w]` as the **maximum value achievable using only the first `i` items with capacity `w`**. Base cases: `dp[0][w] = 0` (no items) and `dp[i][0] = 0` (zero capacity). For each item `i = 1..n` and capacity `w = 1..W`, we make a binary decision: if `w_{i} > w`, item `i` cannot fit so `dp[i][w] = dp[i - 1][w]`; otherwise, `dp[i][w] = max(dp[i - 1][w], v_{i} + dp[i - 1][w - w_{i}])` (best of skipping vs taking item `i`). Filling the `(n + 1) × (W + 1)` table takes **O(nW)** time and `O(nW)` space (reducible to `O(W)` space if only the optimal value is needed, by iterating `w` *downwards* from `W` to `w_{i}`).' },
        { t: 'svg', svg: dpGridSvg, title: '0/1 Knapsack DP table and recurrence arrow', caption: 'Each cell depends only on the row directly above it: either directly above (skip) or shifted left by w_i (take).' },
        { t: 'example', n: '3.2', level: 2, title: 'Full 0/1 Knapsack DP table trace and item traceback', problem: 'Solve the 0/1 Knapsack problem for capacity `W = 5` and 4 items: `I1(w=2, v=3)`, `I2(w=3, v=4)`, `I3(w=4, v=5)`, `I4(w=5, v=6)`. Find the maximum value and which items are chosen.', recognise: '0/1 Knapsack (indivisible items) → build `(n + 1) × (W + 1) = 5 × 6` DP table.', method: 'Apply `dp[i][w] = max(dp[i-1][w], v_{i} + dp[i-1][w - w_{i}])` whenever `w_{i} ≤ w`, then trace back from `dp[4][5]`.', steps: [
          'Row `i = 0` (no items): `[0, 0, 0, 0, 0, 0]`.',
          'Row `i = 1` (`w=2, v=3`): for `w = 2..5`, `max(0, 3 + 0) = 3` → `[0, 0, 3, 3, 3, 3]`.',
          'Row `i = 2` (`w=3, v=4`): `dp[2][3] = max(3, 4+0) = 4`; `dp[2][4] = max(3, 4+0) = 4`; `dp[2][5] = max(3, 4 + dp[1][2]) = max(3, 4 + 3) = 7` → `[0, 0, 3, 4, 4, 7]`.',
          'Row `i = 3` (`w=4, v=5`): `dp[3][4] = max(4, 5+0) = 5`; `dp[3][5] = max(7, 5 + dp[2][1]) = max(7, 5) = 7` → `[0, 0, 3, 4, 5, 7]`.',
          'Row `i = 4` (`w=5, v=6`): `dp[4][5] = max(7, 6 + 0) = 7` → `[0, 0, 3, 4, 5, 7]`.',
          'Traceback from `dp[4][5] = 7`: equals `dp[3][5]` (skip `I4`), equals `dp[2][5]` (skip `I3`), differs from `dp[1][5] = 3` (take `I2`, remaining `w = 5 - 3 = 2`), `dp[1][2] = 3 ≠ dp[0][2] = 0` (take `I1`, remaining `w = 0`).'
        ], answer: 'Maximum value = `7`, obtained by selecting `{I1, I2}`.', verify: 'Weight = `2 + 3 = 5 ≤ 5`; value = `3 + 4 = 7`. Checking all subsets fitting in `W = 5`: `{I1, I2} = 7`, `{I4} = 6`, `{I3} = 5` — `7` is strictly maximum.' },
        { t: 'callout', kind: 'exam', title: 'Pseudo-polynomial complexity of 0/1 Knapsack', text: 'Students often ask: "If 0/1 Knapsack runs in `O(nW)`, why is it NP-Complete?" Because `W` is a **numeric value**, not the input size! Representing `W` in binary takes only `b = log_{2} W` bits, so `W = 2^{b}` is **exponential in the input bit-length**. Thus `O(nW)` is **pseudo-polynomial**, NOT polynomial.' },
        { t: 'hinglish', text: '**Hinglish recap:** DP tab lagta hai jab **optimal substructure** ke saath **overlapping subproblems** hon. Yaad rakho: **Fractional Knapsack** Greedy se solve hota hai (`O(n log n)`), lekin **0/1 Knapsack** par Greedy fail ho jaata hai aur DP lagta hai (`O(nW)` — jo **pseudo-polynomial** hai).' }
      ]
    },
    {
      id: 't4',
      title: '4. Classic DP problems: Longest Common Subsequence (LCS) and Matrix Chain Multiplication (MCM)',
      level: 2,
      blocks: [
        { t: 'p', text: 'Two of the most heavily tested Dynamic Programming problems in university and competitive CS exams are **Longest Common Subsequence (LCS)** and **Matrix Chain Multiplication (MCM)**. Together they illustrate the two major structural patterns of DP: **2D prefix alignment** (LCS, `O(mn)`) and **interval DP over split points** (MCM, `O(n^{3})`).' },
        { t: 'h', text: '1. Longest Common Subsequence (LCS)' },
        { t: 'p', text: 'A **subsequence** of a string `X` is obtained by deleting zero or more characters **without changing the relative order** of the remaining characters (unlike a *substring*, characters do **not** need to be contiguous!). For example, `"ACE"` is a subsequence of `"ABCDE"` but not a substring. Given two strings `X[1..m]` and `Y[1..n]`, the **LCS problem** seeks the longest string `Z` that is a subsequence of both `X` and `Y`. It is used in `diff` tools, Git merges, plagiarism detection, and DNA sequence alignment.' },
        { t: 'p', text: 'Define `L[i][j]` as the length of the LCS of prefixes `X[1..i]` and `Y[1..j]`. Base cases: `L[i][0] = 0` and `L[0][j] = 0`. For `i ≥ 1, j ≥ 1`: if the last characters **match** (`X[i] == Y[j]`), that character extends the LCS of the shorter prefixes, so **`L[i][j] = 1 + L[i - 1][j - 1]`** (diagonal arrow `↖`). If they **differ** (`X[i] ≠ Y[j]`), at least one of them is not in the LCS, so **`L[i][j] = max(L[i - 1][j], L[i][j - 1])`** (best of top `↑` or left `←`). Total time is **O(mn)** and space is `O(mn)` (or `O(min(m, n))` for length only). Notice that a naive brute-force check of all `2^{m}` subsequences would take exponential time `O(n · 2^{m})`.' },
        { t: 'table', title: 'LCS DP table for X = "ABCBD" and Y = "BDCAB"', head: ['X \\ Y', 'ε (0)', 'B (1)', 'D (2)', 'C (3)', 'A (4)', 'B (5)'], rows: [
          ['ε (0)', '0', '0', '0', '0', '0', '0'],
          ['A (1)', '0', '0', '0', '0', '**1** ↖', '1'],
          ['B (2)', '0', '**1** ↖', '1', '1', '1', '**2** ↖'],
          ['C (3)', '0', '1', '1', '**2** ↖', '2', '2'],
          ['B (4)', '0', '**1** ↖', '1', '2', '2', '**3** ↖'],
          ['D (5)', '0', '1', '**2** ↖', '2', '2', '3']
        ] },
        { t: 'example', n: '4.1', level: 2, title: 'LCS DP table trace and string reconstruction', problem: 'Find the length and an actual Longest Common Subsequence of `X = "ABCBD"` (`m = 5`) and `Y = "BDCAB"` (`n = 5`).', recognise: 'Two strings, non-contiguous order-preserving match → 2D LCS DP table.', method: 'Fill `L[0..5][0..5]` row by row using diagonal `+1` on match and `max(up, left)` on mismatch, then trace back from `L[5][5]`.', steps: [
          'Row 0 and Col 0 are all `0`.',
          'Row 1 (`A`): matches `Y[4] = A` → `L[1][4] = 1 + L[0][3] = 1`, `L[1][5] = max(0, 1) = 1`.',
          'Row 2 (`B`): matches `Y[1] = B` (`L[2][1] = 1`) and `Y[5] = B` (`L[2][5] = 1 + L[1][4] = 2`).',
          'Row 3 (`C`): matches `Y[3] = C` → `L[3][3] = 1 + L[2][2] = 2`, carries `2` across cols 4–5.',
          'Row 4 (`B`): matches `Y[5] = B` → `L[4][5] = 1 + L[3][4] = 1 + 2 = 3`.',
          'Row 5 (`D`): matches `Y[2] = D` (`L[5][2] = 1 + L[4][1] = 2`); `L[5][5] = max(L[4][5], L[5][4]) = max(3, 2) = 3`.',
          'Traceback from `(5, 5)`: `D ≠ B`, move up to `(4, 5)`; `B == B` → emit **`B`**, move diagonally to `(3, 4)`; `C ≠ A`, move left to `(3, 3)`; `C == C` → emit **`C`**, move diagonally to `(2, 2)`; `B ≠ D`, move left to `(2, 1)`; `B == B` → emit **`B`**, move diagonally to `(1, 0)` → stop.'
        ], answer: 'LCS length = `3`, one LCS = `"BCB"` (reading emitted characters in reverse).', verify: '`"BCB"` appears in `A[B][C][B]D` and `[B]D[C]A[B]`; no common subsequence of length 4 exists.' },
        { t: 'h', text: '2. Matrix Chain Multiplication (MCM)' },
        { t: 'p', text: 'Matrix multiplication is **associative** — `(A_{1} A_{2}) A_{3} = A_{1} (A_{2} A_{3})` — so the mathematical product is identical regardless of parenthesisation, yet the **number of scalar multiplications** varies dramatically! Multiplying a `p × q` matrix by a `q × r` matrix costs **`p · q · r`** scalar multiplications and produces a `p × r` matrix. For instance, with `A_{1}(10×100)`, `A_{2}(100×5)`, `A_{3}(5×50)`: `((A_{1}A_{2})A_{3})` costs `10·100·5 + 10·5·50 = 7,500`, whereas `(A_{1}(A_{2}A_{3}))` costs `100·5·50 + 10·100·50 = 75,000` — ten times worse!' },
        { t: 'p', text: 'Given a chain of `n` matrices `A_{1}, A_{2}, ..., A_{n}` where `A_{i}` has dimensions **`p_{i-1} × p_{i}`** (so the input is an array `p[0..n]` of `n + 1` dimensions), the **MCM problem** asks for the parenthesisation that minimises total scalar multiplications. Trying all parenthesizations is hopeless because the number of ways to parenthesise `n` matrices is the **(n − 1)-th Catalan number** `C_{n-1} = (1 / n) · C(2n - 2, n - 1) = Ω(4^{n} / n^{3/2})`.' },
        { t: 'p', text: 'Using **Interval DP**, define `m[i][j]` as the minimum scalar multiplications needed to compute the subchain `A_{i..j}`. Base case: `m[i][i] = 0` (a single matrix needs 0 multiplications). For chain length `L = 2..n` and every split point `k` with `i ≤ k < j`, we split `A_{i..j}` into `(A_{i..k})(A_{k+1..j})`, whose final multiplication combines a `p_{i-1} × p_{k}` matrix with a `p_{k} × p_{j}` matrix at cost `p_{i-1} p_{k} p_{j}`. Thus: **`m[i][j] = min_{i ≤ k < j} { m[i][k] + m[k+1][j] + p_{i-1} · p_{k} · p_{j} }`**. There are `O(n^{2})` subproblems `(i, j)`, and each tries up to `O(n)` split points `k`, giving **O(n^{3}) time** and **O(n^{2}) space**.' },
        { t: 'example', n: '4.2', level: 2, title: 'Matrix Chain Multiplication for 4 matrices', problem: 'Find the minimum number of scalar multiplications and optimal parenthesisation for four matrices with dimensions `A1(10×30)`, `A2(30×5)`, `A3(5×60)`, `A4(60×10)` (dimension array `p = [10, 30, 5, 60, 10]`).', recognise: 'Chain of 4 matrices with `p = [p_{0}, p_{1}, p_{2}, p_{3}, p_{4}]` → fill MCM table diagonally by chain length `L = 1, 2, 3, 4`.', method: 'Compute `m[i][j]` for increasing lengths `L = 2, 3, 4` and record the winning split `s[i][j] = k`.', steps: [
          'Length `L = 1`: `m[1,1] = m[2,2] = m[3,3] = m[4,4] = 0`.',
          'Length `L = 2`: `m[1,2] = 10 × 30 × 5 = 1500`; `m[2,3] = 30 × 5 × 60 = 9000`; `m[3,4] = 5 × 60 × 10 = 3000`.',
          'Length `L = 3`, `m[1,3]`: `k=1 → 0 + 9000 + 10·30·60 = 27000`; `k=2 → 1500 + 0 + 10·5·60 = 4500`. Min = `4500` (`k=2`).',
          'Length `L = 3`, `m[2,4]`: `k=2 → 0 + 3000 + 30·5·10 = 4500`; `k=3 → 9000 + 0 + 30·60·10 = 27000`. Min = `4500` (`k=2`).',
          'Length `L = 4`, `m[1,4]`: `k=1 → 0 + 4500 + 10·30·10 = 7500`; `k=2 → 1500 + 3000 + 10·5·10 = 5000`; `k=3 → 4500 + 0 + 10·60·10 = 10500`.',
          'Minimum at `k = 2`: split into `(A1 A2)(A3 A4)` with cost `5000`.'
        ], answer: 'Minimum scalar multiplications = `5000`; optimal parenthesisation = `((A1 A2)(A3 A4))`.', verify: '`A1·A2` gives `(10×5)` in `1500`; `A3·A4` gives `(5×10)` in `3000`; `(10×5)·(5×10)` costs `10·5·10 = 500`; total `1500 + 3000 + 500 = 5000`.' },
        { t: 'callout', kind: 'trap', title: 'Subsequence vs Substring trap in exams', text: 'In **LCS** (Longest Common *Subsequence*), characters need NOT be adjacent, so on mismatch we carry `max(L[i-1][j], L[i][j-1])`. In **Longest Common Substring** (contiguous!), a mismatch resets `dp[i][j] = 0` immediately. Never confuse the two recurrences!' },
        { t: 'hinglish', text: '**Hinglish recap:** **LCS** mein `O(mn)` table banta hai — match mile toh diagonal `+1`, mismatch ho toh `max(upar, baayein)`. **MCM** mein `n` matrices ke liye `n + 1` dimensions hote hain, table diagonal-by-diagonal bharta hai (`O(n^{3})`), aur brute-force parenthesizations Catalan number `C_{n-1}` hote hain.' }
      ]
    },
    {
      id: 't5',
      title: '5. Backtracking and Branch & Bound: N-Queens, Sum of Subsets, Graph Colouring and TSP',
      level: 2,
      blocks: [
        { t: 'p', text: 'When a problem has no known polynomial-time Greedy or DP algorithm — especially combinatorial search and NP-Hard problems — we explore a **state-space tree** of candidate solutions. Rather than blindly generating every leaf (brute force), **Backtracking** and **Branch & Bound** prune entire subtrees the instant they are proven infeasible or incapable of beating the best solution found so far.' },
        { t: 'h', text: 'Backtracking: Depth-First Search with Pruning' },
        { t: 'p', text: '**Backtracking** builds a solution vector `(x_{1}, x_{2}, ..., x_{n})` one component at a time using **Depth-First Search (DFS)**. Every problem defines **explicit constraints** (the allowed domain for each `x_{i}`, e.g., column `1..n` or `{0, 1}`) and **implicit constraints** (relationships that valid solutions must satisfy, e.g., no two queens attack each other). A node whose partial assignment satisfies all implicit constraints is a **live node**; the instant a constraint is violated, the node is **killed (pruned)** and the algorithm **backtracks** to the most recent ancestor with unexplored choices.' },
        { t: 'svg', svg: nQueensSvg, title: '4-Queens Backtracking Tree and Chessboard Solution', caption: 'Placing Q1 in Column 1 fails after Row 2/3, triggering backtracking to Q1 in Column 2, which reaches the valid solution (2, 4, 1, 3).' },
        { t: 'h', text: 'Three canonical Backtracking problems' },
        { t: 'list', items: [
          '**N-Queens Problem:** Place `n` queens on an `n × n` chessboard so no two queens share the same row, column, or diagonal. Representing the solution as `x[1..n]` (column of queen in row `i`) guarantees distinct rows. Placing queen `k` in column `j` is safe iff for every earlier row `i < k`: `x[i] ≠ j` (same column) AND `|x[i] - j| ≠ |i - k|` (same diagonal). For `n = 2` and `n = 3`, **0 solutions** exist; for `n = 4`, **2 solutions** exist (`(2, 4, 1, 3)` and `(3, 1, 4, 2)`); for `n = 8`, **92 solutions** exist (12 fundamental). Worst-case time is `O(n!)`.',
          '**Sum of Subsets:** Given `n` positive integers `w_{1} ≤ w_{2} ≤ ... ≤ w_{n}` (sorted ascending) and target sum `M`, find all subsets summing to `M`. At item `k` with current sum `s` and remaining total `r = ∑_{i=k}^{n} w_{i}`, we prune the left ("include") branch whenever `s + w_{k} > M`, and prune the right ("exclude") branch whenever `s + (r - w_{k}) < M` (not enough weight left to reach `M`).',
          '**m-Graph Colouring:** Assign at most `m` colours to the `V` vertices of an undirected graph so no two adjacent vertices share a colour. Backtracking assigns colours `1..m` to vertex `v`, pruning immediately if any already-coloured neighbour has that colour. The minimum `m` required is the graph’s **chromatic number `χ(G)`**. Worst-case time is `O(m^{V})`.'
        ] },
        { t: 'example', n: '5.1', level: 2, title: '4-Queens Backtracking step-by-step trace', problem: 'Trace the backtracking algorithm to find the first valid solution for the 4-Queens problem.', recognise: 'Place 1 queen per row `1..4`, checking column (`x[i] ≠ j`) and diagonal (`|x[i] - j| ≠ |i - k|`) safety.', method: 'Explore columns `1..4` in DFS order, backtracking whenever a row has no safe column.', steps: [
          'Row 1: try `Q1 = Col 1`.',
          'Row 2: Col 1 (same col) and Col 2 (diagonal) unsafe → place `Q2 = Col 3`.',
          'Row 3: Col 1 (attacked by Q1), Col 2 (diag Q2), Col 3 (col Q2), Col 4 (diag Q2) — all unsafe! Backtrack to Row 2.',
          'Row 2: try next safe column `Q2 = Col 4`.',
          'Row 3: Col 2 is safe (`Q3 = Col 2`).',
          'Row 4: Col 1 (col Q1), Col 2 (col Q3), Col 3 (diag Q3), Col 4 (col Q2) — all unsafe! Backtrack to Row 3 (no more cols), Row 2 (no more cols), Row 1.',
          'Row 1: try `Q1 = Col 2`. Row 2: `Q2 = Col 4` is safe. Row 3: `Q3 = Col 1` is safe. Row 4: `Q4 = Col 3` is safe → **Solution found!**'
        ], answer: 'First valid solution: `(2, 4, 1, 3)` (i.e., queens at `(1,2), (2,4), (3,1), (4,3)`).', verify: 'Check pairs: `|2-4| = 2 ≠ 1`, `|2-1| = 1 ≠ 2`, `|2-3| = 1 ≠ 3`, `|4-1| = 3 ≠ 1`, `|4-3| = 1 ≠ 2`, `|1-3| = 2 ≠ 1`. All columns `{1,2,3,4}` distinct.' },
        { t: 'example', n: '5.2', level: 2, title: 'Sum of Subsets backtracking with bounding', problem: 'Find all subsets of `W = {3, 5, 6, 7}` that sum to `M = 15` using backtracking with the bounding conditions `s + w_{k} ≤ M` and `s + r ≥ M`.', recognise: 'Sorted positive weights (`total r = 21`) with target `M = 15`.', method: 'Branch on include (`1`) / exclude (`0`) for each element and prune whenever overshoot or undershoot occurs.', steps: [
          'Start `(s = 0, r = 21)`. Include `3` → `(s = 3, r = 18)`.',
          'Include `5` → `(s = 8, r = 13)`. Include `6` → `s = 14`, remaining `7`: `14 + 7 = 21 > 15` (prune include `7`), exclude `7` gives `14 < 15` (prune).',
          'Backtrack to `(s = 8, r = 13)`: exclude `6` → `(s = 8, r = 7)`. Include `7` → `s = 15 == M` → **Solution `{3, 5, 7}`!**',
          'Backtrack to `(s = 3, r = 18)`: exclude `5` → `(s = 3, r = 13)`. Include `6` → `(s = 9, r = 7)`; `9 + 7 = 16 > 15` (prune), exclude `7` gives `9 < 15` (prune). Exclude `6` → `3 + 7 = 10 < 15` (prune!).',
          'Backtrack to root: exclude `3` → `(s = 0, r = 18)`. Include `5` → `(s = 5, r = 13)`; `5+6+7 = 18 > 15`, `5+6 = 11`, `5+7 = 12` (no 15). Exclude `5` → `0 + 13 < 15` (prune!).'
        ], answer: 'Unique solution: `{3, 5, 7}` (solution vector `(1, 1, 0, 1)`).', verify: '`3 + 5 + 7 = 15`. All other subsets either sum `< 15` (e.g., `6 + 7 = 13`) or `> 15` (`5 + 6 + 7 = 18`).' },
        { t: 'h', text: 'Branch and Bound (B&B): Optimisation with Bounding Functions' },
        { t: 'p', text: 'While Backtracking is typically used for **feasibility/all-solutions** problems via DFS, **Branch and Bound** is designed specifically for **optimisation problems** (minimising cost or maximising profit). At every live node in the state-space tree, B&B computes an optimistic **bound** (a *lower bound* for minimisation problems like TSP, or an *upper bound* for maximisation problems like 0/1 Knapsack). If a node’s bound is already worse than the best complete solution found so far (the incumbent), the entire subtree is pruned safely.' },
        { t: 'table', title: 'Branch and Bound search strategies vs Backtracking', head: ['Strategy', 'Data structure for live nodes', 'Selection rule', 'Typical use'], rows: [
          ['FIFO Branch & Bound', 'Queue (FIFO)', 'Explores tree level by level (BFS-like)', 'Simple B&B traversal'],
          ['LIFO Branch & Bound', 'Stack (LIFO)', 'Explores deepest live node first (DFS-like)', 'Low memory usage; reaches a first bound quickly'],
          ['LC (Least-Cost) B&B', 'Priority Queue (Min/Max-Heap)', 'Expands the live node with the **most promising bound** first', 'Fastest pruning in practice (0/1 Knapsack, TSP, 15-Puzzle)']
        ] },
        { t: 'p', text: 'For **0/1 Knapsack (Maximisation)**, LC Branch & Bound sorts items by descending `p_{i}/w_{i}` and computes each node’s **upper bound** using the **Fractional Knapsack relaxation** on the remaining items — since Fractional Knapsack is always `≥` 0/1 Knapsack, any node whose fractional upper bound is `≤ bestProfit` can never beat the incumbent and is pruned! For the **Travelling Salesperson Problem (TSP, Minimisation)**, LC Branch & Bound computes each node’s **lower bound** using **row and column matrix reduction** (subtracting the minimum entry from every row and column of the cost matrix; the sum of reductions is a guaranteed lower bound on any tour in that subtree).' },
        { t: 'callout', kind: 'recognise', title: 'Backtracking vs Branch & Bound in one line', text: '**Backtracking** = DFS + feasibility check (usually finds *all* or *one* valid solution). **Branch & Bound** = BFS / Best-First (LC) + numeric upper/lower bound function (finds the *optimal* solution to a minimisation/maximisation problem).' },
        { t: 'hinglish', text: '**Hinglish recap:** **Backtracking** DFS se state-space tree ghoomta hai aur constraint tootne par turant wapas (prune) ho jaata hai — examples: **N-Queens**, **Sum of Subsets**, **Graph Colouring**. **Branch & Bound** optimisation ke liye bound function (Fractional Knapsack upper bound / TSP reduced matrix lower bound) use karta hai; iske 3 types hain **FIFO (Queue)**, **LIFO (Stack)** aur **LC (Priority Queue)**.' }
      ]
    },
    {
      id: 't6',
      title: '6. Minimum Spanning Tree (MST): Cut Property, Kruskal’s and Prim’s Algorithms',
      level: 2,
      blocks: [
        { t: 'p', text: 'Let `G = (V, E)` be a connected, undirected, weighted graph with `|V|` vertices and `|E|` edges. A **Spanning Tree** of `G` is a subgraph that connects **all `V` vertices** using exactly **`V - 1` edges** with **no cycles**. A **Minimum Spanning Tree (MST)** is a spanning tree whose sum of edge weights is minimum. MSTs model real-world infrastructure problems: laying minimum-length fibre-optic cables across cities, designing power grids, and network broadcasting.' },
        { t: 'h', text: 'Fundamental MST properties (Cut Property & Cycle Property)' },
        { t: 'list', items: [
          '**Edge count:** Every spanning tree on `V` vertices has exactly `V - 1` edges. Adding one more edge creates a unique cycle; removing any edge disconnects the tree.',
          '**Cut Property (foundation of greedy MST algorithms):** Partition `V` into any two non-empty disjoint sets `(S, V \\ S)`. Among all edges crossing this cut, a **minimum-weight crossing edge** is guaranteed to belong to some MST.',
          '**Cycle Property:** For any cycle `C` in `G`, the **strictly heaviest edge** in `C` can NEVER belong to any MST.',
          '**Uniqueness:** If all edge weights in `G` are **distinct**, the MST is **unique**. If equal weights exist, multiple distinct MSTs may share the same minimum total weight. Both Kruskal and Prim handle **negative edge weights** cleanly with zero modification!'
        ] },
        { t: 'svg', svg: mstGraphSvg, title: '6-Vertex Weighted Graph and its Unique MST', caption: 'Both Kruskal (edge-sorted forest merging) and Prim (growing one tree from A) produce the exact same 5-edge MST of weight 13.' },
        { t: 'h', text: 'Kruskal’s Algorithm vs Prim’s Algorithm' },
        { t: 'p', text: '**Kruskal’s algorithm** is **edge-centric**: it sorts all `E` edges in non-decreasing order of weight and maintains a **forest** of disjoint trees (initially `V` single-vertex trees). Scanning edges from lightest to heaviest, it adds edge `(u, v)` to the MST if `u` and `v` belong to *different* components (no cycle), and discards it if they are already connected. Cycle detection is powered by the **Union-Find (Disjoint Set Union, DSU)** data structure with *union by rank* and *path compression*, making each `Find` and `Union` take nearly `O(1)` (`O(α(V))` amortised). Sorting dominates the runtime: **O(E log E) = O(E log V)**, making Kruskal ideal for **sparse graphs**.' },
        { t: 'p', text: '**Prim’s algorithm** is **vertex-centric**: it grows a **single connected tree `T`** starting from an arbitrary root vertex `s`. At each step, it picks the **lightest edge connecting a vertex inside `T` to a vertex outside `T`** (directly applying the cut property to `(T, V \\ T)`). Using a **binary min-heap** and adjacency list, each of `V` extract-min calls and `E` decrease-key updates costs `O(log V)`, giving **O((V + E) log V) = O(E log V)** time (and **O(E + V log V)** with a Fibonacci heap). Using a simple array with an adjacency matrix takes **O(V^{2})**, which is faster than Kruskal on **dense graphs** (`E ≈ V^{2}`).' },
        { t: 'example', n: '6.1', level: 2, title: 'Kruskal’s MST trace on the 6-vertex graph', problem: 'Run Kruskal’s algorithm on the 6-vertex graph with edges `(A,B)=4, (A,C)=2, (B,C)=1, (B,D)=5, (C,D)=8, (C,E)=10, (D,E)=2, (D,F)=6, (E,F)=3`.', recognise: 'Kruskal’s algorithm → sort all 9 edges ascending, add if Union-Find shows `Find(u) ≠ Find(v)`, stop at `V - 1 = 5` edges.', method: 'Process edges in sorted weight order and track disjoint components.', steps: [
          'Sorted edges: `(B,C)=1, (A,C)=2, (D,E)=2, (E,F)=3, (A,B)=4, (B,D)=5, (D,F)=6, (C,D)=8, (C,E)=10`.',
          '1. Pick `(B,C)=1`: `Find(B) ≠ Find(C)` → **Accept**. Forest: `{B,C}, {A}, {D}, {E}, {F}` (1 edge).',
          '2. Pick `(A,C)=2`: different sets → **Accept**. Forest: `{A,B,C}, {D}, {E}, {F}` (2 edges).',
          '3. Pick `(D,E)=2`: different sets → **Accept**. Forest: `{A,B,C}, {D,E}, {F}` (3 edges).',
          '4. Pick `(E,F)=3`: different sets → **Accept**. Forest: `{A,B,C}, {D,E,F}` (4 edges).',
          '5. Check `(A,B)=4`: `Find(A) == Find(B)` (both in `{A,B,C}`, forms cycle `A-B-C`) → **Reject**.',
          '6. Pick `(B,D)=5`: connects `{A,B,C}` and `{D,E,F}` → **Accept** (5 edges = `V - 1`, STOP).'
        ], answer: 'MST edges: `(B,C)=1, (A,C)=2, (D,E)=2, (E,F)=3, (B,D)=5`; total weight = `13`.', verify: '5 edges connect all 6 vertices with no cycles; `1 + 2 + 2 + 3 + 5 = 13`.' },
        { t: 'example', n: '6.2', level: 2, title: 'Prim’s MST trace on the same 6-vertex graph', problem: 'Run Prim’s algorithm starting from vertex `A` on the same 6-vertex graph and compare the edge selection order with Kruskal’s.', recognise: 'Prim’s algorithm → grow one connected tree from `A`, always picking the lightest crossing edge.', method: 'Maintain tree set `T` and pick the minimum-weight edge `(u, v)` with `u ∈ T, v ∉ T` at each step.', steps: [
          'Start: `T = {A}`. Crossing edges: `(A,C)=2, (A,B)=4` → pick **`(A,C)=2`**. `T = {A, C}`.',
          'From `{A, C}`: crossing edges `(C,B)=1, (A,B)=4, (C,D)=8, (C,E)=10` → pick **`(C,B)=1`**. `T = {A, C, B}`.',
          'From `{A, C, B}`: crossing edges `(B,D)=5, (C,D)=8, (C,E)=10` → pick **`(B,D)=5`**. `T = {A, C, B, D}`.',
          'From `{A, C, B, D}`: crossing edges `(D,E)=2, (D,F)=6, (C,E)=10` → pick **`(D,E)=2`**. `T = {A, C, B, D, E}`.',
          'From `{A, C, B, D, E}`: crossing edges `(E,F)=3, (D,F)=6` → pick **`(E,F)=3`**. `T = {A, C, B, D, E, F}` (all 6 vertices reached).'
        ], answer: 'Prim’s edge order: `(A,C)=2 → (C,B)=1 → (B,D)=5 → (D,E)=2 → (E,F)=3`; total weight = `13`.', verify: 'Although the selection order differs from Kruskal’s, the resulting edge set and total weight `13` are identical.' },
        { t: 'callout', kind: 'exam', title: 'Kruskal vs Prim exam favourite', text: 'Two high-frequency MCQs: (1) Intermediate result of **Prim’s** is always a **single connected tree**, whereas intermediate result of **Kruskal’s** may be a **disconnected forest**. (2) Adding a constant `c` to every edge weight of a graph does **NOT** change the MST (every spanning tree has `V - 1` edges, so every tree’s total weight shifts by the exact same `(V - 1)c`).' },
        { t: 'hinglish', text: '**Hinglish recap:** MST mein hamesha **`V - 1` edges** aur **zero cycles** hote hain. **Kruskal** edges ko sort karke **Union-Find** se forest jodta hai (`O(E log E)`, sparse graphs ke liye best); **Prim** ek vertex se ek connected tree badhata hai (`O(E log V)` heap / `O(V^{2})` matrix, dense graphs ke liye best). Dono negative edge weights par bhi bilkul sahi kaam karte hain!' }
      ]
    },
    {
      id: 't7',
      title: '7. Single-Source Shortest Paths: Dijkstra’s Algorithm vs Bellman-Ford',
      level: 2,
      blocks: [
        { t: 'p', text: 'Given a weighted directed (or undirected) graph `G = (V, E)` and a source vertex `s`, the **Single-Source Shortest Path (SSSP)** problem finds the minimum-weight path from `s` to every reachable vertex `v ∈ V`. Both Dijkstra and Bellman-Ford share one core primitive called **edge relaxation**: starting with `d[s] = 0` and `d[v] = ∞` for all `v ≠ s`, relaxing a directed edge `(u, v)` with weight `w(u, v)` checks **`if d[u] + w(u, v) < d[v]: d[v] = d[u] + w(u, v)`** and sets `parent[v] = u`.' },
        { t: 'h', text: 'Dijkstra’s Algorithm (Greedy, Non-Negative Weights Only)' },
        { t: 'p', text: '**Dijkstra’s algorithm** is a **greedy** SSSP algorithm that requires **all edge weights to be non-negative (`w(u, v) ≥ 0`)**. It maintains a set `S` of finalised vertices whose true shortest distances are known, and a min-priority queue of remaining vertices keyed by current estimate `d[v]`. Repeatedly, it **extracts the unvisited vertex `u` with minimum `d[u]`**, locks `d[u]` permanently, and relaxes all outgoing edges `(u, v)`. Why is locking `u` safe when weights are non-negative? Because any alternate path from `s` to `u` must leave `S` via some other unvisited vertex `x` with `d[x] ≥ d[u]`, and since all remaining edges are `≥ 0`, that alternate path can never be shorter than `d[u]`.' },
        { t: 'p', text: 'Time complexity depends on the priority queue: **O(V^{2})** with an unsorted array/adjacency matrix (best for dense graphs), **O((V + E) log V)** with a binary min-heap and adjacency list, and **O(E + V log V)** with a Fibonacci heap. Notice that if all edge weights are equal (unweighted graph), plain **BFS** solves SSSP in `O(V + E)`.' },
        { t: 'example', n: '7.1', level: 2, title: 'Dijkstra’s algorithm step-by-step trace', problem: 'Find shortest-path distances from source `S` in the directed graph with edges `S→A(10), S→B(3), B→A(4), B→C(8), B→D(2), A→C(2), C→D(7), D→C(5)`.', recognise: 'All edge weights are positive → Dijkstra’s greedy min-extraction is optimal.', method: 'Initialise `d[S]=0`, others `∞`; repeatedly extract minimum unvisited vertex and relax its outgoing edges.', steps: [
          'Init: `d = {S: 0, A: ∞, B: ∞, C: ∞, D: ∞}`.',
          'Extract `S(0)`: relax `S→A(10)` (`d[A]=10`), `S→B(3)` (`d[B]=3`). Queue: `B(3), A(10), C(∞), D(∞)`.',
          'Extract `B(3)`: relax `B→A(4)` (`3+4=7 < 10 → d[A]=7`), `B→C(8)` (`d[C]=11`), `B→D(2)` (`d[D]=5`). Queue: `D(5), A(7), C(11)`.',
          'Extract `D(5)`: relax `D→C(5)` (`5+5=10 < 11 → d[C]=10`). Queue: `A(7), C(10)`.',
          'Extract `A(7)`: relax `A→C(2)` (`7+2=9 < 10 → d[C]=9`). Queue: `C(9)`.',
          'Extract `C(9)`: relax `C→D(7)` (`9+7=16`, no update). All vertices finalised.'
        ], answer: 'Shortest distances from `S`: `S = 0, B = 3, D = 5, A = 7, C = 9`.', verify: 'Path to `C`: `S → B → A → C` has weight `3 + 4 + 2 = 9`; alternative `S → B → D → C` is `3 + 2 + 5 = 10`.' },
        { t: 'callout', kind: 'trap', title: 'Why Negative Weights Break Dijkstra (Memorise This 3-Vertex Proof!)', text: 'Consider 3 vertices `S, A, B` with directed edges `S→A(4)`, `S→B(5)`, and `B→A(-3)`. Dijkstra starts at `S(0)`, sets `d[A] = 4, d[B] = 5`, then **extracts and permanently locks `A(4)`** because `4 < 5`! When it later extracts `B(5)`, the path `S → B → A` has weight `5 + (-3) = 2 < 4`, but `A` was already finalised! Because a negative edge can reduce a distance *after* a vertex is popped, Dijkstra fails on negative weights.' },
        { t: 'h', text: 'Bellman-Ford Algorithm (Dynamic Programming, Handles Negative Edges)' },
        { t: 'p', text: 'The **Bellman-Ford algorithm** replaces greedy locking with systematic **Dynamic Programming relaxation**. Because any simple shortest path in a `V`-vertex graph contains **at most `V - 1` edges**, relaxing **every edge `(u, v) ∈ E` in `V - 1` full passes** guarantees that after pass `k`, every shortest path using at most `k` edges has been found. Thus after `V - 1` passes, all shortest-path distances are exact — **even when negative edge weights exist** (provided no negative-weight cycle is reachable from `s`).' },
        { t: 'p', text: 'To detect a **negative-weight cycle** reachable from `s`, Bellman-Ford performs **one extra (`V`-th) pass** over all `E` edges: if *any* edge `(u, v)` can still be relaxed (`d[u] + w(u, v) < d[v]`), a negative-weight cycle exists (meaning shortest paths are undefined, as looping around the cycle drives cost to `-∞`). Time complexity: `(V - 1)` passes × `E` edges = **O(VE)** (which is `O(V^{3})` on dense graphs). Space complexity: `O(V)`.' },
        { t: 'example', n: '7.2', level: 2, title: 'Bellman-Ford trace with a negative edge', problem: 'Run Bellman-Ford from `S` on the 4-vertex graph with edges `S→A(4), S→B(5), B→A(-3), A→C(2), B→C(6)` (checking edges in that order).', recognise: 'Negative edge `B→A(-3)` present → Dijkstra fails; use Bellman-Ford with `V - 1 = 3` passes + 1 cycle-check pass.', method: 'Initialise `d[S]=0`, others `∞`; relax all 5 edges in each pass and stop early if a pass makes zero updates.', steps: [
          'Init: `d = {S: 0, A: ∞, B: ∞, C: ∞}`.',
          'Pass 1: `S→A(4)` sets `d[A]=4`; `S→B(5)` sets `d[B]=5`; `B→A(-3)` updates `d[A] = min(4, 5 - 3) = 2`; `A→C(2)` sets `d[C] = 2 + 2 = 4`; `B→C(6)` checks `5 + 6 = 11` (no update). End of Pass 1: `{S:0, A:2, B:5, C:4}`.',
          'Pass 2: checking all 5 edges produces **zero updates** → distances have converged!',
          'Negative-cycle check (extra pass): no edge satisfies `d[u] + w < d[v]` → no negative-weight cycle reachable from `S`.'
        ], answer: 'Shortest distances: `S = 0, A = 2, B = 5, C = 4`; no negative cycle.', verify: 'Unlike Dijkstra (which wrongly reported `d[A] = 4`), Bellman-Ford correctly finds `S → B → A` (`2`) and `S → B → A → C` (`4`).' },
        { t: 'callout', kind: 'exam', title: 'Adding a constant to edges: MST vs Shortest Path', text: 'Adding `+c` to every edge weight preserves the **MST** (every spanning tree has `V - 1` edges), but **DOES NOT** preserve **shortest paths**! Why? Because a 1-edge path increases by `c`, whereas a 3-edge path increases by `3c`, which can flip which path is shorter.' },
        { t: 'hinglish', text: '**Hinglish recap:** **Dijkstra** fast hai (`O((V+E) log V)`), par **sirf non-negative weights** par chalta hai — negative edge aate hi greedy assumption toot jaati hai. **Bellman-Ford** slow hai (`O(VE)`), par **`V - 1` passes** mein negative edges handle karta hai aur **`V`-th pass** mein negative-weight cycle pakad leta hai.' }
      ]
    },
    {
      id: 't8',
      title: '8. All-Pairs Shortest Paths: Floyd-Warshall Algorithm',
      level: 2,
      blocks: [
        { t: 'p', text: 'The **All-Pairs Shortest Path (APSP)** problem asks for the shortest-path distance between **every ordered pair of vertices `(i, j)`** in a weighted directed (or undirected) graph `G = (V, E)`. One option is to run Dijkstra `V` times (`O(VE log V)` — great for sparse graphs with non-negative weights) or Bellman-Ford `V` times (`O(V^{2} E)`). When the graph is **dense** or contains **negative edges** (without negative cycles), the remarkably clean **Floyd-Warshall algorithm** solves APSP in **O(V^{3}) time** and **O(V^{2}) space** using Dynamic Programming.' },
        { t: 'h', text: 'The Floyd-Warshall Dynamic Programming Recurrence' },
        { t: 'p', text: 'Number the vertices `1, 2, ..., V`. Define **`D^{(k)}[i][j]`** as the shortest-path weight from vertex `i` to vertex `j` using **only vertices from `{1, 2, ..., k}` as intermediate vertices** (the endpoints `i` and `j` themselves may be anything). Initially, **`D^{(0)}`** is simply the weighted adjacency matrix: `0` on the main diagonal (`i = j`), `w(i, j)` if edge `(i, j)` exists, and `∞` otherwise.' },
        { t: 'p', text: 'To advance from `k - 1` to `k`, consider whether the shortest path from `i` to `j` using intermediates `{1..k}` passes through vertex `k` or not. If it does **not** use `k`, its length is `D^{(k-1)}[i][j]`. If it **does** use `k` (at most once, assuming no negative cycles), it splits into a shortest path from `i` to `k` plus a shortest path from `k` to `j`, both using only `{1..k-1}` as intermediates. Hence the celebrated recurrence: **`D^{(k)}[i][j] = min( D^{(k-1)}[i][j], D^{(k-1)}[i][k] + D^{(k-1)}[k][j] )`**.' },
        { t: 'callout', kind: 'mistake', title: 'Loop order trap in Floyd-Warshall code', text: 'The three nested loops MUST be **`for k = 1..V` (OUTERMOST)**, then `for i = 1..V`, then `for j = 1..V`! Putting `k` on the inside breaks the DP dependency because `D[i][k]` and `D[k][j]` would not yet reflect intermediate vertices `1..k-1`. Also, we can overwrite a single `V × V` matrix `D` in place because row `k` and column `k` never change during iteration `k` (unless a negative cycle exists).' },
        { t: 'h', text: 'Detecting Negative Cycles and Reconstructing Paths' },
        { t: 'p', text: 'Because `D^{(V)}[i][i]` represents the shortest path from vertex `i` back to itself, if **any diagonal entry becomes strictly negative (`D[i][i] < 0`)** after the algorithm finishes, vertex `i` lies on a **negative-weight cycle**. To reconstruct the actual shortest paths (not just their weights), maintain a `V × V` predecessor (or next-hop) matrix `π[i][j]`, updating `π[i][j] = π[k][j]` whenever `D[i][k] + D[k][j] < D[i][j]`.' },
        { t: 'example', n: '8.1', level: 2, title: 'Complete 4-vertex Floyd-Warshall matrix trace', problem: 'Apply Floyd-Warshall to the 4-vertex directed graph with initial adjacency matrix `D^{(0)}` rows: `R1 = [0, 3, ∞, 7]`, `R2 = [8, 0, 2, ∞]`, `R3 = [5, ∞, 0, 1]`, `R4 = [2, ∞, ∞, 0]`. Compute `D^{(1)}, D^{(2)}, D^{(3)}, D^{(4)}`.', recognise: 'All-pairs shortest paths on 4 vertices → compute 4 matrix updates for `k = 1, 2, 3, 4`.', method: 'In iteration `k`, keep row `k` and column `k` unchanged and check `D[i][k] + D[k][j] < D[i][j]` for every other `(i, j)`.', steps: [
          '`k = 1` (via vertex 1, row 1 = `[0,3,∞,7]`, col 1 = `[0,8,5,2]`): update `(2,4) = 8+7 = 15`, `(3,2) = 5+3 = 8`, `(4,2) = 2+3 = 5`. Matrix `D^{(1)}`: `R1=[0,3,∞,7], R2=[8,0,2,15], R3=[5,8,0,1], R4=[2,5,∞,0]`.',
          '`k = 2` (via vertex 2, row 2 = `[8,0,2,15]`, col 2 = `[3,0,8,5]`): update `(1,3) = 3+2 = 5`, `(4,3) = 5+2 = 7`. Matrix `D^{(2)}`: `R1=[0,3,5,7], R2=[8,0,2,15], R3=[5,8,0,1], R4=[2,5,7,0]`.',
          '`k = 3` (via vertex 3, row 3 = `[5,8,0,1]`, col 3 = `[5,2,0,7]`): update `(1,4) = min(7, 5+1) = 6`, `(2,1) = min(8, 2+5) = 7`, `(2,4) = min(15, 2+1) = 3`. Matrix `D^{(3)}`: `R1=[0,3,5,6], R2=[7,0,2,3], R3=[5,8,0,1], R4=[2,5,7,0]`.',
          '`k = 4` (via vertex 4, row 4 = `[2,5,7,0]`, col 4 = `[6,3,1,0]`): update `(2,1) = min(7, 3+2) = 5`, `(3,1) = min(5, 1+2) = 3`, `(3,2) = min(8, 1+5) = 6`. Matrix `D^{(4)}`: `R1=[0,3,5,6], R2=[5,0,2,3], R3=[3,6,0,1], R4=[2,5,7,0]`.'
        ], answer: 'Final APSP matrix `D^{(4)}`: `R1=[0, 3, 5, 6]`, `R2=[5, 0, 2, 3]`, `R3=[3, 6, 0, 1]`, `R4=[2, 5, 7, 0]`.', verify: 'Check `D[2][1] = 5` via path `2 → 3 → 4 → 1` (`2 + 1 + 2 = 5`); `D[3][2] = 6` via `3 → 4 → 1 → 2` (`1 + 2 + 3 = 6`). All diagonal entries are `0` (no negative cycles).' },
        { t: 'table', title: 'APSP algorithm comparison', head: ['Algorithm', 'Time complexity', 'Negative edges?', 'Best suited for'], rows: [
          ['Floyd-Warshall (DP)', '`O(V^{3})`', 'Yes (detects neg. cycles via `D[i][i] < 0`)', 'Dense graphs, small-to-medium `V`, simplest code'],
          ['`V ×` Dijkstra (min-heap)', '`O(V(V + E) log V)`', 'No (`w ≥ 0` only)', 'Sparse graphs with non-negative weights'],
          ['Johnson’s Algorithm', '`O(V^{2} log V + VE)`', 'Yes (reweights via Bellman-Ford, then `V ×` Dijkstra)', 'Sparse graphs with negative edge weights']
        ] },
        { t: 'callout', kind: 'shortcut', title: 'Bonus connection: Warshall’s Transitive Closure', text: 'Replacing `min` with logical **OR (`∨`)** and `+` with logical **AND (`∧`)** in Floyd-Warshall gives **Warshall’s algorithm** for the **transitive closure** (reachability matrix) of a directed graph in `O(V^{3})`: `R^{(k)}[i][j] = R^{(k-1)}[i][j] ∨ (R^{(k-1)}[i][k] ∧ R^{(k-1)}[k][j])`.' },
        { t: 'hinglish', text: '**Hinglish recap:** **Floyd-Warshall** ek classic **DP** algorithm hai jo `O(V^{3})` mein har pair `(i, j)` ka shortest path nikalta hai. Recurrence yaad rakho: `D[i][j] = min(D[i][j], D[i][k] + D[k][j])`, jahan **`k` sabse bahar wala loop** hota hai. Agar ant mein koi diagonal element `D[i][i] < 0` ho jaaye, toh graph mein **negative cycle** hai.' }
      ]
    },
    {
      id: 't9',
      title: '9. Complexity Classes: P, NP, NP-Hard, NP-Complete, Cook–Levin Theorem and Reductions',
      level: 3,
      blocks: [
        { t: 'p', text: 'Until now we asked how fast a *specific* algorithm runs. **Computational Complexity Theory** asks a deeper question: how inherently hard is a **problem** itself? Complexity classes formally classify **decision problems** (problems whose answer is strictly **YES** or **NO**). Every optimisation problem has a natural decision version — for example, "Find the shortest TSP tour" (optimisation) corresponds to "Does there exist a TSP tour of total length `≤ k`?" (decision).' },
        { t: 'svg', svg: complexityVennSvg, title: 'Relationship between P, NP, NP-Complete and NP-Hard', caption: 'Under the widely believed conjecture P ≠ NP, P is a strict subset of NP, and NP-Complete is the exact intersection NP ∩ NP-Hard.' },
        { t: 'h', text: 'Exact Definitions of P, NP, NP-Hard and NP-Complete' },
        { t: 'list', items: [
          '**Class P (Polynomial Time):** The set of all decision problems solvable by a **deterministic Turing machine** in polynomial time `O(n^{k})` for some constant `k ≥ 0`. These are considered **tractable** (efficiently solvable). Examples: Sorting, Binary Search, BFS/DFS, MST (Kruskal/Prim), Shortest Path (Dijkstra/Bellman-Ford/Floyd-Warshall), Eulerian Cycle, 2-SAT, Primality Testing (AKS).',
          '**Class NP (Nondeterministic Polynomial Time):** The set of all decision problems solvable by a *nondeterministic* Turing machine in polynomial time — equivalently (and much more intuitively!), the set of decision problems whose **YES-answers can be verified in deterministic polynomial time** given a polynomial-size **certificate (witness)**. Note that **NP does NOT stand for "Not Polynomial"**! Every problem in `P` is automatically in `NP` (`P ⊆ NP`), because a deterministic solver can verify a YES-instance by simply solving it.',
          '**Polynomial-Time Reduction (`A ≤_{p} B`):** Problem `A` is polynomial-time many-one reducible to problem `B` (`A ≤_{p} B`) if there exists a polynomial-time computable function `f` such that for every input `x`, **`x ∈ A` if and only if `f(x) ∈ B`**. Intuitively, `A ≤_{p} B` means **`A` is no harder than `B`** (or equivalently, **`B` is at least as hard as `A`**): if you had a fast algorithm for `B`, you could solve `A` fast by transforming `x` into `f(x)` and calling `B`.',
          '**Class NP-Hard:** A problem `H` (decision *or* optimisation!) is **NP-Hard** if **every problem `L ∈ NP` reduces to `H` in polynomial time** (`L ≤_{p} H`). An NP-Hard problem is *at least as hard as the hardest problems in NP*, and it does **NOT** have to be in `NP`! For example, the **Halting Problem** is undecidable (hence not in NP), yet it is NP-Hard; likewise, the *optimisation* version of TSP is NP-Hard.',
          '**Class NP-Complete (NPC):** A decision problem `C` is **NP-Complete** if and only if **(1) `C ∈ NP`** AND **(2) `C ∈ NP-Hard`** (i.e., `NPC = NP ∩ NP-Hard`). These are the **hardest problems inside NP**. If even a single NP-Complete problem were solved in polynomial time, every problem in NP would be solvable in polynomial time, proving **`P = NP`**!'
        ] },
        { t: 'h', text: 'The Cook–Levin Theorem and Classic NP-Complete Problems' },
        { t: 'p', text: 'Before 1971, nobody knew whether *any* NP-Complete problem existed — how could you prove *every* problem in NP reduces to one problem? **Stephen Cook (1971)** and independently **Leonid Levin (1973)** proved the landmark **Cook–Levin Theorem**: **Boolean Satisfiability (SAT)** — deciding whether a Boolean formula has a True/False assignment making it True — is **NP-Complete**! Once the first NP-Complete problem (`SAT`) was established, Richard Karp (1972) proved **21 classic problems** NP-Complete by simple chain reductions (`SAT ≤_{p} 3-SAT ≤_{p} Clique ≤_{p} Vertex Cover ...`), because polynomial-time reduction is **transitive**.' },
        { t: 'table', title: 'High-frequency exam pairs: P vs NP-Complete', head: ['In P (Polynomial-time solvable)', 'NP-Complete (Intractable if P ≠ NP)', 'Subtle difference to watch'], rows: [
          ['**2-SAT** (2 literals per clause)', '**3-SAT** (3 literals per clause) & **SAT**', 'Jumping from 2 to 3 literals crosses P → NPC!'],
          ['**2-Colouring** (Bipartite check via BFS)', '**3-Colouring** & general **Graph k-Colouring**', '2-colouring is `O(V+E)`; 3-colouring is NPC'],
          ['**Eulerian Cycle** (visit every *edge* once)', '**Hamiltonian Cycle** (visit every *vertex* once)', 'Eulerian = even degrees (`O(V+E)`); Hamiltonian = NPC'],
          ['**Shortest Simple Path** (no neg. cycles)', '**Longest Simple Path** (decision `≥ k`)', 'Negating weights creates neg. cycles; Longest Path is NPC'],
          ['**Minimum Spanning Tree (MST)**', '**Travelling Salesperson Problem (TSP decision)**', 'MST allows branching; TSP forces a single Hamiltonian tour'],
          ['**Fractional Knapsack**', '**0/1 Knapsack (decision)** & **Subset Sum**', '0/1 Knapsack is weakly NPC (pseudo-poly `O(nW)`)'],
          ['**Maximum Matching** (bipartite/general)', '**Clique**, **Independent Set**, **Vertex Cover**', 'Classic Karp reduction triad: `Clique ↔ IS ↔ VC`']
        ] },
        { t: 'example', n: '9.1', level: 3, title: 'Proving NP-Completeness and the Reduction Direction Trap', problem: 'Suppose you want to prove a new decision problem `Y` is NP-Complete, and you already know `3-SAT` is NP-Complete. (a) What two steps must you prove, and in which direction must the reduction go? (b) Given a graph `G = (V, E)` with `|V| = 6`, if `G` has a Vertex Cover of size `2`, what is the size of the corresponding Independent Set in `G` and Clique in the complement graph `Ḡ`?', recognise: '(a) NPC proof = show `Y ∈ NP` + reduce **known NPC ≤_{p} Y**; (b) `S` is a Vertex Cover iff `V \\ S` is an Independent Set iff `V \\ S` is a Clique in `Ḡ`.', method: 'Apply the definition of NP-Completeness for (a) and the complement identity `|VC| + |IS| = |V|` for (b).', steps: [
          '(a) Step 1: Prove `Y ∈ NP` by exhibiting a polynomial-time verifier for YES-certificates.',
          'Step 2: Prove `Y ∈ NP-Hard` by constructing a polynomial-time reduction **`3-SAT ≤_{p} Y`** (from the KNOWN NP-Complete problem TO the new problem `Y`). Reducing `Y ≤_{p} 3-SAT` only proves `Y` is *at most* as hard as `3-SAT`, which is useless for hardness!',
          '(b) If `S` is a Vertex Cover of size `2` in `G` (`|V| = 6`), every edge of `G` has at least one endpoint in `S`, so no edge has both endpoints in `V \\ S`.',
          'Therefore `V \\ S` is an **Independent Set** of size `6 - 2 = 4` in `G`.',
          'In the complement graph `Ḡ` (where edges and non-edges swap), every pair in `V \\ S` is connected by an edge, so `V \\ S` is a **Clique** of size `4` in `Ḡ`.'
        ], answer: '(a) Prove `Y ∈ NP` and **`3-SAT ≤_{p} Y`**; (b) Independent Set size = `4` in `G`, Clique size = `4` in `Ḡ`.', verify: 'Reduction direction check: if `Y` had a poly-time solver, `3-SAT ≤_{p} Y` would give a poly-time solver for `3-SAT`, confirming `Y` is at least as hard as `3-SAT`.' },
        { t: 'callout', kind: 'trap', title: 'Three lethal NP-Completeness exam traps', text: '(1) **NP does NOT mean "Non-Polynomial"** — it means **Nondeterministic Polynomial** (and `P ⊆ NP`). (2) To prove `Y` is NP-Hard, reduce **Known-NPC `≤_{p}` Y**, NEVER `Y ≤_{p}` Known-NPC! (3) **NP-Hard does NOT imply NP-Complete**: an NP-Hard problem might not even be in NP (e.g., Halting Problem).' },
        { t: 'hinglish', text: '**Hinglish recap:** **P** = poly-time mein solve hone wale problems; **NP** = poly-time mein *verify* hone wale problems (`P ⊆ NP`, "Not Polynomial" bilkul galat hai!). **NP-Complete** = `NP ∩ NP-Hard`. **Cook–Levin theorem** ne **SAT** ko pehla NP-Complete problem prove kiya. Naye problem `Y` ko NPC dikhane ke liye: `Y ∈ NP` dikhao aur **`Known_NPC ≤_{p} Y`** reduce karo.' }
      ]
    },
    {
      id: 't10',
      title: '10. Master Paradigm & Graph-Algorithm Comparison, Exam Traps and Revision Strategy',
      level: 3,
      blocks: [
        { t: 'p', text: 'In Bihar STET Paper II and BPSC TRE Higher Secondary CS exams, questions rarely arrive with a label saying "Use Greedy" or "Use Bellman-Ford". Instead, the question gives a scenario, a recurrence, or a graph property and expects you to recognise the exact paradigm, algorithm, data structure, and worst-case complexity within seconds. Use the master comparison tables and decision rules below as your final revision sheet.' },
        { t: 'h', text: 'Master Algorithm Design Paradigm Comparison' },
        { t: 'table', title: 'Design Paradigms: Structure, Subproblems and Canonical Examples', head: ['Paradigm', 'Subproblem structure', 'Decision style', 'Classic problems & complexities'], rows: [
          ['**Divide & Conquer**', 'Disjoint (independent) subproblems', 'Top-down recursion + combine', 'Binary Search `O(log n)`, Merge Sort `O(n log n)`, Min-Max `3n/2 - 2`, Karatsuba `O(n^{1.585})`, Strassen `O(n^{2.81})`'],
          ['**Greedy Method**', 'Optimal substructure + greedy-choice', 'Single locally best choice; never backtracks', 'Activity Selection `O(n log n)`, Fractional Knapsack `O(n log n)`, Job Sequencing `O(n^{2})`/`O(n log n)`, Huffman `O(n log n)`, Kruskal, Prim, Dijkstra'],
          ['**Dynamic Programming**', 'Optimal substructure + **overlapping** subproblems', 'Memoisation (top-down) or Tabulation (bottom-up)', 'Fibonacci `O(n)`, 0/1 Knapsack `O(nW)`, LCS `O(mn)`, MCM `O(n^{3})`, Bellman-Ford `O(VE)`, Floyd-Warshall `O(V^{3})`'],
          ['**Backtracking**', 'State-space tree with constraints', 'DFS + prune infeasible branches', 'N-Queens `O(n!)`, Sum of Subsets `O(2^{n})`, m-Graph Colouring `O(m^{V})`, Hamiltonian Cycle'],
          ['**Branch & Bound**', 'State-space tree for optimisation', 'FIFO / LIFO / LC (best-first) + numeric bound', '0/1 Knapsack (fractional upper bound), TSP (reduced-matrix lower bound)']
        ] },
        { t: 'h', text: 'Master Weighted Graph Algorithm Comparison' },
        { t: 'table', title: 'MST, SSSP and APSP Graph Algorithms at a Glance', head: ['Algorithm', 'Problem', 'Paradigm', 'Negative edges?', 'Time complexity', 'Key data structure'], rows: [
          ['**Kruskal**', 'MST (undirected)', 'Greedy', 'Yes', '`O(E log E)` = `O(E log V)`', 'Sorted edge list + Union-Find (DSU)'],
          ['**Prim**', 'MST (undirected)', 'Greedy', 'Yes', '`O(E log V)` (heap) / `O(V^{2})` (matrix)', 'Min-priority queue (or key array)'],
          ['**BFS**', 'SSSP (unweighted)', 'Graph traversal', 'N/A (unit weight)', '`O(V + E)`', 'FIFO Queue'],
          ['**Dijkstra**', 'SSSP (`w ≥ 0`)', 'Greedy', '**No** (fails!)', '`O((V+E) log V)` (heap) / `O(V^{2})` (array)', 'Min-priority queue'],
          ['**Bellman-Ford**', 'SSSP (general)', 'DP', 'Yes (detects neg. cycles)', '`O(VE)`', 'Edge list (`V - 1` + 1 passes)'],
          ['**Floyd-Warshall**', 'APSP (general)', 'DP', 'Yes (`D[i][i] < 0` detects cycle)', '`O(V^{3})`', '2D distance matrix `D[V][V]`']
        ] },
        { t: 'lab', lab: 'graph', name: 'Graph algorithms lab', text: 'Run Prim, Kruskal and Dijkstra step by step on weighted graphs.' },
        { t: 'h', text: 'Top 8 Exam Traps and Quick-Decision Rules' },
        { t: 'list', items: [
          '**Trap 1 — Fractional vs 0/1 Knapsack:** Fractional → Greedy (`O(n log n)`, sort by `p/w`); 0/1 → DP (`O(nW)`, pseudo-polynomial, NP-Complete in decision form).',
          '**Trap 2 — Dijkstra with negative edges:** Even a single negative edge (with NO negative cycle!) can break Dijkstra. Always switch to **Bellman-Ford (`O(VE)`)** when negative edges exist.',
          '**Trap 3 — MST with negative edges:** Both **Kruskal** and **Prim** work perfectly with negative edge weights — do NOT confuse them with Dijkstra!',
          '**Trap 4 — Adding a constant `+c` to every edge:** MST stays **unchanged**; Shortest Path **can change** (paths with more edges get penalised more).',
          '**Trap 5 — Floyd-Warshall loop order:** `k` MUST be the outermost loop (`k → i → j`); negative diagonal `D[i][i] < 0` signals a negative-weight cycle.',
          '**Trap 6 — Meaning of NP:** NP = **Nondeterministic Polynomial** (poly-time verifiable), NEVER "Not Polynomial". Every problem in P is also in NP (`P ⊆ NP`).',
          '**Trap 7 — Reduction direction for NP-Hardness:** Always reduce **Known-NPC `≤_{p}` New Problem** (never the reverse).',
          '**Trap 8 — P vs NPC lookalikes:** `2-SAT, 2-Colouring, Eulerian Cycle, MST, Shortest Path` are in **P**; `3-SAT, 3-Colouring, Hamiltonian Cycle, TSP, Longest Path` are **NP-Complete**.'
        ] },
        { t: 'example', n: '10.1', level: 3, title: 'Rapid exam algorithm selection across four scenarios', problem: 'Pick the best algorithm and its time complexity for each scenario: (a) Dense undirected graph (`E ≈ V^{2}`) needing an MST; (b) Sparse directed graph with some negative edges needing shortest paths from vertex `s`; (c) Optimal prefix-free compression of 256 ASCII characters; (d) Deciding if a 500-vertex graph has a Hamiltonian Cycle.', recognise: 'Match each problem constraint (dense vs sparse, negative weights, prefix-free code, NPC decision) to the master table.', method: 'Eliminate invalid algorithms (e.g., Dijkstra on negative edges) and pick the tightest complexity.', steps: [
          '(a) Dense MST: **Prim’s algorithm** with an adjacency matrix runs in `O(V^{2})`, beating Kruskal’s `O(E log E) = O(V^{2} log V)`.',
          '(b) SSSP with negative edges: Dijkstra fails, so use **Bellman-Ford** in `O(VE)` (which also flags any reachable negative cycle).',
          '(c) Optimal prefix-free binary code: **Huffman Coding** with a min-heap in `O(n log n)` (`n = 256`).',
          '(d) Hamiltonian Cycle decision: **NP-Complete** — no polynomial-time algorithm is known (assuming `P ≠ NP`); use **Backtracking** or **Held-Karp DP (`O(n^{2} 2^{n})`)** for small `n`, or heuristics for large `n`.'
        ], answer: '(a) Prim’s `O(V^{2})`; (b) Bellman-Ford `O(VE)`; (c) Huffman `O(n log n)`; (d) NP-Complete (Backtracking / exponential DP).', verify: 'Every choice respects weight constraints, graph density, and complexity-class boundaries.' },
        { t: 'callout', kind: 'exam', title: '3-step revision plan before STET / TRE', text: '1. Memorise the **Master Table** of complexities and data structures (accounts for 50%+ of ALG.3/ALG.4 MCQs). 2. Practice one small hand trace each of **0/1 Knapsack, LCS, Kruskal, Prim, Dijkstra, Bellman-Ford and Floyd-Warshall** using the Graph Lab above. 3. Drill the **P vs NP-Complete lookalike pairs** and reduction direction until automatic.' },
        { t: 'hinglish', text: '**Hinglish recap:** Exam se pehle bas 3 cheezein pakki kar lo: (1) Upar ka **Master Graph & Paradigm Table**, (2) **Fractional vs 0/1 Knapsack** aur **Dijkstra vs Bellman-Ford** ka antar, aur (3) **P vs NP-Complete** ke classic pairs (`2-SAT` vs `3-SAT`, `Eulerian` vs `Hamiltonian`). Graph Lab kholkar Prim, Kruskal aur Dijkstra ek baar zaroor chala kar dekho!' }
      ]
    }
  ],
  summary: {
    points: [
      'Divide & Conquer splits into disjoint subproblems (`T(n) = aT(n/b) + f(n)`): Binary Search `O(log n)`, Merge Sort `O(n log n)`, Min-Max `3n/2 - 2` comparisons, Karatsuba `O(n^{1.585})`, Strassen `O(n^{2.81})`.',
      'Greedy needs greedy-choice property + optimal substructure: Activity Selection (earliest finish, `O(n log n)`), Fractional Knapsack (max `p/w`, `O(n log n)`), Job Sequencing (max profit + latest slot), Huffman Coding (min-heap, `O(n log n)`).',
      'Dynamic Programming solves overlapping subproblems once via top-down memoisation or bottom-up tabulation: Fibonacci `O(n)`, 0/1 Knapsack `O(nW)` (pseudo-polynomial; greedy fails!), LCS `O(mn)`, MCM `O(n^{3})`.',
      'Backtracking uses DFS + constraint pruning (N-Queens, Sum of Subsets, m-Graph Colouring); Branch & Bound uses FIFO/LIFO/LC search + numeric bounds for optimisation (0/1 Knapsack, TSP).',
      'MST has `V - 1` edges, satisfies the cut & cycle properties, and works with negative weights: Kruskal `O(E log E)` (Union-Find, sparse graphs) vs Prim `O(E log V)` heap / `O(V^{2})` matrix (dense graphs).',
      'SSSP: Dijkstra `O((V+E) log V)` requires `w ≥ 0` (fails on negative edges); Bellman-Ford `O(VE)` does `V - 1` passes, handles negative edges, and detects negative cycles on the `V`-th pass.',
      'APSP: Floyd-Warshall runs in `O(V^{3})` using `D^{(k)}[i][j] = min(D^{(k-1)}[i][j], D^{(k-1)}[i][k] + D^{(k-1)}[k][j])` with `k` as the outermost loop; `D[i][i] < 0` detects a negative cycle.',
      'Complexity classes: `P ⊆ NP`; `NP-Complete = NP ∩ NP-Hard`; Cook–Levin proved SAT is NP-Complete; prove `Y` NP-Hard by reducing `Known-NPC ≤_{p} Y`.'
    ],
    terms: [
      ['Greedy-Choice Property', 'A globally optimal solution can be built by making a locally optimal choice at each step without backtracking.'],
      ['Overlapping Subproblems', 'A recursive decomposition repeatedly solves the exact same smaller subproblems (the key trigger for DP).'],
      ['Memoisation vs Tabulation', 'Top-down recursion with caching versus bottom-up iterative table filling in Dynamic Programming.'],
      ['Pseudo-Polynomial Time', 'Running time polynomial in the numeric value of an input (e.g., `O(nW)`), which is exponential in its binary bit-length.'],
      ['State-Space Tree', 'Tree of all partial candidate solutions explored and pruned by Backtracking or Branch & Bound.'],
      ['Cut Property', 'The lightest edge crossing any partition `(S, V \\ S)` of a connected weighted graph belongs to some MST.'],
      ['Edge Relaxation', 'Updating `d[v] = min(d[v], d[u] + w(u, v))` along edge `(u, v)` in shortest-path algorithms.'],
      ['Polynomial-Time Reduction (`A ≤_{p} B`)', 'Poly-time transformation mapping YES-instances of `A` to YES-instances of `B`, proving `B` is at least as hard as `A`.'],
      ['Cook–Levin Theorem', 'Foundational theorem proving that Boolean Satisfiability (SAT) is NP-Complete.']
    ],
    mistakes: [
      'Applying Greedy (`p/w` ratio) to 0/1 Knapsack instead of Dynamic Programming.',
      'Running Dijkstra’s algorithm on a graph with negative edge weights.',
      'Thinking Kruskal’s or Prim’s MST fails on negative edge weights (both work fine!).',
      'Placing `k` inside the `i, j` loops in Floyd-Warshall (`k` must be the outermost loop).',
      'Assuming "NP" means "Not Polynomial" instead of "Nondeterministic Polynomial" (`P ⊆ NP`).',
      'Reversing the reduction direction when proving NP-Hardness (must be `Known-NPC ≤_{p} New`, not `New ≤_{p} Known-NPC`).'
    ]
  },
  formulaSheet: [
    ['D&C Min-Max comparisons', '3n / 2 − 2 (for n = 2^{k}); naive = 2n − 2'],
    ['Karatsuba recurrence & time', 'T(n) = 3T(n/2) + O(n) → O(n^{log_{2} 3}) ≈ O(n^{1.585})'],
    ['Strassen recurrence & time', 'T(n) = 7T(n/2) + O(n^{2}) → O(n^{log_{2} 7}) ≈ O(n^{2.81})'],
    ['0/1 Knapsack DP recurrence', 'dp[i][w] = max(dp[i−1][w], v_{i} + dp[i−1][w − w_{i}]), O(nW)'],
    ['LCS DP recurrence', 'Match: 1 + L[i−1][j−1]; Mismatch: max(L[i−1][j], L[i][j−1]), O(mn)'],
    ['MCM DP recurrence', 'm[i][j] = min_{i ≤ k < j} (m[i][k] + m[k+1][j] + p_{i−1} p_{k} p_{j}), O(n^{3})'],
    ['Kruskal / Prim MST time', 'Kruskal: O(E log E); Prim: O(E log V) heap or O(V^{2}) matrix'],
    ['Dijkstra / Bellman-Ford SSSP', 'Dijkstra: O((V+E) log V) [w ≥ 0]; Bellman-Ford: O(VE) [V − 1 passes]'],
    ['Floyd-Warshall APSP', 'D^{(k)}[i][j] = min(D^{(k−1)}[i][j], D^{(k−1)}[i][k] + D^{(k−1)}[k][j]), O(V^{3})'],
    ['NP-Complete condition', 'C ∈ NP  AND  (∀ L ∈ NP, L ≤_{p} C)']
  ],
  exam: {
    focus: [
      'Recurrence relations and exact time complexities of Min-Max, Karatsuba, Strassen, Merge Sort, Quick Sort, Huffman, 0/1 Knapsack, LCS, MCM, Kruskal, Prim, Dijkstra, Bellman-Ford and Floyd-Warshall.',
      'Identifying which paradigm solves which problem (Fractional vs 0/1 Knapsack, Activity Selection sorting rule, Backtracking vs Branch & Bound).',
      'Small numerical traces: Fractional Knapsack profit, Job Sequencing schedule, Huffman total bits, 0/1 Knapsack/LCS/MCM cell value, MST total weight, Dijkstra/Bellman-Ford distances.',
      'Negative-weight behaviour (Dijkstra fails, Bellman-Ford succeeds and detects negative cycles, MST unaffected) and Floyd-Warshall loop order.',
      'Complexity class definitions (P, NP, NP-Hard, NP-Complete), Cook–Levin theorem, reduction direction, and P vs NPC lookalike pairs.'
    ],
    note: 'No official STET/TRE PYQ texts are included because verified papers with official keys are not in the repository; all practice items below are AI-generated (labelled).'
  },
  sources: [
    { label: 'Thomas H. Cormen, Charles E. Leiserson, Ronald L. Rivest & Clifford Stein, Introduction to Algorithms (CLRS), 3rd/4th ed. (Chapters 4, 15, 16, 23, 24, 25, 34)' },
    { label: 'Ellis Horowitz, Sartaj Sahni & Sanguthevar Rajasekaran, Fundamentals of Computer Algorithms, 2nd ed. (Chapters 3–8, 11)' },
    { label: 'Jon Kleinberg & Éva Tardos, Algorithm Design (Chapters 4–8)' },
    { label: 'Michael R. Garey & David S. Johnson, Computers and Intractability: A Guide to the Theory of NP-Completeness' }
  ],
  practice: [
    { id: 'p1', type: 'mcq', difficulty: 'E', q: 'Strassen’s matrix multiplication algorithm reduces the number of recursive sub-matrix multiplications from 8 to:', options: ['5', '6', '7', '4'], answer: 2, explain: 'Strassen computes 7 recursive block products instead of 8, giving T(n) = 7T(n/2) + O(n^{2}) = O(n^{log_{2} 7}) ≈ O(n^{2.81}).', label: 'AI-generated practice' },
    { id: 'p2', type: 'mcq', difficulty: 'M', q: 'What is the minimum number of element comparisons needed to find BOTH the minimum and maximum of n = 16 elements using Divide and Conquer?', options: ['30', '22', '24', '16'], answer: 1, explain: 'D&C Min-Max uses 3n/2 − 2 = 3(16)/2 − 2 = 24 − 2 = 22 comparisons (versus 30 naively).', label: 'AI-generated practice' },
    { id: 'p3', type: 'mcq', difficulty: 'M', q: 'Karatsuba’s integer multiplication recurrence T(n) = 3T(n/2) + O(n) solves to:', options: ['O(n log n)', 'O(n^{1.585})', 'O(n^{2})', 'O(n^{2.81})'], answer: 1, explain: 'By Master Theorem Case 1, n^{log_{2} 3} ≈ n^{1.585} dominates O(n).', label: 'AI-generated practice' },
    { id: 'p4', type: 'mcq', difficulty: 'E', q: 'Which of the following algorithms does NOT follow the Divide and Conquer paradigm?', options: ['Merge Sort', 'Binary Search', 'Strassen’s Matrix Multiplication', 'Huffman Coding'], answer: 3, explain: 'Huffman Coding is a Greedy algorithm; the other three are classic Divide and Conquer algorithms.', label: 'AI-generated practice' },
    { id: 'p5', type: 'mcq', difficulty: 'E', q: 'In the Greedy Activity Selection problem, activities MUST be sorted in ascending order of their:', options: ['Start times', 'Finish times', 'Durations', 'Activity IDs'], answer: 1, explain: 'Always picking the compatible activity with the earliest finish time leaves maximum remaining time and guarantees an optimal count.', label: 'AI-generated practice' },
    { id: 'p6', type: 'mcq', difficulty: 'M', q: 'For capacity W = 20 and items I1(w=10, p=60), I2(w=20, p=100), I3(w=30, p=120), the maximum Fractional Knapsack profit is:', options: ['100', '110', '120', '160'], answer: 1, explain: 'Ratios are 6, 5, 4. Take all of I1 (w=10, p=60) and half of I2 (w=10, p=50) → total profit = 110.', label: 'AI-generated practice' },
    { id: 'p7', type: 'mcq', difficulty: 'M', q: 'Four unit-time jobs have (deadline, profit) = J1(2, 50), J2(1, 10), J3(2, 40), J4(1, 30). What is the maximum profit achievable?', options: ['80', '90', '100', '120'], answer: 1, explain: 'Sort by profit: J1(2,50)→slot 2, J3(2,40)→slot 1; slots 1 and 2 are full, so J4 and J2 are rejected. Profit = 50 + 40 = 90.', label: 'AI-generated practice' },
    { id: 'p8', type: 'mcq', difficulty: 'E', q: 'Huffman coding produces an optimal binary code that is always:', options: ['Fixed-length', 'Prefix-free (no codeword is a prefix of another)', 'Lossy', 'Sorted alphabetically'], answer: 1, explain: 'All symbols sit at the leaves of the Huffman binary tree, guaranteeing a lossless prefix-free code.', label: 'AI-generated practice' },
    { id: 'p9', type: 'mcq', difficulty: 'M', q: 'What is the time complexity of constructing a Huffman tree for n distinct characters using a binary min-heap?', options: ['O(n)', 'O(n log n)', 'O(n^{2})', 'O(2^{n})'], answer: 1, explain: 'Building the heap takes O(n) and performing n − 1 pairs of extract-min plus insert takes O(n log n).', label: 'AI-generated practice' },
    { id: 'p10', type: 'mcq', difficulty: 'H', q: 'Five symbols have frequencies 5, 7, 10, 15, 20. What is the total number of bits in the optimal Huffman encoding?', options: ['114', '126', '131', '142'], answer: 1, explain: 'Internal merges: 5+7=12; 10+12=22; 15+20=35; 22+35=57. Sum of internal nodes = 12 + 22 + 35 + 57 = 126 bits.', label: 'AI-generated practice' },
    { id: 'p11', type: 'mcq', difficulty: 'E', q: 'Which two properties are required for Dynamic Programming to be applicable and beneficial?', options: ['Greedy-choice property and disjoint subproblems', 'Optimal substructure and overlapping subproblems', 'Negative weights and cycles', 'Recursion and sorting'], answer: 1, explain: 'DP exploits optimal substructure and caches overlapping subproblems to avoid exponential recomputation.', label: 'AI-generated practice' },
    { id: 'p12', type: 'mcq', difficulty: 'E', q: 'Top-down Dynamic Programming with caching is called:', options: ['Tabulation', 'Memoisation', 'Backtracking', 'Relaxation'], answer: 1, explain: 'Top-down recursion + cache = memoisation; bottom-up iterative table filling = tabulation.', label: 'AI-generated practice' },
    { id: 'p13', type: 'mcq', difficulty: 'M', q: 'For W = 50 and items (w=10, v=60), (w=20, v=100), (w=30, v=120), what is the difference between optimal 0/1 Knapsack DP value and Greedy (by v/w ratio) value?', options: ['0', '40', '60', '80'], answer: 2, explain: 'Greedy picks items 1 & 2 = 160; optimal 0/1 DP picks items 2 & 3 = 220. Difference = 220 − 160 = 60.', label: 'AI-generated practice' },
    { id: 'p14', type: 'mcq', difficulty: 'M', q: 'The standard Dynamic Programming solution to the 0/1 Knapsack problem runs in time:', options: ['O(n log n)', 'O(nW), which is pseudo-polynomial', 'O(n^{2}), which is strongly polynomial', 'O(W log n)'], answer: 1, explain: 'Filling the (n+1) × (W+1) table takes O(nW), which is exponential in the number of bits log_{2} W needed to write W.', label: 'AI-generated practice' },
    { id: 'p15', type: 'mcq', difficulty: 'M', q: 'What is the length of the Longest Common Subsequence (LCS) of "AGGTAB" and "GXTXAYB"?', options: ['3', '4', '5', '6'], answer: 1, explain: 'The LCS is "GTAB", which has length 4.', label: 'AI-generated practice' },
    { id: 'p16', type: 'mcq', difficulty: 'E', q: 'The time complexity of the standard DP algorithm for Longest Common Subsequence of strings of lengths m and n is:', options: ['O(m + n)', 'O(mn)', 'O(m log n)', 'O(2^{m+n})'], answer: 1, explain: 'The DP table has (m+1)(n+1) cells and each cell is computed in O(1) time, giving O(mn).', label: 'AI-generated practice' },
    { id: 'p17', type: 'mcq', difficulty: 'M', q: 'What is the time complexity of the Dynamic Programming algorithm for Matrix Chain Multiplication of n matrices?', options: ['O(n log n)', 'O(n^{2})', 'O(n^{3})', 'O(2^{n})'], answer: 2, explain: 'There are O(n^{2}) subchains (i, j) and each evaluates up to O(n) split points k, giving O(n^{3}) time.', label: 'AI-generated practice' },
    { id: 'p18', type: 'mcq', difficulty: 'H', q: 'Three matrices have dimensions A1(5×10), A2(10×3), A3(3×12). What is the minimum number of scalar multiplications needed to compute A1·A2·A3?', options: ['330', '360', '540', '960'], answer: 0, explain: '((A1 A2) A3) = 5·10·3 + 5·3·12 = 150 + 180 = 330; (A1 (A2 A3)) = 10·3·12 + 5·10·12 = 360 + 600 = 960. Minimum = 330.', label: 'AI-generated practice' },
    { id: 'p19', type: 'mcq', difficulty: 'E', q: 'Which traversal strategy does Backtracking use on its state-space tree?', options: ['Breadth-First Search (BFS)', 'Depth-First Search (DFS)', 'Topological Sort', 'Binary Search'], answer: 1, explain: 'Backtracking explores a state-space tree depth-first and prunes infeasible branches immediately.', label: 'AI-generated practice' },
    { id: 'p20', type: 'mcq', difficulty: 'M', q: 'How many distinct valid solutions exist for the 4-Queens problem on a 4 × 4 chessboard?', options: ['0', '1', '2', '4'], answer: 2, explain: 'Exactly 2 solutions exist: (2, 4, 1, 3) and its mirror (3, 1, 4, 2).', label: 'AI-generated practice' },
    { id: 'p21', type: 'mcq', difficulty: 'M', q: 'Which data structure is used to select the next live node in Least-Cost (LC) Branch and Bound?', options: ['FIFO Queue', 'LIFO Stack', 'Priority Queue (Heap)', 'Hash Table'], answer: 2, explain: 'LC Branch & Bound always expands the live node with the best bound, maintained in a priority queue (min- or max-heap).', label: 'AI-generated practice' },
    { id: 'p22', type: 'mcq', difficulty: 'E', q: 'Every Minimum Spanning Tree of a connected undirected graph with V vertices has exactly how many edges?', options: ['V', 'V − 1', 'E − 1', 'V + 1'], answer: 1, explain: 'Any tree on V vertices has exactly V − 1 edges and zero cycles.', label: 'AI-generated practice' },
    { id: 'p23', type: 'mcq', difficulty: 'E', q: 'Which data structure makes cycle detection in Kruskal’s MST algorithm run in nearly O(1) time per edge?', options: ['Stack', 'Disjoint Set Union (Union-Find)', 'Adjacency Matrix', 'AVL Tree'], answer: 1, explain: 'Union-Find with path compression and union by rank supports Find and Union in O(α(V)) amortised time.', label: 'AI-generated practice' },
    { id: 'p24', type: 'mcq', difficulty: 'M', q: 'If all edge weights in a connected undirected graph are strictly distinct, how many Minimum Spanning Trees does the graph have?', options: ['Zero', 'Exactly one (unique)', 'At least two', 'Depends on the starting vertex'], answer: 1, explain: 'By the cut property, distinct edge weights guarantee a strictly unique minimum edge across every cut, yielding a unique MST.', label: 'AI-generated practice' },
    { id: 'p25', type: 'mcq', difficulty: 'M', q: 'For a very dense graph where E = Θ(V^{2}), which MST implementation has the best asymptotic time complexity?', options: ['Kruskal’s algorithm with sorting: O(E log E)', 'Prim’s algorithm with adjacency matrix and array: O(V^{2})', 'Bellman-Ford: O(VE)', 'Floyd-Warshall: O(V^{3})'], answer: 1, explain: 'For E = Θ(V^{2}), Prim with an array takes O(V^{2}), beating Kruskal’s O(V^{2} log V).', label: 'AI-generated practice' },
    { id: 'p26', type: 'mcq', difficulty: 'H', q: 'If a positive constant c = 10 is added to every edge weight of a connected weighted graph G, which statement is TRUE?', options: ['Both the MST and all shortest paths remain unchanged', 'The MST remains unchanged, but shortest paths between pairs of vertices may change', 'Shortest paths remain unchanged, but the MST may change', 'Both the MST and all shortest paths always change'], answer: 1, explain: 'Every spanning tree has exactly V − 1 edges so all trees increase by (V − 1)c equally; paths have varying edge counts so shortest paths can flip.', label: 'AI-generated practice' },
    { id: 'p27', type: 'mcq', difficulty: 'E', q: 'Dijkstra’s single-source shortest path algorithm is guaranteed to be correct ONLY when all edge weights are:', options: ['Integers', 'Non-negative (w ≥ 0)', 'Distinct', 'Less than V'], answer: 1, explain: 'Dijkstra’s greedy permanence invariant breaks if any negative edge allows a later path to reduce an already-extracted vertex’s distance.', label: 'AI-generated practice' },
    { id: 'p28', type: 'mcq', difficulty: 'E', q: 'How many full relaxation passes over all edges does Bellman-Ford perform to compute shortest paths in a graph with V vertices (before the cycle check)?', options: ['V', 'V − 1', 'E − 1', 'log V'], answer: 1, explain: 'A simple shortest path has at most V − 1 edges, so V − 1 relaxation passes suffice.', label: 'AI-generated practice' },
    { id: 'p29', type: 'mcq', difficulty: 'M', q: 'What is the time complexity of the Bellman-Ford algorithm on a graph with V vertices and E edges?', options: ['O(V + E)', 'O(E log V)', 'O(VE)', 'O(V^{3} E)'], answer: 2, explain: 'Relaxing all E edges in each of V − 1 passes takes O(VE) time.', label: 'AI-generated practice' },
    { id: 'p30', type: 'mcq', difficulty: 'M', q: 'In the Floyd-Warshall algorithm, how do you detect the presence of a negative-weight cycle after computing D^{(V)}?', options: ['Some off-diagonal entry is ∞', 'At least one diagonal entry D[i][i] is strictly less than 0', 'All entries in row 1 are negative', 'The matrix is not symmetric'], answer: 1, explain: 'D[i][i] < 0 means there is a path from vertex i back to itself with negative total weight — a negative cycle.', label: 'AI-generated practice' },
    { id: 'p31', type: 'mcq', difficulty: 'E', q: 'Floyd-Warshall solves the All-Pairs Shortest Path problem using which design paradigm and time complexity?', options: ['Greedy, O(V^{2})', 'Dynamic Programming, O(V^{3})', 'Divide & Conquer, O(V^{2} log V)', 'Backtracking, O(2^{V})'], answer: 1, explain: 'Floyd-Warshall uses Dynamic Programming over intermediate vertices k = 1..V in O(V^{3}) time.', label: 'AI-generated practice' },
    { id: 'p32', type: 'mcq', difficulty: 'E', q: 'What does the complexity class NP stand for?', options: ['Not Polynomial', 'Nondeterministic Polynomial', 'Nearly Polynomial', 'Negative Polynomial'], answer: 1, explain: 'NP stands for Nondeterministic Polynomial time — decision problems whose YES-answers are verifiable in deterministic polynomial time.', label: 'AI-generated practice' },
    { id: 'p33', type: 'mcq', difficulty: 'E', q: 'Which landmark theorem first proved that Boolean Satisfiability (SAT) is NP-Complete?', options: ['Master Theorem', 'Cook–Levin Theorem', 'Max-Flow Min-Cut Theorem', 'Pumping Lemma'], answer: 1, explain: 'Stephen Cook (1971) and Leonid Levin (1973) proved SAT is NP-Complete.', label: 'AI-generated practice' },
    { id: 'p34', type: 'mcq', difficulty: 'M', q: 'To prove that a new decision problem Y is NP-Complete, you must show that Y ∈ NP and construct a polynomial-time reduction:', options: ['Y ≤_{p} X for some known NP-Complete problem X', 'X ≤_{p} Y for some known NP-Complete problem X', 'Y ≤_{p} X for some problem X in P', 'X ≤_{p} Y for some problem X in P'], answer: 1, explain: 'Reducing a KNOWN NP-Complete problem X to Y (X ≤_{p} Y) proves Y is at least as hard as X, establishing NP-Hardness.', label: 'AI-generated practice' },
    { id: 'p35', type: 'mcq', difficulty: 'H', q: 'Which of the following problems is in P (solvable in polynomial time), NOT NP-Complete?', options: ['3-SAT', 'Hamiltonian Cycle', 'Eulerian Cycle', 'Vertex Cover'], answer: 2, explain: 'Eulerian Cycle is decidable in O(V + E) by checking vertex degrees and connectivity; 3-SAT, Hamiltonian Cycle and Vertex Cover are NP-Complete.', label: 'AI-generated practice' },
    { id: 'p36', type: 'mcq', difficulty: 'H', q: 'Which statement about NP-Hard and NP-Complete problems is ALWAYS true?', options: ['Every NP-Hard problem belongs to NP', 'Every NP-Complete problem is also NP-Hard', 'If P ≠ NP, then P ∩ NP = ∅', 'The Halting Problem is NP-Complete'], answer: 1, explain: 'By definition NP-Complete = NP ∩ NP-Hard, so every NP-Complete problem is NP-Hard. (The Halting Problem is NP-Hard but not in NP, and P is always a subset of NP.)', label: 'AI-generated practice' }
  ],
  flashcards: [
    { q: 'Exact comparisons in D&C Min-Max vs naive linear scan?', a: 'D&C Min-Max: 3n/2 − 2 comparisons; naive scan: 2n − 2 comparisons.' },
    { q: 'Strassen’s matrix multiplication recurrence and complexity?', a: 'T(n) = 7T(n/2) + O(n^{2}) → O(n^{log_{2} 7}) ≈ O(n^{2.81}).' },
    { q: 'Karatsuba integer multiplication recurrence and complexity?', a: 'T(n) = 3T(n/2) + O(n) → O(n^{log_{2} 3}) ≈ O(n^{1.585}).' },
    { q: 'Greedy sorting criterion for Activity Selection?', a: 'Sort by earliest finish time f_{i} (O(n log n)).' },
    { q: 'Fractional Knapsack vs 0/1 Knapsack: paradigm and complexity?', a: 'Fractional = Greedy by p/w ratio in O(n log n); 0/1 = Dynamic Programming in O(nW) (pseudo-polynomial).' },
    { q: 'Quick shortcut to compute total encoded bits in a Huffman tree?', a: 'Sum the frequencies of all n − 1 newly created internal nodes.' },
    { q: 'Two properties required for Dynamic Programming?', a: 'Optimal substructure and overlapping subproblems.' },
    { q: 'Difference between Memoisation and Tabulation?', a: 'Memoisation = top-down recursion with caching; Tabulation = bottom-up iterative table filling.' },
    { q: 'LCS recurrence for match vs mismatch and complexity?', a: 'Match: 1 + L[i−1][j−1]; Mismatch: max(L[i−1][j], L[i][j−1]); Time = O(mn).' },
    { q: 'Matrix Chain Multiplication DP time complexity and brute-force count?', a: 'DP time = O(n^{3}), space = O(n^{2}); brute-force parenthesizations = (n − 1)-th Catalan number.' },
    { q: 'How many solutions exist for 4-Queens and 8-Queens?', a: '4-Queens has 2 solutions; 8-Queens has 92 solutions (0 solutions for n = 2, 3).' },
    { q: 'Data structures for FIFO, LIFO and LC Branch & Bound?', a: 'FIFO = Queue; LIFO = Stack; LC (Least-Cost) = Priority Queue (Heap).' },
    { q: 'Kruskal vs Prim: data structures and complexities?', a: 'Kruskal: sorted edges + Union-Find, O(E log E) (sparse); Prim: min-heap O(E log V) or matrix O(V^{2}) (dense).' },
    { q: 'Do Kruskal and Prim work with negative edge weights?', a: 'Yes! Both MST algorithms work unchanged with negative weights (unlike Dijkstra).' },
    { q: 'Dijkstra vs Bellman-Ford: negative edges and complexities?', a: 'Dijkstra: w ≥ 0 only, O((V+E) log V); Bellman-Ford: handles negative edges & detects neg. cycles in V passes, O(VE).' },
    { q: 'Floyd-Warshall recurrence, loop order and negative-cycle check?', a: 'D[i][j] = min(D[i][j], D[i][k] + D[k][j]), k outermost, O(V^{3}); negative cycle iff some D[i][i] < 0.' },
    { q: 'What does NP stand for, and what is the Cook–Levin theorem?', a: 'NP = Nondeterministic Polynomial (poly-time verifiable); Cook–Levin proved SAT is NP-Complete.' },
    { q: 'Direction of polynomial-time reduction to prove Y is NP-Hard?', a: 'Known-NPC ≤_{p} Y (reduce FROM a known NP-Complete problem TO Y).' }
  ]
});
})();
