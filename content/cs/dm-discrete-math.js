/* FULL CHAPTER — Discrete Mathematics: Sets, Relations, Functions, Logic, Combinatorics and Graph Theory.
   Covers syllabus chapters DM.1 (Sets, relations and functions), DM.2 (Logic and counting), and DM.3 (Graph theory
   basics) for Bihar STET Paper II (Computer Science) and BPSC TRE Higher Secondary Computer Science.
   Written for Bihar Exam Academy 2027 (original explanations). Every numerical calculation, truth table, recurrence
   solution, counting formula and graph bound is independently verified. Practice questions are AI-generated (labelled). */
(function () {
var S = 'font-family:var(--sans)';
function t(x, y, s, o) { o = o || {}; return '<text x="' + x + '" y="' + y + '" font-size="' + (o.size || 13) + '"' + (o.anchor ? ' text-anchor="' + o.anchor + '"' : '') + (o.bold ? ' font-weight="700"' : '') + (o.mono ? ' font-family="var(--mono)"' : '') + ' fill="' + (o.fill || 'var(--ink)') + '">' + s + '</text>'; }
function rect(x, y, w, h, fill, rx, stroke) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (rx == null ? 4 : rx) + '" fill="' + fill + '" stroke="' + (stroke || 'var(--line)') + '"/>'; }
function line(x1, y1, x2, y2, col, w, dash) { return '<path d="M' + x1 + ',' + y1 + ' L' + x2 + ',' + y2 + '" stroke="' + (col || 'var(--ink2)') + '" stroke-width="' + (w || 1.4) + '" fill="none"' + (dash ? ' stroke-dasharray="5 4"' : '') + '/>'; }
function circ(cx, cy, r, fill, stroke, op) { return '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="' + (fill || 'var(--surface)') + '"' + (op ? ' fill-opacity="' + op + '"' : '') + ' stroke="' + (stroke || 'var(--ink2)') + '" stroke-width="1.6"/>'; }
function head(x1, y1, x2, y2, col) { var a = Math.atan2(y2 - y1, x2 - x1), h = 7; return '<path d="M' + x2 + ',' + y2 + ' L' + (x2 - h * Math.cos(a - 0.4)).toFixed(1) + ',' + (y2 - h * Math.sin(a - 0.4)).toFixed(1) + ' L' + (x2 - h * Math.cos(a + 0.4)).toFixed(1) + ',' + (y2 - h * Math.sin(a + 0.4)).toFixed(1) + ' Z" fill="' + (col || 'var(--ink2)') + '"/>'; }
function arrow(x1, y1, x2, y2, col, dash) { return line(x1, y1, x2, y2, col, col ? 1.8 : 1.4, dash) + head(x1, y1, x2, y2, col); }
var HI = 'var(--accent-soft, #fde8c8)', DIM = 'var(--surface2, #eef0f3)', OK = 'var(--ok-soft, #d8f0dc)', ACC = 'var(--accent, #c2410c)';

/* 1. Venn diagram & Inclusion-Exclusion SVG */
var vennSvg = (function () {
  var o = '<svg viewBox="0 0 680 250" role="img" aria-label="Two-set and three-set Venn diagrams illustrating the Inclusion-Exclusion Principle. Left panel shows sets A and B overlapping in A intersect B. Right panel shows sets A, B and C with pairwise intersections subtracted and triple intersection added back." style="' + S + ';max-width:680px;width:100%">';
  // Left panel: 2-set Venn
  o += rect(12, 12, 316, 226, 'var(--surface)', 8);
  o += t(170, 34, '2-Set Inclusion-Exclusion', { anchor: 'middle', size: 13, bold: true });
  o += rect(28, 46, 284, 146, DIM, 6) + t(40, 63, 'U', { size: 12, bold: true, fill: 'var(--ink2)' });
  o += circ(130, 120, 56, HI, ACC, '0.65');
  o += circ(210, 120, 56, OK, 'var(--ink2)', '0.65');
  o += t(102, 118, 'A − B', { anchor: 'middle', size: 12, bold: true });
  o += t(170, 122, 'A ∩ B', { anchor: 'middle', size: 12, bold: true, fill: ACC });
  o += t(238, 118, 'B − A', { anchor: 'middle', size: 12, bold: true });
  o += t(98, 82, 'A', { anchor: 'middle', size: 13, bold: true, fill: ACC });
  o += t(242, 82, 'B', { anchor: 'middle', size: 13, bold: true });
  o += t(170, 214, '|A ∪ B| = |A| + |B| − |A ∩ B|', { anchor: 'middle', size: 12, bold: true, mono: true });
  // Right panel: 3-set Venn
  o += rect(352, 12, 316, 226, 'var(--surface)', 8);
  o += t(510, 34, '3-Set Inclusion-Exclusion', { anchor: 'middle', size: 13, bold: true });
  o += rect(368, 46, 284, 146, DIM, 6) + t(380, 63, 'U', { size: 12, bold: true, fill: 'var(--ink2)' });
  o += circ(484, 106, 44, HI, ACC, '0.55');
  o += circ(536, 106, 44, OK, 'var(--ink2)', '0.55');
  o += circ(510, 144, 44, 'var(--surface)', 'var(--ink2)', '0.55');
  o += t(462, 96, 'A', { anchor: 'middle', size: 12, bold: true, fill: ACC });
  o += t(558, 96, 'B', { anchor: 'middle', size: 12, bold: true });
  o += t(510, 174, 'C', { anchor: 'middle', size: 12, bold: true });
  o += t(510, 122, 'A∩B∩C', { anchor: 'middle', size: 10, bold: true, fill: ACC });
  o += t(510, 210, '|A∪B∪C| = Σ|A| − Σ|A∩B| + |A∩B∩C|', { anchor: 'middle', size: 11, bold: true, mono: true });
  o += t(510, 228, 'Add singles, subtract pairs, add triple back', { anchor: 'middle', size: 10, fill: 'var(--ink2)' });
  return o + '</svg>';
})();

/* 2. Hasse diagram of Poset (D_12, |) SVG */
var hasseSvg = (function () {
  var o = '<svg viewBox="0 0 680 250" role="img" aria-label="Hasse diagram of the poset of positive divisors of 12 ordered by divisibility: 1 at the bottom, 2 and 3 on level 1, 4 and 6 on level 2, and 12 at the top. Self-loops and transitive edges are omitted." style="' + S + ';max-width:680px;width:100%">';
  o += rect(12, 12, 360, 226, 'var(--surface)', 8);
  o += t(192, 34, 'Hasse Diagram of Poset (D₁₂, |)', { anchor: 'middle', size: 13, bold: true });
  var pts = {
    1: [192, 208],
    2: [122, 158],
    3: [262, 158],
    4: [122, 102],
    6: [262, 102],
    12: [192, 56]
  };
  var edges = [[1, 2], [1, 3], [2, 4], [2, 6], [3, 6], [4, 12], [6, 12]];
  edges.forEach(function (e) { o += line(pts[e[0]][0], pts[e[0]][1], pts[e[1]][0], pts[e[1]][1], 'var(--ink2)', 1.8); });
  Object.keys(pts).forEach(function (k) {
    var p = pts[k];
    var fill = (k === '1' || k === '12') ? OK : HI;
    o += circ(p[0], p[1], 16, fill, (k === '1' || k === '12') ? ACC : 'var(--ink2)');
    o += t(p[0], p[1] + 5, k, { anchor: 'middle', size: 13, bold: true });
  });
  o += t(300, 60, 'Greatest (top)', { size: 11, fill: ACC, bold: true });
  o += t(286, 212, 'Least (bottom)', { size: 11, fill: ACC, bold: true });
  // Right panel: rules
  o += rect(388, 12, 280, 226, DIM, 8);
  o += t(528, 36, 'Hasse Diagram Rules', { anchor: 'middle', size: 13, bold: true });
  var rules = [
    ['1. Upward direction:', 'Edge from a up to b means a | b'],
    ['2. No self-loops:', 'Reflexivity (a | a) is implied'],
    ['3. No transitive edges:', '1 → 4, 1 → 6, 1 → 12 omitted'],
    ['4. Incomparable pair:', '2 & 3, 4 & 6 have no path'],
    ['5. LUB(4, 6) = 12:', 'LCM(4, 6) = 12'],
    ['6. GLB(4, 6) = 2:', 'GCD(4, 6) = 2']
  ];
  rules.forEach(function (r, idx) {
    var y = 66 + idx * 27;
    o += t(402, y, r[0], { size: 11, bold: true, fill: ACC });
    o += t(528, y, r[1], { size: 11 });
  });
  return o + '</svg>';
})();

/* 3. Injective, Surjective, Bijective arrow mappings SVG */
var funcSvg = (function () {
  var o = '<svg viewBox="0 0 680 245" role="img" aria-label="Three arrow diagrams comparing types of functions. Left: Injective (one-one, not onto) where every domain element maps to a distinct codomain element with one unused element left over. Middle: Surjective (onto, not one-one) where every codomain element is hit by at least one arrow. Right: Bijective (both one-one and onto) where elements pair up exactly one-to-one." style="' + S + ';max-width:680px;width:100%">';
  var panels = [
    {
      x: 10, title: 'Injective (One-One)', sub: 'Distinct inputs → distinct outputs',
      a: ['1', '2', '3'], b: ['a', 'b', 'c', 'd'],
      map: [[0, 0], [1, 1], [2, 2]], bg: HI
    },
    {
      x: 234, title: 'Surjective (Onto)', sub: 'Range = Codomain (none left out)',
      a: ['1', '2', '3', '4'], b: ['a', 'b', 'c'],
      map: [[0, 0], [1, 0], [2, 1], [3, 2]], bg: DIM
    },
    {
      x: 458, title: 'Bijective (Invertible)', sub: 'One-One AND Onto (|A| = |B|)',
      a: ['1', '2', '3'], b: ['a', 'b', 'c'],
      map: [[0, 1], [1, 0], [2, 2]], bg: OK
    }
  ];
  panels.forEach(function (p) {
    o += rect(p.x, 10, 212, 224, 'var(--surface)', 8);
    o += rect(p.x, 10, 212, 34, p.bg, 8);
    o += t(p.x + 106, 32, p.title, { anchor: 'middle', size: 13, bold: true });
    // Domain and codomain ovals
    o += rect(p.x + 22, 58, 46, 136, DIM, 20) + t(p.x + 45, 54, 'A', { anchor: 'middle', size: 11, bold: true });
    o += rect(p.x + 144, 58, 46, 136, DIM, 20) + t(p.x + 167, 54, 'B', { anchor: 'middle', size: 11, bold: true });
    var ay = p.a.map(function (_, i) { return 78 + i * (p.a.length === 4 ? 32 : 44); });
    var by = p.b.map(function (_, i) { return 78 + i * (p.b.length === 4 ? 32 : 44); });
    p.map.forEach(function (m) {
      o += arrow(p.x + 56, ay[m[0]], p.x + 154, by[m[1]], ACC);
    });
    p.a.forEach(function (lbl, i) { o += circ(p.x + 45, ay[i], 10, 'var(--surface)', 'var(--ink2)') + t(p.x + 45, ay[i] + 4, lbl, { anchor: 'middle', size: 11, bold: true }); });
    p.b.forEach(function (lbl, i) { o += circ(p.x + 167, by[i], 10, 'var(--surface)', 'var(--ink2)') + t(p.x + 167, by[i] + 4, lbl, { anchor: 'middle', size: 11, bold: true }); });
    o += t(p.x + 106, 218, p.sub, { anchor: 'middle', size: 10.5, fill: 'var(--ink2)' });
  });
  return o + '</svg>';
})();

/* 4. Euler vs Hamiltonian graph comparison SVG */
var eulerHamSvg = (function () {
  var o = '<svg viewBox="0 0 680 240" role="img" aria-label="Comparison of an Eulerian graph and a Hamiltonian-only graph. Left: a bow-tie graph of 5 vertices where every vertex has even degree (2, 2, 4, 2, 2), so it has an Euler circuit but no Hamiltonian cycle because the center vertex must be visited twice. Right: K4 where all 4 vertices have odd degree 3, so it has a Hamiltonian cycle but no Euler path or circuit." style="' + S + ';max-width:680px;width:100%">';
  // Left: Bow-tie graph (Eulerian, NOT Hamiltonian)
  o += rect(12, 12, 316, 216, 'var(--surface)', 8);
  o += t(170, 34, 'Eulerian, NOT Hamiltonian (Bow-Tie)', { anchor: 'middle', size: 13, bold: true });
  var bp = { A: [74, 80], B: [74, 162], C: [170, 121], D: [266, 80], E: [266, 162] };
  [['A', 'B'], ['A', 'C'], ['B', 'C'], ['C', 'D'], ['C', 'E'], ['D', 'E']].forEach(function (e) {
    o += line(bp[e[0]][0], bp[e[0]][1], bp[e[1]][0], bp[e[1]][1], ACC, 2);
  });
  [['A', '2'], ['B', '2'], ['C', '4'], ['D', '2'], ['E', '2']].forEach(function (v) {
    var p = bp[v[0]];
    o += circ(p[0], p[1], 15, v[0] === 'C' ? HI : OK, 'var(--ink2)');
    o += t(p[0], p[1] + 4, v[0] + '(' + v[1] + ')', { anchor: 'middle', size: 10, bold: true });
  });
  o += t(170, 196, 'All degrees EVEN → Euler circuit exists!', { anchor: 'middle', size: 11, bold: true, fill: ACC });
  o += t(170, 214, 'Cut-vertex C must be revisited → NO Hamiltonian cycle', { anchor: 'middle', size: 10.5, fill: 'var(--ink2)' });
  // Right: K4 (Hamiltonian, NOT Eulerian)
  o += rect(352, 12, 316, 216, 'var(--surface)', 8);
  o += t(510, 34, 'Hamiltonian, NOT Eulerian (K₄)', { anchor: 'middle', size: 13, bold: true });
  var kp = { 1: [440, 74], 2: [580, 74], 3: [580, 166], 4: [440, 166] };
  // Diagonals first, then outer Hamiltonian cycle highlighted
  o += line(440, 74, 580, 166, 'var(--ink2)', 1.5, true) + line(580, 74, 440, 166, 'var(--ink2)', 1.5, true);
  [['1', '2'], ['2', '3'], ['3', '4'], ['4', '1']].forEach(function (e) {
    o += line(kp[e[0]][0], kp[e[0]][1], kp[e[1]][0], kp[e[1]][1], ACC, 2.4);
  });
  ['1', '2', '3', '4'].forEach(function (v) {
    var p = kp[v];
    o += circ(p[0], p[1], 15, HI, 'var(--ink2)');
    o += t(p[0], p[1] + 4, v + '(3)', { anchor: 'middle', size: 10, bold: true });
  });
  o += t(510, 196, 'Cycle 1-2-3-4-1 hits all vertices → Hamiltonian!', { anchor: 'middle', size: 11, bold: true, fill: ACC });
  o += t(510, 214, '4 vertices of ODD degree 3 → NO Euler path/circuit', { anchor: 'middle', size: 10.5, fill: 'var(--ink2)' });
  return o + '</svg>';
})();

/* 5. Planar Graph Faces V - E + F = 2 SVG */
var planarSvg = (function () {
  var o = '<svg viewBox="0 0 680 245" role="img" aria-label="Planar embedding of K4 without edge crossings showing 4 vertices, 6 edges and 4 faces (F1, F2, F3 inside and outer face F4), verifying Euler formula V minus E plus F equals 2." style="' + S + ';max-width:680px;width:100%">';
  // Left: K4 drawn planar
  o += rect(12, 12, 344, 220, 'var(--surface)', 8);
  o += t(184, 34, 'Planar Embedding of K₄ (Zero Crossings)', { anchor: 'middle', size: 13, bold: true });
  var pv = { A: [184, 58], B: [74, 198], C: [294, 198], D: [184, 148] };
  [['A', 'B'], ['B', 'C'], ['C', 'A'], ['A', 'D'], ['B', 'D'], ['C', 'D']].forEach(function (e) {
    o += line(pv[e[0]][0], pv[e[0]][1], pv[e[1]][0], pv[e[1]][1], 'var(--ink2)', 2);
  });
  // Face labels
  o += t(148, 134, 'F₁', { anchor: 'middle', size: 13, bold: true, fill: ACC });
  o += t(220, 134, 'F₂', { anchor: 'middle', size: 13, bold: true, fill: ACC });
  o += t(184, 184, 'F₃', { anchor: 'middle', size: 13, bold: true, fill: ACC });
  o += t(306, 78, 'F₄ (outer)', { anchor: 'middle', size: 12, bold: true, fill: ACC });
  Object.keys(pv).forEach(function (k) {
    var p = pv[k];
    o += circ(p[0], p[1], 13, OK, ACC);
    o += t(p[0], p[1] + 4, k, { anchor: 'middle', size: 12, bold: true });
  });
  // Right: Euler formula box
  o += rect(372, 12, 296, 220, DIM, 8);
  o += t(520, 38, "Euler's Planar Formula", { anchor: 'middle', size: 14, bold: true });
  o += rect(404, 54, 232, 38, 'var(--surface)', 6, ACC);
  o += t(520, 78, 'V − E + F = 2', { anchor: 'middle', size: 17, bold: true, mono: true, fill: ACC });
  o += t(390, 118, 'Vertices (V):  4   (A, B, C, D)', { size: 12, bold: true });
  o += t(390, 142, 'Edges (E):     6   (all pairs connected)', { size: 12, bold: true });
  o += t(390, 166, 'Faces (F):     4   (F₁, F₂, F₃ + outer F₄)', { size: 12, bold: true });
  o += t(390, 194, 'Check: 4 − 6 + 4 = 2  ✓', { size: 12.5, bold: true, fill: ACC });
  o += t(390, 216, 'Bound: E ≤ 3V − 6  (6 ≤ 6 ✓)', { size: 11.5, fill: 'var(--ink2)' });
  return o + '</svg>';
})();

BEA.reg.lesson({
  id: 'cs-dm-discrete-math',
  title: 'Discrete Mathematics: Sets, Relations, Functions, Logic, Combinatorics and Graph Theory',
  kind: 'full',
  verifiedNote: 'Every numerical calculation, set cardinality, relation/function count, truth table, recurrence closed form, and graph-theory bound in this chapter has been independently verified step-by-step. Concepts follow Kenneth H. Rosen (Discrete Mathematics and Its Applications, 8th ed.), Tremblay & Manohar, C. L. Liu (Elements of Discrete Mathematics), and NCERT Class 11 Mathematics. Practice questions are AI-generated (labelled).',
  intro: {
    about: 'A complete, textbook-standard chapter covering the three pillars of Discrete Mathematics in the Bihar STET Paper II and BPSC TRE Computer Science syllabus: DM.1 (Sets, Relations, Functions and Pigeonhole Principle), DM.2 (Propositional Logic, Equivalence, Rules of Inference, Predicates & Quantifiers, Counting and Recurrence Relations), and DM.3 (Graph Theory Basics, Euler & Hamiltonian Paths, Planar Graphs and Trees).',
    why: 'Discrete Mathematics is the mathematical backbone of Computer Science — powering database relational algebra, digital logic gates, algorithm complexity, compiler parsing, cryptography, and computer networks. In Bihar STET Paper II and BPSC TRE Higher Secondary CS papers, Discrete Math delivers fast, formula-driven, 100% objective marks once the exact definitions and classic traps are mastered.',
    outcomes: [
      'Perform set operations, compute power-set and Cartesian-product cardinalities, and solve 2-set and 3-set Inclusion–Exclusion numericals without double counting.',
      'Classify binary relations as reflexive, symmetric, antisymmetric, transitive, equivalence relations (with partitions), or partial orders (with Hasse diagrams) and count each type on n elements.',
      'Distinguish injective, surjective and bijective functions, evaluate function compositions, compute exact function counts, and apply the basic and generalized Pigeonhole Principle.',
      'Build truth tables for all propositional connectives, form converse/inverse/contrapositive statements, simplify formulas via logical equivalences, and validate arguments with rules of inference.',
      'Translate and negate first-order predicate statements involving universal, existential and nested quantifiers.',
      'Solve counting problems using permutations, combinations, repetition rules, circular permutations, Stars & Bars, Binomial Theorem, and linear recurrence relations.',
      'Apply the Handshaking Lemma, identify bipartite and isomorphic graphs, test Euler vs Hamiltonian conditions, and use Euler’s planar formula (V − E + F = 2) and tree properties.'
    ],
    prereq: [
      'High-school algebra, factorials (n!) and basic quadratic equations',
      'Basic familiarity with binary numbers and logical AND/OR/NOT gates'
    ]
  },
  topics: [
    {
      id: 't1',
      title: '1. Sets, Venn Diagrams, Power Set & Inclusion–Exclusion',
      level: 1,
      blocks: [
        { t: 'p', text: 'A **set** is a well-defined, unordered collection of distinct objects called **elements** or **members**. "Well-defined" means there is an unambiguous rule deciding whether any given object belongs to the set: the collection of all prime numbers less than 20 is a set, whereas the collection of "good programmers" is not. Because sets are unordered and ignore duplicates, `{1, 2, 3}`, `{3, 1, 2}`, and `{1, 1, 2, 3}` all denote the exact same set.' },
        { t: 'p', text: 'Sets are written in two standard notations: **roster (tabular) form**, which lists elements explicitly like `V = {a, e, i, o, u}`, and **set-builder form**, which states a defining property like `V = {x | x is a vowel in the English alphabet}`. The number of distinct elements in a finite set `A` is its **cardinality**, written `|A|` or `n(A)`. The unique set with zero elements is the **empty (null) set**, denoted `∅` or `{}`, with `|∅| = 0`. Notice carefully that `{∅}` is NOT empty — it is a singleton set containing `∅` as its one element, so `|{∅}| = 1`. Every set under discussion is drawn from a larger **universal set** `U`.' },
        { t: 'h', text: 'Subsets, Proper Subsets and the Power Set' },
        { t: 'p', text: 'Set `A` is a **subset** of `B` (`A ⊆ B`) if every element of `A` also belongs to `B`. Two sets are **equal** (`A = B`) if and only if `A ⊆ B` and `B ⊆ A`. If `A ⊆ B` and `A ≠ B` (meaning `B` contains at least one element not in `A`), then `A` is a **proper subset** of `B` (`A ⊂ B`). For every set `A`, two subsets always exist: the empty set (`∅ ⊆ A`) and the set itself (`A ⊆ A`).' },
        { t: 'p', text: 'The **Power Set** of `A`, written `P(A)` or `2^{A}`, is the set of **all** subsets of `A` (including `∅` and `A` itself). When choosing a subset of an `n`-element set, each of the `n` elements has exactly 2 independent choices: either **include** it or **exclude** it. By the product rule, there are `2 × 2 × ... × 2 = 2^{n}` possible subsets. Therefore, **`|P(A)| = 2^{n}`**. The number of **proper subsets** is `2^{n} − 1` (excluding `A`), and the number of **non-empty proper subsets** is `2^{n} − 2` (excluding both `∅` and `A`).' },
        { t: 'h', text: 'Set Operations and Algebraic Laws' },
        { t: 'table', title: 'Core Set Operations (with Universal Set U)', head: ['Operation', 'Symbol', 'Formal Definition', 'Plain Meaning'], rows: [
          ['Union', 'A ∪ B', '{x | x ∈ A or x ∈ B}', 'Elements in A, or in B, or in both'],
          ['Intersection', 'A ∩ B', '{x | x ∈ A and x ∈ B}', 'Elements common to both A and B (disjoint if A ∩ B = ∅)'],
          ['Difference', 'A − B (or A \\ B)', '{x | x ∈ A and x ∉ B}', 'Elements in A only, removing anything in B'],
          ['Symmetric Difference', 'A Δ B (or A ⊕ B)', '(A − B) ∪ (B − A) = (A ∪ B) − (A ∩ B)', 'Elements in A or B, but NOT in both'],
          ['Complement', "A' (or A^{c})", '{x ∈ U | x ∉ A} = U − A', 'Everything in the universal set U outside A']
        ] },
        { t: 'p', text: 'Set operations obey a clean algebra that mirrors Boolean algebra and propositional logic: **Idempotent** (`A ∪ A = A`, `A ∩ A = A`), **Commutative** (`A ∪ B = B ∪ A`), **Associative** (`(A ∪ B) ∪ C = A ∪ (B ∪ C)`), **Distributive** (`A ∪ (B ∩ C) = (A ∪ B) ∩ (A ∪ C)` and `A ∩ (B ∪ C) = (A ∩ B) ∪ (A ∩ C)`), **Absorption** (`A ∪ (A ∩ B) = A`, `A ∩ (A ∪ B) = A`), and **De Morgan’s Laws** (`(A ∪ B)\' = A\' ∩ B\'` and `(A ∩ B)\' = A\' ∪ B\'`). Note that set difference `A − B` is **not** commutative (`A − B ≠ B − A` in general), whereas symmetric difference `A Δ B` is both commutative and associative.' },
        { t: 'h', text: 'Cartesian Product' },
        { t: 'p', text: 'The **Cartesian product** of sets `A` and `B`, denoted `A × B`, is the set of all **ordered pairs** `(a, b)` where `a ∈ A` and `b ∈ B`: `A × B = {(a, b) | a ∈ A and b ∈ B}`. Because order matters in `(a, b)`, `A × B ≠ B × A` whenever `A ≠ B` and both are non-empty. Its cardinality is **`|A × B| = |A| · |B|`**. If either set is empty, `A × ∅ = ∅ × A = ∅`. In relational databases (DBMS), a table with columns drawn from domains `D_{1}, D_{2}, ..., D_{k}` is mathematically a subset of the `k`-fold Cartesian product `D_{1} × D_{2} × ... × D_{k}`.' },
        { t: 'h', text: 'Venn Diagrams and the Inclusion–Exclusion Principle' },
        { t: 'p', text: 'When counting elements in `A ∪ B`, simply adding `|A| + |B|` counts every element in the overlap `A ∩ B` **twice**. Subtracting `|A ∩ B|` once corrects the double count, yielding the **2-Set Inclusion–Exclusion Principle**: **`|A ∪ B| = |A| + |B| − |A ∩ B|`**. For three sets `A, B, C`, adding `|A| + |B| + |C|` counts pairwise overlaps twice and the triple overlap `A ∩ B ∩ C` three times; subtracting the three pairwise intersections removes the triple overlap three times (leaving it counted `3 − 3 = 0` times!), so we must add `|A ∩ B ∩ C|` back once: **`|A ∪ B ∪ C| = |A| + |B| + |C| − |A ∩ B| − |A ∩ C| − |B ∩ C| + |A ∩ B ∩ C|`**. In general, Inclusion–Exclusion alternates signs: `+` single sets, `−` pairwise intersections, `+` triple intersections, `−` quadruple intersections, and so on.' },
        { t: 'svg', svg: vennSvg, title: '2-Set and 3-Set Venn Diagrams for Inclusion–Exclusion', caption: 'Overlapping regions are counted multiple times in the raw sum and corrected by alternating subtraction and addition.' },
        { t: 'callout', kind: 'analogy', title: 'Counting students in school clubs', text: 'Suppose 40 students join the Coding Club and 30 join the Robotics Club, and 10 students are in **both** clubs. If you count members by calling roll in each room separately (`40 + 30 = 70`), those 10 students raised their hands twice! Subtracting 10 gives the true headcount of `60` distinct students.' },
        { t: 'example', n: '1.1', level: 1, title: 'Power Set Cardinality and Nested Power Sets', problem: 'Let A = {1, 2, 3, 4} and B = {a, b}. Find (a) |P(A)|, (b) the number of proper subsets and non-empty proper subsets of A, (c) |A × B|, and (d) |P(P(B))|.', recognise: 'Power set size = 2^{n}; proper subsets = 2^{n} − 1; Cartesian product size = |A| · |B|.', method: 'Apply the cardinality formulas step by step, evaluating inner P(B) first for the nested power set.', steps: [
          'Since |A| = 4, |P(A)| = 2^{4} = 16.',
          'Proper subsets of A = 2^{4} − 1 = 15 (excluding A itself). Non-empty proper subsets = 2^{4} − 2 = 14 (excluding ∅ and A).',
          'Cartesian product: |A × B| = |A| · |B| = 4 × 2 = 8 ordered pairs.',
          'For |P(P(B))|: first find |P(B)| = 2^{|B|} = 2^{2} = 4. Then |P(P(B))| = 2^{|P(B)|} = 2^{4} = 16.'
        ], answer: '(a) 16, (b) 15 proper and 14 non-empty proper subsets, (c) 8, (d) 16.', verify: 'Also note |P(∅)| = 2^{0} = 1 and |P(P(∅))| = 2^{1} = 2.' },
        { t: 'example', n: '1.2', level: 1, title: '2-Set Inclusion–Exclusion Numerical', problem: 'In a class of 120 Computer Science students, 75 know Python, 60 know C++, and 30 know both languages. Find how many students know (a) at least one of the two languages, (b) neither language, and (c) Python only.', recognise: 'Two overlapping sets P and C inside a universal set U of size 120.', method: 'Use |P ∪ C| = |P| + |C| − |P ∩ C| and partition the Venn diagram into four disjoint regions.', steps: [
          '|P ∪ C| = 75 + 60 − 30 = 105 students know at least one language.',
          'Neither language = |U| − |P ∪ C| = 120 − 105 = 15 students.',
          'Python only = |P − C| = |P| − |P ∩ C| = 75 − 30 = 45 students.'
        ], answer: '(a) 105, (b) 15, (c) 45.', verify: 'Disjoint regions check: Python only (45) + Both (30) + C++ only (60 − 30 = 30) + Neither (15) = 45 + 30 + 30 + 15 = 120.' },
        { t: 'example', n: '1.3', level: 2, title: '3-Set Inclusion–Exclusion (Divisibility Count)', problem: 'How many positive integers from 1 to 100 are divisible by 2, 3, or 5? How many are divisible by none of 2, 3, or 5?', recognise: 'Multiples of 2, 3, 5 in {1..100} form three overlapping sets A, B, C; intersection of multiples of p and q is multiples of LCM(p, q).', method: 'Compute ⌊100/d⌋ for each single, pairwise LCM (6, 10, 15) and triple LCM (30), then apply 3-set Inclusion–Exclusion.', steps: [
          'Single sets: |A| = ⌊100/2⌋ = 50, |B| = ⌊100/3⌋ = 33, |C| = ⌊100/5⌋ = 20. Sum = 50 + 33 + 20 = 103.',
          'Pairwise intersections: |A ∩ B| = ⌊100/6⌋ = 16, |A ∩ C| = ⌊100/10⌋ = 10, |B ∩ C| = ⌊100/15⌋ = 6. Sum = 16 + 10 + 6 = 32.',
          'Triple intersection: |A ∩ B ∩ C| = ⌊100/30⌋ = 3.',
          '|A ∪ B ∪ C| = 103 − 32 + 3 = 74 integers divisible by 2, 3, or 5.',
          'Divisible by none = 100 − 74 = 26.'
        ], answer: '74 integers are divisible by 2, 3, or 5; 26 are divisible by none of them.', verify: 'Euler’s totient intuition: (1/2)(2/3)(4/5) = 4/15 of integers are coprime to 30; 100 × 4/15 = 26.67, matching 26 cleanly.' },
        { t: 'hinglish', text: '**Hinglish recap:** Set mein order aur duplicates matter nahi karte. Power set `P(A)` mein saare subsets aate hain — size hamesha `2^{n}` hota hai (proper subsets `2^{n} − 1`). Inclusion–Exclusion ka golden rule yaad rakho: **single jodo (+), pair ghatao (−), triple wapas jodo (+)**!' }
      ]
    },
    {
      id: 't2',
      title: '2. Relations & Their Properties',
      level: 2,
      blocks: [
        { t: 'p', text: 'A **binary relation** `R` from set `A` to set `B` is simply any subset of the Cartesian product `A × B`, written `R ⊆ A × B`. If `(a, b) ∈ R`, we write `a R b` and say "`a` is related to `b`". When `A = B`, we call `R ⊆ A × A` a **relation on `A`**. Because `|A × A| = n^{2}` for a set `A` with `|A| = n`, and every subset of `A × A` defines a distinct relation, the **total number of binary relations on `n` elements is `2^{n^{2}}`**. For `n = 3`, there are already `2^{9} = 512` distinct relations!' },
        { t: 'p', text: 'A relation on a finite set `A = {a_{1}, ..., a_{n}}` can be represented in two highly visual ways: as an **`n × n` Boolean adjacency matrix** `M_{R}` where `M[i][j] = 1` iff `(a_{i}, a_{j}) ∈ R`, or as a **directed graph (digraph)** where vertices are elements of `A` and a directed edge `a → b` exists iff `(a, b) ∈ R`. The **inverse relation** `R^{-1}` reverses every pair (`(b, a) ∈ R^{-1} ⇔ (a, b) ∈ R`), and the **composition** `S ∘ R` contains `(a, c)` iff there exists an intermediate element `b` such that `(a, b) ∈ R` and `(b, c) ∈ S` (computed by Boolean matrix multiplication `M_{R} ⊙ M_{S}`).' },
        { t: 'h', text: 'Six Key Properties of Relations on a Set A (|A| = n)' },
        { t: 'table', title: 'Properties of a Binary Relation R on a Set A of Size n', head: ['Property', 'Formal Condition (∀ a, b, c ∈ A)', 'Matrix / Digraph Clue', 'Count on n elements'], rows: [
          ['Reflexive', '(a, a) ∈ R for every a ∈ A', 'All diagonal entries = 1 (self-loop at every node)', '2^{n^{2} − n}'],
          ['Irreflexive', '(a, a) ∉ R for every a ∈ A', 'All diagonal entries = 0 (no self-loops)', '2^{n^{2} − n}'],
          ['Symmetric', '(a, b) ∈ R ⇒ (b, a) ∈ R', 'Matrix equals its transpose (M = M^{T})', '2^{n(n + 1)/2}'],
          ['Antisymmetric', '((a, b) ∈ R ∧ (b, a) ∈ R) ⇒ a = b', 'No two-way edges between distinct nodes; self-loops allowed', '2^{n} · 3^{n(n − 1)/2}'],
          ['Asymmetric', '(a, b) ∈ R ⇒ (b, a) ∉ R', 'Antisymmetric AND irreflexive (no self-loops, no 2-way edges)', '3^{n(n − 1)/2}'],
          ['Transitive', '((a, b) ∈ R ∧ (b, c) ∈ R) ⇒ (a, c) ∈ R', 'Every 2-step path has a direct shortcut edge (M^{2} ≤ M)', 'No simple closed formula']
        ] },
        { t: 'callout', kind: 'trap', title: 'Symmetric and Antisymmetric are NOT opposites!', text: 'Many students assume every relation is either symmetric or antisymmetric. False! The **identity relation** `I = {(a, a) | a ∈ A}` (and the empty relation `∅`) is **BOTH** symmetric AND antisymmetric at the same time. Conversely, `{(1, 2), (2, 1), (1, 3)}` is **NEITHER** symmetric (missing `(3, 1)`) nor antisymmetric (has both `(1, 2)` and `(2, 1)` with `1 ≠ 2`). Similarly, **Reflexive** and **Irreflexive** are not opposites: a relation with some self-loops and some missing self-loops is neither.' },
        { t: 'p', text: 'Understanding why the counting formulas work makes them impossible to forget. An `n × n` matrix has `n` **diagonal** cells `(i, i)` and `n^{2} − n` **off-diagonal** cells, which group into `n(n − 1)/2` unordered pairs `{(i, j), (j, i)}` with `i < j`:' },
        { t: 'list', items: [
          '**Reflexive:** Fix all `n` diagonal cells to `1` (1 choice each); the remaining `n^{2} − n` cells are free (`2` choices each) → `2^{n^{2} − n}`.',
          '**Symmetric:** Each of the `n` diagonal cells has `2` choices, and each of the `n(n − 1)/2` off-diagonal pairs must match (`(0,0)` or `(1,1)` → `2` choices) → `2^{n + n(n − 1)/2} = 2^{n(n + 1)/2}`.',
          '**Antisymmetric:** Each of the `n` diagonal cells is free (`2` choices), while each off-diagonal pair has **3** valid choices: `(0,0)`, `(1,0)`, or `(0,1)` (only `(1,1)` is forbidden!) → `2^{n} · 3^{n(n − 1)/2}`.',
          '**Both Reflexive and Symmetric:** Diagonal fixed to `1`; `n(n − 1)/2` off-diagonal pairs have `2` choices → `2^{n(n − 1)/2}`.'
        ] },
        { t: 'h', text: 'Equivalence Relations and Partitions' },
        { t: 'p', text: 'A relation `R` on `A` is an **equivalence relation** if it is **Reflexive, Symmetric, and Transitive (RST)**. Classic examples include equality (`=`), congruence modulo `m` (`a ≡ b (mod m)`), and "having the same birthday". For any element `a ∈ A`, its **equivalence class** is `[a] = {x ∈ A | (a, x) ∈ R}`. Any two equivalence classes are either **identical** or **completely disjoint**, and their union is all of `A`.' },
        { t: 'p', text: 'This gives the **Fundamental Theorem of Equivalence Relations**: every equivalence relation on `A` induces a unique **partition** of `A` into non-empty disjoint subsets (blocks), and conversely every partition of `A` defines a unique equivalence relation. Therefore, the number of equivalence relations on an `n`-element set equals the **Bell number `B_{n}`**: `B_{1} = 1`, `B_{2} = 2`, `B_{3} = 5`, `B_{4} = 15`, `B_{5} = 52`.' },
        { t: 'h', text: 'Partial Orders (Posets) and Hasse Diagrams' },
        { t: 'p', text: 'A relation `R` on `A` is a **partial order** if it is **Reflexive, Antisymmetric, and Transitive (RAT)**. The pair `(A, R)` is called a **partially ordered set** or **poset**. Examples include `(ℤ, ≤)`, `(P(S), ⊆)`, and divisibility `(D_{n}, |)`. Two elements `a, b` are **comparable** if `a R b` or `b R a`; otherwise they are **incomparable** (for instance, in `(D_{12}, |)`, neither `4 | 6` nor `6 | 4`). If every pair of elements is comparable, the poset is a **total order (linear order / chain)**, like `(ℤ, ≤)`.' },
        { t: 'p', text: 'A **Hasse diagram** is a clean visual shorthand for a finite poset: we draw vertices so that if `a R b` (`a ≠ b`), `b` sits above `a`, and we remove (1) all **self-loops** (reflexivity is automatic), (2) all **transitive edges** (if `a → b` and `b → c`, omit `a → c`), and (3) all arrowheads (upward means related). From a Hasse diagram we immediately read **minimal elements** (no element below them), **maximal elements** (no element above them), a unique **least element** (below everything), a unique **greatest element** (above everything), the **Least Upper Bound (LUB / join)**, and the **Greatest Lower Bound (GLB / meet)**. A poset where every pair of elements has both a unique LUB and a unique GLB is called a **lattice** — for example, `(D_{12}, |)` is a lattice where `LUB(a, b) = LCM(a, b)` and `GLB(a, b) = GCD(a, b)`.' },
        { t: 'svg', svg: hasseSvg, title: 'Hasse Diagram of the Divisibility Poset (D₁₂, |)', caption: 'Only direct covering edges are drawn; self-loops and transitive shortcuts such as 1 → 4 or 1 → 12 are omitted.' },
        { t: 'example', n: '2.1', level: 2, title: 'Counting Relations on a 4-Element Set', problem: 'Let A = {1, 2, 3, 4} (so n = 4). Calculate the number of relations on A that are (a) total, (b) reflexive, (c) symmetric, (d) both reflexive and symmetric, and (e) antisymmetric.', recognise: 'Direct application of relation counting formulas for n = 4.', method: 'Substitute n = 4 into each formula and simplify the powers of 2 and 3.', steps: [
          'Total relations: 2^{n^{2}} = 2^{16} = 65,536.',
          'Reflexive relations: 2^{n^{2} − n} = 2^{16 − 4} = 2^{12} = 4,096.',
          'Symmetric relations: 2^{n(n + 1)/2} = 2^{4 × 5 / 2} = 2^{10} = 1,024.',
          'Both reflexive and symmetric: 2^{n(n − 1)/2} = 2^{4 × 3 / 2} = 2^{6} = 64.',
          'Antisymmetric relations: 2^{n} · 3^{n(n − 1)/2} = 2^{4} · 3^{6} = 16 × 729 = 11,664.'
        ], answer: '(a) 65,536, (b) 4,096, (c) 1,024, (d) 64, (e) 11,664.', verify: 'Check n = 2 sanity: Total = 16, Reflexive = 4, Symmetric = 8, Both R&S = 2, Antisymmetric = 4 × 3 = 12.' },
        { t: 'example', n: '2.2', level: 2, title: 'Equivalence Relation and Partition Modulo 3', problem: 'On A = {0, 1, 2, 3, 4, 5}, define R = {(a, b) | a − b is divisible by 3}. Verify that R is an equivalence relation and list its distinct equivalence classes.', recognise: 'Congruence modulo 3 is the textbook equivalence relation.', method: 'Verify Reflexive, Symmetric, Transitive (RST), then group elements by their remainder upon division by 3.', steps: [
          'Reflexive: For every a ∈ A, a − a = 0 = 3 × 0 is divisible by 3, so (a, a) ∈ R.',
          'Symmetric: If 3 | (a − b), then a − b = 3k, so b − a = 3(−k), meaning 3 | (b − a).',
          'Transitive: If a − b = 3k and b − c = 3m, adding gives a − c = 3(k + m), so 3 | (a − c). Thus R is an equivalence relation.',
          'Equivalence classes: [0] = {0, 3}, [1] = {1, 4}, [2] = {2, 5}.'
        ], answer: 'R is an equivalence relation; the partition is {{0, 3}, {1, 4}, {2, 5}}.', verify: 'The 3 blocks are non-empty, pairwise disjoint, and their union is {0, 1, 2, 3, 4, 5}.' },
        { t: 'hinglish', text: '**Hinglish recap:** Relation bas `A × A` ka subset hai (`2^{n^{2}}` total). Yaad rakhne ka shortcut: **Equivalence = RST** (Reflexive, Symmetric, Transitive → set ko disjoint partitions mein baant deta hai) aur **Partial Order / Poset = RAT** (Reflexive, Antisymmetric, Transitive → Hasse diagram banta hai, jismein self-loops aur transitive arrows hata diye jaate hain).' }
      ]
    },
    {
      id: 't3',
      title: '3. Functions & Pigeonhole Principle',
      level: 2,
      blocks: [
        { t: 'p', text: 'A **function** (or mapping) `f: A → B` is a special binary relation from set `A` (**domain**) to set `B` (**codomain**) in which **every** element `a ∈ A` is mapped to **exactly one** element `b ∈ B`, written `f(a) = b`. Two rules must never be broken: no domain element can be left unmapped, and no domain element can send two arrows to two different outputs. The set of all actual outputs `{f(a) | a ∈ A}` is the **range** (or **image**) of `f`, and always satisfies `Range(f) ⊆ Codomain(B)`.' },
        { t: 'h', text: 'Injective, Surjective and Bijective Functions' },
        { t: 'list', items: [
          '**Injective (One-One):** Distinct inputs always produce distinct outputs: `f(a_{1}) = f(a_{2}) ⇒ a_{1} = a_{2}`. Every element in `B` is hit by **at most one** arrow. For finite sets, an injection exists only if **`|A| ≤ |B|`**. A non-injective function is called **many-one**.',
          '**Surjective (Onto):** Every element in the codomain `B` is hit by **at least one** arrow: `∀b ∈ B, ∃a ∈ A` such that `f(a) = b` (equivalently, `Range(f) = Codomain(B)`). For finite sets, a surjection exists only if **`|A| ≥ |B|`**. A non-surjective function is called **into**.',
          '**Bijective (One-One Correspondence / Invertible):** Both injective AND surjective. Every element in `B` is hit by **exactly one** arrow, so finite sets must satisfy **`|A| = |B|`**. A function `f: A → B` has an **inverse function `f^{-1}: B → A`** if and only if `f` is **bijective**.'
        ] },
        { t: 'svg', svg: funcSvg, title: 'Arrow Diagrams of Injective, Surjective and Bijective Functions', caption: 'Injective means at most one incoming arrow per codomain element; Surjective means at least one; Bijective means exactly one.' },
        { t: 'h', text: 'Function Composition and Special CS Functions' },
        { t: 'p', text: 'Given `f: A → B` and `g: B → C`, their **composition** `g ∘ f: A → C` is defined by **`(g ∘ f)(x) = g(f(x))`**. Always evaluate **right to left**: apply `f` first, then feed that output into `g`. Composition is **associative** (`h ∘ (g ∘ f) = (h ∘ g) ∘ f`) but generally **not commutative** (`g ∘ f ≠ f ∘ g`). Key preservation facts: the composition of two injections is injective, of two surjections is surjective, and of two bijections is bijective with `(g ∘ f)^{-1} = f^{-1} ∘ g^{-1}` (notice the reversed order!).' },
        { t: 'p', text: 'In Discrete Math and Algorithms, two rounding functions appear constantly: the **floor function** `⌊x⌋` (largest integer `≤ x`) and the **ceiling function** `⌈x⌉` (smallest integer `≥ x`). Watch negative numbers carefully: `⌊3.7⌋ = 3` and `⌈3.7⌉ = 4`, whereas **`⌊−3.7⌋ = −4`** and **`⌈−3.7⌉ = −3`** because `−4 < −3.7 < −3`.' },
        { t: 'h', text: 'Exact Function Counting Formulas (|A| = n, |B| = m)' },
        { t: 'table', title: 'Counting Functions from A (size n) to B (size m)', head: ['Function Type', 'Condition', 'Formula', 'Quick Example (n = 3, m = 3)'], rows: [
          ['Total functions', 'Always', 'm^{n}', '3^{3} = 27'],
          ['Injective (One-One)', 'm ≥ n (else 0)', 'P(m, n) = m! / (m − n)!', 'P(3, 3) = 6'],
          ['Surjective (Onto)', 'n ≥ m (else 0)', 'Σ_{k=0}^{m} (−1)^{k} C(m, k) (m − k)^{n}', '3^{3} − 3·2^{3} + 3·1^{3} = 6'],
          ['Bijective', 'm = n (else 0)', 'n!', '3! = 6'],
          ['Constant functions', 'm ≥ 1', 'm', '3']
        ] },
        { t: 'callout', kind: 'shortcut', title: 'Fast check for Onto functions when m = 2', text: 'When the codomain has only `m = 2` elements, the only non-onto functions are the `2` constant functions (everything mapped to element 1, or everything mapped to element 2). So the number of onto functions from an `n`-element set to a `2`-element set is instantly **`2^{n} − 2`**!' },
        { t: 'h', text: 'The Pigeonhole Principle' },
        { t: 'p', text: 'The **Basic Pigeonhole Principle (Dirichlet’s Box Principle)** states: if `n + 1` or more objects (pigeons) are placed into `n` boxes (pigeonholes), then **at least one box contains at least 2 objects**. Equivalently, a function `f: A → B` with `|A| > |B|` cannot be injective. For example, in any group of 13 people, at least two share the same birth month; in any group of 367 people, at least two share the exact same birthday (even accounting for Feb 29).' },
        { t: 'p', text: 'The **Generalized Pigeonhole Principle** states: if `N` objects are placed into `k` boxes, then there is **at least one box containing at least `⌈N / k⌉` objects**. Reversing this gives the classic exam question: what is the **minimum number of objects `N`** needed to guarantee that at least one of `k` boxes receives at least `r` objects? Put the worst-case maximum of `r − 1` objects into every single box (`k(r − 1)` objects), and add `1` more object: **`N_{min} = k(r − 1) + 1`**.' },
        { t: 'example', n: '3.1', level: 2, title: 'Counting Total, One-One and Onto Functions', problem: '(a) How many total, one-one, and onto functions exist from A (|A| = 3) to B (|B| = 5)? (b) How many total, one-one, and onto functions exist from X (|X| = 4) to Y (|Y| = 3)?', recognise: 'Compare domain size n and codomain size m before applying m^{n}, P(m, n), and Inclusion–Exclusion for onto.', method: 'Apply the exact function counting formulas for both cases.', steps: [
          'Part (a): n = 3, m = 5. Total = m^{n} = 5^{3} = 125.',
          'One-one (m ≥ n holds): P(5, 3) = 5 × 4 × 3 = 60.',
          'Onto (needs n ≥ m, but 3 < 5): 0 onto functions exist.',
          'Part (b): n = 4, m = 3. Total = 3^{4} = 81.',
          'One-one (needs m ≥ n, but 3 < 4): 0 one-one functions exist (by Pigeonhole Principle!).',
          'Onto (Inclusion–Exclusion): 3^{4} − C(3, 1)·2^{4} + C(3, 2)·1^{4} − C(3, 3)·0^{4} = 81 − 3(16) + 3(1) − 0 = 81 − 48 + 3 = 36.'
        ], answer: '(a) Total = 125, One-one = 60, Onto = 0. (b) Total = 81, One-one = 0, Onto = 36.', verify: 'For part (b), an onto map from 4 items to 3 boxes must put 2 items in one box and 1 each in the other two: C(4, 2) × 3! = 6 × 6 = 36.' },
        { t: 'example', n: '3.2', level: 1, title: 'Generalized Pigeonhole Principle', problem: '(a) Among 50 students in a Bihar STET coaching batch, what is the minimum number of students guaranteed to share the same birth month? (b) What is the minimum number of students required to guarantee that at least 4 students share the same birth month?', recognise: 'Birth months give k = 12 pigeonholes.', method: 'Use ⌈N / k⌉ for part (a) and N_{min} = k(r − 1) + 1 for part (b).', steps: [
          'Part (a): N = 50 pigeons, k = 12 boxes → ⌈50 / 12⌉ = ⌈4.167⌉ = 5 students.',
          'Part (b): k = 12 boxes, target r = 4 → worst case is 3 students in every month (12 × 3 = 36). Adding 1 more forces a 4th student into some month: N_{min} = 12(4 − 1) + 1 = 37.'
        ], answer: '(a) At least 5 students; (b) 37 students minimum.', verify: 'Check 36 students: 3 per month is possible without reaching 4. With 37, ⌈37 / 12⌉ = 4.' },
        { t: 'hinglish', text: '**Hinglish recap:** Function mein domain ke har element se **exact 1 arrow** nikalna chahiye. **Injective (one-one)** = alag input, alag output (`P(m, n)`). **Surjective (onto)** = codomain ka koi element khali na rahe. **Bijective** = dono (`n!`, inverse tabhi exist karta hai). Pigeonhole ka formula seedha hai: `⌈N/k⌉`, aur `r` guarantee karne ke liye `k(r − 1) + 1`.' }
      ]
    },
    {
      id: 't4',
      title: '4. Propositional Logic & Truth Tables',
      level: 1,
      blocks: [
        { t: 'p', text: 'A **proposition** (or declarative statement) is a sentence that is definitively either **True (`T` / `1`)** or **False (`F` / `0`)**, but never both. "Patna is the capital of Bihar" (`T`) and "`2 + 2 = 5`" (`F`) are propositions. Questions ("What time is it?"), commands ("Compile the code!"), exclamations, and open sentences with unbound variables ("`x + 3 = 7`") are **not** propositions because they have no fixed truth value.' },
        { t: 'p', text: 'Simple (atomic) propositions `p, q, r` are combined into **compound propositions** using **logical connectives**. With `n` distinct propositional variables, a complete truth table has exactly **`2^{n}` rows** (4 rows for 2 variables, 8 rows for 3 variables).' },
        { t: 'h', text: 'The Six Core Logical Connectives' },
        { t: 'table', title: 'Complete Truth Table for All Six Connectives', head: ['p', 'q', '¬p (NOT)', 'p ∧ q (AND)', 'p ∨ q (OR)', 'p ⊕ q (XOR)', 'p → q (Implies)', 'p ↔ q (Iff)'], rows: [
          ['T', 'T', 'F', 'T', 'T', 'F', 'T', 'T'],
          ['T', 'F', 'F', 'F', 'T', 'T', 'F', 'F'],
          ['F', 'T', 'T', 'F', 'T', 'T', 'T', 'F'],
          ['F', 'F', 'T', 'F', 'F', 'F', 'T', 'T']
        ] },
        { t: 'p', text: 'Look closely at the **conditional (implication) `p → q`** ("if `p`, then `q`"), where `p` is the **hypothesis (antecedent)** and `q` is the **conclusion (consequent)**. It is **False ONLY when `p` is True and `q` is False (`T → F = F`)**; in all other three cases — including **`F → T = T`** and **`F → F = T`** — the implication is **True**! This is known as **vacuous truth**. Check the identity **`p → q ≡ ¬p ∨ q`**: both are false solely when `p = T` and `q = F`.' },
        { t: 'callout', kind: 'analogy', title: 'Why F → T is True: the exam promise', text: 'Suppose your teacher promises: **"If you score 90% (`p`), I will give you a trophy (`q`)."** When has the teacher **broken** their promise? ONLY if you score 90% (`p = T`) and they do NOT give you a trophy (`q = F`). If you score 75% (`p = F`), the teacher has not broken their promise whether they give you a trophy out of kindness (`q = T`) or not (`q = F`) — so both `F → T` and `F → F` keep the promise TRUE!' },
        { t: 'p', text: 'The **biconditional `p ↔ q`** ("`p` if and only if `q`") is True when `p` and `q` have the **same** truth value (`T↔T` and `F↔F`), and equals `(p → q) ∧ (q → p)`. Notice that **XOR (`p ⊕ q`)** is the exact negation of biconditional (`p ⊕ q ≡ ¬(p ↔ q)`): XOR is True when `p` and `q` have **different** truth values. Operator precedence from highest to lowest is: **parentheses `()`, `¬`, `∧`, `∨`, `→`, `↔`**.' },
        { t: 'h', text: 'Converse, Inverse and Contrapositive' },
        { t: 'p', text: 'From any conditional statement `p → q`, three closely related conditionals are formed — and Bihar STET/TRE papers love testing which pair is logically equivalent:' },
        { t: 'table', title: 'Conditionals Derived from p → q', head: ['Name', 'Formula', 'Logically Equivalent To?', 'Example (from: If it rains, road is wet)'], rows: [
          ['Original (Implication)', 'p → q', 'Contrapositive (¬q → ¬p)', 'If it rains, then the road is wet.'],
          ['Converse', 'q → p', 'Inverse (¬p → ¬q)', 'If the road is wet, then it rained.'],
          ['Inverse', '¬p → ¬q', 'Converse (q → p)', 'If it does not rain, then the road is not wet.'],
          ['Contrapositive', '¬q → ¬p', 'Original (p → q)', 'If the road is not wet, then it did not rain.']
        ] },
        { t: 'h', text: 'Tautology, Contradiction, Contingency and Satisfiability' },
        { t: 'list', items: [
          '**Tautology:** A compound proposition that is **ALWAYS True** in every row of its truth table (e.g., `p ∨ ¬p`, `(p ∧ q) → p`).',
          '**Contradiction (Unsatisfiable):** A compound proposition that is **ALWAYS False** in every row (e.g., `p ∧ ¬p`). Note: `A` is a tautology iff `¬A` is a contradiction.',
          '**Contingency:** A compound proposition that is True for at least one truth assignment and False for at least one (neither a tautology nor a contradiction, e.g., `p → q`).',
          '**Satisfiable:** True for **at least one** truth assignment (so both tautologies and contingencies are satisfiable; only contradictions are unsatisfiable).'
        ] },
        { t: 'example', n: '4.1', level: 1, title: 'Verifying a Tautology via Truth Table', problem: 'Use a truth table to determine whether ((p → q) ∧ p) → q is a tautology, contradiction, or contingency.', recognise: 'Two variables p, q → 4 rows; check the final column for all T, all F, or mixed.', method: 'Build columns for p → q, then (p → q) ∧ p, and finally ((p → q) ∧ p) → q.', steps: [
          'Row 1 (p=T, q=T): p→q is T; (p→q)∧p is T∧T = T; T→T is T.',
          'Row 2 (p=T, q=F): p→q is F; (p→q)∧p is F∧T = F; F→F is T.',
          'Row 3 (p=F, q=T): p→q is T; (p→q)∧p is T∧F = F; F→T is T.',
          'Row 4 (p=F, q=F): p→q is T; (p→q)∧p is T∧F = F; F→F is T.'
        ], answer: 'The final column is (T, T, T, T), so ((p → q) ∧ p) → q is a Tautology (this is the rule of Modus Ponens).', verify: 'For an implication A → q to be False, we need A = T and q = F. If q = F and p = T, then p → q = F so A = F; if p = F, then A = F. Thus it can never be False.' },
        { t: 'example', n: '4.2', level: 1, title: 'Converse, Inverse and Contrapositive', problem: 'Consider the statement: "If a positive integer n is divisible by 4, then n is even." Write its converse, inverse, and contrapositive, and state which ones are true.', recognise: 'Let p = "n is divisible by 4" and q = "n is even". Original is p → q (True).', method: 'Form q → p (converse), ¬p → ¬q (inverse), and ¬q → ¬p (contrapositive).', steps: [
          'Converse (q → p): "If n is even, then n is divisible by 4." FALSE (counterexample: n = 6 is even but not divisible by 4).',
          'Inverse (¬p → ¬q): "If n is not divisible by 4, then n is odd (not even)." FALSE (same counterexample: n = 6).',
          'Contrapositive (¬q → ¬p): "If n is odd (not even), then n is not divisible by 4." TRUE (logically equivalent to the original statement!).'
        ], answer: 'Original and Contrapositive are TRUE; Converse and Inverse are FALSE.', verify: 'Confirms p → q ≡ ¬q → ¬p and q → p ≡ ¬p → ¬q.' },
        { t: 'hinglish', text: '**Hinglish recap:** Implication `p → q` sirf **ek hi case mein False hota hai: `T → F = F`**; baaki sab (`T→T`, `F→T`, `F→F`) **True** hote hain! Aur hamesha yaad rakho: `p → q` apne **Contrapositive (`¬q → ¬p`)** ke barabar hota hai, Converse (`q → p`) ke nahi.' }
      ]
    },
    {
      id: 't5',
      title: '5. Logical Equivalence, Normal Forms & Rules of Inference',
      level: 2,
      blocks: [
        { t: 'p', text: 'Two compound propositions `A` and `B` are **logically equivalent**, written **`A ≡ B`** (or `A ⇔ B`), if they produce identical truth values in every row of their truth table — equivalently, if `A ↔ B` is a **tautology**. Truth tables grow exponentially (`2^{n}` rows), so for 4 or more variables we prove equivalence algebraically using fundamental **Laws of Logical Equivalence**.' },
        { t: 'h', text: 'Essential Laws of Logical Equivalence' },
        { t: 'table', title: 'Standard Laws of Propositional Logic (T = True, F = False)', head: ['Law Name', 'AND / OR Pair', 'Key Usage'], rows: [
          ['Identity', 'p ∧ T ≡ p ;   p ∨ F ≡ p', 'Drop redundant T in AND, F in OR'],
          ['Domination', 'p ∨ T ≡ T ;   p ∧ F ≡ F', 'Short-circuit an entire clause immediately'],
          ['Idempotent', 'p ∨ p ≡ p ;   p ∧ p ≡ p', 'Collapse duplicate literals'],
          ['Double Negation', '¬(¬p) ≡ p', 'Cancel pairs of negations'],
          ['Commutative & Associative', 'p ∨ q ≡ q ∨ p ;   (p ∨ q) ∨ r ≡ p ∨ (q ∨ r)', 'Reorder and regroup same connectives'],
          ['Distributive', 'p ∨ (q ∧ r) ≡ (p ∨ q) ∧ (p ∨ r) ;   p ∧ (q ∨ r) ≡ (p ∧ q) ∨ (p ∧ r)', 'Convert between CNF and DNF'],
          ["De Morgan's Laws", '¬(p ∧ q) ≡ ¬p ∨ ¬q ;   ¬(p ∨ q) ≡ ¬p ∧ ¬q', 'Push negation inside parentheses and flip ∧ ↔ ∨'],
          ['Absorption', 'p ∨ (p ∧ q) ≡ p ;   p ∧ (p ∨ q) ≡ p', 'Eliminate absorbed secondary variable q'],
          ['Negation (Complement)', 'p ∨ ¬p ≡ T ;   p ∧ ¬p ≡ F', 'Recognise tautologies and contradictions'],
          ['Implication & Biconditional', 'p → q ≡ ¬p ∨ q ;   p ↔ q ≡ (p → q) ∧ (q → p)', 'Eliminate → and ↔ before applying De Morgan']
        ] },
        { t: 'h', text: 'Normal Forms: DNF, CNF, PDNF and PCNF' },
        { t: 'p', text: 'A **literal** is a propositional variable (`p`) or its negation (`¬p`). Standardizing formulas into **Normal Forms** is vital for automated theorem provers, SAT solvers, and digital circuit synthesis:' },
        { t: 'list', items: [
          '**Disjunctive Normal Form (DNF / Sum of Products):** An OR (`∨`) of AND-clauses (conjunctions of literals), e.g., `(p ∧ ¬q) ∨ (¬p ∧ r)`. Every row where the truth table outputs `T` contributes one **minterm** (a conjunction containing every variable once); taking the OR of all minterms produces the unique **Principal DNF (PDNF)**.',
          '**Conjunctive Normal Form (CNF / Product of Sums):** An AND (`∧`) of OR-clauses (disjunctions of literals), e.g., `(p ∨ ¬q) ∧ (¬p ∨ r)`. Every row where the truth table outputs `F` contributes one **maxterm** (a disjunction containing every variable once, negated where the row has `T`); taking the AND of all maxterms produces the unique **Principal CNF (PCNF)**. Resolution-based theorem provers and SAT solvers require input in **CNF**.'
        ] },
        { t: 'h', text: 'Rules of Inference and Logical Fallacies' },
        { t: 'p', text: 'An **argument** consists of a set of **premises** `P_{1}, P_{2}, ..., P_{k}` and a **conclusion** `C`, written `P_{1}, P_{2}, ..., P_{k} ⊢ C`. The argument is **valid** if `(P_{1} ∧ P_{2} ∧ ... ∧ P_{k}) → C` is a **tautology** — meaning whenever all premises are True, the conclusion MUST be True. Validity depends strictly on **logical form**, not on whether the premises happen to be true in the real world.' },
        { t: 'table', title: 'Core Rules of Inference', head: ['Rule Name', 'Premises', 'Conclusion', 'Tautology Form'], rows: [
          ['Modus Ponens (MP)', 'p → q ,   p', '∴ q', '((p → q) ∧ p) → q'],
          ['Modus Tollens (MT)', 'p → q ,   ¬q', '∴ ¬p', '((p → q) ∧ ¬q) → ¬p'],
          ['Hypothetical Syllogism (HS)', 'p → q ,   q → r', '∴ p → r', '((p → q) ∧ (q → r)) → (p → r)'],
          ['Disjunctive Syllogism (DS)', 'p ∨ q ,   ¬p', '∴ q', '((p ∨ q) ∧ ¬p) → q'],
          ['Addition', 'p', '∴ p ∨ q', 'p → (p ∨ q)'],
          ['Simplification', 'p ∧ q', '∴ p', '(p ∧ q) → p'],
          ['Conjunction', 'p ,   q', '∴ p ∧ q', '((p) ∧ (q)) → (p ∧ q)'],
          ['Resolution', 'p ∨ q ,   ¬p ∨ r', '∴ q ∨ r', '((p ∨ q) ∧ (¬p ∨ r)) → (q ∨ r)']
        ] },
        { t: 'callout', kind: 'mistake', title: 'Two Classic Invalid Fallacies Tested in Exams', text: 'Never confuse **Modus Ponens / Modus Tollens** with their invalid twins: (1) **Fallacy of Affirming the Consequent:** from `p → q` and `q`, concluding `p` is **INVALID** (`p = F, q = T` makes both premises True yet `p` is False!). (2) **Fallacy of Denying the Antecedent:** from `p → q` and `¬p`, concluding `¬q` is **INVALID** (`p = F, q = T` makes both premises True yet `¬q` is False!).' },
        { t: 'p', text: '**Resolution** is especially celebrated in Computer Science and Artificial Intelligence (Prolog, SAT solvers) because it is a single refutation-complete rule for clauses in CNF: from `(p ∨ q)` and `(¬p ∨ r)`, the complementary literals `p` and `¬p` cancel out, leaving the **resolvent `(q ∨ r)`**. Notice that Modus Ponens (`¬p ∨ q` and `p ⊢ q`) and Disjunctive Syllogism (`p ∨ q` and `¬p ⊢ q`) are both special cases of Resolution!' },
        { t: 'example', n: '5.1', level: 2, title: 'Algebraic Proof Using De Morgan and Distributive Laws', problem: 'Prove that ¬(p ∨ (¬p ∧ q)) ≡ ¬p ∧ ¬q without using a truth table.', recognise: 'Negation sits outside a disjunction; eliminate outer negation using De Morgan’s law first.', method: 'Apply De Morgan, Double Negation, Distributive, Complement, and Identity laws in sequence.', steps: [
          'Start with: ¬(p ∨ (¬p ∧ q)).',
          'De Morgan’s Law: ≡ ¬p ∧ ¬(¬p ∧ q).',
          'De Morgan’s Law inside: ≡ ¬p ∧ (¬(¬p) ∨ ¬q).',
          'Double Negation: ≡ ¬p ∧ (p ∨ ¬q).',
          'Distributive Law: ≡ (¬p ∧ p) ∨ (¬p ∧ ¬q).',
          'Complement Law (¬p ∧ p ≡ F): ≡ F ∨ (¬p ∧ ¬q).',
          'Identity Law (F ∨ X ≡ X): ≡ ¬p ∧ ¬q.'
        ], answer: '¬(p ∨ (¬p ∧ q)) ≡ ¬p ∧ ¬q (proved algebraically).', verify: 'Shortcut check: inside the parentheses, p ∨ (¬p ∧ q) ≡ (p ∨ ¬p) ∧ (p ∨ q) ≡ T ∧ (p ∨ q) ≡ p ∨ q; negating gives ¬(p ∨ q) ≡ ¬p ∧ ¬q!' },
        { t: 'example', n: '5.2', level: 2, title: 'Validating an Argument with Rules of Inference', problem: 'Determine whether the following argument is valid: Premises: (1) p → q, (2) q → r, (3) ¬r, (4) p ∨ s. Conclusion: s.', recognise: 'Chain of implications plus negation of the last consequent plus a disjunction.', method: 'Chain (1) and (2) by Hypothetical Syllogism, apply Modus Tollens with (3), then Disjunctive Syllogism with (4).', steps: [
          'From (1) p → q and (2) q → r: infer p → r by Hypothetical Syllogism.',
          'From p → r and (3) ¬r: infer ¬p by Modus Tollens.',
          'From (4) p ∨ s and ¬p: infer s by Disjunctive Syllogism.'
        ], answer: 'The argument is VALID; conclusion s follows logically.', verify: 'Also check via Resolution: convert (1) to ¬p ∨ q, resolve with ¬q ∨ r to get ¬p ∨ r; resolve with ¬r to get ¬p; resolve with p ∨ s to get s.' },
        { t: 'hinglish', text: '**Hinglish recap:** De Morgan mein negation andar jaate hi `∧` ban jaata hai `∨` aur `∨` ban jaata hai `∧`. Absorption mein `p ∨ (p ∧ q) ≡ p` seedha chhota ho jaata hai. Inference mein 4 superstars pakke kar lo: **Modus Ponens** (`p→q, p ⊢ q`), **Modus Tollens** (`p→q, ¬q ⊢ ¬p`), **Hypothetical Syllogism** (`p→q, q→r ⊢ p→r`), aur **Resolution** (`p∨q, ¬p∨r ⊢ q∨r`).' }
      ]
    },
    {
      id: 't6',
      title: '6. Predicates & Quantifiers',
      level: 2,
      blocks: [
        { t: 'p', text: 'Propositional logic cannot express statements about **objects and their properties**, such as "Every prime number greater than 2 is odd" or "There exists an integer `x` such that `x^{2} = 9`". **Predicate Logic (First-Order Logic, FOL)** solves this by introducing **predicates** (propositional functions) like `P(x)` ("`x` is prime") or `Q(x, y)` ("`x > y`"). By itself, `P(x)` has no truth value because `x` is a **free variable**. It becomes a proposition (True or False) in two ways: (1) assigning a specific value from the **Universe of Discourse (Domain)** `D` (e.g., `P(7)` is True), or (2) binding `x` with a **quantifier**.' },
        { t: 'h', text: 'Universal (∀) and Existential (∃) Quantifiers' },
        { t: 'table', title: 'Universal vs Existential Quantifiers over Domain D', head: ['Quantifier', 'Symbol & Reading', 'When TRUE?', 'When FALSE?', 'Finite Domain D = {x₁, ..., xₙ}'], rows: [
          ['Universal', '∀x P(x) ("For all x, P(x)")', 'P(x) is True for EVERY x ∈ D', 'At least ONE counterexample x ∈ D has P(x) False', 'P(x₁) ∧ P(x₂) ∧ ... ∧ P(xₙ)'],
          ['Existential', '∃x P(x) ("There exists x, P(x)")', 'At least ONE witness x ∈ D has P(x) True', 'P(x) is False for EVERY x ∈ D', 'P(x₁) ∨ P(x₂) ∨ ... ∨ P(xₙ)'],
          ['Uniqueness', '∃!x P(x) ("There exists a unique x")', 'EXACTLY ONE x ∈ D has P(x) True', 'Zero OR two or more x ∈ D satisfy P(x)', 'Exactly one term is True']
        ] },
        { t: 'callout', kind: 'trap', title: 'The Golden Translation Rule: ∀ pairs with → , ∃ pairs with ∧', text: 'This is the #1 First-Order Logic mistake in CS exams! To translate **"All CS students study Discrete Math"**, write **`∀x (CS(x) → DM(x))`**, NEVER `∀x (CS(x) ∧ DM(x))` (which falsely claims every person in the universe is a CS student!). Conversely, to translate **"Some CS student studies Discrete Math"**, write **`∃x (CS(x) ∧ DM(x))`**, NEVER `∃x (CS(x) → DM(x))` (which is vacuously True whenever ANY non-CS student exists in the domain!).' },
        { t: 'h', text: 'Negating Quantifiers (De Morgan’s Laws for Quantifiers)' },
        { t: 'p', text: 'Because `∀` behaves like a giant `AND` and `∃` behaves like a giant `OR`, De Morgan’s laws generalize cleanly to quantifiers: pushing `¬` past a quantifier **flips `∀ ↔ ∃`** and negates the inner predicate:' },
        { t: 'list', items: [
          '**Negation of Universal:** `¬(∀x P(x)) ≡ ∃x ¬P(x)`. ("Not every student passed" means "At least one student did NOT pass".)',
          '**Negation of Existential:** `¬(∃x P(x)) ≡ ∀x ¬P(x)`. ("There is no student who failed" means "Every student did NOT fail".)',
          '**Negating an Implication inside `∀`:** `¬(∀x (P(x) → Q(x))) ≡ ∃x ¬(P(x) → Q(x)) ≡ ∃x (P(x) ∧ ¬Q(x))` — because `¬(p → q) ≡ ¬(¬p ∨ q) ≡ p ∧ ¬q`!'
        ] },
        { t: 'h', text: 'Nested Quantifiers and Why Order Matters' },
        { t: 'p', text: 'When two quantifiers of the **same** type are nested, their order can be swapped freely: **`∀x ∀y P(x, y) ≡ ∀y ∀x P(x, y)`** and **`∃x ∃y P(x, y) ≡ ∃y ∃x P(x, y)`**. However, when **`∀` and `∃` are mixed**, swapping their order **completely changes the meaning**:' },
        { t: 'list', items: [
          '**`∀x ∃y P(x, y)`:** For every `x`, you may pick a `y` **that depends on `x`**. (Example: "Every person has a mother" — different people can have different mothers.)',
          '**`∃y ∀x P(x, y)`:** There exists **one single fixed `y`** that works simultaneously for **every `x`**. (Example: "There is one single woman who is the mother of every person on Earth" — clearly False!)',
          '**Implication relationship:** `∃y ∀x P(x, y) → ∀x ∃y P(x, y)` is ALWAYS a valid tautology (if one fixed `y` works for all `x`, then certainly each `x` has a `y`), but the converse is NOT valid in general.'
        ] },
        { t: 'p', text: 'Finally, note the **quantifier distribution** rules: `∀` distributes over `∧` (`∀x(P(x) ∧ Q(x)) ≡ ∀x P(x) ∧ ∀x Q(x)`) and `∃` distributes over `∨` (`∃x(P(x) ∨ Q(x)) ≡ ∃x P(x) ∨ ∃x Q(x)`). However, `∀` does **NOT** distribute over `∨` (every integer is even or odd, yet it is false that all integers are even or all integers are odd!), and `∃` does **NOT** distribute over `∧` (some integer is even and some integer is odd, yet no single integer is both even and odd!).' },
        { t: 'example', n: '6.1', level: 2, title: 'Translating and Negating Quantified Statements', problem: 'Let the domain be all students in a college, C(x) mean "x takes Computer Science", and M(x) mean "x passed Maths". (a) Translate "Every Computer Science student passed Maths" into FOL and find its negation in FOL and plain English. (b) Translate "Some Computer Science student did not pass Maths".', recognise: 'Use ∀ with → for "Every ..."; use ∃ with ∧ for "Some ..."; negate using ¬(p → q) ≡ p ∧ ¬q.', method: 'Apply the Golden Translation Rule and De Morgan’s law for quantifiers.', steps: [
          'Original statement (a): ∀x (C(x) → M(x)).',
          'Negation of (a): ¬[∀x (C(x) → M(x))] ≡ ∃x ¬(C(x) → M(x)) ≡ ∃x (C(x) ∧ ¬M(x)).',
          'In plain English, this negation reads: "There exists at least one Computer Science student who did not pass Maths."',
          'Notice that part (b) is literally this exact negation: ∃x (C(x) ∧ ¬M(x)).'
        ], answer: '(a) ∀x (C(x) → M(x)), negation: ∃x (C(x) ∧ ¬M(x)); (b) ∃x (C(x) ∧ ¬M(x)).', verify: 'A single CS student who failed Maths is both the counterexample that disproves (a) and the witness that proves (b).' },
        { t: 'example', n: '6.2', level: 2, title: 'Nested Quantifiers: ∀x∃y vs ∃y∀x over Integers', problem: 'Over the domain of all integers ℤ, determine the truth value of: (a) ∀x ∃y (x + y = 0), (b) ∃y ∀x (x + y = 0), (c) ∀x ∃y (x · y = 0), and (d) ∃y ∀x (x · y = 0).', recognise: 'Check whether y can vary with x (∀x∃y) or must be one single constant integer working for all x (∃y∀x).', method: 'Test with explicit witnesses or counterexamples in ℤ.', steps: [
          '(a) ∀x ∃y (x + y = 0): TRUE — for any given integer x, choose y = −x (depends on x), giving x + (−x) = 0.',
          '(b) ∃y ∀x (x + y = 0): FALSE — no single fixed integer y satisfies x + y = 0 for all x (e.g., if y = 0, x = 5 fails: 5 + 0 ≠ 0).',
          '(c) ∀x ∃y (x · y = 0): TRUE — for any x, choose y = 0.',
          '(d) ∃y ∀x (x · y = 0): TRUE — one single fixed integer y = 0 satisfies x · 0 = 0 for every integer x!'
        ], answer: '(a) TRUE, (b) FALSE, (c) TRUE, (d) TRUE.', verify: 'Comparing (a)–(b) proves ∀x∃y and ∃y∀x are NOT equivalent; (d) → (c) illustrates that ∃y∀x always implies ∀x∃y.' },
        { t: 'hinglish', text: '**Hinglish recap:** `∀` (sabke liye) ke saath hamesha `→` lagao, aur `∃` (kam se kam ek) ke saath hamesha `∧` lagao! Negation andar bhejte waqt `∀` ko `∃` aur `∃` ko `∀` bana do. Aur `∀x ∃y` (har `x` ke liye apna `y`) aur `∃y ∀x` (sab `x` ke liye ek hi common `y`) bilkul alag hote hain!' }
      ]
    },
    {
      id: 't7',
      title: '7. Counting: Permutations & Combinations',
      level: 2,
      blocks: [
        { t: 'p', text: 'Combinatorics answers "how many?" without listing every outcome. Every counting formula grows out of two elementary rules:' },
        { t: 'list', items: [
          '**Sum Rule (OR — disjoint choices):** If Task A can be done in `m` ways and Task B in `n` ways, and the two tasks cannot happen simultaneously (mutually exclusive), then choosing either A OR B can be done in **`m + n`** ways.',
          '**Product Rule (AND — sequential stages):** If a procedure has two stages where Stage 1 has `m` choices and for each choice Stage 2 has `n` choices, the whole procedure can be done in **`m × n`** ways. Example: a 4-character password using 26 uppercase letters (repetition allowed) has `26^{4} = 456,976` possibilities.'
        ] },
        { t: 'h', text: 'Permutations (Order Matters) vs Combinations (Order Does Not Matter)' },
        { t: 'p', text: 'A **permutation** is an **ordered arrangement** of objects — changing the order creates a different outcome (e.g., podium ranks Gold/Silver/Bronze, PIN codes, word anagrams). The number of `r`-permutations of `n` distinct objects without repetition is **`P(n, r) = n! / (n − r)! = n(n − 1)(n − 2)···(n − r + 1)`**, with `P(n, n) = n!` and `0! = 1`.' },
        { t: 'p', text: 'A **combination** is an **unordered selection** (a subset) — order does NOT matter (e.g., choosing a 3-member committee, picking 5 cards from a deck). Since every subset of size `r` can be ordered in `r!` ways, dividing `P(n, r)` by `r!` removes order: **`C(n, r) = n! / (r! (n − r)!)`**. Key identities every exam candidate should know: **Symmetry** `C(n, r) = C(n, n − r)`, **Boundary** `C(n, 0) = C(n, n) = 1`, **Pascal’s Identity** `C(n, r) = C(n − 1, r − 1) + C(n − 1, r)`, and **Row Sum** `Σ_{r=0}^{n} C(n, r) = 2^{n}`.' },
        { t: 'h', text: 'Repetition, Circular Arrangements and Stars & Bars' },
        { t: 'table', title: 'Complete Combinatorics Formula Reference', head: ['Scenario', 'Order Matters?', 'Repetition Allowed?', 'Formula'], rows: [
          ['Standard Permutation', 'Yes', 'No', 'P(n, r) = n! / (n − r)!'],
          ['Permutation with Repetition', 'Yes', 'Yes', 'n^{r}'],
          ['Indistinguishable Objects', 'Yes', 'Fixed duplicates (n₁, n₂, ..., nₖ)', 'n! / (n₁! · n₂! · ... · nₖ!)'],
          ['Circular Permutation (distinct sides)', 'Yes (relative)', 'No', '(n − 1)!  [or (n − 1)!/2 for necklace]'],
          ['Standard Combination', 'No', 'No', 'C(n, r) = n! / (r! (n − r)!)'],
          ['Combination with Repetition (Stars & Bars)', 'No', 'Yes', 'C(n + r − 1, r) = C(n + r − 1, n − 1)']
        ] },
        { t: 'p', text: '**Circular Permutations:** Around a round table, rotating everyone one seat clockwise gives the exact same relative seating. Fixing one person as a reference anchor leaves `n − 1` remaining people to arrange linearly in **`(n − 1)!`** ways. If flipping the circle upside down also counts as the same arrangement (beads on a necklace or flowers in a garland, where clockwise and anticlockwise are indistinguishable), divide by 2: **`(n − 1)! / 2`** (for `n ≥ 3`).' },
        { t: 'p', text: '**Stars and Bars (Combinations with Repetition):** Suppose you want to distribute `r` identical candies (stars `★`) among `n` distinct children, or count **non-negative integer solutions** (`x_{i} ≥ 0`) to `x_{1} + x_{2} + ... + x_{n} = r`. Place `r` stars in a row and insert `n − 1` vertical dividers (bars `|`) to split them into `n` bins. Choosing which `n − 1` positions out of `r + n − 1` total slots hold the bars gives **`C(n + r − 1, n − 1) = C(n + r − 1, r)`**. If every variable must be **strictly positive (`x_{i} ≥ 1`)**, first give 1 star to each of the `n` bins (leaving `r − n` stars), or place `n − 1` bars into the `r − 1` gaps between `r` stars: **`C(r − 1, n − 1)`**.' },
        { t: 'h', text: 'The Binomial Theorem' },
        { t: 'p', text: 'For any non-negative integer `n`, the **Binomial Theorem** expands **`(x + y)^{n} = Σ_{k=0}^{n} C(n, k) x^{n − k} y^{k}`**. The `(k + 1)`-th term (general term) is `T_{k+1} = C(n, k) x^{n − k} y^{k}`, and the total number of terms is **`n + 1`**. Setting `x = 1, y = 1` proves that the sum of all binomial coefficients is `2^{n}`; setting `x = 1, y = −1` proves the alternating sum `C(n, 0) − C(n, 1) + C(n, 2) − ... = 0` (meaning sum of even-indexed coefficients = sum of odd-indexed coefficients = `2^{n − 1}`).' },
        { t: 'example', n: '7.1', level: 2, title: 'Permutations, Combinations & Word Anagrams', problem: '(a) Compute P(7, 3) and C(7, 3). (b) How many distinct arrangements (anagrams) can be formed using all letters of the word STATISTICS?', recognise: 'Part (a) uses standard P(n, r) and C(n, r); part (b) has repeated letters → indistinguishable permutation formula.', method: 'Count letter frequencies in STATISTICS and divide 10! by the product of their factorials.', steps: [
          'P(7, 3) = 7! / 4! = 7 × 6 × 5 = 210.',
          'C(7, 3) = P(7, 3) / 3! = 210 / 6 = 35.',
          'STATISTICS has 10 letters: S appears 3 times, T appears 3 times, I appears 2 times, A appears 1 time, C appears 1 time (check: 3 + 3 + 2 + 1 + 1 = 10).',
          'Distinct arrangements = 10! / (3! · 3! · 2! · 1! · 1!) = 3,628,800 / (6 × 6 × 2) = 3,628,800 / 72 = 50,400.'
        ], answer: '(a) P(7, 3) = 210, C(7, 3) = 35; (b) 50,400 distinct arrangements.', verify: 'Check division: 3,628,800 / 72 = (10 × 9 × 8 × 7 × 6 × 5 × 4 × 3 × 2) / (6 × 6 × 2) = 10 × 9 × 8 × 7 × 5 × 4 / 2 = 5,040 × 10 = 50,400.' },
        { t: 'example', n: '7.2', level: 2, title: 'Circular Seating and Stars & Bars Solutions', problem: '(a) In how many ways can 6 committee members sit around a circular table? (b) How many non-negative integer solutions does x₁ + x₂ + x₃ + x₄ = 10 have? (c) How many positive integer solutions (xᵢ ≥ 1)?', recognise: 'Part (a) = circular permutation (n − 1)!; Parts (b) and (c) = Stars & Bars with n = 4 variables and r = 10.', method: 'Apply (n − 1)!, C(n + r − 1, n − 1), and C(r − 1, n − 1).', steps: [
          'Part (a): Circular seating of 6 people = (6 − 1)! = 5! = 120 ways.',
          'Part (b): Non-negative solutions (xᵢ ≥ 0) with n = 4, r = 10: C(10 + 4 − 1, 4 − 1) = C(13, 3) = (13 × 12 × 11) / (3 × 2 × 1) = 13 × 2 × 11 = 286.',
          'Part (c): Positive solutions (xᵢ ≥ 1): give 1 to each of the 4 variables first (10 − 4 = 6 left), or use C(r − 1, n − 1) = C(10 − 1, 4 − 1) = C(9, 3) = (9 × 8 × 7) / 6 = 3 × 4 × 7 = 84.'
        ], answer: '(a) 120, (b) 286 non-negative solutions, (c) 84 positive solutions.', verify: 'Check C(6 + 4 − 1, 4 − 1) = C(9, 3) = 84 — both methods for part (c) agree identically!' },
        { t: 'hinglish', text: '**Hinglish recap:** Order matter kare toh **Permutation (`P`)**, order matter na kare (sirf selection) toh **Combination (`C`)**. Gol table par `(n − 1)!`, aur `x₁ + ... + xₙ = r` ke non-negative solutions ke liye Stars & Bars lagao: `C(n + r − 1, n − 1)` (positive ke liye `C(r − 1, n − 1)`).' }
      ]
    },
    {
      id: 't8',
      title: '8. Recurrence Relations',
      level: 3,
      blocks: [
        { t: 'p', text: 'A **recurrence relation** defines the `n`-th term `a_{n}` of a sequence as a function of one or more preceding terms (`a_{n − 1}, a_{n − 2}, ...`), together with **initial conditions** (such as `a_{0}, a_{1}`) that anchor the sequence uniquely. Recurrences appear everywhere in Computer Science: analyzing recursive algorithms (Merge Sort, Binary Search, Tower of Hanoi), counting bit strings without consecutive 1s, and modeling compound growth.' },
        { t: 'p', text: 'A recurrence of the form **`a_{n} = c_{1} a_{n − 1} + c_{2} a_{n − 2} + ... + c_{k} a_{n − k}`**, where `c_{1}, ..., c_{k}` are real constants (`c_{k} ≠ 0`), is called a **Linear Homogeneous Recurrence Relation of degree (order) `k` with Constant Coefficients (LHRRWCC)**. "Linear" means no powers like `a_{n − 1}^{2}` or products like `a_{n − 1} · a_{n − 2}`; "homogeneous" means there is **no extra standalone term `f(n)`** (like `+ 3` or `+ 2^{n}`) independent of the `a` terms.' },
        { t: 'h', text: 'Solving LHRRWCC via the Characteristic Equation Method' },
        { t: 'p', text: 'Guess a geometric solution `a_{n} = r^{n}` (`r ≠ 0`) and divide by `r^{n − k}` to obtain the **characteristic equation**: **`r^{k} − c_{1} r^{k − 1} − c_{2} r^{k − 2} − ... − c_{k} = 0`**. For the most common exam case — degree `k = 2` (`a_{n} = c_{1} a_{n − 1} + c_{2} a_{n − 2}`) — the quadratic `r^{2} − c_{1} r − c_{2} = 0` has two roots `r_{1}, r_{2}`:' },
        { t: 'list', items: [
          '**Case 1 — Distinct Roots (`r_{1} ≠ r_{2}`):** General solution is **`a_{n} = A · r_{1}^{n} + B · r_{2}^{n}`**. Plug in `a_{0}` and `a_{1}` to solve two linear equations for constants `A` and `B`.',
          '**Case 2 — Repeated Root (`r_{1} = r_{2} = r`, multiplicity 2):** General solution is **`a_{n} = (A + B · n) · r^{n}`** (multiplying the second term by `n` keeps it linearly independent!). In general, a root `r` of multiplicity `m` contributes `(A_{0} + A_{1} n + ... + A_{m − 1} n^{m − 1}) r^{n}`.'
        ] },
        { t: 'p', text: '**Classic Example — Fibonacci Sequence:** Defined by `F_{n} = F_{n − 1} + F_{n − 2}` with `F_{0} = 0, F_{1} = 1` (producing `0, 1, 1, 2, 3, 5, 8, 13, 21, ...`). Its characteristic equation is `r^{2} − r − 1 = 0`, whose roots are the golden ratio `φ = (1 + √5)/2 ≈ 1.618` and `ψ = (1 − √5)/2 ≈ −0.618`. Solving with initial conditions gives **Binet’s Formula**: `F_{n} = (φ^{n} − ψ^{n}) / √5`. Another classic is **counting `n`-bit binary strings with no two consecutive 1s**: a valid string either ends in `0` (`a_{n − 1}` ways) or ends in `01` (`a_{n − 2}` ways), giving the exact Fibonacci recurrence `a_{n} = a_{n − 1} + a_{n − 2}` with `a_{1} = 2, a_{2} = 3`!' },
        { t: 'h', text: 'Simple Non-Homogeneous Recurrence Relations' },
        { t: 'p', text: 'A **linear non-homogeneous recurrence** adds a forcing term `f(n)`: **`a_{n} = c_{1} a_{n − 1} + ... + c_{k} a_{n − k} + f(n)`**. Its complete solution is always the sum of two parts: **`a_{n} = a_{n}^{(h)} + a_{n}^{(p)}`**, where `a_{n}^{(h)}` is the general solution of the associated **homogeneous** recurrence (setting `f(n) = 0`), and `a_{n}^{(p)}` is any single **particular solution** matching the shape of `f(n)`. Solve for the unknown constants `A, B` **only at the very end** using the combined `a_{n} = a_{n}^{(h)} + a_{n}^{(p)}` and the initial conditions!' },
        { t: 'table', title: 'Particular Solution Trial Forms for Simple Non-Homogeneous Recurrences', head: ['Forcing Term f(n)', 'Standard Trial aₙ^{(p)}', 'If s is a Root of Characteristic Eq. (multiplicity m)'], rows: [
          ['Constant d (e.g., + 3)', 'c (constant)', 'c · n^{m} (e.g., if r = 1 is a simple root, try c · n)'],
          ['Linear d₁ n + d₀', 'c₁ n + c₀', 'n^{m} (c₁ n + c₀)'],
          ['Exponential d · s^{n}', 'c · s^{n}', 'c · n^{m} · s^{n}']
        ] },
        { t: 'p', text: 'For example, the **Tower of Hanoi** puzzle obeys the first-order non-homogeneous recurrence `T_{n} = 2 T_{n − 1} + 1` with `T_{1} = 1` (or `T_{0} = 0`). The homogeneous part is `A · 2^{n}` (root `r = 2`), and trying constant `c` gives `c = 2c + 1 ⇒ c = −1`. Thus `T_{n} = A · 2^{n} − 1`. Using `T_{0} = 0` gives `A = 1`, yielding the famous closed form **`T_{n} = 2^{n} − 1`**.' },
        { t: 'callout', kind: 'trap', title: 'Always apply initial conditions AFTER adding aₙ^{(p)}!', text: 'A very common error in non-homogeneous recurrences is solving for `A` using `a_{n}^{(h)}` alone before adding `a_{n}^{(p)}`. That always produces the wrong constant! Always write the full `a_{n} = a_{n}^{(h)} + a_{n}^{(p)}` first, THEN substitute `a_{0}, a_{1}` to find `A, B`.' },
        { t: 'example', n: '8.1', level: 3, title: 'Solving aₙ = 5aₙ₋₁ − 6aₙ₋₂ (Distinct Roots)', problem: 'Solve the recurrence relation aₙ = 5aₙ₋₁ − 6aₙ₋₂ for n ≥ 2 with initial conditions a₀ = 1 and a₁ = 4, and verify a₂ and a₃.', recognise: 'Degree-2 linear homogeneous recurrence with constant coefficients c₁ = 5, c₂ = −6.', method: 'Write the characteristic equation r² − 5r + 6 = 0, factor to find roots, then solve for A and B using a₀ and a₁.', steps: [
          'Characteristic equation: r² − 5r + 6 = 0 → (r − 2)(r − 3) = 0, so distinct roots are r₁ = 2 and r₂ = 3.',
          'General solution: aₙ = A · 2^{n} + B · 3^{n}.',
          'At n = 0: A + B = 1. At n = 1: 2A + 3B = 4.',
          'Multiply the first equation by 2 (2A + 2B = 2) and subtract from the second: B = 4 − 2 = 2. Then A = 1 − 2 = −1.',
          'Closed-form solution: aₙ = 2 · 3^{n} − 2^{n}.'
        ], answer: 'aₙ = 2 · 3^{n} − 2^{n}.', verify: 'From formula: a₂ = 2(9) − 4 = 14, a₃ = 2(27) − 8 = 46. From recurrence: a₂ = 5(4) − 6(1) = 14 ✓; a₃ = 5(14) − 6(4) = 70 − 24 = 46 ✓.' },
        { t: 'example', n: '8.2', level: 3, title: 'Repeated Root & Simple Non-Homogeneous Recurrence', problem: '(a) Solve aₙ = 6aₙ₋₁ − 9aₙ₋₂ with a₀ = 1, a₁ = 6. (b) Solve the non-homogeneous recurrence bₙ = 2bₙ₋₁ + 3 with b₀ = 1.', recognise: 'Part (a) has a repeated root (r − 3)² = 0; Part (b) is first-order non-homogeneous with constant forcing term +3.', method: 'Use (A + Bn)r^{n} for repeated root; use bₙ = bₙ^{(h)} + bₙ^{(p)} for non-homogeneous.', steps: [
          'Part (a): Characteristic equation r² − 6r + 9 = 0 → (r − 3)² = 0, double root r = 3.',
          'General solution: aₙ = (A + B·n)·3^{n}.',
          'At n = 0: A = 1. At n = 1: (1 + B)·3 = 6 → 1 + B = 2 → B = 1. Thus aₙ = (1 + n)·3^{n}.',
          'Part (b): Homogeneous part bₙ = 2bₙ₋₁ gives r = 2, so bₙ^{(h)} = A·2^{n}.',
          'Particular solution for f(n) = 3: try constant c → c = 2c + 3 → c = −3.',
          'Full solution: bₙ = A·2^{n} − 3. Apply b₀ = 1: A − 3 = 1 → A = 4. Thus bₙ = 4·2^{n} − 3 = 2^{n + 2} − 3.'
        ], answer: '(a) aₙ = (1 + n)·3^{n}; (b) bₙ = 4·2^{n} − 3.', verify: 'Check (a): a₂ = 3·9 = 27 and 6(6) − 9(1) = 27 ✓. Check (b): b₁ = 4(2) − 3 = 5 (= 2(1)+3 ✓), b₂ = 4(4) − 3 = 13 (= 2(5)+3 ✓).' },
        { t: 'hinglish', text: '**Hinglish recap:** Homogeneous recurrence solve karne ke liye bas `aₙ` ko `r^{k}` se replace karo aur quadratic solve karo! Roots alag (`r₁, r₂`) toh `A·r₁^{n} + B·r₂^{n}`; roots barabar (`r, r`) toh `(A + Bn)·r^{n}`! Non-homogeneous mein pehle `aₙ^{(h)} + aₙ^{(p)}` jod lo, phir `a₀, a₁` lagao.' }
      ]
    },
    {
      id: 't9',
      title: '9. Graph Theory Fundamentals',
      level: 2,
      blocks: [
        { t: 'p', text: 'A **graph** `G = (V, E)` consists of a non-empty finite set of **vertices (nodes)** `V` and a set of **edges (links)** `E`, where each edge connects one or two vertices (its endpoints). In an **undirected graph**, edges are unordered pairs `{u, v}`; in a **directed graph (digraph)**, edges are ordered pairs `(u, v)` pointing from tail `u` to head `v`. A **simple graph** has no self-loops (an edge from a vertex to itself) and no multiple (parallel) edges between the same pair of vertices. Allowing parallel edges gives a **multigraph**; allowing both parallel edges and self-loops gives a **pseudograph**.' },
        { t: 'h', text: 'Vertex Degree and the Handshaking Lemma' },
        { t: 'p', text: 'In an undirected graph, the **degree** `deg(v)` of a vertex `v` is the number of edges incident to `v` (a self-loop contributes **2** to `deg(v)`). A vertex with `deg(v) = 0` is an **isolated vertex**, and a vertex with `deg(v) = 1` is a **pendant (leaf) vertex**. If every vertex has the same degree `k`, the graph is **`k`-regular**.' },
        { t: 'p', text: 'Because every edge has exactly two endpoints, summing the degrees of all vertices counts every edge exactly twice. This gives the most tested theorem in Graph Theory — the **Handshaking Lemma (First Theorem of Graph Theory)**: **`Σ_{v ∈ V} deg(v) = 2|E|`**. Immediately from this, we get its famous corollary: **In ANY undirected graph, the number of vertices of ODD degree is ALWAYS EVEN** (because an odd count of odd numbers would sum to an odd number, which can never equal the even number `2|E|`). In a directed graph, every directed edge contributes 1 to out-degree and 1 to in-degree, so **`Σ deg^{-}(v) = Σ deg^{+}(v) = |E|`**.' },
        { t: 'h', text: 'Walks, Trails, Paths, Circuits and Cycles' },
        { t: 'table', title: 'Traversals in an Undirected Graph', head: ['Term', 'Closed (Start = End)?', 'Repeated Edges Allowed?', 'Repeated Vertices Allowed?'], rows: [
          ['Walk', 'Optional', 'Yes', 'Yes'],
          ['Trail', 'No (open)', 'NO (distinct edges)', 'Yes'],
          ['Circuit (Closed Trail)', 'Yes', 'NO (distinct edges)', 'Yes'],
          ['Path (Simple Path)', 'No (open)', 'NO', 'NO (all vertices distinct)'],
          ['Cycle (Simple Circuit)', 'Yes', 'NO', 'NO (except start = end, length ≥ 3)']
        ] },
        { t: 'h', text: 'Special Families of Graphs & Bipartite Graphs' },
        { t: 'list', items: [
          '**Complete Graph `K_{n}`:** Every pair of distinct vertices is joined by an edge. Has `n` vertices, **`n(n − 1)/2` edges**, and is `(n − 1)`-regular.',
          '**Cycle Graph `C_{n}` (`n ≥ 3`):** A single closed loop of `n` vertices and `n` edges; 2-regular. **Wheel Graph `W_{n}`** adds one central hub connected to all `n` cycle vertices (`n + 1` vertices, `2n` edges).',
          '**Hypercube `Q_{n}`:** Vertices are all `n`-bit binary strings (`2^{n}` vertices), with edges joining strings differing in exactly 1 bit. It is `n`-regular with **`n · 2^{n − 1}` edges** and is always bipartite.',
          '**Bipartite Graph & Complete Bipartite `K_{m, n}`:** A graph is **bipartite** if `V` can be partitioned into two disjoint sets `V_{1}, V_{2}` such that every edge connects a vertex in `V_{1}` to one in `V_{2}` (no edges inside `V_{1}` or inside `V_{2}`). **Characterization Theorem:** A graph is bipartite **if and only if it contains NO odd-length cycle** (equivalently, it is 2-colorable!). The complete bipartite graph `K_{m, n}` joins every vertex of `V_{1}` (`|V_{1}| = m`) to every vertex of `V_{2}` (`|V_{2}| = n`), giving **`m + n` vertices** and **`m · n` edges**.'
        ] },
        { t: 'h', text: 'Graph Isomorphism and Chromatic Number' },
        { t: 'p', text: 'Two simple graphs `G_{1} = (V_{1}, E_{1})` and `G_{2} = (V_{2}, E_{2})` are **isomorphic (`G_{1} ≅ G_{2}`)** if there exists a bijection `f: V_{1} → V_{2}` preserving adjacency: `{u, v} ∈ E_{1} ⇔ {f(u), f(v)} ∈ E_{2}` (essentially the same graph drawn differently or relabeled). To **disprove** isomorphism quickly, check **graph invariants** that must match: same number of vertices `|V|`, same number of edges `|E|`, identical sorted **degree sequence**, and identical number of cycles of each length (e.g., triangles `C_{3}`). Note: matching invariants is necessary but NOT sufficient to prove isomorphism — you must exhibit the actual vertex mapping `f`.' },
        { t: 'p', text: 'The **chromatic number `χ(G)`** is the **minimum number of colors** needed to color the vertices of `G` so that no two adjacent vertices share the same color. Key values tested directly in exams: `χ(empty graph) = 1`, `χ(any non-empty bipartite graph or tree) = 2`, `χ(C_{n}) = 2` if `n` is even and **`3`** if `n` is odd, **`χ(K_{n}) = n`**, and by the **Four-Color Theorem**, every planar graph satisfies **`χ(G) ≤ 4`**.' },
        { t: 'example', n: '9.1', level: 1, title: 'Handshaking Lemma & Degree Sequence Validity', problem: '(a) A graph has 6 vertices with degrees 2, 2, 3, 3, 4, 4. How many edges does it have? (b) Can a simple graph have 5 vertices with degrees 3, 3, 3, 2, 2? (c) A 4-regular graph has 12 edges; how many vertices does it have?', recognise: 'Apply Σdeg(v) = 2|E| and the corollary that odd-degree vertices must be even in number.', method: 'Sum the degrees in each part and divide by 2 or check parity.', steps: [
          'Part (a): Sum of degrees = 2 + 2 + 3 + 3 + 4 + 4 = 18. By Handshaking Lemma, 2|E| = 18 → |E| = 9 edges.',
          'Part (b): Sum of degrees = 3 + 3 + 3 + 2 + 2 = 13 (odd!), and there are 3 odd-degree vertices (an odd count). Therefore NO such graph exists.',
          'Part (c): In a 4-regular graph with V vertices, Σdeg(v) = 4V = 2|E| = 2(12) = 24 → V = 24 / 4 = 6 vertices.'
        ], answer: '(a) 9 edges; (b) Impossible; (c) 6 vertices.', verify: 'In part (c), a 4-regular graph on 6 vertices is K₆ minus a 3-edge perfect matching (an octahedron graph), which indeed has 15 − 3 = 12 edges.' },
        { t: 'example', n: '9.2', level: 2, title: 'Edges, Bipartiteness and Chromatic Number of Special Graphs', problem: 'For each of K₇, K₄,₅, C₉, and Q₄, state the number of vertices, number of edges, whether it is bipartite, and its chromatic number χ(G).', recognise: 'Use the standard formulas for Kₙ, K_{m,n}, Cₙ, and Qₙ.', method: 'Compute |V|, |E|, check for odd cycles (bipartiteness), and evaluate χ(G).', steps: [
          'K₇: |V| = 7, |E| = 7 × 6 / 2 = 21. Contains triangles (odd cycles) → NOT bipartite. χ(K₇) = 7.',
          'K₄,₅: |V| = 4 + 5 = 9, |E| = 4 × 5 = 20. Complete bipartite → Bipartite (Yes). χ(K₄,₅) = 2.',
          'C₉: |V| = 9, |E| = 9. Odd cycle of length 9 → NOT bipartite. χ(C₉) = 3.',
          'Q₄: |V| = 2^{4} = 16, |E| = 4 × 2^{3} = 32. Hypercubes have no odd cycles → Bipartite (Yes). χ(Q₄) = 2.'
        ], answer: 'K₇ (7, 21, No, χ=7); K₄,₅ (9, 20, Yes, χ=2); C₉ (9, 9, No, χ=3); Q₄ (16, 32, Yes, χ=2).', verify: 'Check Q₄ via Handshaking: 16 vertices × degree 4 = 64 = 2 × 32 edges ✓.' },
        { t: 'hinglish', text: '**Hinglish recap:** Handshaking Lemma (`Σdeg(v) = 2|E|`) se do bade fact nikalte hain: saare degrees ka sum hamesha **even** hota hai, aur **odd-degree vertices ki ginti hamesha EVEN** hoti hai! Bipartite graph mein koi bhi **odd cycle** nahi hota aur uska chromatic number hamesha `2` hota hai.' }
      ]
    },
    {
      id: 't10',
      title: '10. Euler & Hamiltonian Paths/Cycles, Planar Graphs & Trees',
      level: 3,
      blocks: [
        { t: 'p', text: 'Four landmark topics sit at the peak of Discrete Math Graph Theory in Bihar STET Paper II and BPSC TRE CS: **Euler paths/circuits**, **Hamiltonian paths/cycles**, **Planar graphs**, and **Trees**. Mastering the exact conditions — and never mixing up edges vs vertices — turns every question here into an instant score.' },
        { t: 'h', text: 'Euler Paths and Euler Circuits (Every EDGE Exactly Once)' },
        { t: 'p', text: 'Born from Leonhard Euler’s 1736 solution to the **Seven Bridges of Königsberg** problem, an **Euler path** is a trail that traverses **every edge of the graph exactly once** (vertices may be revisited). An **Euler circuit** is a closed Euler path (starts and ends at the same vertex). For any **connected** undirected graph, Euler proved an exact **necessary and sufficient** degree test:' },
        { t: 'list', items: [
          '**Euler Circuit exists ⟺ EVERY vertex has EVEN degree** (0 odd-degree vertices). Such a graph is called an **Eulerian graph**.',
          '**Euler Path (open, not a circuit) exists ⟺ EXACTLY TWO vertices have ODD degree.** Every Euler path must start at one odd-degree vertex and end at the other.',
          '**More than 2 odd-degree vertices (4, 6, ...):** NEITHER an Euler circuit NOR an Euler path exists! (Königsberg had 4 land masses with degrees `3, 3, 3, 5` — 4 odd vertices, hence impossible!)'
        ] },
        { t: 'h', text: 'Hamiltonian Paths and Hamiltonian Cycles (Every VERTEX Exactly Once)' },
        { t: 'p', text: 'A **Hamiltonian path** is a simple path that visits **every vertex of the graph exactly once** (edges may be skipped). A **Hamiltonian cycle** is a simple cycle that visits every vertex once and returns to the starting vertex (a graph with one is called **Hamiltonian**). Unlike Euler circuits, there is **NO simple necessary-and-sufficient degree criterion** for Hamiltonian cycles — deciding whether an arbitrary graph is Hamiltonian is a classic **NP-complete** problem! However, exams routinely test two famous **sufficient** conditions for a simple graph `G` with `n ≥ 3` vertices:' },
        { t: 'list', items: [
          '**Dirac’s Theorem (1952):** If `deg(v) ≥ n / 2` for **every** vertex `v ∈ V`, then `G` has a Hamiltonian cycle.',
          '**Ore’s Theorem (1960):** If `deg(u) + deg(v) ≥ n` for every pair of **non-adjacent** vertices `u, v ∈ V`, then `G` has a Hamiltonian cycle. (Notice Dirac implies Ore, and both are sufficient — a cycle `C_{6}` has `deg = 2 < 3`, yet is obviously Hamiltonian!)'
        ] },
        { t: 'svg', svg: eulerHamSvg, title: 'Eulerian vs Hamiltonian Graphs Compared', caption: 'Euler cares about visiting every EDGE once (even degrees); Hamilton cares about visiting every VERTEX once.' },
        { t: 'h', text: 'Planar Graphs, Euler’s Formula and Kuratowski’s Theorem' },
        { t: 'p', text: 'A graph is **planar** if it can be drawn in the 2D plane so that **no two edges cross** except at their shared endpoints. Notice the wording "**can** be drawn": a standard square drawing of `K_{4}` has two crossing diagonals, yet pulling one diagonal outside the triangle eliminates all crossings — so **`K_{4}` IS planar!** Any crossing-free drawing divides the plane into regions called **faces**, including **one unbounded outer (infinite) face**.' },
        { t: 'p', text: '**Euler’s Planar Formula:** For every **connected** planar graph with `V` vertices, `E` edges, and `F` faces (including the outer face), **`V − E + F = 2`**. (If the planar graph has `k` connected components, the formula generalizes to `V − E + F = k + 1`.) From Euler’s formula and the fact that every face in a simple graph (`V ≥ 3`) is bounded by at least 3 edges (or at least 4 edges if triangle-free / bipartite), we derive two indispensable **necessary** edge bounds for simple planar graphs:' },
        { t: 'list', items: [
          '**General simple planar graph (`V ≥ 3`):** **`E ≤ 3V − 6`** (and every simple planar graph has at least one vertex of degree `≤ 5`).',
          '**Triangle-free (e.g., bipartite) simple planar graph (`V ≥ 3`):** **`E ≤ 2V − 4`**.',
          '**Kuratowski’s Theorem (1930):** A finite graph is **non-planar if and only if** it contains a subgraph **homeomorphic** (obtained by subdividing edges) to **`K_{5}`** (5 vertices, 10 edges — violates `E ≤ 3(5) − 6 = 9`) or **`K_{3, 3}`** (6 vertices, 9 edges, triangle-free — violates `E ≤ 2(6) − 4 = 8`). These two are the two fundamental minimal non-planar graphs!'
        ] },
        { t: 'svg', svg: planarSvg, title: 'Planar Embedding of K₄ Verifying Euler’s Formula V − E + F = 2', caption: 'Always count the unbounded outer face F₄ alongside the bounded interior faces F₁, F₂, F₃.' },
        { t: 'h', text: 'Trees and Forests' },
        { t: 'p', text: 'A **tree** is a **connected, acyclic** undirected graph (a collection of disjoint trees is a **forest**). For a graph `T` on `V` vertices, the following properties are all **logically equivalent** — any two of "{connected, acyclic, `E = V − 1`}" automatically imply the third:' },
        { t: 'list', items: [
          '`T` is connected and contains no cycles (acyclic).',
          'There is a **unique simple path** between every pair of vertices in `T`.',
          '`T` is connected and has exactly **`E = V − 1`** edges (minimally connected: deleting ANY edge disconnects `T`).',
          '`T` is acyclic and has exactly **`E = V − 1`** edges (maximally acyclic: adding ANY edge creates a unique cycle).',
          '**Forests & Spanning Trees:** A forest with `V` vertices and `k` connected components (trees) has **`E = V − k`** edges. A **spanning tree** of a connected graph `G` is a subgraph that is a tree containing all `V` vertices of `G` (so it always has `V − 1` edges). By **Cayley’s Formula**, a complete graph `K_{n}` has **`n^{n − 2}`** distinct labeled spanning trees (e.g., `K_{4}` has `4^{2} = 16` spanning trees). Every tree with `V ≥ 2` vertices has at least **2 leaf vertices** (degree 1) and is always **bipartite (`χ = 2`)** and **planar**.'
        ] },
        { t: 'example', n: '10.1', level: 3, title: 'Testing Euler Paths/Circuits and Dirac’s Theorem', problem: 'Test each of the following connected graphs for an Euler circuit, an Euler path, and a Hamiltonian cycle: (a) K₅, (b) K₄, and (c) K₂,₃.', recognise: 'Count odd-degree vertices for Euler; check Dirac’s theorem (deg ≥ n/2) and bipartite parity for Hamilton.', method: 'List the degree sequence of each graph and apply both theorems.', steps: [
          '(a) K₅ (n = 5): every vertex has degree 4 (all EVEN → 0 odd vertices). Hence K₅ has an Euler circuit! Also deg(v) = 4 ≥ 5/2 = 2.5 → by Dirac’s theorem, K₅ has a Hamiltonian cycle.',
          '(b) K₄ (n = 4): every vertex has degree 3 (4 odd vertices > 2). Hence K₄ has NEITHER an Euler circuit NOR an Euler path. Since deg(v) = 3 ≥ 4/2 = 2, K₄ has a Hamiltonian cycle (Dirac).',
          '(c) K₂,₃ (n = 5): two vertices have degree 3 (odd) and three vertices have degree 2 (even) → exactly 2 odd vertices! Hence K₂,₃ has an Euler path (not a circuit). Because a Hamiltonian cycle in a bipartite graph must alternate between the two sides, both sides must have equal size; since 2 ≠ 3, K₂,₃ has NO Hamiltonian cycle.'
        ], answer: '(a) K₅: Euler circuit + Hamiltonian cycle; (b) K₄: Hamiltonian cycle only; (c) K₂,₃: Euler path only.', verify: 'Check K₂,₃ edges: 2 × 3 = 6; degree sum = 2(3) + 3(2) = 12 = 2(6) ✓.' },
        { t: 'example', n: '10.2', level: 2, title: 'Euler’s Planar Formula, Non-Planarity & Forest Edges', problem: '(a) A connected planar graph has 8 vertices and 13 edges. How many faces (regions) does it divide the plane into? (b) Use the planar edge bounds to prove K₅ and K₃,₃ are non-planar. (c) A forest has 20 vertices and 15 edges. How many trees does it contain?', recognise: 'Apply V − E + F = 2, E ≤ 3V − 6, E ≤ 2V − 4 (triangle-free), and E = V − k for a forest.', method: 'Substitute the given values directly into each theorem.', steps: [
          'Part (a): V − E + F = 2 → 8 − 13 + F = 2 → F = 2 + 5 = 7 faces (6 bounded interior faces + 1 unbounded outer face).',
          'Part (b) K₅: V = 5, E = 5 × 4 / 2 = 10. Planar bound 3V − 6 = 3(5) − 6 = 9. Since 10 > 9, K₅ is NON-PLANAR.',
          'Part (b) K₃,₃: V = 6, E = 3 × 3 = 9. Since K₃,₃ is bipartite (no triangles), planar bound is 2V − 4 = 2(6) − 4 = 8. Since 9 > 8, K₃,₃ is NON-PLANAR.',
          'Part (c): For a forest with k trees, E = V − k → 15 = 20 − k → k = 5 trees.'
        ], answer: '(a) 7 faces; (b) Both K₅ (10 > 9) and K₃,₃ (9 > 8) violate planar bounds; (c) 5 trees.', verify: 'Notice that K₃,₃ actually passes 3V − 6 = 12 (9 ≤ 12), which is why you MUST use the tighter triangle-free bound 2V − 4 = 8!' },
        { t: 'hinglish', text: '**Hinglish recap:** **Euler = Edge** (saare degree EVEN → Euler circuit; exact 2 ODD → Euler path). **Hamilton = Vertex** (Dirac: `deg ≥ n/2` sufficient). **Planar graph:** `V − E + F = 2` (bahar wala outer face mat bhoolna!), `E ≤ 3V − 6`, aur **Kuratowski ke do villains `K₅` aur `K₃,₃`** non-planar hote hain. **Tree:** connected + acyclic + `E = V − 1`!' }
      ]
    },
    {
      id: 't11',
      title: '11. Exam Facts, Discrete Math Traps & Revision Strategy',
      level: 2,
      blocks: [
        { t: 'p', text: 'Discrete Mathematics questions in **Bihar STET Paper II (Computer Science)** and **BPSC TRE Higher Secondary CS** are rarely about long proofs — they reward crisp recognition of formulas, counterexamples, and classic logical traps. This final section consolidates the highest-frequency exam facts, exposes the seven traps that cost candidates easy marks, and lays out a focused three-pass revision plan.' },
        { t: 'h', text: 'High-Yield Bihar STET & BPSC TRE Exam Facts' },
        { t: 'table', title: 'Rapid-Recall Master Table Across DM.1, DM.2 and DM.3', head: ['Unit', 'Concept', 'Must-Know Fact / Formula', 'Instant Verification Example'], rows: [
          ['DM.1', 'Power Set & Subsets', '|P(A)| = 2^{n}; proper = 2^{n} − 1', 'n = 5 → 32 subsets, 31 proper'],
          ['DM.1', 'Relations on n elements', 'Total 2^{n^{2}}; Refl 2^{n^{2}−n}; Sym 2^{n(n+1)/2}', 'n = 3 → 512 total, 64 refl, 64 sym'],
          ['DM.1', 'Equivalence vs Poset', 'Equivalence = RST (partitions); Poset = RAT (Hasse)', 'mod m is RST; divisibility (|) is RAT'],
          ['DM.1', 'Functions (|A|=n, |B|=m)', 'Total m^{n}; 1-1 = P(m,n); Bijections = n!', 'n = 3, m = 2 → 8 total, 0 one-one, 6 onto'],
          ['DM.1', 'Pigeonhole Principle', 'At least ⌈N/k⌉ in one box; guarantee r: k(r−1)+1', '25 pigeons, 4 boxes → ⌈25/4⌉ = 7'],
          ['DM.2', 'Implication & Equivalents', 'p → q ≡ ¬p ∨ q ≡ ¬q → ¬p (Contrapositive)', 'F → T is TRUE; only T → F is FALSE'],
          ['DM.2', 'Quantifier Negation', '¬∀x P(x) ≡ ∃x ¬P(x); ¬∃x P(x) ≡ ∀x ¬P(x)', '∀ pairs with →; ∃ pairs with ∧'],
          ['DM.2', 'Stars & Bars / Circular', 'Non-neg: C(n+r−1, n−1); Circular: (n−1)!', '5 people round table = 4! = 24'],
          ['DM.3', 'Handshaking Lemma', 'Σdeg(v) = 2|E|; odd-degree vertex count is EVEN', 'K₆ has 6×5/2 = 15 edges, Σdeg = 30'],
          ['DM.3', 'Euler, Planar & Trees', 'V − E + F = 2; E ≤ 3V − 6; Tree E = V − 1', 'K₅ & K₃,₃ non-planar; K₄ IS planar']
        ] },
        { t: 'h', text: 'Seven Classic Discrete Math Traps to Never Fall For' },
        { t: 'callout', kind: 'trap', title: 'Trap 1: Implication F → T and F → F are TRUE!', text: 'Students intuitively think "if `p` is false, `p → q` must be false." Wrong! `p → q` is **False ONLY when `p = T` and `q = F`**. Whenever the hypothesis `p` is False, `p → q` is **vacuously True** (`F → T = T` and `F → F = T`).' },
        { t: 'callout', kind: 'trap', title: 'Trap 2: Contrapositive vs Converse', text: 'The logical equivalent of `p → q` is its **Contrapositive (`¬q → ¬p`)** — flip AND negate both! Merely flipping gives the **Converse (`q → p`)**, and merely negating gives the **Inverse (`¬p → ¬q`)**; Converse and Inverse are equivalent to *each other*, NOT to the original implication.' },
        { t: 'callout', kind: 'mistake', title: 'Trap 3: Mixing up Euler (Edges) vs Hamilton (Vertices)', text: 'Memory hook: **E**uler = **E**dges (every edge once; check even degrees); **H**amilton = **V**ertices (every vertex once; no simple degree rule, use Dirac’s `deg ≥ n/2`). A graph can be Eulerian without being Hamiltonian (bow-tie graph) or Hamiltonian without being Eulerian (`K_{4}`).' },
        { t: 'callout', kind: 'trap', title: 'Trap 4: Thinking K₄ is non-planar or testing K₃,₃ with 3V − 6', text: '**`K_{4}` IS planar** (redraw one diagonal outside the triangle). The two minimal non-planar graphs by Kuratowski’s theorem are **`K_{5}`** (fails `E ≤ 3V − 6` since `10 > 9`) and **`K_{3, 3}`** (passes `3V − 6 = 12`, so you MUST use the triangle-free bound `E ≤ 2V − 4` where `9 > 8`). Also never forget to count the **unbounded outer face** when applying `V − E + F = 2`!' },
        { t: 'callout', kind: 'recognise', title: 'Trap 5, 6 & 7: Relation opposites, Quantifier order, and Floor of negatives', text: '(5) **Symmetric and Antisymmetric are NOT opposites** — the identity relation `{(a, a)}` is BOTH. (6) **`∀x ∃y` ≠ `∃y ∀x`** — reversing mixed quantifiers changes truth values, and `∀` pairs with `→` while `∃` pairs with `∧`. (7) For negative numbers, floor rounds **down** toward `−∞`: `⌊−2.3⌋ = −3` (NOT `−2`), and `⌈−2.3⌉ = −2`.' },
        { t: 'example', n: '11.1', level: 2, title: 'Mixed Rapid-Fire STET/TRE Verification', problem: 'Answer all three in under 60 seconds: (a) If p is False and q is True, what is the truth value of (p → q) ∧ (q → p)? (b) How many onto functions exist from a 3-element set to a 2-element set? (c) What is the maximum number of edges in a simple planar graph on 7 vertices?', recognise: 'Combine implication truth table, m = 2 onto shortcut, and planar bound E ≤ 3V − 6.', method: 'Evaluate each directly without overthinking.', steps: [
          '(a) p = F, q = T: p → q is F → T = TRUE, while q → p is T → F = FALSE. Their AND is T ∧ F = FALSE (indeed, (p → q) ∧ (q → p) is p ↔ q, which is False when p and q differ!).',
          '(b) Onto functions from n = 3 to m = 2: use shortcut 2^{n} − 2 = 2^{3} − 2 = 8 − 2 = 6.',
          '(c) Simple planar graph with V = 7: E ≤ 3V − 6 = 3(7) − 6 = 21 − 6 = 15 edges maximum.'
        ], answer: '(a) FALSE, (b) 6 onto functions, (c) 15 edges maximum.', verify: 'Check (b) via Inclusion–Exclusion: 2^{3} − C(2, 1)·1^{3} = 8 − 2 = 6 ✓.' },
        { t: 'h', text: 'Three-Pass Revision Strategy' },
        { t: 'list', items: [
          '**Pass 1 — Formula & Definition Drill (20 mins):** Memorize the 10-row master table above and write out all relation/function counting formulas and graph bounds from memory on a blank sheet.',
          '**Pass 2 — Trap & Counterexample Audit (15 mins):** Re-read the 7 traps, practice converting 3 English sentences into `∀/→` and `∃/∧`, and test 2 graphs each for Euler, Hamilton, and Planarity.',
          '**Pass 3 — Timed MCQ Sprint (25 mins):** Solve all 38 practice MCQs below under exam timing (40 seconds per question), flagging any missed item to review its exact rule before test day.'
        ] },
        { t: 'hinglish', text: '**Hinglish recap:** Discrete Math mein poora score pakka karne ka raaz sirf 4 cheezein hain — **implication ka `F → T = T` rule, relation/function counting ke exact formulas, Euler (edge) vs Hamilton (vertex) ka farq, aur `V − E + F = 2` with `K₅, K₃,₃`**. Neeche ke 38 MCQs aur 18 flashcards solve kar lo, DM.1 + DM.2 + DM.3 100% solid ho jaayega!' }
      ]
    }
  ],
  summary: {
    points: [
      'Sets: |P(A)| = 2^{n}, proper subsets = 2^{n} − 1, |A × B| = |A|·|B|. Inclusion–Exclusion: |A ∪ B| = |A| + |B| − |A ∩ B|; 3-set adds singles, subtracts pairs, adds triple back.',
      'Relations on n elements: Total = 2^{n^{2}}, Reflexive = 2^{n^{2} − n}, Symmetric = 2^{n(n + 1)/2}, Antisymmetric = 2^{n}·3^{n(n − 1)/2}. Equivalence = RST (partitions, Bell numbers); Partial Order (Poset) = RAT (Hasse diagram).',
      'Functions (|A| = n, |B| = m): Total = m^{n}, Injective = P(m, n) for m ≥ n, Onto = Σ(−1)^{k} C(m, k)(m − k)^{n} for n ≥ m (2^{n} − 2 when m = 2), Bijective = n! for m = n. Pigeonhole: ⌈N/k⌉, guarantee r with k(r − 1) + 1.',
      'Propositional Logic: p → q ≡ ¬p ∨ q ≡ ¬q → ¬p (Contrapositive); False ONLY when T → F. Converse (q → p) ≡ Inverse (¬p → ¬q). Tautology = always T; Contradiction = always F; Contingency = mixed.',
      'Equivalences & Inference: De Morgan flips ∧ ↔ ∨; Absorption p ∨ (p ∧ q) ≡ p. Valid rules: Modus Ponens, Modus Tollens, Hypothetical/Disjunctive Syllogism, Resolution. Affirming consequent and denying antecedent are INVALID fallacies.',
      'Predicates & Quantifiers: ∀ pairs with →; ∃ pairs with ∧. ¬∀x P(x) ≡ ∃x ¬P(x) and ¬∃x P(x) ≡ ∀x ¬P(x). Nested order matters: ∃y∀x implies ∀x∃y, not vice versa.',
      'Counting & Recurrences: P(n, r) = n!/(n − r)!, C(n, r) = n!/(r!(n − r)!), circular = (n − 1)!, Stars & Bars = C(n + r − 1, n − 1). LHRRWCC uses characteristic roots: A·r₁^{n} + B·r₂^{n} (distinct) or (A + Bn)r^{n} (repeated).',
      'Graph Theory: Handshaking Σdeg(v) = 2|E| (even count of odd-degree vertices); Kₙ has n(n − 1)/2 edges; K_{m,n} has m·n edges and χ = 2; Euler circuit ⇔ all even degrees, Euler path ⇔ 0 or 2 odd degrees; Dirac deg ≥ n/2 ⇒ Hamiltonian; Planar V − E + F = 2, E ≤ 3V − 6, Kuratowski K₅ & K₃,₃; Tree E = V − 1.'
    ],
    terms: [
      ['Power Set P(A)', 'Set of all subsets of A, including ∅ and A itself; cardinality is 2^{|A|}.'],
      ['Equivalence Relation', 'A relation that is Reflexive, Symmetric and Transitive (RST); partitions the set into disjoint equivalence classes.'],
      ['Poset & Hasse Diagram', 'Partially ordered set (Reflexive, Antisymmetric, Transitive) drawn upward without self-loops or transitive edges.'],
      ['Bijection', 'A function that is both injective (one-one) and surjective (onto); invertible iff bijective.'],
      ['Pigeonhole Principle', 'Placing N objects into k boxes puts at least ⌈N/k⌉ objects into at least one box.'],
      ['Contrapositive', '¬q → ¬p; always logically equivalent to the original implication p → q.'],
      ['Tautology / Contradiction', 'A compound proposition that is True for every truth assignment (tautology) or False for every assignment (contradiction).'],
      ['Handshaking Lemma', 'In any undirected graph, the sum of all vertex degrees equals twice the number of edges (2|E|).'],
      ['Euler Circuit vs Hamiltonian Cycle', 'Euler circuit traverses every EDGE once (all degrees even); Hamiltonian cycle visits every VERTEX once.'],
      ['Planar Graph', 'A graph drawable in 2D without edge crossings; satisfies V − E + F = 2 and contains no K₅ or K₃,₃ subdivision.']
    ],
    mistakes: [
      'Treating F → T or F → F as False (implication is False ONLY for T → F).',
      'Confusing Converse (q → p) with Contrapositive (¬q → ¬p) as equivalent to p → q.',
      'Assuming Symmetric and Antisymmetric are mutually exclusive opposites (the identity relation is both).',
      'Writing ∀x (P(x) ∧ Q(x)) instead of ∀x (P(x) → Q(x)) for "All P are Q", or ∃x (P(x) → Q(x)) instead of ∃x (P(x) ∧ Q(x)) for "Some P is Q".',
      'Mixing up Euler (every edge once) and Hamiltonian (every vertex once), or calling K₄ non-planar.',
      'Forgetting the unbounded outer face F in Euler’s planar formula V − E + F = 2, or testing K₃,₃ with 3V − 6 instead of the triangle-free bound 2V − 4.',
      'Applying initial conditions to the homogeneous part alone before adding the particular solution in a non-homogeneous recurrence.'
    ]
  },
  formulaSheet: [
    ['Power set cardinality', '|P(A)| = 2^{n}  (proper = 2^{n} − 1, non-empty proper = 2^{n} − 2)'],
    ['Cartesian product cardinality', '|A × B| = |A| · |B|'],
    ['Inclusion–Exclusion (2 & 3 sets)', '|A ∪ B| = |A| + |B| − |A ∩ B| ;  |A∪B∪C| = Σ|A| − Σ|A∩B| + |A∩B∩C|'],
    ['Total / Reflexive / Symmetric relations', '2^{n^{2}}  /  2^{n^{2} − n}  /  2^{n(n + 1)/2}'],
    ['Antisymmetric / Asymmetric relations', '2^{n} · 3^{n(n − 1)/2}  /  3^{n(n − 1)/2}'],
    ['Total / One-One / Bijective functions (|A|=n, |B|=m)', 'm^{n}  /  P(m, n) = m!/(m − n)!  /  n! (when m = n)'],
    ['Onto functions (n ≥ m)', 'Σ_{k=0}^{m} (−1)^{k} C(m, k) (m − k)^{n}  (for m = 2: 2^{n} − 2)'],
    ['Generalized Pigeonhole Principle', 'At least ⌈N / k⌉ in one box; min N to guarantee r = k(r − 1) + 1'],
    ['Implication & Contrapositive', 'p → q ≡ ¬p ∨ q ≡ ¬q → ¬p'],
    ['Quantifier De Morgan’s Laws', '¬∀x P(x) ≡ ∃x ¬P(x)  ;  ¬∃x P(x) ≡ ∀x ¬P(x)'],
    ['Permutations & Combinations', 'P(n, r) = n! / (n − r)!  ;  C(n, r) = n! / (r!(n − r)!)'],
    ['Circular permutation', '(n − 1)!  (or (n − 1)!/2 for flippable necklace)'],
    ['Stars & Bars (x₁ + ... + xₙ = r)', 'Non-negative: C(n + r − 1, n − 1)  ;  Positive: C(r − 1, n − 1)'],
    ['LHRRWCC general solutions', 'Distinct roots: A·r₁^{n} + B·r₂^{n}  ;  Repeated root: (A + B·n)·r^{n}'],
    ['Handshaking Lemma & Complete / Bipartite edges', 'Σdeg(v) = 2|E|  ;  |E(Kₙ)| = n(n − 1)/2  ;  |E(K_{m,n})| = m·n'],
    ['Euler’s Planar Formula & Edge Bounds', 'V − E + F = 2  ;  E ≤ 3V − 6  ;  Triangle-free: E ≤ 2V − 4'],
    ['Tree & Forest edges', 'Tree: E = V − 1  ;  Forest (k trees): E = V − k  ;  Cayley: n^{n − 2}']
  ],
  exam: {
    focus: [
      'DM.1: Power set size, 2-set/3-set Inclusion–Exclusion, reflexive/symmetric/antisymmetric relation counts, equivalence vs poset, one-one/onto function counts, and Pigeonhole numericals.',
      'DM.2: Truth value of implication (F → T = T), converse/inverse/contrapositive equivalence, tautology checks, De Morgan & Absorption laws, Modus Ponens/Tollens/Resolution, quantifier negation & nested order.',
      'DM.2 Counting & Recurrences: P(n, r), C(n, r), word anagrams with repeated letters, circular permutations, Stars & Bars, Binomial coefficients, and solving 2nd-order linear homogeneous recurrences.',
      'DM.3 Graph Theory: Handshaking Lemma & valid degree sequences, edges & chromatic number of Kₙ, K_{m,n}, Cₙ, Qₙ, Euler circuit/path vs Hamiltonian cycle (Dirac), Euler’s planar formula V − E + F = 2, Kuratowski’s K₅ & K₃,₃, and tree/forest edge counts.'
    ],
    note: 'No official STET/TRE PYQ texts are included because verified papers with official keys are not in the repository; all 38 practice MCQs below are AI-generated (labelled) and independently verified.'
  },
  sources: [
    { label: 'Kenneth H. Rosen, Discrete Mathematics and Its Applications, 8th ed. (Chapters 1, 2, 6, 8, 9, 10, 11)' },
    { label: 'J. P. Tremblay & R. Manohar, Discrete Mathematical Structures with Applications to Computer Science' },
    { label: 'C. L. Liu & D. P. Mohapatra, Elements of Discrete Mathematics, 4th ed.' },
    { label: 'NCERT Class 11 Mathematics — Chapters 1 (Sets), 2 (Relations & Functions), 6 (Permutations & Combinations), 7 (Binomial Theorem)' }
  ],
  practice: [
    { id: 'p1', type: 'mcq', difficulty: 'E', q: 'If a finite set A has 5 elements, how many proper subsets does A have?', options: ['16', '31', '32', '25'], answer: 1, explain: '|P(A)| = 2^{5} = 32 total subsets; excluding A itself gives 32 − 1 = 31 proper subsets.', label: 'AI-generated practice' },
    { id: 'p2', type: 'mcq', difficulty: 'M', q: 'What is the cardinality of P(P(∅)), the power set of the power set of the empty set?', options: ['0', '1', '2', '4'], answer: 2, explain: '|∅| = 0 → |P(∅)| = 2^{0} = 1 → |P(P(∅))| = 2^{1} = 2.', label: 'AI-generated practice' },
    { id: 'p3', type: 'mcq', difficulty: 'E', q: 'For sets A = {1, 2, 3, 4} and B = {3, 4, 5, 6}, what is the symmetric difference A Δ B?', options: ['{3, 4}', '{1, 2}', '{1, 2, 5, 6}', '{1, 2, 3, 4, 5, 6}'], answer: 2, explain: 'A Δ B = (A − B) ∪ (B − A) = {1, 2} ∪ {5, 6} = {1, 2, 5, 6}.', label: 'AI-generated practice' },
    { id: 'p4', type: 'mcq', difficulty: 'M', q: 'In a group of 80 students, 50 like Java, 45 like Python, and 20 like both. How many students like NEITHER language?', options: ['5', '10', '15', '25'], answer: 0, explain: '|J ∪ P| = 50 + 45 − 20 = 75; neither = 80 − 75 = 5 students.', label: 'AI-generated practice' },
    { id: 'p5', type: 'mcq', difficulty: 'H', q: 'How many integers from 1 to 60 are divisible by 2, 3, or 5?', options: ['40', '44', '46', '48'], answer: 1, explain: '(30 + 20 + 12) − (10 + 6 + 4) + 2 = 62 − 20 + 2 = 44.', label: 'AI-generated practice' },
    { id: 'p6', type: 'mcq', difficulty: 'E', q: 'How many total binary relations can be defined on a set A with 3 elements?', options: ['64', '128', '256', '512'], answer: 3, explain: 'Total relations on n elements = 2^{n^{2}} = 2^{9} = 512.', label: 'AI-generated practice' },
    { id: 'p7', type: 'mcq', difficulty: 'M', q: 'How many reflexive relations exist on a set of 3 elements?', options: ['8', '32', '64', '512'], answer: 2, explain: 'Reflexive relations = 2^{n^{2} − n} = 2^{9 − 3} = 2^{6} = 64.', label: 'AI-generated practice' },
    { id: 'p8', type: 'mcq', difficulty: 'M', q: 'How many symmetric relations exist on a set of 4 elements?', options: ['256', '512', '1024', '4096'], answer: 2, explain: 'Symmetric relations = 2^{n(n + 1)/2} = 2^{4 × 5 / 2} = 2^{10} = 1024.', label: 'AI-generated practice' },
    { id: 'p9', type: 'mcq', difficulty: 'E', q: 'A relation R on a set A is a partial order (poset) if and only if R is:', options: ['Reflexive, symmetric and transitive', 'Reflexive, antisymmetric and transitive', 'Irreflexive, symmetric and transitive', 'Reflexive, antisymmetric and symmetric'], answer: 1, explain: 'Partial order = RAT (Reflexive, Antisymmetric, Transitive); Equivalence = RST.', label: 'AI-generated practice' },
    { id: 'p10', type: 'mcq', difficulty: 'M', q: 'The identity relation I = {(a, a) | a ∈ A} on a non-empty set A is:', options: ['Symmetric only', 'Antisymmetric only', 'Both symmetric and antisymmetric', 'Neither symmetric nor antisymmetric'], answer: 2, explain: 'Identity satisfies both symmetry and antisymmetry vacuously for off-diagonal pairs.', label: 'AI-generated practice' },
    { id: 'p11', type: 'mcq', difficulty: 'H', q: 'How many distinct equivalence relations can be defined on a set of 3 elements?', options: ['3', '5', '6', '8'], answer: 1, explain: 'Equivalence relations correspond 1-to-1 with partitions, counted by Bell number B₃ = 5.', label: 'AI-generated practice' },
    { id: 'p12', type: 'mcq', difficulty: 'E', q: 'A function f: A → B has an inverse function f⁻¹: B → A if and only if f is:', options: ['Injective only', 'Surjective only', 'Bijective', 'Constant'], answer: 2, explain: 'A function is invertible if and only if it is both injective (one-one) and surjective (onto), i.e., bijective.', label: 'AI-generated practice' },
    { id: 'p13', type: 'mcq', difficulty: 'M', q: 'How many injective (one-one) functions exist from a set A of size 3 to a set B of size 5?', options: ['15', '60', '125', '243'], answer: 1, explain: 'One-one functions = P(5, 3) = 5 × 4 × 3 = 60.', label: 'AI-generated practice' },
    { id: 'p14', type: 'mcq', difficulty: 'H', q: 'How many surjective (onto) functions exist from a set A of size 4 to a set B of size 2?', options: ['8', '12', '14', '16'], answer: 2, explain: 'For m = 2, onto functions = 2^{n} − 2 = 2^{4} − 2 = 16 − 2 = 14.', label: 'AI-generated practice' },
    { id: 'p15', type: 'mcq', difficulty: 'E', q: 'What is the minimum number of students needed in a class to guarantee that at least 3 students were born in the same month?', options: ['24', '25', '26', '36'], answer: 1, explain: 'By Generalized Pigeonhole Principle: k(r − 1) + 1 = 12(3 − 1) + 1 = 25.', label: 'AI-generated practice' },
    { id: 'p16', type: 'mcq', difficulty: 'M', q: 'What is the value of ⌊−4.2⌋ + ⌈−4.2⌉?', options: ['−8', '−9', '−7', '−10'], answer: 1, explain: '⌊−4.2⌋ = −5 (rounds down) and ⌈−4.2⌉ = −4 (rounds up); −5 + (−4) = −9.', label: 'AI-generated practice' },
    { id: 'p17', type: 'mcq', difficulty: 'E', q: 'If proposition p is FALSE and proposition q is TRUE, what is the truth value of p → q?', options: ['True', 'False', 'Undefined', 'Contingent'], answer: 0, explain: 'Implication p → q is False ONLY when p = T and q = F. Thus F → T is TRUE.', label: 'AI-generated practice' },
    { id: 'p18', type: 'mcq', difficulty: 'E', q: 'Which statement is ALWAYS logically equivalent to the implication p → q?', options: ['q → p (Converse)', '¬p → ¬q (Inverse)', '¬q → ¬p (Contrapositive)', 'p ∧ ¬q'], answer: 2, explain: 'An implication p → q is always logically equivalent to its contrapositive ¬q → ¬p.', label: 'AI-generated practice' },
    { id: 'p19', type: 'mcq', difficulty: 'M', q: 'Which of the following compound propositions is a tautology?', options: ['p ∧ ¬p', '(p → q) → (q → p)', '(p ∧ (p → q)) → q', 'p ∨ q'], answer: 2, explain: '(p ∧ (p → q)) → q is Modus Ponens and evaluates to True for all 4 truth assignments.', label: 'AI-generated practice' },
    { id: 'p20', type: 'mcq', difficulty: 'E', q: 'By De Morgan’s Law, ¬(p ∨ ¬q) is logically equivalent to:', options: ['¬p ∨ q', '¬p ∧ q', 'p ∧ ¬q', '¬p ∧ ¬q'], answer: 1, explain: '¬(p ∨ ¬q) ≡ ¬p ∧ ¬(¬q) ≡ ¬p ∧ q.', label: 'AI-generated practice' },
    { id: 'p21', type: 'mcq', difficulty: 'M', q: 'From the premises p → q and ¬q, inferring ¬p uses which rule of inference?', options: ['Modus Ponens', 'Modus Tollens', 'Hypothetical Syllogism', 'Disjunctive Syllogism'], answer: 1, explain: 'Modus Tollens: from p → q and ¬q, validly infer ¬p.', label: 'AI-generated practice' },
    { id: 'p22', type: 'mcq', difficulty: 'M', q: 'Applying the Resolution rule to the two clauses (p ∨ q) and (¬p ∨ r) produces:', options: ['p ∨ r', 'q ∧ r', 'q ∨ r', '¬q ∨ r'], answer: 2, explain: 'Complementary literals p and ¬p cancel in Resolution, leaving the resolvent q ∨ r.', label: 'AI-generated practice' },
    { id: 'p23', type: 'mcq', difficulty: 'H', q: 'Which of the following arguments is an INVALID logical fallacy?', options: ['p → q, p ⊢ q', 'p → q, ¬q ⊢ ¬p', 'p → q, q ⊢ p', 'p ∨ q, ¬p ⊢ q'], answer: 2, explain: 'p → q, q ⊢ p is the Fallacy of Affirming the Consequent (invalid when p = F, q = T).', label: 'AI-generated practice' },
    { id: 'p24', type: 'mcq', difficulty: 'E', q: 'What is the logical negation of the quantified statement ∀x P(x)?', options: ['∀x ¬P(x)', '∃x ¬P(x)', '¬∃x P(x)', '∃x P(x)'], answer: 1, explain: 'By De Morgan’s law for quantifiers, ¬(∀x P(x)) ≡ ∃x ¬P(x).', label: 'AI-generated practice' },
    { id: 'p25', type: 'mcq', difficulty: 'M', q: 'Over the domain of all people, if S(x) means "x is a student" and H(x) means "x is hardworking", how is "Every student is hardworking" correctly translated?', options: ['∀x (S(x) ∧ H(x))', '∀x (S(x) → H(x))', '∃x (S(x) → H(x))', '∃x (S(x) ∧ H(x))'], answer: 1, explain: 'Universal statements ("Every S is H") always pair ∀ with implication →: ∀x (S(x) → H(x)).', label: 'AI-generated practice' },
    { id: 'p26', type: 'mcq', difficulty: 'H', q: 'Over the domain of all integers ℤ, which nested quantified statement is FALSE?', options: ['∀x ∃y (x + y = 0)', '∃y ∀x (x + y = 0)', '∃y ∀x (x · y = 0)', '∀x ∃y (x < y)'], answer: 1, explain: 'No single fixed integer y satisfies x + y = 0 for every integer x, so ∃y ∀x (x + y = 0) is FALSE.', label: 'AI-generated practice' },
    { id: 'p27', type: 'mcq', difficulty: 'E', q: 'In how many distinct ways can 6 people be seated around a circular dining table?', options: ['720', '120', '60', '36'], answer: 1, explain: 'Circular permutations of n distinct people = (n − 1)! = 5! = 120.', label: 'AI-generated practice' },
    { id: 'p28', type: 'mcq', difficulty: 'M', q: 'How many distinct arrangements can be formed using all the letters of the word MISSISSIPPI?', options: ['34,650', '69,300', '138,600', '39,916,800'], answer: 0, explain: '11 letters (M:1, I:4, S:4, P:2) → 11! / (4! 4! 2!) = 39,916,800 / (24 × 24 × 2) = 39,916,800 / 1,152 = 34,650.', label: 'AI-generated practice' },
    { id: 'p29', type: 'mcq', difficulty: 'H', q: 'How many non-negative integer solutions exist for the equation x₁ + x₂ + x₃ = 8?', options: ['28', '36', '45', '56'], answer: 2, explain: 'Stars & Bars: C(n + r − 1, n − 1) = C(3 + 8 − 1, 2) = C(10, 2) = 10 × 9 / 2 = 45.', label: 'AI-generated practice' },
    { id: 'p30', type: 'mcq', difficulty: 'M', q: 'What is the sum of all binomial coefficients C(n, 0) + C(n, 1) + ... + C(n, n) for n = 8?', options: ['64', '128', '255', '256'], answer: 3, explain: 'Setting x = y = 1 in (x + y)^{8} gives Σ C(8, k) = 2^{8} = 256.', label: 'AI-generated practice' },
    { id: 'p31', type: 'mcq', difficulty: 'H', q: 'What are the roots of the characteristic equation for the recurrence aₙ = 5aₙ₋₁ − 6aₙ₋₂?', options: ['r = −2, −3', 'r = 2, 3', 'r = 1, 6', 'r = −1, 6'], answer: 1, explain: 'Characteristic equation is r² − 5r + 6 = 0 → (r − 2)(r − 3) = 0, so r = 2 and r = 3.', label: 'AI-generated practice' },
    { id: 'p32', type: 'mcq', difficulty: 'H', q: 'What is the closed-form solution of aₙ = 2aₙ₋₁ + 1 with a₀ = 0 (Tower of Hanoi recurrence)?', options: ['2^{n}', '2^{n} − 1', '2^{n + 1} − 1', 'n² − 1'], answer: 1, explain: 'Homogeneous A·2^{n} + particular (−1); a₀ = 0 gives A = 1, so aₙ = 2^{n} − 1.', label: 'AI-generated practice' },
    { id: 'p33', type: 'mcq', difficulty: 'E', q: 'In any undirected graph, the number of vertices with ODD degree is always:', options: ['Odd', 'Even', 'Equal to |E|', 'Zero'], answer: 1, explain: 'By the Handshaking Lemma (Σdeg(v) = 2|E|), the sum of degrees is even, so there must be an even number of odd-degree vertices.', label: 'AI-generated practice' },
    { id: 'p34', type: 'mcq', difficulty: 'E', q: 'How many edges does the complete graph K₈ have?', options: ['16', '28', '56', '64'], answer: 1, explain: '|E(Kₙ)| = n(n − 1)/2 = 8 × 7 / 2 = 28 edges.', label: 'AI-generated practice' },
    { id: 'p35', type: 'mcq', difficulty: 'M', q: 'What is the chromatic number χ(C₇) of the 7-vertex cycle graph C₇?', options: ['2', '3', '4', '7'], answer: 1, explain: 'Every odd cycle C_{2k+1} is non-bipartite and requires exactly 3 colors, so χ(C₇) = 3.', label: 'AI-generated practice' },
    { id: 'p36', type: 'mcq', difficulty: 'M', q: 'A connected undirected graph has an Euler circuit if and only if:', options: ['Every vertex has odd degree', 'Every vertex has even degree', 'Exactly two vertices have odd degree', 'Every vertex has degree ≥ n/2'], answer: 1, explain: 'Euler’s theorem: a connected graph has an Euler circuit iff every vertex has even degree (0 odd-degree vertices).', label: 'AI-generated practice' },
    { id: 'p37', type: 'mcq', difficulty: 'H', q: 'A connected planar graph has 10 vertices and 16 edges. How many faces (including the outer unbounded face) does it have?', options: ['6', '7', '8', '9'], answer: 2, explain: 'By Euler’s formula V − E + F = 2 → 10 − 16 + F = 2 → F = 8 faces.', label: 'AI-generated practice' },
    { id: 'p38', type: 'mcq', difficulty: 'E', q: 'Which pair of graphs are the two fundamental minimal non-planar graphs in Kuratowski’s Theorem?', options: ['K₄ and K₂,₃', 'K₅ and K₃,₃', 'K₅ and K₄,₄', 'K₆ and K₃,₃'], answer: 1, explain: 'Kuratowski’s Theorem states a graph is non-planar iff it contains a subgraph homeomorphic to K₅ or K₃,₃.', label: 'AI-generated practice' }
  ],
  flashcards: [
    { q: 'Cardinality of Power Set P(A) and proper subsets for |A| = n?', a: '|P(A)| = 2^{n}; proper subsets = 2^{n} − 1; non-empty proper subsets = 2^{n} − 2.' },
    { q: '3-Set Inclusion–Exclusion Principle formula?', a: '|A ∪ B ∪ C| = |A| + |B| + |C| − |A ∩ B| − |A ∩ C| − |B ∩ C| + |A ∩ B ∩ C|.' },
    { q: 'Number of total, reflexive, and symmetric relations on n elements?', a: 'Total = 2^{n^{2}}; Reflexive = 2^{n^{2} − n}; Symmetric = 2^{n(n + 1)/2}.' },
    { q: 'Equivalence relation vs Partial order (Poset) properties?', a: 'Equivalence = Reflexive, Symmetric, Transitive (RST); Poset = Reflexive, Antisymmetric, Transitive (RAT).' },
    { q: 'What two things are omitted when drawing a Hasse diagram?', a: 'All self-loops (reflexivity) and all transitive edges (arrowheads are also omitted since edges go upward).' },
    { q: 'Total, one-one, and bijective function counts from |A| = n to |B| = m?', a: 'Total = m^{n}; One-one = P(m, n) = m!/(m − n)! (m ≥ n); Bijective = n! (m = n).' },
    { q: 'Generalized Pigeonhole Principle & minimum N to guarantee r items in one of k boxes?', a: 'At least ⌈N / k⌉ in one box; minimum N = k(r − 1) + 1.' },
    { q: 'When is p → q False, and what is its equivalent disjunction?', a: 'False ONLY when p = T and q = F (so F → T and F → F are TRUE); p → q ≡ ¬p ∨ q.' },
    { q: 'Converse, Inverse, and Contrapositive of p → q — which pairs are equivalent?', a: 'Original (p → q) ≡ Contrapositive (¬q → ¬p); Converse (q → p) ≡ Inverse (¬p → ¬q).' },
    { q: 'Modus Ponens vs Modus Tollens vs Resolution?', a: 'MP: p→q, p ⊢ q; MT: p→q, ¬q ⊢ ¬p; Resolution: p∨q, ¬p∨r ⊢ q∨r.' },
    { q: 'Negation of ∀x P(x) and ∃x P(x)?', a: '¬∀x P(x) ≡ ∃x ¬P(x) and ¬∃x P(x) ≡ ∀x ¬P(x).' },
    { q: 'Which connectives pair with ∀ and ∃ when translating English to FOL?', a: '∀ pairs with → ("All A are B": ∀x(A(x) → B(x))); ∃ pairs with ∧ ("Some A is B": ∃x(A(x) ∧ B(x))).' },
    { q: 'Stars & Bars formulas for x₁ + ... + xₙ = r?', a: 'Non-negative (xᵢ ≥ 0): C(n + r − 1, n − 1); Positive (xᵢ ≥ 1): C(r − 1, n − 1).' },
    { q: 'General solution of a 2nd-order LHRRWCC for distinct vs repeated characteristic roots?', a: 'Distinct (r₁ ≠ r₂): A·r₁^{n} + B·r₂^{n}; Repeated (r): (A + B·n)·r^{n}.' },
    { q: 'Handshaking Lemma and its parity corollary?', a: 'Σdeg(v) = 2|E|; the number of vertices of odd degree in any undirected graph is ALWAYS even.' },
    { q: 'Euler circuit vs Euler path degree conditions (connected graph)?', a: 'Euler circuit ⇔ 0 odd-degree vertices (all even); Euler path ⇔ 0 or 2 odd-degree vertices.' },
    { q: 'Dirac’s sufficient condition for a Hamiltonian cycle (n ≥ 3)?', a: 'If deg(v) ≥ n / 2 for every vertex v in a simple graph, a Hamiltonian cycle exists.' },
    { q: 'Euler’s planar formula, edge bounds, Kuratowski’s graphs, and tree edge count?', a: 'V − E + F = 2; E ≤ 3V − 6 (triangle-free: E ≤ 2V − 4); non-planar K₅ & K₃,₃; Tree E = V − 1.' }
  ]
});
})();
