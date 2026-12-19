/* FULL CHAPTER — Automata, Regular Languages, Context-Free Grammars and Compiler Design:
   alphabets, strings, languages and the Chomsky hierarchy (Types 3, 2, 1, 0); Deterministic Finite Automata (DFA)
   formal 5-tuple, transition tables, diagrams and minimal-state design; Non-Deterministic Finite Automata (NFA),
   epsilon-NFA, subset construction (2^n bound) and Myhill-Nerode / partition DFA minimisation; Regular Expressions,
   Arden's theorem, closure properties of regular languages and the Pumping Lemma; Context-Free Grammars (CFG),
   leftmost/rightmost derivations, parse trees and ambiguity resolution; Pushdown Automata (PDA, DPDA vs NPDA),
   Turing Machines, Church-Turing thesis and decidability (Halting Problem); Compiler architecture, 6 phases
   (front-end analysis vs back-end synthesis), Symbol Table and Error Handler with full statement trace; Lexical
   analysis (tokens, lexemes, patterns, C token counting, input buffering, Lex/Flex); Syntax analysis (Top-down LL(1),
   left recursion elimination, left factoring, FIRST/FOLLOW sets vs Bottom-up shift-reduce and LR(0)/SLR(1)/LALR(1)/CLR(1)
   hierarchy); Intermediate code generation (AST, Three-Address Code: quadruples, triples, indirect triples, basic blocks)
   and machine-independent code optimization; exam facts, traps and revision strategy.
   Covers syllabus chapters TOC.1 (Automata and languages), TOC.2 (Grammars and machines) and CD.1 (Compiler basics)
   for Bihar STET Paper II and BPSC TRE Higher Secondary Computer Science.
   Written for Bihar Exam Academy 2027 (original explanations). Practice questions are AI-generated (labelled). */
(function () {
var S = 'font-family:var(--sans)';
function t(x, y, s, o) { o = o || {}; return '<text x="' + x + '" y="' + y + '" font-size="' + (o.size || 13) + '"' + (o.anchor ? ' text-anchor="' + o.anchor + '"' : '') + (o.bold ? ' font-weight="700"' : '') + (o.mono ? ' font-family="var(--mono)"' : '') + ' fill="' + (o.fill || 'var(--ink)') + '">' + s + '</text>'; }
function rect(x, y, w, h, fill, rx, stroke) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (rx == null ? 4 : rx) + '" fill="' + fill + '" stroke="' + (stroke || 'var(--line)') + '"/>'; }
function line(x1, y1, x2, y2, col, w, dash) { return '<path d="M' + x1 + ',' + y1 + ' L' + x2 + ',' + y2 + '" stroke="' + (col || 'var(--ink2)') + '" stroke-width="' + (w || 1.4) + '" fill="none"' + (dash ? ' stroke-dasharray="5 4"' : '') + '/>'; }
function circ(cx, cy, r, fill, stroke) { return '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="' + (fill || 'var(--surface)') + '" stroke="' + (stroke || 'var(--ink2)') + '" stroke-width="1.6"/>'; }
function head(x1, y1, x2, y2, col) { var a = Math.atan2(y2 - y1, x2 - x1), h = 7; return '<path d="M' + x2 + ',' + y2 + ' L' + (x2 - h * Math.cos(a - 0.4)).toFixed(1) + ',' + (y2 - h * Math.sin(a - 0.4)).toFixed(1) + ' L' + (x2 - h * Math.cos(a + 0.4)).toFixed(1) + ',' + (y2 - h * Math.sin(a + 0.4)).toFixed(1) + ' Z" fill="' + (col || 'var(--ink2)') + '"/>'; }
function arrow(x1, y1, x2, y2, col, dash) { return line(x1, y1, x2, y2, col, col ? 1.8 : 1.4, dash) + head(x1, y1, x2, y2, col); }
var HI = 'var(--accent-soft, #fde8c8)', DIM = 'var(--surface2, #eef0f3)', OK = 'var(--ok-soft, #d8f0dc)', ACC = 'var(--accent, #c2410c)';

/* 1. Chomsky Hierarchy concentric rings SVG */
var chomskySvg = (function () {
  var o = '<svg viewBox="0 0 680 310" role="img" aria-label="Chomsky Hierarchy shown as four nested rings: Type 3 Regular languages inside Type 2 Context-Free languages, inside Type 1 Context-Sensitive languages, inside Type 0 Recursively Enumerable languages, with their matching automata and example languages." style="' + S + ';max-width:680px;width:100%">';
  o += t(340, 22, 'Chomsky Hierarchy: Strict Inclusion (Type 3 ⊂ Type 2 ⊂ Type 1 ⊂ Type 0)', { anchor: 'middle', size: 14, bold: true });
  o += '<ellipse cx="340" cy="172" rx="315" ry="126" fill="' + DIM + '" stroke="var(--line)" stroke-width="1.6"/>';
  o += '<ellipse cx="340" cy="188" rx="242" ry="98" fill="var(--surface)" stroke="var(--ink2)" stroke-width="1.5"/>';
  o += '<ellipse cx="340" cy="204" rx="172" ry="70" fill="' + HI + '" stroke="' + ACC + '" stroke-width="1.6"/>';
  o += '<ellipse cx="340" cy="220" rx="102" ry="42" fill="' + OK + '" stroke="' + ACC + '" stroke-width="1.8"/>';
  o += t(340, 74, 'Type 0: Recursively Enumerable (Unrestricted) — Turing Machine (TM)', { anchor: 'middle', size: 12, bold: true });
  o += t(340, 115, 'Type 1: Context-Sensitive (CSG) — Linear Bounded Automaton (LBA)  e.g. aⁿbⁿcⁿ', { anchor: 'middle', size: 11.5, bold: true });
  o += t(340, 158, 'Type 2: Context-Free (CFG) — Pushdown Automaton (PDA)  e.g. aⁿbⁿ', { anchor: 'middle', size: 11.5, bold: true, fill: ACC });
  o += t(340, 214, 'Type 3: Regular (RG)', { anchor: 'middle', size: 12, bold: true });
  o += t(340, 233, 'Finite Automaton (DFA/NFA)', { anchor: 'middle', size: 11, fill: 'var(--ink2)' });
  o += t(340, 249, 'e.g. (0+1)*01', { anchor: 'middle', size: 11, mono: true, fill: ACC });
  return o + '</svg>';
})();

/* 2. DFA State Diagram SVG (strings over {0,1} ending in 01) */
var dfaSvg = (function () {
  var o = '<svg viewBox="0 0 680 220" role="img" aria-label="Deterministic Finite Automaton for binary strings ending in 01. Three states: q0 is the start state, q1 represents strings ending in 0, and q2 is the double-circled accepting state representing strings ending in 01." style="' + S + ';max-width:680px;width:100%">';
  o += t(340, 22, 'Minimal DFA for L = { w ∈ {0, 1}* | w ends with 01 } (3 states)', { anchor: 'middle', size: 13.5, bold: true });
  // Start arrow into q0
  o += arrow(62, 126, 134, 126, ACC) + t(84, 116, 'Start', { anchor: 'middle', size: 11, bold: true, fill: ACC });
  // States: q0 (164, 126), q1 (340, 126), q2 (520, 126)
  o += circ(164, 126, 28, DIM, 'var(--ink2)') + t(164, 131, 'q0', { anchor: 'middle', size: 14, bold: true, mono: true });
  o += circ(340, 126, 28, HI, ACC) + t(340, 131, 'q1', { anchor: 'middle', size: 14, bold: true, mono: true });
  o += circ(520, 126, 28, OK, ACC) + circ(520, 126, 22, 'none', ACC) + t(520, 131, 'q2', { anchor: 'middle', size: 14, bold: true, mono: true });
  // Self-loop on q0 for 1
  o += '<path d="M148,101 C134,54 194,54 180,101" fill="none" stroke="var(--ink2)" stroke-width="1.6"/>' + head(184, 90, 180, 101, 'var(--ink2)');
  o += t(164, 58, '1', { anchor: 'middle', size: 12, bold: true, mono: true });
  // Self-loop on q1 for 0
  o += '<path d="M324,101 C310,54 370,54 356,101" fill="none" stroke="var(--ink2)" stroke-width="1.6"/>' + head(360, 90, 356, 101, 'var(--ink2)');
  o += t(340, 58, '0', { anchor: 'middle', size: 12, bold: true, mono: true });
  // q0 -> q1 on 0
  o += arrow(192, 126, 312, 126, ACC) + t(252, 117, '0', { anchor: 'middle', size: 12, bold: true, mono: true, fill: ACC });
  // q1 -> q2 on 1
  o += arrow(368, 126, 492, 126, ACC) + t(430, 117, '1', { anchor: 'middle', size: 12, bold: true, mono: true, fill: ACC });
  // q2 -> q1 on 0 (curved below)
  o += '<path d="M500,148 Q430,190 360,148" fill="none" stroke="var(--ink2)" stroke-width="1.5"/>' + head(372, 155, 360, 148, 'var(--ink2)');
  o += t(430, 182, '0', { anchor: 'middle', size: 12, bold: true, mono: true });
  // q2 -> q0 on 1 (wide curve below)
  o += '<path d="M510,152 Q340,224 174,152" fill="none" stroke="var(--ink2)" stroke-width="1.5" stroke-dasharray="5 3"/>' + head(186, 158, 174, 152, 'var(--ink2)');
  o += t(340, 206, '1', { anchor: 'middle', size: 12, bold: true, mono: true });
  return o + '</svg>';
})();

/* 3. Ambiguous Parse Trees SVG (id + id * id) */
var parseTreeSvg = (function () {
  var o = '<svg viewBox="0 0 680 265" role="img" aria-label="Two distinct parse trees for the string id plus id times id under the ambiguous grammar E produces E plus E or E times E or id. The left tree groups (id plus id) times id; the right tree groups id plus (id times id)." style="' + S + ';max-width:680px;width:100%">';
  o += t(340, 20, 'Ambiguity: Two Distinct Parse Trees for "id + id * id" (E → E + E | E * E | id)', { anchor: 'middle', size: 13, bold: true });
  // Left panel: (id + id) * id
  o += rect(14, 34, 316, 218, 'var(--surface)', 8);
  o += t(172, 54, 'Tree 1: (id + id) * id  [+ evaluated first]', { anchor: 'middle', size: 11.5, bold: true, fill: ACC });
  // Edges left tree
  o += line(172, 82, 108, 128) + line(172, 82, 172, 128) + line(172, 82, 236, 128);
  o += line(108, 128, 56, 182) + line(108, 128, 108, 182) + line(108, 128, 160, 182);
  o += line(56, 182, 56, 224) + line(160, 182, 160, 224) + line(236, 128, 236, 182);
  // Nodes left tree
  [[172, 82, 'E', HI], [108, 128, 'E', HI], [172, 128, '*', DIM], [236, 128, 'E', HI], [56, 182, 'E', HI], [108, 182, '+', DIM], [160, 182, 'E', HI], [236, 182, 'id', OK], [56, 224, 'id', OK], [160, 224, 'id', OK]].forEach(function (n) {
    o += circ(n[0], n[1], 14, n[3], n[3] === HI ? ACC : 'var(--ink2)') + t(n[0], n[1] + 4, n[2], { anchor: 'middle', size: 11, bold: true, mono: true });
  });
  // Right panel: id + (id * id)
  o += rect(350, 34, 316, 218, 'var(--surface)', 8);
  o += t(508, 54, 'Tree 2: id + (id * id)  [* evaluated first]', { anchor: 'middle', size: 11.5, bold: true, fill: ACC });
  o += line(508, 82, 444, 128) + line(508, 82, 508, 128) + line(508, 82, 572, 128);
  o += line(444, 128, 444, 182);
  o += line(572, 128, 520, 182) + line(572, 128, 572, 182) + line(572, 128, 624, 182);
  o += line(520, 182, 520, 224) + line(624, 182, 624, 224);
  [[508, 82, 'E', HI], [444, 128, 'E', HI], [508, 128, '+', DIM], [572, 128, 'E', HI], [444, 182, 'id', OK], [520, 182, 'E', HI], [572, 182, '*', DIM], [624, 182, 'E', HI], [520, 224, 'id', OK], [624, 224, 'id', OK]].forEach(function (n) {
    o += circ(n[0], n[1], 14, n[3], n[3] === HI ? ACC : 'var(--ink2)') + t(n[0], n[1] + 4, n[2], { anchor: 'middle', size: 11, bold: true, mono: true });
  });
  return o + '</svg>';
})();

/* 4. Six Phases of a Compiler Pipeline with Symbol Table & Error Handler SVG */
var compilerSvg = (function () {
  var o = '<svg viewBox="0 0 680 350" role="img" aria-label="Six phases of a compiler arranged vertically: Lexical, Syntax, and Semantic Analysis in the Front-End, followed by Intermediate Code Generation, Code Optimization, and Target Code Generation in the Back-End. Symbol Table on the left and Error Handler on the right connect to all six phases." style="' + S + ';max-width:680px;width:100%">';
  o += t(340, 20, 'Six Phases of a Compiler (Analysis Front-End + Synthesis Back-End)', { anchor: 'middle', size: 13.5, bold: true });
  // Side bars: Symbol Table (left) & Error Handler (right)
  o += rect(16, 46, 108, 282, OK, 8, ACC);
  o += t(70, 178, 'Symbol', { anchor: 'middle', size: 13, bold: true }) + t(70, 196, 'Table', { anchor: 'middle', size: 13, bold: true }) + t(70, 216, '(All 6 phases)', { anchor: 'middle', size: 10.5, fill: 'var(--ink2)' });
  o += rect(556, 46, 108, 282, HI, 8, ACC);
  o += t(610, 178, 'Error', { anchor: 'middle', size: 13, bold: true }) + t(610, 196, 'Handler', { anchor: 'middle', size: 13, bold: true }) + t(610, 216, '(All 6 phases)', { anchor: 'middle', size: 10.5, fill: 'var(--ink2)' });
  // Front-end and Back-end group boxes
  o += rect(144, 42, 392, 138, 'none', 8, ACC);
  o += t(528, 56, 'FRONT-END (Analysis)', { anchor: 'end', size: 10, bold: true, fill: ACC });
  o += rect(144, 190, 392, 142, 'none', 8, 'var(--ink2)');
  o += t(528, 204, 'BACK-END (Synthesis)', { anchor: 'end', size: 10, bold: true, fill: 'var(--ink2)' });
  var phases = [
    ['1. Lexical Analyser (Scanner)', 'Characters → Token stream', 58, HI],
    ['2. Syntax Analyser (Parser)', 'Tokens → Parse Tree / AST', 100, HI],
    ['3. Semantic Analyser', 'Type checking & decorated AST', 142, HI],
    ['4. Intermediate Code Generator', 'AST → Three-Address Code (TAC)', 206, DIM],
    ['5. Code Optimiser', 'Machine-independent improvements', 248, DIM],
    ['6. Target Code Generator', 'Register alloc → Machine / ASM', 290, OK]
  ];
  phases.forEach(function (p, i) {
    o += rect(160, p[2], 360, 32, p[3], 6);
    o += t(174, p[2] + 20, p[0], { size: 11.5, bold: true });
    o += t(510, p[2] + 20, p[1], { anchor: 'end', size: 10.5, fill: 'var(--ink2)' });
    // Connectors to Symbol Table and Error Handler
    o += line(124, p[2] + 16, 160, p[2] + 16, 'var(--ink2)', 1.2, true);
    o += line(520, p[2] + 16, 556, p[2] + 16, 'var(--ink2)', 1.2, true);
    if (i < phases.length - 1) {
      o += arrow(340, p[2] + 32, 340, phases[i + 1][2], ACC);
    }
  });
  return o + '</svg>';
})();

/* 5. Top-Down vs Bottom-Up Parser Power Hierarchy SVG */
var parserHierSvg = (function () {
  var o = '<svg viewBox="0 0 680 250" role="img" aria-label="Comparison of Top-Down and Bottom-Up parser classes. Top-Down includes Recursive Descent and LL(1). Bottom-Up shows the strict power inclusion LR(0) inside SLR(1) inside LALR(1) inside CLR(1)." style="' + S + ';max-width:680px;width:100%">';
  o += t(340, 22, 'Parser Taxonomy and LR Power Hierarchy: LR(0) ⊂ SLR(1) ⊂ LALR(1) ⊂ CLR(1)', { anchor: 'middle', size: 13, bold: true });
  // Left box: Top-Down
  o += rect(16, 40, 210, 194, 'var(--surface)', 8);
  o += t(121, 62, 'Top-Down Parsers', { anchor: 'middle', size: 13, bold: true, fill: ACC });
  o += t(121, 79, 'Leftmost Derivation (LMD)', { anchor: 'middle', size: 11, fill: 'var(--ink2)' });
  o += rect(34, 94, 174, 48, DIM, 6) + t(121, 114, 'Recursive Descent', { anchor: 'middle', size: 11.5, bold: true }) + t(121, 132, 'May backtrack; no left rec.', { anchor: 'middle', size: 10, fill: 'var(--ink2)' });
  o += rect(34, 154, 174, 64, HI, 6, ACC) + t(121, 175, 'LL(1) Predictive', { anchor: 'middle', size: 12, bold: true }) + t(121, 193, 'No backtracking; FIRST/FOLLOW', { anchor: 'middle', size: 10, fill: 'var(--ink2)' }) + t(121, 209, 'LL(1) ⊂ CLR(1)', { anchor: 'middle', size: 10.5, bold: true, mono: true, fill: ACC });
  // Right box: Bottom-Up nested boxes
  o += rect(248, 40, 416, 194, 'var(--surface)', 8);
  o += t(456, 62, 'Bottom-Up Parsers (Shift-Reduce, Reverse RMD)', { anchor: 'middle', size: 12.5, bold: true, fill: ACC });
  o += rect(266, 76, 380, 146, DIM, 8, 'var(--ink2)') + t(636, 94, 'CLR(1) / LR(1) — Most powerful, largest table', { anchor: 'end', size: 10.5, bold: true });
  o += rect(280, 104, 344, 108, 'var(--surface)', 8, ACC) + t(614, 122, 'LALR(1) — Same states as SLR(1) (Yacc/Bison)', { anchor: 'end', size: 10.5, bold: true, fill: ACC });
  o += rect(294, 132, 294, 70, HI, 8, ACC) + t(578, 150, 'SLR(1) — Uses FOLLOW sets', { anchor: 'end', size: 10.5, bold: true });
  o += rect(308, 160, 224, 34, OK, 6, ACC) + t(420, 181, 'LR(0) — No lookahead', { anchor: 'middle', size: 11, bold: true });
  return o + '</svg>';
})();

BEA.reg.lesson({
  id: 'cs-toc-compiler',
  title: 'Automata, Regular Languages, Context-Free Grammars and Compiler Design',
  kind: 'full',
  verifiedNote: 'All derivations, state counts, subset constructions, DFA minimisations, FIRST/FOLLOW tables, token counts and Three-Address Code translations have been independently verified step-by-step against Hopcroft, Motwani & Ullman (Introduction to Automata Theory, Languages, and Computation, 3rd ed.), Michael Sipser (Introduction to the Theory of Computation, 3rd ed.), and Aho, Lam, Sethi & Ullman (Compilers: Principles, Techniques, and Tools, 2nd ed. — the Dragon Book). Practice questions are AI-generated (labelled).',
  intro: {
    about: 'A complete, textbook-standard chapter unifying Theory of Computation (TOC.1 Automata and languages; TOC.2 Grammars and machines) and Compiler Design (CD.1 Compiler basics). It covers formal alphabets, strings, languages and the Chomsky hierarchy; DFA design, NFA/epsilon-NFA subset construction and DFA minimisation; regular expressions, Arden’s theorem, closure properties and the Pumping Lemma; context-free grammars, parse trees and ambiguity; pushdown automata, Turing machines and decidability; and the full six-phase compiler pipeline from lexical analysis and LL(1)/LR parsing to Three-Address Code and machine-independent code optimization.',
    why: 'Automata theory and compiler design form one of the highest-leverage scoring blocks in Bihar STET Paper II (Computer Science) and BPSC TRE Higher Secondary CS. Questions are crisp, objective and heavily mathematical: Chomsky hierarchy matching, minimal DFA state counts, NFA-to-DFA bounds, Pumping Lemma non-regularity, CFG ambiguity, compiler phase ordering, C token counting, FIRST/FOLLOW sets, LR parser hierarchy and Three-Address Code optimisation appear repeatedly.',
    outcomes: [
      'Define alphabets, strings, languages and classify any grammar or language into Type 3, Type 2, Type 1 or Type 0 of the Chomsky hierarchy with its corresponding automaton.',
      'Design minimal DFAs for pattern, divisibility and parity languages, convert NFAs and epsilon-NFAs to DFAs via subset construction, and minimise DFAs using equivalence partitioning.',
      'Write regular expressions, apply Arden’s theorem and closure properties, and prove non-regularity of languages such as a^{n}b^{n} using the Pumping Lemma.',
      'Construct leftmost/rightmost derivations and parse trees for CFGs, detect ambiguity (expressions and dangling else), and rewrite grammars with precedence and associativity.',
      'Explain how Pushdown Automata (DPDA vs NPDA) recognise CFLs, how Turing Machines model general computation under the Church–Turing thesis, and why the Halting Problem is undecidable.',
      'Trace a source statement through all six phases of a compiler alongside the Symbol Table and Error Handler, count C lexical tokens accurately, compute FIRST/FOLLOW sets for LL(1) parsing, compare LR(0)/SLR(1)/LALR(1)/CLR(1), and generate/optimise Three-Address Code.'
    ],
    prereq: [
      'Discrete Mathematics basics: sets, relations, equivalence classes, functions and mathematical induction',
      'Basic familiarity with C programming syntax (expressions, loops, identifiers, operators) and tree/stack data structures'
    ]
  },
  topics: [
    {
      id: 't1',
      title: '1. Alphabets, strings, languages and the Chomsky hierarchy',
      level: 1,
      blocks: [
        { t: 'p', text: '**Theory of Computation (TOC)** asks three fundamental questions: *What problems can a machine solve? How much memory does it need? And how cleanly can we describe legal inputs?* Every real-world compiler, text-search utility (`grep`), network protocol parser and programming language rests on these mathematical foundations. Before building any automaton or compiler, we define four precise building blocks: **symbols**, **alphabets**, **strings** and **languages**.' },
        { t: 'terms', items: [
          ['Alphabet (Σ)', 'A finite, non-empty set of indivisible symbols. Examples: binary alphabet `Σ = {0, 1}`, lowercase English alphabet `Σ = {a, b, ..., z}`, or ASCII character set.'],
          ['String (or word, w)', 'A finite sequence of symbols chosen from an alphabet `Σ`. For example, `01101` is a string over `{0, 1}`.'],
          ['Empty string (ε)', 'The unique string containing zero symbols. Its length is `|ε| = 0`. Note that `ε` is a string, whereas `∅` is an empty set of strings — `{ε} ≠ ∅`!'],
          ['Length of a string (|w|)', 'The total number of symbol positions in `w`. For `w = 01101`, `|w| = 5`.'],
          ['Kleene Star (Σ^{*})', 'The set of **all** finite strings over `Σ`, including the empty string `ε`. Formally, `Σ^{*} = Σ^{0} ∪ Σ^{1} ∪ Σ^{2} ∪ ...`, where `Σ^{0} = {ε}`.'],
          ['Kleene Plus (Σ^{+})', 'The set of all **non-empty** finite strings over `Σ`: `Σ^{+} = Σ^{*} − {ε} = Σ^{1} ∪ Σ^{2} ∪ ...`.'],
          ['Formal Language (L)', 'Any subset of `Σ^{*}`, i.e., `L ⊆ Σ^{*}`. A language may be finite (like `{0, 01, 11}`) or infinite (like all valid C programs).']
        ] },
        { t: 'h', text: 'Operations on strings and languages' },
        { t: 'p', text: 'Two strings `u` and `v` can be joined by **concatenation** `uv`, whose length satisfies `|uv| = |u| + |v|`. The empty string acts as the identity element: `εw = wε = w`. The **reversal** `w^{R}` writes the symbols of `w` backwards (`(abc)^{R} = cba`), and satisfies `(uv)^{R} = v^{R}u^{R}`. A **prefix** of `w` is any leading substring (including `ε` and `w`), a **suffix** is any trailing substring, and a **substring** is any contiguous block inside `w`. If a string has length `n` with all distinct characters, it has `n + 1` prefixes, `n + 1` suffixes, and `n(n + 1)/2 + 1` substrings (counting `ε` once).' },
        { t: 'p', text: 'If an alphabet `Σ` has `|Σ| = m` symbols, then there are exactly **`m^{k}`** distinct strings of length `k` (`|Σ^{k}| = |Σ|^{k}`). The number of strings of length *at most* `k` is the geometric sum `1 + m + m^{2} + ... + m^{k} = (m^{k+1} − 1) / (m − 1)` for `m > 1` (and `k + 1` when `m = 1`). Notice also an essential set distinction: `∅` contains zero strings (`|∅| = 0`), while `{ε}` contains one string (`|{ε}| = 1`). Consequently, `L · ∅ = ∅`, whereas `L · {ε} = L`, and `∅^{*} = {ε}` while `∅^{+} = ∅`.' },
        { t: 'example', n: '1.1', level: 1, title: 'Counting strings over an alphabet', problem: 'Given `Σ = {0, 1}` (so `|Σ| = 2`), find: (a) the number of strings of exact length 4, (b) the number of strings of length at most 4, and (c) the number of strings of length at most 3 over a ternary alphabet `Σ_{3} = {a, b, c}`.', recognise: 'Exact length `k` uses `|Σ|^{k}`; length `≤ k` sums `|Σ|^{0}` through `|Σ|^{k}`.', method: 'Apply `|Σ^{k}| = m^{k}` and the geometric sum `(m^{k+1} − 1) / (m − 1)`.', steps: [
          '(a) Exact length 4 over `{0, 1}`: `2^{4} = 16` strings (from `0000` to `1111`).',
          '(b) Length `≤ 4` over `{0, 1}`: `2^{0} + 2^{1} + 2^{2} + 2^{3} + 2^{4} = 1 + 2 + 4 + 8 + 16 = 31` strings. Formula check: `(2^{5} − 1)/(2 − 1) = 31`.',
          '(c) Length `≤ 3` over `{a, b, c}` (`m = 3`): `3^{0} + 3^{1} + 3^{2} + 3^{3} = 1 + 3 + 9 + 27 = 40` strings. Formula check: `(3^{4} − 1)/(3 − 1) = 80/2 = 40`.'
        ], answer: '(a) 16, (b) 31, (c) 40.', verify: 'Don’t forget `|Σ^{0}| = 1` for the empty string `ε`; omitting `ε` gives 30 and 39, which is a classic exam error.' },
        { t: 'h', text: 'The Chomsky Hierarchy (1956)' },
        { t: 'p', text: 'In 1956, linguist and computer scientist **Noam Chomsky** classified all formal grammars into four nested levels — **Type 3, Type 2, Type 1 and Type 0** — ordered from the most restricted (simplest) to the most general (most powerful). Every formal grammar is a 4-tuple `G = (V, T, P, S)` where `V` is a finite set of non-terminals (variables), `T` is a finite set of terminals (`V ∩ T = ∅`), `P` is a finite set of production rules `α → β`, and `S ∈ V` is the start symbol. Restricting the shape of the production rules `α → β` directly determines which abstract machine is needed to recognise the generated language.' },
        { t: 'svg', svg: chomskySvg, title: 'The Chomsky Hierarchy as concentric language classes', caption: 'Every regular language is context-free, every context-free language is context-sensitive, and every context-sensitive language is recursively enumerable — and every inclusion is strict.' },
        { t: 'table', title: 'Complete Chomsky Hierarchy reference table (memorise every column)', head: ['Type', 'Language & Grammar', 'Production rule form', 'Recognising Automaton', 'Canonical Example'], rows: [
          ['Type 3', 'Regular Language / Regular Grammar (RG)', '`A → aB` or `A → a` (right-linear); or `A → Ba` or `A → a` (left-linear)', 'Finite Automaton (DFA / NFA / ε-NFA)', '`(0 + 1)^{*}01`, `a^{*}b^{*}`, tokens in C'],
          ['Type 2', 'Context-Free Language (CFL) / CFG', '`A → γ` where `A ∈ V` (single non-terminal) and `γ ∈ (V ∪ T)^{*}`', 'Pushdown Automaton (PDA = FA + 1 stack)', '`{ a^{n}b^{n} | n ≥ 0 }`, balanced parentheses, C syntax'],
          ['Type 1', 'Context-Sensitive Language (CSL) / CSG', '`αAβ → αγβ` with `|LHS| ≤ |RHS|` (non-contracting, `γ ≠ ε`)', 'Linear Bounded Automaton (LBA = TM with bounded tape)', '`{ a^{n}b^{n}c^{n} | n ≥ 1 }`, `{ ww | w ∈ {a,b}^{*} }`'],
          ['Type 0', 'Recursively Enumerable (RE) / Unrestricted', '`α → β` where `α ∈ (V ∪ T)^{+}` has at least one variable, `β ∈ (V ∪ T)^{*}`', 'Turing Machine (TM = FA + infinite tape)', 'Halting language `L_{H}`, any computable function']
        ] },
        { t: 'callout', kind: 'analogy', title: 'Memory ladder of the four machines', text: 'Think of the four automata as four workers solving puzzles with different scratchpads: a **Finite Automaton** has *no* scratchpad (only its fixed mental state); a **PDA** gets a *stack of plates* (LIFO memory — great for matching pairs like `a^{n}b^{n}`); an **LBA** gets a *notebook no longer than the input itself*; and a **Turing Machine** gets an *infinite roll of paper*.' },
        { t: 'example', n: '1.2', level: 1, title: 'Classifying languages in the Chomsky Hierarchy', problem: 'Identify the **smallest** (most restricted) Chomsky class and its recognising automaton for each language: (a) `L_{1} = { a^{n}b^{m} | n, m ≥ 0 }`, (b) `L_{2} = { a^{n}b^{n} | n ≥ 0 }`, (c) `L_{3} = { a^{n}b^{n}c^{n} | n ≥ 1 }`, (d) `L_{4} = { w ∈ {0, 1}^{*} | w has equal 0s and 1s }`.', recognise: 'Check how much counting/matching memory each language requires.', method: 'No unbounded counting → Regular; one pair count → CFL; three-way equal count → CSL.', steps: [
          '(a) `L_{1} = a^{*}b^{*}`: `n` and `m` are independent, so no counting is needed. **Type 3 (Regular)**, recognised by a **DFA**.',
          '(b) `L_{2} = { a^{n}b^{n} }`: must remember unbounded `n` to match `b`s against `a`s (one stack suffices). **Type 2 (Context-Free)**, recognised by a **PDA**.',
          '(c) `L_{3} = { a^{n}b^{n}c^{n} }`: a single stack empties after matching `b`s, leaving nothing to verify `c`s. **Type 1 (Context-Sensitive)**, recognised by an **LBA**.',
          '(d) `L_{4}`: equal `0`s and `1`s in any order can be tracked by pushing unmatched symbols onto one stack and popping on the opposite symbol. **Type 2 (Context-Free)**, recognised by a **PDA**.'
        ], answer: 'L_{1}: Type 3 (FA); L_{2}: Type 2 (PDA); L_{3}: Type 1 (LBA); L_{4}: Type 2 (PDA).', verify: 'Notice the sharp contrast: `a^{n}b^{m}` is Regular, `a^{n}b^{n}` is Context-Free, and `a^{n}b^{n}c^{n}` is Context-Sensitive.' },
        { t: 'callout', kind: 'trap', title: 'Right-linear + Left-linear mixed is NOT Regular!', text: 'A Type 3 grammar must be **purely** right-linear (`A → aB | a`) OR **purely** left-linear (`A → Ba | a`). If you mix both forms in the same grammar (e.g., `S → aA`, `A → Sb | ε`), it generates `{ a^{n}b^{n} }`, which is a **Type 2 (Context-Free)** language, not regular!' },
        { t: 'hinglish', text: '**Hinglish recap:** `Σ` symbols ka set hai, `ε` empty string (`|ε| = 0`), aur `Σ^{*}` mein `ε` samet saari finite strings hoti hain. Chomsky Hierarchy ka seedha kram yaad rakho: **Type 3 (Regular → FA) ⊂ Type 2 (CFG → PDA) ⊂ Type 1 (CSG → LBA) ⊂ Type 0 (Unrestricted → Turing Machine)**. `a^{n}b^{m}` Regular hai, `a^{n}b^{n}` Context-Free hai, aur `a^{n}b^{n}c^{n}` Context-Sensitive hai.' }
      ]
    },
    {
      id: 't2',
      title: '2. Deterministic Finite Automata (DFA): formal model, tables and state-count design',
      level: 1,
      blocks: [
        { t: 'p', text: 'A **Deterministic Finite Automaton (DFA)** is the simplest model of computation. It reads an input string one symbol at a time from left to right, moving through a finite set of internal states. The word **deterministic** carries two strict guarantees: (1) from every state and for every input symbol in `Σ`, there is **exactly one** outgoing transition (no choice and no missing transitions), and (2) `ε`-transitions (moving without consuming input) are **forbidden**.' },
        { t: 'h', text: 'Formal 5-tuple definition of a DFA' },
        { t: 'p', text: 'Formally, a DFA is a 5-tuple **`M = (Q, Σ, δ, q_{0}, F)`**, where:' },
        { t: 'list', items: [
          '**`Q`**: A finite, non-empty set of states (e.g., `{q_{0}, q_{1}, q_{2}}`).',
          '**`Σ`**: A finite input alphabet (e.g., `{0, 1}`).',
          '**`δ : Q × Σ → Q`**: The transition function. Given a current state `q ∈ Q` and an input symbol `a ∈ Σ`, `δ(q, a)` returns the **single** next state. Because `δ` is a total function, a DFA with `|Q|` states and `|Σ|` input symbols has exactly `|Q| × |Σ|` entries in its transition table.',
          '**`q_{0} ∈ Q`**: The unique initial (start) state, marked with an incoming arrow in state diagrams.',
          '**`F ⊆ Q`**: The set of final (accepting) states, drawn with a **double circle** in state diagrams. Note that `F` can be empty (`F = ∅`, accepting `∅`) or equal to all of `Q` (`F = Q`, accepting `Σ^{*}`).'
        ] },
        { t: 'p', text: 'To process an entire string `w = a_{1}a_{2}...a_{n}`, we extend `δ` to the **extended transition function** `δ^{*}(q, w)` recursively: `δ^{*}(q, ε) = q` and `δ^{*}(q, wa) = δ(δ^{*}(q, w), a)`. A string `w` is **accepted** by `M` if and only if `δ^{*}(q_{0}, w) ∈ F`. The **language accepted by `M`** is `L(M) = { w ∈ Σ^{*} | δ^{*}(q_{0}, w) ∈ F }`. Any language accepted by at least one DFA is, by definition, a **Regular Language**.' },
        { t: 'h', text: 'How to design minimal DFAs systematically' },
        { t: 'p', text: 'The secret to designing a DFA with the **minimum number of states** is to ask: *"What is the minimal piece of information about the prefix seen so far that I must remember to decide acceptance?"* Each distinct memory condition becomes one state. For example, to check whether a string ends with a pattern of length `k`, you only need to track the longest suffix of the input so far that matches a prefix of the pattern (`0, 1, 2, ..., k` matched characters → typically `k + 1` states). For divisibility by `n`, you only need to track the current remainder modulo `n` (`0, 1, ..., n − 1` → `n` states). For strings that must *start* with a specific pattern, you also need a **dead (trap) state** that captures any string violating the prefix and loops on all inputs forever.' },
        { t: 'svg', svg: dfaSvg, title: 'Minimal 3-state DFA accepting binary strings ending in 01', caption: 'State q0 remembers "no useful suffix", q1 remembers "last symbol was 0", and accepting state q2 remembers "last two symbols were 01".' },
        { t: 'example', n: '2.1', level: 1, title: 'Minimal DFA for binary strings ending in 01', problem: 'Design a minimal DFA over `Σ = {0, 1}` accepting all strings ending in `01`. Give its 5-tuple, transition table, and trace `w_{1} = 1001` and `w_{2} = 1010`.', recognise: 'Pattern of length 2 at the end → track how many characters of `01` are currently matched (0, 1 or 2).', method: 'Define 3 states: `q_{0}` (neither `0` nor `01`), `q_{1}` (ends in `0`), `q_{2}` (ends in `01`, accepting).', steps: [
          '5-tuple: `Q = {q_{0}, q_{1}, q_{2}}`, `Σ = {0, 1}`, start `q_{0}`, final `F = {q_{2}}`.',
          'Transitions from `q_{0}`: on `0` → `q_{1}` (matched `0`); on `1` → `q_{0}` (still no match).',
          'Transitions from `q_{1}`: on `0` → `q_{1}` (last symbol is still `0`!); on `1` → `q_{2}` (matched `01`).',
          'Transitions from `q_{2}`: on `0` → `q_{1}` (starts a fresh `0`); on `1` → `q_{0}` (suffix is now `11`, no match).',
          'Trace `1001`: `q_{0} —1→ q_{0} —0→ q_{1} —0→ q_{1} —1→ q_{2} ∈ F` (**Accepted**).',
          'Trace `1010`: `q_{0} —1→ q_{0} —0→ q_{1} —1→ q_{2} —0→ q_{1} ∉ F` (**Rejected**).'
        ], answer: 'Minimal DFA requires 3 states (`q_{0}, q_{1}, q_{2}`); `1001` is accepted and `1010` is rejected.', verify: 'Check `δ(q_{1}, 0) = q_{1}` — a common mistake is sending `0` back to `q_{0}`, which wrongly rejects `001`.' },
        { t: 'table', title: 'Transition table for DFA accepting strings ending in 01', head: ['State', 'Meaning (prefix seen so far)', 'On input `0`', 'On input `1`'], rows: [
          ['`→ q_{0}`', 'Empty or ends in `1` (not `01`)', '`q_{1}`', '`q_{0}`'],
          ['`q_{1}`', 'Ends in `0`', '`q_{1}`', '`q_{2}`'],
          ['`* q_{2}`', 'Ends in `01` (Accepting)', '`q_{1}`', '`q_{0}`']
        ] },
        { t: 'example', n: '2.2', level: 2, title: 'Minimal DFA for binary numbers divisible by 3', problem: 'Construct a minimal DFA over `Σ = {0, 1}` that accepts binary representations (MSB first, including `ε` as 0) of integers divisible by 3. Trace `110` (decimal 6), `1001` (decimal 9), and `101` (decimal 5).', recognise: 'Divisibility by `k` requires tracking remainder `r ∈ {0, 1, ..., k − 1}` → `k = 3` states.', method: 'When bit `b ∈ {0, 1}` is appended to a binary number of value `v`, the new value is `2v + b`, so the new remainder is `(2r + b) mod 3`.', steps: [
          'States: `r_{0}` (rem 0, start and accepting), `r_{1}` (rem 1), `r_{2}` (rem 2).',
          'From `r_{0}`: on `0` → `(2×0+0) mod 3 = 0` (`r_{0}`); on `1` → `(2×0+1) mod 3 = 1` (`r_{1}`).',
          'From `r_{1}`: on `0` → `(2×1+0) mod 3 = 2` (`r_{2}`); on `1` → `(2×1+1) mod 3 = 0` (`r_{0}`).',
          'From `r_{2}`: on `0` → `(2×2+0) mod 3 = 1` (`r_{1}`); on `1` → `(2×2+1) mod 3 = 2` (`r_{2}`).',
          'Trace `110` (6): `r_{0} —1→ r_{1} —1→ r_{0} —0→ r_{0}` (**Accept**).',
          'Trace `1001` (9): `r_{0} —1→ r_{1} —0→ r_{2} —0→ r_{1} —1→ r_{0}` (**Accept**).',
          'Trace `101` (5): `r_{0} —1→ r_{1} —0→ r_{2} —1→ r_{2}` (**Reject**, remainder 2).'
        ], answer: 'Minimal DFA has exactly 3 states (`r_{0}, r_{1}, r_{2}`); `110` and `1001` are accepted, `101` is rejected.', verify: 'In general, divisibility by `n` in any base `B` needs at most `n` states using `δ(r, d) = (B·r + d) mod n`.' },
        { t: 'example', n: '2.3', level: 1, title: 'Minimal DFA state counts for parity and length-mod-k languages', problem: 'Find the minimum number of states in a DFA over `{0, 1}` for: (a) strings with an even number of `0`s, (b) strings with an even number of `0`s AND an odd number of `1`s, (c) strings of length divisible by 4 (`|w| mod 4 = 0`), and (d) strings starting with `101`.', recognise: 'Count distinct equivalence classes of prefixes; combine independent conditions by Cartesian product.', method: 'Compute states for each condition and include a dead state whenever a prefix can become permanently invalid.', steps: [
          '(a) Even number of `0`s: track parity of `0`s (`q_{even}` start/accept, `q_{odd}`). Input `0` toggles state; `1` self-loops. Minimum = **2 states**.',
          '(b) Even `0`s AND odd `1`s: product of 2 parity states for `0` × 2 parity states for `1` = `{(E,E), (E,O), (O,E), (O,O)}`, start `(E,E)`, final `(E,O)`. Minimum = `2 × 2 =` **4 states**.',
          '(c) `|w| mod 4 = 0`: cycle of 4 states `q_{0} → q_{1} → q_{2} → q_{3} → q_{0}` on both `0` and `1`, with `q_{0}` start & final. Minimum = **4 states**.',
          '(d) Starts with `101`: need `q_{0}` (start), `q_{1}` (saw `1`), `q_{2}` (saw `10`), `q_{3}` (saw `101`, accept & self-loop on `0, 1`), PLUS 1 dead state `q_{dead}` for any mismatch. Minimum = `3 + 2 =` **5 states**.'
        ], answer: '(a) 2 states, (b) 4 states, (c) 4 states, (d) 5 states.', verify: 'Remember the shortcut: "starts with string of length `k`" needs `k + 2` states (because of the dead state), whereas "ends with string of length `k`" or "contains substring of length `k`" needs `k + 1` states!' },
        { t: 'callout', kind: 'shortcut', title: 'High-speed minimal DFA state-count shortcuts', text: 'Over `{0, 1}`: (1) **Ends with** a specific string of length `k` → **`k + 1` states**. (2) **Contains** a specific substring of length `k` → **`k + 1` states**. (3) **Starts with** a specific string of length `k` → **`k + 2` states** (includes 1 dead state). (4) **Exact length `k`** → **`k + 2` states** (includes 1 dead state for length `> k`). (5) **`k`-th symbol from right is `1`** → **`2^{k}` states**.' },
        { t: 'hinglish', text: '**Hinglish recap:** DFA mein har state se har input symbol par **sirf ek** transition hota hai aur `ε`-move mana hai. State-count shortcuts yaad rakho: length `k` par **end/contain** → `k + 1` states; length `k` se **start** → `k + 2` states (ek dead state); `n` se divisible → `n` states; aur **right se `k`-th bit `1`** → `2^{k}` states!' }
      ]
    },
    {
      id: 't3',
      title: '3. NFA, ε-NFA, subset construction and DFA minimisation',
      level: 2,
      blocks: [
        { t: 'p', text: 'Designing a DFA directly can feel tedious when a machine has to guess where a pattern begins. A **Non-Deterministic Finite Automaton (NFA)** relaxes the rules: from a state `q` on input `a`, the machine may transition to **zero, one, or multiple** states simultaneously. In an **`ε`-NFA**, it may also jump along `ε`-transitions without reading any input symbol.' },
        { t: 'p', text: 'Formally, an NFA is a 5-tuple `N = (Q, Σ, δ, q_{0}, F)` where the only structural change is the codomain of the transition function: **`δ : Q × Σ → 2^{Q}`** (the power set of `Q`, i.e., the set of all subsets of `Q`). For an `ε`-NFA, **`δ : Q × (Σ ∪ {ε}) → 2^{Q}`**. An NFA accepts a string `w` if **at least one** computation path from `q_{0}` reading `w` ends in an accepting state in `F`.' },
        { t: 'h', text: 'Equivalence of DFA, NFA and ε-NFA (Rabin–Scott Theorem)' },
        { t: 'p', text: 'A landmark theorem by **Michael Rabin and Dana Scott (1959)** proves that **DFAs, NFAs and `ε`-NFAs have the exact same computational power**: every language accepted by an NFA or `ε`-NFA is also accepted by some DFA, and vice versa. Non-determinism adds **convenience and compactness**, *not* extra language-recognition power. However, converting an `n`-state NFA into an equivalent DFA using **Subset Construction (Power Set Construction)** can require up to **`2^{n}` states** in the worst case (because each DFA state represents a subset of `Q`, and `Q` has `2^{n}` subsets). This exponential blowup is tight: the language "strings whose `n`-th symbol from the right is `1`" has an `(n + 1)`-state NFA but requires `2^{n}` states in any minimal DFA.' },
        { t: 'table', title: 'DFA vs NFA vs ε-NFA comparison', head: ['Feature', 'DFA', 'NFA', 'ε-NFA'], rows: [
          ['Transition function `δ`', '`Q × Σ → Q` (single state)', '`Q × Σ → 2^{Q}` (subset of states)', '`Q × (Σ ∪ {ε}) → 2^{Q}`'],
          ['`ε`-transitions allowed?', 'No', 'No', 'Yes'],
          ['Missing transitions?', 'Not allowed (total function)', 'Allowed (`δ(q, a) = ∅`)', 'Allowed'],
          ['Language power', 'Regular languages (Type 3)', 'Regular languages (identical!)', 'Regular languages (identical!)'],
          ['Typical state count', 'Larger (up to `2^{n}` from `n`-state NFA)', 'Compact and easier to design', 'Most compact (used in regex → NFA)']
        ] },
        { t: 'example', n: '3.1', level: 2, title: 'NFA-to-DFA Subset Construction (2nd-last symbol is 1)', problem: 'Consider the 3-state NFA for `L = { w ∈ {0, 1}* | 2nd-last symbol of w is 1 }`: `Q = {q_{0}, q_{1}, q_{2}}`, start `q_{0}`, final `F = {q_{2}}`, with `δ(q_{0}, 0) = {q_{0}}`, `δ(q_{0}, 1) = {q_{0}, q_{1}}`, `δ(q_{1}, 0) = δ(q_{1}, 1) = {q_{2}}`, `δ(q_{2}, 0) = δ(q_{2}, 1) = ∅`. Convert it to an equivalent DFA using subset construction.', recognise: 'Start from `{q_{0}}` and repeatedly compute `δ_{D}(S, a) = ⋃_{p ∈ S} δ_{N}(p, a)` for every newly discovered subset `S`.', method: 'Track only reachable subsets of `Q`; mark any subset containing `q_{2}` as accepting.', steps: [
          'Start state `A = {q_{0}}`: `δ_{D}(A, 0) = {q_{0}} = A`; `δ_{D}(A, 1) = {q_{0}, q_{1}} = B`.',
          'From `B = {q_{0}, q_{1}}`: `δ_{D}(B, 0) = δ(q_{0}, 0) ∪ δ(q_{1}, 0) = {q_{0}} ∪ {q_{2}} = {q_{0}, q_{2}} = C`; `δ_{D}(B, 1) = {q_{0}, q_{1}} ∪ {q_{2}} = {q_{0}, q_{1}, q_{2}} = D`.',
          'From `C = {q_{0}, q_{2}}`: `δ_{D}(C, 0) = {q_{0}} ∪ ∅ = A`; `δ_{D}(C, 1) = {q_{0}, q_{1}} ∪ ∅ = B`.',
          'From `D = {q_{0}, q_{1}, q_{2}}`: `δ_{D}(D, 0) = {q_{0}, q_{2}} = C`; `δ_{D}(D, 1) = {q_{0}, q_{1}, q_{2}} = D`.',
          'Accepting states (all subsets containing `q_{2}`): `F_{D} = {C, D}`.'
        ], answer: 'The equivalent DFA has 4 reachable states (`A, B, C, D`), with start `A` and accepting `{C, D}`.', verify: 'Check `2^{2} = 4` states — exact match with the `2^{k}` lower bound for `k = 2`! Out of `2^{3} = 8` possible subsets, only 4 are reachable.' },
        { t: 'h', text: 'ε-Closure and eliminating ε-transitions' },
        { t: 'p', text: 'In an `ε`-NFA, the **`ε`-closure** of a state `q`, written `ε-closure(q)`, is the set of all states reachable from `q` by following zero or more `ε`-transitions (so `q` is **always** in `ε-closure(q)`). For a set of states `S`, `ε-closure(S) = ⋃_{q ∈ S} ε-closure(q)`. When converting an `ε`-NFA to a DFA, the DFA start state is `ε-closure(q_{0})`, and for any DFA state `S` and symbol `a ∈ Σ`, the next DFA state is `ε-closure(⋃_{p ∈ S} δ(p, a))`.' },
        { t: 'example', n: '3.2', level: 2, title: 'Computing ε-closure in an ε-NFA', problem: 'An `ε`-NFA has states `{q_{0}, q_{1}, q_{2}, q_{3}}` with `ε`-transitions `q_{0} —ε→ q_{1}`, `q_{1} —ε→ q_{2}`, and `a`-transition `q_{1} —a→ q_{3}`, `q_{3} —ε→ q_{2}`. Find `ε-closure(q_{0})`, `ε-closure(q_{3})`, and the DFA transition from start state `ε-closure(q_{0})` on input `a`.', recognise: 'Include the state itself plus every state reachable via any chain of `ε`-arrows.', method: 'Follow `ε`-edges transitively, then apply `a`-transitions and take `ε-closure` again.', steps: [
          '`ε-closure(q_{0}) = {q_{0}, q_{1}, q_{2}}` (via `q_{0} → q_{1} → q_{2}`).',
          '`ε-closure(q_{3}) = {q_{3}, q_{2}}` (via `q_{3} → q_{2}`).',
          'From `S_{0} = {q_{0}, q_{1}, q_{2}}` on input `a`: `δ(q_{0}, a) ∪ δ(q_{1}, a) ∪ δ(q_{2}, a) = ∅ ∪ {q_{3}} ∪ ∅ = {q_{3}}`.',
          'Take `ε-closure({q_{3}}) = {q_{3}, q_{2}}`.'
        ], answer: '`ε-closure(q_{0}) = {q_{0}, q_{1}, q_{2}}`; `ε-closure(q_{3}) = {q_{3}, q_{2}}`; `δ_{D}(S_{0}, a) = {q_{3}, q_{2}}`.', verify: 'Never omit the state itself from its own `ε`-closure — zero `ε`-steps always reaches the starting state.' },
        { t: 'h', text: 'DFA Minimisation and the Myhill–Nerode Theorem' },
        { t: 'p', text: 'A single regular language can have many equivalent DFAs of different sizes, but the **Myhill–Nerode Theorem** proves that **every regular language has a unique minimal DFA** (up to renaming of states), whose number of states equals the number of equivalence classes of the indistinguishability relation `≡_{L}`. Two strings `x` and `y` are equivalent (`x ≡_{L} y`) if for every suffix `z ∈ Σ^{*}`, either both `xz` and `yz` are in `L` or neither is in `L`.' },
        { t: 'p', text: 'To minimise a given DFA in exams, first **remove all unreachable states** (states with no path from `q_{0}`). Then run the **Equivalence Partition (Table-Filling) algorithm**: start with `P_{0} = { F, Q − F }` (0-equivalence separates accepting from non-accepting states). Repeatedly refine each group into `(k + 1)`-equivalence classes: two states `p` and `q` stay in the same group if and only if for every `a ∈ Σ`, `δ(p, a)` and `δ(q, a)` fall in the same group of `P_{k}`. Stop as soon as `P_{k+1} = P_{k}`. Each final group becomes one state of the minimal DFA.' },
        { t: 'example', n: '3.3', level: 2, title: 'DFA Minimisation via Equivalence Partitioning', problem: 'Minimise the 5-state DFA over `{0, 1}` with start `A`, final `F = {E}`, and transitions: `A:(0→B, 1→C)`, `B:(0→B, 1→D)`, `C:(0→B, 1→C)`, `D:(0→B, 1→E)`, `E:(0→B, 1→C)`.', recognise: 'All 5 states are reachable (`A → B → D → E` and `A → C`), so proceed directly to partitioning `P_{0}, P_{1}, P_{2}`.', method: 'Start with `P_{0} = { {A, B, C, D}, {E} }` and refine until two consecutive partitions are identical.', steps: [
          '`P_{0}` (0-equivalent): `G_{1} = {A, B, C, D}` (non-final), `G_{2} = {E}` (final).',
          'Check `G_{1}` transitions into `P_{0}`: `A → (G_{1}, G_{1})`, `B → (G_{1}, G_{1})`, `C → (G_{1}, G_{1})`, `D → (G_{1}, G_{2})`. State `D` differs on input `1`, so it splits off.',
          '`P_{1}` (1-equivalent): `G_{1} = {A, B, C}`, `G_{2} = {D}`, `G_{3} = {E}`.',
          'Check `{A, B, C}` transitions into `P_{1}`: `A → (G_{1}, G_{1})`, `B → (G_{1}, G_{2})`, `C → (G_{1}, G_{1})`. State `B` differs on input `1`, so it splits off.',
          '`P_{2}` (2-equivalent): `{A, C}`, `{B}`, `{D}`, `{E}`.',
          'Check `{A, C}` into `P_{2}`: both `A` and `C` map `0 → B` and `1 → C ∈ {A, C}`. No further split! Thus `P_{3} = P_{2}`.'
        ], answer: 'The minimal DFA has **4 states**: `[A, C]` (start), `[B]`, `[D]`, and `[E]` (accepting).', verify: 'This DFA accepts all binary strings ending in `011`, whose minimal DFA has `|011| + 1 = 4` states — confirming our partition!' },
        { t: 'callout', kind: 'mistake', title: 'Forgetting to drop unreachable states first', text: 'Before running equivalence partitioning, always check reachability from `q_{0}`. An unreachable state can accidentally sit inside a partition group or remain as an extra useless state in the final answer, giving the wrong minimal state count.' },
        { t: 'hinglish', text: '**Hinglish recap:** NFA aur `ε`-NFA ki power DFA ke **bilkul barabar** hoti hai — sab Regular languages hi accept karte hain. Subset construction mein `n`-state NFA se max `2^{n}` DFA states ban sakte hain. DFA minimise karne ke liye pehle unreachable states hatao, phir `P_{0} = {Final, Non-final}` se partition refine karte jao jab tak `P_{k+1} = P_{k}` na ho jaaye.' }
      ]
    },
    {
      id: 't4',
      title: '4. Regular expressions, Arden’s theorem, closure properties and the Pumping Lemma',
      level: 2,
      blocks: [
        { t: 'p', text: 'While DFAs and NFAs are **machine-based** recognisers of regular languages, **Regular Expressions (REs)** are their **algebraic** generators. Every regular expression denotes a regular language, and by **Kleene’s Theorem**, the class of languages described by regular expressions is identical to the class of languages accepted by DFAs, NFAs and `ε`-NFAs.' },
        { t: 'h', text: 'Regular expression operators and precedence' },
        { t: 'p', text: 'Over an alphabet `Σ`, the atomic regular expressions are `∅` (empty language), `ε` (language `{ε}`), and each symbol `a ∈ Σ` (language `{a}`). Compound regular expressions are built using three operators, ordered from **highest to lowest precedence**:' },
        { t: 'list', items: [
          '**Kleene Star (`*`)** — highest precedence: `r^{*}` means zero or more repetitions of `r` (`{ε} ∪ r ∪ rr ∪ ...`). Shorthand `r^{+} = r · r^{*}` means one or more repetitions.',
          '**Concatenation (`·`, usually omitted)** — middle precedence: `rs` pairs any string from `r` followed by any string from `s`.',
          '**Union / Alternation (`+` or `|`)** — lowest precedence: `r + s` means any string in `r` or in `s`.'
        ] },
        { t: 'p', text: 'Useful algebraic identities include: `r + r = r` (idempotence), `r + ∅ = r`, `r · ε = ε · r = r`, `r · ∅ = ∅ · r = ∅`, `(r^{*})^{*} = r^{*}`, `ε^{*} = ε`, `∅^{*} = ε`, and `(a + b)^{*} = (a^{*}b^{*})^{*} = (a^{*} + b^{*})^{*}`. Note that concatenation is **not** commutative (`ab ≠ ba` in general).' },
        { t: 'h', text: 'Arden’s Theorem (DFA to Regular Expression)' },
        { t: 'p', text: '**Arden’s Theorem** converts a finite automaton directly into a regular expression by solving a system of linear equations over regular expressions. It states: *Let `P` and `Q` be two regular expressions over `Σ`. If **`P` does not contain `ε`**, then the equation **`R = Q + RP`** has a **unique** solution given by **`R = QP^{*}`**.* (Similarly, `R = Q + PR` has the unique solution `R = P^{*}Q` when `ε ∉ P`.) To apply it to a DFA, write one equation per state listing all incoming transitions (adding `+ ε` to the start state), eliminate non-final states by substitution and Arden’s rule, and solve for the final state(s).' },
        { t: 'example', n: '4.1', level: 2, title: 'Converting a DFA to a Regular Expression via Arden’s Theorem', problem: 'Use Arden’s theorem to find the regular expression for the 2-state DFA over `{0, 1}` accepting strings with an **even number of `1`s**: `q_{0}` (start & accepting) has `0 → q_{0}`, `1 → q_{1}`; `q_{1}` has `0 → q_{1}`, `1 → q_{0}`.', recognise: 'Write state equations from incoming edges and solve using `R = Q + RP ⇒ R = QP^{*}`.', method: 'Add `ε` to start state `q_{0}`, eliminate `q_{1}` first, then solve for `q_{0}`.', steps: [
          'Equation for `q_{0}` (incoming: start `ε`, `0` from `q_{0}`, `1` from `q_{1}`): `q_{0} = ε + q_{0}0 + q_{1}1`.',
          'Equation for `q_{1}` (incoming: `1` from `q_{0}`, `0` from `q_{1}`): `q_{1} = q_{0}1 + q_{1}0`.',
          'Apply Arden’s theorem to `q_{1}` with `Q = q_{0}1` and `P = 0` (`ε ∉ 0`): `q_{1} = q_{0}10^{*}`.',
          'Substitute `q_{1}` into `q_{0}`: `q_{0} = ε + q_{0}0 + q_{0}10^{*}1 = ε + q_{0}(0 + 10^{*}1)`.',
          'Apply Arden’s theorem to `q_{0}` with `Q = ε` and `P = 0 + 10^{*}1` (`ε ∉ P`): `q_{0} = ε(0 + 10^{*}1)^{*} = (0 + 10^{*}1)^{*}`.'
        ], answer: 'Regular expression = `(0 + 10^{*}1)^{*}`.', verify: 'Test strings: `ε` (0 ones, match), `00` (0 ones, match), `11` (2 ones, match), `01010` (2 ones, match), `10` (1 one, no match). Exact!' },
        { t: 'h', text: 'Closure properties of Regular Languages' },
        { t: 'p', text: 'Regular languages are remarkably well-behaved: they are **closed under almost every standard set and string operation**. If `L_{1}` and `L_{2}` are regular, then all of the following are guaranteed to be regular: **Union** (`L_{1} ∪ L_{2}`), **Concatenation** (`L_{1} · L_{2}`), **Kleene Star** (`L_{1}^{*}`), **Complement** (`Σ^{*} − L_{1}`, obtained simply by swapping accepting and non-accepting states in a complete DFA!), **Intersection** (`L_{1} ∩ L_{2}`, via De Morgan’s law `¬(¬L_{1} ∪ ¬L_{2})` or product DFA), **Set Difference** (`L_{1} − L_{2} = L_{1} ∩ ¬L_{2}`), **Reversal** (`L_{1}^{R}`), **Homomorphism** and **Inverse Homomorphism**. The classic operation under which regular languages are **NOT** closed is **infinite union** (for instance, `⋃_{n ≥ 0} {a^{n}b^{n}}` is a countable union of finite regular languages, yet the result `{a^{n}b^{n}}` is non-regular).' },
        { t: 'h', text: 'The Pumping Lemma for Regular Languages' },
        { t: 'p', text: 'How do we prove that a language such as `{ a^{n}b^{n} | n ≥ 0 }` or `{ a^{p} | p is prime }` is **not regular**? We cannot test infinitely many DFAs! Instead, we use the **Pumping Lemma for Regular Languages** in a proof by contradiction. Because a DFA has a finite number of states `p` (the **pumping length**), any accepted string `w` of length `|w| ≥ p` must visit at least one state twice by the **Pigeonhole Principle**, creating a loop that can be repeated (`0, 1, 2, ...` times) while staying inside `L`.' },
        { t: 'p', text: 'Formally: *If `L` is a regular language, there exists an integer `p ≥ 1` such that every string `w ∈ L` with `|w| ≥ p` can be split into `w = xyz` satisfying three conditions: (1) `|xy| ≤ p`, (2) `|y| ≥ 1` (i.e., `y ≠ ε`), and (3) `xy^{i}z ∈ L` for every integer `i ≥ 0`.*' },
        { t: 'example', n: '4.2', level: 2, title: 'Proving L = { a^{n}b^{n} | n ≥ 0 } is non-regular via the Pumping Lemma', problem: 'Use the Pumping Lemma to prove that `L = { a^{n}b^{n} | n ≥ 0 }` is not a regular language.', recognise: 'Choose a string `w ∈ L` with `|w| ≥ p` whose first `p` characters are all `a`s, so `y` is forced to consist solely of `a`s.', method: 'Assume `L` is regular with pumping length `p`, pick `w = a^{p}b^{p}`, and pump `y` with `i = 2` (or `i = 0`) to reach a contradiction.', steps: [
          'Assume for contradiction that `L` is regular with pumping length `p ≥ 1`.',
          'Choose `w = a^{p}b^{p} ∈ L`. Clearly `|w| = 2p ≥ p`.',
          'By the Pumping Lemma, `w = xyz` with `|xy| ≤ p` and `|y| ≥ 1`.',
          'Because the first `p` characters of `w` are all `a`s and `|xy| ≤ p`, the substring `y` must consist strictly of `k` copies of `a` (`y = a^{k}` with `1 ≤ k ≤ p`).',
          'Pump with `i = 2`: `xy^{2}z = a^{p+k}b^{p}`. Since `k ≥ 1`, `p + k ≠ p`, so `xy^{2}z ∉ L`!',
          'This contradicts condition (3) of the Pumping Lemma. Therefore, `L = { a^{n}b^{n} | n ≥ 0 }` is **not regular**.'
        ], answer: '`L = { a^{n}b^{n} | n ≥ 0 }` is not regular (proved by contradiction).', verify: 'Notice `i = 0` (`xz = a^{p-k}b^{p} ∉ L`) also works equally well.' },
        { t: 'callout', kind: 'trap', title: 'Pumping Lemma is a ONE-WAY test (necessary, not sufficient)', text: 'The Pumping Lemma can **only prove that a language is NOT regular**. It can **never** be used to prove that a language *is* regular — some non-regular languages still satisfy the pumping condition! To prove a language *is* regular, construct a DFA, NFA or regular expression.' },
        { t: 'hinglish', text: '**Hinglish recap:** Regex mein precedence hai **Star (`*`) > Concatenation > Union (`+`)**. Arden’s theorem (`R = Q + RP ⇒ R = QP^{*}`, jab `ε ∉ P`) DFA ko seedha regex mein badalta hai. Regular languages union, concat, star, complement aur intersection sabke under closed hain. Pumping Lemma sirf **non-regular** prove karne ka weapon hai — jaise `a^{n}b^{n}` mein `w = a^{p}b^{p}` lekar `y` ko pump karne par `a` aur `b` ka count bigad jaata hai.' }
      ]
    },
    {
      id: 't5',
      title: '5. Context-Free Grammars (CFG), derivations, parse trees and ambiguity',
      level: 2,
      blocks: [
        { t: 'p', text: 'Regular languages cannot match nested pairs such as balanced parentheses `((()))`, nested `if–else` blocks, or `a^{n}b^{n}` because finite automata have no unbounded memory. Programming language syntax therefore relies on **Type 2: Context-Free Grammars (CFGs)**, which form the backbone of every compiler’s syntax analyser (parser).' },
        { t: 'p', text: 'Formally, a CFG is a 4-tuple **`G = (V, T, P, S)`**: `V` is a finite set of **variables (non-terminals)**, `T` is a finite set of **terminals** (`V ∩ T = ∅`), `S ∈ V` is the **start symbol**, and `P` is a finite set of **productions** of the form **`A → γ`**, where the left-hand side `A ∈ V` is a *single* non-terminal and the right-hand side `γ ∈ (V ∪ T)^{*}` is any string of variables and terminals (including `ε`). The name *context-free* means `A` can be replaced by `γ` regardless of what symbols surround `A`.' },
        { t: 'h', text: 'Leftmost vs Rightmost Derivations and Parse Trees' },
        { t: 'p', text: 'Starting from `S`, applying productions step-by-step produces a **derivation** `S ⇒^{*} w`. Every intermediate string in `(V ∪ T)^{*}` is a **sentential form**, and a string in `T^{*}` is a **sentence** in the language `L(G)`. Two canonical derivation orders matter deeply in compiler parsing:' },
        { t: 'list', items: [
          '**Leftmost Derivation (LMD):** At every step, always expand the **leftmost** non-terminal. Top-down parsers (like LL(1)) trace a leftmost derivation.',
          '**Rightmost Derivation (RMD):** At every step, always expand the **rightmost** non-terminal. Bottom-up parsers (like LR(1)) trace a rightmost derivation **in reverse**!'
        ] },
        { t: 'p', text: 'A **parse tree (derivation tree)** is the graphical representation of a derivation: the root is `S`, every internal node is a non-terminal `A ∈ V`, the children of `A` from left to right form the RHS of a production `A → X_{1}X_{2}...X_{k}`, and reading the leaves from left to right gives the **yield** (the derived terminal string). Every parse tree corresponds to a unique LMD and a unique RMD.' },
        { t: 'h', text: 'Ambiguous Grammars and How to Remove Ambiguity' },
        { t: 'p', text: 'A CFG `G` is **ambiguous** if there exists at least one string `w ∈ L(G)` that has **two or more distinct parse trees** (equivalently, two or more distinct leftmost derivations, or two or more distinct rightmost derivations). Ambiguity is disastrous in compilers because different parse trees evaluate to different values! For example, under the classic ambiguous expression grammar `E → E + E | E * E | id`, the string `2 + 3 * 4` can be parsed as `(2 + 3) * 4 = 20` or as `2 + (3 * 4) = 14`. Another famous real-world ambiguity is the **dangling-else problem**: in `if c1 then if c2 then s1 else s2`, does the `else` pair with the outer `if c1` or the inner `if c2`? Most languages (C, Java, Python) resolve this by pairing each `else` with the **nearest unmatched preceding `if`**.' },
        { t: 'svg', svg: parseTreeSvg, title: 'Two distinct parse trees for "id + id * id" proving grammar ambiguity', caption: 'In Tree 1, "+" is deeper and evaluated first; in Tree 2, "*" is deeper and evaluated first — giving two different meanings to the same expression.' },
        { t: 'example', n: '5.1', level: 2, title: 'Proving ambiguity via two leftmost derivations', problem: 'Show that the grammar `E → E + E | E * E | id` is ambiguous by giving two distinct leftmost derivations (LMDs) for `id + id * id`.', recognise: 'Produce two different sequences of LMD steps that yield the exact same terminal string.', method: 'Start LMD 1 with `E → E * E` (putting `+` deeper) and LMD 2 with `E → E + E` (putting `*` deeper).', steps: [
          '**LMD 1 (groups `(id + id) * id`):** `E ⇒ E * E ⇒ E + E * E ⇒ id + E * E ⇒ id + id * E ⇒ id + id * id`.',
          '**LMD 2 (groups `id + (id * id)`):** `E ⇒ E + E ⇒ id + E ⇒ id + E * E ⇒ id + id * E ⇒ id + id * id`.',
          'Both derivations always expand the leftmost `E`, yet they apply different first productions (`E * E` vs `E + E`), yielding the two distinct parse trees drawn above.'
        ], answer: 'The grammar is ambiguous because `id + id * id` has two distinct leftmost derivations (and two distinct parse trees).', verify: 'Just one ambiguous string is enough to classify the entire grammar as ambiguous.' },
        { t: 'p', text: 'There is **no general algorithm** to decide whether an arbitrary CFG is ambiguous (ambiguity of CFGs is **undecidable**!). However, for arithmetic expressions, we remove ambiguity systematically using two rules: (1) **Precedence** — introduce one non-terminal per precedence level, placing **lower-precedence** operators (`+`, `-`) closer to the start symbol (higher in the tree) and **higher-precedence** operators (`*`, `/`) deeper in the tree (evaluated first); (2) **Associativity** — make **left-associative** operators (`+`, `-`, `*`, `/`) **left-recursive** (`E → E + T`), and **right-associative** operators (`^` exponentiation, `=` assignment) **right-recursive** (`P → F ^ P`).' },
        { t: 'example', n: '5.2', level: 2, title: 'Disambiguating the arithmetic expression grammar', problem: 'Rewrite `E → E + E | E * E | ( E ) | id` into an unambiguous CFG where `*` has higher precedence than `+` and both are left-associative. Show the unique LMD for `id + id * id`.', recognise: 'Two precedence levels (`+` lower, `*` higher) → use `E` for `+`, `T` (Term) for `*`, and `F` (Factor) for atoms/parentheses.', method: 'Make both `E` and `T` left-recursive so `a + b + c` groups as `(a + b) + c`.', steps: [
          'Unambiguous grammar: `E → E + T | T`, `T → T * F | F`, `F → ( E ) | id`.',
          'Unique LMD for `id + id * id`: `E ⇒ E + T ⇒ T + T ⇒ F + T ⇒ id + T ⇒ id + T * F ⇒ id + F * F ⇒ id + id * F ⇒ id + id * id`.',
          'Check why Tree 1 `(id + id) * id` is now impossible: to generate `*`, we must be inside `T`, and `T` can never produce `+` directly without enclosing parentheses `( E )`!'
        ], answer: '`E → E + T | T`, `T → T * F | F`, `F → ( E ) | id` yields a single parse tree grouping `id + (id * id)`.', verify: 'For right-associative exponentiation `^` (higher than `*`), add `T → T * P | P`, `P → F ^ P | F`.' },
        { t: 'callout', kind: 'exam', title: 'Inherently Ambiguous CFLs & Closure of CFLs', text: 'Some CFLs (such as `{ a^{i}b^{j}c^{k} | i = j or j = k }`) are **inherently ambiguous** — *every* CFG for them is ambiguous. Also memorise CFL closure properties: CFLs are **closed** under Union, Concatenation, Kleene Star and Reversal, but **NOT closed** under **Intersection** and **Complement**! (Proof: `L_{1} = {a^{n}b^{n}c^{m}}` and `L_{2} = {a^{m}b^{n}c^{n}}` are both CFLs, yet `L_{1} ∩ L_{2} = {a^{n}b^{n}c^{n}}` is NOT a CFL!)' },
        { t: 'hinglish', text: '**Hinglish recap:** CFG mein LHS par hamesha **sirf ek non-terminal** hota hai (`A → γ`). Agar kisi ek string ke liye 2 ya zyada alag parse trees ban jaayein toh grammar **ambiguous** hai (jaise `E → E+E | E*E | id` ya dangling `else`). Ambiguity hatane ke liye higher-precedence operator (`*`) ko tree mein neeche (`T`) rakho aur left-associative operators ko left-recursive banao.' }
      ]
    },
    {
      id: 't6',
      title: '6. Pushdown Automata (PDA), Turing Machines and decidability',
      level: 2,
      blocks: [
        { t: 'p', text: 'Climbing up the Chomsky hierarchy from Type 3 to Type 2 and Type 0 means giving our finite-state control progressively stronger memory. Adding a **single LIFO stack** produces a **Pushdown Automaton (PDA)**; replacing the stack with an **unbounded read/write tape** produces a **Turing Machine (TM)**.' },
        { t: 'h', text: 'Pushdown Automata (PDA = Finite Automaton + Stack)' },
        { t: 'p', text: 'A **Pushdown Automaton** is a 7-tuple **`M = (Q, Σ, Γ, δ, q_{0}, Z_{0}, F)`**, where `Q`, `Σ`, `q_{0}` and `F` match finite automata, **`Γ`** is the finite **stack alphabet**, **`Z_{0} ∈ Γ`** is the initial **bottom-of-stack marker**, and the transition function is **`δ : Q × (Σ ∪ {ε}) × Γ → finite subsets of (Q × Γ^{*})`**. In one step, looking at the current state, next input symbol (or `ε`), and the top stack symbol, the PDA moves to a new state and replaces the top stack symbol with a string of zero or more symbols (popping if replaced by `ε`, pushing if replaced by two or more symbols).' },
        { t: 'p', text: 'A PDA can accept a string in two equivalent ways: **acceptance by final state** (ending in `F` after reading all input) or **acceptance by empty stack** (emptying the stack after reading all input). Crucially, unlike finite automata where DFA = NFA in power, **Non-deterministic PDAs (NPDA) are strictly more powerful than Deterministic PDAs (DPDA)**: `Regular ⊂ DCFL (DPDA) ⊂ CFL (NPDA)`. For example, even-length palindromes `{ ww^{R} | w ∈ {a, b}^{*} }` require guessing the midpoint of the string — an NPDA accepts it easily, whereas no DPDA can! Meanwhile, marked palindromes `{ wcw^{R} }` and `{ a^{n}b^{n} }` *are* accepted by a DPDA.' },
        { t: 'example', n: '6.1', level: 2, title: 'Tracing a PDA for L = { a^{n}b^{n} | n ≥ 1 }', problem: 'Design a deterministic PDA for `L = { a^{n}b^{n} | n ≥ 1 }` and trace its instantaneous descriptions `(state, remaining input, stack)` on `w = aabb` (top of stack on the left).', recognise: 'Push every `a` onto the stack; when `b`s begin, switch state and pop one `a` per `b`; accept when input ends and only `Z_{0}` remains.', method: 'Use three states: `q_{0}` (reading `a`s), `q_{1}` (matching `b`s), `q_{2}` (accepting).', steps: [
          'Transitions: `δ(q_{0}, a, Z_{0}) = (q_{0}, aZ_{0})`, `δ(q_{0}, a, a) = (q_{0}, aa)` (push `a`); `δ(q_{0}, b, a) = (q_{1}, ε)` (first `b` pops `a` and switches to `q_{1}`); `δ(q_{1}, b, a) = (q_{1}, ε)` (subsequent `b`s pop `a`); `δ(q_{1}, ε, Z_{0}) = (q_{2}, Z_{0})` (accept).',
          'Start: `(q_{0}, aabb, Z_{0})`',
          'Read 1st `a`: `(q_{0}, abb, aZ_{0})`',
          'Read 2nd `a`: `(q_{0}, bb, aaZ_{0})`',
          'Read 1st `b`: `(q_{1}, b, aZ_{0})`',
          'Read 2nd `b`: `(q_{1}, ε, Z_{0})`',
          'Apply `ε`-move on `Z_{0}`: `(q_{2}, ε, Z_{0})` → `q_{2} ∈ F` (**Accepted**).'
        ], answer: '`aabb` is accepted in 5 transitions; `aab` halts in `(q_{1}, ε, aZ_{0})` (rejected); `abb` has no move for `b` on `Z_{0}` (rejected).', verify: 'Notice that a 2-stack PDA can match `a^{n}b^{n}c^{n}` — in fact, a **2-stack PDA has the exact same power as a Turing Machine**!' },
        { t: 'h', text: 'Turing Machines (TM) and the Church–Turing Thesis' },
        { t: 'p', text: 'Introduced by **Alan Turing (1936)**, a **Turing Machine** consists of a finite-state control and a **two-way infinite tape** divided into cells, with a read/write head that can read a symbol, write a new symbol, and move **Left (`L`) or Right (`R`)** by one cell. Formally, a TM is a 7-tuple **`M = (Q, Σ, Γ, δ, q_{0}, B, F)`**, where `Σ ⊂ Γ` is the input alphabet, `Γ` is the tape alphabet containing the **blank symbol `B ∈ Γ − Σ`**, and **`δ : Q × Γ → Q × Γ × {L, R}`**. Note a vital equivalence: **multi-tape TMs, non-deterministic TMs (NTMs), and 2-stack PDAs all have the exact same computability power as a single-tape deterministic TM** (though NTMs may be exponentially faster in time).' },
        { t: 'p', text: 'The **Church–Turing Thesis** states that *every effectively computable function (anything computable by any physical algorithm, Python program, lambda calculus or modern CPU) can be computed by a Turing Machine*. It is a thesis (not a formal theorem) because "intuitive algorithm" is informal, yet no counterexample has ever been found.' },
        { t: 'h', text: 'Recursive vs Recursively Enumerable and Decidability' },
        { t: 'p', text: 'A Turing Machine on input `w` has **three** possible outcomes: **Halt and Accept**, **Halt and Reject**, or **Loop Forever** (never halt). This splits Type 0 languages into two crucial tiers:' },
        { t: 'table', title: 'Decidable (Recursive) vs Semi-Decidable (RE) vs Undecidable', head: ['Class', 'TM Behaviour', 'Closed under Complement?', 'Key Examples'], rows: [
          ['**Recursive (Decidable)**', 'TM **always halts** (accepts if `w ∈ L`, rejects if `w ∉ L`)', '**Yes** (swap accept/reject states)', 'Regular, CFL, CSL; DFA emptiness, DFA equivalence, CFG membership'],
          ['**Recursively Enumerable (RE / Semi-decidable)**', 'TM halts & accepts if `w ∈ L`; may reject **or loop forever** if `w ∉ L`', '**No** (closed under union & intersection only)', 'Halting Problem (`HALT_{TM}`), Acceptance Problem (`A_{TM}`)'],
          ['**Not even RE**', 'No TM can even semi-decide it', '—', 'Complement of Halting Problem (`¬HALT_{TM}`), Diagonalisation language `L_{d}`']
        ] },
        { t: 'p', text: 'Alan Turing proved via **diagonalisation** that the **Halting Problem** — *"Given an arbitrary Turing Machine `M` and input `w`, does `M` eventually halt on `w`?"* — is **undecidable** (specifically, RE but not Recursive). Similarly, **Rice’s Theorem** states that *every non-trivial semantic property of the language `L(M)` recognised by a Turing Machine* (such as "Is `L(M)` empty?", "Is `L(M)` regular?", "Does `L(M_{1}) = L(M_{2})`?") is **undecidable**. Also remember for CFGs: membership, emptiness and finiteness of a CFG are **decidable**, whereas **CFG equivalence (`L(G_{1}) = L(G_{2})`)** and **CFG ambiguity** are **undecidable**.' },
        { t: 'callout', kind: 'exam', title: 'High-frequency STET/TRE traps on PDA and TM', text: '(1) `DPDA ≠ NPDA` (**NPDA is strictly more powerful**), whereas `DFA = NFA` and `DTM = NTM`! (2) A **2-stack PDA** = **Turing Machine** in power. (3) If both `L` and `¬L` are RE, then `L` is **Recursive (Decidable)**.' },
        { t: 'hinglish', text: '**Hinglish recap:** PDA = Finite Automaton + 1 Stack (CFLs accept karta hai), aur dhyan rahe **NPDA > DPDA**! Turing Machine = FA + infinite read/write tape (sabse powerful model; Church–Turing thesis kehta hai jo bhi algorithm se solve ho sakta hai woh TM se ho sakta hai). **Halting Problem** RE hai lekin **undecidable** hai (koi algorithm hamesha sahi YES/NO halt karke nahi bata sakta).' }
      ]
    },
    {
      id: 't7',
      title: '7. Compiler architecture and the six phases of a compiler',
      level: 1,
      blocks: [
        { t: 'p', text: 'A **compiler** is a system program that translates an entire source program written in a **high-level language** (such as C, C++ or Rust) into an equivalent **target program** (assembly or machine code) before execution, reporting any lexical, syntax or semantic errors along the way. By contrast, an **interpreter** reads and executes source statements directly one by one without generating a standalone target binary — making interpreters slower at runtime but faster for interactive debugging. Modern platforms like Java and Python use a **hybrid** model: compiling source code into platform-independent **bytecode** and then interpreting or JIT-compiling it on a virtual machine.' },
        { t: 'p', text: 'In a typical C/C++ **Language Processing System**, compilation is surrounded by three companion tools: (1) **Preprocessor** (expands `#include` headers and `#define` macros, strips comments), (2) **Compiler** (pure C → assembly language), (3) **Assembler** (assembly → relocatable machine code `.o`/`.obj`), and (4) **Linker & Loader** (links library routines into an executable and loads it into main memory).' },
        { t: 'h', text: 'Front-End (Analysis) vs Back-End (Synthesis)' },
        { t: 'p', text: 'A compiler is cleanly split into two halves connected by an **Intermediate Representation (IR)** — a design that lets `M` source languages target `N` CPU architectures with only `M + N` modules instead of `M × N`:' },
        { t: 'list', items: [
          '**Front-End (Analysis Phase) — Source-language dependent, machine independent:** Breaks the source program into constituent pieces, imposes grammatical structure, checks types/scope, and builds an intermediate representation. Comprises **Phase 1 (Lexical Analysis)**, **Phase 2 (Syntax Analysis)**, and **Phase 3 (Semantic Analysis)**.',
          '**Back-End (Synthesis Phase) — Target-machine dependent, source independent:** Constructs the target machine program from the intermediate representation. Comprises **Phase 4 (Intermediate Code Generation)**, **Phase 5 (Code Optimization)**, and **Phase 6 (Target Code Generation)**.',
          '**Symbol Table Manager (all 6 phases):** A central data structure (usually a hash table) storing every identifier’s name, data type, scope, memory offset and attributes. Identifiers are first inserted during Lexical Analysis and queried/updated across all remaining phases.',
          '**Error Handler (all 6 phases):** Detects, reports (with line/column numbers) and recovers from errors at every stage — illegal characters in Phase 1, missing semicolons in Phase 2, type mismatches or undeclared variables in Phase 3.'
        ] },
        { t: 'svg', svg: compilerSvg, title: 'The six phases of a compiler with Symbol Table and Error Handler', caption: 'Phases 1–3 form the Analysis Front-End; Phases 4–6 form the Synthesis Back-End. Both Symbol Table and Error Handler interact with every phase.' },
        { t: 'table', title: 'Summary of all six compiler phases', head: ['Phase', 'Also called', 'Input → Output', 'Core Formal Tool / Role'], rows: [
          ['1. Lexical Analysis', 'Scanner', 'Character stream → Token stream', 'Regular Expressions & DFA (Lex/Flex); strips whitespace/comments'],
          ['2. Syntax Analysis', 'Parser', 'Token stream → Parse Tree / AST', 'Context-Free Grammar & PDA (Yacc/Bison); checks grammatical structure'],
          ['3. Semantic Analysis', 'Type Checker', 'AST → Decorated (annotated) AST', 'Syntax-Directed Translation; checks types, scope, coercions (`inttofloat`)'],
          ['4. Intermediate Code Gen', 'IR Generator', 'Decorated AST → Three-Address Code (TAC)', 'Machine-independent linear IR (quadruples/triples)'],
          ['5. Code Optimization', 'Optimizer', 'TAC → Faster/smaller TAC', 'Dead-code elimination, constant folding, CSE, loop optimization'],
          ['6. Target Code Gen', 'Code Generator', 'Optimized TAC → Assembly / Machine Code', 'Instruction selection, register allocation, instruction scheduling']
        ] },
        { t: 'h', text: 'Classic Dragon Book Trace: position = initial + rate * 60' },
        { t: 'example', n: '7.1', level: 1, title: 'Tracing "position = initial + rate * 60" through all 6 phases', problem: 'Assume `position`, `initial` and `rate` are declared as `float`. Trace the statement `position = initial + rate * 60` step-by-step through all six phases of a compiler.', recognise: 'Follow the exact input-output chain of the Dragon Book pipeline, noting where `60` is coerced to float and where instructions collapse during optimization.', method: 'Assign symbol-table IDs (`id_{1}` = `position`, `id_{2}` = `initial`, `id_{3}` = `rate`) and transform the representation at each phase.', steps: [
          '**Phase 1 (Lexical Analysis):** Groups characters into 7 tokens: `<id, 1> <=> <id, 2> <+> <id, 3> <*> <60>`. Entries `position`, `initial`, `rate` are placed in the Symbol Table.',
          '**Phase 2 (Syntax Analysis):** Builds the syntax tree respecting operator precedence (`*` binds tighter than `+`, which binds tighter than `=`): `=` has left child `id_{1}` and right child `+`, whose children are `id_{2}` and `*` (with children `id_{3}` and `60`).',
          '**Phase 3 (Semantic Analysis):** Checks Symbol Table types: `id_{1}, id_{2}, id_{3}` are `float`, while `60` is `int`. Inserts an explicit type-coercion node `inttofloat(60)` into the decorated tree.',
          '**Phase 4 (Intermediate Code Generation):** Emits 4 Three-Address Code instructions: `t1 = inttofloat(60)`, `t2 = id3 * t1`, `t3 = id2 + t2`, `id1 = t3`.',
          '**Phase 5 (Code Optimization):** Evaluates `inttofloat(60)` at compile time to `60.0` (constant folding) and eliminates temporary `t3`: `t1 = id3 * 60.0`, `id1 = id2 + t1` (cut from 4 instructions to 2!).',
          '**Phase 6 (Target Code Generation):** Allocates floating-point registers `R1, R2` and emits assembly: `LDF R2, id3` → `MULF R2, R2, #60.0` → `LDF R1, id2` → `ADDF R1, R1, R2` → `STF id1, R1`.'
        ], answer: 'Each phase transforms the representation cleanly: Characters → Tokens → AST → Type-checked AST → 4-line TAC → 2-line Optimized TAC → 5-instruction Assembly.', verify: 'Notice that `inttofloat(60)` is inserted in **Semantic Analysis** (Phase 3), NOT Syntax Analysis (Phase 2) — a favourite exam MCQ!' },
        { t: 'callout', kind: 'recognise', title: 'Compiler Pass vs Compiler Phase', text: 'A **phase** is a logical stage of translation (there are 6 phases). A **pass** is one complete scan over the program (or its IR). Multiple phases are frequently grouped into a single pass — for example, a single-pass front-end combines Lexical, Syntax, Semantic and IR generation in one pass. More passes generally enable better optimization but take more compile time.' },
        { t: 'hinglish', text: '**Hinglish recap:** Compiler ke 6 phases ko 2 hisson mein baanto: **Front-End (Analysis)** = Lexical, Syntax, Semantic; **Back-End (Synthesis)** = Intermediate Code Gen, Optimization, Target Code Gen. **Symbol Table** aur **Error Handler** chheyon phases ke saath jude rehte hain. `position = initial + rate * 60` trace yaad rakho — `inttofloat(60)` hamesha **Semantic Analysis** mein lagta hai!' }
      ]
    },
    {
      id: 't8',
      title: '8. Lexical analysis: tokens, lexemes, patterns and Lex/Flex',
      level: 2,
      blocks: [
        { t: 'p', text: '**Lexical Analysis** is the first phase of a compiler and the only phase that directly reads the raw source-code characters. Its job is to scan the character stream left to right, strip out **whitespace** (spaces, tabs, newlines) and **comments** (`// ...`, `/* ... */`), record line numbers for error messages, insert identifiers into the Symbol Table, and emit a clean stream of **tokens** to the parser on demand (via a `getNextToken()` call).' },
        { t: 'h', text: 'Tokens, Lexemes and Patterns — know the exact difference' },
        { t: 'terms', items: [
          ['Token', 'A pair `<token-name, attribute-value>` representing a syntactic category (abstract symbol), such as `keyword`, `identifier`, `number`, `relop`, `literal`, or `punctuator`.'],
          ['Lexeme', 'The actual sequence of characters in the source program that matches a pattern and is identified as an instance of a token. For example, in `int count = 42;`, the lexemes are `int`, `count`, `=`, `42`, and `;`.'],
          ['Pattern', 'The formal rule (expressed as a **Regular Expression**) describing the set of all lexemes that can form a particular token. Example: C identifier pattern = `[A-Za-z_][A-Za-z0-9_]*` (letter or underscore followed by zero or more letters, digits or underscores).']
        ] },
        { t: 'table', title: 'Token vs Pattern vs Lexeme examples in C', head: ['Token Category', 'Informal / Regex Pattern', 'Sample Lexemes'], rows: [
          ['Keyword', 'Reserved words: `if`, `else`, `while`, `int`, `return`', '`if`, `while`, `return`'],
          ['Identifier (`id`)', '`[A-Za-z_][A-Za-z0-9_]*` (not a keyword)', '`sum`, `_temp`, `rate1`'],
          ['Numeric constant', '`[0-9]+(\\.[0-9]+)?`', '`60`, `3.14`, `0`'],
          ['String literal', 'Double-quoted character sequence `"..."`', `'"Hello\\n"', '"i = %d"'`],
          ['Operator', '`+`, `++`, `==`, `<=`, `!=`, `&&`, `=`', '`++`, `<=`, `=`'],
          ['Punctuator', '`(`, `)`, `{`, `}`, `[`, `]`, `;`, `,`', '`;`, `(`, `,`']
        ] },
        { t: 'h', text: 'Counting tokens in C statements (exam favourite!)' },
        { t: 'p', text: 'BPSC TRE, STET and GATE routinely give a line of C code and ask for the exact number of lexical tokens. Follow four ironclad rules: (1) **Comments and whitespace produce ZERO tokens** (they are discarded before or during scanning). (2) An entire **string literal** like `"Hello, world %d\n"` counts as **exactly ONE token**, no matter how many spaces, commas or `%d` specifiers sit inside the quotes! (3) **Multi-character operators** (`++`, `--`, `==`, `!=`, `<=`, `>=`, `&&`, `||`, `+=`, `->`) each count as **ONE token**, governed by the **Maximal Munch (Longest Match)** rule — the lexer always grabs the longest valid lexeme first. (4) **Every punctuator** (`(`, `)`, `{`, `}`, `;`, `,`) counts as **ONE token**, and **preprocessor directives** (`#include <stdio.h>`) are stripped by the preprocessor before lexical analysis begins.' },
        { t: 'example', n: '8.1', level: 1, title: 'Counting lexical tokens in three C statements', problem: 'Count the exact number of tokens produced by the lexical analyser for: (a) `int sum = a + b * 10;`, (b) `printf("i = %d\\n", i++); /* print */`, and (c) `a+++b`.', recognise: 'Split each line using maximal munch, treating string literals as 1 token and ignoring comments/whitespace.', method: 'List every lexeme explicitly and number them.', steps: [
          '(a) `int` (1), `sum` (2), `=` (3), `a` (4), `+` (5), `b` (6), `*` (7), `10` (8), `;` (9) → **9 tokens**.',
          '(b) Comment `/* print */` is ignored (0 tokens). Tokens: `printf` (1), `(` (2), `"i = %d\\n"` (3 — one string literal!), `,` (4), `i` (5), `++` (6 — one operator!), `)` (7), `;` (8) → **8 tokens**.',
          '(c) By Maximal Munch on `a+++b`: `a` (1), `++` (2 — longest match grabs two `+` signs!), `+` (3), `b` (4) → **4 tokens** (meaning `(a++) + b`).'
        ], answer: '(a) 9 tokens, (b) 8 tokens, (c) 4 tokens.', verify: 'Never split `printf` format specifiers inside quotes (`"i = %d\\n"`) into separate tokens, and never split `++` into two `+` tokens!' },
        { t: 'h', text: 'Input buffering and Lex / Flex (Regex → NFA → DFA)' },
        { t: 'p', text: 'Reading one character at a time from disk via OS system calls would make scanning painfully slow. Compilers therefore use **Input Buffering** with **two equal-sized halves (Buffer Pairs)** and two pointers: **`lexemeBegin`** (start of current lexeme) and **`forward`** (scans ahead to find the end). Placing a special **`eof` sentinel** character at the end of each buffer half cuts the number of boundary tests per character in half (from two checks to one!).' },
        { t: 'p', text: 'Tools like **Lex** and **Flex** generate lexical analysers automatically from a `.l` specification file containing Regular Expressions paired with C actions. Internally, Lex/Flex follows a classic four-step automata pipeline: **Regular Expressions → `ε`-NFA (Thompson’s Construction) → DFA (Subset Construction) → Minimised DFA**. When two patterns match the same longest prefix, Lex breaks ties by choosing the **pattern listed first** in the `.l` file (which is why keywords like `if` are listed before the general identifier rule!).' },
        { t: 'callout', kind: 'trap', title: 'What errors can Lexical Analysis detect?', text: 'A lexical analyser can ONLY detect **lexical errors** such as illegal characters (`@`, `$` in C), unterminated string literals or comments, or malformed numeric constants (`123abc`). It **cannot** detect missing semicolons, mismatched parentheses (Syntax errors), or undeclared variables / type mismatches (Semantic errors).' },
        { t: 'hinglish', text: '**Hinglish recap:** Lexical analyser characters ko **tokens** mein todta hai aur comments/spaces hata deta hai. Token counting mein 3 golden rules yaad rakho: poori quoted string = **1 token**, multi-char operator (`++`, `<=`, `==`) = **1 token** (Maximal Munch), aur comment = **0 tokens**. Lex/Flex tool **Regex → Thompson NFA → Subset DFA → Minimised DFA** pipeline chalata hai.' }
      ]
    },
    {
      id: 't9',
      title: '9. Syntax analysis (parsing): LL(1), FIRST/FOLLOW and the LR parser hierarchy',
      level: 3,
      blocks: [
        { t: 'p', text: '**Syntax Analysis (Parsing)** is Phase 2 of the compiler. It takes the token stream from the lexical analyser and verifies whether it can be generated by the language’s **Context-Free Grammar (CFG)**, constructing a **Parse Tree** or **Abstract Syntax Tree (AST)**. Parsers divide into two major families: **Top-Down Parsers** (start at the root `S` and expand downwards to match the input, tracing a **Leftmost Derivation**) and **Bottom-Up Parsers** (start at the input leaves and reduce substrings back up to `S`, tracing a **Rightmost Derivation in reverse**).' },
        { t: 'h', text: 'Top-Down Parsing: Recursive Descent and LL(1)' },
        { t: 'p', text: 'A **Recursive Descent Parser** writes one recursive procedure per non-terminal; if it guesses the wrong production, it must backtrack (slow). A **Predictive LL(1) Parser** eliminates backtracking completely using a 2D parsing table `M[A, a]` and an explicit stack. The name **LL(1)** stands for: first **L** = scan input **L**eft-to-right, second **L** = construct a **L**eftmost derivation, and **(1)** = use **1** lookahead input token.' },
        { t: 'p', text: 'Before a grammar can be LL(1), it must be **unambiguous**, **free of left recursion**, and **left factored**:' },
        { t: 'list', items: [
          '**Eliminating Immediate Left Recursion:** A rule `A → Aα | β` causes infinite recursion in top-down parsers! Rewrite it using right recursion with a new non-terminal `A\'`: **`A → β A\'`** and **`A\' → α A\' | ε`**.',
          '**Left Factoring:** When two productions share a common prefix (`A → αβ_{1} | αβ_{2}`), a 1-token lookahead cannot choose between them. Factor out the common prefix: **`A → α A\'`** and **`A\' → β_{1} | β_{2}`**.'
        ] },
        { t: 'example', n: '9.1', level: 2, title: 'Eliminating left recursion and applying left factoring', problem: '(a) Eliminate immediate left recursion from `E → E + T | T`. (b) Left-factor the dangling-else grammar `S → iEtS | iEtSeS | a`.', recognise: '(a) Matches `A → Aα | β` with `α = + T`, `β = T`. (b) Shares common prefix `α = iEtS`.', method: 'Apply the standard `A → βA\', A\' → αA\' | ε` and `A → αA\', A\' → β_{1} | β_{2}` templates.', steps: [
          '(a) Left recursion removal on `E → E + T | T`: set `α = + T` and `β = T`. Result: `E → T E\'` and `E\' → + T E\' | ε`.',
          '(b) Left factoring on `S → iEtS | iEtSeS | a`: the first two rules share `α = iEtS` with remainders `β_{1} = ε` and `β_{2} = eS`. Result: `S → iEtS S\' | a` and `S\' → eS | ε`.'
        ], answer: '(a) `E → T E\'`, `E\' → + T E\' | ε`. (b) `S → iEtS S\' | a`, `S\' → eS | ε`.', verify: 'Notice `E → T E\'` is now right-recursive (no infinite loop), and `S` now has distinct leading symbols `i` vs `a` (though `S\'` still has a shift/reduce or LL(1) ambiguity on `e`, because the dangling-else grammar is inherently ambiguous unless disambiguated).' },
        { t: 'h', text: 'Computing FIRST and FOLLOW Sets' },
        { t: 'p', text: 'To build an LL(1) parsing table (and SLR(1) tables!), we compute two sets for every non-terminal `X`:' },
        { t: 'list', items: [
          '**`FIRST(X)`:** The set of all terminals (plus `ε` if `X ⇒^{*} ε`) that can appear as the **first symbol** of any string derived from `X`. Rules: (1) If `X` is a terminal, `FIRST(X) = {X}`. (2) If `X → ε`, add `ε` to `FIRST(X)`. (3) For `X → Y_{1}Y_{2}...Y_{k}`, add `FIRST(Y_{1}) − {ε}`; if `ε ∈ FIRST(Y_{1})`, also add `FIRST(Y_{2}) − {ε}`, continuing rightward; add `ε` only if every `Y_{i}` can derive `ε`.',
          '**`FOLLOW(A)`:** The set of all terminals (plus end-of-input marker `$`, **never `ε`**!) that can appear immediately to the **right** of `A` in some sentential form. Rules: (1) Always put **`$` in `FOLLOW(S)`** (the start symbol). (2) For any production `B → α A β`, add `FIRST(β) − {ε}` to `FOLLOW(A)`. (3) If `B → α A` or `B → α A β` with `ε ∈ FIRST(β)`, add everything in `FOLLOW(B)` to `FOLLOW(A)`.'
        ] },
        { t: 'example', n: '9.2', level: 3, title: 'Computing FIRST and FOLLOW sets for the expression grammar', problem: 'Compute `FIRST` and `FOLLOW` for every non-terminal of the LL(1) expression grammar: `E → T E\'`, `E\' → + T E\' | ε`, `T → F T\'`, `T\' → * F T\' | ε`, `F → ( E ) | id`.', recognise: 'Work bottom-up (`F → T → E`) for FIRST sets, and top-down (`E → E\' → T → T\' → F`) for FOLLOW sets.', method: 'Apply the three FIRST rules and three FOLLOW rules systematically.', steps: [
          '`FIRST(F) = { (, id }` (directly from `F → ( E ) | id`).',
          '`FIRST(T\') = { *, ε }` (directly from `T\' → * F T\' | ε`).',
          '`FIRST(T) = FIRST(F) = { (, id }` (since `ε ∉ FIRST(F)`).',
          '`FIRST(E\') = { +, ε }` (directly from `E\' → + T E\' | ε`).',
          '`FIRST(E) = FIRST(T) = { (, id }`.',
          '`FOLLOW(E)`: `E` is start symbol → add `$`; `E` appears before `)` in `F → ( E )` → add `)`. So `FOLLOW(E) = { $, ) }`.',
          '`FOLLOW(E\')`: `E\'` is at the end of `E → T E\'` → `FOLLOW(E\') = FOLLOW(E) = { $, ) }`.',
          '`FOLLOW(T)`: `T` precedes `E\'` in `E → T E\'` and `E\' → + T E\'`. Add `FIRST(E\') − {ε} = { + }`; since `ε ∈ FIRST(E\')`, also add `FOLLOW(E) = { $, ) }`. Thus `FOLLOW(T) = { +, $, ) }`.',
          '`FOLLOW(T\')`: `T\'` is at the end of `T → F T\'` → `FOLLOW(T\') = FOLLOW(T) = { +, $, ) }`.',
          '`FOLLOW(F)`: `F` precedes `T\'` in `T → F T\'`. Add `FIRST(T\') − {ε} = { * }`, and since `ε ∈ FIRST(T\')`, add `FOLLOW(T)`. Thus `FOLLOW(F) = { *, +, $, ) }`.'
        ], answer: 'FIRST(E)=FIRST(T)=FIRST(F)={(, id}; FIRST(E\')={+, ε}; FIRST(T\')={*, ε}. FOLLOW(E)=FOLLOW(E\')={$, )}; FOLLOW(T)=FOLLOW(T\')={+, $, )}; FOLLOW(F)={*, +, $, )}.', verify: 'Check LL(1) condition: for every `A → α | β`, `FIRST(α) ∩ FIRST(β) = ∅`, and whenever `ε ∈ FIRST(α)`, `FIRST(β) ∩ FOLLOW(A) = ∅`. Here `FIRST(E\') − {ε} = {+}` is disjoint from `FOLLOW(E\') = {$, )}` — so the grammar is strictly **LL(1)**!' },
        { t: 'h', text: 'Bottom-Up Parsing: Shift-Reduce, Handles and the LR Hierarchy' },
        { t: 'p', text: 'A **Bottom-Up (Shift-Reduce) Parser** maintains a stack and performs four actions: **Shift** (push the next input token onto the stack), **Reduce** (when the top of the stack matches the RHS of a production — called a **handle** — pop the RHS and push the LHS non-terminal), **Accept** (only `S` on stack and `$` on input), or **Error**. Identifying the right handle is called **handle pruning**. Two conflicts can arise in shift-reduce parsers: a **Shift-Reduce (SR) conflict** (cannot decide whether to shift or reduce) and a **Reduce-Reduce (RR) conflict** (cannot decide which of two rules to reduce by).' },
        { t: 'p', text: 'The most powerful practical bottom-up parsers are **LR(k) parsers** (**L**eft-to-right scan, **R**ightmost derivation in reverse, **`k`** lookahead tokens), used by parser generators like **Yacc** and **Bison**. Unlike LL(1), LR parsers can handle **left recursion** naturally and recognise virtually all deterministic programming-language constructs! The four classic LR families form a **strict power hierarchy**:' },
        { t: 'svg', svg: parserHierSvg, title: 'Top-Down vs Bottom-Up parsers and the strict LR inclusion hierarchy', caption: 'Every LL(1) grammar is CLR(1), and within LR parsers, LR(0) ⊂ SLR(1) ⊂ LALR(1) ⊂ CLR(1). LALR(1) achieves near-CLR(1) power with the compact table size of SLR(1).' },
        { t: 'table', title: 'Comparison of LR(0), SLR(1), LALR(1) and CLR(1)', head: ['Parser', 'Lookahead / Reduce placement', 'Table Size (States)', 'Key Property / Exam Fact'], rows: [
          ['**LR(0)**', 'No lookahead; places reduce in **all** terminal columns of a reduce state', 'Smallest (same DFA as SLR)', 'Weakest; suffers frequent SR/RR conflicts'],
          ['**SLR(1)**', 'Simple LR; places reduce `A → γ` only in columns of **`FOLLOW(A)`**', 'Same as LR(0)', 'Resolves many LR(0) conflicts cheaply'],
          ['**LALR(1)**', 'Look-Ahead LR; merges CLR(1) states that share the same **core** (LR(0) items)', '**Same as SLR(1) / LR(0)!**', 'Used by **Yacc / Bison**; merging can NEVER introduce SR conflicts, only RR conflicts'],
          ['**CLR(1) / LR(1)**', 'Canonical LR; tracks exact 1-token lookahead per LR(1) item', 'Largest (can have 10× more states)', 'Most powerful of the four; accepts all DCFLs with 1 lookahead']
        ] },
        { t: 'callout', kind: 'trap', title: 'Top two parser exam traps', text: '(1) **`ε` can NEVER appear in any `FOLLOW` set** (only terminals and `$`). (2) Merging states from CLR(1) to LALR(1) **can introduce a Reduce-Reduce (RR) conflict**, but **can NEVER introduce a Shift-Reduce (SR) conflict**!' },
        { t: 'hinglish', text: '**Hinglish recap:** Top-down **LL(1)** Leftmost Derivation chalata hai — iske liye left recursion hatana aur left factoring karna zaroori hai, aur table `FIRST`/`FOLLOW` se banti hai (`FOLLOW` mein `ε` kabhi nahi aata!). Bottom-up **LR** Reverse Rightmost Derivation chalata hai aur power order hamesha yaad rakho: **`LR(0) ⊂ SLR(1) ⊂ LALR(1) ⊂ CLR(1)`**. Yacc/Bison **LALR(1)** use karta hai.' }
      ]
    },
    {
      id: 't10',
      title: '10. Intermediate code generation (AST, TAC) and code optimization',
      level: 2,
      blocks: [
        { t: 'p', text: 'Once the front-end confirms a program is lexically, syntactically and semantically valid, **Phase 4 (Intermediate Code Generation)** translates the decorated AST into a clean, machine-independent **Intermediate Representation (IR)**. Why not jump straight to x86 or ARM assembly? Because an IR cleanly decouples front-end languages from back-end CPUs and provides a simple, uniform structure where **Phase 5 (Code Optimization)** can run without worrying about CPU register quirks.' },
        { t: 'h', text: 'AST, DAG and Three-Address Code (TAC)' },
        { t: 'p', text: 'Three graphical and linear IRs are tested heavily: (1) An **Abstract Syntax Tree (AST)** is a condensed parse tree where operators sit at internal nodes and operands at leaves, stripping away punctuation like parentheses and semicolons. (2) A **Directed Acyclic Graph (DAG)** compresses an AST further by sharing identical subexpressions — making common subexpressions immediately visible! (3) **Three-Address Code (TAC)** is a linear sequence of simple instructions of the form **`x = y op z`**, where each instruction has **at most one operator** on the right-hand side and **at most three addresses** (two operands plus one result). Compiler-generated temporary variables (`t1, t2, ...`) hold intermediate values.' },
        { t: 'p', text: 'In compiler memory, TAC instructions are stored using three classic representations:' },
        { t: 'table', title: 'Three implementations of Three-Address Code (TAC)', head: ['Representation', 'Fields per instruction', 'How results are referenced', 'Pros & Cons during Optimization'], rows: [
          ['**Quadruples**', '4 fields: `(op, arg1, arg2, result)`', 'By explicit temporary name (`t1, t2`)', 'Easiest to move/reorder instructions during optimization; uses extra space for temp names'],
          ['**Triples**', '3 fields: `(op, arg1, arg2)`', 'By instruction **index** `(0), (1)`', 'Saves space (no temp names), but moving an instruction breaks every pointer referencing its index!'],
          ['**Indirect Triples**', 'Triples table + separate **pointer array**', 'Through the pointer list', 'Best of both worlds: compact triples AND easy reordering (just reorder the pointer array)']
        ] },
        { t: 'example', n: '10.1', level: 2, title: 'Generating TAC, Quadruples and Triples for an expression', problem: 'Translate `x = a + b * c - b * c` into Three-Address Code (TAC) without optimization, and write both its **Quadruple** and **Triple** representations.', recognise: 'Respect precedence (`*` first, then `+` and `-` left-to-right), using at most one operator per line.', method: 'Introduce temporaries `t1..t4` for Quadruples, and row indices `(0)..(4)` for Triples.', steps: [
          'TAC (5 instructions): `(0) t1 = b * c`, `(1) t2 = a + t1`, `(2) t3 = b * c`, `(3) t4 = t2 - t3`, `(4) x = t4`.',
          'Quadruples `(op, arg1, arg2, result)`: `(0) (*, b, c, t1)`, `(1) (+, a, t1, t2)`, `(2) (*, b, c, t3)`, `(3) (-, t2, t3, t4)`, `(4) (=, t4, —, x)`.',
          'Triples `(op, arg1, arg2)`: `(0) (*, b, c)`, `(1) (+, a, (0))`, `(2) (*, b, c)`, `(3) (-, (1), (2))`, `(4) (=, x, (3))`.'
        ], answer: '5 TAC instructions; Quadruples store `t1..t4` in a 4th column, while Triples replace temporaries with row pointers `(0)..(3)`.', verify: 'Notice `b * c` is computed twice in unoptimized TAC — a DAG or CSE optimization collapses `t3` immediately and even simplifies `(a + t1) - t1` to `a`!' },
        { t: 'h', text: 'Basic Blocks, Flow Graphs and Machine-Independent Optimizations' },
        { t: 'p', text: 'Before optimizing, the compiler partitions TAC into **Basic Blocks** — maximal straight-line sequences of instructions with **no jump targets** inside (except the first instruction, called a **leader**) and **no jumps out** (except possibly the last instruction). Connecting basic blocks with directed edges representing possible jumps forms a **Control Flow Graph (CFG)**. Rules to find **leaders**: (1) The very first instruction is a leader; (2) Any target of a conditional or unconditional jump is a leader; (3) Any instruction immediately following a jump is a leader.' },
        { t: 'p', text: '**Phase 5 (Code Optimization)** transforms IR to run faster or use less memory while strictly **preserving program semantics**. The six core machine-independent optimizations tested in exams are:' },
        { t: 'list', items: [
          '**Constant Folding:** Evaluate constant expressions at compile time (`t1 = 2 * 3.14` → `t1 = 6.28`).',
          '**Constant Propagation:** Substitute known constant values of variables into later uses (`x = 5; y = x + 2;` → `y = 5 + 2;`, which then folds to `y = 7`).',
          '**Common Subexpression Elimination (CSE):** Reuse a previously computed expression if its operands have not changed (`t1 = b * c; ... t3 = b * c;` → `t3 = t1`).',
          '**Dead-Code Elimination:** Delete unreachable code (e.g., inside `if (0)`) or assignments to variables whose values are never used again.',
          '**Loop-Invariant Code Motion (Code Hoisting):** Move computations inside a loop whose operands do not change across iterations to a pre-header **outside** the loop.',
          '**Strength Reduction:** Replace an expensive operation (multiplication, division, exponentiation) with a cheaper equivalent (addition or bit-shift) — e.g., `x * 2` → `x + x` or `x << 1`, and replacing `i * 4` inside a loop with `t = t + 4`.'
        ] },
        { t: 'example', n: '10.2', level: 2, title: 'Applying six machine-independent optimizations to a code block', problem: 'Optimize the following TAC snippet step-by-step and name each optimization applied: `pi = 3.14`, `k = 2 * 3`, `flag = 0`, `for i = 0 to n - 1: { x = pi * k; y = i * 4; z = pi * k + y; if (flag) print(z); sum = sum + z; }`.', recognise: 'Spot compile-time constants (`2 * 3`, `flag = 0`), repeated expression (`pi * k`), loop-invariant work, unreachable branch, and multiplication by power of 2.', method: 'Apply constant folding, constant propagation, dead-code elimination, CSE, loop-invariant code motion and strength reduction in sequence.', steps: [
          '**Constant Folding:** `k = 2 * 3` becomes `k = 6`.',
          '**Constant Propagation:** Substitute `pi = 3.14`, `k = 6`, `flag = 0` → `x = 3.14 * 6` (folds to `18.84`), and `if (0) print(z)`.',
          '**Dead-Code Elimination:** `if (0) print(z)` is unreachable and deleted; `flag = 0` is now unused and deleted.',
          '**Common Subexpression Elimination (CSE):** `z = pi * k + y` reuses `x` → `z = x + y`.',
          '**Loop-Invariant Code Motion:** `x = 18.84` never changes inside the loop, so hoist it **before** the `for` loop.',
          '**Strength Reduction:** Replace `y = i * 4` inside the loop with `y = i << 2` (or maintain `y = 0` before the loop and increment `y = y + 4` each iteration).'
        ], answer: 'Before loop: `x = 18.84; y = 0;`. Inside loop: `z = x + y; sum = sum + z; y = y + 4;` — eliminating 2 multiplications, 1 branch, and 2 dead assignments per iteration!', verify: 'Check semantics: for `i = 0, 1, 2`, `z` still equals `18.84 + 0`, `18.84 + 4`, `18.84 + 8`, identical to the original loop.' },
        { t: 'callout', kind: 'analogy', title: 'Peephole Optimization (Back-End quick polish)', text: 'After Target Code Generation, compilers also run **Peephole Optimization** — sliding a tiny window (a few adjacent assembly instructions) over the generated code to remove redundant loads/stores (`ST R0, a` followed immediately by `LD R0, a`), algebraic identities (`ADD R0, #0`, `MUL R0, #1`), and jumps-to-jumps.' },
        { t: 'hinglish', text: '**Hinglish recap:** Three-Address Code (TAC) mein har line mein max **1 operator** aur max **3 addresses** hote hain. **Quadruples** mein reordering aasaan hai, **Triples** mein pointers toot jaate hain, aur **Indirect Triples** dono ka best combo hai. 6 optimizations pakke yaad rakho: Constant Folding, Constant Propagation, CSE, Dead-Code Elimination, Loop-Invariant Code Motion, aur Strength Reduction (`i * 2 → i << 1`).' }
      ]
    },
    {
      id: 't11',
      title: '11. Exam facts, TOC & Compiler Design traps and revision strategy',
      level: 3,
      blocks: [
        { t: 'p', text: 'In Bihar STET Paper II and BPSC TRE Computer Science exams, Theory of Computation and Compiler Design questions are **conceptual precision tests**: one misremembered inclusion symbol (`⊂` vs `=`), one missed `ε` rule, or one swapped compiler phase costs an easy mark. Use this high-yield consolidation table and trap checklist as your final 48-hour revision sheet.' },
        { t: 'table', title: 'Master Exam Cheat-Sheet: Equality vs Strict Inclusion', head: ['Comparison', 'Exact Relationship', 'Why Students Get Trapped'], rows: [
          ['DFA vs NFA vs ε-NFA vs Regex', '**Equal (`=`)** — all Type 3 Regular', 'Thinking NFA is more powerful than DFA; NFA is only *more compact* (`n` vs up to `2^{n}` states)'],
          ['DPDA vs NPDA', '**Strict (`DPDA ⊂ NPDA`)**', 'Assuming PDA behaves like FA; `{ww^{R}}` is accepted by NPDA but NOT by any DPDA'],
          ['DTM vs NTM vs Multi-tape TM vs 2-stack PDA', '**Equal (`=`)** — all Type 0 RE', 'Thinking extra tapes or non-determinism can solve the Halting Problem (they cannot!)'],
          ['Chomsky Hierarchy', '**`Type 3 ⊂ Type 2 ⊂ Type 1 ⊂ Type 0`**', 'Reversing the numbers! Type **3** is smallest (Regular); Type **0** is largest (Unrestricted)'],
          ['LR Parser Power', '**`LR(0) ⊂ SLR(1) ⊂ LALR(1) ⊂ CLR(1)`**', 'Forgetting that **LALR(1) has the same number of states as SLR(1)**, yet strictly more power'],
          ['LL(1) vs LR(1)', '**`LL(1) ⊂ CLR(1)`**', 'LL(1) cannot handle left recursion; LR(1) handles left recursion effortlessly'],
          ['Closure under Intersection & Complement', 'Regular: **Closed**; CFL: **NOT Closed**', 'Assuming CFLs are closed under intersection (`a^{n}b^{n}c^{m} ∩ a^{m}b^{n}c^{n} = a^{n}b^{n}c^{n}` breaks it!)']
        ] },
        { t: 'h', text: 'Ten classic exam traps to neutralise before exam day' },
        { t: 'list', items: [
          '**Trap 1 — `∅` vs `{ε}`:** `|∅| = 0` and `L · ∅ = ∅`, whereas `|{ε}| = 1` and `L · {ε} = L`. Also `∅^{*} = {ε}`!',
          '**Trap 2 — Regular vs CFL examples:** `a^{n}b^{m}` (independent counts) is **Regular**; `a^{n}b^{n}` (equal counts) is **CFL**; `a^{n}b^{n}c^{n}` (three equal counts) is **CSL**.',
          '**Trap 3 — Mixed linear grammar:** Mixing right-linear and left-linear rules in one grammar produces a **CFG**, not a Regular Grammar.',
          '**Trap 4 — Pumping Lemma direction:** It only proves **non-regularity** (necessary condition, never sufficient to prove regularity).',
          '**Trap 5 — Undecidable CFG problems:** CFG *membership*, *emptiness* and *finiteness* are **decidable**; CFG *equivalence* and *ambiguity* are **undecidable**.',
          '**Trap 6 — Type checking phase:** Type checking and `inttofloat` coercion happen in **Phase 3 (Semantic Analysis)**, NOT Syntax Analysis.',
          '**Trap 7 — Symbol Table & Error Handler:** They are **not** a 7th or 8th sequential phase — they interact with **all 6 phases**.',
          '**Trap 8 — C token counting:** A quoted string `"a + b = %d"` is **1 token**, comments are **0 tokens**, and `++` / `<=` / `==` are **1 token** each (Maximal Munch).',
          '**Trap 9 — `ε` in FOLLOW:** `ε` can appear in `FIRST(A)`, but **NEVER in `FOLLOW(A)`**; conversely, `$` appears in `FOLLOW(S)`, never in `FIRST`.',
          '**Trap 10 — LALR(1) merging conflicts:** Merging CLR(1) states with identical cores into LALR(1) can create **Reduce-Reduce (RR)** conflicts, never Shift-Reduce (SR) conflicts.'
        ] },
        { t: 'callout', kind: 'exam', title: '3-Step Revision Strategy for STET & BPSC TRE CS', text: '**Step 1 (20 min):** Redraw the Chomsky Hierarchy table, the 6 Compiler Phases pipeline, and the `LR(0) ⊂ SLR(1) ⊂ LALR(1) ⊂ CLR(1)` diagram from memory. **Step 2 (25 min):** Solve 5 hands-on numericals — one minimal DFA state count, one subset construction, one C token count, one FIRST/FOLLOW table, and one TAC/optimization trace. **Step 3 (15 min):** Drill all 38 MCQs and 18 flashcards below, flagging any missed trap for a 5-minute morning recap.' },
        { t: 'hinglish', text: '**Hinglish recap:** Exam se pehle bas 5 cheezein pakki kar lo: (1) Chomsky Hierarchy table (`Type 3 ⊂ 2 ⊂ 1 ⊂ 0`), (2) `DFA = NFA` lekin `DPDA ⊂ NPDA`, (3) 6 Compiler phases + `inttofloat` Semantic mein, (4) C token counting rules (string = 1, comment = 0, maximal munch), aur (5) `FIRST`/`FOLLOW` + `LR(0) ⊂ SLR(1) ⊂ LALR(1) ⊂ CLR(1)`. Neeche ke 38 MCQs solve kar lo, TOC + CD ke saare number pakke!' }
      ]
    }
  ],
  summary: {
    points: [
      'Chomsky Hierarchy (strict inclusion): Type 3 Regular (FA, e.g. a*b*) ⊂ Type 2 Context-Free (PDA, e.g. a^{n}b^{n}) ⊂ Type 1 Context-Sensitive (LBA, e.g. a^{n}b^{n}c^{n}) ⊂ Type 0 Recursively Enumerable (TM, e.g. Halting language).',
      'A DFA is a 5-tuple (Q, Σ, δ, q_{0}, F) with total deterministic δ : Q × Σ → Q and no ε-moves. Minimal states: ends/contains length k → k + 1; starts length k → k + 2; divisible by n → n; k-th from right is 1 → 2^{k}.',
      'DFA, NFA, ε-NFA and Regular Expressions all have identical language power (Regular languages). Subset construction from an n-state NFA yields at most 2^{n} DFA states; Myhill–Nerode guarantees a unique minimal DFA.',
      'Arden’s Theorem: R = Q + RP ⇒ R = QP^{*} (when ε ∉ P). Regular languages are closed under union, concatenation, Kleene star, complement and intersection; the Pumping Lemma proves non-regularity (e.g. a^{n}b^{n}) by contradiction.',
      'A CFG (V, T, P, S) is ambiguous if some string has ≥ 2 parse trees (or ≥ 2 LMDs/RMDs). Remove expression ambiguity by placing lower-precedence operators higher in the tree and matching recursion direction to associativity.',
      'NPDA is strictly more powerful than DPDA (DCFL ⊂ CFL). CFLs are NOT closed under intersection or complement. Turing Machines model all computable functions (Church–Turing thesis); the Halting Problem is RE but undecidable.',
      'Compiler pipeline: Front-End (1. Lexical, 2. Syntax, 3. Semantic) + Back-End (4. Intermediate Code Gen, 5. Code Optimization, 6. Target Code Gen), with Symbol Table and Error Handler spanning all 6 phases.',
      'Lexical analysis maps lexemes to tokens using regex → NFA → DFA (Lex/Flex), following maximal munch (string literal = 1 token, comments = 0 tokens).',
      'Top-down LL(1) traces LMD (needs no left recursion, left factoring, FIRST/FOLLOW; ε never in FOLLOW). Bottom-up LR traces reverse RMD with power hierarchy LR(0) ⊂ SLR(1) ⊂ LALR(1) ⊂ CLR(1); LALR(1) shares SLR(1)’s state count.',
      'Three-Address Code (at most 1 operator, 3 addresses) is stored as Quadruples, Triples or Indirect Triples; key optimizations are constant folding, constant propagation, CSE, dead-code elimination, loop-invariant code motion and strength reduction.'
    ],
    terms: [
      ['Kleene Star (Σ^{*})', 'Set of all finite strings over alphabet Σ including the empty string ε.'],
      ['DFA / NFA', 'Finite automata with single deterministic transitions vs subset-valued non-deterministic transitions (same Type 3 power).'],
      ['ε-closure(q)', 'Set of all states reachable from q using zero or more ε-transitions (always includes q).'],
      ['Myhill–Nerode Theorem', 'Guarantees a unique minimal DFA whose state count equals the number of equivalence classes of ≡_{L}.'],
      ['Ambiguous Grammar', 'A CFG that produces two or more distinct parse trees for at least one string in its language.'],
      ['Handle', 'The right-hand side substring reduced to a non-terminal in a bottom-up shift-reduce parser (reverse RMD).'],
      ['Token vs Lexeme', 'Token is the syntactic category (<id>, <keyword>); lexeme is the exact source character sequence (sum, while).'],
      ['Basic Block', 'Maximal straight-line TAC sequence with one entry (leader) and one exit (no internal jumps).']
    ],
    mistakes: [
      'Believing an NFA can recognise more languages than a DFA (they are strictly equal in power; NFA only saves states).',
      'Assuming DPDA and NPDA are equally powerful (NPDA is strictly stronger; DPDA cannot accept {ww^{R}}).',
      'Using the Pumping Lemma to claim a language IS regular (it can only prove non-regularity).',
      'Putting ε inside a FOLLOW set or placing $ inside a FIRST set.',
      'Assigning type checking / inttofloat coercion to Syntax Analysis instead of Semantic Analysis (Phase 3).',
      'Splitting a C string literal like "x = %d" into multiple tokens instead of counting it as 1 token.'
    ]
  },
  formulaSheet: [
    ['Strings of exact length k over Σ', '|Σ^{k}| = |Σ|^{k}'],
    ['Strings of length ≤ k (|Σ| = m > 1)', '(m^{k+1} − 1) / (m − 1)'],
    ['Minimal DFA: ends/contains length k', 'k + 1 states'],
    ['Minimal DFA: starts with length k', 'k + 2 states (includes 1 dead state)'],
    ['Minimal DFA: k-th symbol from right is 1', '2^{k} states (NFA needs k + 1 states)'],
    ['Worst-case NFA (n states) → DFA', '2^{n} states'],
    ['Arden’s Theorem (ε ∉ P)', 'R = Q + RP  ⇒  R = QP^{*}'],
    ['Left Recursion Removal', 'A → Aα | β  ⇒  A → βA\',  A\' → αA\' | ε'],
    ['Left Factoring', 'A → αβ_{1} | αβ_{2}  ⇒  A → αA\',  A\' → β_{1} | β_{2}'],
    ['Parser Power Hierarchy', 'LR(0) ⊂ SLR(1) ⊂ LALR(1) ⊂ CLR(1),  LL(1) ⊂ CLR(1)']
  ],
  exam: {
    focus: [
      'Chomsky hierarchy matching: Type 3/2/1/0 grammars, automata (FA/PDA/LBA/TM) and canonical languages (a^{n}b^{m}, a^{n}b^{n}, a^{n}b^{n}c^{n}).',
      'Minimal DFA state-count numericals, NFA-to-DFA 2^{n} bound, equivalence-partition minimisation and Arden’s theorem.',
      'Closure properties of Regular vs Context-Free languages and Pumping Lemma proofs.',
      'Compiler 6-phase ordering, front-end vs back-end, Symbol Table role, and C lexical token counting.',
      'Left recursion removal, FIRST/FOLLOW set computation, LR(0)/SLR(1)/LALR(1)/CLR(1) comparison, TAC representations and code optimization types.'
    ],
    note: 'No official STET/TRE PYQ texts are included because verified papers with official keys are not in the repository; all practice items below are AI-generated (labelled).'
  },
  sources: [
    { label: 'John E. Hopcroft, Rajeev Motwani & Jeffrey D. Ullman, Introduction to Automata Theory, Languages, and Computation, 3rd ed.' },
    { label: 'Michael Sipser, Introduction to the Theory of Computation, 3rd ed.' },
    { label: 'Alfred V. Aho, Monica S. Lam, Ravi Sethi & Jeffrey D. Ullman, Compilers: Principles, Techniques, and Tools, 2nd ed. (Dragon Book)' },
    { label: 'Keith D. Cooper & Linda Torczon, Engineering a Compiler, 2nd ed.' }
  ],
  practice: [
    { id: 'p1', type: 'mcq', difficulty: 'E', q: 'For an alphabet Σ = {0, 1}, how many strings of length at most 3 exist in Σ^{*}?', options: ['8', '14', '15', '16'], answer: 2, explain: 'Strings of lengths 0, 1, 2, 3 give 1 + 2 + 4 + 8 = 15 = 2^{4} − 1.', label: 'AI-generated practice' },
    { id: 'p2', type: 'mcq', difficulty: 'E', q: 'Which statement about the empty string ε and empty language ∅ is TRUE?', options: ['|∅| = 1 and |{ε}| = 0', '∅^{*} = {ε}', 'L · {ε} = ∅', '{ε} = ∅'], answer: 1, explain: 'By definition, the Kleene star of any language (even ∅) contains ε, so ∅^{*} = {ε}.', label: 'AI-generated practice' },
    { id: 'p3', type: 'mcq', difficulty: 'E', q: 'In the Chomsky hierarchy, Type 2 grammars correspond to:', options: ['Regular languages and Finite Automata', 'Context-Free languages and Pushdown Automata', 'Context-Sensitive languages and Linear Bounded Automata', 'Recursively Enumerable languages and Turing Machines'], answer: 1, explain: 'Type 3 = Regular (FA), Type 2 = Context-Free (PDA), Type 1 = Context-Sensitive (LBA), Type 0 = RE (TM).', label: 'AI-generated practice' },
    { id: 'p4', type: 'mcq', difficulty: 'M', q: 'Which is the smallest Chomsky class containing L = { a^{n}b^{n}c^{n} | n ≥ 1 }?', options: ['Type 3 (Regular)', 'Type 2 (Context-Free)', 'Type 1 (Context-Sensitive)', 'Type 0 only (not Type 1)'], answer: 2, explain: 'A single stack cannot match three equal counts; an LBA (Type 1 Context-Sensitive) is required.', label: 'AI-generated practice' },
    { id: 'p5', type: 'mcq', difficulty: 'E', q: 'The transition function δ of a Deterministic Finite Automaton (DFA) maps:', options: ['Q × Σ → Q', 'Q × Σ → 2^{Q}', 'Q × (Σ ∪ {ε}) → 2^{Q}', 'Q × Γ → Q × Γ × {L, R}'], answer: 0, explain: 'A DFA maps each (state, input symbol) pair to exactly one next state in Q.', label: 'AI-generated practice' },
    { id: 'p6', type: 'mcq', difficulty: 'E', q: 'What is the minimum number of states in a DFA over {0, 1} accepting all strings that end with "01"?', options: ['2', '3', '4', '5'], answer: 1, explain: 'Ending in a string of length k = 2 requires k + 1 = 3 states (q_{0}, q_{1} for "0", q_{2} for "01").', label: 'AI-generated practice' },
    { id: 'p7', type: 'mcq', difficulty: 'M', q: 'What is the minimum number of states in a DFA over {0, 1} accepting all strings that START with "101"?', options: ['3', '4', '5', '6'], answer: 2, explain: 'Starting with a string of length k = 3 needs k + 1 = 4 progress states plus 1 dead state = 5 states.', label: 'AI-generated practice' },
    { id: 'p8', type: 'mcq', difficulty: 'M', q: 'What is the minimum number of states in a DFA accepting binary numbers divisible by 5?', options: ['4', '5', '6', '10'], answer: 1, explain: 'Divisibility by 5 tracks the 5 remainders {0, 1, 2, 3, 4} using δ(r, b) = (2r + b) mod 5.', label: 'AI-generated practice' },
    { id: 'p9', type: 'mcq', difficulty: 'M', q: 'How many minimum states are required in a DFA over {0, 1} accepting strings with an even number of 0s and an odd number of 1s?', options: ['2', '3', '4', '6'], answer: 2, explain: 'Product of 2 parity states for 0s and 2 parity states for 1s gives 2 × 2 = 4 states.', label: 'AI-generated practice' },
    { id: 'p10', type: 'mcq', difficulty: 'E', q: 'Which statement correctly compares the language-recognition power of DFA and NFA?', options: ['NFA is strictly more powerful than DFA', 'DFA is strictly more powerful than NFA', 'DFA and NFA have the exact same power', 'NFA can accept Context-Free languages'], answer: 2, explain: 'By the Rabin–Scott subset construction theorem, DFAs and NFAs recognise the exact same class of Regular languages.', label: 'AI-generated practice' },
    { id: 'p11', type: 'mcq', difficulty: 'M', q: 'Converting an n-state NFA into an equivalent DFA via subset construction can produce at most how many states?', options: ['n', 'n^{2}', '2n', '2^{n}'], answer: 3, explain: 'Each DFA state is a subset of the n NFA states, and there are 2^{n} subsets in the power set.', label: 'AI-generated practice' },
    { id: 'p12', type: 'mcq', difficulty: 'H', q: 'What is the minimum number of states in a DFA over {0, 1} accepting strings whose 3rd symbol from the right is 1?', options: ['4', '6', '8', '16'], answer: 2, explain: 'The DFA must remember the last 3 bits, requiring 2^{3} = 8 states (while an NFA needs only 4 states).', label: 'AI-generated practice' },
    { id: 'p13', type: 'mcq', difficulty: 'E', q: 'According to the Myhill–Nerode theorem, the minimal DFA for any regular language is:', options: ['Not always unique', 'Unique up to state renaming', 'Always smaller than any NFA', 'Impossible to compute algorithmically'], answer: 1, explain: 'Myhill–Nerode proves every regular language has a unique minimal DFA (up to isomorphism/renaming).', label: 'AI-generated practice' },
    { id: 'p14', type: 'mcq', difficulty: 'E', q: 'What is the correct precedence order of Regular Expression operators from highest to lowest?', options: ['Union > Concatenation > Kleene Star', 'Kleene Star > Concatenation > Union', 'Concatenation > Kleene Star > Union', 'Kleene Star > Union > Concatenation'], answer: 1, explain: 'Kleene Star (*) binds tightest, followed by Concatenation (·), and Union (+) has lowest precedence.', label: 'AI-generated practice' },
    { id: 'p15', type: 'mcq', difficulty: 'M', q: 'By Arden’s Theorem, if P does not contain ε, the unique solution to R = Q + RP is:', options: ['R = P^{*}Q', 'R = QP^{*}', 'R = Q^{*}P', 'R = (Q + P)^{*}'], answer: 1, explain: 'R = Q + RP expands to Q + QP + QPP + ... = QP^{*} (right-recursive yields P^{*} on the right).', label: 'AI-generated practice' },
    { id: 'p16', type: 'mcq', difficulty: 'M', q: 'Regular languages are NOT closed under which of the following operations?', options: ['Complement', 'Intersection', 'Reversal', 'Infinite union'], answer: 3, explain: 'Regular languages are closed under finite union, complement, intersection and reversal, but NOT infinite union (e.g., ⋃ {a^{n}b^{n}}).', label: 'AI-generated practice' },
    { id: 'p17', type: 'mcq', difficulty: 'M', q: 'The Pumping Lemma for regular languages is used to:', options: ['Prove that a language is regular', 'Prove that a language is NOT regular', 'Minimise the states of a DFA', 'Convert an NFA into a regular expression'], answer: 1, explain: 'The Pumping Lemma gives a necessary (not sufficient) condition for regularity, so it is used only to prove non-regularity by contradiction.', label: 'AI-generated practice' },
    { id: 'p18', type: 'mcq', difficulty: 'E', q: 'Which of the following languages is Regular?', options: ['{ a^{n}b^{n} | n ≥ 0 }', '{ a^{n}b^{m} | n, m ≥ 0 }', '{ ww^{R} | w ∈ {a, b}^{*} }', '{ a^{p} | p is prime }'], answer: 1, explain: 'In a^{n}b^{m}, n and m are independent, so it is described by the regular expression a^{*}b^{*}.', label: 'AI-generated practice' },
    { id: 'p19', type: 'mcq', difficulty: 'E', q: 'A Context-Free Grammar G is called ambiguous if:', options: ['It has ε-productions', 'It has left recursion', 'At least one string in L(G) has two or more distinct parse trees', 'It cannot be parsed by a DFA'], answer: 2, explain: 'Ambiguity means some string w ∈ L(G) has ≥ 2 distinct parse trees (or ≥ 2 LMDs/RMDs).', label: 'AI-generated practice' },
    { id: 'p20', type: 'mcq', difficulty: 'M', q: 'In an unambiguous expression grammar where * has higher precedence than + and both are left-associative, which production set is correct?', options: ['E → E * T | T;  T → T + F | F', 'E → E + T | T;  T → T * F | F', 'E → T + E | T;  T → F * T | F', 'E → E + E | E * E | id'], answer: 1, explain: 'Lower-precedence + sits at E (higher in tree), higher-precedence * sits at T (deeper), and both are left-recursive for left-associativity.', label: 'AI-generated practice' },
    { id: 'p21', type: 'mcq', difficulty: 'M', q: 'Context-Free Languages (CFLs) are NOT closed under:', options: ['Union', 'Concatenation', 'Kleene Star', 'Intersection'], answer: 3, explain: 'CFLs are closed under union, concatenation and Kleene star, but NOT under intersection or complement.', label: 'AI-generated practice' },
    { id: 'p22', type: 'mcq', difficulty: 'M', q: 'Which statement comparing DPDA and NPDA is TRUE?', options: ['DPDA and NPDA accept the exact same set of languages', 'NPDA is strictly more powerful than DPDA', 'DPDA is strictly more powerful than NPDA', 'Neither DPDA nor NPDA can accept { a^{n}b^{n} }'], answer: 1, explain: 'Unlike finite automata, NPDA strictly exceeds DPDA (e.g., {ww^{R}} is accepted by NPDA but not by any DPDA).', label: 'AI-generated practice' },
    { id: 'p23', type: 'mcq', difficulty: 'H', q: 'A Pushdown Automaton equipped with TWO independent stacks has the same computational power as a:', options: ['Deterministic Finite Automaton', 'Single-stack NPDA', 'Linear Bounded Automaton', 'Turing Machine'], answer: 3, explain: 'Two stacks can simulate the left and right halves of an infinite read/write tape, giving full Turing Machine power.', label: 'AI-generated practice' },
    { id: 'p24', type: 'mcq', difficulty: 'M', q: 'The Halting Problem for Turing Machines is:', options: ['Decidable (Recursive)', 'Recursively Enumerable (RE) but not Recursive', 'Context-Sensitive', 'Neither RE nor co-RE'], answer: 1, explain: 'A universal TM can simulate M on w and accept if it halts (so HALT is RE), but no TM can always halt and say NO when M loops forever (undecidable).', label: 'AI-generated practice' },
    { id: 'p25', type: 'mcq', difficulty: 'H', q: 'Which of the following decision problems is UNDECIDABLE for Context-Free Grammars?', options: ['Membership (is w ∈ L(G)?)', 'Emptiness (is L(G) = ∅?)', 'Finiteness (is L(G) finite?)', 'Ambiguity (is G ambiguous?)'], answer: 3, explain: 'CFG membership, emptiness and finiteness are all decidable, whereas CFG ambiguity and equivalence are undecidable.', label: 'AI-generated practice' },
    { id: 'p26', type: 'mcq', difficulty: 'E', q: 'Which three phases constitute the Front-End (Analysis part) of a compiler?', options: ['Lexical, Syntax, Semantic Analysis', 'Syntax, Intermediate Code Gen, Optimization', 'Lexical, Code Optimization, Target Code Gen', 'Semantic, Intermediate Code Gen, Target Code Gen'], answer: 0, explain: 'Phases 1–3 (Lexical, Syntax, Semantic) form the source-dependent Analysis Front-End.', label: 'AI-generated practice' },
    { id: 'p27', type: 'mcq', difficulty: 'E', q: 'In the compilation of "position = initial + rate * 60" (where variables are float), which phase inserts the type conversion "inttofloat(60)"?', options: ['Lexical Analysis', 'Syntax Analysis', 'Semantic Analysis', 'Code Optimization'], answer: 2, explain: 'Type checking and implicit type coercions (inttofloat) are performed by Phase 3: Semantic Analysis.', label: 'AI-generated practice' },
    { id: 'p28', type: 'mcq', difficulty: 'E', q: 'Which two compiler components interact with ALL six phases of a compiler?', options: ['Preprocessor and Linker', 'Symbol Table Manager and Error Handler', 'Lexer and Parser', 'Register Allocator and Loader'], answer: 1, explain: 'Both the Symbol Table Manager and the Error Handler span all six phases from Lexical Analysis to Target Code Generation.', label: 'AI-generated practice' },
    { id: 'p29', type: 'mcq', difficulty: 'E', q: 'Which formal model is primarily used to specify tokens in Lexical Analysis (Lex/Flex)?', options: ['Context-Free Grammars', 'Regular Expressions and Finite Automata', 'Pushdown Automata', 'Turing Machines'], answer: 1, explain: 'Lexical analysers specify token patterns using Regular Expressions and implement them via minimised DFAs.', label: 'AI-generated practice' },
    { id: 'p30', type: 'mcq', difficulty: 'M', q: 'How many lexical tokens are generated for the C statement: printf("x = %d\\n", x++); ?', options: ['6', '8', '10', '11'], answer: 1, explain: 'Tokens: printf (1), ( (2), "x = %d\\n" (3), , (4), x (5), ++ (6), ) (7), ; (8) → 8 tokens.', label: 'AI-generated practice' },
    { id: 'p31', type: 'mcq', difficulty: 'M', q: 'Under C’s Maximal Munch rule, how many tokens does the lexer produce for the expression "a+++b" ?', options: ['3', '4', '5', 'Lexical error'], answer: 1, explain: 'Maximal munch splits a+++b into 4 tokens: a, ++, +, b (interpreted as (a++) + b).', label: 'AI-generated practice' },
    { id: 'p32', type: 'mcq', difficulty: 'M', q: 'Eliminating immediate left recursion from A → Aα | β produces:', options: ['A → αA\' and A\' → βA\' | ε', 'A → βA\' and A\' → αA\' | ε', 'A → αβA\' and A\' → ε', 'A → β | Aα'], answer: 1, explain: 'Standard left-recursion removal replaces A → Aα | β with right-recursive A → βA\' and A\' → αA\' | ε.', label: 'AI-generated practice' },
    { id: 'p33', type: 'mcq', difficulty: 'H', q: 'For the grammar E → T E\', E\' → + T E\' | ε, T → F T\', T\' → * F T\' | ε, F → ( E ) | id, what is FOLLOW(T)?', options: ['{ +, * }', '{ $, ) }', '{ +, $, ) }', '{ *, +, $, ) }'], answer: 2, explain: 'T precedes E\' (giving FIRST(E\') − {ε} = {+}), and since E\' ⇒ ε, FOLLOW(E) = {$, )} is also included → {+, $, )}.', label: 'AI-generated practice' },
    { id: 'p34', type: 'mcq', difficulty: 'E', q: 'Which symbol can NEVER appear in the FOLLOW set of any non-terminal?', options: ['$', 'ε', 'id', ')'], answer: 1, explain: 'FOLLOW sets contain only terminals and the end-of-input marker $; the empty string ε never belongs to FOLLOW.', label: 'AI-generated practice' },
    { id: 'p35', type: 'mcq', difficulty: 'M', q: 'Which option shows the exact power hierarchy of LR parsers from weakest to strongest?', options: ['SLR(1) ⊂ LR(0) ⊂ LALR(1) ⊂ CLR(1)', 'LR(0) ⊂ SLR(1) ⊂ LALR(1) ⊂ CLR(1)', 'LR(0) ⊂ LALR(1) ⊂ SLR(1) ⊂ CLR(1)', 'LALR(1) ⊂ SLR(1) ⊂ LR(0) ⊂ CLR(1)'], answer: 1, explain: 'Strict inclusion order: LR(0) ⊂ SLR(1) ⊂ LALR(1) ⊂ CLR(1).', label: 'AI-generated practice' },
    { id: 'p36', type: 'mcq', difficulty: 'H', q: 'When merging CLR(1) states with identical cores to form an LALR(1) parser, which conflict can be newly introduced?', options: ['Shift-Reduce (SR) conflict only', 'Reduce-Reduce (RR) conflict only', 'Both SR and RR conflicts', 'Neither SR nor RR conflicts'], answer: 1, explain: 'Merging states with identical LR(0) cores preserves shift actions on lookaheads, so it can NEVER introduce an SR conflict — only an RR conflict.', label: 'AI-generated practice' },
    { id: 'p37', type: 'mcq', difficulty: 'M', q: 'Which Three-Address Code (TAC) representation makes reordering instructions during optimization easiest WITHOUT breaking operand references?', options: ['Triples', 'Quadruples', 'Postfix notation', 'Parse tree'], answer: 1, explain: 'Quadruples reference results by temporary variable names (t1, t2) rather than instruction indices, so instructions can be moved freely (Indirect Triples also allow easy reordering via their pointer array).', label: 'AI-generated practice' },
    { id: 'p38', type: 'mcq', difficulty: 'E', q: 'Replacing "x = i * 2" with "x = i << 1" (or "x = i + i") during compilation is an example of:', options: ['Constant folding', 'Dead-code elimination', 'Strength reduction', 'Loop-invariant code motion'], answer: 2, explain: 'Strength reduction substitutes a computationally expensive operator (multiplication) with a cheaper equivalent (shift or addition).', label: 'AI-generated practice' }
  ],
  flashcards: [
    { q: 'What are the four Chomsky Hierarchy classes and their automata?', a: 'Type 3 Regular (FA) ⊂ Type 2 Context-Free (PDA) ⊂ Type 1 Context-Sensitive (LBA) ⊂ Type 0 Recursively Enumerable (TM).' },
    { q: 'Number of strings of length k and length ≤ k over alphabet Σ of size m > 1?', a: 'Exact length k: m^{k}. Length ≤ k: (m^{k+1} − 1) / (m − 1).' },
    { q: 'Formal 5-tuple of a DFA and its transition function?', a: 'M = (Q, Σ, δ, q_{0}, F) where δ : Q × Σ → Q (total function, no ε-moves).' },
    { q: 'Minimal DFA state counts for: ends in length k, starts with length k, divisible by n?', a: 'Ends in k: k + 1 states; Starts with k: k + 2 states (1 dead state); Divisible by n: n states.' },
    { q: 'Are NFA and ε-NFA more powerful than DFA? What is the worst-case state blowup?', a: 'No — all three recognise only Regular languages. Converting an n-state NFA to DFA can take up to 2^{n} states.' },
    { q: 'What does Arden’s Theorem state?', a: 'If ε ∉ P, then R = Q + RP has the unique solution R = QP^{*}.' },
    { q: 'What is the Pumping Lemma for Regular Languages used for?', a: 'Only to prove that a language is NOT regular (by contradiction), e.g., proving {a^{n}b^{n}} is non-regular.' },
    { q: 'Closure properties: Regular vs Context-Free under Intersection and Complement?', a: 'Regular languages are closed under both; CFLs are NOT closed under intersection or complement.' },
    { q: 'When is a CFG ambiguous, and how do you fix expression ambiguity?', a: 'When some string has ≥ 2 parse trees. Put lower-precedence ops higher in the tree; use left recursion for left-associative ops.' },
    { q: 'DPDA vs NPDA power, and 2-stack PDA power?', a: 'NPDA is strictly more powerful than DPDA (DCFL ⊂ CFL). A 2-stack PDA equals a Turing Machine in power.' },
    { q: 'What is the decidability status of the Halting Problem?', a: 'Recursively Enumerable (semi-decidable) but Undecidable (not Recursive).' },
    { q: 'List the 6 phases of a compiler (Front-End vs Back-End).', a: 'Front-End: 1. Lexical, 2. Syntax, 3. Semantic. Back-End: 4. Intermediate Code Gen, 5. Optimization, 6. Target Code Gen.' },
    { q: 'Which two structures interact with all 6 compiler phases?', a: 'The Symbol Table Manager and the Error Handler.' },
    { q: 'Difference between Token, Lexeme and Pattern?', a: 'Token = category (<id>); Lexeme = actual matched text (rate); Pattern = regex rule ([A-Za-z_][A-Za-z0-9_]*).' },
    { q: 'Left-recursion elimination formula for A → Aα | β?', a: 'A → βA\' and A\' → αA\' | ε.' },
    { q: 'Which derivation does LL(1) trace vs LR(1), and what can never be in FOLLOW?', a: 'LL(1) traces Leftmost Derivation; LR(1) traces Reverse Rightmost Derivation. ε can NEVER be in FOLLOW.' },
    { q: 'State the exact LR parser power hierarchy and Yacc/Bison’s parser.', a: 'LR(0) ⊂ SLR(1) ⊂ LALR(1) ⊂ CLR(1). Yacc/Bison uses LALR(1) (same states as SLR(1)).' },
    { q: 'Difference between Quadruples, Triples and Indirect Triples in TAC?', a: 'Quadruples use explicit temps (easy reorder); Triples use row indices (compact, hard reorder); Indirect Triples add a pointer list (both).' }
  ]
});
})();
