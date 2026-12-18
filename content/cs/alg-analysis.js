/* FULL CHAPTER — Analysis of algorithms: what an algorithm is and why we analyse it; counting the steps of loops
   (single, nested, dependent, logarithmic); growth of functions and their order; Big-O with the constants c and n₀;
   Big-Omega, Big-Theta, little-o and little-omega, with the limit test; best, worst and average case; space complexity
   and amortized analysis; writing recurrences and solving them by substitution; the recursion tree method; the Master
   theorem (with the extended log form); recurrences outside the Master theorem (subtract-and-conquer, change of
   variable); and using complexity in practice (running time, the largest n, crossover points).
   Covers syllabus chapter ALG.1 (STET Paper II and BPSC TRE CS units on algorithms: analysis of algorithms —
   asymptotic notations Big-O, Omega, Theta; best, average and worst case; recurrence relations by substitution,
   recursion tree and the Master theorem).
   Written for Bihar Exam Academy 2027 (original explanations). Worked examples with an `engine` spec are recomputed by
   tests/tests.html ("Analysis of algorithms chapter") with app/js/engines.js. Practice questions are AI-generated (labelled). */
(function () {
var S = 'font-family:var(--sans)';
function t(x, y, s, o) { o = o || {}; return '<text x="' + x + '" y="' + y + '" font-size="' + (o.size || 13) + '"' + (o.anchor ? ' text-anchor="' + o.anchor + '"' : '') + (o.bold ? ' font-weight="700"' : '') + (o.mono ? ' font-family="var(--mono)"' : '') + ' fill="' + (o.fill || 'var(--ink)') + '">' + s + '</text>'; }
function rect(x, y, w, h, fill, rx, stroke) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (rx == null ? 4 : rx) + '" fill="' + fill + '" stroke="' + (stroke || 'var(--line)') + '"/>'; }
function line(x1, y1, x2, y2, col, w, dash) { return '<path d="M' + x1 + ',' + y1 + ' L' + x2 + ',' + y2 + '" stroke="' + (col || 'var(--ink2)') + '" stroke-width="' + (w || 1.4) + '" fill="none"' + (dash ? ' stroke-dasharray="5 4"' : '') + '/>'; }
function arrow(x1, y1, x2, y2, col) { col = col || 'var(--ink2)'; var a = Math.atan2(y2 - y1, x2 - x1), h = 9;
  return line(x1, y1, x2, y2, col, 1.6) + '<path d="M' + x2 + ',' + y2 + ' L' + (x2 - h * Math.cos(a - 0.4)).toFixed(1) + ',' + (y2 - h * Math.sin(a - 0.4)).toFixed(1) + ' L' + (x2 - h * Math.cos(a + 0.4)).toFixed(1) + ',' + (y2 - h * Math.sin(a + 0.4)).toFixed(1) + ' Z" fill="' + col + '"/>'; }
var HI = 'var(--accent-soft, #fde8c8)';
function poly(f, x0, y0, w, h, xmax, ymax, col, dash) { // plot f on [1, xmax], clipped at ymax
  var pts = [];
  for (var x = 1; x <= xmax + 1e-9; x += 0.05) { var y = f(x); if (y > ymax) { pts.push([x, ymax]); break; } pts.push([x, y]); }
  return '<path d="' + pts.map(function (p, i) { return (i ? 'L' : 'M') + (x0 + p[0] / xmax * w).toFixed(1) + ',' + (y0 + h - p[1] / ymax * h).toFixed(1); }).join(' ') + '" stroke="' + col + '" stroke-width="2.2" fill="none"' + (dash ? ' stroke-dasharray="6 4"' : '') + '/>';
}

/* 1. Growth of the common functions */
var growthSvg = (function () {
  var x0 = 70, y0 = 40, w = 460, h = 200, xm = 10, ym = 100;
  var o = '<svg viewBox="0 0 680 290" role="img" aria-label="Graph of log n, n, n log n, n squared and 2 to the power n for n from 1 to 10. 2 to the power n and n squared shoot up first; log n stays almost flat." style="' + S + '">';
  o += t(340, 20, 'How fast the common functions grow (n = 1 to 10)', { anchor: 'middle', bold: true, size: 14 });
  o += line(x0, y0 + h, x0 + w, y0 + h, 'var(--ink2)') + line(x0, y0, x0, y0 + h, 'var(--ink2)');
  for (var i = 0; i <= 10; i += 2) o += t(x0 + i / xm * w, y0 + h + 16, String(i), { anchor: 'middle', size: 11, fill: 'var(--ink2)' });
  for (var j = 0; j <= 100; j += 25) o += t(x0 - 6, y0 + h - j / ym * h + 4, String(j), { anchor: 'end', size: 11, fill: 'var(--ink2)' });
  o += t(x0 + w / 2, y0 + h + 34, 'input size n', { anchor: 'middle', size: 12 }) + t(24, y0 + h / 2, 'steps', { anchor: 'middle', size: 12 });
  var F = [['2ⁿ', function (x) { return Math.pow(2, x); }, '#c0392b'], ['n²', function (x) { return x * x; }, '#d35400'], ['n log n', function (x) { return x * Math.log2(x); }, '#8e44ad'], ['n', function (x) { return x; }, '#2471a3'], ['log n', function (x) { return Math.log2(x); }, '#1e8449']];
  F.forEach(function (f, k) { o += poly(f[1], x0, y0, w, h, xm, ym, f[2]); o += rect(560, 52 + k * 30, 18, 4, f[2], 1, f[2]) + t(586, 58 + k * 30, f[0], { size: 13, bold: true }); });
  return o + '</svg>';
})();

/* 2. Triangular loop */
var triSvg = (function () {
  var n = 6, x0 = 200, y0 = 52, d = 26;
  var o = '<svg viewBox="0 0 680 250" role="img" aria-label="A triangle of dots: row i has i dots for i from 1 to 6, 21 dots in all, about half of the 6 by 6 square." style="' + S + '">';
  o += t(340, 20, 'Inner loop j = 1 … i: the work forms a triangle', { anchor: 'middle', bold: true, size: 14 });
  for (var i = 1; i <= n; i++) { o += t(x0 - 16, y0 + (i - 1) * d + 5, 'i = ' + i, { anchor: 'end', size: 12, bold: true });
    for (var j = 1; j <= n; j++) o += '<circle cx="' + (x0 + (j - 1) * d) + '" cy="' + (y0 + (i - 1) * d) + '" r="8" fill="' + (j <= i ? HI : 'none') + '" stroke="' + (j <= i ? 'var(--ink2)' : 'var(--line)') + '"/>';
    o += t(x0 + n * d + 6, y0 + (i - 1) * d + 5, i + ' step' + (i > 1 ? 's' : ''), { size: 12, fill: 'var(--ink2)' }); }
  o += t(560, 100, '1 + 2 + … + 6', { anchor: 'middle', size: 13, bold: true }) + t(560, 120, '= 6 × 7 ÷ 2 = 21', { anchor: 'middle', size: 13 }) + t(560, 146, 'In general n(n + 1) ÷ 2', { anchor: 'middle', size: 12 }) + t(560, 164, '≈ half the n × n square', { anchor: 'middle', size: 12 }) + t(560, 182, '→ Θ(n²)', { anchor: 'middle', size: 13, bold: true });
  o += t(340, 236, 'Shaded dots are the inner-loop runs. Halving n² still leaves Θ(n²).', { anchor: 'middle', size: 12 });
  return o + '</svg>';
})();

/* 3. Big-O picture: 3n + 2 against 4n */
var bigOSvg = (function () {
  var x0 = 80, y0 = 40, w = 420, h = 180, xm = 6, ym = 26;
  var o = '<svg viewBox="0 0 680 270" role="img" aria-label="Graph of f of n equals 3n plus 2 and c times g of n equals 4n. They meet at n equals 2; from there on 4n stays above 3n plus 2, so n zero is 2." style="' + S + '">';
  o += t(340, 20, 'Big-O: from n₀ on, c·g(n) stays on top of f(n)', { anchor: 'middle', bold: true, size: 14 });
  o += '<rect x="' + (x0 + 2 / xm * w) + '" y="' + y0 + '" width="' + (w - 2 / xm * w) + '" height="' + h + '" fill="' + HI + '" opacity="0.45"/>';
  o += line(x0, y0 + h, x0 + w, y0 + h, 'var(--ink2)') + line(x0, y0, x0, y0 + h, 'var(--ink2)');
  for (var i = 0; i <= 6; i++) o += t(x0 + i / xm * w, y0 + h + 16, String(i), { anchor: 'middle', size: 11, fill: 'var(--ink2)' });
  o += poly(function (x) { return 3 * x + 2; }, x0, y0, w, h, xm, ym, '#2471a3') + poly(function (x) { return 4 * x; }, x0, y0, w, h, xm, ym, '#c0392b', true);
  o += line(x0 + 2 / xm * w, y0, x0 + 2 / xm * w, y0 + h, 'var(--ink)', 1.2, true) + t(x0 + 2 / xm * w, y0 + h + 32, 'n₀ = 2', { anchor: 'middle', bold: true, size: 13 });
  o += rect(530, 70, 18, 4, '#2471a3', 1, '#2471a3') + t(556, 76, 'f(n) = 3n + 2', { size: 13 }) + rect(530, 100, 18, 4, '#c0392b', 1, '#c0392b') + t(556, 106, 'c·g(n) = 4n', { size: 13 });
  o += t(530, 140, 'In the shaded part', { size: 12 }) + t(530, 158, '3n + 2 ≤ 4n,', { size: 12 }) + t(530, 176, 'so 3n + 2 = O(n)', { size: 12, bold: true }) + t(530, 194, 'with c = 4, n₀ = 2.', { size: 12 });
  return o + '</svg>';
})();

/* 4. Theta sandwich */
var thetaSvg = (function () {
  var x0 = 80, y0 = 40, w = 420, h = 170, xm = 8, ym = 40;
  var o = '<svg viewBox="0 0 680 255" role="img" aria-label="Theta notation: f of n equals 3n plus 2 lies between 3n below and 4n above from n zero equals 2 onward." style="' + S + '">';
  o += t(340, 20, 'Θ: f(n) is squeezed between c₁·g(n) and c₂·g(n)', { anchor: 'middle', bold: true, size: 14 });
  o += line(x0, y0 + h, x0 + w, y0 + h, 'var(--ink2)') + line(x0, y0, x0, y0 + h, 'var(--ink2)');
  for (var i = 0; i <= 8; i += 2) o += t(x0 + i / xm * w, y0 + h + 16, String(i), { anchor: 'middle', size: 11, fill: 'var(--ink2)' });
  o += poly(function (x) { return 4 * x; }, x0, y0, w, h, xm, ym, '#c0392b', true) + poly(function (x) { return 3 * x + 2; }, x0, y0, w, h, xm, ym, '#2471a3') + poly(function (x) { return 3 * x; }, x0, y0, w, h, xm, ym, '#1e8449', true);
  o += rect(530, 66, 18, 4, '#c0392b', 1, '#c0392b') + t(556, 72, 'c₂·g = 4n (upper, O)', { size: 12 }) + rect(530, 96, 18, 4, '#2471a3', 1, '#2471a3') + t(556, 102, 'f = 3n + 2', { size: 12 }) + rect(530, 126, 18, 4, '#1e8449', 1, '#1e8449') + t(556, 132, 'c₁·g = 3n (lower, Ω)', { size: 12 });
  o += t(340, 244, 'Both bounds hold from n₀ = 2, so 3n + 2 = Θ(n).', { anchor: 'middle', size: 12 });
  return o + '</svg>';
})();

/* 5. Recursion tree for T(n) = 2T(n/2) + n */
var treeSvg = (function () {
  var o = '<svg viewBox="0 0 680 300" role="img" aria-label="Recursion tree of T of n equals 2 T of n over 2 plus n. Level 0 has one node of cost n, level 1 two nodes of n over 2, level 2 four nodes of n over 4, down to n leaves of cost 1. Each level costs n and there are log n levels, so the total is n log n." style="' + S + '">';
  o += t(300, 20, 'Recursion tree: T(n) = 2T(n/2) + n', { anchor: 'middle', bold: true, size: 14 });
  var rows = [[1, 'n'], [2, 'n/2'], [4, 'n/4'], [8, 'n/8']], W = 520, x0 = 30;
  rows.forEach(function (r, d) {
    var y = 50 + d * 52, cw = W / r[0];
    for (var k = 0; k < r[0]; k++) { var cx = x0 + cw * k + cw / 2, bw = Math.min(76, cw - 8);
      o += rect(cx - bw / 2, y, bw, 26, d === 0 ? HI : 'var(--surface)', 5, 'var(--ink2)') + t(cx, y + 18, r[1], { anchor: 'middle', size: r[0] > 4 ? 11 : 12, bold: true });
      if (d < 3) { var ncw = W / (r[0] * 2); o += line(cx, y + 26, x0 + ncw * (2 * k) + ncw / 2, y + 52) + line(cx, y + 26, x0 + ncw * (2 * k + 1) + ncw / 2, y + 52); } }
    o += t(600, y + 18, '= n', { anchor: 'middle', size: 13, bold: true });
  });
  o += t(290, 258, '⋮   leaves: n nodes of size 1   ⋮', { anchor: 'middle', size: 12 }) + t(600, 258, '= n', { anchor: 'middle', size: 13, bold: true });
  o += t(600, 40, 'level cost', { anchor: 'middle', size: 11, fill: 'var(--ink2)' }) + t(340, 290, 'log₂ n levels × n per level → T(n) = Θ(n log n)', { anchor: 'middle', size: 13, bold: true });
  return o + '</svg>';
})();

/* 6. Master theorem decision */
var masterSvg = (function () {
  var o = '<svg viewBox="0 0 680 260" role="img" aria-label="Master theorem. For T of n equals a T of n over b plus f of n, compute n to the power log base b of a and compare it with f of n. If f is smaller, the answer is n to the log b a (case 1). If they are equal, multiply by log n (case 2). If f is larger, the answer is f of n (case 3)." style="' + S + '">';
  o += t(340, 20, 'Master theorem: T(n) = a·T(n/b) + f(n)', { anchor: 'middle', bold: true, size: 14 });
  o += rect(190, 36, 300, 46, HI, 8, 'var(--ink2)') + t(340, 56, 'Work out n^(log_b a)', { anchor: 'middle', bold: true }) + t(340, 74, 'and compare it with f(n)', { anchor: 'middle', size: 12 });
  var B = [[20, 'f(n) smaller', '(polynomially)', 'Case 1', 'T = Θ(n^(log_b a))', 'leaves win'], [245, 'f(n) the same', 'size', 'Case 2', 'T = Θ(n^(log_b a) · log n)', 'every level equal'], [470, 'f(n) larger', '(polynomially)', 'Case 3', 'T = Θ(f(n))', 'root wins']];
  B.forEach(function (b) { o += arrow(340, 82, b[0] + 95, 118) + rect(b[0], 120, 190, 112, 'var(--surface)', 8, 'var(--ink2)') + t(b[0] + 95, 142, b[1], { anchor: 'middle', bold: true }) + t(b[0] + 95, 158, b[2], { anchor: 'middle', size: 11, fill: 'var(--ink2)' }) + t(b[0] + 95, 182, b[3], { anchor: 'middle', size: 12, bold: true }) + t(b[0] + 95, 202, b[4], { anchor: 'middle', size: 12, mono: true }) + t(b[0] + 95, 222, b[5], { anchor: 'middle', size: 11, fill: 'var(--ink2)' }); });
  o += t(340, 252, 'Case 3 also needs the regularity condition a·f(n/b) ≤ c·f(n) for some c &lt; 1.', { anchor: 'middle', size: 12 });
  return o + '</svg>';
})();

/* 7. Amortized cost of a doubling array */
var ampSvg = (function () {
  var x0 = 60, y0 = 44, w = 540, h = 150, n = 17;
  var cost = []; var cap = 1, size = 0; for (var i = 1; i <= n; i++) { var c = 1; if (size === cap) { c += size; cap *= 2; } size++; cost.push(c); }
  var o = '<svg viewBox="0 0 680 270" role="img" aria-label="Cost of each of 17 insertions into an array that doubles when full. Most insertions cost 1; insertions 2, 3, 5, 9 and 17 cost 2, 3, 5, 9 and 17 because the array is copied. The average stays below 3." style="' + S + '">';
  o += t(340, 20, 'Doubling array: a few costly insertions, cheap on average', { anchor: 'middle', bold: true, size: 14 });
  o += line(x0, y0 + h, x0 + w, y0 + h, 'var(--ink2)');
  var bw = w / n;
  cost.forEach(function (c, k) { var bh = c / 17 * h; o += rect(x0 + k * bw + 3, y0 + h - bh, bw - 6, bh, c > 1 ? HI : 'var(--surface)', 2, 'var(--ink2)') + t(x0 + k * bw + bw / 2, y0 + h + 15, String(k + 1), { anchor: 'middle', size: 10, fill: 'var(--ink2)' }); if (c > 1) o += t(x0 + k * bw + bw / 2, y0 + h - bh - 4, String(c), { anchor: 'middle', size: 11, bold: true }); });
  o += t(x0 + w / 2, y0 + h + 32, 'insertion number', { anchor: 'middle', size: 12 });
  o += t(340, 250, '17 insertions cost 17 + 31 copies = 48, about 2.8 each: amortized O(1).', { anchor: 'middle', size: 12, bold: true });
  return o + '</svg>';
})();

BEA.reg.lesson({
  id: 'cs-alg-analysis', kind: 'full', exams: ['STET', 'TRE'], estMinutes: 420,
  title: 'Analysis of Algorithms: Counting Steps, Growth of Functions, Big-O, Omega and Theta, Best and Worst Case, Recurrences and the Master Theorem',
  sources: [
    { label: 'Standard textbooks this chapter is aligned with (concepts, not copied text): Cormen, Leiserson, Rivest & Stein, Introduction to Algorithms (growth of functions, recurrences, the Master theorem, amortized analysis); Horowitz, Sahni & Rajasekaran, Fundamentals of Computer Algorithms (performance analysis, asymptotic notation); Levitin, Introduction to the Design and Analysis of Algorithms; NCERT Class 11 Computer Science, chapter on problem solving and the efficiency of algorithms.' },
    { label: 'Standard facts named in this chapter: the definitions of O, Ω, Θ, o and ω with constants c and n₀; the order 1 < log log n < log n < √n < n < n log n < n² < n³ < 2ⁿ < 3ⁿ < n! < nⁿ; the three cases of the Master theorem with the regularity condition, and its extension to f(n) = Θ(n^k logᵖ n); well-known recurrences (binary search, merge sort, Tower of Hanoi, Strassen). Every count, constant, case, value and limit is recomputed by the engine, not copied.' },
    { label: 'Syllabus: STET Computer Science (Paper II) and BPSC TRE Computer Science units on algorithms, and the project’s chapter list ALG.1 “Analysis of algorithms” (asymptotic notations Big-O, Omega, Theta; best, average and worst case; recurrence relations by substitution, recursion tree and the Master theorem). See docs/OFFICIAL_SYLLABUS_REGISTER.md.' },
    { label: 'Calculation engine: app/js/engines.js (E.loopCount, E.growthRank, E.growthCompare, E.findN0, E.master, E.recEval, E.runTime, E.maxN, E.crossover, E.linearAvg, E.dynArray). Every engine-tagged example is recomputed by tests/tests.html → “Analysis of algorithms chapter”.' }
  ],
  verifiedNote: 'Original explanations written for this platform. Every loop count, growth order, constant c and n₀, Master-theorem case and answer, value of a recurrence, recursion-tree level cost, running time, largest input size, crossover point, average number of comparisons and amortized cost in the worked examples is recomputed by the platform’s own engines. In this chapter log n means log to base 2 unless another base is written; inside O, Ω and Θ the base does not matter. Where textbooks differ (for example in how the Master theorem is stated), the chapter states which form it uses. No verified previous-year question on this topic is available in this project’s sources, so none is shown as a PYQ; the practice questions are AI-generated and labelled.',
  intro: {
    about: 'Two programs can solve the same problem and still differ by hours of running time. Analysis of algorithms is how we predict that difference on paper, before writing any code, by counting steps instead of timing a particular computer. You will learn to count the steps of loops, to compare how functions grow, to use the notations O, Ω and Θ correctly, to separate the best, worst and average case, and to solve the recurrences that recursive algorithms produce, by substitution, by drawing a recursion tree and with the Master theorem. The chapter ends with practical questions: how long an algorithm takes for a given n, and how large a problem it can handle in a second.',
    why: 'Almost every algorithm question in STET and TRE needs this chapter: “what is the complexity of this loop?”, “which function grows fastest?”, “f(n) = O(g(n)) is true when…”, “solve T(n) = 2T(n/2) + n”, “best case of linear search”. These are quick marks for anyone who knows the rules, and the same ideas come back in sorting, searching, data structures and graph algorithms.',
    outcomes: ['Explain what an algorithm is and why we count steps instead of measuring seconds', 'Count how many times single, nested, dependent and logarithmic loops run', 'Arrange functions in order of growth and simplify expressions to their dominant term', 'Prove f(n) = O(g(n)) by finding c and n₀, and show when no such pair exists', 'Use Ω, Θ, o and ω, and decide the relation between two functions with the limit test', 'Find the best, worst and average case of an algorithm, including the average of linear search', 'Find the space complexity of an algorithm and the amortized cost of a doubling array', 'Write the recurrence of a recursive algorithm and solve it by substitution', 'Solve recurrences with a recursion tree', 'Apply all three cases of the Master theorem and its log extension', 'Handle recurrences outside the Master theorem', 'Estimate running time, the largest solvable n and the crossover point of two algorithms'],
    prereq: ['Powers and logarithms: 2¹⁰ = 1024, log₂ 1024 = 10, log(ab) = log a + log b', 'Sum of 1 + 2 + … + n = n(n + 1)/2 and of 1 + 2 + 4 + … + 2ᵏ = 2ᵏ⁺¹ − 1', 'Reading simple loops and recursive functions in C or Python (C.2, C.3, PY.1)']
  },
  topics: [
  { id: 'a1', title: '1. What an algorithm is and why we analyse it', level: 1, blocks: [
    { t: 'p', text: 'An **algorithm** is a finite sequence of clear steps that takes some **input** and produces the required **output**. The word comes from the name of the ninth-century mathematician al-Khwarizmi. A recipe, the method you learnt for long division, and the steps a GPS follows to find a route are all algorithms. A program is an algorithm written in a programming language for a computer.' },
    { t: 'table', title: 'Five properties every algorithm must have', head: ['Property', 'Meaning'], rows: [['Input', 'zero or more quantities are supplied from outside'], ['Output', 'at least one quantity is produced'], ['Definiteness', 'each step is clear and has only one meaning'], ['Finiteness', 'it stops after a finite number of steps for every input'], ['Effectiveness', 'each step is basic enough to be carried out exactly, in principle even with pencil and paper']] },
    { t: 'p', text: 'Once an algorithm is correct, the next question is how much it **costs**: how much **time** it takes and how much **memory** (space) it needs. We could run a program and time it with a stopwatch, but the answer would depend on the computer, the language, the compiler and even what else the machine was doing. Instead we count the number of **basic operations** (comparisons, additions, assignments) as a function of the **input size n**. This count, written T(n), is the same on every machine; a faster machine only multiplies it by a smaller constant.' },
    { t: 'p', text: 'The input size is whatever measure grows with the problem: the number of elements to sort or search, the number of digits in a number, the number of vertices and edges of a graph, the number of rows of a matrix. When we say an algorithm takes n² steps we mean that doubling the input roughly multiplies the work by four, whatever the hardware.' },
    { t: 'example', n: '1.1', level: 1, title: 'Counting the steps of a sum',
      engine: { fn: 'loopCount', args: [10, 'i=1; i<=n; i++'], expect: { count: 10 } },
      problem: 'An algorithm adds the n elements of an array: s = 0; for i = 1 to n: s = s + A[i]. How many times does the addition run for n = 10, and what is T(n) in general?',
      steps: ['The loop variable takes the values 1, 2, …, n, so the body runs n times: 10 times for n = 10.', 'Each run does one addition and one assignment; the loop itself does n + 1 comparisons and n increments.', 'Counting everything: T(n) = 1 (s = 0) + 1 (i = 1) + (n + 1) comparisons + n increments + 2n for the body = 4n + 3 basic steps.', 'Whatever the exact constants, T(n) grows in direct proportion to n.'],
      answer: '10 additions; T(n) = 4n + 3, which grows like n', verify: 'Doubling n doubles the work, as expected of a single loop ✓.' },
    { t: 'callout', kind: 'analogy', text: 'Comparing algorithms by timing them is like comparing two runners when one runs on a track and the other on sand. Counting steps is like counting how many strides each one needs for the same distance. The ground (the computer) changes the seconds, but not the number of strides.' },
    { t: 'p', text: 'Why care about growth rather than the exact count? Because for small inputs every reasonable algorithm is fast, and for large inputs the term that grows fastest decides everything. An algorithm with T(n) = 4n + 3 and one with T(n) = 100n are both “linear”: both double their work when n doubles. An algorithm with n² steps is in a different class: for n = 1,000,000 it needs a million million steps. This is why analysis keeps the **order of growth** and throws away constants and smaller terms.' },
    { t: 'callout', kind: 'warn', text: 'Do not confuse a program with an algorithm. The same algorithm (for example binary search) can be written in C, Python or Java; its step count and its complexity stay the same. A question that asks for the “complexity of an algorithm” wants the growth of its step count, not seconds.' },
    { t: 'p', text: 'We analyse algorithms for three practical reasons. First, to **choose** between two correct algorithms before writing either of them. Second, to **predict** whether a program will finish in time for the real input size, for example whether sorting a crore of records is feasible. Third, to **improve** an algorithm by finding the part that does most of the work. A teacher of Class 11 uses the same idea when comparing linear and binary search with a deck of numbered cards.' },
    { t: 'callout', kind: 'tip', text: 'In answers, always name the input size you use (“n = number of elements”) before giving the complexity. It earns marks in descriptive questions and avoids confusion when there are two sizes, such as the n vertices and e edges of a graph.' },
    { t: 'hinglish', text: 'Algorithm = finite, clear steps jo input se output deta hai (input, output, definiteness, finiteness, effectiveness). Analysis mein seconds nahi, basic steps count karte hain as a function of n, kyunki seconds machine pe depend karte hain. Sabse tez badhne wala term hi decide karta hai.' },
    { t: 'check', id: 'a1c', q: { type: 'mcq', q: 'Which property says that an algorithm must stop after a finite number of steps?', options: ['Definiteness', 'Finiteness', 'Effectiveness', 'Output'], answer: 1, explain: 'Finiteness: it must terminate for every input.' } }
  ] },
  { id: 'a2', title: '2. Counting how many times loops run', level: 1, blocks: [
    { t: 'p', text: 'Most of the time an algorithm spends is inside its loops, so the first skill is to count loop iterations exactly. Look at three things in every loop header: where the variable **starts**, how it **changes** (adding, multiplying, dividing) and when it **stops**. The number of iterations follows from these.' },
    { t: 'table', title: 'Common loop patterns', head: ['Loop', 'Runs', 'Order'], rows: [['for (i = 1; i <= n; i++)', 'n times', 'Θ(n)'], ['for (i = 1; i <= n; i += 2)', '⌈n/2⌉ times', 'Θ(n)'], ['for (i = 1; i <= n; i *= 2)', '⌊log₂ n⌋ + 1 times', 'Θ(log n)'], ['for (i = n; i > 0; i /= 2)', '⌊log₂ n⌋ + 1 times', 'Θ(log n)'], ['for (i = 1; i * i <= n; i++)', '⌊√n⌋ times', 'Θ(√n)'], ['two nested loops 1 … n', 'n² times', 'Θ(n²)'], ['inner j = 1 … i, outer i = 1 … n', 'n(n + 1)/2 times', 'Θ(n²)'], ['outer 1 … n, inner j *= 2 up to n', 'n(⌊log₂ n⌋ + 1) times', 'Θ(n log n)']] },
    { t: 'p', text: 'A loop that **adds** a constant to its variable runs about n ÷ step times: linear. A loop that **multiplies** (or divides) its variable by a constant runs about log n times, because after k rounds the variable is 2ᵏ, and 2ᵏ passes n when k passes log₂ n. A loop whose condition is i × i ≤ n stops when i passes √n.' },
    { t: 'example', n: '2.1', level: 1, title: 'A doubling loop',
      engine: { fn: 'loopCount', args: [16, 'i=1; i<=n; i*=2'], expect: { count: 5 } },
      problem: 'How many times does for (i = 1; i <= n; i *= 2) run for n = 16? Give the general formula.',
      steps: ['i takes the values 1, 2, 4, 8, 16; the next value 32 fails the test.', 'That is 5 runs for n = 16.', 'In general i = 2⁰, 2¹, …, 2ᵏ with 2ᵏ ≤ n, so k = ⌊log₂ n⌋ and the count is ⌊log₂ n⌋ + 1.'],
      answer: '5 times; ⌊log₂ n⌋ + 1 = Θ(log n)', verify: 'log₂ 16 = 4, and 4 + 1 = 5 ✓.' },
    { t: 'example', n: '2.2', level: 1, title: 'A dependent inner loop',
      engine: { fn: 'loopCount', args: [10, 'i=1; i<=n; i++', 'j=1; j<=i; j++'], expect: { count: 55 } },
      problem: 'for (i = 1; i <= n; i++) for (j = 1; j <= i; j++) count++; Find the final count for n = 10 and the order of growth.',
      steps: ['For a fixed i the inner loop runs i times.', 'Total = 1 + 2 + … + n = n(n + 1)/2.', 'For n = 10: 10 × 11 ÷ 2 = 55.', 'n(n + 1)/2 = n²/2 + n/2, whose dominant term is n²/2, so the order is Θ(n²).'],
      answer: '55; Θ(n²)', verify: 'The triangle is about half of the 10 × 10 square of 100 ✓.' },
    { t: 'svg', title: 'Why a dependent loop is still quadratic', svg: triSvg, caption: 'The inner loop runs 1, 2, …, n times. The total, a triangle, is half of an n × n square.' },
    { t: 'example', n: '2.3', level: 2, title: 'Linear outer loop, logarithmic inner loop',
      engine: { fn: 'loopCount', args: [8, 'i=1; i<=n; i++', 'j=1; j<=n; j*=2'], expect: { count: 32 } },
      problem: 'for (i = 1; i <= n; i++) for (j = 1; j <= n; j *= 2) work(); How many calls to work() for n = 8?',
      steps: ['The inner loop does not depend on i: j = 1, 2, 4, 8, which is ⌊log₂ 8⌋ + 1 = 4 runs.', 'The outer loop runs 8 times.', 'Total = 8 × 4 = 32.', 'In general n(⌊log₂ n⌋ + 1) = Θ(n log n).'],
      answer: '32 calls; Θ(n log n)', verify: '8 × (3 + 1) = 32 ✓.' },
    { t: 'example', n: '2.4', level: 2, title: 'A halving loop and a square-root loop',
      engine: { fn: 'loopCount', args: [100, 'i=1; i*i<=n; i++'], expect: { count: 10 } },
      problem: 'Count the runs of (a) for (i = n; i > 0; i /= 2) for n = 16 with integer division, and (b) for (i = 1; i * i <= n; i++) for n = 100.',
      steps: ['(a) i = 16, 8, 4, 2, 1, then 0 stops the loop: 5 runs, ⌊log₂ n⌋ + 1 = Θ(log n).', '(b) i = 1, 2, …, 10 satisfy i² ≤ 100; i = 11 gives 121: 10 runs.', 'In general (b) runs ⌊√n⌋ times = Θ(√n).'],
      answer: '(a) 5 times, Θ(log n); (b) 10 times, Θ(√n)', verify: '√100 = 10 ✓.' },
    { t: 'example', n: '2.5', level: 3, title: 'A trap: doubling outer loop with a dependent inner loop',
      engine: { fn: 'loopCount', args: [8, 'i=1; i<=n; i*=2', 'j=1; j<=i; j++'], expect: { count: 15 } },
      problem: 'for (i = 1; i <= n; i *= 2) for (j = 1; j <= i; j++) work(); How many calls for n = 8, and what is the order?',
      steps: ['The outer loop takes i = 1, 2, 4, 8.', 'The inner loop runs i times for each: 1 + 2 + 4 + 8 = 15.', 'In general 1 + 2 + 4 + … + 2ᵏ = 2ᵏ⁺¹ − 1 with 2ᵏ ≤ n, which is less than 2n.', 'So the total is Θ(n), not Θ(n log n).'],
      answer: '15 calls; Θ(n)', verify: '2⁴ − 1 = 15 ✓ and 15 < 2 × 8.' },
    { t: 'callout', kind: 'analogy', text: 'A doubling loop is like folding a sheet of paper in half again and again: after only about 10 folds the stack is more than 1000 sheets thick. A counter that doubles each time reaches n after only about log₂ n steps.' },
    { t: 'callout', kind: 'warn', text: 'Do not multiply the outer and inner counts when the inner loop depends on the outer variable. Add the inner counts for each value of the outer variable instead, as in Examples 2.2 and 2.5. Multiplying works only when the inner loop is independent, as in Example 2.3.' },
    { t: 'p', text: 'Sequential blocks **add** and nested blocks **multiply**. A loop of n steps followed by a separate double loop of n² steps costs n + n², which is Θ(n²): the larger part wins. An if–else is counted by its more expensive branch when we want the worst case. A function call costs whatever the function’s own body costs, so analyse the called function first.' },
    { t: 'hinglish', text: 'Loop count: i++ wala loop n baar (linear), i *= 2 ya i /= 2 wala log n baar, i*i <= n wala √n baar. Nested independent loops multiply hote hain; agar inner loop outer variable pe depend kare to har i ke liye count jodo (1 + 2 + … + n = n(n+1)/2).' },
    { t: 'check', id: 'a2c', q: { type: 'mcq', q: 'for (i = 1; i < n; i = i * 3) runs about:', options: ['n/3 times', 'log₃ n times', '√n times', 'n times'], answer: 1, explain: 'Multiplying by 3 each time reaches n after about log₃ n steps.' } }
  ] },
  { id: 'a3', title: '3. Growth of functions and their order', level: 1, blocks: [
    { t: 'p', text: 'To compare algorithms we compare how their step counts **grow** as n becomes large. Some functions grow so slowly that they hardly change (log n), some grow in step with n, and some explode (2ⁿ, n!). For large inputs the class of growth matters far more than any constant in front of it.' },
    { t: 'svg', title: 'The common growth classes', svg: growthSvg, caption: 'Even for n up to 10, 2ⁿ and n² leave the others behind; for large n the gap becomes enormous.' },
    { t: 'table', title: 'Values for three input sizes (log to base 2)', head: ['f(n)', 'n = 10', 'n = 100', 'n = 1000'], rows: [['log n', '3.32', '6.64', '9.97'], ['n', '10', '100', '1000'], ['n log n', '33.2', '664', '9966'], ['n²', '100', '10,000', '10⁶'], ['n³', '1000', '10⁶', '10⁹'], ['2ⁿ', '1024', '≈ 1.27 × 10³⁰', '≈ 1.07 × 10³⁰¹'], ['n!', '3,628,800', '≈ 9.33 × 10¹⁵⁷', 'far larger']] },
    { t: 'formula', name: 'The order of growth to remember', html: '1 &lt; log log n &lt; log n &lt; √n &lt; n &lt; n log n &lt; n² &lt; n³ &lt; 2ⁿ &lt; 3ⁿ &lt; n! &lt; nⁿ', vars: [['constant', '1 (does not grow)'], ['logarithmic', 'log n'], ['polynomial', 'nᵏ for a fixed k'], ['exponential', 'aⁿ for a fixed a > 1'], ['factorial', 'n!']] },
    { t: 'p', text: 'Four rules let you simplify any step count to its order. (1) **Drop constant factors**: 5n² and n² grow alike. (2) **Keep only the dominant term**: n² + 100n + 7 behaves like n². (3) **The base of a logarithm does not matter**: log₁₀ n = log₂ n ÷ log₂ 10, which is only a constant factor. (4) **Any positive power of n beats any power of log n, and any exponential beats any power of n**: n^0.1 eventually passes (log n)¹⁰⁰, and 1.01ⁿ eventually passes n¹⁰⁰.' },
    { t: 'example', n: '3.1', level: 1, title: 'Arrange in increasing order of growth',
      engine: { fn: 'growthRank', args: ['n^3, 2^n, n log n, sqrt n, n!, log n, n^2'], expect: { text: 'log n < sqrt n < n log n < n^2 < n^3 < 2^n < n!' } },
      problem: 'Arrange n³, 2ⁿ, n log n, √n, n!, log n and n² in increasing order of growth.',
      steps: ['Logarithms first: log n.', 'Then powers of n by their exponent: √n = n^0.5, then n log n (between n¹ and n^1.x), then n², n³.', 'Then the exponential 2ⁿ, and finally n!, which grows faster than any fixed aⁿ.'],
      answer: 'log n < √n < n log n < n² < n³ < 2ⁿ < n!', verify: 'At n = 100 the values are 6.6, 10, 664, 10⁴, 10⁶, 1.3 × 10³⁰ and 9.3 × 10¹⁵⁷, in the same order ✓.' },
    { t: 'example', n: '3.2', level: 2, title: 'Exponentials with different bases',
      engine: { fn: 'growthRank', args: ['n^1.5, n log^2 n, 4^n, n^n, 2^n'], expect: { text: 'n log^2 n < n^1.5 < 2^n < 4^n < n^n' } },
      problem: 'Order n^1.5, n (log n)², 4ⁿ, nⁿ and 2ⁿ.',
      steps: ['n (log n)² = n × (log n)², and (log n)² grows slower than n^0.5, so n (log n)² < n^1.5.', 'Different exponential bases are different classes: 4ⁿ = 2ⁿ × 2ⁿ, so 4ⁿ grows much faster than 2ⁿ.', 'nⁿ = n × n × … × n is larger than n! = 1 × 2 × … × n and than any aⁿ.'],
      answer: 'n (log n)² < n^1.5 < 2ⁿ < 4ⁿ < nⁿ', verify: '4ⁿ ÷ 2ⁿ = 2ⁿ grows without limit, so 4ⁿ is not O(2ⁿ) ✓.' },
    { t: 'callout', kind: 'analogy', text: 'Think of growth classes as vehicles on an endless road: a cycle (log n), a car (n), a train (n²) and a rocket (2ⁿ). A car with a slow start (a large constant) may stay behind a cycle for the first few metres, but over a long enough road the order of the vehicles is fixed. Constants only decide who is ahead at the start.' },
    { t: 'callout', kind: 'warn', text: 'Constants in an exponent are not ignorable. 2ⁿ⁺¹ = 2 × 2ⁿ is Θ(2ⁿ), but 2²ⁿ = 4ⁿ is not Θ(2ⁿ). Similarly log(n²) = 2 log n = Θ(log n), but (log n)² is a different, larger class.' },
    { t: 'p', text: 'A few results are worth knowing by heart because they appear in questions about sorting and searching. log(n!) = Θ(n log n), from Stirling’s approximation; this is why no comparison sort can beat n log n. The harmonic sum 1 + 1/2 + 1/3 + … + 1/n = Θ(log n). The sum 1 + 2 + … + n = Θ(n²), the sum 1² + 2² + … + n² = Θ(n³), and the geometric sum 1 + 2 + 4 + … + 2ᵏ = 2ᵏ⁺¹ − 1 is dominated by its last term.' },
    { t: 'callout', kind: 'tip', text: 'When two functions are hard to compare, take logarithms of both. For example log(n^(log n)) = (log n)², while log(2ⁿ) = n, so n^(log n) grows slower than 2ⁿ. For n! versus 2ⁿ: log(n!) ≈ n log n is larger than n, so n! wins.' },
    { t: 'hinglish', text: 'Order yaad rakho: 1 < log log n < log n < √n < n < n log n < n² < n³ < 2ⁿ < 3ⁿ < n! < nⁿ. Constant aur chhote terms hata do, log ka base matter nahi karta. Lekin exponent ke andar ka constant matter karta hai: 4ⁿ, 2ⁿ se bada class hai.' },
    { t: 'check', id: 'a3c', q: { type: 'mcq', q: 'Which grows fastest for large n?', options: ['n¹⁰', '(1.1)ⁿ', 'n log n', '100 n²'], answer: 1, explain: 'Any exponential with base greater than 1 eventually beats any polynomial.' } }
  ] },
  { id: 'a4', title: '4. Big-O notation: the upper bound', level: 2, blocks: [
    { t: 'p', text: 'Big-O makes “grows no faster than” precise. We write **f(n) = O(g(n))** if there are positive constants **c** and **n₀** such that **f(n) ≤ c·g(n) for every n ≥ n₀**. In words: from some point on, f is never more than a constant multiple of g. The constants c and n₀ are witnesses: to prove a Big-O statement you only have to find one pair that works.' },
    { t: 'formula', name: 'Definition of Big-O', html: 'f(n) = O(g(n)) ⇔ there exist c &gt; 0 and n₀ ≥ 1 such that 0 ≤ f(n) ≤ c·g(n) for all n ≥ n₀', vars: [['c', 'any fixed positive constant you choose'], ['n₀', 'the point from which the inequality must always hold'], ['g(n)', 'the simpler comparison function, such as n or n²']] },
    { t: 'svg', title: 'The picture behind Big-O', svg: bigOSvg, caption: 'Before n₀ the order of the two curves can be anything; from n₀ on, c·g(n) must stay on top.' },
    { t: 'example', n: '4.1', level: 1, title: '3n + 2 = O(n)',
      engine: { fn: 'findN0', args: [[2, 3], 4, 1], expect: { holds: true, n0: 2 } },
      problem: 'Show that 3n + 2 = O(n) by finding c and n₀.',
      steps: ['Try c = 4: we need 3n + 2 ≤ 4n, that is 2 ≤ n.', 'This is true for every n ≥ 2, so n₀ = 2.', 'At n = 1 it fails (5 > 4), which is why n₀ cannot be 1 with c = 4.'],
      answer: 'c = 4, n₀ = 2', verify: 'n = 2: 8 ≤ 8; n = 10: 32 ≤ 40 ✓.' },
    { t: 'example', n: '4.2', level: 2, title: '10n² + 4n + 2 = O(n²)',
      engine: { fn: 'findN0', args: [[2, 4, 10], 11, 2], expect: { holds: true, n0: 5 } },
      problem: 'Find n₀ for c = 11 in 10n² + 4n + 2 ≤ 11n². Then give a choice of c that works from n₀ = 1.',
      steps: ['10n² + 4n + 2 ≤ 11n² ⇔ n² − 4n − 2 ≥ 0.', 'n = 4: 16 − 16 − 2 = −2 (fails); n = 5: 25 − 20 − 2 = 3 (holds), and it keeps holding as n grows.', 'So with c = 11, n₀ = 5.', 'For n ≥ 1, 4n ≤ 4n² and 2 ≤ 2n², so 10n² + 4n + 2 ≤ 16n²: c = 16, n₀ = 1 also works.'],
      answer: 'c = 11, n₀ = 5 (or c = 16, n₀ = 1)', verify: 'n = 5: 272 ≤ 275 ✓.' },
    { t: 'example', n: '4.3', level: 2, title: 'Adding up all the coefficients',
      engine: { fn: 'findN0', args: [[2, 4, 10], 16, 2], expect: { holds: true, n0: 1 } },
      problem: 'Check that c = 16 (the sum 10 + 4 + 2) works from n₀ = 1 for f(n) = 10n² + 4n + 2.',
      steps: ['16n² − (10n² + 4n + 2) = 6n² − 4n − 2.', 'At n = 1 it equals 0, so the inequality holds with equality.', 'For larger n the n² term dominates, so it stays non-negative.'],
      answer: 'Yes: n₀ = 1', verify: 'Summing the coefficients always gives a valid c from n₀ = 1 for a polynomial with positive coefficients ✓.' },
    { t: 'example', n: '4.4', level: 3, title: 'Proving that something is NOT Big-O',
      engine: { fn: 'findN0', args: [[6, 0, 0, 5], 100, 2], expect: { holds: false } },
      problem: 'Is 5n³ + 6 = O(n²)?',
      steps: ['Suppose 5n³ + 6 ≤ c·n² for all n ≥ n₀.', 'Divide by n²: 5n + 6/n² ≤ c.', 'The left side grows without limit, so no constant c can stay above it.', 'Hence no pair (c, n₀) exists. Even c = 100 fails from n = 20 on.'],
      answer: 'No: 5n³ + 6 ≠ O(n²)', verify: 'n = 20: 5 × 8000 + 6 = 40,006 > 100 × 400 = 40,000 ✓.' },
    { t: 'callout', kind: 'analogy', text: 'Big-O is like a speed limit sign that a car must obey after a certain milestone. Before the milestone (n₀) the car may go faster; after it, its speed must stay under the limit (c·g(n)) for the rest of the journey. You prove the car is “legal” by pointing to one milestone and one limit that work.' },
    { t: 'callout', kind: 'warn', text: 'Big-O is only an upper bound, and it need not be tight. 3n + 2 = O(n) is true, but so is 3n + 2 = O(n²) and 3n + 2 = O(2ⁿ). Exam options often include such loose bounds as correct statements. The “=” sign here means “belongs to the set”, so never write O(n) = 3n + 2.' },
    { t: 'p', text: 'Useful properties of Big-O: if f = O(g) and g = O(h) then f = O(h) (transitivity); O(f) + O(g) = O(max(f, g)), which is why sequential blocks add up to the larger one; and O(f) × O(g) = O(f × g), which is why nested loops multiply. A polynomial of degree d, a_d nᵈ + … + a₀ with a_d > 0, is O(nᵈ) and O(nᵏ) for every k ≥ d, but not O(nᵏ) for k < d.' },
    { t: 'callout', kind: 'tip', text: 'To prove f = O(g) quickly for a polynomial, add the absolute values of the coefficients and take that sum as c with n₀ = 1. To disprove, divide f by g and show the result grows without limit.' },
    { t: 'hinglish', text: 'Big-O = upper bound: f(n) ≤ c·g(n) jab n ≥ n₀. Prove karne ke liye ek c aur ek n₀ dhoondho (3n + 2 ≤ 4n, n ≥ 2). Disprove: f/g ko dekho, agar bina limit badhta hai to koi c kaam nahi karega. Big-O tight hona zaroori nahi.' },
    { t: 'check', id: 'a4c', q: { type: 'mcq', q: 'Which is FALSE?', options: ['n² + n = O(n²)', '2n + 7 = O(n²)', 'n³ = O(n²)', 'log n = O(n)'], answer: 2, explain: 'n³ ÷ n² = n grows without limit, so no constant c works.' } }
  ] },
  { id: 'a5', title: '5. Omega, Theta, little-o and little-omega', level: 2, blocks: [
    { t: 'p', text: 'Big-O gives a ceiling. Two more notations complete the picture. **Big-Omega**: f(n) = Ω(g(n)) if there are c > 0 and n₀ with **f(n) ≥ c·g(n)** for all n ≥ n₀; it is a floor, a lower bound. **Big-Theta**: f(n) = Θ(g(n)) if there are c₁, c₂ > 0 and n₀ with **c₁·g(n) ≤ f(n) ≤ c₂·g(n)** for all n ≥ n₀; it is a tight bound, both O and Ω at once.' },
    { t: 'table', title: 'The five asymptotic notations', head: ['Notation', 'Read as', 'Meaning', 'Like'], rows: [['f = O(g)', 'big-O', 'f grows no faster than g', 'f ≤ g'], ['f = Ω(g)', 'big-Omega', 'f grows at least as fast as g', 'f ≥ g'], ['f = Θ(g)', 'big-Theta', 'f and g grow at the same rate', 'f = g'], ['f = o(g)', 'little-o', 'f grows strictly slower than g', 'f &lt; g'], ['f = ω(g)', 'little-omega', 'f grows strictly faster than g', 'f &gt; g']] },
    { t: 'svg', title: 'Theta as a sandwich', svg: thetaSvg, caption: 'f(n) = 3n + 2 lies between 3n and 4n from n₀ = 2, so it is Θ(n).' },
    { t: 'example', n: '5.1', level: 1, title: '3n + 2 = Ω(n), so it is Θ(n)',
      engine: { fn: 'findN0', args: [[2, 3], 3, 1, 'omega'], expect: { holds: true, n0: 1 } },
      problem: 'Show 3n + 2 = Ω(n). Combine with Example 4.1 to conclude Θ(n).',
      steps: ['Take c = 3: 3n + 2 ≥ 3n is true for every n ≥ 1, so n₀ = 1.', 'From Example 4.1, 3n + 2 ≤ 4n for n ≥ 2.', 'For n ≥ 2 both hold: 3n ≤ 3n + 2 ≤ 4n, so c₁ = 3, c₂ = 4, n₀ = 2.'],
      answer: '3n + 2 = Θ(n) with c₁ = 3, c₂ = 4, n₀ = 2', verify: 'n = 5: 15 ≤ 17 ≤ 20 ✓.' },
    { t: 'example', n: '5.2', level: 3, title: 'n²/2 − 3n = Θ(n²)',
      engine: { fn: 'findN0', args: [[0, -3, 0.5], 1 / 14, 2, 'omega'], expect: { holds: true, n0: 7 } },
      problem: 'Show that n²/2 − 3n = Θ(n²) with c₂ = 1/2 and c₁ = 1/14. Find n₀.',
      steps: ['Upper: n²/2 − 3n ≤ n²/2 for all n ≥ 1.', 'Lower: n²/2 − 3n ≥ n²/14 ⇔ (1/2 − 1/14)n² ≥ 3n ⇔ (3/7)n ≥ 3 ⇔ n ≥ 7.', 'Both hold for n ≥ 7, so n₀ = 7.'],
      answer: 'c₁ = 1/14, c₂ = 1/2, n₀ = 7', verify: 'n = 7: 24.5 − 21 = 3.5 = 49/14 ✓ (equality at the boundary).' },
    { t: 'formula', name: 'The limit test', html: 'Let L = lim (n → ∞) f(n) ÷ g(n). &nbsp; L = 0 ⇒ f = o(g) (so f = O(g), not Θ). &nbsp; 0 &lt; L &lt; ∞ ⇒ f = Θ(g). &nbsp; L = ∞ ⇒ f = ω(g) (so f = Ω(g), not Θ).', vars: [['L', 'the limit of the ratio, if it exists'], ['L’Hôpital', 'differentiate top and bottom when both go to infinity']] },
    { t: 'example', n: '5.3', level: 2, title: 'Compare n log n with n^1.1',
      engine: { fn: 'growthCompare', args: ['n log n', 'n^1.1'], expect: { cmp: -1 } },
      problem: 'Is n log n = O(n^1.1)? Is it Θ(n^1.1)?',
      steps: ['Ratio: (n log n) ÷ n^1.1 = log n ÷ n^0.1.', 'Any positive power of n beats any power of log n, so the ratio tends to 0.', 'L = 0 ⇒ n log n = o(n^1.1): it is O(n^1.1) but not Θ(n^1.1).'],
      answer: 'n log n = O(n^1.1), but not Θ', verify: 'log₂ n stays above n^0.1 until about n = 2⁵⁹ (about 6 × 10¹⁷), yet the limit of the ratio is still 0 ✓.' },
    { t: 'example', n: '5.4', level: 2, title: 'Compare √n with (log n)³',
      engine: { fn: 'growthCompare', args: ['n^0.5', 'log^3 n'], expect: { cmp: 1 } },
      problem: 'Which grows faster, √n or (log n)³?',
      steps: ['Ratio √n ÷ (log n)³: a positive power of n over a power of log n.', 'The ratio tends to infinity, so √n = ω((log n)³).', 'For small n the order can look opposite: at n = 1024, √n = 32 while (log n)³ = 1000.'],
      answer: '√n grows faster: √n = ω((log n)³)', verify: 'At n = 2⁶⁴, √n = 2³² ≈ 4.3 × 10⁹ and (log n)³ = 262,144 ✓.' },
    { t: 'p', text: 'Properties: all five notations are **transitive** (f = O(g), g = O(h) ⇒ f = O(h)). O, Ω and Θ are **reflexive** (f = Θ(f)). Θ is **symmetric** (f = Θ(g) ⇔ g = Θ(f)). O and Ω are **transpose symmetric**: f = O(g) ⇔ g = Ω(f); likewise f = o(g) ⇔ g = ω(f). Finally, f = Θ(g) exactly when f = O(g) and f = Ω(g) together.' },
    { t: 'callout', kind: 'analogy', text: 'Think of a train ticket priced “between ₹300 and ₹400”. ₹400 is an upper bound (O), ₹300 a lower bound (Ω), and saying “about ₹350, give or take a fixed amount” is a tight description (Θ). Saying “under ₹10,000” is still true, just not useful; that is a loose Big-O.' },
    { t: 'callout', kind: 'warn', text: 'Little-o is strict: n = o(n²) is true, but n = o(n) is false (the ratio is 1, not 0). Likewise 2n = Θ(n) but 2n ≠ o(n). Questions often test exactly this difference between O and o.' },
    { t: 'hinglish', text: 'Ω = lower bound (f ≥ c·g), Θ = dono taraf se tight (c₁g ≤ f ≤ c₂g), o = strictly chhota, ω = strictly bada. Limit test: f/g → 0 to o, constant to Θ, ∞ to ω. f = O(g) ka matlab g = Ω(f).' },
    { t: 'check', id: 'a5c', q: { type: 'mcq', q: 'If lim f(n)/g(n) = 5 as n → ∞, then:', options: ['f = o(g)', 'f = Θ(g)', 'f = ω(g)', 'no conclusion'], answer: 1, explain: 'A finite positive limit means the same growth rate.' } }
  ] },
  { id: 'a6', title: '6. Best, worst and average case', level: 1, blocks: [
    { t: 'p', text: 'For many algorithms the number of steps depends not only on the size n but on the **particular input**. Linear search finishes at once if the key is the first element and checks all n elements if it is the last or absent. So we describe three cases. The **best case** is the minimum number of steps over all inputs of size n. The **worst case** is the maximum. The **average case** is the expected number of steps when the inputs follow some probability distribution, usually “every input equally likely”.' },
    { t: 'table', title: 'Cases of some well-known algorithms', head: ['Algorithm', 'Best', 'Average', 'Worst'], rows: [['Linear search', 'Θ(1)', 'Θ(n)', 'Θ(n)'], ['Binary search', 'Θ(1)', 'Θ(log n)', 'Θ(log n)'], ['Insertion sort', 'Θ(n) (already sorted)', 'Θ(n²)', 'Θ(n²) (reverse sorted)'], ['Bubble sort with a swap flag', 'Θ(n)', 'Θ(n²)', 'Θ(n²)'], ['Selection sort', 'Θ(n²)', 'Θ(n²)', 'Θ(n²)'], ['Merge sort', 'Θ(n log n)', 'Θ(n log n)', 'Θ(n log n)'], ['Quick sort', 'Θ(n log n)', 'Θ(n log n)', 'Θ(n²)']] },
    { t: 'p', text: 'The worst case is the one usually quoted, for three reasons: it is a **guarantee** (the algorithm never does worse), the worst case happens often in practice (searching for an item that is absent), and the average case is often close to the worst anyway. The average case needs an assumption about the inputs, so it is harder to compute and only as good as that assumption.' },
    { t: 'example', n: '6.1', level: 1, title: 'Average comparisons of linear search',
      engine: { fn: 'linearAvg', args: [100], expect: { successful: 50.5, unsuccessful: 100 } },
      problem: 'An array has 100 distinct elements and the key is present, equally likely at each position. Find the average number of comparisons. How many for an absent key?',
      steps: ['If the key is at position i, linear search makes i comparisons.', 'Average = (1 + 2 + … + n) ÷ n = (n + 1)/2 = 101 ÷ 2 = 50.5.', 'An absent key is compared with all n elements: 100 comparisons.'],
      answer: '50.5 comparisons (present); 100 (absent)', verify: 'Both are Θ(n): the average is only a constant factor below the worst ✓.' },
    { t: 'example', n: '6.2', level: 2, title: 'When the key may be missing',
      engine: { fn: 'linearAvg', args: [100, 0.5], expect: { average: 75.25 } },
      problem: 'Same array, but the key is present with probability 1/2 (and then equally likely anywhere). Find the expected number of comparisons.',
      steps: ['Present (probability q = 0.5): (n + 1)/2 = 50.5 comparisons.', 'Absent (probability 0.5): n = 100 comparisons.', 'Expected = 0.5 × 50.5 + 0.5 × 100 = 75.25.'],
      answer: '75.25 comparisons', verify: 'General formula q(n + 1)/2 + (1 − q)n; with q = 1 it gives 50.5 ✓.' },
    { t: 'example', n: '6.3', level: 2, title: 'Insertion sort: best and worst inputs',
      engine: { fn: 'sortTrace', args: [[5, 4, 3, 2, 1], 'insertion'], expect: { comparisons: 10 } },
      problem: 'Count the comparisons insertion sort makes on [1, 2, 3, 4, 5] and on [5, 4, 3, 2, 1].',
      steps: ['Sorted input: each new element is compared once with its left neighbour and stays: n − 1 = 4 comparisons. Best case Θ(n).', 'Reverse input: the i-th new element is compared with all i elements before it: 1 + 2 + 3 + 4 = 10 = n(n − 1)/2. Worst case Θ(n²).', 'A random input needs about n²/4 comparisons on average, still Θ(n²).'],
      answer: '4 comparisons (sorted); 10 comparisons (reverse sorted)', verify: 'n(n − 1)/2 = 5 × 4 ÷ 2 = 10 ✓.' },
    { t: 'callout', kind: 'analogy', text: 'Looking for a friend’s name in a class register is a linear search. On a lucky day the name is at the top (best case), on an unlucky day at the bottom or not there at all (worst case), and over a whole term you look about halfway down on average. A teacher planning the time for roll call plans for the unlucky day.' },
    { t: 'callout', kind: 'warn', text: 'Cases and notations are different ideas. “Best case” is about which input; “Ω” is about a lower bound on a function. You can state an O bound for the best case (insertion sort’s best case is O(n)) and an Ω bound for the worst case (its worst case is Ω(n²)). Do not equate best case with Ω and worst case with O.' },
    { t: 'p', text: 'The size n must stay fixed when we talk about cases. “The best case of linear search is n = 1” is wrong: n is the size, and for every size the best case is finding the key in the first position. Also note that some algorithms have no difference between cases: selection sort always makes n(n − 1)/2 comparisons, whatever the order of the input, and merge sort always does Θ(n log n) work.' },
    { t: 'callout', kind: 'tip', text: 'For an average-case question, write the expected value as a sum: Σ (probability of a case) × (steps in that case). For uniform positions, the sum 1 + 2 + … + n over n gives (n + 1)/2 every time.' },
    { t: 'hinglish', text: 'Best case = sabse kam steps, worst case = sabse zyada, average = expected steps (sab inputs barabar likely). Linear search: best 1, worst n, average (n + 1)/2. Worst case isliye bolte hain kyunki woh guarantee hai. Case aur notation alag cheezein hain.' },
    { t: 'check', id: 'a6c', q: { type: 'mcq', q: 'The best case of insertion sort occurs when the input is:', options: ['reverse sorted', 'already sorted', 'all elements equal to 0 only', 'random'], answer: 1, explain: 'Each element is compared once and does not move: n − 1 comparisons.' } }
  ] },
  { id: 'a7', title: '7. Space complexity and amortized analysis', level: 2, blocks: [
    { t: 'p', text: '**Space complexity** is the amount of memory an algorithm needs as a function of n. It has a **fixed part** (the code, simple variables and constants, independent of n) and a **variable part** that depends on the input: arrays it creates, and the **recursion stack**. Usually we report the **auxiliary space**, the extra memory beyond the input itself.' },
    { t: 'table', title: 'Auxiliary space of some algorithms', head: ['Algorithm', 'Extra space', 'Why'], rows: [['Linear search, bubble, insertion, selection sort', 'O(1)', 'a few variables only'], ['Merge sort (arrays)', 'O(n)', 'temporary array for merging'], ['Quick sort', 'O(log n) average, O(n) worst', 'recursion stack depth'], ['Recursive binary search', 'O(log n)', 'one stack frame per halving'], ['Iterative binary search', 'O(1)', 'no recursion'], ['Recursive factorial of n', 'O(n)', 'n frames on the stack at the deepest point'], ['Counting sort with key range k', 'O(n + k)', 'count array and output array']] },
    { t: 'p', text: 'For a recursive algorithm the stack space equals the **maximum depth** of the recursion times the size of one frame, not the total number of calls. A recursive Fibonacci makes an exponential number of calls but is never more than n calls deep, so it uses O(n) stack space. There is often a **time–space trade-off**: storing results (memoisation, hash tables, lookup tables) uses more memory to save time.' },
    { t: 'p', text: '**Amortized analysis** finds the average cost per operation over a whole **sequence** of operations, in the worst case. It is used when most operations are cheap but a few are expensive. Unlike average-case analysis, it needs no probability: it is a guaranteed total divided by the number of operations. The classic example is an array that **doubles** its capacity when it is full, like a Python list or a C++ vector.' },
    { t: 'svg', title: 'Costs of insertions into a doubling array', svg: ampSvg, caption: 'Copying happens only when the size reaches a power of two, so its total is less than 2n.' },
    { t: 'example', n: '7.1', level: 2, title: 'Amortized cost of 16 insertions',
      engine: { fn: 'dynArray', args: [16], expect: { copies: 15, total: 31, amortized: 1.9375 } },
      problem: 'An array starts with capacity 1 and doubles whenever it is full. Each insertion costs 1 and copying each existing element costs 1. Find the total and amortized cost of 16 insertions.',
      steps: ['The array is full and doubles before insertions 2, 3, 5 and 9, copying 1, 2, 4 and 8 elements.', 'Copies = 1 + 2 + 4 + 8 = 15.', 'Total = 16 insertions + 15 copies = 31.', 'Amortized = 31 ÷ 16 = 1.9375 per insertion.'],
      answer: 'Total 31; amortized ≈ 1.94 per insertion, which is O(1)', verify: 'Copies 2⁴ − 1 = 15 < 16 ✓.' },
    { t: 'example', n: '7.2', level: 3, title: 'Just after a doubling',
      engine: { fn: 'dynArray', args: [17], expect: { copies: 31, total: 48, amortized: 2.823529412 } },
      problem: 'Repeat for 17 insertions. Show that the amortized cost stays below 3.',
      steps: ['The 17th insertion finds the array full at 16, so 16 more copies: 15 + 16 = 31 copies.', 'Total = 17 + 31 = 48; amortized = 48 ÷ 17 ≈ 2.82.', 'In general copies = 1 + 2 + … + 2ᵏ < 2n, so total < 3n and the amortized cost is less than 3 = O(1).'],
      answer: 'Total 48; amortized ≈ 2.82 (< 3)', verify: '31 < 2 × 17 = 34 ✓.' },
    { t: 'callout', kind: 'analogy', text: 'Amortized cost is like the monthly cost of a ₹12,000 phone used for two years: one big payment, but ₹500 a month when spread over the whole period. The doubling array pays a big copy now and then, but spread over all insertions each one costs only a small constant.' },
    { t: 'callout', kind: 'warn', text: 'If the array grew by a fixed amount (say 10 more places) instead of doubling, the copies would add up to about n²/20, and the amortized cost per insertion would be Θ(n), not O(1). Doubling (or any constant factor above 1) is what keeps it constant.' },
    { t: 'p', text: 'Textbooks describe three methods of amortized analysis. The **aggregate** method adds up the total cost of n operations and divides by n, as in the examples above. The **accounting** method charges each cheap operation a little extra (say 3 instead of 1) and saves the difference as credit to pay for the expensive ones later. The **potential** method stores that credit as a “potential energy” of the data structure. All three give the same answer for the doubling array: O(1) per insertion.' },
    { t: 'callout', kind: 'tip', text: 'For recursion, draw the deepest chain of calls to find the space, and the whole tree of calls to find the time. Binary search: depth log n, calls log n. Fibonacci: depth n, calls about 2ⁿ.' },
    { t: 'hinglish', text: 'Space complexity = extra memory (auxiliary), recursion ka stack bhi count hota hai (depth × frame). Amortized = poore sequence ka total ÷ operations, bina probability ke. Doubling array: kabhi kabhi copy mehenga, par average O(1) per insert.' },
    { t: 'check', id: 'a7c', q: { type: 'mcq', q: 'The auxiliary space of recursive binary search on n elements is:', options: ['O(1)', 'O(log n)', 'O(n)', 'O(n log n)'], answer: 1, explain: 'The recursion is at most about log₂ n calls deep.' } }
  ] },
  { id: 'a8', title: '8. Recurrence relations and the substitution method', level: 2, blocks: [
    { t: 'p', text: 'A recursive algorithm calls itself on smaller inputs, so its running time T(n) is naturally written in terms of T of smaller values. Such an equation, together with a **base case**, is a **recurrence relation**. To write one, look at the code and ask: how many recursive calls are made, on inputs of what size, and how much work is done outside the calls?' },
    { t: 'table', title: 'Recurrences of familiar algorithms', head: ['Algorithm', 'Recurrence', 'Solution'], rows: [['Factorial, linear recursion', 'T(n) = T(n − 1) + c', 'Θ(n)'], ['Binary search', 'T(n) = T(n/2) + c', 'Θ(log n)'], ['Merge sort', 'T(n) = 2T(n/2) + cn', 'Θ(n log n)'], ['Quick sort, worst case', 'T(n) = T(n − 1) + cn', 'Θ(n²)'], ['Selection sort written recursively', 'T(n) = T(n − 1) + cn', 'Θ(n²)'], ['Tower of Hanoi', 'T(n) = 2T(n − 1) + 1', '2ⁿ − 1 moves, Θ(2ⁿ)'], ['Naive Fibonacci', 'T(n) = T(n − 1) + T(n − 2) + c', 'Θ(φⁿ), φ ≈ 1.618'], ['Tree traversal (balanced)', 'T(n) = 2T(n/2) + c', 'Θ(n)']] },
    { t: 'p', text: 'The **substitution method** has two forms. In **back substitution** (also called the iteration method) you expand the recurrence again and again until a pattern appears, then sum it. In the **guess-and-verify** form you guess the answer and prove it by mathematical induction. Back substitution is the one most used in exams.' },
    { t: 'example', n: '8.1', level: 1, title: 'T(n) = T(n − 1) + n by back substitution',
      engine: { fn: 'recEval', args: [{ form: 'sub', a: 1, d: 1, f: 'n', base: 1, n: 100 }], expect: { value: 5050 } },
      problem: 'Solve T(n) = T(n − 1) + n with T(1) = 1. Check your formula at n = 100.',
      steps: ['T(n) = T(n − 1) + n = T(n − 2) + (n − 1) + n = T(n − 3) + (n − 2) + (n − 1) + n.', 'After k steps: T(n) = T(n − k) + (n − k + 1) + … + n.', 'Stop at n − k = 1: T(n) = T(1) + 2 + 3 + … + n = 1 + 2 + … + n = n(n + 1)/2.', 'n = 100: 100 × 101 ÷ 2 = 5050. Order: Θ(n²).'],
      answer: 'T(n) = n(n + 1)/2 = Θ(n²); T(100) = 5050', verify: 'Computing the recurrence directly up to 100 also gives 5050 ✓.' },
    { t: 'example', n: '8.2', level: 2, title: 'Tower of Hanoi',
      engine: { fn: 'recEval', args: [{ form: 'sub', a: 2, d: 1, f: '1', base: 1, n: 10 }], expect: { value: 1023 } },
      problem: 'Moving n discs takes T(n) = 2T(n − 1) + 1 moves, T(1) = 1. Solve it and find T(10).',
      steps: ['T(n) = 2T(n − 1) + 1 = 2[2T(n − 2) + 1] + 1 = 4T(n − 2) + 2 + 1.', '= 8T(n − 3) + 4 + 2 + 1; after k steps 2ᵏT(n − k) + (2ᵏ − 1).', 'At n − k = 1: 2ⁿ⁻¹ × 1 + 2ⁿ⁻¹ − 1 = 2ⁿ − 1.', 'T(10) = 1024 − 1 = 1023. Order Θ(2ⁿ).'],
      answer: 'T(n) = 2ⁿ − 1; 1023 moves for 10 discs', verify: 'T(2) = 3 and T(3) = 7 match 2ⁿ − 1 ✓.' },
    { t: 'example', n: '8.3', level: 2, title: 'Binary search: T(n) = T(n/2) + 1',
      engine: { fn: 'recEval', args: [{ form: 'div', a: 1, b: 2, f: '1', base: 1, n: 1024 }], expect: { value: 11 } },
      problem: 'Solve T(n) = T(n/2) + 1, T(1) = 1, for n a power of 2, and find T(1024).',
      steps: ['T(n) = T(n/2) + 1 = T(n/4) + 2 = T(n/8) + 3; after k steps T(n/2ᵏ) + k.', 'Stop when n/2ᵏ = 1, that is k = log₂ n.', 'T(n) = T(1) + log₂ n = log₂ n + 1.', 'T(1024) = 10 + 1 = 11. Order Θ(log n).'],
      answer: 'T(n) = log₂ n + 1; T(1024) = 11', verify: 'This equals the worst-case number of comparisons of binary search on 1024 elements ✓.' },
    { t: 'example', n: '8.4', level: 3, title: 'Guess and verify by induction',
      problem: 'Prove that T(n) = 2T(n/2) + n with T(1) = 1 satisfies T(n) = n log₂ n + n for n a power of 2.',
      steps: ['Base: n = 1: 1 × 0 + 1 = 1 = T(1) ✓.', 'Assume it holds for n/2: T(n/2) = (n/2) log₂(n/2) + n/2.', 'Then T(n) = 2[(n/2)(log₂ n − 1) + n/2] + n = n log₂ n − n + n + n = n log₂ n + n ✓.', 'So T(n) = n log₂ n + n = Θ(n log n).'],
      answer: 'T(n) = n log₂ n + n', verify: 'n = 16: 16 × 4 + 16 = 80, the same as computing the recurrence (Example 9.1) ✓.' },
    { t: 'callout', kind: 'analogy', text: 'Back substitution is like unrolling a roll of cloth to count its folds: you pull out one turn after another until you see that every turn is the same, then you multiply. The base case is the end of the roll, where you stop.' },
    { t: 'callout', kind: 'warn', text: 'Always state the base case, and check it in your final formula. Many wrong answers come from stopping the expansion at T(0) when the base case is T(1), which shifts the sum by one term. For order-of-growth answers the shift does not matter, but for exact values it does.' },
    { t: 'callout', kind: 'tip', text: 'Two sums finish almost every back substitution: 1 + 2 + … + n = n(n + 1)/2 and 1 + 2 + 4 + … + 2ᵏ = 2ᵏ⁺¹ − 1. Write them at the top of your rough sheet before you start.' },
    { t: 'hinglish', text: 'Recurrence = T(n) ko chhote T se likhna + base case. Back substitution: baar baar expand karo, pattern dekho, base case tak jodo. T(n) = T(n−1) + n → n(n+1)/2; Hanoi 2T(n−1)+1 → 2ⁿ − 1; T(n/2) + 1 → log n + 1.' },
    { t: 'check', id: 'a8c', q: { type: 'mcq', q: 'T(n) = T(n − 1) + 1 with T(1) = 1 solves to:', options: ['log n', 'n', 'n²', '2ⁿ'], answer: 1, explain: 'Each step adds 1, from T(1) = 1 up to T(n) = n.' } }
  ] },
  { id: 'a9', title: '9. The recursion tree method', level: 2, blocks: [
    { t: 'p', text: 'A **recursion tree** draws every call of a recursive algorithm as a node, labelled with the work done in that call outside its own recursive calls. The root is the first call, its children are the calls it makes, and so on down to the base cases (the leaves). The total running time is the sum of all the labels, and it is easiest to add them **level by level**.' },
    { t: 'steps', title: 'Method: solve T(n) = a·T(n/b) + f(n) with a tree', items: ['Level i has aⁱ nodes, each working on a problem of size n/bⁱ.', 'The cost of level i is aⁱ × f(n/bⁱ).', 'The tree has log_b n levels above the leaves.', 'The leaves: a^(log_b n) = n^(log_b a) of them, each costing T(1).', 'Add the level costs. If they are equal, multiply one level by the number of levels. If they shrink geometrically, the root dominates. If they grow geometrically, the leaves dominate.'] },
    { t: 'svg', title: 'Merge sort’s recursion tree', svg: treeSvg, caption: 'Every level does n work in total, and there are log₂ n levels, so the total is n log n.' },
    { t: 'example', n: '9.1', level: 2, title: 'T(n) = 2T(n/2) + n',
      engine: { fn: 'recEval', args: [{ form: 'div', a: 2, b: 2, f: 'n', base: 1, n: 16 }], expect: { value: 80, height: 4 } },
      problem: 'Use a recursion tree to solve T(n) = 2T(n/2) + n, T(1) = 1. Check the total at n = 16.',
      steps: ['Level 0: one node of size n, cost n. Level 1: two nodes of n/2, cost 2 × n/2 = n. Level 2: four nodes of n/4, cost n.', 'Every level costs n, and there are log₂ n levels above the leaves.', 'The leaves: n nodes of cost 1, total n.', 'T(n) = n log₂ n + n. For n = 16: 16 × 4 + 16 = 80.'],
      answer: 'T(n) = n log₂ n + n = Θ(n log n); T(16) = 80', verify: 'The tree for n = 16 has 4 levels above the leaves (16, 8, 4, 2), each costing 16 ✓.' },
    { t: 'example', n: '9.2', level: 3, title: 'Level costs that grow: T(n) = 8T(n/2) + n²',
      engine: { fn: 'recEval', args: [{ form: 'div', a: 8, b: 2, f: 'n^2', base: 1, n: 8 }], expect: { value: 960 } },
      problem: 'Draw the levels of T(n) = 8T(n/2) + n², T(1) = 1, for n = 8 and find T(8). Which part of the tree dominates?',
      steps: ['Level 0: 1 node of size 8: 64. Level 1: 8 nodes of size 4: 8 × 16 = 128. Level 2: 64 nodes of size 2: 64 × 4 = 256.', 'Leaves: 8³ = 512 nodes of cost 1: 512.', 'Total 64 + 128 + 256 + 512 = 960.', 'Each level doubles the previous one, so the leaves dominate: T(n) = Θ(n^(log₂ 8)) = Θ(n³).'],
      answer: 'T(8) = 960; Θ(n³), the leaves dominate', verify: 'The exact solution 2n³ − n² gives 1024 − 64 = 960 ✓.' },
    { t: 'example', n: '9.3', level: 3, title: 'Level costs that shrink: T(n) = 3T(n/4) + n²',
      engine: { fn: 'recEval', args: [{ form: 'div', a: 3, b: 4, f: 'n^2', base: 1, n: 64 }], expect: { value: 5035 } },
      problem: 'Solve T(n) = 3T(n/4) + n², T(1) = 1, with a tree, and find T(64).',
      steps: ['Level i: 3ⁱ nodes of size n/4ⁱ, cost 3ⁱ × n²/16ⁱ = (3/16)ⁱ n².', 'The level costs form a decreasing geometric series with ratio 3/16, so the total is at most n² × 1/(1 − 3/16) = (16/13) n².', 'n = 64: 4096 + 3 × 256 + 9 × 16 + 27 leaves × 1 = 4096 + 768 + 144 + 27 = 5035.', 'The root dominates: T(n) = Θ(n²).'],
      answer: 'T(64) = 5035; Θ(n²), the root dominates', verify: '5035 is just below (16/13) × 4096 ≈ 5041 ✓.' },
    { t: 'p', text: 'Trees also handle **unequal splits**, where the Master theorem cannot be used directly. For T(n) = T(n/3) + T(2n/3) + n, every full level still costs n (the sizes n/3 and 2n/3 add up to n). The shortest path to a leaf has log₃ n levels and the longest log_(3/2) n, so the total lies between n log₃ n and n log_(3/2) n, both of which are Θ(n log n).' },
    { t: 'callout', kind: 'analogy', text: 'A recursion tree is like a family tree of a company’s work orders. The managing director passes the job to two managers, each passes half of it to two supervisors, and so on down to the workers. To find the total effort, you add up what each layer of the company does, layer by layer, instead of following one person at a time.' },
    { t: 'callout', kind: 'warn', text: 'Count the levels correctly: a problem that shrinks by b each time reaches size 1 after log_b n levels, not n/b levels. And do not forget the leaves: there are a^(log_b n) = n^(log_b a) of them, which can be the biggest part of the total, as in Example 9.2.' },
    { t: 'callout', kind: 'tip', text: 'Three shapes cover most exam questions: equal levels give (one level) × log n; shrinking levels give the root’s cost; growing levels give the number of leaves, n^(log_b a). These are exactly the three cases of the Master theorem in the next topic.' },
    { t: 'hinglish', text: 'Recursion tree: har call ek node, level by level cost jodo. Level i pe aⁱ nodes, size n/bⁱ. Har level barabar → level cost × log n (merge sort n log n). Level ghatte jaayen → root jeetta hai. Badhte jaayen → leaves (n^(log_b a)) jeetti hain.' },
    { t: 'check', id: 'a9c', q: { type: 'mcq', q: 'In the recursion tree of T(n) = 4T(n/2) + n, the number of leaves is about:', options: ['n', 'n log n', 'n²', '4ⁿ'], answer: 2, explain: 'a^(log_b n) = 4^(log₂ n) = n^(log₂ 4) = n².' } }
  ] },
  { id: 'a10', title: '10. The Master theorem', level: 3, blocks: [
    { t: 'p', text: 'The **Master theorem** solves, in one step, recurrences of the divide-and-conquer form **T(n) = a·T(n/b) + f(n)**, where **a ≥ 1** subproblems are made, each of size **n/b** with **b > 1**, and **f(n)** is the work of dividing and combining. It compares f(n) with the **critical function n^(log_b a)**, which counts the leaves of the recursion tree.' },
    { t: 'formula', name: 'Master theorem (the three cases)', html: 'Case 1: if f(n) = O(n^(log_b a − ε)) for some ε &gt; 0, then T(n) = Θ(n^(log_b a)).<br>Case 2: if f(n) = Θ(n^(log_b a)), then T(n) = Θ(n^(log_b a) · log n).<br>Case 3: if f(n) = Ω(n^(log_b a + ε)) for some ε &gt; 0, and a·f(n/b) ≤ c·f(n) for some c &lt; 1 and large n, then T(n) = Θ(f(n)).', vars: [['a', 'number of subproblems (a ≥ 1)'], ['b', 'factor by which the size shrinks (b > 1)'], ['f(n)', 'work outside the recursive calls'], ['n^(log_b a)', 'the critical function (number of leaves)'], ['ε', 'a positive amount: “polynomially” smaller or larger']] },
    { t: 'svg', title: 'Choosing the case', svg: masterSvg, caption: 'Compare f(n) with n^(log_b a). Smaller: leaves win. Equal: multiply by log n. Larger: f(n) wins.' },
    { t: 'example', n: '10.1', level: 2, title: 'Case 1: T(n) = 9T(n/3) + n',
      engine: { fn: 'master', args: [9, 3, 1, 0], expect: { caseNo: 1, result: 'Θ(n^2)' } },
      problem: 'Solve T(n) = 9T(n/3) + n.',
      steps: ['a = 9, b = 3: n^(log₃ 9) = n².', 'f(n) = n = O(n^(2 − 1)): polynomially smaller.', 'Case 1: T(n) = Θ(n²).'],
      answer: 'Θ(n²)', verify: 'The leaves (n² of them) outweigh the root’s n ✓.' },
    { t: 'example', n: '10.2', level: 1, title: 'Case 2: merge sort and binary search',
      engine: { fn: 'master', args: [2, 2, 1, 0], expect: { caseNo: 2, result: 'Θ(n log n)' } },
      problem: 'Solve T(n) = 2T(n/2) + n and T(n) = T(n/2) + 1.',
      steps: ['Merge sort: a = 2, b = 2: n^(log₂ 2) = n; f(n) = n is the same → Case 2: Θ(n log n).', 'Binary search: a = 1, b = 2: n^(log₂ 1) = n⁰ = 1; f(n) = 1 is the same → Case 2: Θ(1 · log n) = Θ(log n).'],
      answer: 'Θ(n log n) and Θ(log n)', verify: 'Both agree with the substitution answers of Topic 8 ✓.' },
    { t: 'example', n: '10.3', level: 3, title: 'Case 3: T(n) = 3T(n/4) + n log n',
      engine: { fn: 'master', args: [3, 4, 1, 1], expect: { caseNo: 3, result: 'Θ(n log n)' } },
      problem: 'Solve T(n) = 3T(n/4) + n log n.',
      steps: ['n^(log₄ 3) ≈ n^0.793.', 'f(n) = n log n = Ω(n^(0.793 + ε)) with ε ≈ 0.2: polynomially larger.', 'Regularity: 3 (n/4) log(n/4) ≤ (3/4) n log n, so c = 3/4 &lt; 1 works.', 'Case 3: T(n) = Θ(n log n).'],
      answer: 'Θ(n log n)', verify: 'The root’s work dominates because each level does only 3/4 of the one above ✓.' },
    { t: 'example', n: '10.4', level: 2, title: 'Strassen and Karatsuba',
      engine: { fn: 'master', args: [7, 2, 2, 0], expect: { caseNo: 1, result: 'Θ(n^2.807)' } },
      problem: 'Strassen’s matrix multiplication satisfies T(n) = 7T(n/2) + n². Karatsuba’s multiplication of n-digit numbers satisfies T(n) = 3T(n/2) + n. Solve both.',
      steps: ['Strassen: n^(log₂ 7) ≈ n^2.807; f(n) = n² is polynomially smaller → Case 1: Θ(n^2.807), better than the n³ of the school method.', 'Karatsuba: n^(log₂ 3) ≈ n^1.585; f(n) = n is smaller → Case 1: Θ(n^1.585), better than the n² of long multiplication.'],
      answer: 'Θ(n^2.807) and Θ(n^1.585)', verify: 'log₂ 7 = 2.807 and log₂ 3 = 1.585 ✓.' },
    { t: 'example', n: '10.5', level: 3, title: 'Outside the basic theorem: T(n) = 2T(n/2) + n log n',
      engine: { fn: 'master', args: [2, 2, 1, 1], expect: { caseNo: 2, result: 'Θ(n log^2 n)', basic: false } },
      problem: 'Can the basic Master theorem solve T(n) = 2T(n/2) + n log n? What is the answer?',
      steps: ['n^(log₂ 2) = n and f(n) = n log n.', 'f is larger than n, but only by a log factor, not by a power n^ε, so Case 3 does not apply; it is not equal to n either, so Case 2 (basic form) does not apply.', 'The extended Case 2: if f(n) = Θ(n^(log_b a) logᵏ n) with k ≥ 0, then T(n) = Θ(n^(log_b a) logᵏ⁺¹ n).', 'Here k = 1: T(n) = Θ(n log² n).'],
      answer: 'Not by the basic theorem; Θ(n log² n) by the extended form', verify: 'A recursion tree gives n log n + n log(n/2) + … ≈ (n log² n)/2 ✓.' },
    { t: 'table', title: 'Quick results to remember', head: ['Recurrence', 'Case', 'Answer'], rows: [['T(n) = 2T(n/2) + 1', '1', 'Θ(n)'], ['T(n) = 4T(n/2) + n', '1', 'Θ(n²)'], ['T(n) = 4T(n/2) + n²', '2', 'Θ(n² log n)'], ['T(n) = 4T(n/2) + n³', '3', 'Θ(n³)'], ['T(n) = T(n/2) + n', '3', 'Θ(n)'], ['T(n) = T(2n/3) + 1', '2', 'Θ(log n)'], ['T(n) = 16T(n/4) + n', '1', 'Θ(n²)'], ['T(n) = 2T(n/2) + n/log n', 'extended', 'Θ(n log log n)']] },
    { t: 'callout', kind: 'analogy', text: 'The Master theorem is a tug of war between the root and the leaves. f(n) is the root’s team; n^(log_b a) is the leaves’ team. If one team is clearly stronger (by a power of n), it wins and decides the answer. If they are equally strong, the rope stays in the middle and every level pulls equally, which adds the extra log n.' },
    { t: 'callout', kind: 'warn', text: 'The theorem does not apply when a is not a constant ≥ 1 (T(n) = 2ⁿT(n/2) + n), when a &lt; 1 (T(n) = 0.5T(n/2) + n), when f(n) is negative, or when the subproblem sizes are not n/b (T(n) = T(n − 1) + n). Write “not applicable” and use another method.' },
    { t: 'callout', kind: 'tip', text: 'Exam routine: (1) write a, b and f(n); (2) compute n^(log_b a), using log₂ 3 ≈ 1.585 and log₂ 7 ≈ 2.807; (3) compare powers of n first, then the log factors; (4) for Case 3, check regularity in one line.' },
    { t: 'hinglish', text: 'Master theorem: T(n) = aT(n/b) + f(n). n^(log_b a) nikaalo aur f(n) se compare karo. f chhota → Θ(n^(log_b a)); barabar → usme log n lagao; bada (aur regularity) → Θ(f(n)). Sirf log factor ka fark ho to basic theorem nahi lagta, extended form lagao.' },
    { t: 'check', id: 'a10c', q: { type: 'mcq', q: 'T(n) = 4T(n/2) + n² solves to:', options: ['Θ(n²)', 'Θ(n² log n)', 'Θ(n³)', 'Θ(n log n)'], answer: 1, explain: 'n^(log₂ 4) = n² equals f(n): Case 2.' } }
  ] },
  { id: 'a11', title: '11. Recurrences outside the Master theorem', level: 3, blocks: [
    { t: 'p', text: 'Many recurrences do not have the n/b form. Three families cover most of what you will meet: **decreasing** recurrences T(n) = a·T(n − b) + f(n), recurrences that need a **change of variable** (such as T(√n)), and recurrences with **unequal** subproblem sizes.' },
    { t: 'formula', name: 'Decreasing (subtract-and-conquer) recurrences', html: 'T(n) = a·T(n − b) + f(n), f(n) = O(nᵏ): &nbsp; a &lt; 1 ⇒ O(nᵏ); &nbsp; a = 1 ⇒ O(nᵏ⁺¹); &nbsp; a &gt; 1 ⇒ O(nᵏ · a^(n/b))', vars: [['a', 'number of recursive calls'], ['b', 'how much the size decreases each call'], ['k', 'degree of the extra work']] },
    { t: 'example', n: '11.1', level: 2, title: 'Three calls on n − 1',
      engine: { fn: 'recEval', args: [{ form: 'sub', a: 3, d: 1, f: '0', base: 1, n: 5 }], expect: { value: 81 } },
      problem: 'A function makes three recursive calls on n − 1 and does constant work; count only the base calls with T(n) = 3T(n − 1), T(1) = 1. Find T(5) and the order.',
      steps: ['T(n) = 3T(n − 1) = 9T(n − 2) = … = 3ⁿ⁻¹ T(1).', 'T(5) = 3⁴ = 81.', 'With a = 3 > 1, b = 1, k = 0 the rule gives O(3ⁿ); here exactly 3ⁿ⁻¹ = Θ(3ⁿ).'],
      answer: 'T(5) = 81; Θ(3ⁿ)', verify: '3⁴ = 81 ✓.' },
    { t: 'example', n: '11.2', level: 2, title: 'One call on n − 1 with linear work',
      engine: { fn: 'recEval', args: [{ form: 'sub', a: 1, d: 1, f: 'n', base: 0, start: 0, n: 10 }], expect: { value: 55 } },
      problem: 'Worst-case quick sort: T(n) = T(n − 1) + n with T(0) = 0. Find T(10) and the order.',
      steps: ['a = 1, k = 1: the rule gives O(n²).', 'Exactly, T(n) = 1 + 2 + … + n = n(n + 1)/2.', 'T(10) = 55.'],
      answer: 'T(10) = 55; Θ(n²)', verify: '10 × 11 ÷ 2 = 55 ✓.' },
    { t: 'example', n: '11.3', level: 3, title: 'Change of variable: T(n) = 2T(√n) + log n',
      engine: { fn: 'master', args: [2, 2, 1, 0], expect: { result: 'Θ(n log n)' } },
      problem: 'Solve T(n) = 2T(√n) + log₂ n.',
      steps: ['Let n = 2ᵐ, so √n = 2^(m/2) and log₂ n = m.', 'Write S(m) = T(2ᵐ): S(m) = 2S(m/2) + m.', 'By the Master theorem (Case 2), S(m) = Θ(m log m).', 'Back to n: m = log n, so T(n) = Θ(log n · log log n).'],
      answer: 'Θ(log n · log log n)', verify: 'The engine solves S(m) = 2S(m/2) + m as Θ(m log m), written in its own letter as Θ(n log n) ✓.' },
    { t: 'example', n: '11.4', level: 3, title: 'Change of variable: T(n) = T(√n) + 1',
      engine: { fn: 'master', args: [1, 2, 0, 0], expect: { result: 'Θ(log n)' } },
      problem: 'Solve T(n) = T(√n) + 1.',
      steps: ['With n = 2ᵐ: S(m) = S(m/2) + 1.', 'S(m) = Θ(log m) (Case 2, like binary search).', 'Since m = log n, T(n) = Θ(log log n).'],
      answer: 'Θ(log log n)', verify: 'For n = 2¹⁶ = 65,536: √ gives 256, 16, 4, 2: about log₂ 16 = 4 steps ✓.' },
    { t: 'p', text: 'Some recurrences are best handled by recognising a known sum. T(n) = T(n − 1) + log n adds log 1 + log 2 + … + log n = log(n!), which is Θ(n log n). T(n) = T(n − 1) + 1/n adds the harmonic series, Θ(log n). T(n) = T(n/2) + n adds n + n/2 + n/4 + … < 2n, which is Θ(n). The **Fibonacci** recurrence T(n) = T(n − 1) + T(n − 2) + 1 lies between 2^(n/2) and 2ⁿ; its exact growth is Θ(φⁿ) with φ = (1 + √5)/2 ≈ 1.618.' },
    { t: 'callout', kind: 'analogy', text: 'A change of variable is like converting a distance given in kilometres into metres before using a formula written for metres. The problem does not change; only the unit does. Writing n = 2ᵐ turns square roots into halvings, which the Master theorem understands.' },
    { t: 'callout', kind: 'warn', text: 'The answer to a changed variable must be changed back. S(m) = Θ(m log m) is not the final answer to T(n) = 2T(√n) + log n; you must replace m by log n to get Θ(log n log log n).' },
    { t: 'callout', kind: 'tip', text: 'Decreasing recurrences: one call (a = 1) adds the terms up, so the answer is “sum of f”; several calls (a > 1) multiply, so the answer is exponential. That one observation answers most such questions.' },
    { t: 'hinglish', text: 'T(n − 1) wale recurrence: a = 1 ho to f ko jodo (T(n−1)+n → n²), a > 1 ho to exponential (2T(n−1)+1 → 2ⁿ). √n wale mein n = 2ᵐ rakho, Master lagao, phir m = log n wapas rakho. T(√n)+1 → log log n.' },
    { t: 'check', id: 'a11c', q: { type: 'mcq', q: 'T(n) = 2T(n − 1) + 1 is:', options: ['Θ(n)', 'Θ(n²)', 'Θ(n log n)', 'Θ(2ⁿ)'], answer: 3, explain: 'Two calls on n − 1 double the work each level: 2ⁿ − 1.' } }
  ] },
  { id: 'a12', title: '12. Complexity in practice: time, input size and crossover', level: 1, blocks: [
    { t: 'p', text: 'Complexity becomes concrete when you put numbers into it. A typical computer does roughly **10⁸ simple operations per second** (an often-used rule of thumb; real speed varies). If an algorithm needs f(n) operations, it takes about f(n) ÷ 10⁸ seconds. Turning this around tells you the **largest input** the algorithm can handle in a given time.' },
    { t: 'table', title: 'Largest n in one second at 10⁸ operations per second', head: ['Algorithm’s steps', 'Largest n', 'Typical algorithm'], rows: [['n', '10⁸', 'linear search, finding the maximum'], ['n log n', 'about 4.5 million', 'merge sort, heap sort'], ['n²', '10,000', 'bubble, insertion, selection sort'], ['n³', '464', 'naive matrix multiplication, Floyd–Warshall'], ['2ⁿ', '26', 'trying every subset'], ['n!', '11', 'trying every order (permutation)']] },
    { t: 'example', n: '12.1', level: 1, title: 'Largest n for n² in one second',
      engine: { fn: 'maxN', args: ['n^2', 1, 100000000], expect: { n: 10000 } },
      problem: 'An algorithm takes n² operations on a machine doing 10⁸ operations per second. What is the largest n it can finish in one second?',
      steps: ['We need n² ≤ 10⁸.', 'n ≤ √10⁸ = 10⁴.', 'n = 10,000 needs exactly 10⁸ operations; n = 10,001 needs 100,020,001, slightly too many.'],
      answer: 'n = 10,000', verify: '10,000² = 10⁸ ✓.' },
    { t: 'example', n: '12.2', level: 2, title: 'Exponential and factorial limits',
      engine: { fn: 'maxN', args: ['2^n', 1, 100000000], expect: { n: 26 } },
      problem: 'Find the largest n in one second (10⁸ operations) for 2ⁿ steps and for n! steps.',
      steps: ['2²⁶ = 67,108,864 ≤ 10⁸ but 2²⁷ = 134,217,728 > 10⁸, so n = 26.', '11! = 39,916,800 ≤ 10⁸ but 12! = 479,001,600 > 10⁸, so n = 11.', 'A machine 1000 times faster adds only about 10 to the 2ⁿ limit (2¹⁰ ≈ 1000) and 2 or 3 to the n! limit.'],
      answer: '26 for 2ⁿ; 11 for n!', verify: 'Faster hardware barely helps exponential algorithms; a better algorithm does ✓.' },
    { t: 'example', n: '12.3', level: 2, title: 'Sorting a million items',
      engine: { fn: 'runTime', args: ['n log n', 1000000, 100000000], expect: { seconds: 0.1993156857 } },
      problem: 'At 10⁸ operations per second, how long do an n log n sort and an n² sort take for n = 10⁶?',
      steps: ['n log₂ n = 10⁶ × 19.93 ≈ 1.99 × 10⁷ operations → about 0.2 seconds.', 'n² = 10¹² operations → 10⁴ seconds, nearly 2 hours 47 minutes.', 'The better algorithm is about 50,000 times faster here.'],
      answer: 'About 0.2 s versus about 2.8 hours', verify: '10¹² ÷ 10⁸ = 10,000 s ✓.' },
    { t: 'example', n: '12.4', level: 3, title: 'Crossover: insertion sort against merge sort',
      engine: { fn: 'crossover', args: ['8n^2', '64 n log n'], expect: { n0: 44 } },
      problem: 'On one machine insertion sort takes 8n² steps and merge sort 64 n log₂ n steps. For which n does insertion sort win?',
      steps: ['Insertion sort wins while 8n² ≤ 64 n log₂ n, that is n ≤ 8 log₂ n.', 'n = 43: 8 log₂ 43 ≈ 43.4 ≥ 43 (insertion sort still wins). n = 44: 8 log₂ 44 ≈ 43.7 &lt; 44.', 'From n = 44 on, 8n² is larger for good.'],
      answer: 'Insertion sort wins for n ≤ 43; merge sort from n = 44', verify: 'This is why practical merge sorts switch to insertion sort for small pieces ✓.' },
    { t: 'example', n: '12.5', level: 2, title: 'When does 2ⁿ overtake n³?',
      engine: { fn: 'crossover', args: ['2^n', 'n^3', 100], expect: { n0: 10 } },
      problem: 'Find the n from which 2ⁿ stays above n³.',
      steps: ['n = 9: 2⁹ = 512 &lt; 729 = 9³.', 'n = 10: 2¹⁰ = 1024 > 1000 = 10³.', 'After that the ratio 2ⁿ/n³ keeps growing, so 2ⁿ stays above.'],
      answer: 'From n = 10', verify: 'For n = 2 to 9, n³ ≥ 2ⁿ; for n = 1, 2 > 1, which is why the crossover asks for “stays above” ✓.' },
    { t: 'callout', kind: 'analogy', text: 'Choosing an algorithm by its complexity is like choosing transport for a trip. For the market round the corner, walking (a simple n² sort) is fine and needs no planning. For a trip to Delhi, only the train (n log n) is sensible, however fast you walk. Complexity tells you which trips are the long ones.' },
    { t: 'callout', kind: 'warn', text: 'The 10⁸ operations per second figure is a rough rule of thumb, not a fact about any particular computer. Use it to compare orders of magnitude, and state it as an assumption in your answer.' },
    { t: 'p', text: 'Two quick ways to think about growth help in multiple-choice questions. **Doubling the input**: a linear algorithm takes twice as long, an n² algorithm four times, an n³ algorithm eight times, an n log n algorithm a little more than twice, and a 2ⁿ algorithm squares its time. **A faster machine**: with a machine k times faster, an n-step algorithm handles k times more data, an n² one √k times more, and a 2ⁿ one only log₂ k more items.' },
    { t: 'callout', kind: 'tip', text: 'If a question says “an algorithm took 2 seconds for n = 1000; how long for n = 2000?”, apply the ratio: linear 4 s, n² 8 s, n³ 16 s. No need to know the machine.' },
    { t: 'lab', lab: 'complexity', name: 'Complexity lab', text: 'Count loop iterations, order functions by growth, find c and n₀, apply the Master theorem, evaluate recurrences with their tree levels, and find running times, the largest n and crossover points.' },
    { t: 'hinglish', text: 'Rule of thumb: 10⁸ operations per second. 1 second mein n² ke liye n = 10⁴, n log n ke liye lagbhag 45 lakh, 2ⁿ ke liye 26, n! ke liye 11. Input double: n² mein 4 guna time, n³ mein 8 guna. Exponential algorithm ko tez machine kuch khaas nahi bachaati.' },
    { t: 'check', id: 'a12c', q: { type: 'mcq', q: 'An n² algorithm takes 3 s for n = 1000. About how long for n = 3000?', options: ['9 s', '27 s', '6 s', '81 s'], answer: 1, explain: 'Tripling n multiplies n² by 9: 3 × 9 = 27 s.' } }
  ] }
  ],
  exam: {
    prelims: ['Counting loop iterations: linear, doubling, halving, nested and dependent loops', 'Order of growth: 1 < log log n < log n < √n < n < n log n < n² < n³ < 2ⁿ < n! < nⁿ', 'Big-O, Ω, Θ definitions with c and n₀; little-o and little-ω', 'Best, average and worst case of linear search, insertion sort, quick sort', 'Space complexity; amortized cost of a growing array', 'Recurrences by substitution, recursion tree and the Master theorem', 'Standard recurrences: binary search, merge sort, Strassen, Karatsuba, Tower of Hanoi', 'Decreasing recurrences and change of variable (T(√n))', 'Largest n in given time; effect of doubling the input'],
    mains: [], pyqIds: [],
    note: 'No previous-year question text on this topic is available in this project’s verified sources, so none is shown as a PYQ. Asymptotic notations, best, average and worst case, and solving recurrences (substitution, recursion tree, Master theorem) are listed under analysis of algorithms in the STET and TRE Computer Science syllabi (as reported; see the Official syllabus register).'
  },
  summary: {
    points: ['Running time is counted in basic steps as a function T(n) of the input size n, ignoring the machine.', 'A loop that adds 1 runs about n times; one that doubles or halves runs about log₂ n times; nested loops multiply; a dependent inner loop is a sum (1 + 2 + … + n = n(n + 1)/2).', 'Keep the fastest-growing term and drop constants: 3n² + 5n + 2 = Θ(n²).', 'Growth order: 1 < log log n < log n < √n < n < n log n < n² < n³ < 2ⁿ < 3ⁿ < n! < nⁿ.', 'f = O(g): f ≤ c·g from some n₀ on (upper bound). f = Ω(g): lower bound. f = Θ(g): both.', 'Little-o and little-ω are strict: f/g → 0 or → ∞.', 'Best, average and worst case describe different inputs of the same size; O, Ω, Θ describe bounds on one function.', 'Linear search: best 1, average about n/2, worst n comparisons.', 'A doubling array costs O(1) amortized per insertion, because the total copying stays below 2n.', 'Substitution: expand the recurrence until a pattern appears, then reach the base case; prove guesses by induction.', 'Recursion tree: add the cost level by level; equal levels give (level cost) × log n.', 'Master theorem: compare f(n) with n^(log_b a); smaller → leaves win, equal → add log n, larger (with regularity) → f(n) wins.', 'Decreasing recurrences: one call sums f; several calls give exponential time.', 'Change of variable n = 2ᵐ turns T(√n) into S(m/2).', 'At 10⁸ steps per second, one second allows n ≈ 10⁸ (linear), 4.5 million (n log n), 10⁴ (n²), 26 (2ⁿ), 11 (n!).'],
    dates: [['1894', 'Big-O notation used by Paul Bachmann'], ['1962', 'Karatsuba multiplication published'], ['1969', 'Strassen’s matrix multiplication'], ['1976', 'Knuth’s article on Big Omega and Big Theta'], ['1980', 'Master theorem form given by Bentley, Haken and Saxe']],
    terms: [['T(n)', 'number of basic steps for input size n'], ['Asymptotic', 'about behaviour for large n'], ['Big-O', 'upper bound up to a constant'], ['Big-Ω', 'lower bound up to a constant'], ['Big-Θ', 'tight bound (both)'], ['n₀', 'point from which a bound holds'], ['Recurrence', 'T(n) defined through smaller T values'], ['Amortized cost', 'average cost per operation over a whole sequence'], ['Critical function', 'n^(log_b a) in the Master theorem'], ['Regularity condition', 'a·f(n/b) ≤ c·f(n), c &lt; 1, needed for Case 3'], ['In-place', 'uses O(1) extra space']],
    memory: ['Add 1 → n; double or halve → log n; nest → multiply.', 'Dependent inner loop → n(n + 1)/2.', 'O ≤, Ω ≥, Θ =; o &lt;, ω >.', 'Growth ladder: 1, log, √, n, n log n, n², n³, 2ⁿ, n!, nⁿ.', 'Master: leaves vs root; tie → × log n.', 'T(n−1)+n → n²; 2T(n−1)+1 → 2ⁿ.', 'T(√n)+1 → log log n.', '10⁸ per second: n² → 10⁴, 2ⁿ → 26, n! → 11.']
  },
  formulaSheet: [['Doubling or halving loop', '⌊log₂ n⌋ + 1 iterations'], ['Dependent nested loop', '1 + 2 + … + n = n(n + 1)/2'], ['Big-O', '0 ≤ f(n) ≤ c·g(n) for all n ≥ n₀'], ['Big-Ω', 'f(n) ≥ c·g(n) ≥ 0 for all n ≥ n₀'], ['Big-Θ', 'c₁g(n) ≤ f(n) ≤ c₂g(n) for all n ≥ n₀'], ['Limit test', 'lim f/g = 0 → o; constant > 0 → Θ; ∞ → ω'], ['Linear search average', '(n + 1)/2 if found, n if not'], ['Doubling array', 'total copies &lt; n, amortized O(1)'], ['Recursion tree level i', 'aⁱ · f(n/bⁱ); leaves n^(log_b a)'], ['Master theorem', 'T = aT(n/b) + f: compare f with n^(log_b a)'], ['Extended Case 2', 'f = Θ(n^(log_b a) logᵏ n), k ≥ 0 ⇒ Θ(n^(log_b a) logᵏ⁺¹ n)'], ['Decreasing', 'T = aT(n − b) + nᵏ: a = 1 ⇒ nᵏ⁺¹; a > 1 ⇒ nᵏ·a^(n/b)'], ['Running time', 'f(n) ÷ (operations per second)'], ['log values', 'log₂ 3 ≈ 1.585, log₂ 7 ≈ 2.807, log₂ 10⁶ ≈ 19.93']],
  practice: [
    { id: 'q1', type: 'mcq', difficulty: 'E', q: 'f(n) = 3n² + 5n + 2 is:', options: ['O(n)', 'Θ(n²)', 'Θ(n³)', 'Θ(n log n)'], answer: 1, explain: 'Keep the highest-order term and drop the constant.', label: 'AI-generated practice' },
    { id: 'q2', type: 'mcq', difficulty: 'E', q: 'How many times does for (i = 1; i <= 64; i *= 2) run?', options: ['6', '7', '64', '32'], answer: 1, explain: 'i = 1, 2, 4, 8, 16, 32, 64: seven values (log₂ 64 + 1).', label: 'AI-generated practice', engine: { fn: 'loopCount', args: [64, 'i=1; i<=n; i*=2'], expect: { count: 7 } } },
    { id: 'q3', type: 'mcq', difficulty: 'M', q: 'for i = 1..20, for j = 1..i: the inner body runs how many times?', options: ['400', '210', '200', '190'], answer: 1, explain: '1 + 2 + … + 20 = 20 × 21 ÷ 2 = 210.', label: 'AI-generated practice', engine: { fn: 'loopCount', args: [20, 'i=1; i<=n; i++', 'j=1; j<=i; j++'], expect: { count: 210 } } },
    { id: 'q4', type: 'mcq', difficulty: 'M', q: 'for i = 1..10, for j = 1 to i − 1 (j &lt; i): inner runs:', options: ['55', '45', '100', '50'], answer: 1, explain: '0 + 1 + … + 9 = 45.', label: 'AI-generated practice', engine: { fn: 'loopCount', args: [10, 'i=1; i<=n; i++', 'j=1; j<i; j++'], expect: { count: 45 } } },
    { id: 'q5', type: 'mcq', difficulty: 'E', q: 'Three nested loops, each from 1 to n, with n = 5. The innermost statement runs:', options: ['15', '25', '125', '243'], answer: 2, explain: '5 × 5 × 5.', label: 'AI-generated practice', engine: { fn: 'loopCount', args: [5, 'i=1; i<=n; i++', 'j=1; j<=n; j++', 'k=1; k<=n; k++'], expect: { count: 125 } } },
    { id: 'q6', type: 'mcq', difficulty: 'M', q: 'for (i = n; i >= 1; i /= 2) with n = 32 runs:', options: ['5', '6', '16', '32'], answer: 1, explain: '32, 16, 8, 4, 2, 1: six times.', label: 'AI-generated practice', engine: { fn: 'loopCount', args: [32, 'i=n; i>=1; i/=2'], expect: { count: 6 } } },
    { id: 'q7', type: 'mcq', difficulty: 'M', q: 'Two nested doubling loops (i and j each 1, 2, 4, … ≤ n). The order is:', options: ['O(n)', 'O(log n)', 'O(log² n)', 'O(n log n)'], answer: 2, explain: 'log n × log n; for n = 16, 5 × 5 = 25.', label: 'AI-generated practice', engine: { fn: 'loopCount', args: [16, 'i=1; i<=n; i*=2', 'j=1; j<=n; j*=2'], expect: { count: 25 } } },
    { id: 'q8', type: 'mcq', difficulty: 'E', q: 'Which grows fastest?', options: ['n¹⁰⁰', '2ⁿ', 'n log n', 'n³'], answer: 1, explain: 'Any exponential with base > 1 beats any polynomial.', label: 'AI-generated practice', engine: { fn: 'growthCompare', args: ['2^n', 'n^100'], expect: { cmp: 1 } } },
    { id: 'q9', type: 'mcq', difficulty: 'M', q: 'Compare log² n and √n:', options: ['log² n grows faster', '√n grows faster', 'they are Θ of each other', 'cannot be compared'], answer: 1, explain: 'Any power of log grows slower than any positive power of n.', label: 'AI-generated practice', engine: { fn: 'growthCompare', args: ['log^2 n', 'sqrt n'], expect: { cmp: -1 } } },
    { id: 'q10', type: 'mcq', difficulty: 'E', q: 'Correct increasing order:', options: ['log n, n log n, n², 2ⁿ', 'n log n, log n, n², 2ⁿ', 'log n, n², n log n, 2ⁿ', '2ⁿ, n², n log n, log n'], answer: 0, explain: 'log n < n log n < n² < 2ⁿ.', label: 'AI-generated practice', engine: { fn: 'growthRank', args: ['n^2, n log n, 2^n, log n'], expect: { text: 'log n < n log n < n^2 < 2^n' } } },
    { id: 'q11', type: 'mcq', difficulty: 'E', q: 'f(n) = O(g(n)) means g is, up to a constant, an:', options: ['upper bound on f', 'lower bound on f', 'exact value of f', 'average of f'], answer: 0, explain: 'f ≤ c·g for large n.', label: 'AI-generated practice' },
    { id: 'q12', type: 'mcq', difficulty: 'M', q: 'To show 3n² + 5n + 1 ≤ 4n², the smallest n₀ is:', options: ['1', '5', '6', '10'], answer: 2, explain: 'n² − 5n − 1 ≥ 0 needs n ≥ 5.19, so n₀ = 6.', label: 'AI-generated practice', engine: { fn: 'findN0', args: [[1, 5, 3], 4, 2], expect: { n0: 6 } } },
    { id: 'q13', type: 'mcq', difficulty: 'M', q: '4n + 7 ≤ 5n holds from n₀ =', options: ['1', '4', '7', '8'], answer: 2, explain: '7 ≤ n.', label: 'AI-generated practice', engine: { fn: 'findN0', args: [[7, 4], 5, 1], expect: { n0: 7 } } },
    { id: 'q14', type: 'mcq', difficulty: 'M', q: 'Which is TRUE?', options: ['n² = O(n)', 'n = Ω(n²)', 'n log n = O(n²)', '2ⁿ = O(n³)'], answer: 2, explain: 'n log n grows no faster than n².', label: 'AI-generated practice' },
    { id: 'q15', type: 'mcq', difficulty: 'H', q: 'n² versus n² log n:', options: ['They grow at the same rate (Theta)', 'n² is little-o of n² log n', 'n² is little-omega of n² log n', 'n² is Big-Omega of n² log n'], answer: 1, explain: 'The ratio 1/log n → 0.', label: 'AI-generated practice', engine: { fn: 'growthCompare', args: ['n^2', 'n^2 log n'], expect: { cmp: -1 } } },
    { id: 'q16', type: 'mcq', difficulty: 'E', q: 'The best case of linear search makes how many comparisons?', options: ['0', '1', 'n/2', 'n'], answer: 1, explain: 'The key is in the first position.', label: 'AI-generated practice' },
    { id: 'q17', type: 'mcq', difficulty: 'M', q: 'Average comparisons of a successful linear search in 50 equally likely positions:', options: ['25', '25.5', '50', '26'], answer: 1, explain: '(n + 1)/2 = 51/2.', label: 'AI-generated practice', engine: { fn: 'linearAvg', args: [50], expect: { successful: 25.5 } } },
    { id: 'q18', type: 'mcq', difficulty: 'M', q: 'Worst case of insertion sort on n items:', options: ['Θ(n)', 'Θ(n log n)', 'Θ(n²)', 'Θ(2ⁿ)'], answer: 2, explain: 'Reverse order: 1 + 2 + … + (n − 1) comparisons.', label: 'AI-generated practice' },
    { id: 'q19', type: 'mcq', difficulty: 'M', q: 'A doubling array receives 32 insertions starting at capacity 1. Total element copies:', options: ['32', '31', '63', '16'], answer: 1, explain: '1 + 2 + 4 + 8 + 16 = 31.', label: 'AI-generated practice', engine: { fn: 'dynArray', args: [32], expect: { copies: 31 } } },
    { id: 'q20', type: 'mcq', difficulty: 'E', q: 'The amortized cost of appending to a doubling array is:', options: ['O(1)', 'O(log n)', 'O(n)', 'O(n²)'], answer: 0, explain: 'Total work below 3n for n appends.', label: 'AI-generated practice' },
    { id: 'q21', type: 'mcq', difficulty: 'E', q: 'T(n) = T(n/2) + 1 (binary search) is:', options: ['Θ(1)', 'Θ(log n)', 'Θ(n)', 'Θ(n log n)'], answer: 1, explain: 'Halving reaches 1 after log₂ n steps.', label: 'AI-generated practice', engine: { fn: 'master', args: [1, 2, 0, 0], expect: { result: 'Θ(log n)' } } },
    { id: 'q22', type: 'mcq', difficulty: 'E', q: 'T(n) = 2T(n/2) + n (merge sort) is:', options: ['Θ(n)', 'Θ(n log n)', 'Θ(n²)', 'Θ(log n)'], answer: 1, explain: 'Case 2 of the Master theorem.', label: 'AI-generated practice', engine: { fn: 'master', args: [2, 2, 1, 0], expect: { result: 'Θ(n log n)' } } },
    { id: 'q23', type: 'mcq', difficulty: 'M', q: 'T(n) = 4T(n/2) + n is:', options: ['Θ(n)', 'Θ(n log n)', 'Θ(n²)', 'Θ(n² log n)'], answer: 2, explain: 'n^(log₂ 4) = n² is larger than n: Case 1.', label: 'AI-generated practice', engine: { fn: 'master', args: [4, 2, 1, 0], expect: { caseNo: 1, result: 'Θ(n^2)' } } },
    { id: 'q24', type: 'mcq', difficulty: 'M', q: 'T(n) = 4T(n/2) + n³ is:', options: ['Θ(n²)', 'Θ(n³)', 'Θ(n³ log n)', 'Θ(n² log n)'], answer: 1, explain: 'f(n) = n³ dominates n²: Case 3.', label: 'AI-generated practice', engine: { fn: 'master', args: [4, 2, 3, 0], expect: { caseNo: 3, result: 'Θ(n^3)' } } },
    { id: 'q25', type: 'mcq', difficulty: 'M', q: 'T(n) = 8T(n/2) + n³ is:', options: ['Θ(n³)', 'Θ(n³ log n)', 'Θ(n⁴)', 'Θ(n²)'], answer: 1, explain: 'n^(log₂ 8) = n³ equals f: Case 2.', label: 'AI-generated practice', engine: { fn: 'master', args: [8, 2, 3, 0], expect: { caseNo: 2, result: 'Θ(n^3 log n)' } } },
    { id: 'q26', type: 'mcq', difficulty: 'H', q: 'T(n) = 2T(n/4) + √n is:', options: ['Θ(√n)', 'Θ(√n log n)', 'Θ(n)', 'Θ(log n)'], answer: 1, explain: 'n^(log₄ 2) = n^0.5 equals f: Case 2.', label: 'AI-generated practice', engine: { fn: 'master', args: [2, 4, 0.5, 0], expect: { caseNo: 2, result: 'Θ(n^0.5 log n)' } } },
    { id: 'q27', type: 'mcq', difficulty: 'M', q: 'T(n) = 2T(n/2) + 1 is:', options: ['Θ(log n)', 'Θ(n)', 'Θ(n log n)', 'Θ(1)'], answer: 1, explain: 'n^(log₂ 2) = n dominates 1: Case 1.', label: 'AI-generated practice', engine: { fn: 'master', args: [2, 2, 0, 0], expect: { caseNo: 1, result: 'Θ(n)' } } },
    { id: 'q28', type: 'mcq', difficulty: 'H', q: 'T(n) = 6T(n/2) + n² is:', options: ['Θ(n²)', 'Θ(n² log n)', 'Θ(n^2.585)', 'Θ(n³)'], answer: 2, explain: 'log₂ 6 ≈ 2.585 > 2: Case 1.', label: 'AI-generated practice', engine: { fn: 'master', args: [6, 2, 2, 0], expect: { caseNo: 1, result: 'Θ(n^2.585)' } } },
    { id: 'q29', type: 'mcq', difficulty: 'H', q: 'T(n) = 2T(n/2) + n/log n is:', options: ['Θ(n)', 'Θ(n log n)', 'Θ(n log log n)', 'Master theorem gives Θ(n/log n)'], answer: 2, explain: 'Extended Case 2 with k = −1 gives n log log n; the basic theorem does not apply.', label: 'AI-generated practice', engine: { fn: 'master', args: [2, 2, 1, -1], expect: { result: 'Θ(n log log n)', basic: false } } },
    { id: 'q30', type: 'mcq', difficulty: 'M', q: 'With T(1) = 1, T(n) = 4T(n/2) + n gives T(16) =', options: ['256', '496', '480', '512'], answer: 1, explain: 'Levels 16 + 32 + 64 + 128 + leaves 256 = 496.', label: 'AI-generated practice', engine: { fn: 'recEval', args: [{ form: 'div', a: 4, b: 2, f: 'n', base: 1, n: 16 }], expect: { value: 496 } } },
    { id: 'q31', type: 'mcq', difficulty: 'M', q: 'T(n) = 2T(n − 1) + 1 with T(1) = 1 gives T(5) =', options: ['16', '31', '32', '9'], answer: 1, explain: 'T(n) = 2ⁿ − 1.', label: 'AI-generated practice', engine: { fn: 'recEval', args: [{ form: 'sub', a: 2, d: 1, f: '1', base: 1, n: 5 }], expect: { value: 31 } } },
    { id: 'q32', type: 'mcq', difficulty: 'E', q: 'T(n) = T(n − 1) + n is:', options: ['Θ(n)', 'Θ(n log n)', 'Θ(n²)', 'Θ(2ⁿ)'], answer: 2, explain: 'The sum 1 + 2 + … + n.', label: 'AI-generated practice' },
    { id: 'q33', type: 'mcq', difficulty: 'H', q: 'T(n) = T(√n) + 1 is:', options: ['Θ(log n)', 'Θ(log log n)', 'Θ(√n)', 'Θ(1)'], answer: 1, explain: 'With n = 2ᵐ, S(m) = S(m/2) + 1 = Θ(log m).', label: 'AI-generated practice' },
    { id: 'q34', type: 'mcq', difficulty: 'H', q: 'T(n) = T(n/3) + T(2n/3) + n is:', options: ['Θ(n)', 'Θ(n log n)', 'Θ(n²)', 'Θ(n^1.5)'], answer: 1, explain: 'Each full level costs n and there are Θ(log n) levels.', label: 'AI-generated practice' },
    { id: 'q35', type: 'mcq', difficulty: 'M', q: 'At 10⁸ operations per second, an n² algorithm on n = 10⁵ takes:', options: ['1 s', '10 s', '100 s', '1000 s'], answer: 2, explain: '10¹⁰ ÷ 10⁸.', label: 'AI-generated practice', engine: { fn: 'runTime', args: ['n^2', 100000, 100000000], expect: { seconds: 100 } } },
    { id: 'q36', type: 'mcq', difficulty: 'M', q: 'At 10⁸ operations per second, the largest n for an n! algorithm in one second is:', options: ['10', '11', '12', '26'], answer: 1, explain: '11! ≈ 4 × 10⁷; 12! ≈ 4.8 × 10⁸.', label: 'AI-generated practice', engine: { fn: 'maxN', args: ['n!', 1, 100000000], expect: { n: 11 } } },
    { id: 'q37', type: 'mcq', difficulty: 'H', q: 'At 10⁸ operations per second, how large an input can an n² algorithm handle in one minute?', options: ['10,000', 'about 77,459', '600,000', 'about 24,495'], answer: 1, explain: '√(6 × 10⁹) ≈ 77,459.', label: 'AI-generated practice', engine: { fn: 'maxN', args: ['n^2', 60, 100000000], expect: { n: 77459 } } },
    { id: 'q38', type: 'mcq', difficulty: 'M', q: 'From which n does n² stay above 10n?', options: ['10', '11', '1', '100'], answer: 1, explain: 'At n = 10 they are equal (100); from n = 11, n² > 10n.', label: 'AI-generated practice', engine: { fn: 'crossover', args: ['n^2', '10 n'], expect: { n0: 11 } } },
    { id: 'q39', type: 'mcq', difficulty: 'H', q: 'An n³ algorithm takes 2 s for n = 500. About how long for n = 1000?', options: ['4 s', '8 s', '16 s', '6 s'], answer: 2, explain: 'Doubling n multiplies n³ by 8.', label: 'AI-generated practice' }
  ],
  flashcards: [
    { q: 'Iterations of a doubling loop up to n?', a: '⌊log₂ n⌋ + 1, so Θ(log n).' }, { q: 'Dependent loop j = 1..i, i = 1..n?', a: 'n(n + 1)/2 = Θ(n²).' },
    { q: 'Definition of Big-O?', a: 'f ≤ c·g for all n ≥ n₀ (upper bound).' }, { q: 'Definition of Big-Ω?', a: 'f ≥ c·g for all n ≥ n₀ (lower bound).' },
    { q: 'Definition of Big-Θ?', a: 'Both O and Ω: c₁g ≤ f ≤ c₂g.' }, { q: 'Little-o?', a: 'f/g → 0: strictly slower.' },
    { q: 'Order of growth chain?', a: '1 < log log n < log n < √n < n < n log n < n² < n³ < 2ⁿ < n! < nⁿ.' }, { q: 'Linear search cases?', a: 'Best 1, average (n + 1)/2, worst n.' },
    { q: 'Insertion sort cases?', a: 'Best Θ(n) (sorted), worst Θ(n²) (reverse).' }, { q: 'Amortized cost of doubling array append?', a: 'O(1).' },
    { q: 'Master theorem form?', a: 'T(n) = aT(n/b) + f(n), a ≥ 1, b > 1.' }, { q: 'Master Case 2 result?', a: 'f = Θ(n^(log_b a)) ⇒ Θ(n^(log_b a) log n).' },
    { q: 'Merge sort recurrence?', a: '2T(n/2) + n = Θ(n log n).' }, { q: 'Strassen?', a: '7T(n/2) + n² = Θ(n^2.807).' },
    { q: 'Karatsuba?', a: '3T(n/2) + n = Θ(n^1.585).' }, { q: 'Tower of Hanoi moves?', a: '2T(n − 1) + 1 = 2ⁿ − 1.' },
    { q: 'T(√n) + 1?', a: 'Θ(log log n).' }, { q: 'Largest n in 1 s at 10⁸/s?', a: 'n² → 10⁴; n log n → ~4.5 million; 2ⁿ → 26; n! → 11.' }
  ]
});
})();
