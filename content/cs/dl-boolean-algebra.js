/* FULL CHAPTER — Logic gates and Boolean algebra: gates and truth tables, universal gates, laws and theorems, De Morgan,
   duality and complements, minterms and maxterms, canonical SOP and POS, Karnaugh maps (2, 3 and 4 variables), don't-care
   conditions, prime and essential prime implicants, POS minimisation, the Quine–McCluskey method, and NAND/NOR realisation.
   Covers syllabus chapter DL.3 (STET Paper II CS unit 1 "Digital logic"; TRE Classes 11–12 CS, NCERT Class 11 "Boolean logic").
   Written for Bihar Exam Academy 2027 (original explanations). Worked examples with an `engine` spec are recomputed by
   tests/tests.html ("Boolean algebra chapter") with app/js/engines.js. Practice questions are AI-generated (labelled). */
(function () {
var S = 'font-family:var(--sans)';
function t(x, y, s, o) { o = o || {}; return '<text x="' + x + '" y="' + y + '" font-size="' + (o.size || 13) + '"' + (o.anchor ? ' text-anchor="' + o.anchor + '"' : '') + (o.bold ? ' font-weight="700"' : '') + (o.mono ? ' font-family="var(--mono)"' : '') + ' fill="' + (o.fill || 'var(--ink)') + '">' + s + '</text>'; }
function line(x1, y1, x2, y2, col, w) { return '<path d="M' + x1 + ',' + y1 + ' L' + x2 + ',' + y2 + '" stroke="' + (col || 'var(--ink2)') + '" stroke-width="' + (w || 1.6) + '" fill="none"/>'; }
function rect(x, y, w, h, fill, rx, stroke) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (rx == null ? 4 : rx) + '" fill="' + fill + '" stroke="' + (stroke || 'var(--line)') + '"/>'; }
/* A gate body 40 px high at (x, y). Inputs enter at y+12 and y+28 (NOT/BUF at y+20); the output leaves at y+20 from the returned x. */
function gate(x, y, type, fill) {
  fill = fill || 'var(--surface2)'; var o = '', st = ' stroke="var(--ink)" stroke-width="1.6"', out;
  var base = type.replace(/^N(?=AND|OR)/, '').replace(/^XN/, 'X');
  if (type === 'NOT') { o += '<path d="M' + x + ',' + y + ' L' + (x + 34) + ',' + (y + 20) + ' L' + x + ',' + (y + 40) + ' Z" fill="' + fill + '"' + st + '/>'; out = x + 34; }
  else if (base === 'AND') { o += '<path d="M' + x + ',' + y + ' h24 a20,20 0 0 1 0,40 h-24 Z" fill="' + fill + '"' + st + '/>'; out = x + 44; }
  else { o += '<path d="M' + x + ',' + y + ' q16,20 0,40 q30,0 46,-20 q-16,-20 -46,-20 Z" fill="' + fill + '"' + st + '/>'; out = x + 46;
    if (base === 'XOR') o += '<path d="M' + (x - 7) + ',' + y + ' q16,20 0,40" fill="none"' + st + '/>'; }
  var bub = type === 'NOT' || /^N(AND|OR)$/.test(type) || type === 'XNOR';
  if (bub) { o += '<circle cx="' + (out + 4) + '" cy="' + (y + 20) + '" r="4" fill="var(--surface)"' + st + '/>'; out += 8; }
  return { svg: o, out: out };
}
function wire(pts) { return '<path d="M' + pts.map(function (p) { return p[0] + ',' + p[1]; }).join(' L') + '" stroke="var(--ink2)" stroke-width="1.5" fill="none"/>'; }

/* 1. The seven basic gates */
var gatesSvg = (function () {
  var o = '<svg viewBox="0 0 660 330" role="img" aria-label="Symbols of the basic logic gates with their expressions. AND: Y = AB, D-shaped. OR: Y = A + B, curved shield shape. NOT: Y = A′, a triangle with a small circle (bubble) at the output. NAND: AND with a bubble, Y = (AB)′. NOR: OR with a bubble, Y = (A + B)′. XOR: OR with an extra curved line at the inputs, Y = A ⊕ B. XNOR: XOR with a bubble, Y = (A ⊕ B)′." style="' + S + '">';
  var G = [['AND', 'Y = AB', 'output 1 only if all inputs are 1'], ['OR', 'Y = A + B', 'output 1 if any input is 1'], ['NOT', 'Y = A′', 'inverts its one input'], ['NAND', 'Y = (AB)′', 'output 0 only if all inputs are 1'],
    ['NOR', 'Y = (A + B)′', 'output 1 only if all inputs are 0'], ['XOR', 'Y = A ⊕ B', 'output 1 if inputs differ'], ['XNOR', 'Y = (A ⊕ B)′', 'output 1 if inputs are equal']];
  G.forEach(function (g, i) {
    var col = i % 2, row = Math.floor(i / 2), x = 40 + col * 330, y = 14 + row * 78, gx = x + 26, r = gate(gx, y, g[0]);
    if (g[0] === 'NOT') o += line(x, y + 20, gx, y + 20); else o += line(x + 4, y + 12, gx + (g[0][0] === 'X' || g[0] === 'OR' || g[0] === 'NOR' ? 7 : 0), y + 12) + line(x + 4, y + 28, gx + (g[0][0] === 'X' || g[0] === 'OR' || g[0] === 'NOR' ? 7 : 0), y + 28);
    o += r.svg + line(r.out, y + 20, r.out + 20, y + 20);
    o += t(x - 6, y + (g[0] === 'NOT' ? 24 : 16), 'A', { size: 11, anchor: 'end' }) + (g[0] === 'NOT' ? '' : t(x - 6, y + 32, 'B', { size: 11, anchor: 'end' }));
    o += t(r.out + 30, y + 14, g[0], { bold: true, size: 13 }) + t(r.out + 30, y + 30, g[1], { mono: true, size: 12 }) + t(r.out + 30, y + 46, g[2], { size: 11, fill: 'var(--ink2)' });
  });
  return o + '</svg>';
})();

/* 2. Bubble pushing: De Morgan in pictures */
var demorganSvg = (function () {
  var o = '<svg viewBox="0 0 660 200" role="img" aria-label="De Morgan’s theorems as gate pictures. Top: a NAND gate is the same as an OR gate with bubbles on both inputs, because (AB)′ = A′ + B′. Bottom: a NOR gate is the same as an AND gate with bubbles on both inputs, because (A + B)′ = A′B′." style="' + S + '">';
  function pair(y, left, right, eq) {
    var a = gate(80, y, left); o += line(50, y + 12, 80 + (left === 'NOR' ? 7 : 0), y + 12) + line(50, y + 28, 80 + (left === 'NOR' ? 7 : 0), y + 28) + a.svg + line(a.out, y + 20, a.out + 20, y + 20);
    o += t(240, y + 26, '=', { size: 26, anchor: 'middle', bold: true });
    var bx = 330, b = gate(bx, y, right);
    o += line(290, y + 12, bx - 8 + (right === 'OR' ? 7 : 0), y + 12) + line(290, y + 28, bx - 8 + (right === 'OR' ? 7 : 0), y + 28);
    o += '<circle cx="' + (bx - 4 + (right === 'OR' ? 7 : 0)) + '" cy="' + (y + 12) + '" r="4" fill="var(--surface)" stroke="var(--ink)" stroke-width="1.6"/><circle cx="' + (bx - 4 + (right === 'OR' ? 7 : 0)) + '" cy="' + (y + 28) + '" r="4" fill="var(--surface)" stroke="var(--ink)" stroke-width="1.6"/>';
    o += b.svg + line(b.out, y + 20, b.out + 20, y + 20) + t(470, y + 24, eq, { mono: true, size: 14, bold: true });
  }
  pair(20, 'NAND', 'OR', '(AB)′ = A′ + B′'); pair(110, 'NOR', 'AND', '(A + B)′ = A′B′');
  o += t(330, 190, 'Push a bubble through a gate: AND ↔ OR, and every input gets a bubble.', { anchor: 'middle', size: 12, fill: 'var(--ink2)' });
  return o + '</svg>';
})();

/* 3. Three-variable K-map with minterm numbers in Gray order */
var kmap3Svg = (function () {
  var o = '<svg viewBox="0 0 660 230" role="img" aria-label="A three-variable Karnaugh map. Rows are A = 0 and A = 1. Columns are BC in Gray order 00, 01, 11, 10. The cells hold minterm numbers 0, 1, 3, 2 in the first row and 4, 5, 7, 6 in the second. Neighbouring cells differ in one bit, and the left and right edges are also neighbours (they wrap round)." style="' + S + '">';
  var X0 = 120, Y0 = 50, W = 80, H = 56, cols = ['00', '01', '11', '10'], cm = [0, 1, 3, 2];
  o += t(X0 - 30, Y0 - 22, 'A \\ BC', { size: 12, bold: true, anchor: 'middle' });
  cols.forEach(function (c, j) { o += t(X0 + j * W + W / 2, Y0 - 10, c, { anchor: 'middle', mono: true, bold: true }); });
  [0, 1].forEach(function (a) { o += t(X0 - 16, Y0 + a * H + 34, String(a), { anchor: 'middle', mono: true, bold: true });
    cm.forEach(function (m, j) { var mm = a * 4 + m; o += rect(X0 + j * W, Y0 + a * H, W, H, 'var(--surface2)', 0) + t(X0 + j * W + W / 2, Y0 + a * H + 34, 'm' + mm, { anchor: 'middle', mono: true, size: 15 }); }); });
  o += '<path d="M' + (X0 + 10) + ',' + (Y0 + 2 * H + 14) + ' Q' + (X0 + 2 * W) + ',' + (Y0 + 2 * H + 52) + ' ' + (X0 + 4 * W - 10) + ',' + (Y0 + 2 * H + 14) + '" stroke="var(--accent)" stroke-width="1.6" fill="none" stroke-dasharray="5 4"/>';
  o += t(X0 + 2 * W, Y0 + 2 * H + 58, 'left and right columns are neighbours (they wrap)', { anchor: 'middle', size: 12, fill: 'var(--accent)' });
  o += t(470, 70, 'Gray order: 00, 01, 11, 10', { size: 13, bold: true }) + t(470, 94, 'next to each other =', { size: 13 }) + t(470, 112, 'differ in one bit only', { size: 13 });
  o += t(470, 146, 'cell m = A·4 + B·2 + C', { size: 13, mono: true }) + t(470, 170, 'so the columns read', { size: 12, fill: 'var(--ink2)' }) + t(470, 188, 'm0 m1 m3 m2 (not 0 1 2 3)', { size: 12, fill: 'var(--ink2)' });
  return o + '</svg>';
})();

/* 4. Four-variable K-map: F = Σm(0,1,2,5,8,9,10) with its three groups */
var kmap4Svg = (function () {
  var o = '<svg viewBox="0 0 660 330" role="img" aria-label="Four-variable K-map for F = Σm(0, 1, 2, 5, 8, 9, 10). Rows AB and columns CD are both in Gray order 00, 01, 11, 10. Three groups are drawn. The four corner cells m0, m2, m8, m10 form B′D′. Cells m0, m1, m8, m9 (top and bottom rows, first two columns, wrapping round) form B′C′. Cells m1 and m5 form A′C′D. So F = B′C′ + B′D′ + A′C′D." style="' + S + '">';
  var X0 = 110, Y0 = 46, W = 64, H = 50, g = [0, 1, 3, 2], ones = [0, 1, 2, 5, 8, 9, 10];
  o += t(X0 - 32, Y0 - 18, 'AB \\ CD', { size: 12, bold: true, anchor: 'middle' });
  g.forEach(function (c, j) { o += t(X0 + j * W + W / 2, Y0 - 8, ('0' + c.toString(2)).slice(-2), { anchor: 'middle', mono: true, bold: true }); });
  g.forEach(function (r, i) { o += t(X0 - 18, Y0 + i * H + 30, ('0' + r.toString(2)).slice(-2), { anchor: 'middle', mono: true, bold: true });
    g.forEach(function (c, j) { var m = r * 4 + c, one = ones.indexOf(m) >= 0; o += rect(X0 + j * W, Y0 + i * H, W, H, 'var(--surface2)', 0) + t(X0 + j * W + W / 2, Y0 + i * H + 30, one ? '1' : '0', { anchor: 'middle', mono: true, bold: one, size: 16, fill: one ? 'var(--ink)' : 'var(--ink2)' }) + t(X0 + j * W + 6, Y0 + i * H + 13, String(m), { size: 9, fill: 'var(--ink2)' }); }); });
  function box(x, y, w, h, col) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="10" fill="none" stroke="' + col + '" stroke-width="2.6"/>'; }
  var R = X0 + 4 * W, B = Y0 + 4 * H;
  /* B'D': four corners (open boxes) */
  o += box(X0 + 4, Y0 + 4, W - 14, H - 14, 'var(--accent)') + box(R - W + 10, Y0 + 4, W - 14, H - 14, 'var(--accent)') + box(X0 + 4, B - H + 10, W - 14, H - 14, 'var(--accent)') + box(R - W + 10, B - H + 10, W - 14, H - 14, 'var(--accent)');
  /* B'C': rows 00 and 10, columns 00-01 */
  o += box(X0 + 10, Y0 + 10, 2 * W - 20, H - 2, 'var(--brand)') + box(X0 + 10, B - H - 8, 2 * W - 20, H - 2, 'var(--brand)');
  /* A'C'D: m1 and m5 */
  o += box(X0 + W + 16, Y0 + 16, W - 32, 2 * H - 32, '#2e7d32');
  o += t(400, 70, 'Groups', { bold: true }) + '<rect x="400" y="84" width="22" height="12" rx="3" fill="none" stroke="var(--accent)" stroke-width="2.6"/>' + t(432, 95, 'B′D′  four corners m0, m2, m8, m10', { size: 12 });
  o += '<rect x="400" y="112" width="22" height="12" rx="3" fill="none" stroke="var(--brand)" stroke-width="2.6"/>' + t(432, 123, 'B′C′  m0, m1, m8, m9 (wraps top–bottom)', { size: 12 });
  o += '<rect x="400" y="140" width="22" height="12" rx="3" fill="none" stroke="#2e7d32" stroke-width="2.6"/>' + t(432, 151, 'A′C′D  m1, m5', { size: 12 });
  o += t(400, 196, 'F = B′C′ + B′D′ + A′C′D', { bold: true, mono: true, size: 14 }) + t(400, 220, 'All three are essential prime', { size: 12, fill: 'var(--ink2)' }) + t(400, 238, 'implicants.', { size: 12, fill: 'var(--ink2)' });
  return o + '</svg>';
})();

/* 5. SOP → NAND–NAND */
var nandSvg = (function () {
  var o = '<svg viewBox="0 0 660 230" role="img" aria-label="Converting a two-level AND-OR circuit for Y = AB + CD into NAND gates only. Left: two AND gates feed an OR gate. Right: the same wiring with all three gates replaced by NAND gates gives the same output, because by De Morgan ((AB)′(CD)′)′ = AB + CD." style="' + S + '">';
  function circuit(x0, t1, t2, title) {
    var g1 = gate(x0 + 30, 20, t1), g2 = gate(x0 + 30, 100, t1), g3 = gate(x0 + 150, 60, t2), xo = t2 === 'OR' ? 7 : 0;
    o += line(x0, 32, x0 + 30, 32) + line(x0, 48, x0 + 30, 48) + line(x0, 112, x0 + 30, 112) + line(x0, 128, x0 + 30, 128);
    o += t(x0 - 6, 36, 'A', { size: 11, anchor: 'end' }) + t(x0 - 6, 52, 'B', { size: 11, anchor: 'end' }) + t(x0 - 6, 116, 'C', { size: 11, anchor: 'end' }) + t(x0 - 6, 132, 'D', { size: 11, anchor: 'end' });
    o += g1.svg + g2.svg + g3.svg + wire([[g1.out, 40], [x0 + 130, 40], [x0 + 130, 72], [x0 + 150 + xo, 72]]) + wire([[g2.out, 120], [x0 + 130, 120], [x0 + 130, 88], [x0 + 150 + xo, 88]]) + line(g3.out, 80, g3.out + 20, 80);
    o += t(g3.out + 24, 84, 'Y', { bold: true }) + t(x0 + 110, 180, title, { anchor: 'middle', bold: true, size: 13 });
  }
  circuit(40, 'AND', 'OR', 'AND–OR (2 levels)'); circuit(380, 'NAND', 'NAND', 'NAND–NAND (same Y)');
  o += t(330, 84, '⇒', { size: 26, anchor: 'middle' });
  o += t(330, 214, 'Y = AB + CD = ((AB)′ · (CD)′)′  — replace every gate of a two-level SOP circuit by NAND', { anchor: 'middle', size: 12, fill: 'var(--ink2)' });
  return o + '</svg>';
})();

BEA.reg.lesson({
  id: 'cs-dl-boolean-algebra', kind: 'full', exams: ['STET', 'TRE'], estMinutes: 420,
  title: 'Logic Gates and Boolean Algebra: Laws, De Morgan, Canonical Forms, K-maps and NAND/NOR Circuits',
  sources: [
    { label: 'Standard textbooks this chapter is aligned with (concepts, not copied text): M. Morris Mano & Michael D. Ciletti, Digital Design (Boolean algebra, gate-level minimisation, NAND/NOR implementation, the tabulation method); Thomas L. Floyd, Digital Fundamentals; R. P. Jain, Modern Digital Electronics; Anand Kumar, Fundamentals of Digital Circuits; NCERT Class 11 Computer Science chapter on Boolean logic.' },
    { label: 'History (standard facts): George Boole, The Laws of Thought (1854); Claude Shannon’s 1937 master’s thesis applying Boolean algebra to switching circuits; Maurice Karnaugh’s map method (1953); the Quine–McCluskey tabulation method (W. V. Quine 1952, E. J. McCluskey 1956).' },
    { label: 'Syllabus: STET Computer Science (Paper II) unit on digital logic, and the project’s chapter list DL.3 “Logic gates and Boolean algebra” (gates and universal gates; laws, De Morgan, duality, consensus; SOP/POS, minterms, maxterms, canonical forms; K-maps with don’t-cares, prime and essential implicants; NAND/NOR realisation). See docs/OFFICIAL_SYLLABUS_REGISTER.md.' },
    { label: 'Calculation engine: app/js/engines.js (E.boolExpr truth table and canonical forms, E.boolEquiv, E.boolComplement, E.boolDual, E.canonicalConvert, E.minimize and E.sortedSop for minimal SOP, E.minimizePos for minimal POS, E.qmPrimes for prime and essential prime implicants). Every engine-tagged example is recomputed by tests/tests.html → “Boolean algebra chapter”.' }
  ],
  verifiedNote: 'Original explanations written for this platform. Every truth table, minterm and maxterm list, canonical form, simplified expression, complement, dual, equivalence and prime-implicant list in the worked examples is recomputed by the platform’s own engines (truth tables are built by evaluating every input row; minimisation uses the Quine–McCluskey method with an exact cover search). No verified previous-year question text on this topic is available in this project’s sources, so none is shown as a PYQ; all practice questions are labelled AI-generated.',
  intro: {
    about: 'Every digital circuit — from a calculator to a processor — is built from a handful of logic gates, and Boolean algebra is the mathematics that describes them. This chapter teaches the seven gates and their truth tables, why NAND and NOR alone can build anything, the laws and theorems of Boolean algebra (including De Morgan, duality and consensus), how to write any function as a sum of minterms or a product of maxterms, how to simplify functions with Karnaugh maps (2, 3 and 4 variables, with don’t-cares) and the Quine–McCluskey table, how to get the minimal product-of-sums, and how to build the result with NAND or NOR gates only. Every simplification is checked against the full truth table.',
    why: 'Boolean algebra and K-maps give quick, sure marks in every computer science paper: a question asks you to simplify an expression, find the minimal SOP from a minterm list, count gates, or apply De Morgan. NCERT Class 11 Computer Science teaches Boolean logic, so as a teacher you will explain exactly these steps. The same ideas are used again for adders, multiplexers and flip-flops in the next chapters.',
    outcomes: [
      'Draw and give the truth table of AND, OR, NOT, NAND, NOR, XOR and XNOR, including multi-input XOR as an odd-parity function',
      'Build NOT, AND and OR from NAND only and from NOR only, and count the gates',
      'State and use the Boolean laws and theorems: identity, null, idempotent, complement, involution, commutative, associative, distributive, absorption, consensus and De Morgan',
      'Find the complement and the dual of an expression and prove an identity by truth table',
      'Write canonical SOP (Σm) and canonical POS (ΠM) forms and convert between them',
      'Minimise a function of 2, 3 or 4 variables with a K-map, using don’t-cares, prime and essential prime implicants',
      'Obtain the minimal POS by grouping 0s, and use the Quine–McCluskey method',
      'Realise a two-level SOP with NAND–NAND and a POS with NOR–NOR gates'
    ],
    prereq: ['Binary numbers and counting from 0 to 15 (chapter DL.1)', 'The idea of a truth table (every combination of inputs listed once)']
  },
  topics: [
  /* ------------------------------------------------------------ 1 */
  { id: 'b1', title: '1. Logic levels and the basic gates AND, OR, NOT', level: 1, blocks: [
    { t: 'p', text: 'A digital signal has only two values, written **0** and **1** (false/true, low/high voltage, off/on). A **logic gate** is a small electronic circuit whose output is a fixed function of its inputs. A **truth table** lists the output for every combination of inputs: with n inputs there are **2ⁿ rows**, written in binary counting order 000, 001, 010, … .' },
    { t: 'p', text: 'In Boolean algebra the three basic operations are **AND** (written A·B or AB, “product”), **OR** (A + B, “sum”) and **NOT** (A′ or Ā, “complement”). These “sum” and “product” words are only names: in Boolean algebra 1 + 1 = 1, not 2.' },
    { t: 'table', title: 'Truth tables of the basic gates', head: ['A', 'B', 'AND  AB', 'OR  A + B', 'NOT  A′'], rows: [['0', '0', '0', '0', '1'], ['0', '1', '0', '1', '1'], ['1', '0', '0', '1', '0'], ['1', '1', '1', '1', '0']] },
    { t: 'p', text: '**Where the algebra came from.** George Boole described an algebra of true/false statements in 1854. In 1937 Claude Shannon showed that the same algebra describes circuits of relay switches, which is why it is now the language of digital design. In a real circuit 1 and 0 are voltage ranges; in **positive logic** the higher voltage is 1 (the usual convention), and in **negative logic** the lower voltage is 1. The same physical gate is an AND gate in positive logic and an OR gate in negative logic (this is De Morgan’s theorem again).' },
    { t: 'p', text: '**Gates as chips.** In the common 74-series logic family, one chip holds several identical gates: 7400 has four 2-input NAND gates, 7402 four NOR, 7404 six NOT, 7408 four AND, 7432 four OR and 7486 four XOR. A gate does not respond instantly: the small time between an input change and the output change is its **propagation delay**, and in a multi-level circuit the delays add up. That is one more reason to simplify: fewer levels and fewer gates mean a faster, cheaper circuit.' },
    { t: 'callout', kind: 'analogy', text: 'AND is two switches in series: the lamp glows only if both are closed. OR is two switches in parallel: either one lights the lamp. NOT is a switch that opens when you press it.' },
    { t: 'p', text: 'Gates with more inputs follow the same rule: a 3-input AND gives 1 only for 111; a 3-input OR gives 0 only for 000. The **order of evaluation** in an expression is: brackets first, then NOT, then AND, then OR. So A + BC′ means A + (B·(C′)).' },
    { t: 'hinglish', text: 'AND tab hi 1 deta hai jab saare input 1 hon. OR tab 1 deta hai jab koi bhi ek input 1 ho. NOT ulta kar deta hai. n inputs ki truth table mein 2ⁿ rows hoti hain.' },
    { t: 'check', id: 'b1c', q: { type: 'mcq', q: 'A 4-input truth table has how many rows?', options: ['4', '8', '16', '32'], answer: 2, explain: '2⁴ = 16.' } }
  ] },
  /* ------------------------------------------------------------ 2 */
  { id: 'b2', title: '2. NAND, NOR, XOR, XNOR and universal gates', level: 1, blocks: [
    { t: 'svg', title: 'Gate symbols', svg: gatesSvg, caption: 'A small circle (bubble) on an output means “invert”.' },
    { t: 'table', title: 'Truth tables of the derived gates', head: ['A', 'B', 'NAND (AB)′', 'NOR (A + B)′', 'XOR A ⊕ B', 'XNOR (A ⊕ B)′'], rows: [['0', '0', '1', '1', '0', '1'], ['0', '1', '1', '0', '1', '0'], ['1', '0', '1', '0', '1', '0'], ['1', '1', '0', '0', '0', '1']] },
    { t: 'p', text: '**XOR** (exclusive OR) is 1 when the inputs **differ**: A ⊕ B = A′B + AB′. For more inputs it is 1 when the **number of 1s is odd**, so a chain of XOR gates is an **odd-parity generator** (used for parity bits). **XNOR** is 1 when the inputs are **equal**: (A ⊕ B)′ = AB + A′B′, so it is also called the **equality** or **coincidence** gate and is used in comparators.' },
    { t: 'example', n: '2.1', level: 2, title: 'Three-input XOR is odd parity',
      engine: { fn: 'boolExpr', args: ['A⊕B⊕C'], expect: { minterms: [1, 2, 4, 7] } },
      problem: 'For which inputs is A ⊕ B ⊕ C equal to 1?',
      steps: ['List the rows with an odd number of 1s: 001, 010, 100 (one 1 each) and 111 (three 1s).', 'Those are minterms 1, 2, 4 and 7.', 'So A ⊕ B ⊕ C = **Σm(1, 2, 4, 7)**.'],
      answer: 'Σm(1, 2, 4, 7) — the odd-parity rows', verify: 'Row 011: 0 ⊕ 1 = 1, 1 ⊕ 1 = 0 → 0, and 011 has two 1s (even) ✓.' },
    { t: 'p', text: '**NAND and NOR are universal gates**: any Boolean function can be built using only NAND gates, or only NOR gates. That is why chips are often made from one gate type. The building blocks are below; the gate counts are frequently asked.' },
    { t: 'table', title: 'Building NOT, AND, OR from one gate type', head: ['Function', 'With NAND only', 'NANDs', 'With NOR only', 'NORs'], rows: [['NOT A', '(AA)′ = A′ (join the inputs)', '1', '(A + A)′ = A′', '1'], ['A AND B', '((AB)′)′ — NAND then NAND-as-NOT', '2', '(A′ + B′)′ — invert both inputs, then NOR', '3'], ['A OR B', '(A′B′)′ — invert both inputs, then NAND', '3', '((A + B)′)′ — NOR then NOR-as-NOT', '2'], ['A XOR B', '4 NANDs (standard circuit)', '4', '5 NORs (standard circuit)', '5']] },
    { t: 'callout', kind: 'trap', text: 'AND needs 2 NANDs but 3 NORs; OR needs 3 NANDs but 2 NORs. Swap the words and the numbers swap.' },
    { t: 'check', id: 'b2c', q: { type: 'mcq', q: 'Which gate outputs 1 only when all its inputs are 0?', options: ['NAND', 'NOR', 'XOR', 'AND'], answer: 1, explain: 'NOR = NOT of OR; OR is 0 only for all-0 inputs.' } }
  ] },
  /* ------------------------------------------------------------ 3 */
  { id: 'b3', title: '3. Laws of Boolean algebra and proof by truth table', level: 2, blocks: [
    { t: 'table', title: 'The laws (each line has an OR form and its dual AND form)', head: ['Law', 'OR form', 'AND form'], rows: [
      ['Identity', 'A + 0 = A', 'A · 1 = A'], ['Null (domination)', 'A + 1 = 1', 'A · 0 = 0'], ['Idempotent', 'A + A = A', 'A · A = A'], ['Complement', 'A + A′ = 1', 'A · A′ = 0'], ['Involution (double NOT)', '(A′)′ = A', '—'],
      ['Commutative', 'A + B = B + A', 'AB = BA'], ['Associative', 'A + (B + C) = (A + B) + C', 'A(BC) = (AB)C'], ['Distributive', 'A + BC = (A + B)(A + C)', 'A(B + C) = AB + AC'],
      ['Absorption', 'A + AB = A', 'A(A + B) = A'], ['Redundant literal', 'A + A′B = A + B', 'A(A′ + B) = AB'], ['De Morgan', '(A + B)′ = A′B′', '(AB)′ = A′ + B′']] },
    { t: 'p', text: 'Two laws look strange at first because ordinary algebra has no such rule: **A + A = A** (not 2A) and the **OR-distributive law A + BC = (A + B)(A + C)**, which is false for ordinary numbers. Both follow at once from the truth tables. Any identity with a few variables can be **proved by perfect induction**: write the truth table of both sides and check that the columns are the same in every row.' },
    { t: 'example', n: '3.1', level: 2, title: 'Prove the OR-distributive law',
      engine: { fn: 'boolEquiv', args: ['A + BC', '(A + B)(A + C)'], expect: { equal: true, left: [3, 4, 5, 6, 7] } },
      problem: 'Show that A + BC = (A + B)(A + C).',
      steps: ['Algebra: (A + B)(A + C) = AA + AC + AB + BC = A + AC + AB + BC (idempotent).', '= A(1 + C + B) + BC = A·1 + BC = **A + BC** (null and identity laws).', 'Truth table: both sides are 1 exactly in rows 011, 100, 101, 110, 111 (minterms 3–7).'],
      answer: 'Identity holds: both sides are Σm(3, 4, 5, 6, 7)', verify: 'Row 011: left 0 + 1·1 = 1; right (0 + 1)(0 + 1) = 1 ✓.' },
    { t: 'example', n: '3.2', level: 2, title: 'Absorption',
      engine: { fn: 'boolExpr', args: ['A + AB'], expect: { minimalSop: 'A' } },
      problem: 'Simplify A + AB.',
      steps: ['Factor A: A + AB = A(1 + B).', '1 + B = 1 (null law).', 'A · 1 = **A**.'],
      answer: 'A', verify: 'Whenever A = 1 both sides are 1; whenever A = 0 both sides are 0 ✓.' },
    { t: 'hinglish', text: 'Boolean algebra mein A + A = A aur A + 1 = 1 hota hai. Kisi bhi identity ko check karne ka pakka tareeka: dono sides ki truth table banao; har row mein same aaye to identity sahi.' },
    { t: 'check', id: 'b3c', q: { type: 'mcq', q: 'A · A′ equals:', options: ['A', '1', '0', 'A′'], answer: 2, explain: 'Complement law: a variable AND its complement is 0.' } }
  ] },
  /* ------------------------------------------------------------ 4 */
  { id: 'b4', title: '4. Theorems for simplification: redundant literal, consensus and De Morgan', level: 2, blocks: [
    { t: 'p', text: '**De Morgan’s theorems** are the most used tools in this chapter: **(A + B)′ = A′B′** and **(AB)′ = A′ + B′**. They extend to any number of variables: (A + B + C)′ = A′B′C′ and (ABC)′ = A′ + B′ + C′. The rule to remember: **“break the bar and change the sign”** — split the long NOT bar over each variable and change + to · or · to +.' },
    { t: 'svg', title: 'De Morgan as bubble pushing', svg: demorganSvg, caption: 'A NAND is an OR with inverted inputs; a NOR is an AND with inverted inputs.' },
    { t: 'p', text: '**Consensus theorem**: **AB + A′C + BC = AB + A′C**. The term BC is redundant: whenever B = C = 1, either A = 1 (then AB = 1) or A = 0 (then A′C = 1). Its dual is (A + B)(A′ + C)(B + C) = (A + B)(A′ + C). To spot it, look for a variable that appears plain in one term and complemented in another (A and A′); the product of their partners (B·C) is the consensus term and can be removed.' },
    { t: 'example', n: '4.1', level: 2, title: 'Redundant literal',
      engine: { fn: 'boolExpr', args: ["A + A'B"], expect: { minimalSop: 'A + B' } },
      problem: 'Simplify A + A′B.',
      steps: ['Use the distributive law A + BC = (A + B)(A + C) with B → A′ and C → B: A + A′B = (A + A′)(A + B).', 'A + A′ = 1, so the result is 1·(A + B) = **A + B**.'],
      answer: 'A + B', verify: 'Only row 00 gives 0 on both sides ✓.' },
    { t: 'example', n: '4.2', level: 2, title: 'Consensus',
      engine: { fn: 'boolEquiv', args: ["AB + A'C + BC", "AB + A'C"], expect: { equal: true, left: [1, 3, 6, 7] } },
      problem: 'Simplify AB + A′C + BC.',
      steps: ['A appears as A in AB and as A′ in A′C; their partners are B and C.', 'The consensus term is BC, which is already present, so it is redundant.', 'Result: **AB + A′C**.'],
      answer: 'AB + A′C', verify: 'Both sides are Σm(1, 3, 6, 7) ✓.' },
    { t: 'example', n: '4.3', level: 2, title: 'A longer simplification',
      engine: { fn: 'boolExpr', args: ['AB + A(B + C) + B(B + C)'], expect: { minimalSop: 'AC + B', minterms: [2, 3, 5, 6, 7] } },
      problem: 'Simplify AB + A(B + C) + B(B + C).',
      steps: ['Expand: AB + AB + AC + BB + BC.', 'AB + AB = AB and BB = B: AB + AC + B + BC.', 'Absorption: B + AB = B and B + BC = B, leaving **B + AC**.'],
      answer: 'B + AC', verify: 'Both forms are Σm(2, 3, 5, 6, 7) ✓.' },
    { t: 'example', n: '4.4', level: 3, title: 'Factor with complements',
      engine: { fn: 'boolExpr', args: ["AB'C + ABC + A'BC"], expect: { minimalSop: 'AC + BC', minimalPos: '(A + B)C' } },
      problem: 'Simplify AB′C + ABC + A′BC.',
      steps: ['Use ABC twice (idempotent): (AB′C + ABC) + (ABC + A′BC).', '= AC(B′ + B) + BC(A + A′) = AC + BC.', 'Factor: **C(A + B)**.'],
      answer: 'AC + BC = C(A + B)', verify: 'Minterms 3, 5, 7 on both sides ✓.' },
    { t: 'callout', kind: 'mistake', text: '(AB)′ is NOT A′B′. Check row A = 1, B = 0: (AB)′ = 1 but A′B′ = 0. The correct form is A′ + B′.' },
    { t: 'check', id: 'b4c', q: { type: 'mcq', q: '(A + B + C)′ equals:', options: ['A′ + B′ + C′', 'A′B′C′', '(ABC)′', 'A′B′ + C′'], answer: 1, explain: 'Break the bar and change + to ·.' } }
  ] },
  /* ------------------------------------------------------------ 5 */
  { id: 'b5', title: '5. Duality, complement of a function', level: 2, blocks: [
    { t: 'p', text: '**Principle of duality**: if an identity is true, the identity obtained by swapping **+ with ·** and **0 with 1** is also true (variables and their complements are left unchanged). That is why the laws table has an OR form and an AND form on every line — each is the **dual** of the other. Example: the dual of A + A′B = A + B is A(A′ + B) = AB.' },
    { t: 'p', text: '**Complement of a function** F′: apply De Morgan repeatedly — swap + and ·, swap 0 and 1, **and** complement every literal. A quick method: take the dual of F and complement each literal. Keep the brackets so that the order of operations does not change.' },
    { t: 'table', title: 'Dual and complement are different', head: ['', 'Swap + and ·', 'Swap 0 and 1', 'Complement each variable', 'Example for A + BC′'], rows: [['Dual', 'yes', 'yes', 'no', 'A(B + C′)'], ['Complement', 'yes', 'yes', 'yes', 'A′(B′ + C)']] },
    { t: 'example', n: '5.1', level: 2, title: 'Complement by De Morgan',
      engine: { fn: 'boolComplement', args: ['AB + C'], expect: { complement: "(A' + B')C'", check: true } },
      problem: 'Find the complement of F = AB + C.',
      steps: ['F′ = (AB + C)′ = (AB)′ · C′ (De Morgan on the +).', '(AB)′ = A′ + B′ (De Morgan on the product).', 'F′ = **(A′ + B′)C′**.'],
      answer: '(A′ + B′)C′', verify: 'Row 110: F = 1, F′ = (0 + 0)·1 = 0 ✓; row 000: F = 0, F′ = (1 + 1)·1 = 1 ✓.' },
    { t: 'example', n: '5.2', level: 2, title: 'Complement of a product of sums',
      engine: { fn: 'boolComplement', args: ["(A + B)C'"], expect: { complement: "A'B' + C", check: true } },
      problem: 'Find the complement of F = (A + B)C′.',
      steps: ['F′ = ((A + B)C′)′ = (A + B)′ + (C′)′.', '= A′B′ + **C**.'],
      answer: 'A′B′ + C', verify: 'The truth table of F′ is the exact opposite of F in every row ✓.' },
    { t: 'example', n: '5.3', level: 2, title: 'Dual of an expression',
      engine: { fn: 'boolDual', args: ["AB + A'C + BC"], expect: { dual: "(A + B)(A' + C)(B + C)" } },
      problem: 'Write the dual of AB + A′C + BC.',
      steps: ['Swap every · with + and every + with ·, keeping complements.', 'AB → (A + B); A′C → (A′ + C); BC → (B + C); the + between terms becomes ·.', 'Dual: **(A + B)(A′ + C)(B + C)** — the POS form of the consensus theorem.'],
      answer: '(A + B)(A′ + C)(B + C)', verify: 'By duality, since AB + A′C + BC = AB + A′C, also (A + B)(A′ + C)(B + C) = (A + B)(A′ + C) ✓.' },
    { t: 'p', text: '**Why duality works.** Every postulate of Boolean algebra comes in a pair, one with + and 0 and one with · and 1 (see the laws table). Any proof that uses one set of postulates can be rewritten step by step with the other set, so every theorem automatically has a dual theorem. In practice this halves what you need to remember: learn the OR form, and the AND form follows.' },
    { t: 'example', n: '5.4', level: 3, title: 'A self-dual function',
      engine: { fn: 'boolEquiv', args: ['(A + B)(A + C)(B + C)', 'AB + AC + BC'], expect: { equal: true, left: [3, 5, 6, 7] } },
      problem: 'Show that the majority function M = AB + AC + BC equals its own dual.',
      steps: ['The dual of AB + AC + BC is (A + B)(A + C)(B + C).', 'Multiply the first two brackets: (A + B)(A + C) = A + BC (OR-distributive law).', '(A + BC)(B + C) = AB + AC + BCB + BCC = AB + AC + BC.', 'So the dual is the same function: M is **self-dual**.'],
      answer: 'Both are Σm(3, 5, 6, 7): the majority function is self-dual', verify: 'M is 1 when at least two of A, B, C are 1 — rows 011, 101, 110, 111 ✓.' },
    { t: 'callout', kind: 'trap', text: 'The dual of an expression is generally a different function. Only identities (equations) carry over by duality: if X = Y is true, then dual(X) = dual(Y) is true.' },
    { t: 'check', id: 'b5c', q: { type: 'mcq', q: 'The dual of A + 0 = A is:', options: ['A · 0 = A', 'A · 1 = A', 'A′ + 1 = A′', 'A + 1 = 1'], answer: 1, explain: 'Swap + → · and 0 → 1.' } }
  ] },
  /* ------------------------------------------------------------ 6 */
  { id: 'b6', title: '6. Minterms, maxterms and canonical SOP and POS', level: 2, blocks: [
    { t: 'p', text: 'A **sum of products (SOP)** is an OR of AND terms, like AB′ + C. A **product of sums (POS)** is an AND of OR terms, like (A + C)(B′ + C). A **minterm** is an AND term that contains **every variable once** (plain or complemented); it is 1 in exactly one row. A **maxterm** is an OR term with every variable once; it is 0 in exactly one row.' },
    { t: 'table', title: 'Minterms and maxterms of three variables', head: ['Row', 'A B C', 'Minterm (1 in this row)', 'Symbol', 'Maxterm (0 in this row)', 'Symbol'], rows: [['0', '000', 'A′B′C′', 'm0', 'A + B + C', 'M0'], ['1', '001', 'A′B′C', 'm1', 'A + B + C′', 'M1'], ['2', '010', 'A′BC′', 'm2', 'A + B′ + C', 'M2'], ['3', '011', 'A′BC', 'm3', 'A + B′ + C′', 'M3'], ['4', '100', 'AB′C′', 'm4', 'A′ + B + C', 'M4'], ['5', '101', 'AB′C', 'm5', 'A′ + B + C′', 'M5'], ['6', '110', 'ABC′', 'm6', 'A′ + B′ + C', 'M6'], ['7', '111', 'ABC', 'm7', 'A′ + B′ + C′', 'M7']] },
    { t: 'p', text: 'Rule: for a **minterm** write a variable plain where its bit is 1 and complemented where it is 0; for a **maxterm** do the opposite. Note that Mi = (mi)′. The **canonical SOP** is the sum of the minterms of the rows where F = 1, written **F = Σm(…)**; the **canonical POS** is the product of the maxterms of the rows where F = 0, written **F = ΠM(…)**. The two index lists together contain every row exactly once, so either form gives the other.' },
    { t: 'example', n: '6.1', level: 2, title: 'From an expression to both canonical forms',
      engine: { fn: 'boolExpr', args: ["AB' + C"], expect: { minterms: [1, 3, 4, 5, 7], maxterms: [0, 2, 6], canonicalSop: "A'B'C + A'BC + AB'C' + AB'C + ABC" } },
      problem: 'Write F(A, B, C) = AB′ + C in canonical SOP and canonical POS.',
      steps: ['AB′ is 1 in rows 100 and 101 (C can be anything) → m4, m5.', 'C is 1 in rows 001, 011, 101, 111 → m1, m3, m5, m7.', 'Union: F = **Σm(1, 3, 4, 5, 7)** = A′B′C + A′BC + AB′C′ + AB′C + ABC.', 'Missing rows 0, 2, 6: F = **ΠM(0, 2, 6)** = (A + B + C)(A + B′ + C)(A′ + B′ + C).'],
      answer: 'Σm(1, 3, 4, 5, 7) = ΠM(0, 2, 6)', verify: 'Row 110: AB′ = 0 and C = 0, so F = 0 — row 6 is indeed a maxterm ✓.' },
    { t: 'example', n: '6.2', level: 2, title: 'Converting Σm to ΠM',
      engine: { fn: 'canonicalConvert', args: [3, [1, 3, 5, 6]], expect: { maxterms: [0, 2, 4, 7], pos: "(A + B + C)(A + B' + C)(A' + B + C)(A' + B' + C')", functions: 256 } },
      problem: 'F(A, B, C) = Σm(1, 3, 5, 6). Write F as a product of maxterms.',
      steps: ['All rows: 0 to 7. Remove 1, 3, 5, 6 → 0, 2, 4, 7.', 'F = **ΠM(0, 2, 4, 7)** = (A + B + C)(A + B′ + C)(A′ + B + C)(A′ + B′ + C′).'],
      answer: 'ΠM(0, 2, 4, 7)', verify: 'Also F′ = Σm(0, 2, 4, 7): the complement has the missing minterms ✓.' },
    { t: 'p', text: '**How many functions?** With n variables a truth table has 2ⁿ rows, and each row can be 0 or 1, so there are **2^(2ⁿ)** different Boolean functions: 16 functions of 2 variables, 256 of 3 variables, 65,536 of 4 variables.' },
    { t: 'check', id: 'b6c', q: { type: 'mcq', q: 'The minterm m5 of variables A, B, C is:', options: ['AB′C', 'A′BC′', 'A′ + B + C′', 'ABC′'], answer: 0, explain: '5 = 101 → A, B′, C.' } }
  ] },
  /* ------------------------------------------------------------ 7 */
  { id: 'b7', title: '7. Karnaugh maps: layout and grouping rules', level: 2, blocks: [
    { t: 'p', text: 'A **Karnaugh map (K-map)** is a truth table drawn as a grid so that cells that are **next to each other differ in only one variable**. That is done by labelling rows and columns in **Gray code order 00, 01, 11, 10** (not 00, 01, 10, 11). Then two neighbouring 1s can be combined, because XY + XY′ = X: the variable that changes drops out.' },
    { t: 'svg', title: 'A 3-variable K-map', svg: kmap3Svg, caption: 'Minterm numbers sit in Gray order; the edges wrap round.' },
    { t: 'steps', title: 'Grouping rules', items: ['Put a 1 in each cell for a minterm of F (and X for don’t-cares).', 'Group 1s in rectangles of **1, 2, 4, 8 or 16 cells** (powers of 2) — no L-shapes, no groups of 3 or 6.', 'Make each group **as large as possible**, and use **as few groups as possible**; groups may **overlap**.', 'Groups may **wrap around** the edges; in a 4-variable map the **four corners** are neighbours.', 'Every 1 must be in at least one group.', 'Read each group: keep the variables that stay the same inside it (plain if 1, complemented if 0), drop the ones that change. A group of 2ᵏ cells removes k variables.'] },
    { t: 'table', title: 'Group size and literals left (4 variables)', head: ['Cells in group', 'Variables removed', 'Literals in the term'], rows: [['1', '0', '4'], ['2', '1', '3'], ['4', '2', '2'], ['8', '3', '1'], ['16', '4', '0 (F = 1)']] },
    { t: 'p', text: '**Why grouping is the same as algebra.** Two neighbouring cells differ in one variable, say ABC′ and ABC. Their sum is AB(C′ + C) = AB: the changing variable C disappears. A group of four is two such pairs that again differ in one variable, so a second variable disappears, and so on. The K-map simply lets the eye find all these combinations at once.' },
    { t: 'p', text: '**Map sizes.** A 2-variable map is 2 × 2 (A down, B across). A 3-variable map is 2 × 4 and a 4-variable map is 4 × 4, both with Gray order. For 5 variables, two 4 × 4 maps are drawn side by side (one for E = 0, one for E = 1); a cell is also a neighbour of the cell in the same position on the other map. Beyond 5 or 6 variables, maps become impractical and the tabular method of topic 11 is used.' },
    { t: 'hinglish', text: 'K-map mein rows aur columns Gray order 00, 01, 11, 10 mein likhte hain, taaki bagal wale cells mein sirf ek bit badle. 1s ko 2, 4, 8 ke rectangle mein group karo — jitna bada utna achha. Kinaare aapas mein jude hote hain, aur 4-variable map ke chaaron kone bhi.' },
    { t: 'check', id: 'b7c', q: { type: 'mcq', q: 'In a 4-variable K-map, a group of 4 cells gives a term with how many literals?', options: ['1', '2', '3', '4'], answer: 1, explain: '4 = 2² cells remove 2 of the 4 variables.' } }
  ] },
  /* ------------------------------------------------------------ 8 */
  { id: 'b8', title: '8. Minimising with K-maps (3 and 4 variables)', level: 3, blocks: [
    { t: 'example', n: '8.1', level: 2, title: 'Three variables',
      engine: { fn: 'sortedSop', args: [3, [0, 2, 3, 7]], expect: "A'C' + BC" },
      problem: 'Minimise F(A, B, C) = Σm(0, 2, 3, 7).',
      steps: ['Row A = 0 (cells m0 m1 m3 m2): 1, 0, 1, 1. Row A = 1 (m4 m5 m7 m6): 0, 0, 1, 0.', 'm0 and m2 are neighbours by wrap-round (columns 00 and 10): A = 0, C = 0 → **A′C′**.', 'm3 and m7 are in the same column 11: B = 1, C = 1 → **BC**.', 'm3 and m2 could also pair (A′B), but every 1 is already covered, so that group is not needed.'],
      answer: 'F = A′C′ + BC', verify: 'A′C′ gives m0, m2; BC gives m3, m7 — exactly the four minterms ✓.' },
    { t: 'svg', title: 'A 4-variable K-map with corner and wrap-round groups', svg: kmap4Svg, caption: 'Each group is a power-of-2 rectangle, possibly wrapping round.' },
    { t: 'example', n: '8.2', level: 3, title: 'Four variables with corners',
      engine: { fn: 'sortedSop', args: [4, [0, 1, 2, 5, 8, 9, 10]], expect: "A'C'D + B'C' + B'D'" },
      problem: 'Minimise F(A, B, C, D) = Σm(0, 1, 2, 5, 8, 9, 10).',
      steps: ['The corners m0, m2, m8, m10 are neighbours: B = 0 and D = 0 everywhere → **B′D′**.', 'm0, m1, m8, m9 form a 2 × 2 block across the top and bottom rows: B = 0, C = 0 → **B′C′**.', 'm5 is left: pair it with m1 (A = 0, C = 0, D = 1) → **A′C′D**.', 'F = B′C′ + B′D′ + A′C′D.'],
      answer: 'F = B′C′ + B′D′ + A′C′D', verify: 'Covered cells: {0,2,8,10} ∪ {0,1,8,9} ∪ {1,5} = {0,1,2,5,8,9,10} ✓.' },
    { t: 'example', n: '8.3', level: 2, title: 'One large group and two pairs of rows',
      engine: { fn: 'sortedSop', args: [4, [0, 1, 2, 4, 5, 6, 8, 9, 12, 13, 14]], expect: "A'D' + BD' + C'" },
      problem: 'Minimise F = Σm(0, 1, 2, 4, 5, 6, 8, 9, 12, 13, 14).',
      steps: ['Columns CD = 00 and 01 are all 1s (m0, 1, 4, 5, 12, 13, 8, 9): an 8-cell group with C = 0 → **C′**.', 'm2 and m6 (column CD = 10, rows 00 and 01) with m0 and m4 (wrap-round): A = 0, D = 0 → **A′D′**.', 'm6 and m14 with m4 and m12: B = 1, D = 0 → **BD′**.'],
      answer: 'F = C′ + A′D′ + BD′', verify: 'Only m3, m7, m10, m11, m15 are 0, and each of them has C = 1 with D = 1, or with A = 1 and B = 0 ✓.' },
    { t: 'example', n: '8.4', level: 3, title: 'A cyclic map: two equally good answers',
      engine: { fn: 'qmPrimes', args: [3, [0, 1, 2, 5, 6, 7]], expect: { primes: ['AB', 'AC', "A'B'", "A'C'", "BC'", "B'C"], essential: [] } },
      problem: 'Minimise F(A, B, C) = Σm(0, 1, 2, 5, 6, 7).',
      steps: ['Every 1 has exactly two neighbouring 1s, so the 1s form a ring: m0–m1–m5–m7–m6–m2–m0.', 'Six pairs are possible (A′B′, B′C, AC, AB, BC′, A′C′), and no pair is essential.', 'Three pairs that skip around the ring cover all six 1s: **A′B′ + BC′ + AC** or **A′C′ + B′C + AB**.'],
      answer: 'F = A′B′ + BC′ + AC (or the other ring, A′C′ + B′C + AB)', verify: 'Both answers have 3 terms and 6 literals; both cover exactly m0, 1, 2, 5, 6, 7 ✓.' },
    { t: 'callout', kind: 'mistake', text: 'Labelling the columns 00, 01, 10, 11 in normal binary order breaks the map: m1 and m2 would look like neighbours although they differ in two bits.' },
    { t: 'check', id: 'b8c', q: { type: 'mcq', q: 'F(A,B,C,D) = Σm(0, 2, 8, 10) simplifies to:', options: ['B′D′', 'A′C′', 'BD', 'A′B′'], answer: 0, explain: 'The four corners: B = 0 and D = 0.' } }
  ] },
  /* ------------------------------------------------------------ 9 */
  { id: 'b9', title: '9. Don’t-care conditions, prime and essential prime implicants', level: 3, blocks: [
    { t: 'p', text: 'Sometimes some input combinations **never occur** (for example the codes 1010–1111 in a BCD digit) or their output does not matter. These are **don’t-care** conditions, written **d(…)** and shown as **X** on the map. An X may be treated as 1 if it helps make a bigger group, and ignored otherwise. Don’t-cares are never required to be covered.' },
    { t: 'p', text: 'An **implicant** is any valid group of 1s (and Xs). A **prime implicant (PI)** is a group that cannot be made any bigger. An **essential prime implicant (EPI)** is a prime implicant that covers at least one 1 that **no other** prime implicant covers — it must be in every minimal answer. Method: (1) find all PIs; (2) take every EPI; (3) cover any remaining 1s with the fewest extra PIs.' },
    { t: 'example', n: '9.1', level: 3, title: 'Using don’t-cares',
      engine: { fn: 'qmPrimes', args: [4, [1, 3, 7, 11, 15], [0, 2, 5]], expect: { primes: ["A'B'", "A'D", 'CD'], essential: ['CD'], sop: "A'D + CD" } },
      problem: 'Minimise F = Σm(1, 3, 7, 11, 15) + d(0, 2, 5).',
      steps: ['Column CD = 11 holds m3, m7, m15, m11 — all 1s: a 4-cell group **CD**.', 'm1 is still uncovered. Using the X at m5 with m1, m3, m7 gives the group A′D (rows 00 and 01, columns 01 and 11).', 'A′B′ (m0, 1, 2, 3, using the Xs at m0 and m2) would also cover m1 and is just as small, so either works; here we take **A′D**.', 'The X at m0, m2 is left unused — that is allowed.'],
      answer: 'F = CD + A′D (prime implicants: A′B′, A′D, CD; essential: CD)', verify: 'CD covers 3, 7, 11, 15; A′D covers 1, 3, 5, 7 — all required 1s are covered ✓.' },
    { t: 'example', n: '9.2', level: 3, title: 'Don’t-cares in a BCD circuit',
      engine: { fn: 'qmPrimes', args: [4, [1, 3, 5, 7, 9], [10, 11, 12, 13, 14, 15]], expect: { sop: 'D', essential: ['D'] } },
      problem: 'A circuit takes one BCD digit ABCD (0–9) and outputs 1 for odd digits. Codes 10–15 never occur. Minimise F.',
      steps: ['F = Σm(1, 3, 5, 7, 9) + d(10, 11, 12, 13, 14, 15).', 'Columns CD = 01 and 11 hold m1, 3, 5, 7, 9 and the Xs 11, 13, 15: treating those Xs as 1 gives an 8-cell group with D = 1.', 'F = **D**.'],
      answer: 'F = D (the last bit)', verify: 'An odd binary number always ends in 1 ✓.' },
    { t: 'steps', title: 'Reading a map systematically (avoids extra groups)', items: ['Look at each 1 in turn. If it can belong to only one largest group, circle that group: it is an **essential prime implicant**.', 'Repeat until no such 1 is left.', 'Cover any 1s still uncovered with the largest groups possible, choosing the fewest groups.', 'Finally check each group: if every 1 in it is also inside some other group, the group is **redundant** — remove it.'] },
    { t: 'callout', kind: 'tip', text: 'Never make a group that contains only Xs, and never add a group just to cover an X.' },
    { t: 'check', id: 'b9c', q: { type: 'mcq', q: 'An essential prime implicant is one that:', options: ['contains a don’t-care', 'covers a 1 that no other prime implicant covers', 'has the most literals', 'covers the most cells'], answer: 1, explain: 'It must appear in every minimal cover.' } }
  ] },
  /* ------------------------------------------------------------ 10 */
  { id: 'b10', title: '10. Minimal product of sums (group the 0s)', level: 3, blocks: [
    { t: 'p', text: 'To get the **minimal POS**, group the **0s** of the map instead of the 1s. Each group of 0s gives a term of F′ in SOP form; then F = (F′)′ by De Morgan, which turns each product term into a sum term with every literal complemented. A shortcut while reading a group of 0s: write the variable **complemented if it is 1** in the group and **plain if it is 0**, inside an OR bracket.' },
    { t: 'example', n: '10.1', level: 3, title: 'POS of a 3-variable function',
      engine: { fn: 'minimizePos', args: [3, [0, 2, 3, 7]], expect: { pos: "(A' + C)(B + C')", fbarSop: "B'C + AC'" } },
      problem: 'Find the minimal POS of F(A, B, C) = Σm(0, 2, 3, 7).',
      steps: ['The 0s are m1, m4, m5, m6.', 'm1 and m5 (column BC = 01): B = 0, C = 1 → F′ term B′C → sum term **(B + C′)**.', 'm4 and m6 (row A = 1, columns 00 and 10, wrap-round): A = 1, C = 0 → F′ term AC′ → sum term **(A′ + C)**.', 'F = (A′ + C)(B + C′).'],
      answer: 'F = (A′ + C)(B + C′)', verify: 'Expanding: A′B + A′C′ + BC + CC′ = A′C′ + BC (+ A′B, a consensus term) — the same as the SOP answer of example 8.1 ✓.' },
    { t: 'example', n: '10.2', level: 3, title: 'POS of a 4-variable function',
      engine: { fn: 'minimizePos', args: [4, [0, 1, 2, 5, 8, 9, 10]], expect: { pos: "(A' + B')(B' + D)(C' + D')", zeros: [3, 4, 6, 7, 11, 12, 13, 14, 15] } },
      problem: 'Find the minimal POS of F = Σm(0, 1, 2, 5, 8, 9, 10).',
      steps: ['The 0s are m3, 4, 6, 7, 11, 12, 13, 14, 15.', 'Rows AB = 11 (m12–m15): A = 1, B = 1 → **(A′ + B′)**.', 'Column CD = 11 (m3, 7, 15, 11): C = 1, D = 1 → **(C′ + D′)**.', 'm4, m6, m12, m14 (rows 01 and 11, columns 00 and 10): B = 1, D = 0 → **(B′ + D)**.'],
      answer: 'F = (A′ + B′)(B′ + D)(C′ + D′)', verify: 'Same function as example 8.2: SOP needs 3 terms and 8 literals, POS 3 terms and 6 literals — here POS is cheaper ✓.' },
    { t: 'callout', kind: 'exam', text: 'If a question asks for the “minimal POS”, never write the SOP answer. Group the 0s, or find the minimal SOP of F′ and apply De Morgan.' },
    { t: 'check', id: 'b10c', q: { type: 'mcq', q: 'A group of 0s with A = 1 and C = 0 (B changing) gives which POS term?', options: ['(A + C′)', '(A′ + C)', 'AC′', 'A′C'], answer: 1, explain: 'Complement a variable that is 1, keep one that is 0.' } }
  ] },
  /* ------------------------------------------------------------ 11 */
  { id: 'b11', title: '11. The Quine–McCluskey (tabular) method', level: 3, blocks: [
    { t: 'p', text: 'K-maps are hard to use beyond 5 or 6 variables. The **Quine–McCluskey method** does the same job with a table, so it can be done by a computer (this platform’s K-map lab uses it). Steps:' },
    { t: 'steps', title: 'Quine–McCluskey', items: ['Write each minterm (and don’t-care) in binary and group them by the **number of 1s**.', 'Compare every term with every term in the next group; if they differ in exactly one bit, combine them, writing **–** in that bit, and tick both.', 'Repeat with the new terms (the dashes must be in the same places) until nothing more combines.', 'Every term that was never ticked is a **prime implicant**.', 'Make a **prime implicant chart** (PIs against required minterms). A minterm column with a single X marks an **essential PI**. Choose the EPIs, then the fewest extra PIs for what is left.'] },
    { t: 'example', n: '11.1', level: 3, title: 'Prime implicants by the table',
      engine: { fn: 'qmPrimes', args: [3, [0, 2, 3, 7]], expect: { primes: ["A'B", "A'C'", 'BC'], essential: ["A'C'", 'BC'] } },
      problem: 'Find the prime and essential prime implicants of F = Σm(0, 2, 3, 7).',
      steps: ['Groups by number of 1s: {000 (m0)}, {010 (m2)}, {011 (m3)}, {111 (m7)}.', 'Combine: m0, m2 → 0–0 (A′C′); m2, m3 → 01– (A′B); m3, m7 → –11 (BC). No further combining (dashes in different places).', 'Chart: m0 is covered only by A′C′, m7 only by BC → both are **essential**.', 'They also cover m2 and m3, so A′B is not needed: F = **A′C′ + BC**.'],
      answer: 'PIs: A′B, A′C′, BC; EPIs: A′C′, BC; F = A′C′ + BC', verify: 'Same answer as the K-map in example 8.1 ✓.' },
    { t: 'p', text: '**Why it suits computers.** Every step is a mechanical comparison of bit strings, so the method works for any number of variables and never depends on spotting a shape. When the chart has no essential column left and several choices remain (a cyclic chart), a systematic search such as **Petrick’s method** lists every way to cover the remaining minterms and picks the cheapest. The number of prime implicants can grow very fast with the number of variables, which is why large circuits are minimised with heuristic programs instead of exact search.' },
    { t: 'check', id: 'b11c', q: { type: 'mcq', q: 'In the Quine–McCluskey method, minterms are first grouped by:', options: ['their decimal value', 'the number of 1s in their binary form', 'Gray code order', 'the number of 0s after the first 1'], answer: 1, explain: 'Only terms in neighbouring groups can differ in exactly one bit.' } }
  ] },
  /* ------------------------------------------------------------ 12 */
  { id: 'b12', title: '12. NAND–NAND and NOR–NOR realisation', level: 3, blocks: [
    { t: 'p', text: 'A minimised SOP expression is a **two-level AND–OR** circuit. Replacing **every** gate by a NAND gives the same output: (by De Morgan) ((AB)′(CD)′)′ = AB + CD. Likewise a POS expression (OR–AND) becomes **NOR–NOR**. A single-literal term (like C′ in C′ + A′D′) needs its input inverted, since it goes straight to the second level.' },
    { t: 'svg', title: 'AND–OR to NAND–NAND', svg: nandSvg, caption: 'Same wiring, same output; only the gate type changes.' },
    { t: 'table', title: 'Two-level forms', head: ['Expression form', 'Circuit', 'All-NAND or all-NOR version'], rows: [['SOP  AB + CD', 'AND gates then OR', 'NAND–NAND'], ['POS  (A + B)(C + D)', 'OR gates then AND', 'NOR–NOR'], ['SOP  AB + CD', '—', 'NOR version needs inverters (or a NOR–NOR form of the POS)']] },
    { t: 'example', n: '12.1', level: 3, title: 'Gates needed for a function',
      engine: { fn: 'boolExpr', args: ["A'B'C' + A'BC' + AB'C' + ABC'"], expect: { minimalSop: "C'", minterms: [0, 2, 4, 6] } },
      problem: 'How many 2-input NAND gates are needed for F = A′B′C′ + A′BC′ + AB′C′ + ABC′ after simplification?',
      steps: ['Group: all four minterms m0, 2, 4, 6 have C = 0, the other bits change → F = **C′**.', 'C′ is a single NOT, made from **one** NAND with its inputs joined.', 'Without simplification you would need 4 three-input ANDs, a 4-input OR and inverters — simplification saves almost all the hardware.'],
      answer: 'F = C′: one NAND gate', verify: 'F is 1 exactly for even minterms, i.e. when the last bit C is 0 ✓.' },
    { t: 'example', n: '12.2', level: 3, title: 'XNOR as an equality check',
      engine: { fn: 'boolExpr', args: ["(A + B')(A' + B)"], expect: { minimalSop: "AB + A'B'", minterms: [0, 3] } },
      problem: 'What does F = (A + B′)(A′ + B) compute?',
      steps: ['Multiply out: AA′ + AB + A′B′ + BB′.', 'AA′ = 0 and BB′ = 0, so F = **AB + A′B′**.', 'That is 1 when A = B: it is the **XNOR** (equality) function.'],
      answer: 'F = AB + A′B′ = (A ⊕ B)′', verify: 'Only rows 00 and 11 give 1 ✓.' },
    { t: 'p', text: '**XOR from four NANDs.** Let N1 = (AB)′. Then N2 = (A·N1)′ and N3 = (B·N1)′, and Y = (N2·N3)′. Expanding: Y = A·N1 + B·N1 = (A + B)(AB)′ = (A + B)(A′ + B′) = AB′ + A′B = A ⊕ B. So XOR takes 4 NAND gates, a standard exam count. The dual circuit built from 4 NOR gates gives XNOR, and XNOR from NANDs needs 5 (the XOR circuit plus a NAND used as an inverter).' },
    { t: 'example', n: '12.3', level: 3, title: 'A POS circuit with NOR gates',
      engine: { fn: 'minimizePos', args: [3, [1, 3, 5, 6, 7]], expect: { pos: '(A + C)(B + C)' } },
      problem: 'Build F(A, B, C) = Σm(1, 3, 5, 6, 7) with NOR gates only.',
      steps: ['Minimal POS: the 0s are m0, m2, m4. Pairs m0–m2 give (A + C) and m0–m4 give (B + C): F = **(A + C)(B + C)**.', 'OR–AND form: two OR gates feeding an AND gate.', 'Replace all three by NOR gates: ((A + C)′ + (B + C)′)′ = (A + C)(B + C) by De Morgan.', 'So F needs **3 NOR gates**.'],
      answer: 'F = (A + C)(B + C): NOR–NOR with 3 gates', verify: 'Also F = AB + C (minimal SOP); (A + C)(B + C) = AB + C by the OR-distributive law ✓.' },
    { t: 'lab', lab: 'boolean', name: 'Boolean expression lab', text: 'Type any expression to get its truth table, Σm and ΠM lists, canonical SOP and POS, minimal SOP and POS, complement and dual, and test whether two expressions are equal.' },
    { t: 'lab', lab: 'kmap', name: 'K-map & Boolean minimiser', text: 'Enter minterms and don’t-cares for 2–4 variables; see the K-map grid, every prime implicant and the minimal SOP.' },
    { t: 'check', id: 'b12c', q: { type: 'mcq', q: 'A two-level POS circuit can be built with only:', options: ['NAND gates in NAND–NAND form', 'NOR gates in NOR–NOR form', 'XOR gates', 'NOT gates'], answer: 1, explain: 'OR–AND becomes NOR–NOR by De Morgan.' } }
  ] },
  /* ------------------------------------------------------------ 13 */
  { id: 'b13', title: '13. Exam facts, shortcuts and traps', level: 2, blocks: [
    { t: 'table', title: 'Quick facts', head: ['Topic', 'Fact'], rows: [
      ['Truth table rows', '2ⁿ for n inputs'], ['Functions of n variables', '2^(2ⁿ): 16, 256, 65,536'], ['Universal gates', 'NAND and NOR'],
      ['From NAND', 'NOT 1, AND 2, OR 3, XOR 4'], ['From NOR', 'NOT 1, OR 2, AND 3, XOR 5'], ['XOR', '1 when inputs differ; odd number of 1s for many inputs'], ['XNOR', '1 when inputs are equal'],
      ['De Morgan', '(A + B)′ = A′B′; (AB)′ = A′ + B′'], ['Absorption', 'A + AB = A; A(A + B) = A'], ['Redundant literal', 'A + A′B = A + B'], ['Consensus', 'AB + A′C + BC = AB + A′C'],
      ['Dual', 'swap + ↔ ·, 0 ↔ 1'], ['Complement', 'dual + complement every literal'], ['Minterm / maxterm', 'mi is 1 only in row i; Mi = mi′ is 0 only in row i'],
      ['K-map order', 'Gray code 00, 01, 11, 10; edges and corners wrap'], ['Group sizes', '1, 2, 4, 8, 16'], ['POS', 'group the 0s'], ['SOP circuit', 'NAND–NAND'], ['POS circuit', 'NOR–NOR']] },
    { t: 'callout', kind: 'trap', text: 'Six traps: (1) (AB)′ ≠ A′B′; (2) A + BC = (A + B)(A + C) is true in Boolean algebra; (3) the dual is not the complement; (4) K-map columns are in Gray order, so the third column is 11, not 10; (5) groups must be powers of 2 and rectangles; (6) a minimal answer is not always unique (cyclic maps).' },
    { t: 'steps', title: 'Fast method for a “minimise Σm(…)” question', items: ['Draw the map with Gray labels and write 1s (and Xs).', 'First circle any 1 that can join only one largest group (that group is essential).', 'Then cover the remaining 1s with the largest possible groups, fewest in number.', 'Read each group; check that every 1 is covered and no 0 is.', 'If the question says POS, repeat with the 0s.'] },
    { t: 'p', text: '**Where this chapter leads.** The half adder’s sum is an XOR and its carry an AND; a multiplexer is a canonical SOP; a comparator uses XNOR; and every K-map skill is used again to design the next-state logic of counters. Practise until a 4-variable map takes you under two minutes.' }
  ] }
  ],
  exam: {
    prelims: ['Truth tables and symbols of AND, OR, NOT, NAND, NOR, XOR, XNOR', 'Universal gates and gate counts', 'Boolean laws, absorption, redundant literal, consensus, De Morgan', 'Duality and complement of a function', 'Minterms, maxterms, Σm and ΠM, canonical forms, number of functions', 'K-maps for 2, 3 and 4 variables; Gray order; wrap-round and corners', 'Don’t-cares; prime and essential prime implicants', 'Minimal POS by grouping 0s', 'Quine–McCluskey tabulation', 'NAND–NAND and NOR–NOR realisation'],
    mains: [], pyqIds: [],
    note: 'No previous-year question text on this topic is available in this project’s verified sources, so none is shown as a PYQ. Boolean algebra and K-maps are listed in the digital logic part of the STET Computer Science syllabus (as reported; see the Official syllabus register).'
  },
  summary: {
    points: ['AND is 1 only for all 1s; OR is 0 only for all 0s; NOT inverts; NAND, NOR, XNOR add an inversion.', 'XOR is 1 when inputs differ (odd parity); XNOR when they are equal.', 'NAND and NOR are universal: NOT 1 gate; AND 2 NANDs or 3 NORs; OR 3 NANDs or 2 NORs.', 'Boolean algebra has A + A = A, A + 1 = 1 and A + BC = (A + B)(A + C).', 'Absorption A + AB = A, redundant literal A + A′B = A + B, consensus AB + A′C + BC = AB + A′C.', 'De Morgan: break the bar and change the sign; it works for any number of variables.', 'Dual: swap + and ·, 0 and 1; complement: the same plus complement every literal.', 'Canonical SOP = Σm of the 1-rows; canonical POS = ΠM of the 0-rows; the two lists are complementary.', 'K-maps use Gray order; groups are power-of-2 rectangles that may wrap; bigger and fewer is better.', 'Don’t-cares may help make bigger groups but need not be covered; essential PIs appear in every minimal answer.', 'Minimal POS: group the 0s and complement the literals; SOP → NAND–NAND, POS → NOR–NOR.'],
    dates: [['1854', 'George Boole publishes The Laws of Thought'], ['1937', 'Claude Shannon applies Boolean algebra to switching circuits'], ['1953', 'Maurice Karnaugh introduces the K-map'], ['1952–1956', 'Quine and McCluskey develop the tabulation method']],
    terms: [['Literal', 'a variable or its complement'], ['SOP / POS', 'sum of products / product of sums'], ['Minterm', 'AND of all variables, 1 in one row'], ['Maxterm', 'OR of all variables, 0 in one row'], ['Universal gate', 'a gate from which every function can be built'], ['Prime implicant', 'a group that cannot grow'], ['Essential PI', 'the only PI covering some 1'], ['Don’t-care', 'an input whose output does not matter'], ['Gray code', 'consecutive values differ in one bit'], ['Duality', 'swap + ↔ ·, 0 ↔ 1']],
    memory: ['De Morgan: “break the bar, change the sign”.', 'NAND for AND needs 2, for OR needs 3; NOR is the reverse.', 'K-map order: “00, 01, 11, 10”.', 'Groups: 1, 2, 4, 8, 16 — rectangles only, wrap allowed.', 'SOP → NAND–NAND; POS → NOR–NOR.']
  },
  formulaSheet: [['Rows in a truth table', '2ⁿ'], ['Number of functions', '2^(2ⁿ)'], ['De Morgan', '(A + B)′ = A′B′; (AB)′ = A′ + B′'], ['Absorption', 'A + AB = A'], ['Redundant literal', 'A + A′B = A + B'], ['Consensus', 'AB + A′C + BC = AB + A′C'], ['Distributive (OR)', 'A + BC = (A + B)(A + C)'], ['XOR', 'A ⊕ B = A′B + AB′'], ['XNOR', '(A ⊕ B)′ = AB + A′B′'], ['K-map group', '2ᵏ cells remove k variables']],
  practice: [
    { id: 'q1', type: 'mcq', difficulty: 'E', q: 'The output of a 2-input AND gate is 1 when:', options: ['any input is 1', 'both inputs are 1', 'both inputs are 0', 'inputs differ'], answer: 1, explain: 'AND needs every input to be 1.', label: 'AI-generated practice' },
    { id: 'q2', type: 'mcq', difficulty: 'E', q: 'Which gate is called the equality (coincidence) gate?', options: ['XOR', 'XNOR', 'NAND', 'NOR'], answer: 1, explain: 'XNOR is 1 when the inputs are equal.', label: 'AI-generated practice' },
    { id: 'q3', type: 'mcq', difficulty: 'E', q: 'A + 1 equals:', options: ['A', '0', '1', 'A′'], answer: 2, explain: 'Null law.', label: 'AI-generated practice' },
    { id: 'q4', type: 'mcq', difficulty: 'E', q: 'The minimum number of 2-input NAND gates needed for an OR gate is:', options: ['1', '2', '3', '4'], answer: 2, explain: 'Invert A and B (2 NANDs), then NAND them.', label: 'AI-generated practice' },
    { id: 'q5', type: 'mcq', difficulty: 'E', q: 'The minimum number of 2-input NOR gates needed for an AND gate is:', options: ['1', '2', '3', '4'], answer: 2, explain: 'Invert both inputs (2 NORs), then NOR.', label: 'AI-generated practice' },
    { id: 'q6', type: 'mcq', difficulty: 'M', q: 'A ⊕ B ⊕ C ⊕ D = 1 when the number of 1s among A, B, C, D is:', options: ['even', 'odd', 'zero', 'four'], answer: 1, explain: 'XOR chain = odd parity.', label: 'AI-generated practice', engine: { fn: 'boolExpr', args: ['A⊕B⊕C⊕D'], expect: { minterms: [1, 2, 4, 7, 8, 11, 13, 14] } } },
    { id: 'q7', type: 'mcq', difficulty: 'M', q: 'A + A′B simplifies to:', options: ['A', 'B', 'A + B', 'AB'], answer: 2, explain: 'Redundant literal rule.', label: 'AI-generated practice', engine: { fn: 'boolExpr', args: ["A + A'B"], expect: { minimalSop: 'A + B' } } },
    { id: 'q8', type: 'mcq', difficulty: 'M', q: 'A(A + B) simplifies to:', options: ['A', 'AB', 'A + B', 'B'], answer: 0, explain: 'Absorption.', label: 'AI-generated practice', engine: { fn: 'boolExpr', args: ['A(A + B)'], expect: { minimalSop: 'A' } } },
    { id: 'q9', type: 'mcq', difficulty: 'M', q: '(A + B)(A + B′) simplifies to:', options: ['A', 'B', 'AB', '1'], answer: 0, explain: 'A + BB′ = A.', label: 'AI-generated practice', engine: { fn: 'boolExpr', args: ["(A + B)(A + B')"], expect: { minimalSop: 'A' } } },
    { id: 'q10', type: 'mcq', difficulty: 'M', q: 'AB + AB′ + A′B simplifies to:', options: ['A + B', 'AB', 'A ⊕ B', '1'], answer: 0, explain: 'AB + AB′ = A; A + A′B = A + B.', label: 'AI-generated practice', engine: { fn: 'boolExpr', args: ["AB + AB' + A'B"], expect: { minimalSop: 'A + B' } } },
    { id: 'q11', type: 'mcq', difficulty: 'M', q: 'By De Morgan, (A′ + B)′ equals:', options: ['AB′', 'A′B′', 'A + B′', 'AB'], answer: 0, explain: '(A′)′·B′ = AB′.', label: 'AI-generated practice', engine: { fn: 'boolEquiv', args: ["(A' + B)'", "AB'"], expect: { equal: true } } },
    { id: 'q12', type: 'mcq', difficulty: 'M', q: 'Which identity is FALSE?', options: ['(AB)′ = A′ + B′', '(A + B)′ = A′B′', '(AB)′ = A′B′', 'A + A = A'], answer: 2, explain: 'They differ in rows 01 and 10.', label: 'AI-generated practice', engine: { fn: 'boolEquiv', args: ["(AB)'", "A'B'"], expect: { equal: false, differAt: ['01', '10'] } } },
    { id: 'q13', type: 'mcq', difficulty: 'M', q: 'The consensus theorem lets you remove which term from XY + X′Z + YZ?', options: ['XY', 'X′Z', 'YZ', 'none'], answer: 2, explain: 'YZ is the consensus of XY and X′Z.', label: 'AI-generated practice', engine: { fn: 'boolExpr', args: ["XY + X'Z + YZ"], expect: { minimalSop: "XY + X'Z" } } },
    { id: 'q14', type: 'mcq', difficulty: 'M', q: 'The dual of A + A′B = A + B is:', options: ['A(A′ + B) = AB', 'A′ + AB′ = A′ + B′', 'A · A′B = AB', 'A + AB = A'], answer: 0, explain: 'Swap + and ·.', label: 'AI-generated practice', engine: { fn: 'boolDual', args: ["A + A'B"], expect: { dual: "A(A' + B)" } } },
    { id: 'q15', type: 'mcq', difficulty: 'M', q: 'The complement of A + B′C is:', options: ['A′(B + C′)', 'A′ + B + C′', 'A′B′C', 'A(B + C′)'], answer: 0, explain: 'A′ · (B′C)′ = A′(B + C′).', label: 'AI-generated practice', engine: { fn: 'boolComplement', args: ["A + B'C"], expect: { complement: "A'(B + C')", check: true } } },
    { id: 'q16', type: 'mcq', difficulty: 'E', q: 'The maxterm M3 of A, B, C is:', options: ['A′BC', 'A + B′ + C′', 'A′ + B + C', 'A + B + C′'], answer: 1, explain: '3 = 011 → A plain, B and C complemented.', label: 'AI-generated practice' },
    { id: 'q17', type: 'mcq', difficulty: 'M', q: 'F(A, B, C) = Σm(0, 1, 4, 6). In ΠM form F is:', options: ['ΠM(2, 3, 5, 7)', 'ΠM(0, 1, 4, 6)', 'ΠM(1, 3, 5, 7)', 'ΠM(2, 3, 5, 6)'], answer: 0, explain: 'The missing minterms.', label: 'AI-generated practice', engine: { fn: 'canonicalConvert', args: [3, [0, 1, 4, 6]], expect: { maxterms: [2, 3, 5, 7] } } },
    { id: 'q18', type: 'mcq', difficulty: 'E', q: 'How many Boolean functions of 2 variables are there?', options: ['4', '8', '16', '256'], answer: 2, explain: '2^(2²) = 16.', label: 'AI-generated practice', engine: { fn: 'canonicalConvert', args: [2, [1, 2]], expect: { functions: 16 } } },
    { id: 'q19', type: 'mcq', difficulty: 'M', q: 'F = AB + C in Σm form (A, B, C) is:', options: ['Σm(1, 3, 5, 6, 7)', 'Σm(3, 5, 6, 7)', 'Σm(1, 3, 5, 7)', 'Σm(6, 7)'], answer: 0, explain: 'C gives 1, 3, 5, 7; AB gives 6, 7.', label: 'AI-generated practice', engine: { fn: 'boolExpr', args: ['AB + C'], expect: { minterms: [1, 3, 5, 6, 7] } } },
    { id: 'q20', type: 'mcq', difficulty: 'E', q: 'The column order of a K-map for two variables C, D is:', options: ['00, 01, 10, 11', '00, 01, 11, 10', '00, 10, 01, 11', '11, 10, 01, 00'], answer: 1, explain: 'Gray code.', label: 'AI-generated practice' },
    { id: 'q21', type: 'mcq', difficulty: 'M', q: 'F(A, B, C) = Σm(1, 3, 5, 7) simplifies to:', options: ['C', 'A', 'AC', 'B′C'], answer: 0, explain: 'All odd minterms: C = 1.', label: 'AI-generated practice', engine: { fn: 'sortedSop', args: [3, [1, 3, 5, 7]], expect: 'C' } },
    { id: 'q22', type: 'mcq', difficulty: 'M', q: 'F(A, B, C) = Σm(3, 5, 6, 7) (majority function) is:', options: ['AB + AC + BC', 'ABC', 'A + B + C', 'A ⊕ B ⊕ C'], answer: 0, explain: 'Three overlapping pairs around m7.', label: 'AI-generated practice', engine: { fn: 'sortedSop', args: [3, [3, 5, 6, 7]], expect: 'AB + AC + BC' } },
    { id: 'q23', type: 'mcq', difficulty: 'M', q: 'F(A, B, C, D) = Σm(4, 5, 6, 7, 12, 13, 14, 15) is:', options: ['B', 'AB', 'A′B', 'B + D'], answer: 0, explain: 'Rows AB = 01 and 11: B = 1.', label: 'AI-generated practice', engine: { fn: 'sortedSop', args: [4, [4, 5, 6, 7, 12, 13, 14, 15]], expect: 'B' } },
    { id: 'q24', type: 'mcq', difficulty: 'H', q: 'F(A, B, C, D) = Σm(0, 2, 5, 7, 8, 10, 13, 15) is:', options: ['BD + B′D′', 'B ⊕ D', 'BD', 'A′C′ + AC'], answer: 0, explain: 'Corners give B′D′; the centre block gives BD — an XNOR of B and D.', label: 'AI-generated practice', engine: { fn: 'sortedSop', args: [4, [0, 2, 5, 7, 8, 10, 13, 15]], expect: "BD + B'D'" } },
    { id: 'q25', type: 'mcq', difficulty: 'H', q: 'F(A, B, C, D) = Σm(0, 1, 4, 5, 6, 7, 8, 9, 14, 15) minimises to:', options: ['A′C′ + BC + B′C′', 'B′C′ + BC', 'A′B + C′', 'A′C′ + BC'], answer: 0, explain: 'B′C′ and BC are essential; one more group (A′C′ or A′B) covers m4/m5.', label: 'AI-generated practice', engine: { fn: 'qmPrimes', args: [4, [0, 1, 4, 5, 6, 7, 8, 9, 14, 15]], expect: { sop: "A'C' + BC + B'C'", essential: ['BC', "B'C'"] } } },
    { id: 'q26', type: 'mcq', difficulty: 'H', q: 'With don’t-cares, F = Σm(1, 3, 7, 11, 15) + d(0, 2, 5) has how many essential prime implicants?', options: ['0', '1', '2', '3'], answer: 1, explain: 'Only CD is essential (m11, m15).', label: 'AI-generated practice', engine: { fn: 'qmPrimes', args: [4, [1, 3, 7, 11, 15], [0, 2, 5]], expect: { essential: ['CD'] } } },
    { id: 'q27', type: 'mcq', difficulty: 'M', q: 'A group of 8 cells in a 4-variable K-map gives a term with:', options: ['1 literal', '2 literals', '3 literals', '4 literals'], answer: 0, explain: '8 = 2³ removes 3 variables.', label: 'AI-generated practice' },
    { id: 'q28', type: 'mcq', difficulty: 'H', q: 'The minimal POS of F(A, B, C) = Σm(1, 3, 5, 6, 7) is:', options: ['(A + C)(B + C)', '(A + B)(B + C)', 'AB + C', '(A′ + C)(B′ + C)'], answer: 0, explain: '0s at m0, m2, m4: groups (m0, m2) → A + C and (m0, m4) → B + C.', label: 'AI-generated practice', engine: { fn: 'minimizePos', args: [3, [1, 3, 5, 6, 7]], expect: { pos: '(A + C)(B + C)' } } },
    { id: 'q29', type: 'mcq', difficulty: 'H', q: 'The minimal POS of F(A, B, C) = Σm(4, 6, 7) is:', options: ['A(B + C′)', 'AB + AC′', '(A + B)(A + C′)', 'A(B′ + C)'], answer: 0, explain: '0s m0–m3 → A; m5 → (A′ + B + C′) combined with m1 → (B + C′).', label: 'AI-generated practice', engine: { fn: 'minimizePos', args: [3, [4, 6, 7]], expect: { pos: "A(B + C')" } } },
    { id: 'q30', type: 'mcq', difficulty: 'M', q: 'A function of A and B with F = Σm(0, 1, 2) is the:', options: ['NAND function', 'NOR function', 'XOR function', 'AND function'], answer: 0, explain: 'Only row 11 is 0: (AB)′.', label: 'AI-generated practice', engine: { fn: 'boolExpr', args: ["(AB)'"], expect: { minterms: [0, 1, 2], minimalSop: "A' + B'" } } },
    { id: 'q31', type: 'mcq', difficulty: 'M', q: 'A two-level SOP circuit is most directly implemented using:', options: ['NOR–NOR', 'NAND–NAND', 'XOR–XOR', 'NOT–AND'], answer: 1, explain: 'AND–OR → NAND–NAND.', label: 'AI-generated practice' },
    { id: 'q32', type: 'mcq', difficulty: 'M', q: 'In Quine–McCluskey, 0110 and 0111 combine to:', options: ['011–', '01–0', '0–11', 'they cannot combine'], answer: 0, explain: 'They differ only in the last bit.', label: 'AI-generated practice' },
    { id: 'q33', type: 'mcq', difficulty: 'H', q: 'Σm(0, 1, 2, 5, 6, 7) of A, B, C has how many essential prime implicants?', options: ['0', '2', '3', '6'], answer: 0, explain: 'The map is cyclic: every 1 is covered by two PIs.', label: 'AI-generated practice', engine: { fn: 'qmPrimes', args: [3, [0, 1, 2, 5, 6, 7]], expect: { essential: [] } } },
    { id: 'q34', type: 'mcq', difficulty: 'M', q: 'Which statement about don’t-cares is correct?', options: ['every X must be covered', 'an X may be used as 1 to enlarge a group', 'an X must be treated as 0', 'a group may contain only Xs'], answer: 1, explain: 'Use them only when helpful.', label: 'AI-generated practice' },
    { id: 'q35', type: 'mcq', difficulty: 'H', q: 'XY′ + X′Y equals:', options: ['X ⊕ Y', '(X ⊕ Y)′', 'X + Y', 'XY'], answer: 0, explain: '1 when the inputs differ.', label: 'AI-generated practice', engine: { fn: 'boolEquiv', args: ["XY' + X'Y", 'X⊕Y'], expect: { equal: true } } }
  ],
  flashcards: [
    { q: 'NAND output 0 when?', a: 'Only when all inputs are 1.' }, { q: 'NOR output 1 when?', a: 'Only when all inputs are 0.' },
    { q: 'XOR of many inputs?', a: '1 for an odd number of 1s (odd parity).' }, { q: 'Universal gates?', a: 'NAND and NOR.' },
    { q: 'NANDs for AND / OR?', a: '2 / 3.' }, { q: 'NORs for AND / OR?', a: '3 / 2.' },
    { q: 'De Morgan?', a: '(A + B)′ = A′B′; (AB)′ = A′ + B′.' }, { q: 'Absorption?', a: 'A + AB = A; A(A + B) = A.' },
    { q: 'A + A′B = ?', a: 'A + B.' }, { q: 'Consensus?', a: 'AB + A′C + BC = AB + A′C.' },
    { q: 'Dual?', a: 'Swap + and ·, 0 and 1.' }, { q: 'Complement of F?', a: 'Dual of F with every literal complemented.' },
    { q: 'Minterm m6 (A,B,C)?', a: 'ABC′.' }, { q: 'Σm and ΠM lists?', a: 'Complementary: together they list every row once.' },
    { q: 'K-map order?', a: 'Gray code 00, 01, 11, 10.' }, { q: 'Essential prime implicant?', a: 'The only PI that covers some 1.' },
    { q: 'Minimal POS method?', a: 'Group the 0s; complement literals that are 1.' }, { q: 'SOP / POS circuits?', a: 'NAND–NAND / NOR–NOR.' }
  ]
});
})();
