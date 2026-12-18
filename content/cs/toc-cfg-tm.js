/* FULL CHAPTER — Context-free grammars, normal forms, pushdown automata, Turing machines and undecidability
   (STET Paper II CS, unit "Theory of Computation"). Fills the gaps listed on the Syllabus page: normal forms of CFG
   (Chomsky and Greibach), recursive vs recursively enumerable languages, the halting problem and undecidability.
   It builds on the quick notes TOC.1 (automata, regular languages) and TOC.2 (CFG, PDA, TM basics).
   Written for Bihar Exam Academy 2027 (original explanations). Worked examples with an `engine` spec are recomputed by
   tests/tests.html ("TOC chapter") with app/js/engines.js. Practice questions are AI-generated (labelled). */
(function () {
var S = 'font-family:var(--sans)';
function t(x, y, s, o) { o = o || {}; return '<text x="' + x + '" y="' + y + '" font-size="' + (o.size || 13) + '"' + (o.anchor ? ' text-anchor="' + o.anchor + '"' : '') + (o.bold ? ' font-weight="700"' : '') + (o.mono ? ' font-family="var(--mono)"' : '') + ' fill="' + (o.fill || 'var(--ink)') + '">' + s + '</text>'; }
function box(x, y, w, h, fill, title, sub) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="6" fill="' + fill + '" stroke="var(--line)"/>' + t(x + w / 2, y + (sub ? 20 : h / 2 + 5), title, { bold: true, anchor: 'middle', size: 12 }) + (sub ? t(x + w / 2, y + 36, sub, { size: 10.5, fill: 'var(--ink2)', anchor: 'middle' }) : ''); }
function arrow(x1, y1, x2, y2, col) { col = col || 'var(--ink2)'; var a = Math.atan2(y2 - y1, x2 - x1), h = 7;
  return '<path d="M' + x1 + ',' + y1 + ' L' + x2 + ',' + y2 + '" stroke="' + col + '" stroke-width="1.6" fill="none"/><path d="M' + (x2 - h * Math.cos(a - 0.45)).toFixed(1) + ',' + (y2 - h * Math.sin(a - 0.45)).toFixed(1) + ' L' + x2 + ',' + y2 + ' L' + (x2 - h * Math.cos(a + 0.45)).toFixed(1) + ',' + (y2 - h * Math.sin(a + 0.45)).toFixed(1) + '" stroke="' + col + '" stroke-width="1.6" fill="none"/>'; }

/* 1. Language classes, machines and an example in each band */
var classSvg = (function () {
  var o = '<svg viewBox="0 0 660 330" role="img" aria-label="Nested rectangles showing language classes. Innermost: regular languages, finite automaton, example a*b*. Next: context-free languages, pushdown automaton, example a^n b^n. Next: context-sensitive languages, linear bounded automaton, example a^n b^n c^n. Next: recursive (decidable) languages, Turing machine that always halts. Next: recursively enumerable languages, Turing machine that may run forever on strings not in the language, example the halting language A_TM. Outside all boxes: languages that are not recursively enumerable, example the complement of A_TM." style="' + S + '">';
  var L = [['Not recursively enumerable: no Turing machine at all', 'e.g. complement of A_TM', 'var(--surface)'], ['Recursively enumerable (Type 0) — Turing machine (recogniser)', 'e.g. A_TM, HALT', 'var(--surface2)'], ['Recursive (decidable) — TM that always halts (decider)', '', 'var(--accent-soft)'], ['Context-sensitive (Type 1) — linear bounded automaton', 'e.g. aⁿbⁿcⁿ', 'var(--surface)'], ['Context-free (Type 2) — pushdown automaton', 'e.g. aⁿbⁿ, palindromes', 'var(--brand-soft)'], ['Regular (Type 3) — finite automaton', 'e.g. a*b*, strings ending in 01', 'var(--surface2)']];
  L.forEach(function (l, i) { var x = 10 + i * 22, y = 10 + i * 34, w = 640 - i * 44, h = 310 - i * 50;
    o += '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="10" fill="' + l[2] + '" stroke="var(--ink2)" stroke-width="' + (i === 2 ? 2 : 1) + '"/>' + t(x + 12, y + 20, l[0], { size: 12, bold: true }) + (l[1] ? t(x + w - 12, y + 20, l[1], { size: 11, anchor: 'end', fill: 'var(--ink2)' }) : ''); });
  o += t(330, 228, 'Each class is strictly inside the next.', { anchor: 'middle', size: 11, fill: 'var(--muted)' });
  return o + '</svg>';
})();

/* 2. CYK triangle for baaba */
var cykSvg = (function () {
  var T = [[['B'], ['A', 'C'], ['A', 'C'], ['B'], ['A', 'C']], [['S', 'A'], ['B'], ['S', 'C'], ['S', 'A']], [[], ['B'], ['B']], [[], ['S', 'A', 'C']], [['S', 'A', 'C']]];
  var o = '<svg viewBox="0 0 660 318" role="img" aria-label="CYK table for the string baaba with the grammar S to AB or BC, A to BA or a, B to CC or b, C to AB or a. Bottom row, substrings of length 1: B; A C; A C; B; A C. Row 2: S A; B; S C; S A. Row 3: empty; B; B. Row 4: empty; S A C. Top cell, the whole string: S A C. S is in the top cell, so baaba is accepted." style="' + S + '">';
  var W = 104, H = 40, X0 = 70, Y0 = 228, w = 'baaba';
  for (var len = 1; len <= 5; len++) for (var i = 0; i + len <= 5; i++) {
    var x = X0 + i * W + (len - 1) * W / 2, y = Y0 - (len - 1) * H, cell = T[len - 1][i], top = len === 5;
    o += '<rect x="' + x + '" y="' + y + '" width="' + (W - 4) + '" height="' + (H - 4) + '" rx="4" fill="' + (top ? 'var(--accent-soft)' : 'var(--surface)') + '" stroke="' + (top ? 'var(--accent)' : 'var(--line)') + '"' + (top ? ' stroke-width="2"' : '') + '/>' + t(x + (W - 4) / 2, y + 23, cell.length ? '{' + cell.join(', ') + '}' : '∅', { anchor: 'middle', size: 13, bold: top, mono: true });
  }
  for (var k = 0; k < 5; k++) o += t(X0 + k * W + (W - 4) / 2, Y0 + 56, w[k], { anchor: 'middle', size: 16, bold: true, mono: true });
  [1, 2, 3, 4, 5].forEach(function (len) { o += t(X0 - 12, Y0 - (len - 1) * H + 23, 'len ' + len, { anchor: 'end', size: 11, fill: 'var(--ink2)' }); });
  o += t(330, 310, 'S is in the top cell, so the grammar generates baaba.', { anchor: 'middle', size: 12, bold: true });
  return o + '</svg>';
})();

/* 3. Turing machine: tape, head, control */
var tmSvg = (function () {
  var o = '<svg viewBox="0 0 660 220" role="img" aria-label="A Turing machine. A tape divided into cells holding 1 0 1 1 followed by blanks, extending without end to the right. A read-write head points at one cell. The head is attached to a finite control box showing the current state q0 and a rule table. Labels: the head can read, write, and move left or right one cell per step; the machine halts in the accept or reject state." style="' + S + '">';
  var cells = ['_', '1', '0', '1', '1', '_', '_', '_', '_'];
  cells.forEach(function (c, i) { var x = 60 + i * 58; o += '<rect x="' + x + '" y="30" width="56" height="44" fill="' + (i === 2 ? 'var(--accent-soft)' : 'var(--surface)') + '" stroke="var(--ink2)"/>' + t(x + 28, 58, c, { anchor: 'middle', size: 18, mono: true, bold: c !== '_' }); });
  o += t(600, 58, '…', { size: 20, fill: 'var(--ink2)' }) + t(40, 58, '…', { size: 20, fill: 'var(--ink2)', anchor: 'end' });
  o += '<path d="M205,80 L197,96 L213,96 Z" fill="var(--accent)"/><path d="M205,96 L205,124" stroke="var(--accent)" stroke-width="2"/>';
  o += box(120, 124, 170, 76, 'var(--brand-soft)', 'finite control', 'current state: q0');
  o += box(320, 124, 290, 76, 'var(--surface2)', 'rule: δ(q, symbol) = (q′, write, move)', 'e.g. δ(q0, 0) = (q0, 0, R)');
  o += t(350, 20, 'tape: unlimited to the right; _ is the blank', { size: 11, fill: 'var(--ink2)', anchor: 'middle' });
  o += t(220, 114, 'head reads/writes, moves L or R', { size: 11, fill: 'var(--ink2)' });
  return o + '</svg>';
})();

/* 4. Halting problem: the diagonal machine D */
var haltSvg = (function () {
  var o = '<svg viewBox="0 0 660 230" role="img" aria-label="Proof that the halting problem is undecidable. Suppose a decider H exists that, given a program P and input x, always answers halts or loops. Build D: on input P, D runs H on P with input P. If H says halts, D loops forever. If H says loops, D halts. Now run D on its own description. If D halts on D, then H said loops, so D loops: contradiction. If D loops on D, H said halts, so D halts: contradiction. So H cannot exist." style="' + S + '">';
  o += box(20, 70, 110, 60, 'var(--surface2)', 'input: P', 'a program’s code');
  o += arrow(130, 100, 170, 100) + '<rect x="170" y="20" width="350" height="170" rx="10" fill="none" stroke="var(--ink2)" stroke-dasharray="5 4"/>' + t(345, 40, 'machine D (built from H)', { anchor: 'middle', bold: true, size: 13 });
  o += box(190, 70, 130, 60, 'var(--brand-soft)', 'H(P, P)', 'assumed decider');
  o += arrow(320, 85, 360, 70) + arrow(320, 115, 360, 135);
  o += box(360, 50, 150, 40, 'var(--accent-soft)', '“halts” → loop forever') + box(360, 115, 150, 40, 'var(--surface)', '“loops” → halt');
  o += t(590, 70, 'Now run D on D:', { anchor: 'middle', bold: true, size: 12 });
  o += t(590, 94, 'D halts ⇒ H said “loops”', { anchor: 'middle', size: 11 }) + t(590, 110, '⇒ D loops ✗', { anchor: 'middle', size: 11 });
  o += t(590, 136, 'D loops ⇒ H said “halts”', { anchor: 'middle', size: 11 }) + t(590, 152, '⇒ D halts ✗', { anchor: 'middle', size: 11 });
  o += t(330, 218, 'Both cases contradict, so no decider H for the halting problem can exist.', { anchor: 'middle', size: 12, bold: true });
  return o + '</svg>';
})();

/* 5. CNF parse tree for aab (Sipser grammar) */
var treeSvg = (function () {
  var o = '<svg viewBox="0 0 660 250" role="img" aria-label="A parse tree in Chomsky normal form for the string a a b. Root S0 has two children S and A. S has one child a. A has two children U and B. U has child a and B has child b. Every inner node has two variable children or one terminal child, so the tree is binary." style="' + S + '">';
  var N = { S0: [330, 30], S: [200, 100], A: [460, 100], a1: [200, 200], U: [390, 160], B: [530, 160], a2: [390, 225], b: [530, 225] };
  [['S0', 'S'], ['S0', 'A'], ['S', 'a1'], ['A', 'U'], ['A', 'B'], ['U', 'a2'], ['B', 'b']].forEach(function (e) { o += '<path d="M' + N[e[0]][0] + ',' + (N[e[0]][1] + 12) + ' L' + N[e[1]][0] + ',' + (N[e[1]][1] - 14) + '" stroke="var(--ink2)" stroke-width="1.4"/>'; });
  Object.keys(N).forEach(function (k) { var term = /^[ab]/.test(k), lab = term ? k[0] : k;
    o += (term ? '' : '<circle cx="' + N[k][0] + '" cy="' + N[k][1] + '" r="17" fill="var(--brand-soft)" stroke="var(--line)"/>') + t(N[k][0], N[k][1] + 5, lab, { anchor: 'middle', bold: true, size: term ? 17 : 13, mono: term, fill: term ? 'var(--accent)' : 'var(--ink)' }); });
  o += t(40, 120, 'rules used:', { size: 11, fill: 'var(--ink2)' }) + t(40, 138, 'S0 → SA', { size: 11, mono: true }) + t(40, 154, 'S → a', { size: 11, mono: true }) + t(40, 170, 'A → UB', { size: 11, mono: true }) + t(40, 186, 'U → a, B → b', { size: 11, mono: true });
  o += t(600, 60, 'n = 3 letters', { anchor: 'middle', size: 11 }) + t(600, 76, '2n − 1 = 5 rules', { anchor: 'middle', size: 11, bold: true });
  return o + '</svg>';
})();

var SIP = 'S -> ASA | aB\nA -> B | S\nB -> b | ε';
var SIPCNF = 'S0 -> AA1 | UB | a | SA | AS\nS -> AA1 | UB | a | SA | AS\nA -> b | AA1 | UB | a | SA | AS\nA1 -> SA\nU -> a\nB -> b';
var HU = 'S -> AB | BC\nA -> BA | a\nB -> CC | b\nC -> AB | a';
var INC = 'q0,0 -> q0,0,R\nq0,1 -> q0,1,R\nq0,_ -> q1,_,L\nq1,1 -> q1,0,L\nq1,0 -> qa,1,S\nq1,_ -> qa,1,S';
var ANBN = 'q0,a -> q1,X,R\nq1,a -> q1,a,R\nq1,Y -> q1,Y,R\nq1,b -> q2,Y,L\nq2,Y -> q2,Y,L\nq2,a -> q2,a,L\nq2,X -> q0,X,R\nq0,Y -> q3,Y,R\nq3,Y -> q3,Y,R\nq3,_ -> qa,_,S';
var PDA = 'q0,a,Z -> q0,AZ\nq0,a,A -> q0,AA\nq0,b,A -> q1,e\nq1,b,A -> q1,e\nq1,e,Z -> qf,Z';
var WCW = 'q0,a,Z -> q0,aZ\nq0,b,Z -> q0,bZ\nq0,a,a -> q0,aa\nq0,a,b -> q0,ab\nq0,b,a -> q0,ba\nq0,b,b -> q0,bb\nq0,c,Z -> q1,Z\nq0,c,a -> q1,a\nq0,c,b -> q1,b\nq1,a,a -> q1,e\nq1,b,b -> q1,e\nq1,e,Z -> qf,Z';

BEA.reg.lesson({
  id: 'cs-toc-cfg-tm', kind: 'full', exams: ['STET', 'TRE'], estMinutes: 360,
  title: 'Grammars, Normal Forms, Pushdown Automata, Turing Machines and Undecidability',
  sources: [
    { label: 'Standard texts this chapter is aligned with (concepts and classic examples, not copied text): Michael Sipser, Introduction to the Theory of Computation (CNF conversion of S → ASA | aB, A → B | S, B → b | ε; Turing-recognisable vs decidable; A_TM and the diagonal proof; Rice’s theorem; PCP); Hopcroft, Motwani & Ullman, Introduction to Automata Theory, Languages, and Computation (simplification of grammars, Greibach normal form, CYK with S → AB | BC, A → BA | a, B → CC | b, C → AB | a and the string baaba; closure properties; PCP instance (a, baa), (ab, aa), (bba, bb)); Peter Linz, An Introduction to Formal Languages and Automata; K.L.P. Mishra & N. Chandrasekaran, Theory of Computer Science.' },
    { label: 'Historical facts (standard, given in the texts above): Alan Turing’s 1936 paper “On Computable Numbers, with an Application to the Entscheidungsproblem” (Turing machine, undecidability of halting); Alonzo Church (1936, λ-calculus); Noam Chomsky (1956 hierarchy; Chomsky normal form 1959); Sheila Greibach (Greibach normal form, 1965); Emil Post (correspondence problem, 1946); H. G. Rice (Rice’s theorem, 1953); Cocke–Younger–Kasami algorithm (1960s).' },
    { label: 'Syllabus: STET Computer Science (Paper II) unit “Theory of Computation” as reported (docs/OFFICIAL_SYLLABUS_REGISTER.md): finite automata, regular expressions, minimisation, context-free grammars, normal forms, PDA, Turing machines, recursive languages, halting problem.' },
    { label: 'Calculation engine: app/js/engines.js (E.cfgAnalyse, E.normalForm, E.cnfSteps, E.cyk, E.pda, E.tm, E.pcp, E.langClosure). Every engine-tagged example is recomputed by tests/tests.html → “TOC chapter”; the CNF grammar of Example 3.2 was also checked against the original grammar for every string of length 1 to 5.' }
  ],
  verifiedNote: 'Original explanations written for this platform. Definitions, theorems and classic examples follow the standard textbooks named in the sources; grammars, machines and traces in the worked examples are checked by the platform’s own grammar, PDA and Turing-machine simulators. Notation differs a little between books (for example ε or λ for the empty string, and whether a CNF grammar may keep S → ε); this chapter says which convention it uses. No verified previous-year question text on this topic is available in this project’s sources, so none is shown as a PYQ; all practice questions are labelled AI-generated.',
  intro: {
    about: 'The quick notes TOC.1 and TOC.2 introduce automata, regular languages, context-free grammars, pushdown automata and Turing machines. This chapter takes the second half of the subject to exam depth. It shows how to clean up a grammar and convert it to Chomsky and Greibach normal forms, step by step; how the CYK algorithm uses CNF to test whether a string belongs to a language; how a pushdown automaton and a Turing machine process input, with full traces; and what it means for a problem to be undecidable — recursive vs recursively enumerable languages, the halting problem and its proof, reductions, Rice’s theorem and the Post correspondence problem.',
    why: 'The STET unit lists normal forms, PDA, Turing machines, recursive languages and the halting problem by name. Questions are of three kinds: short facts (which class is closed under complement? what form do CNF rules have?), method questions (convert this grammar, which variables are nullable, how many steps does a CNF derivation take, is this string accepted?) and reasoning (why is the halting problem undecidable? which problems are decidable for CFLs?). All three are practised here, and the same ideas reappear in compilers (parsing) when you teach Class 11–12 programming.',
    outcomes: [
      'Write a CFG formally, derive strings and draw parse trees; recognise ambiguity',
      'Find nullable, unit, useless and unreachable symbols and remove them in the right order',
      'Convert a grammar to Chomsky normal form and state its properties (2n − 1 steps, binary parse trees)',
      'Run the CYK algorithm on a CNF grammar and decide membership',
      'Remove left recursion and convert a grammar to Greibach normal form; state its properties (n steps)',
      'Use the pumping lemma for CFLs and the closure properties of CFLs',
      'Define a PDA formally, trace instantaneous descriptions and explain DPDA vs NPDA',
      'Define a Turing machine formally, design simple machines and trace them; state the Church–Turing thesis',
      'Distinguish recursive (decidable) and recursively enumerable (recognisable) languages and their closure properties',
      'Prove the halting problem undecidable by diagonalisation and use reductions, Rice’s theorem and PCP',
      'State which questions are decidable for regular, context-free and RE languages'
    ],
    prereq: ['Alphabets, strings, the Chomsky hierarchy and finite automata (chapter TOC.1)', 'CFG, PDA and Turing machine basics (chapter TOC.2)', 'Sets and proof by contradiction (Discrete Mathematics)']
  },
  topics: [
  /* ------------------------------------------------------------ 1 */
  { id: 't1', title: '1. Context-free grammars: a careful recap', level: 1, blocks: [
    { t: 'p', text: 'A **context-free grammar (CFG)** is a 4-tuple **G = (V, T, P, S)**: a finite set of **variables** V (non-terminals, written as capital letters), a finite set of **terminals** T (the alphabet of the language, small letters and symbols), a finite set of **productions** P of the form **A → α** where A is one variable and α is any string of variables and terminals (possibly ε), and a **start variable** S. “Context-free” means a variable can be replaced by its right side wherever it appears, whatever is around it.' },
    { t: 'p', text: 'A **derivation** starts from S and replaces one variable at a time: S ⇒ aSb ⇒ aaSbb ⇒ aabb. The symbol ⇒* means “in zero or more steps”. The **language** L(G) is the set of terminal strings derivable from S. A **leftmost derivation** always replaces the leftmost variable; a **rightmost derivation** the rightmost. A **parse tree** (derivation tree) shows the structure: the root is S, each inner node is a variable whose children are the right side of the rule used, and the leaves read left to right give the string (the **yield**).' },
    { t: 'table', title: 'Grammars you should know by heart', head: ['Language', 'Grammar', 'Note'], rows: [['{aⁿbⁿ : n ≥ 0}', 'S → aSb | ε', 'the standard non-regular CFL'], ['Palindromes over {a, b}', 'S → aSa | bSb | a | b | ε', 'needs non-determinism to recognise'], ['Balanced parentheses', 'S → (S) | SS | ε', 'basis of matching brackets in code'], ['Equal number of a and b', 'S → aSbS | bSaS | ε', 'any order'], ['Arithmetic expressions (unambiguous)', 'E → E + T | T, T → T * F | F, F → (E) | id', 'precedence built into levels']] },
    { t: 'p', text: 'A grammar is **ambiguous** if some string has two different parse trees (equivalently two leftmost derivations). E → E + E | E * E | id is ambiguous: id + id * id can be grouped as (id + id) * id or id + (id * id). Ambiguity is a property of the grammar; a language is **inherently ambiguous** if every grammar for it is ambiguous (for example {aⁱbʲcᵏ : i = j or j = k}). Deciding whether an arbitrary CFG is ambiguous is **undecidable** (topic 12).' },
    { t: 'callout', kind: 'analogy', text: 'A grammar is like a recipe book: S is “make a sentence”, and each rule says “to make this, put together these”. A parse tree is the family tree of the finished sentence — it shows which rule produced which part.' },
    { t: 'hinglish', text: 'CFG mein har rule ke left side par sirf ek variable hota hai, isliye “context-free”. Derivation = S se shuru karke variables ko replace karte jaana. Ek string ke do alag parse tree ban gaye to grammar ambiguous hai.' },
    { t: 'check', id: 't1c', q: { type: 'mcq', q: 'In a CFG, the left side of every production is:', options: ['a terminal', 'exactly one variable', 'any string', 'two variables'], answer: 1, explain: 'A → α with A a single variable.' } }
  ] },
  /* ------------------------------------------------------------ 2 */
  { id: 't2', title: '2. Simplifying a grammar: ε, unit and useless productions', level: 2, blocks: [
    { t: 'p', text: 'Before converting a grammar to a normal form we remove three kinds of unhelpful rules. The order matters: **(1) remove ε-productions, (2) remove unit productions, (3) remove useless symbols.** Doing them in another order can bring back rules you already removed.' },
    { t: 'table', head: ['Kind', 'Definition', 'How to find it'], rows: [
      ['Nullable variable', 'A ⇒* ε', 'A is nullable if A → ε, or A → X₁X₂…Xₖ where every Xᵢ is nullable; repeat until nothing changes'],
      ['ε-production', 'a rule A → ε', 'remove it, and for every rule add copies with every combination of nullable variables left out (never add A → ε)'],
      ['Unit production', 'A → B, one variable alone', 'find all unit pairs (A, B) with A ⇒* B by unit rules; give A every non-unit rule of B'],
      ['Non-generating symbol', 'derives no terminal string', 'generating: terminals, then any A with a rule whose right side is all generating'],
      ['Unreachable symbol', 'never appears in a derivation from S', 'reachable: S, then everything on the right side of a rule of a reachable variable'],
      ['Useless symbol', 'non-generating or unreachable', 'remove non-generating first, then unreachable']] },
    { t: 'p', text: 'If ε is in the language (S is nullable), the cleaned grammar cannot produce ε any more. The usual fix, which Sipser follows, is to add a new start variable **S₀ → S** at the very beginning and allow **S₀ → ε** as the only ε-rule; since S₀ never appears on a right side, this rule causes no trouble. Some books instead say the normal form describes L − {ε}.' },
    { t: 'example', n: '2.1', level: 2, title: 'Finding nullable variables and unit pairs',
      engine: { fn: 'cfgAnalyse', args: [SIP], expect: { nullable: ['A', 'B'], unitPairs: ['A⇒B', 'A⇒S'], useless: [], startNullable: false } },
      problem: 'For the grammar S → ASA | aB, A → B | S, B → b | ε, find the nullable variables, the unit pairs and any useless symbols.',
      recognise: 'Nullable: start from the ε-rules and spread upward. Unit pairs: follow rules with a single variable on the right.',
      steps: ['B → ε, so **B is nullable**.', 'A → B and B is nullable, so **A is nullable**.', 'S → ASA needs S itself; S → aB has a terminal. So **S is not nullable**.', 'Unit rules: A → B and A → S, so the unit pairs are **(A, B)** and **(A, S)**.', 'Every variable generates a terminal string (B → b, S → aB → ab, A → S) and all are reachable from S: **no useless symbols**.'],
      answer: 'Nullable {A, B}; unit pairs A ⇒ B, A ⇒ S; nothing useless. S is not nullable, so ε is not in the language.',
      verify: 'ε is not in L because every S-rule contains a terminal or S itself ✓.' },
    { t: 'example', n: '2.2', level: 2, title: 'Removing an ε-production',
      problem: 'Remove the ε-rule from S → aSb | ab | AB, A → aA | ε, B → b.',
      steps: ['Nullable: A (A → ε). S → AB needs B, which is not nullable, so S is not nullable.', 'In S → AB, A may be left out: add **S → B**.', 'In A → aA, A may be left out: add **A → a**.', 'Delete A → ε. Result: **S → aSb | ab | AB | B, A → aA | a, B → b**.'],
      answer: 'S → aSb | ab | AB | B; A → aA | a; B → b (it now has a unit rule S → B, removed next).',
      verify: 'Before, AB gave a*b (with A → ε giving just b); after, AB gives a⁺b and the new S → B gives b ✓.' },
    { t: 'example', n: '2.3', level: 2, title: 'Removing useless symbols in the right order',
      engine: { fn: 'cfgAnalyse', args: ['S -> AB | a\nA -> b\nB -> BC\nC -> c'], expect: { generating: ['A', 'C', 'S'], useless: ['A', 'B', 'C'] } },
      problem: 'Simplify S → AB | a, A → b, B → BC, C → c.',
      steps: ['Generating: A (→ b), C (→ c), S (→ a). B → BC always keeps a B, so **B is non-generating**.', 'Remove B and every rule containing it: S → AB goes. Left: S → a, A → b, C → c.', 'Now reachable from S: only S itself. **A and C are unreachable**: remove them.', 'Result: **S → a**.'],
      answer: 'S → a. Useless symbols were A, B and C.',
      verify: 'If you remove unreachable symbols first, A looks reachable through S → AB and would wrongly survive ✓ — this is why the order is generating first.' },
    { t: 'callout', kind: 'trap', text: 'Order trap: ε-rules → unit rules → useless symbols; and inside the last step, non-generating before unreachable.' },
    { t: 'check', id: 't2c', q: { type: 'mcq', q: 'A production of the form A → B (one variable on the right) is called:', options: ['an ε-production', 'a unit production', 'a useless production', 'a terminal production'], answer: 1, explain: 'It only renames one variable to another.' } }
  ] },
  /* ------------------------------------------------------------ 3 */
  { id: 't3', title: '3. Chomsky normal form (CNF)', level: 3, blocks: [
    { t: 'p', text: 'A grammar is in **Chomsky normal form** if every rule has one of two shapes: **A → BC** (exactly two variables) or **A → a** (exactly one terminal). Following Sipser, the start variable may also have **S → ε**, provided S never appears on a right side. Every context-free language has a grammar in CNF (Chomsky, 1959). CNF is useful because it makes every parse tree a binary tree, which gives clean proofs (the pumping lemma) and fast algorithms (CYK).' },
    { t: 'steps', title: 'Converting any CFG to CNF', items: ['**START**: add a new start variable S₀ → S (so the start never appears on the right).', '**DEL**: remove ε-rules (topic 2), keeping only S₀ → ε if ε is in the language.', '**UNIT**: remove unit rules A → B by copying B’s rules into A.', '**TERM**: in every right side of length 2 or more, replace each terminal a by a new variable Uₐ with Uₐ → a.', '**BIN**: break every right side longer than two, A → B₁B₂…Bₖ, into A → B₁A₁, A₁ → B₂A₂, …, Aₖ₋₂ → Bₖ₋₁Bₖ.'] },
    { t: 'svg', title: 'A parse tree in CNF is binary', svg: treeSvg, caption: 'Each inner node has two variable children (A → BC) or one terminal child (A → a).' },
    { t: 'example', n: '3.1', level: 3, title: 'Sipser’s conversion, step by step',
      problem: 'Convert S → ASA | aB, A → B | S, B → b | ε to Chomsky normal form.',
      recognise: 'Follow START, DEL, UNIT, TERM, BIN in that order; nullable and unit pairs come from Example 2.1.',
      steps: [
        'START: S₀ → S; S → ASA | aB; A → B | S; B → b | ε.',
        'DEL B → ε: B appears in S → aB and A → B, so add S → a and A → ε. Now A is nullable too.',
        'DEL A → ε: from S → ASA add S → SA | AS | S. Grammar: S₀ → S; S → ASA | aB | a | SA | AS | S; A → B | S; B → b. (S → S is useless and dropped.)',
        'UNIT S₀ → S: S₀ gets ASA | aB | a | SA | AS. UNIT A → B: A gets b. UNIT A → S: A gets ASA | aB | a | SA | AS.',
        'TERM: replace a in aB by U with U → a: rules ending in UB.',
        'BIN: ASA becomes A A₁ with A₁ → SA.',
        'Result: **S₀ → AA₁ | UB | a | SA | AS; S → AA₁ | UB | a | SA | AS; A → b | AA₁ | UB | a | SA | AS; A₁ → SA; U → a; B → b**.'],
      answer: 'The grammar in the last step (6 variables) is in CNF.',
      verify: 'The platform’s CNF checker accepts it, and its CYK test gives the same answers as the original grammar for every string of length 1 to 5 ✓.' },
    { t: 'example', n: '3.2', level: 2, title: 'Checking the result is really CNF',
      engine: { fn: 'cfgNormalForm', args: [SIPCNF], expect: { isCNF: true, isGNF: false } },
      problem: 'Check that every rule of the result of Example 3.1 has the shape A → BC or A → a. Is it also in Greibach normal form?',
      steps: ['Rules with two symbols: AA₁, UB, SA, AS — all two variables ✓.', 'Rules with one symbol: a, b — single terminals ✓. No ε-rules, no unit rules.', 'So it is in **CNF**. It is **not in GNF**: rules such as S → SA start with a variable, not a terminal.'],
      answer: 'In CNF; not in GNF.', verify: 'A CNF grammar is in GNF only if it has no A → BC rules at all ✓.' },
    { t: 'p', text: 'Two counting facts follow from the binary shape. For a non-empty string of length **n**, a CNF derivation uses exactly **n** rules of the form A → a (one per letter) and **n − 1** rules of the form A → BC (each one adds one more symbol), so **2n − 1 steps** in total. And if the longest root-to-leaf path in a parse tree has **h** variables, the string has length at most **2^(h−1)** — the fact behind the CFL pumping lemma.' },
    { t: 'example', n: '3.3', level: 1, title: 'How many steps for a string of length 5?',
      engine: { fn: 'cnfSteps', args: [5], expect: { cnfSteps: 9, cnfBinaryRules: 4, cnfTerminalRules: 5, gnfSteps: 5 } },
      problem: 'A grammar is in CNF. How many derivation steps are needed for a string of length 5? How many of them use rules A → BC? How many steps would a GNF grammar need?',
      steps: ['Terminal rules: one per letter = **5**.', 'Binary rules: each turns one variable into two, and we need to grow from 1 variable to 5, so **4**.', 'Total = 5 + 4 = **9 = 2 × 5 − 1**.', 'GNF: each step produces exactly one terminal, so **5 steps**.'],
      answer: '9 steps (4 binary + 5 terminal); GNF needs 5.', verify: 'Parse tree of Example 3.1’s aab has 2 × 3 − 1 = 5 inner rule uses, as in the picture ✓.' },
    { t: 'callout', kind: 'mistake', text: 'A rule such as A → a B or A → aa is not in CNF. A rule A → B (unit) is not in CNF. Only A → BC and A → a (and S → ε at the start) are allowed.' },
    { t: 'check', id: 't3c', q: { type: 'mcq', q: 'Which rule is allowed in Chomsky normal form?', options: ['A → aB', 'A → BCD', 'A → BC', 'A → B'], answer: 2, explain: 'Exactly two variables, or exactly one terminal.' } }
  ] },
  /* ------------------------------------------------------------ 4 */
  { id: 't4', title: '4. The CYK membership algorithm', level: 3, blocks: [
    { t: 'p', text: 'Given a grammar in CNF and a string w of length n, the **CYK (Cocke–Younger–Kasami) algorithm** decides whether w ∈ L(G). It is a **dynamic programming** algorithm that fills a triangular table: the cell for the substring starting at position i with length ℓ holds the set of variables that can derive that substring. A variable A goes into a cell if A → a for a single letter (ℓ = 1), or if A → BC where B derives some first part of the substring and C derives the rest. The string is accepted if the **start variable** is in the top cell (the whole string).' },
    { t: 'formula', html: 'X(i, ℓ) = { A : A → BC, B ∈ X(i, k), C ∈ X(i + k, ℓ − k) for some 1 ≤ k ≤ ℓ − 1 }', name: 'CYK cell rule', vars: [['X(i, 1)', '{A : A → wᵢ}'], ['accept', 'S ∈ X(1, n)'], ['time', 'O(n³ · |G|)']] },
    { t: 'svg', title: 'CYK table for baaba', svg: cykSvg, caption: 'Read upward: each cell combines pairs of cells below it, one split at a time.' },
    { t: 'example', n: '4.1', level: 3, title: 'CYK on the textbook example',
      engine: { fn: 'cyk', args: [HU, 'baaba'], expect: { accepted: true, top: ['A', 'C', 'S'] } },
      problem: 'Grammar: S → AB | BC, A → BA | a, B → CC | b, C → AB | a. Is baaba in the language?',
      recognise: 'The grammar is in CNF, so CYK applies. Fill length 1, then 2, …, then the whole string.',
      steps: [
        'Length 1: b → {B}; a → {A, C} (A → a, C → a). Row: {B}, {A, C}, {A, C}, {B}, {A, C}.',
        'Length 2: “ba” = {B}{A, C} → pairs BA, BC → A → BA and S → BC: **{S, A}**. “aa” = {A,C}{A,C} → pairs AA, AC, CA, CC → B → CC: **{B}**. “ab” = {A,C}{B} → AB, CB → S → AB, C → AB: **{S, C}**. “ba” again: **{S, A}**.',
        'Length 3: “baa” = b·aa ({B}{B}) or ba·a ({S,A}{A,C}): no rule gives BB, SA, SC, AA or AC → **∅**. “aab” → **{B}**. “aba” → **{B}**.',
        'Length 4: “baab” → **∅**; “aaba” → **{S, A, C}**.',
        'Length 5: “baaba”: split b·aaba gives {B}{S,A,C} → BA, BC → A, S; other splits add C. Top cell **{S, A, C}**.',
        'S is in the top cell → **accepted**.'],
      answer: 'Yes, baaba ∈ L(G); the top cell is {S, A, C}.', verify: 'This is the worked example in Hopcroft, Motwani and Ullman, with the same table ✓.' },
    { t: 'example', n: '4.2', level: 2, title: 'A string that is rejected',
      engine: { fn: 'cyk', args: [HU, 'bb'], expect: { accepted: false, top: [] } },
      problem: 'With the same grammar, is bb in the language?',
      steps: ['Length 1: b → {B}, b → {B}.', 'Length 2: pair BB. No rule has right side BB, so the top cell is **∅**.', 'S is not there → **rejected**.'],
      answer: 'No; bb ∉ L(G).', verify: 'Any word of this grammar has length 1 or needs a rule with B on the left of the pair; BB never appears ✓.' },
    { t: 'callout', kind: 'tip', text: 'Counting cells: a string of length n has n + (n − 1) + … + 1 = n(n + 1)/2 cells. For n = 5 that is 15 cells, as in the picture.' },
    { t: 'check', id: 't4c', q: { type: 'mcq', q: 'The CYK algorithm requires the grammar to be in:', options: ['Greibach normal form', 'Chomsky normal form', 'regular form', 'any form'], answer: 1, explain: 'Its cell rule uses A → BC and A → a only.' } }
  ] },
  /* ------------------------------------------------------------ 5 */
  { id: 't5', title: '5. Greibach normal form (GNF) and left recursion', level: 3, blocks: [
    { t: 'p', text: 'A grammar is in **Greibach normal form** (Sheila Greibach, 1965) if every rule has the shape **A → aα**: one terminal first, followed by zero or more variables (α ∈ V*). Again S → ε may be allowed for the start variable. In GNF every derivation step produces exactly **one terminal**, so a string of length n is derived in exactly **n steps**. GNF is used to build a PDA that reads one input symbol per move and to show that every CFL can be parsed without ε-moves on input.' },
    { t: 'p', text: 'The main obstacle is **left recursion**: a rule A → Aα keeps the variable at the front forever. **Immediate left recursion** is removed like this: replace A → Aα₁ | … | Aαₘ | β₁ | … | βₙ (where no βᵢ starts with A) by **A → β₁ | … | βₙ | β₁A′ | … | βₙA′** and **A′ → α₁ | … | αₘ | α₁A′ | … | αₘA′**. (Many compiler books use the equivalent form A → βA′, A′ → αA′ | ε.) The same trick is used when building top-down (LL) parsers.' },
    { t: 'steps', title: 'Converting to GNF (outline)', items: ['Start from a grammar in CNF (no ε-rules, no unit rules).', 'Number the variables A₁, A₂, …, Aₙ.', 'For i = 1 to n: for every rule Aᵢ → Aⱼγ with j smaller than i, substitute all of Aⱼ’s rules for Aⱼ; then remove immediate left recursion in Aᵢ.', 'Now every Aᵢ rule starts with a terminal or with a higher-numbered variable. Working backwards from Aₙ (whose rules all start with terminals), substitute so that every rule starts with a terminal.', 'Substitute the new A′ variables the same way; replace any terminal that is not first by a variable Uₐ → a.'] },
    { t: 'example', n: '5.1', level: 2, title: 'Removing immediate left recursion',
      problem: 'Remove left recursion from A → Aa | Ab | c.',
      steps: ['Left-recursive alternatives: α₁ = a, α₂ = b. Others: β₁ = c.', 'A → c | cA′.', 'A′ → a | b | aA′ | bA′.'],
      answer: 'A → c | cA′; A′ → a | b | aA′ | bA′ (language c(a + b)*). Both are already in GNF.',
      verify: 'A ⇒ Aa ⇒ Aba ⇒ cba before; after: A ⇒ cA′ ⇒ cbA′ ⇒ cba ✓.' },
    { t: 'example', n: '5.2', level: 2, title: 'A small grammar to GNF by substitution',
      engine: { fn: 'cfgNormalForm', args: ['S -> aAB | bB\nA -> aA | b\nB -> b'], expect: { isGNF: true, isCNF: false } },
      problem: 'Convert S → AB, A → aA | b, B → b to GNF.',
      steps: ['A and B already start with terminals: A → aA | b, B → b are in GNF.', 'S → AB starts with A: substitute A’s rules: **S → aAB | bB**.', 'Result: **S → aAB | bB, A → aA | b, B → b**.'],
      answer: 'S → aAB | bB; A → aA | b; B → b.', verify: 'The GNF checker accepts it; string abb needs 3 steps: S ⇒ aAB ⇒ abB ⇒ abb ✓ (n = 3).' },
    { t: 'table', title: 'CNF vs GNF', head: ['Point', 'CNF', 'GNF'], rows: [['Rule shapes', 'A → BC, A → a', 'A → aα (α only variables)'], ['Steps for length n', '2n − 1', 'n'], ['Parse tree', 'binary', 'each step adds one leaf at the left end'], ['Main use', 'CYK, pumping lemma proofs', 'PDA without ε-moves on input, top-down parsing'], ['Left recursion', 'allowed', 'not possible']] },
    { t: 'check', id: 't5c', q: { type: 'mcq', q: 'In GNF, every production’s right side begins with:', options: ['a variable', 'a terminal', 'ε', 'two variables'], answer: 1, explain: 'A → aα.' } }
  ] },
  /* ------------------------------------------------------------ 6 */
  { id: 't6', title: '6. Pumping lemma and closure properties of CFLs', level: 3, blocks: [
    { t: 'p', text: '**Pumping lemma for context-free languages**: if L is context-free, there is a number p (the pumping length) such that every string s ∈ L with |s| ≥ p can be split as **s = uvxyz** with (1) **|vy| ≥ 1**, (2) **|vxy| ≤ p**, and (3) **uvⁱxyⁱz ∈ L for every i ≥ 0**. The reason: a long enough string has a tall parse tree, some variable repeats on one path, and the part between the two copies can be repeated or removed. Like the regular pumping lemma, it is used to prove that a language is **not** context-free.' },
    { t: 'example', n: '6.1', level: 3, title: 'aⁿbⁿcⁿ is not context-free',
      problem: 'Prove that L = {aⁿbⁿcⁿ : n ≥ 0} is not a CFL.',
      steps: ['Assume L is a CFL with pumping length p. Take s = aᵖbᵖcᵖ ∈ L.', 'Any split s = uvxyz has |vxy| ≤ p, so vxy cannot contain both a’s and c’s (they are p + 1 positions apart or more).', 'Case 1: v and y each contain only one kind of letter. Pumping up (i = 2) increases at most two of the three counts, so the counts become unequal.', 'Case 2: v or y contains two kinds of letter (like ab). Then uv²xy²z has letters out of order (…ab ab…).', 'In every case uv²xy²z ∉ L — contradiction. So **L is not context-free**.'],
      answer: 'aⁿbⁿcⁿ is not a CFL (it is context-sensitive).', verify: 'A PDA has one stack: it can match a’s with b’s but then has nothing left to compare the c’s with ✓.' },
    { t: 'table', title: 'Closure properties', head: ['Operation', 'Regular', 'CFL', 'DCFL', 'Recursive', 'RE'], rows: [['Union', 'yes', 'yes', 'no', 'yes', 'yes'], ['Concatenation', 'yes', 'yes', 'no', 'yes', 'yes'], ['Kleene star', 'yes', 'yes', 'no', 'yes', 'yes'], ['Intersection', 'yes', '**no**', 'no', 'yes', 'yes'], ['Complement', 'yes', '**no**', '**yes**', 'yes', '**no**'], ['Intersection with a regular language', 'yes', 'yes', 'yes', 'yes', 'yes'], ['Reversal', 'yes', 'yes', 'no', 'yes', 'yes']] },
    { t: 'p', text: '**Why CFLs are not closed under intersection**: L₁ = {aⁿbⁿcᵐ} and L₂ = {aᵐbⁿcⁿ} are both context-free, but L₁ ∩ L₂ = {aⁿbⁿcⁿ}, which is not. Since union is closed, De Morgan’s law (A ∩ B = complement of (Ā ∪ B̄)) shows that complement cannot be closed either. **Deterministic** CFLs are closed under complement (swap final and non-final states, with care) but not under union.' },
    { t: 'example', n: '6.2', level: 1, title: 'Using closure facts quickly',
      engine: { fn: 'langClosure', args: ['cfl', 'intersection'], expect: { closed: false } },
      problem: 'L₁ and L₂ are context-free. Which of these must be context-free: L₁ ∪ L₂, L₁ ∩ L₂, L₁*, L₁ ∩ R (R regular), complement of L₁?',
      steps: ['Union, star: **always CFL**.', 'L₁ ∩ R with R regular: **always CFL** (run the PDA and the DFA together).', 'L₁ ∩ L₂ and the complement of L₁: **not necessarily** (example above).'],
      answer: 'Must be CFL: L₁ ∪ L₂, L₁*, L₁ ∩ R. Not necessarily: L₁ ∩ L₂, complement of L₁.', verify: 'Matches the closure table ✓.' },
    { t: 'check', id: 't6c', q: { type: 'mcq', q: 'Context-free languages are NOT closed under:', options: ['union', 'concatenation', 'Kleene star', 'intersection'], answer: 3, explain: '{aⁿbⁿcᵐ} ∩ {aᵐbⁿcⁿ} = {aⁿbⁿcⁿ}.' } }
  ] },
  /* ------------------------------------------------------------ 7 */
  { id: 't7', title: '7. Pushdown automata in detail', level: 3, blocks: [
    { t: 'p', text: 'A **pushdown automaton (PDA)** is a 7-tuple **(Q, Σ, Γ, δ, q₀, Z₀, F)**: states, input alphabet, **stack alphabet** Γ, transition function δ, start state, **initial stack symbol** Z₀, and final states. A move depends on the current state, the next input symbol (or ε, reading nothing) and the **top of the stack**; it changes state and replaces the top symbol by a string (pop = replace by ε, push = replace X by YX). We write a move as δ(q, a, X) ∋ (p, γ).' },
    { t: 'p', text: 'A snapshot of a PDA is an **instantaneous description (ID)** (q, w, γ): current state, the input still to read, and the stack (top on the left). A PDA can accept **by final state** (input finished in a state of F) or **by empty stack** (input finished and the stack empty); both kinds accept exactly the context-free languages. **Theorem**: a language is context-free if and only if some (non-deterministic) PDA accepts it — a CFG can be turned into a PDA (expand variables on the stack) and back.' },
    { t: 'example', n: '7.1', level: 2, title: 'A PDA for aⁿbⁿ (n ≥ 1) with a full trace',
      engine: { fn: 'pda', args: [PDA, 'aabb'], expect: { accepted: true, moves: 5 } },
      problem: 'Moves: δ(q0, a, Z) = (q0, AZ), δ(q0, a, A) = (q0, AA), δ(q0, b, A) = (q1, ε), δ(q1, b, A) = (q1, ε), δ(q1, ε, Z) = (qf, Z); final state qf. Trace aabb.',
      steps: ['(q0, aabb, Z) ⊢ (q0, abb, AZ) — push A for the first a.', '⊢ (q0, bb, AAZ) — push A for the second a.', '⊢ (q1, b, AZ) — first b pops an A.', '⊢ (q1, ε, Z) — second b pops the last A.', '⊢ (qf, ε, Z) — Z is on top and input is finished: move to qf. **Accepted** in 5 moves.'],
      answer: 'aabb is accepted: (q0, aabb, Z) ⊢* (qf, ε, Z).', verify: 'For aab the stack still holds A when input ends, and for abb a b finds Z on top — both rejected ✓.' },
    { t: 'example', n: '7.2', level: 2, title: 'Rejected strings',
      engine: { fn: 'pda', args: [PDA, 'aab'], expect: { accepted: false } },
      problem: 'Trace the same PDA on aab and on abb.',
      steps: ['aab: (q0, aab, Z) ⊢ (q0, ab, AZ) ⊢ (q0, b, AAZ) ⊢ (q1, ε, AZ). No move from q1 with A on top and no input: **stuck, rejected**.', 'abb: (q0, abb, Z) ⊢ (q0, bb, AZ) ⊢ (q1, b, Z). No move reads b with Z on top: **rejected** (the ε-move to qf leaves input unread).'],
      answer: 'Both rejected.', verify: 'Number of pushes must equal number of pops ✓.' },
    { t: 'p', text: 'A **deterministic PDA (DPDA)** never has a choice: for each (state, input or ε, top) at most one move, and no ε-move where an input move is also possible. DPDAs accept the **deterministic CFLs**, a proper subset of CFLs. {wcwᴿ} (a palindrome with a centre marker c) is deterministic — push until c, then pop and compare. {wwᴿ} (even palindromes, no marker) needs a **guess** of the middle, so no DPDA accepts it. Unlike finite automata, **NPDA are strictly more powerful than DPDA**. Programming-language parsers (LR parsers) are essentially DPDAs.' },
    { t: 'example', n: '7.3', level: 2, title: 'A deterministic PDA for wcwᴿ',
      engine: { fn: 'pda', args: [WCW, 'abcba'], expect: { accepted: true, moves: 6 } },
      problem: 'A PDA pushes every a or b it reads in state q0, moves to q1 on c, then pops when the input matches the top, and moves to qf when Z reappears. Trace abcba.',
      steps: ['(q0, abcba, Z) ⊢ (q0, bcba, aZ) ⊢ (q0, cba, baZ).', 'Read c: ⊢ (q1, ba, baZ).', 'b matches top b: ⊢ (q1, a, aZ); a matches top a: ⊢ (q1, ε, Z).', '⊢ (qf, ε, Z): **accepted** in 6 moves.'],
      answer: 'Accepted; at every step there was only one possible move.', verify: 'abcab fails at the first pop (a read, b on top) ✓.' },
    { t: 'check', id: 't7c', q: { type: 'mcq', q: 'Which statement is TRUE?', options: ['DPDA and NPDA accept the same languages', 'NPDA accept more languages than DPDA', 'DPDA accept more languages than NPDA', 'PDAs accept only regular languages'], answer: 1, explain: 'Even palindromes need non-determinism.' } }
  ] },
  /* ------------------------------------------------------------ 8 */
  { id: 't8', title: '8. Turing machines: definition, design and traces', level: 3, blocks: [
    { t: 'p', text: 'A **Turing machine (TM)** (Alan Turing, 1936) is a 7-tuple **(Q, Σ, Γ, δ, q₀, q_accept, q_reject)**: states, input alphabet, tape alphabet Γ (which contains Σ and the **blank** _), the transition function **δ : Q × Γ → Q × Γ × {L, R}**, the start state and two halting states. The machine has an unlimited tape, a head that reads one cell, writes a symbol, and moves left or right, and a finite control. Unlike a PDA it can **read its storage in any order and overwrite its input**.' },
    { t: 'svg', title: 'Parts of a Turing machine', svg: tmSvg, caption: 'One step: read the cell, then by the rule write a symbol, change state and move one cell.' },
    { t: 'p', text: 'A **configuration** is written u q v: the tape left of the head is u, the state is q, and the head is on the first symbol of v. On an input a TM can **accept** (reach q_accept), **reject** (reach q_reject, or have no rule to apply — in this chapter that counts as rejecting) or **loop** (run forever). That third possibility is what makes Turing machines different from every machine before them, and it is the root of undecidability.' },
    { t: 'example', n: '8.1', level: 2, title: 'Binary increment',
      engine: { fn: 'tm', args: [INC, '1011'], expect: { accepted: true, tape: '1100', steps: 8 } },
      problem: 'Design a TM that adds 1 to a binary number, and trace it on 1011.',
      recognise: 'Go to the right end, then move left turning 1s into 0s (the carry) until a 0 or a blank becomes 1.',
      steps: ['Rules: q0 moves right over 0 and 1; at the blank go to q1 and step left. q1: 1 → write 0, move L (carry); 0 → write 1, accept; blank → write 1, accept.', 'Trace: [q0]1011 → 1[q0]011 → 10[q0]11 → 101[q0]1 → 1011[q0]_ (4 moves right).', '→ 101[q1]1 → 10[q1]10 → 1[q1]000 (two 1s become 0s).', '→ 1[qa]100 (the 0 becomes 1). **Tape 1100**, 8 steps.'],
      answer: '1011 + 1 = 1100 (11 + 1 = 12) in 8 steps.', verify: 'For 111 the carry runs off the left end and the blank becomes 1: tape 1000 ✓.' },
    { t: 'example', n: '8.2', level: 3, title: 'A TM for {aⁿbⁿ : n ≥ 1}',
      engine: { fn: 'tm', args: [ANBN, 'aabb'], expect: { accepted: true, steps: 13 } },
      problem: 'Design a TM that accepts aⁿbⁿ by crossing off matching letters, and trace aabb.',
      steps: ['q0: mark the leftmost a as X, go to q1. q1: move right over a and Y; mark the first b as Y, go to q2. q2: move left back to the X, step right into q0.', 'When q0 sees Y (no a left), go to q3: move right over Ys; at the blank **accept**.', 'aabb: X a b b → X a Y b → (back) → X X Y b → X X Y Y → q3 checks only Ys remain → accept.', 'Counting moves gives **13 steps**.'],
      answer: 'aabb is accepted in 13 steps; aab (an a without a b) and abab (an a after Y) get stuck and are rejected.',
      verify: 'The same machine is a decider: it halts on every input, because each pass marks one a and one b or stops ✓.' },
    { t: 'example', n: '8.3', level: 2, title: 'The same TM rejecting a string',
      engine: { fn: 'tm', args: [ANBN, 'aab'], expect: { accepted: false, state: 'q1' } },
      problem: 'Trace the aⁿbⁿ machine on aab.',
      steps: ['First pass: X a b → X a Y; back to X; q0 reads a → X X Y.', 'q1 moves right over Y and reaches the blank. There is no rule for (q1, _), so the machine **halts and rejects** in state q1.'],
      answer: 'Rejected: the second a has no b to match.', verify: 'Rejection by “no rule” is how this chapter’s simulator, and many books, treat a missing transition ✓.' },
    { t: 'check', id: 't8c', q: { type: 'mcq', q: 'A Turing machine differs from a PDA mainly because it can:', options: ['use a stack', 'read and write anywhere on an unlimited tape', 'use ε-moves', 'have final states'], answer: 1, explain: 'Random access to unlimited read-write storage.' } }
  ] },
  /* ------------------------------------------------------------ 9 */
  { id: 't9', title: '9. Variants of Turing machines and the Church–Turing thesis', level: 2, blocks: [
    { t: 'p', text: 'Many changes to the basic machine do **not** change what it can compute — only how fast. This robustness is strong evidence that the Turing machine captures “computation” itself.' },
    { t: 'table', head: ['Variant', 'What changes', 'Power compared with the basic TM'], rows: [
      ['Multi-tape TM', 'k tapes with k heads', 'same (simulated with at most a square slowdown)'],
      ['Non-deterministic TM', 'several possible moves', 'same languages (simulated by breadth-first search; maybe exponential time)'],
      ['Two-way infinite tape', 'tape unlimited in both directions', 'same'],
      ['Stay option', 'head may stay (S)', 'same'],
      ['Enumerator', 'prints strings instead of accepting', 'enumerates exactly the RE languages'],
      ['Universal TM (UTM)', 'takes ⟨M, w⟩ and simulates M on w', 'the idea of a stored-program computer'],
      ['Linear bounded automaton (LBA)', 'tape limited to the input length', 'weaker: accepts exactly the context-sensitive languages'],
      ['TM with two stacks / counter machine with two counters', 'other storage', 'same as a TM'],
      ['PDA (one stack)', 'only one stack', 'weaker: context-free languages']] },
    { t: 'p', text: '**Church–Turing thesis**: every function that can be computed by an effective step-by-step method (an algorithm) can be computed by a Turing machine. It is called a thesis, not a theorem, because “algorithm” is an informal idea; but every model proposed — Church’s λ-calculus (1936), Post systems, register machines, modern programming languages — computes exactly the same functions. So when we prove that **no Turing machine** can solve a problem, we have shown that **no computer program in any language** can solve it.' },
    { t: 'p', text: 'The **universal Turing machine** U (Turing, 1936) takes as input an encoding ⟨M, w⟩ of any machine M and input w, and simulates M on w. It accepts if M accepts and loops if M loops. This is the theoretical basis of the stored-program computer: one fixed machine that runs any program given as data. It also makes self-reference possible: a machine can be given its own description as input, which is the key step in the halting proof.' },
    { t: 'callout', kind: 'analogy', text: 'A universal TM is like your laptop: one machine, but by loading a different program (the description of M) it behaves like a calculator, a browser or a game.' },
    { t: 'hinglish', text: 'Church–Turing thesis: jo bhi kaam algorithm se ho sakta hai, woh Turing machine se bhi ho sakta hai. Multi-tape, non-deterministic — sab ki power basic TM jitni hi hai, bas speed alag hai. LBA aur PDA kam powerful hain.' },
    { t: 'check', id: 't9c', q: { type: 'mcq', q: 'A non-deterministic Turing machine, compared with a deterministic one, accepts:', options: ['more languages', 'fewer languages', 'exactly the same languages', 'only regular languages'], answer: 2, explain: 'A deterministic TM can simulate it by trying all branches.' } }
  ] },
  /* ------------------------------------------------------------ 10 */
  { id: 't10', title: '10. Recursive vs recursively enumerable languages', level: 3, blocks: [
    { t: 'p', text: 'Because a TM may loop, there are two levels of “a machine for L”. A language is **recursively enumerable (RE)**, also called **Turing-recognisable** or **semi-decidable**, if some TM **accepts every string in L** — on strings not in L it may reject or run forever. A language is **recursive**, also called **decidable**, if some TM accepts every string in L **and rejects every string not in L**, always halting. Such a machine is a **decider**. Every recursive language is RE, but not the other way round.' },
    { t: 'svg', title: 'Where the classes sit', svg: classSvg, caption: 'The halting language is RE but not recursive; its complement is not even RE.' },
    { t: 'table', head: ['Point', 'Recursive (decidable)', 'Recursively enumerable (recognisable)'], rows: [['Machine', 'TM that halts on every input (decider)', 'TM that halts and accepts on every string in L'], ['On strings not in L', 'halts and rejects', 'rejects or loops forever'], ['Grammar', '—', 'unrestricted (Type 0) grammar'], ['Closed under complement', '**yes** (swap accept and reject)', '**no**'], ['Closed under union, intersection', 'yes', 'yes'], ['Example', 'aⁿbⁿcⁿ, “is this number prime?”, every CFL', 'A_TM = {⟨M, w⟩ : M accepts w}, HALT']] },
    { t: 'p', text: '**Key theorem**: L is recursive **if and only if** both L and its complement L̄ are RE. Proof idea: run a recogniser for L and a recogniser for L̄ **side by side**, one step each in turn. Every string is in exactly one of them, so one of the two machines must accept, and then we know the answer and halt. Two consequences: (1) if L is RE but not recursive, then L̄ is **not RE**; (2) to show a language is not RE, show its complement is RE but not recursive.' },
    { t: 'example', n: '10.1', level: 2, title: 'Applying the theorem',
      problem: 'A_TM = {⟨M, w⟩ : M accepts w} is RE but not recursive (topic 11). What can you say about its complement Ā_TM?',
      steps: ['A_TM is RE: the universal machine U accepts ⟨M, w⟩ whenever M accepts w.', 'If Ā_TM were also RE, the theorem would make A_TM recursive — but it is not.', 'So **Ā_TM is not RE**: no TM can even list all pairs where M does not accept w.'],
      answer: 'Ā_TM is not recursively enumerable.', verify: 'This gives a concrete language outside the outer box of the diagram ✓.' },
    { t: 'p', text: '**Why must non-RE languages exist at all?** Counting: every TM has a finite description, so TMs can be listed 1st, 2nd, 3rd … — there are **countably many**. But the languages over {0, 1} are all subsets of an infinite set, and there are **uncountably many** of them (Cantor’s diagonal argument). So most languages have no TM at all. The halting problem shows a specific, useful one.' },
    { t: 'example', n: '10.2', level: 1, title: 'How many strings are there to list?',
      problem: 'Strings over {0, 1} are listed in order ε, 0, 1, 00, 01, 10, 11, 000, … How many strings of length at most 3 are there, and in what position is 101?',
      steps: ['Length 0: 1; length 1: 2; length 2: 4; length 3: 8. Total = 1 + 2 + 4 + 8 = **15** (= 2⁴ − 1).', 'Before length 3 there are 1 + 2 + 4 = 7 strings. Among length-3 strings, 101 is binary 5, so it is 6th (000 is 1st).', 'Position = 7 + 6 = **13th**.'],
      answer: '15 strings; 101 is the 13th.', verify: 'This standard ordering is how a diagonal proof lists all inputs; there is a 1st, 2nd, 3rd … string, so the set is countable ✓.' },
    { t: 'check', id: 't10c', q: { type: 'mcq', q: 'If both L and its complement are recursively enumerable, then L is:', options: ['regular', 'context-free', 'recursive', 'not RE'], answer: 2, explain: 'Run both recognisers in parallel; one must accept.' } }
  ] },
  /* ------------------------------------------------------------ 11 */
  { id: 't11', title: '11. The halting problem', level: 3, blocks: [
    { t: 'p', text: 'The **halting problem** asks: given a program (a Turing machine M) and an input w, will M halt on w? As a language: **HALT = {⟨M, w⟩ : M halts on w}**. The closely related **acceptance problem** is A_TM = {⟨M, w⟩ : M accepts w}. Turing proved in 1936 that **no algorithm can decide the halting problem**: there is no TM that halts on every ⟨M, w⟩ and answers correctly whether M halts on w.' },
    { t: 'p', text: 'Both problems are **semi-decidable** (RE): simulate M on w with a universal machine, and if it halts (or accepts), say yes. The trouble is only with “no” answers: if M is still running after a million steps, we cannot tell whether it will stop at step two million or never.' },
    { t: 'svg', title: 'The diagonal proof', svg: haltSvg, caption: 'Feeding D its own description makes any answer of H wrong.' },
    { t: 'steps', title: 'Proof that HALT is undecidable (by contradiction)', items: ['Assume a decider H exists: H(⟨P⟩, x) halts and says “halts” if program P halts on x, and “loops” otherwise.', 'Build a new program D. On input ⟨P⟩, D runs H(⟨P⟩, ⟨P⟩) — it asks whether P halts when given its own description.', 'If H says “halts”, D deliberately loops forever. If H says “loops”, D halts at once.', 'Run D on its own description ⟨D⟩. If D halts on ⟨D⟩, then H said “loops”, so D should loop. If D loops on ⟨D⟩, then H said “halts”, so D should halt.', 'Either way D contradicts itself, so the assumption is false: **no such H exists**.'] },
    { t: 'p', text: 'The proof is a **diagonal argument**, the same idea Cantor used to show the real numbers are uncountable: list all machines down the side and all inputs (their descriptions) across the top; D is built to differ from every machine on the diagonal entry, so D cannot be anywhere in the list — yet D would be a machine if H existed.' },
    { t: 'callout', kind: 'example', text: 'In practice: a compiler cannot warn you about every infinite loop, an antivirus cannot decide for every program whether it is harmful, and no tool can always decide whether two programs do the same thing. Tools still find many cases — they just cannot be right on all programs. This is why testing remains necessary.' },
    { t: 'callout', kind: 'trap', text: 'Undecidable does not mean “we cannot tell for this program”. For a particular program we often can. It means no single algorithm gives the correct answer for every program and input.' },
    { t: 'hinglish', text: 'Halting problem: koi bhi ek algorithm har program aur input ke liye yeh nahi bata sakta ki program rukega ya hamesha chalta rahega. Proof: maan lo H hai, to D banao jo H ka ulta kare, aur D ko khud par chalao — dono taraf contradiction.' },
    { t: 'check', id: 't11c', q: { type: 'mcq', q: 'The halting problem is:', options: ['decidable', 'undecidable but recursively enumerable', 'not recursively enumerable', 'regular'], answer: 1, explain: 'Simulate and wait gives the “yes” cases.' } }
  ] },
  /* ------------------------------------------------------------ 12 */
  { id: 't12', title: '12. Reductions, Rice’s theorem and the Post correspondence problem', level: 3, blocks: [
    { t: 'p', text: 'To prove a new problem B undecidable we **reduce** a known undecidable problem A to it: we show that a decider for B could be used to build a decider for A. Since A has no decider, B cannot have one either. Notation: **A ≤ B** (“A reduces to B”). Direction matters: reduce **from** the known hard problem **to** the new one.' },
    { t: 'example', n: '12.1', level: 3, title: 'Emptiness of a TM’s language is undecidable',
      problem: 'Show that E_TM = {⟨M⟩ : L(M) = ∅} is undecidable, using A_TM.',
      steps: ['Suppose R decides E_TM. We build a decider for A_TM.', 'Given ⟨M, w⟩, construct M₁: “on input x, if x ≠ w reject; if x = w, run M on w and accept if M accepts.”', 'L(M₁) is {w} if M accepts w, and ∅ otherwise.', 'Run R on ⟨M₁⟩. If R says empty, answer “M does not accept w”; otherwise answer “accepts”.', 'That would decide A_TM, which is impossible — so **E_TM is undecidable**.'],
      answer: 'E_TM is undecidable.', verify: 'The reduction goes from A_TM (known undecidable) to E_TM ✓.' },
    { t: 'p', text: '**Rice’s theorem** (1953) generalises this: **every non-trivial property of the language recognised by a TM is undecidable**. “Non-trivial” means some TMs’ languages have it and some do not; “property of the language” means it depends only on L(M), not on the machine’s states or running time. So these are all undecidable: Is L(M) empty? finite? regular? context-free? does it contain 101? Not covered by Rice: “does M have 10 states?” (a property of the machine) — decidable.' },
    { t: 'p', text: 'The **Post correspondence problem (PCP)** (Emil Post, 1946) involves no machines. Given a set of tiles, each with a string on top and a string on the bottom, is there a sequence of tiles (repeats allowed) whose top strings joined equal the bottom strings joined? PCP is **undecidable**, and because it is about strings it is the usual starting point for proving grammar questions undecidable — for example **whether a CFG is ambiguous**, or **whether two CFGs generate the same language**.' },
    { t: 'example', n: '12.2', level: 2, title: 'Checking a PCP solution',
      engine: { fn: 'pcp', args: [[['a', 'baa'], ['ab', 'aa'], ['bba', 'bb']], [3, 2, 3, 1]], expect: { top: 'bbaabbbaa', bottom: 'bbaabbbaa', match: true } },
      problem: 'Tiles: 1 = a / baa, 2 = ab / aa, 3 = bba / bb. Check the sequence 3, 2, 3, 1.',
      steps: ['Top: bba + ab + bba + a = **bbaabbbaa**.', 'Bottom: bb + aa + bb + baa = **bbaabbbaa**.', 'They are equal, so **3, 2, 3, 1 is a solution**.'],
      answer: 'Yes, it is a match: bbaabbbaa on both rows.', verify: 'Checking a proposed solution is easy; what is undecidable is whether any solution exists for every possible tile set ✓.' },
    { t: 'example', n: '12.3', level: 2, title: 'Finding a short solution by reasoning from the left',
      engine: { fn: 'pcp', args: [[['ab', 'a'], ['b', 'bb']], [1, 2]], expect: { top: 'abb', bottom: 'abb', match: true } },
      problem: 'Tiles: 1 = ab / a, 2 = b / bb. Find a solution.',
      recognise: 'Both rows must start with the same letter, so look at which tile can come first, then what the shorter row still needs.',
      steps: ['Start with tile 1: top ab, bottom a. The bottom is behind by one letter and must continue with b.', 'Tile 2 has bottom bb, which starts with b. Add it: top ab + b = **abb**, bottom a + bb = **abb**.', 'The rows are equal, so **1, 2 is a solution**.'],
      answer: 'The sequence 1, 2 gives abb on both rows.', verify: 'Starting with tile 2 also works for one step (b / bb), but then the top is behind by b and no tile’s top starts with b except tile 2, which keeps the top behind for ever ✓.' },
    { t: 'example', n: '12.4', level: 2, title: 'A PCP instance with no solution',
      engine: { fn: 'pcp', args: [[['aab', 'aa'], ['ba', 'b']], [1, 2]], expect: { top: 'aabba', bottom: 'aab', match: false } },
      problem: 'Tiles: 1 = aab / aa, 2 = ba / b. Show that no sequence is a solution.',
      steps: ['In every tile the top string is exactly one letter longer than the bottom string.', 'So for a sequence of k tiles the top row is k letters longer than the bottom row.', 'Two strings of different lengths cannot be equal, so **no sequence works**. For example 1, 2 gives aabba above and aab below.'],
      answer: 'No solution: the top row is always longer.', verify: 'A length argument like this settles some instances; the undecidability of PCP says no method settles every instance ✓.' },
    { t: 'callout', kind: 'tip', text: 'Exam pattern: “Which of these is undecidable?” Look for questions about what a TM or a CFG generates in general (equivalence, ambiguity, emptiness of TM language, halting). Questions about one fixed string and a DFA, PDA or CFG (membership) are decidable.' },
    { t: 'check', id: 't12c', q: { type: 'mcq', q: 'Rice’s theorem says that every non-trivial property of ___ is undecidable.', options: ['regular languages', 'the language recognised by a Turing machine', 'finite automata', 'the number of states of a TM'], answer: 1, explain: 'Properties of L(M), not of the machine’s structure.' } }
  ] },
  /* ------------------------------------------------------------ 13 */
  { id: 't13', title: '13. What can be decided: a summary table', level: 2, blocks: [
    { t: 'p', text: 'The table below is the most useful single page for exam questions on decidability. “D” = decidable (an algorithm always answers), “U” = undecidable.' },
    { t: 'table', title: 'Decision problems for each class', head: ['Question', 'Regular (DFA)', 'CFL (CFG/PDA)', 'CSL (LBA)', 'Recursive', 'RE (TM)'], rows: [
      ['Membership: is w ∈ L?', 'D', 'D (CYK)', 'D', 'D', '**U**'],
      ['Emptiness: is L = ∅?', 'D', 'D', '**U**', '**U**', '**U**'],
      ['Finiteness: is L finite?', 'D', 'D', 'U', 'U', 'U'],
      ['Equality: L₁ = L₂?', 'D', '**U**', 'U', 'U', 'U'],
      ['Is L = Σ* (everything)?', 'D', '**U**', 'U', 'U', 'U'],
      ['Is L₁ ⊆ L₂?', 'D', 'U', 'U', 'U', 'U'],
      ['Is L₁ ∩ L₂ = ∅?', 'D', 'U', 'U', 'U', 'U'],
      ['Is the grammar ambiguous?', '—', '**U**', '—', '—', '—'],
      ['Is L regular?', 'trivially D', 'U', 'U', 'U', 'U']] },
    { t: 'p', text: 'How the decidable CFL questions are decided: **membership** by CYK (topic 4); **emptiness** by checking whether S is generating (topic 2); **finiteness** by converting to CNF, removing useless symbols and checking the “uses” graph of variables for a cycle (a cycle means some variable can repeat, so strings can be pumped forever). For regular languages everything above is decidable because DFAs can be minimised and compared.' },
    { t: 'example', n: '13.1', level: 2, title: 'Is a CFL empty?',
      engine: { fn: 'cfgAnalyse', args: ['S -> AB\nA -> aA\nB -> b'], expect: { generating: ['B'], useless: ['A', 'B', 'S'] } },
      problem: 'Decide whether S → AB, A → aA, B → b generates any string.',
      steps: ['Generating: B → b, so B. A → aA always keeps A, so A is not generating.', 'S → AB needs A, so **S is not generating**.', 'The start variable does not generate any terminal string: **L(G) = ∅**. (After S is removed, B is unreachable too, so every symbol is useless.)'],
      answer: 'The language is empty.', verify: 'Every derivation keeps an A forever: S ⇒ AB ⇒ aAB ⇒ aaAB … ✓.' },
    { t: 'check', id: 't13c', q: { type: 'mcq', q: 'Which question is decidable for context-free grammars?', options: ['Do two CFGs generate the same language?', 'Is a CFG ambiguous?', 'Is a given string generated by a CFG?', 'Is L(G) = Σ*?'], answer: 2, explain: 'Membership is decided by CYK.' } }
  ] },
  /* ------------------------------------------------------------ 14 */
  { id: 't14', title: '14. Exam facts, traps and method summary', level: 2, blocks: [
    { t: 'table', title: 'Quick facts', head: ['Topic', 'Fact'], rows: [
      ['CFG', '(V, T, P, S); one variable on every left side'], ['Simplification order', 'ε-rules → unit rules → useless (non-generating, then unreachable)'],
      ['CNF', 'A → BC or A → a (S → ε allowed at the start); 2n − 1 steps'], ['GNF', 'A → aα, α ∈ V*; n steps; no left recursion'],
      ['CYK', 'needs CNF; O(n³); accept if S in the top cell'], ['CFL pumping', 'uvxyz, |vy| ≥ 1, |vxy| ≤ p'],
      ['CFL closure', 'yes: ∪, ·, *, reversal, ∩ regular; no: ∩, complement'], ['PDA', '7-tuple; accept by final state or empty stack; NPDA stronger than DPDA'],
      ['TM', '7-tuple; δ: Q × Γ → Q × Γ × {L, R}; may loop'], ['Church–Turing thesis', 'algorithm = Turing machine'],
      ['LBA', 'context-sensitive languages'], ['Recursive', 'decider halts on all inputs; closed under complement'],
      ['RE', 'recogniser; not closed under complement'], ['L recursive ⇔', 'L and L̄ both RE'],
      ['Halting problem', 'RE but undecidable (Turing, 1936); complement not RE'], ['Rice’s theorem', 'non-trivial properties of L(M) undecidable'],
      ['PCP', 'undecidable; used for CFG ambiguity and equivalence'], ['CFG decidable', 'membership, emptiness, finiteness']] },
    { t: 'callout', kind: 'trap', text: 'Five traps: (1) NPDA ≠ DPDA in power, but NTM = DTM and NFA = DFA; (2) CFLs are closed under intersection with a regular language, not with another CFL; (3) RE languages are closed under intersection but not complement; (4) membership is decidable for CFLs but not for RE languages; (5) “undecidable” is about every input, not one program.' },
    { t: 'steps', title: 'Method summary', items: ['Nullable: start from A → ε, spread up until no change.', 'Convert to CNF: START, DEL, UNIT, TERM, BIN.', 'CYK: fill lengths 1 to n; accept if S is in the top cell.', 'Left recursion: A → β | βA′, A′ → α | αA′.', 'Not a CFL: pump s = aᵖbᵖcᵖ-style strings; check every way vxy can fall.', 'PDA trace: write IDs (state, remaining input, stack) one move at a time.', 'TM trace: write configurations u q v; stop at accept, reject or no rule.', 'Undecidability: reduce from A_TM or HALT (or PCP for grammars), or apply Rice’s theorem.'] },
    { t: 'hinglish', text: 'Yaad rakho: CNF = do variable ya ek terminal, 2n − 1 steps. GNF = pehle terminal, n steps. Recursive = hamesha rukne wali TM; RE = “haan” par rukti hai, “nahi” par atak sakti hai. Halting problem undecidable hai par RE hai.' },
    { t: 'lab', lab: 'toc', name: 'Grammar, PDA and Turing machine lab', text: 'Type your own grammar, PDA or Turing machine: check nullable and useless symbols, CNF and GNF form, run CYK, trace a PDA and a TM step by step, and test a PCP sequence.' }
  ] }
  ],
  exam: {
    prelims: ['CFG definition, derivations, parse trees, ambiguity', 'Nullable, unit, useless symbols and their removal order', 'Chomsky normal form: shape, conversion steps, 2n − 1 steps', 'CYK algorithm', 'Greibach normal form, left recursion, n steps', 'Pumping lemma for CFLs; aⁿbⁿcⁿ', 'Closure properties of regular, CFL, DCFL, recursive and RE languages', 'PDA 7-tuple, IDs, acceptance modes, DPDA vs NPDA', 'TM 7-tuple, configurations, design and traces', 'TM variants, universal TM, LBA, Church–Turing thesis', 'Recursive vs RE languages; L recursive iff L and L̄ RE', 'Halting problem and its proof', 'Reductions, Rice’s theorem, PCP', 'Decidability table'],
    mains: [], pyqIds: [],
    note: 'No previous-year question text on this topic is available in this project’s verified sources, so none is shown as a PYQ. Theory of Computation is a full unit of the STET Computer Science syllabus (as reported; see the Official syllabus register).'
  },
  summary: {
    points: ['A CFG is (V, T, P, S) with one variable on each left side; ambiguity = two parse trees for one string.', 'Simplify in order: remove ε-rules, then unit rules, then useless symbols (non-generating first).', 'CNF: A → BC or A → a; every CFL has a CNF grammar; derivation of length n takes 2n − 1 steps.', 'Conversion to CNF: START, DEL, UNIT, TERM, BIN.', 'CYK decides membership for a CNF grammar in O(n³) using a triangular table.', 'GNF: A → aα; n steps for length n; needs left recursion removed.', 'CFL pumping lemma (uvxyz) proves aⁿbⁿcⁿ is not context-free.', 'CFLs: closed under union, concatenation, star, reversal and intersection with regular; not under intersection or complement.', 'PDA = finite control + stack; CFL ⇔ PDA; NPDA strictly stronger than DPDA.', 'TM = finite control + unlimited read-write tape; can accept, reject or loop.', 'Multi-tape and non-deterministic TMs have the same power; LBA = context-sensitive; Church–Turing thesis.', 'Recursive = decidable (decider halts always); RE = recognisable; L recursive iff L and L̄ are RE.', 'Halting problem: RE, undecidable (diagonal proof); its complement is not RE.', 'Reductions, Rice’s theorem and PCP give many more undecidable problems (CFG ambiguity, CFG equivalence).', 'For CFLs, membership, emptiness and finiteness are decidable; equality and universality are not.'],
    dates: [['1936', 'Turing: Turing machines and the undecidability of halting; Church: λ-calculus'], ['1946', 'Post correspondence problem'], ['1953', 'Rice’s theorem'], ['1956', 'Chomsky hierarchy'], ['1959', 'Chomsky normal form'], ['1965', 'Greibach normal form'], ['1960s', 'CYK algorithm (Cocke, Younger, Kasami)']],
    terms: [['Nullable', 'variable that can derive ε'], ['Unit production', 'A → B'], ['Useless symbol', 'non-generating or unreachable'], ['CNF', 'A → BC | a'], ['GNF', 'A → aα'], ['ID', 'PDA snapshot (state, input left, stack)'], ['Decider', 'TM that halts on every input'], ['Recogniser', 'TM that accepts exactly L, may loop outside it'], ['Reduction', 'using a solver for B to solve A (A ≤ B)'], ['PCP', 'tile-matching problem, undecidable']],
    memory: ['Simplify: “E-U-U” — Epsilon, Unit, Useless.', 'CNF steps “2n − 1”, GNF steps “n”.', 'CFL closure: “U-C-S yes, I-C no” (union, concatenation, star; intersection, complement).', 'Halting: “simulate says yes, never says no”.']
  },
  formulaSheet: [['CNF steps', '2n − 1 (n terminal + n − 1 binary)'], ['GNF steps', 'n'], ['CYK cells', 'n(n + 1)/2'], ['CYK time', 'O(n³ · |G|)'], ['CNF height', 'string length ≤ 2^(h − 1)'], ['Strings of length ≤ n over {0,1}', '2^(n + 1) − 1'], ['Left recursion', 'A → β | βA′; A′ → α | αA′'], ['Recursive', 'L and L̄ both RE']],
  practice: [
    { id: 'q1', type: 'mcq', difficulty: 'E', q: 'A context-free grammar is a 4-tuple (V, T, P, S). T is the set of:', options: ['variables', 'terminals', 'productions', 'states'], answer: 1, explain: 'T = terminals.', label: 'AI-generated practice' },
    { id: 'q2', type: 'mcq', difficulty: 'E', q: 'A grammar is ambiguous if some string has:', options: ['no derivation', 'two or more parse trees', 'an ε-production', 'a unit production'], answer: 1, explain: 'Two parse trees = two leftmost derivations.', label: 'AI-generated practice' },
    { id: 'q3', type: 'mcq', difficulty: 'M', q: 'In S → AB | a, A → ε | a, B → b, which variables are nullable?', options: ['A only', 'A and B', 'S and A', 'none'], answer: 0, explain: 'B → b only, so S → AB is not nullable.', label: 'AI-generated practice', engine: { fn: 'cfgAnalyse', args: ['S -> AB | a\nA -> ε | a\nB -> b'], expect: { nullable: ['A'] } } },
    { id: 'q4', type: 'mcq', difficulty: 'M', q: 'In S → AB, A → a, B → BB, which symbols are useless?', options: ['A only', 'B only', 'S, A and B', 'none'], answer: 2, explain: 'B never generates a terminal string, so S cannot either; then A is unreachable.', label: 'AI-generated practice', engine: { fn: 'cfgAnalyse', args: ['S -> AB\nA -> a\nB -> BB'], expect: { useless: ['A', 'B', 'S'] } } },
    { id: 'q5', type: 'mcq', difficulty: 'M', q: 'The correct order for simplifying a grammar is:', options: ['useless, unit, ε', 'ε, unit, useless', 'unit, ε, useless', 'any order'], answer: 1, explain: 'Removing ε-rules can create unit rules, and both can create useless symbols.', label: 'AI-generated practice' },
    { id: 'q6', type: 'mcq', difficulty: 'E', q: 'Which rule is NOT allowed in CNF?', options: ['A → BC', 'A → a', 'A → aB', 'S → ε (start, not on any right side)'], answer: 2, explain: 'A terminal followed by a variable is GNF-style, not CNF.', label: 'AI-generated practice', engine: { fn: 'cfgNormalForm', args: ['S -> aB\nB -> b'], expect: { isCNF: false } } },
    { id: 'q7', type: 'mcq', difficulty: 'M', q: 'A string of length 8 derived by a CNF grammar needs how many steps?', options: ['8', '15', '16', '7'], answer: 1, explain: '2 × 8 − 1 = 15.', label: 'AI-generated practice', engine: { fn: 'cnfSteps', args: [8], expect: { cnfSteps: 15 } } },
    { id: 'q8', type: 'mcq', difficulty: 'M', q: 'A string of length 6 derived by a GNF grammar needs how many steps?', options: ['6', '11', '12', '5'], answer: 0, explain: 'One terminal per step.', label: 'AI-generated practice', engine: { fn: 'cnfSteps', args: [6], expect: { gnfSteps: 6 } } },
    { id: 'q9', type: 'mcq', difficulty: 'M', q: 'In converting to CNF, A → BCD is replaced by:', options: ['A → BC, A → D', 'A → BX, X → CD', 'A → B, B → CD', 'A → BCD is already CNF'], answer: 1, explain: 'The BIN step introduces a new variable.', label: 'AI-generated practice' },
    { id: 'q10', type: 'mcq', difficulty: 'E', q: 'The CYK algorithm is an example of:', options: ['greedy method', 'dynamic programming', 'backtracking', 'divide and conquer only'], answer: 1, explain: 'It fills a table of sub-results.', label: 'AI-generated practice' },
    { id: 'q11', type: 'mcq', difficulty: 'H', q: 'With S → AB | BC, A → BA | a, B → CC | b, C → AB | a, the CYK cell for the substring “ab” contains:', options: ['{A, S}', '{S, C}', '{B}', '∅'], answer: 1, explain: 'a → {A, C}, b → {B}; S → AB and C → AB.', label: 'AI-generated practice', engine: { fn: 'cyk', args: [HU, 'ab'], expect: { top: ['C', 'S'] } } },
    { id: 'q12', type: 'mcq', difficulty: 'H', q: 'With the same grammar, is “aa” accepted?', options: ['yes, S is in the top cell', 'no, the top cell is {B}', 'no, the top cell is empty', 'CYK cannot be used'], answer: 1, explain: 'AA, AC, CA, CC → only B → CC.', label: 'AI-generated practice', engine: { fn: 'cyk', args: [HU, 'aa'], expect: { accepted: false, top: ['B'] } } },
    { id: 'q13', type: 'mcq', difficulty: 'E', q: 'In Greibach normal form, the right side of every rule starts with:', options: ['a variable', 'a terminal', 'two variables', 'ε'], answer: 1, explain: 'A → aα.', label: 'AI-generated practice' },
    { id: 'q14', type: 'mcq', difficulty: 'M', q: 'Removing left recursion from A → Aa | b gives:', options: ['A → bA′, A′ → aA′ | ε', 'A → aA | b', 'A → Ab | a', 'A → ab'], answer: 0, explain: 'β = b, α = a (compiler-book form with ε).', label: 'AI-generated practice' },
    { id: 'q15', type: 'mcq', difficulty: 'M', q: 'Which grammar is in GNF?', options: ['S → AB, A → a, B → b', 'S → aAB, A → a, B → b', 'S → Sa | b', 'S → ab | ε'], answer: 1, explain: 'Each right side: terminal then only variables.', label: 'AI-generated practice', engine: { fn: 'cfgNormalForm', args: ['S -> aAB\nA -> a\nB -> b'], expect: { isGNF: true } } },
    { id: 'q16', type: 'mcq', difficulty: 'E', q: 'Which language is NOT context-free?', options: ['aⁿbⁿ', 'palindromes', 'aⁿbⁿcⁿ', 'balanced parentheses'], answer: 2, explain: 'Proved with the CFL pumping lemma.', label: 'AI-generated practice' },
    { id: 'q17', type: 'mcq', difficulty: 'M', q: 'In the CFL pumping lemma s = uvxyz, which condition is required?', options: ['|vy| = 0', '|vxy| ≤ p and |vy| ≥ 1', '|uv| ≤ p', 'x must be empty'], answer: 1, explain: '|uv| ≤ p is the regular-language version.', label: 'AI-generated practice' },
    { id: 'q18', type: 'mcq', difficulty: 'M', q: 'Context-free languages are closed under:', options: ['intersection', 'complement', 'Kleene star', 'difference'], answer: 2, explain: 'Union, concatenation, star are closed.', label: 'AI-generated practice', engine: { fn: 'langClosure', args: ['cfl', 'star'], expect: { closed: true } } },
    { id: 'q19', type: 'mcq', difficulty: 'H', q: 'Deterministic CFLs are closed under:', options: ['union', 'complement', 'concatenation', 'intersection'], answer: 1, explain: 'A DPDA can be made to read all input and then swap final states.', label: 'AI-generated practice', engine: { fn: 'langClosure', args: ['dcfl', 'complement'], expect: { closed: true } } },
    { id: 'q20', type: 'mcq', difficulty: 'E', q: 'A PDA is a finite automaton plus:', options: ['a queue', 'a stack', 'a second tape', 'a counter only'], answer: 1, explain: 'Last in, first out storage.', label: 'AI-generated practice' },
    { id: 'q21', type: 'mcq', difficulty: 'M', q: 'An instantaneous description of a PDA records:', options: ['state only', 'state, remaining input and stack', 'stack only', 'state and tape'], answer: 1, explain: '(q, w, γ).', label: 'AI-generated practice' },
    { id: 'q22', type: 'mcq', difficulty: 'M', q: 'The PDA of Example 7.1 (aⁿbⁿ, n ≥ 1) on input abb:', options: ['accepts in 3 moves', 'accepts in 4 moves', 'rejects', 'loops'], answer: 2, explain: 'After ab the stack shows Z and a b is still unread.', label: 'AI-generated practice', engine: { fn: 'pda', args: [PDA, 'abb'], expect: { accepted: false } } },
    { id: 'q23', type: 'mcq', difficulty: 'H', q: 'Which language needs a non-deterministic PDA?', options: ['wcwᴿ', 'aⁿbⁿ', 'wwᴿ', 'a*b*'], answer: 2, explain: 'Without a centre marker the PDA must guess the middle.', label: 'AI-generated practice' },
    { id: 'q24', type: 'mcq', difficulty: 'E', q: 'In a Turing machine, the transition function is:', options: ['Q × Σ → Q', 'Q × Γ → Q × Γ × {L, R}', 'Q × Σ × Γ → Q × Γ*', 'Q → Γ'], answer: 1, explain: 'Read, write, move.', label: 'AI-generated practice' },
    { id: 'q25', type: 'mcq', difficulty: 'M', q: 'The binary-increment TM of Example 8.1 on input 111 leaves the tape as:', options: ['111', '1000', '0001', '1110'], answer: 1, explain: '7 + 1 = 8.', label: 'AI-generated practice', engine: { fn: 'tm', args: [INC, '111'], expect: { tape: '1000', accepted: true } } },
    { id: 'q26', type: 'mcq', difficulty: 'H', q: 'The aⁿbⁿ TM of Example 8.2 on input ab takes how many steps to accept?', options: ['3', '5', '7', '9'], answer: 1, explain: 'X b → X Y, back to X, then q0 on Y → q3 over Y → blank: 5 moves.', label: 'AI-generated practice', engine: { fn: 'tm', args: [ANBN, 'ab'], expect: { accepted: true, steps: 5 } } },
    { id: 'q27', type: 'mcq', difficulty: 'E', q: 'A linear bounded automaton accepts exactly the:', options: ['regular languages', 'context-free languages', 'context-sensitive languages', 'RE languages'], answer: 2, explain: 'Tape limited to input length.', label: 'AI-generated practice' },
    { id: 'q28', type: 'mcq', difficulty: 'M', q: 'Which TM variant accepts MORE languages than a standard TM?', options: ['multi-tape TM', 'non-deterministic TM', 'two-way infinite tape TM', 'none of these'], answer: 3, explain: 'All are equivalent in power.', label: 'AI-generated practice' },
    { id: 'q29', type: 'mcq', difficulty: 'E', q: 'A language accepted by a TM that halts on every input is:', options: ['recursive', 'only RE', 'not RE', 'regular'], answer: 0, explain: 'Such a TM is a decider.', label: 'AI-generated practice' },
    { id: 'q30', type: 'mcq', difficulty: 'M', q: 'Recursively enumerable languages are NOT closed under:', options: ['union', 'intersection', 'complement', 'concatenation'], answer: 2, explain: 'Otherwise every RE language would be recursive.', label: 'AI-generated practice', engine: { fn: 'langClosure', args: ['re', 'complement'], expect: { closed: false } } },
    { id: 'q31', type: 'mcq', difficulty: 'H', q: 'If L is RE but not recursive, then its complement is:', options: ['recursive', 'RE but not recursive', 'not RE', 'regular'], answer: 2, explain: 'If both were RE, L would be recursive.', label: 'AI-generated practice' },
    { id: 'q32', type: 'mcq', difficulty: 'M', q: 'The halting problem for Turing machines is:', options: ['decidable', 'undecidable and not RE', 'undecidable but RE', 'regular'], answer: 2, explain: 'Simulation accepts halting cases.', label: 'AI-generated practice' },
    { id: 'q33', type: 'mcq', difficulty: 'H', q: 'Which problem is decidable?', options: ['Is a CFG ambiguous?', 'Do two CFGs generate the same language?', 'Is the language of a CFG empty?', 'Does a TM halt on a given input?'], answer: 2, explain: 'Check whether S is generating.', label: 'AI-generated practice' },
    { id: 'q34', type: 'mcq', difficulty: 'M', q: 'PCP tiles: 1 = a / ab, 2 = b / ε (empty bottom). The sequence 1, 2 gives these top and bottom rows:', options: ['ab and ab (a match)', 'ab and a', 'a and ab', 'b and ab'], answer: 0, explain: 'Top a + b = ab, bottom ab + ε = ab.', label: 'AI-generated practice', engine: { fn: 'pcp', args: [[['a', 'ab'], ['b', '']], [1, 2]], expect: { top: 'ab', bottom: 'ab', match: true } } },
    { id: 'q35', type: 'mcq', difficulty: 'M', q: 'Rice’s theorem does NOT apply to the question:', options: ['Is L(M) empty?', 'Is L(M) regular?', 'Does M have more than 5 states?', 'Is L(M) finite?'], answer: 2, explain: 'That is a property of the machine, not its language — and it is decidable.', label: 'AI-generated practice' }
  ],
  flashcards: [
    { q: 'CFG 4-tuple?', a: '(V, T, P, S): variables, terminals, productions A → α, start variable.' }, { q: 'Simplification order?', a: 'Remove ε-rules, then unit rules, then useless symbols (non-generating, then unreachable).' },
    { q: 'Nullable variable?', a: 'A ⇒* ε: has A → ε or a rule whose right side is all nullable.' }, { q: 'CNF rule shapes?', a: 'A → BC or A → a (and S → ε at the start only).' },
    { q: 'CNF conversion steps?', a: 'START, DEL (ε), UNIT, TERM, BIN.' }, { q: 'Steps in CNF / GNF for length n?', a: '2n − 1 / n.' },
    { q: 'CYK?', a: 'Dynamic programming membership test for CNF grammars, O(n³); accept if S is in the top cell.' }, { q: 'GNF?', a: 'A → aα with α only variables; needs left recursion removed.' },
    { q: 'Removing left recursion A → Aα | β?', a: 'A → β | βA′; A′ → α | αA′ (or A → βA′, A′ → αA′ | ε).' }, { q: 'CFL closure?', a: 'Closed: union, concatenation, star, reversal, ∩ regular. Not: ∩, complement.' },
    { q: 'PDA 7-tuple?', a: '(Q, Σ, Γ, δ, q₀, Z₀, F); accepts by final state or empty stack.' }, { q: 'DPDA vs NPDA?', a: 'NPDA strictly stronger (wwᴿ); DPDA = deterministic CFLs.' },
    { q: 'TM 7-tuple?', a: '(Q, Σ, Γ, δ, q₀, q_accept, q_reject); δ: Q × Γ → Q × Γ × {L, R}.' }, { q: 'Church–Turing thesis?', a: 'Every algorithm can be carried out by a Turing machine.' },
    { q: 'Recursive vs RE?', a: 'Recursive: a TM halts on all inputs and decides. RE: a TM accepts members, may loop on others.' }, { q: 'L recursive iff …?', a: 'L and its complement are both RE.' },
    { q: 'Halting problem?', a: 'Undecidable (Turing 1936, diagonal proof) but RE; its complement is not RE.' }, { q: 'Rice’s theorem and PCP?', a: 'Non-trivial properties of L(M) are undecidable; PCP is undecidable and shows CFG ambiguity/equivalence undecidable.' }
  ]
});
})();
