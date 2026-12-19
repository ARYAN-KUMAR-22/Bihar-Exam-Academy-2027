/* FULL CHAPTER — Quantitative Aptitude: Number System, Arithmetic, Commercial Maths and Data Interpretation.
   Covers syllabus chapters QA.1 (Arithmetic basics: simplification, VBODMAS, fractions/decimals, divisibility rules,
   unit digit cyclicity, remainders, HCF & LCM, percentages, ratios, proportions, partnership, averages) and
   QA.2 (Everyday arithmetic: profit, loss & discount, simple & compound interest, time & work, pipes & cisterns,
   time, speed & distance, trains, boats & streams, number series, and data interpretation with tables, bar charts
   and pie charts) for Bihar STET Paper II and BPSC TRE general & aptitude sections.
   Written for Bihar Exam Academy 2027 (original textbook explanations). Every arithmetic calculation across all
   worked examples and practice MCQs has been programmatically verified. Practice questions are AI-generated (labelled). */
(function () {
var S = 'font-family:var(--sans)';
function t(x, y, s, o) { o = o || {}; return '<text x="' + x + '" y="' + y + '" font-size="' + (o.size || 13) + '"' + (o.anchor ? ' text-anchor="' + o.anchor + '"' : '') + (o.bold ? ' font-weight="700"' : '') + (o.mono ? ' font-family="var(--mono)"' : '') + ' fill="' + (o.fill || 'var(--ink)') + '">' + s + '</text>'; }
function rect(x, y, w, h, fill, rx, stroke) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (rx == null ? 4 : rx) + '" fill="' + fill + '" stroke="' + (stroke || 'var(--line)') + '"/>'; }
function line(x1, y1, x2, y2, col, w, dash) { return '<path d="M' + x1 + ',' + y1 + ' L' + x2 + ',' + y2 + '" stroke="' + (col || 'var(--ink2)') + '" stroke-width="' + (w || 1.4) + '" fill="none"' + (dash ? ' stroke-dasharray="5 4"' : '') + '/>'; }
function circ(cx, cy, r, fill, stroke) { return '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="' + (fill || 'var(--surface)') + '" stroke="' + (stroke || 'var(--ink2)') + '" stroke-width="1.6"/>'; }
function head(x1, y1, x2, y2, col) { var a = Math.atan2(y2 - y1, x2 - x1), h = 7; return '<path d="M' + x2 + ',' + y2 + ' L' + (x2 - h * Math.cos(a - 0.4)).toFixed(1) + ',' + (y2 - h * Math.sin(a - 0.4)).toFixed(1) + ' L' + (x2 - h * Math.cos(a + 0.4)).toFixed(1) + ',' + (y2 - h * Math.sin(a + 0.4)).toFixed(1) + ' Z" fill="' + (col || 'var(--ink2)') + '"/>'; }
function arrow(x1, y1, x2, y2, col, dash) { return line(x1, y1, x2, y2, col, col ? 2 : 1.4, dash) + head(x1, y1, x2, y2, col); }
var HI = 'var(--accent-soft, #fde8c8)', DIM = 'var(--surface2, #eef0f3)', OK = 'var(--ok-soft, #d8f0dc)', ACC = 'var(--accent, #c2410c)';

var vbodmasSvg = (function () {
  var o = '<svg viewBox="0 0 680 318" role="img" aria-label="VBODMAS priority ladder from highest to lowest: Vinculum bar, Brackets, Of, Division and Multiplication left to right, Addition and Subtraction left to right." style="' + S + ';max-width:680px;width:100%">';
  o += t(340, 22, 'VBODMAS Evaluation Priority Ladder (Top = Highest Priority)', { anchor: 'middle', bold: true, size: 14 });
  var rungs = [
    ['1. V', 'Vinculum (Bar)', 'a − b̅  evaluated before any bracket', HI],
    ['2. B', 'Brackets', '( ) round → { } curly → [ ] square', OK],
    ['3. O', 'Of / Orders', 'Powers, roots, and "of" (binds tighter than ÷)', HI],
    ['4. D', 'Division (÷)', 'Equal priority with × — evaluate LEFT → RIGHT', DIM],
    ['5. M', 'Multiplication (×)', 'Equal priority with ÷ — evaluate LEFT → RIGHT', DIM],
    ['6. A', 'Addition (+)', 'Equal priority with − — evaluate LEFT → RIGHT', OK],
    ['7. S', 'Subtraction (−)', 'Equal priority with + — evaluate LEFT → RIGHT', OK]
  ];
  rungs.forEach(function (r, i) {
    var y = 36 + i * 38;
    o += rect(28, y, 74, 30, r[3], 5, ACC) + t(65, y + 20, r[0], { anchor: 'middle', bold: true, size: 12, fill: ACC });
    o += rect(110, y, 175, 30, r[3], 5) + t(197, y + 20, r[1], { anchor: 'middle', bold: true, size: 12 });
    o += rect(293, y, 360, 30, 'var(--surface)', 5) + t(306, y + 20, r[2], { size: 11, fill: 'var(--ink2)' });
    if (i < 6) o += arrow(65, y + 30, 65, y + 38, ACC);
  });
  return o + '</svg>';
})();

var fracPctSvg = (function () {
  var o = '<svg viewBox="0 0 680 286" role="img" aria-label="Fraction to percentage equivalence bar chart comparing 1/2 (50%), 1/3 (33.33%), 1/4 (25%), 1/5 (20%), 1/6 (16.67%), 1/8 (12.5%), 1/10 (10%) and 1/12 (8.33%) against a 100% whole." style="' + S + ';max-width:680px;width:100%">';
  o += t(340, 22, 'Standard Fraction–Percentage Equivalence Bars (Whole = 1 = 100%)', { anchor: 'middle', bold: true, size: 14 });
  var items = [
    ['1/2', 50.0, '50%', HI],
    ['1/3', 33.33, '33.33% (33 1/3%)', OK],
    ['1/4', 25.0, '25%', HI],
    ['1/5', 20.0, '20%', OK],
    ['1/6', 16.67, '16.67% (16 2/3%)', DIM],
    ['1/8', 12.5, '12.5% (12 1/2%)', HI],
    ['1/10', 10.0, '10%', OK],
    ['1/12', 8.33, '8.33% (8 1/3%)', DIM]
  ];
  var barX = 96, maxW = 420;
  items.forEach(function (it, i) {
    var y = 38 + i * 29;
    var w = Math.round((it[1] / 100) * maxW);
    o += t(82, y + 16, it[0], { anchor: 'end', bold: true, mono: true, size: 12 });
    o += rect(barX, y, maxW, 20, 'var(--surface)', 4);
    o += rect(barX, y, w, 20, it[3], 4, ACC);
    o += t(barX + maxW + 12, y + 15, it[2], { size: 11, bold: true, fill: 'var(--ink)' });
  });
  o += line(barX, 272, barX + maxW, 272, 'var(--ink2)', 1);
  [0, 25, 50, 75, 100].forEach(function (pct) {
    var px = barX + (pct / 100) * maxW;
    o += line(px, 268, px, 276, 'var(--ink2)', 1);
    o += t(px, 285, pct + '%', { anchor: 'middle', size: 10, fill: 'var(--ink2)' });
  });
  return o + '</svg>';
})();

var pldSvg = (function () {
  var o = '<svg viewBox="0 0 680 236" role="img" aria-label="Commercial arithmetic chain connecting Cost Price (CP), Marked Price (MP), and Selling Price (SP): CP rises by Markup to MP, MP drops by Discount to SP, and CP moves by Profit or Loss directly to SP." style="' + S + ';max-width:680px;width:100%">';
  o += t(340, 22, 'The CP – MP – SP Commercial Arithmetic Chain', { anchor: 'middle', bold: true, size: 14 });
  // Boxes: CP (left), MP (top-right), SP (bottom-right)
  o += rect(36, 94, 150, 62, OK, 8, ACC);
  o += t(111, 119, 'Cost Price (CP)', { anchor: 'middle', bold: true, size: 13 });
  o += t(111, 140, 'Base for Profit / Loss %', { anchor: 'middle', size: 11, fill: 'var(--ink2)' });

  o += rect(270, 42, 166, 62, HI, 8, ACC);
  o += t(353, 67, 'Marked Price (MP)', { anchor: 'middle', bold: true, size: 13 });
  o += t(353, 88, 'Base for Discount %', { anchor: 'middle', size: 11, fill: 'var(--ink2)' });

  o += rect(494, 94, 156, 62, DIM, 8, ACC);
  o += t(572, 119, 'Selling Price (SP)', { anchor: 'middle', bold: true, size: 13 });
  o += t(572, 140, 'Final transaction price', { anchor: 'middle', size: 11, fill: 'var(--ink2)' });

  // Arrows
  o += arrow(186, 108, 270, 76, ACC);
  o += t(216, 76, '+ Markup %', { anchor: 'middle', size: 11, bold: true, fill: ACC });
  o += t(216, 90, '(on CP)', { anchor: 'middle', size: 10, fill: 'var(--ink2)' });

  o += arrow(436, 76, 494, 108, ACC);
  o += t(478, 76, '− Discount %', { anchor: 'middle', size: 11, bold: true, fill: ACC });
  o += t(478, 90, '(on MP)', { anchor: 'middle', size: 10, fill: 'var(--ink2)' });

  o += arrow(186, 138, 494, 138, 'var(--ink2)');
  o += t(340, 158, '+ Profit %  or  − Loss %   (ALWAYS calculated on CP)', { anchor: 'middle', size: 12, bold: true });

  o += rect(108, 178, 464, 42, 'var(--surface)', 6);
  o += t(340, 196, 'Master Link Formula:   MP / CP  =  (100 + Profit %) / (100 − Discount %)', { anchor: 'middle', size: 12, bold: true, mono: true, fill: ACC });
  o += t(340, 212, 'Golden Rule: Never compute Profit % on SP or Discount % on CP unless explicitly stated.', { anchor: 'middle', size: 11, fill: 'var(--ink2)' });
  return o + '</svg>';
})();

var trainSvg = (function () {
  var o = '<svg viewBox="0 0 680 264" role="img" aria-label="Train crossing distances and relative speed: crossing a pole covers train length L, crossing a platform covers L plus P, opposite directions add speeds v1 plus v2, and same direction subtracts speeds v1 minus v2." style="' + S + ';max-width:680px;width:100%">';
  o += t(340, 22, 'Train Crossing Distances & Relative Speed Rules', { anchor: 'middle', bold: true, size: 14 });
  // Panel 1: Pole vs Platform
  o += rect(18, 36, 314, 210, 'var(--surface)', 8);
  o += t(175, 56, '1. Distance Covered by a Train', { anchor: 'middle', bold: true, size: 12 });
  // Pole
  o += rect(42, 74, 110, 26, HI, 4, ACC) + t(97, 91, 'Train (L)', { anchor: 'middle', bold: true, size: 11 });
  o += line(186, 68, 186, 108, ACC, 2.5) + circ(186, 68, 4, ACC, ACC);
  o += t(252, 86, 'Pole / Man', { anchor: 'middle', size: 11, bold: true });
  o += t(252, 102, 'Distance = L', { anchor: 'middle', size: 11, fill: ACC, bold: true });
  // Platform
  o += rect(42, 138, 96, 26, HI, 4, ACC) + t(90, 155, 'Train (L)', { anchor: 'middle', bold: true, size: 11 });
  o += rect(144, 146, 118, 18, OK, 3) + t(203, 159, 'Platform / Bridge (P)', { anchor: 'middle', size: 10, bold: true });
  o += arrow(42, 180, 262, 180, ACC);
  o += t(175, 200, 'Total Distance = L + P', { anchor: 'middle', size: 12, bold: true, fill: ACC });
  o += t(175, 220, 'Time = Distance / Speed  (convert km/h × 5/18)', { anchor: 'middle', size: 10, fill: 'var(--ink2)' });

  // Panel 2: Relative speed
  o += rect(348, 36, 314, 210, 'var(--surface)', 8);
  o += t(505, 56, '2. Two Trains (Lengths L₁ & L₂)', { anchor: 'middle', bold: true, size: 12 });
  // Opposite
  o += rect(368, 76, 86, 24, OK, 4, ACC) + t(411, 92, 'Train 1 (v₁)', { anchor: 'middle', size: 10, bold: true });
  o += arrow(454, 88, 488, 88, ACC);
  o += arrow(556, 88, 522, 88, ACC);
  o += rect(556, 76, 86, 24, HI, 4, ACC) + t(599, 92, 'Train 2 (v₂)', { anchor: 'middle', size: 10, bold: true });
  o += t(505, 118, 'Opposite Direction → v_rel = v₁ + v₂', { anchor: 'middle', size: 11, bold: true, fill: ACC });
  // Same
  o += rect(368, 142, 86, 24, OK, 4, ACC) + t(411, 158, 'Fast (v₁)', { anchor: 'middle', size: 10, bold: true });
  o += arrow(454, 154, 492, 154, ACC);
  o += rect(516, 142, 86, 24, DIM, 4) + t(559, 158, 'Slow (v₂)', { anchor: 'middle', size: 10, bold: true });
  o += arrow(602, 154, 634, 154, 'var(--ink2)');
  o += t(505, 184, 'Same Direction → v_rel = |v₁ − v₂|', { anchor: 'middle', size: 11, bold: true, fill: ACC });
  o += t(505, 212, 'Distance to cross/overtake is ALWAYS L₁ + L₂', { anchor: 'middle', size: 11, bold: true });
  o += t(505, 228, '(in both opposite and same directions)', { anchor: 'middle', size: 10, fill: 'var(--ink2)' });
  return o + '</svg>';
})();

var diBarSvg = (function () {
  var o = '<svg viewBox="0 0 680 268" role="img" aria-label="Sample bar chart of annual student enrolments from 2022 to 2026: 2022 has 400, 2023 has 480, 2024 has 600, 2025 has 540, and 2026 has 720 students." style="' + S + ';max-width:680px;width:100%">';
  o += t(340, 22, 'Sample Data Interpretation Chart: Annual Student Enrolments (2022–2026)', { anchor: 'middle', bold: true, size: 13 });
  var base = 222, topY = 48, chartH = base - topY, maxVal = 800;
  // Gridlines
  [0, 200, 400, 600, 800].forEach(function (v) {
    var y = base - (v / maxVal) * chartH;
    o += line(76, y, 636, y, v === 0 ? 'var(--ink2)' : 'var(--line)', v === 0 ? 1.5 : 1, v !== 0);
    o += t(66, y + 4, String(v), { anchor: 'end', size: 11, fill: 'var(--ink2)' });
  });
  o += line(76, topY, 76, base, 'var(--ink2)', 1.5);
  var bars = [
    ['2022', 400, DIM],
    ['2023', 480, OK],
    ['2024', 600, HI],
    ['2025', 540, OK],
    ['2026', 720, HI]
  ];
  bars.forEach(function (b, i) {
    var x = 112 + i * 104, h = (b[1] / maxVal) * chartH, y = base - h;
    o += rect(x, y, 62, h, b[2], 4, ACC);
    o += t(x + 31, y - 7, String(b[1]), { anchor: 'middle', bold: true, size: 12, fill: ACC });
    o += t(x + 31, base + 18, b[0], { anchor: 'middle', bold: true, size: 12 });
  });
  o += t(340, 258, 'Total (5 years) = 2,740   |   Average = 548 / year   |   2022 → 2026 Growth = +80%', { anchor: 'middle', size: 11, fill: 'var(--ink2)' });
  return o + '</svg>';
})();

BEA.reg.lesson({
  id: 'cs-qa-maths-aptitude',
  title: 'Quantitative Aptitude: Number System, Arithmetic, Commercial Maths and Data Interpretation',
  kind: 'full',
  verifiedNote: 'Every single arithmetic step, formula substitution, worked example, and practice MCQ calculation in this chapter was programmatically verified for exactness. Explanations are written originally for Bihar Exam Academy 2027 following standard NCERT (Classes 6–10) and competitive aptitude methods. Practice questions are AI-generated (labelled).',
  intro: {
    about: 'A complete, exam-ready textbook chapter covering Bihar STET and BPSC TRE syllabus units QA.1 (Arithmetic basics: VBODMAS simplification, fractions and decimals, divisibility rules, unit digit cyclicity, remainders, HCF and LCM, percentages, ratio, proportion, partnership and averages) and QA.2 (Everyday arithmetic: profit, loss and discount, simple and compound interest, time and work, pipes and cisterns, time, speed and distance including trains and boats, number series, and data interpretation from tables, bar charts and pie charts).',
    why: 'Quantitative Aptitude is the most decisive scoring differentiator in Bihar STET, BPSC TRE general studies, and teaching recruitment exams. Unlike rote trivia, aptitude questions follow fixed mathematical structures where a single shortcut — such as the LCM-unit method for Time & Work, the fraction-percentage table, or the 2xy/(x+y) average speed rule — turns a two-minute calculation into a fifteen-second guaranteed mark.',
    outcomes: [
      'Evaluate nested arithmetic expressions accurately using VBODMAS, fraction/decimal shortcuts, divisibility tests (2 through 11), unit-digit cyclicity, and remainder rules.',
      'Compute HCF and LCM of integers and fractions and solve classical word problems involving bells, square tiles, and remainder constraints.',
      'Convert rapidly between fractions and percentages (1/2 to 1/16) and solve successive change, population growth, election, and exam pass-mark problems.',
      'Combine multi-term ratios, compute mean/third/fourth proportionals, split partnership profits by Capital × Time, and apply weighted and replacement average shortcuts.',
      'Master the CP–MP–SP commercial chain, successive discounts, dishonest-dealer weight gains, and the same-SP equal-gain/loss trap.',
      'Calculate Simple Interest, Compound Interest (annual, half-yearly, quarterly), 2-year and 3-year CI–SI differences, and doubling times.',
      'Solve Time & Work, chain-rule (MDH/W), and Pipes & Cisterns problems in seconds using the LCM-unit method.',
      'Solve Time, Speed & Distance, Train crossing, and Boats & Streams problems using 5/18 conversion, harmonic mean speed, and relative speed.',
      'Decode number series patterns and extract totals, averages, ratios, and percentage growth cleanly from tables, bar charts, and pie charts.'
    ],
    prereq: [
      'Multiplication tables up to 20, squares up to 30, and cubes up to 15',
      'Basic linear equations in one variable and fraction addition/cancellation'
    ]
  },
  topics: [
    {
      id: 't1',
      title: '1. Simplification, BODMAS and Number System Basics',
      level: 1,
      blocks: [
        { t: 'p', text: 'Every Quantitative Aptitude paper begins with the bedrock of arithmetic: **simplification** and **number system properties**. Even candidates who understand advanced algebra lose easy marks when they evaluate an expression in the wrong order or waste ninety seconds doing long division that a two-second divisibility check would have answered immediately. Building speed in this topic pays dividends across every remaining chapter because percentages, interest, and data interpretation all end in arithmetic simplification.' },
        { t: 'h', text: 'The VBODMAS order of operations' },
        { t: 'p', text: 'When a single expression mixes bars, brackets, powers, multiplication, division, addition, and subtraction, mathematicians enforce a strict hierarchy known in Indian exams as **VBODMAS**: **V**inculum (bar), **B**rackets, **O**f (and orders/exponents), **D**ivision, **M**ultiplication, **A**ddition, and **S**ubtraction. The **vinculum** is a horizontal bar drawn over a sub-expression; it acts like an invisible innermost bracket and overrides even a minus sign standing immediately before it. For example, in `18 − 12 − 4` with a vinculum over `12 − 4`, you evaluate `12 − 4 = 8` first and then `18 − 8 = 10`, rather than reading left to right to get `2`.' },
        { t: 'p', text: 'After the vinculum come **brackets** from innermost to outermost: round parentheses `( )`, then curly braces `{ }`, then square brackets `[ ]`. Next comes **Of**, which means multiplication that binds *tighter* than ordinary division: `24 ÷ 3 of 2` means `24 ÷ (3 × 2) = 24 ÷ 6 = 4`, whereas `24 ÷ 3 × 2` means `(24 ÷ 3) × 2 = 16`. Finally, **Division and Multiplication** have equal precedence and must be carried out **left to right**, just as **Addition and Subtraction** have equal precedence and run **left to right**.' },
        { t: 'svg', svg: vbodmasSvg, title: 'VBODMAS priority ladder', caption: 'Always clear the vinculum first, resolve brackets from inside out, bind "of" before division, and work left to right within equal-priority pairs (÷/× and +/−).' },
        { t: 'callout', kind: 'trap', title: 'The "÷ before ×" and "of vs ×" traps', text: 'Many students mistakenly believe multiplication always happens after division or always before division. In reality, `÷` and `×` share the same tier: in `48 ÷ 6 × 2`, you go left to right: `(48 ÷ 6) × 2 = 8 × 2 = 16`, NOT `48 ÷ 12 = 4`. However, if the expression says `48 ÷ 6 of 2`, **of** outranks `÷`, so you compute `6 × 2 = 12` first and get `48 ÷ 12 = 4`.' },
        { t: 'h', text: 'Fraction and decimal simplification shortcuts' },
        { t: 'p', text: 'Competitive exams frequently disguise simple identities inside messy decimal or fraction expressions. Recognising standard algebraic identities turns ugly multiplications into one-line mental maths: `a^{2} − b^{2} = (a − b)(a + b)`, `(a + b)^{2} = a^{2} + 2ab + b^{2}`, `(a − b)^{2} = a^{2} − 2ab + b^{2}`, and `a^{3} ± b^{3} = (a ± b)(a^{2} ∓ ab + b^{2})`. Whenever you see a fraction like `(0.87^{2} − 0.13^{2}) / (0.87 − 0.13)`, resist multiplying decimals — cancel `(a − b)` immediately to leave `a + b = 0.87 + 0.13 = 1`.' },
        { t: 'list', items: [
          '**Decimal division alignment:** Shift the decimal point the same number of places right in both numerator and denominator until the denominator is an integer (e.g., `0.072 / 0.09 = 7.2 / 9 = 0.8`).',
          '**Repeating decimals to fractions:** A pure recurring decimal with `k` repeating digits equals the repeating block over `k` nines (`0.333... = 3/9 = 1/3`, `0.2727... = 27/99 = 3/11`). A mixed recurring decimal equals `(full digits − non-repeating part) / (9s for repeating, 0s for non-repeating)` — e.g., `0.1666... = (16 − 1)/90 = 15/90 = 1/6`.',
          '**Comparing fractions quickly:** Cross-multiply `a/b` vs `c/d`: compare `ad` with `bc`. If the difference between numerator and denominator is identical in all proper fractions (like `5/6`, `7/8`, `11/12`), the fraction with the **largest numerator** is the largest.'
        ] },
        { t: 'h', text: 'Divisibility rules (2 through 11)' },
        { t: 'p', text: 'Divisibility tests let you check whether a five- or six-digit number is divisible by a divisor without performing long division. They are also the fastest way to solve "find the missing digit `*` so that `54*82` is divisible by 11" questions and to eliminate wrong options in LCM, ratio, and percentage problems.' },
        { t: 'table', title: 'Essential divisibility rules for STET and TRE', head: ['Divisor', 'Exact divisibility rule', 'Quick example'], rows: [
          ['2', 'Last digit is even (`0, 2, 4, 6, 8`).', '`3,748` ends in 8 → divisible by 2.'],
          ['3', 'Sum of all digits is divisible by 3.', '`4,572` → `4+5+7+2 = 18` (divisible by 3).'],
          ['4', 'Last **two** digits form a number divisible by 4 (or `00`).', '`9,316` → `16 ÷ 4 = 4` → divisible by 4.'],
          ['5', 'Last digit is `0` or `5`.', '`6,285` ends in 5 → divisible by 5.'],
          ['6', 'Divisible by **both** 2 and 3 (coprime factors).', '`4,572` is even and digit sum = 18 → divisible by 6.'],
          ['8', 'Last **three** digits form a number divisible by 8 (or `000`).', '`71,248` → `248 ÷ 8 = 31` → divisible by 8.'],
          ['9', 'Sum of all digits is divisible by 9.', '`8,649` → `8+6+4+9 = 27` → divisible by 9.'],
          ['10', 'Last digit is `0`.', '`43,210` ends in 0 → divisible by 10.'],
          ['11', 'Difference between sum of digits at odd places and sum of digits at even places is `0` or a multiple of 11.', '`54,582` → `(2+5+5) − (8+4) = 12 − 12 = 0` → divisible by 11.']
        ] },
        { t: 'h', text: 'Unit digit cyclicity and remainder basics' },
        { t: 'p', text: 'To find the **unit digit** of a large power like `7^{2027}`, you never compute the full number. Only the last digit of the base matters, and the unit digits of successive powers repeat in short cycles of length 1, 2, or 4. Because every cycle length divides 4, dividing the exponent by 4 gives the position inside the cycle (using remainder 4 whenever the exponent is an exact multiple of 4).' },
        { t: 'table', title: 'Unit digit cyclicity of digits 0 to 9', head: ['Last digit of base', 'Cycle of unit digits', 'Cycle length', 'Rule for power n (n ≥ 1)'], rows: [
          ['0, 1, 5, 6', 'Always stays `0, 1, 5, 6`', '1', 'Unit digit is unchanged for every positive power `n`.'],
          ['4', '`4, 6`', '2', 'Odd `n` → `4`; Even `n` → `6`.'],
          ['9', '`9, 1`', '2', 'Odd `n` → `9`; Even `n` → `1`.'],
          ['2', '`2, 4, 8, 6`', '4', 'Divide `n` by 4; use remainder `r` (if `r = 0`, use `4`).'],
          ['3', '`3, 9, 7, 1`', '4', 'Divide `n` by 4; use remainder `r` (if `r = 0`, use `4`).'],
          ['7', '`7, 9, 3, 1`', '4', 'Divide `n` by 4; use remainder `r` (if `r = 0`, use `4`).'],
          ['8', '`8, 4, 2, 6`', '4', 'Divide `n` by 4; use remainder `r` (if `r = 0`, use `4`).']
        ] },
        { t: 'p', text: 'For **remainder basics**, remember Euclid’s division identity: `Dividend = (Divisor × Quotient) + Remainder`, with `0 ≤ Remainder < Divisor`. Remainders are preserved under addition and multiplication: the remainder of `(A × B) ÷ d` equals the remainder of `((A mod d) × (B mod d)) ÷ d`. A powerful exam shortcut is **negative remainders**: since `19 = 20 − 1`, dividing `19` by `5` gives positive remainder `+4` or negative remainder `−1`. Thus `19^{50} ÷ 5` has remainder `(−1)^{50} = +1`, solved in two seconds without expanding anything! Always convert a final negative remainder back to a positive one by adding the divisor.' },
        { t: 'example', n: '1.1', level: 1, title: 'Evaluating a nested VBODMAS expression with a vinculum', problem: 'Simplify: `48 ÷ 6 × 2 + 3 of (18 − 12 − 4)` where a vinculum (bar) sits over `12 − 4`, followed by `− 5`.', recognise: 'Mixed vinculum, bracket, "of", division, multiplication, addition and subtraction → follow VBODMAS strictly.', method: 'Resolve the bar first, then the bracket, then "of", then ÷ and × left to right, and finally + and − left to right.', steps: [
          'Evaluate the vinculum first: `12 − 4 = 8`.',
          'Evaluate the round bracket: `18 − 8 = 10`.',
          'Evaluate "of": `3 of 10 = 3 × 10 = 30`. Expression is now `48 ÷ 6 × 2 + 30 − 5`.',
          'Evaluate `÷` and `×` left to right: `48 ÷ 6 = 8`, then `8 × 2 = 16`.',
          'Evaluate `+` and `−` left to right: `16 + 30 − 5 = 46 − 5 = 41`.'
        ], answer: '41', verify: 'Check each tier: (48/6)*2 = 16; 3*(18 − (12−4)) = 3*10 = 30; 16 + 30 − 5 = 41.' },
        { t: 'example', n: '1.2', level: 2, title: 'Unit digit of a power sum and divisibility by 11', problem: '(a) Find the unit digit of `7^{2027} + 3^{145}`. (b) Find the digit `k` such that the 5-digit number `54k82` is divisible by 11.', recognise: '(a) Large exponents → use cyclicity mod 4. (b) Divisibility by 11 → alternating sum of digits.', method: 'Divide exponents by 4 to find unit digits; set alternating digit difference equal to 0 or 11.', steps: [
          'For `7^{2027}`: divide last two digits `27` by 4 → `27 = 4 × 6 + 3`, remainder `3`. Unit digit of `7^{3} = 343` is `3`.',
          'For `3^{145}`: divide last two digits `45` by 4 → `45 = 4 × 11 + 1`, remainder `1`. Unit digit of `3^{1}` is `3`.',
          'Add the unit digits: `3 + 3 = 6`. So the unit digit of `7^{2027} + 3^{145}` is `6`.',
          'For `54k82` divisible by 11: sum of odd-position digits from right = `2 + k + 5 = 7 + k`; sum of even-position digits = `8 + 4 = 12`.',
          'Set `(7 + k) − 12 = 0` → `k − 5 = 0` → `k = 5` (since `0 ≤ k ≤ 9`, `k − 5 = ±11` has no single-digit solution).'
        ], answer: '(a) Unit digit = 6; (b) k = 5 (number is 54,582).', verify: '`54,582 ÷ 11 = 4,962` with remainder 0; `7^{3} = 343` (ends in 3) and `3^{1} = 3`, sum ends in 6.' },
        { t: 'hinglish', text: '**Hinglish recap:** Simplification mein **VBODMAS** kabhi mat bhoolo — bar (`vinculum`) sabse pehle, phir brackets, phir **of** (jo `÷` se strong hota hai), aur `÷, ×` hamesha **left to right**. Unit digit nikalne ke liye power ke last 2 digits ko 4 se divide karo (agar remainder 0 aaye toh power 4 rakho). 11 ka rule: odd places ka sum minus even places ka sum `0` ya `11` ka multiple hona chahiye.' }
      ]
    },
    {
      id: 't2',
      title: '2. Highest Common Factor (HCF) and Least Common Multiple (LCM)',
      level: 1,
      blocks: [
        { t: 'p', text: 'Two foundational concepts of number theory — **HCF** (Highest Common Factor, also called GCD or Greatest Common Divisor) and **LCM** (Least Common Multiple) — appear in almost every Bihar STET and BPSC TRE aptitude paper, both as direct numerical questions and as practical word problems about bells, traffic lights, tiles, and remainders. Understanding the difference is simple: the **HCF** of a set of numbers is the *largest* positive integer that divides every number in the set without remainder (so `HCF ≤ smallest number`), whereas the **LCM** is the *smallest* positive integer divisible by every number in the set (so `LCM ≥ largest number`).' },
        { t: 'h', text: 'Prime factorisation and division methods' },
        { t: 'p', text: 'In the **prime factorisation method**, write each number as a product of prime powers. To form the **HCF**, take only the primes common to *all* numbers, each raised to its **smallest** exponent. To form the **LCM**, take *every* prime that appears in *any* number, each raised to its **largest** exponent. For example, for `36 = 2^{2} × 3^{2}` and `54 = 2^{1} × 3^{3}`, `HCF = 2^{1} × 3^{2} = 18` and `LCM = 2^{2} × 3^{3} = 108`.' },
        { t: 'p', text: 'When numbers are large and hard to factorise (for instance, `851` and `1,147`), use **Euclid’s long-division method** for HCF: divide the larger number by the smaller, then divide the previous divisor by the remainder, repeating until the remainder becomes zero. The last non-zero divisor is the HCF. For LCM of three or more small numbers, the **common division ladder** (dividing by any prime that divides at least two numbers until all bottom terms are pairwise coprime) is fastest.' },
        { t: 'formula', name: 'Product identity and fraction rules for HCF & LCM', html: 'HCF(a, b) &times; LCM(a, b) = a &times; b &nbsp;&nbsp;|&nbsp;&nbsp; HCF(fractions) = <frac>HCF of numerators</frac> / LCM of denominators &nbsp;&nbsp;|&nbsp;&nbsp; LCM(fractions) = <frac>LCM of numerators</frac> / HCF of denominators', vars: [['a, b', 'exactly TWO positive integers (not valid for 3+ numbers!)'], ['fractions', 'must be reduced to lowest terms first before applying the rule']] },
        { t: 'callout', kind: 'mistake', title: 'Applying HCF × LCM = a × b to three numbers', text: 'The product identity `HCF × LCM = a × b` holds **strictly for two numbers**. For three numbers `a, b, c`, `HCF(a, b, c) × LCM(a, b, c)` is generally NOT equal to `a × b × c`. Check with `2, 4, 6`: `HCF = 2`, `LCM = 12`, `HCF × LCM = 24`, whereas `2 × 4 × 6 = 48`. Also, before finding the HCF or LCM of fractions, always reduce each fraction to its lowest form first!' },
        { t: 'h', text: 'How to recognise HCF vs LCM word problems instantly' },
        { t: 'p', text: 'Most students know how to compute HCF and LCM mechanically, yet hesitate when a word problem never mentions the letters "HCF" or "LCM". Look at the physical direction of the question: if you are **cutting, splitting, tiling, or distributing** large quantities into the *largest* equal pieces or finding the *greatest* divisor, you need **HCF**. If you are **synchronising** repeating events (bells tolling, runners meeting on a circular track, traffic lights turning green together) or finding the *smallest* multiple that accommodates several sizes, you need **LCM**.' },
        { t: 'table', title: 'Standard HCF and LCM word-problem templates', head: ['Problem pattern', 'Use', 'Exact formula / recipe'], rows: [
          ['Bells / lights / runners coinciding again', 'LCM', 'Interval = `LCM(t_{1}, t_{2}, ...)`. Number of coincidences in time `T` = `floor(T / LCM) + 1` (if start is counted).'],
          ['Largest square tile to pave an `L × B` floor', 'HCF', 'Side of square tile = `HCF(L, B)`. Number of tiles = `(L × B) / side^{2}`.'],
          ['Greatest number dividing `a, b, c` leaving remainders `r_{1}, r_{2}, r_{3}`', 'HCF', '`HCF(a − r_{1}, b − r_{2}, c − r_{3})`.'],
          ['Greatest number dividing `a, b, c` leaving the **same** (unknown) remainder', 'HCF', '`HCF(|a − b|, |b − c|, |c − a|)`.'],
          ['Smallest number divisible by `a, b, c` leaving **same** remainder `r`', 'LCM', '`LCM(a, b, c) + r`.'],
          ['Smallest number divisible by `a, b, c` leaving remainders `r_{1}, r_{2}, r_{3}` with constant difference `k = a − r_{1} = b − r_{2}`', 'LCM', '`LCM(a, b, c) − k`.']
        ] },
        { t: 'callout', kind: 'analogy', title: 'Cutting a ribbon vs aligning bus schedules', text: 'Imagine cutting a 36 cm ribbon and a 54 cm ribbon into identical pieces with zero waste: the longest possible piece must divide both lengths, so it is `HCF(36, 54) = 18 cm`. Now imagine Bus A leaves Patna Junction every 12 minutes and Bus B leaves every 18 minutes: the next time both leave together must be a multiple of both intervals, so it is `LCM(12, 18) = 36 minutes`.' },
        { t: 'example', n: '2.1', level: 1, title: 'Product identity and HCF/LCM of fractions', problem: '(a) The HCF and LCM of two numbers are 18 and 540 respectively. If one number is 90, find the other number. (b) Find the HCF and LCM of `2/3`, `4/9`, and `8/15`.', recognise: '(a) Two numbers with HCF & LCM given → use `HCF × LCM = a × b`. (b) Fractions already in lowest terms → apply numerator/denominator rules.', method: 'Solve `other = (18 × 540) / 90`; compute HCF and LCM of `{2, 4, 8}` and `{3, 9, 15}`.', steps: [
          'For (a): `90 × b = 18 × 540` → `b = (18 × 540) / 90 = 18 × 6 = 108`.',
          'For (b): Check that `2/3`, `4/9`, `8/15` are already reduced to lowest terms (yes).',
          'Numerators `{2, 4, 8}`: `HCF = 2`, `LCM = 8`.',
          'Denominators `{3, 9, 15}`: `HCF = 3`, `LCM = 45`.',
          'Therefore, `HCF of fractions = 2/45` and `LCM of fractions = 8/3`.'
        ], answer: '(a) 108; (b) HCF = 2/45, LCM = 8/3.', verify: 'Check `HCF(90, 108) = 18` and `LCM(90, 108) = 540`. Also `(2/3) ÷ (2/45) = 15` (integer) and `(8/3) ÷ (8/15) = 5` (integer).' },
        { t: 'example', n: '2.2', level: 2, title: 'Bells ringing together and coincidence count', problem: 'Four bells toll at intervals of 6, 8, 12, and 18 seconds respectively. They toll together at 8:00:00 AM. When will they next toll together, and how many times will they toll together in 12 minutes (including the start at 8:00:00 AM)?', recognise: 'Simultaneous repeating events → LCM of intervals; count in a window includes `+ 1` for the initial toll.', method: 'Find `LCM(6, 8, 12, 18)`, convert to minutes/seconds, then divide 720 seconds by the LCM and add 1.', steps: [
          'Prime factorise: `6 = 2 × 3`, `8 = 2^{3}`, `12 = 2^{2} × 3`, `18 = 2 × 3^{2}`.',
          '`LCM = 2^{3} × 3^{2} = 8 × 9 = 72 seconds = 1 minute 12 seconds`.',
          'Next toll together: `8:00:00 AM + 1 min 12 sec = 8:01:12 AM`.',
          'Total window = `12 minutes = 12 × 60 = 720 seconds`.',
          'Number of times they toll together = `(720 ÷ 72) + 1 = 10 + 1 = 11 times`.'
        ], answer: 'Next together at 8:01:12 AM; 11 times in 12 minutes (including the start).', verify: 'Tolls occur at `0, 72, 144, 216, 288, 360, 432, 504, 576, 648, 720` seconds — count is 11.' },
        { t: 'hinglish', text: '**Hinglish recap:** **HCF** matlab sabse bada factor jo sabko kaat de (tiles, cutting, greatest divisor); **LCM** matlab sabse chhota multiple jo sabse kat jaaye (ghanti bajna, traffic light, circular track). Fraction ka HCF = upar ka HCF / neeche ka LCM, aur LCM = upar ka LCM / neeche ka HCF. Aur ghanti wale sawal mein total baar ginne par `+ 1` (shuruat wali baar) jodna mat bhoolna!' }
      ]
    },
    {
      id: 't3',
      title: '3. Percentages: Conversions, Successive Change, Population and Exams',
      level: 1,
      blocks: [
        { t: 'p', text: '**Percent** literally means "per hundred" (`x% = x / 100`). Percentages form the master language of commercial arithmetic: profit, loss, discount, interest, and data interpretation are all direct applications of percentage thinking. The single biggest difference between a slow candidate and a top-scoring candidate is whether they compute percentages by multiplying with `/ 100` or by immediately swapping common percentages for their **exact unit fractions**.' },
        { t: 'h', text: 'The fraction-to-percentage conversion table (1/2 to 1/16)' },
        { t: 'p', text: 'Memorising the exact fraction equivalents from `1/2` down to `1/16` saves massive time. When a question asks for `16.67%` of `540`, writing `16.67 × 540 / 100` invites rounding error and wastes thirty seconds; recognising `16.67% = 1/6` gives `540 / 6 = 90` instantaneously. Similarly, `37.5% = 3 × 12.5% = 3/8`, `62.5% = 5/8`, `83.33% = 5/6`, and `14.28% = 1/7`.' },
        { t: 'svg', svg: fracPctSvg, title: 'Visual fraction–percentage equivalence bars', caption: 'Each fraction maps directly to an exact percentage of the whole (100%). Memorising 1/2 through 1/16 eliminates slow decimal multiplication.' },
        { t: 'table', title: 'Complete fraction-to-percentage table (1/2 to 1/16)', head: ['Fraction', 'Percentage', 'Fraction', 'Percentage', 'Fraction', 'Percentage'], rows: [
          ['`1/2`', '50%', '`1/7`', '14.28% (`14 2/7%`)', '`1/12`', '8.33% (`8 1/3%`)'],
          ['`1/3`', '33.33% (`33 1/3%`)', '`1/8`', '12.5% (`12 1/2%`)', '`1/13`', '7.69% (`7 9/13%`)'],
          ['`1/4`', '25%', '`1/9`', '11.11% (`11 1/9%`)', '`1/14`', '7.14% (`7 1/7%`)'],
          ['`1/5`', '20%', '`1/10`', '10%', '`1/15`', '6.67% (`6 2/3%`)'],
          ['`1/6`', '16.67% (`16 2/3%`)', '`1/11`', '9.09% (`9 1/11%`)', '`1/16`', '6.25% (`6 1/4%`)']
        ] },
        { t: 'h', text: 'Percentage change, successive change, and price–consumption balance' },
        { t: 'p', text: 'Percentage change is always measured against the **original (old)** value: `Percentage Change = ((New − Old) / Old) × 100`. Be careful with wording: "A is 25% more than B" means `A = 1.25 B`, so B is NOT 25% less than A — instead, B is `(25 / 125) × 100 = 20%` less than A. This exact inverse rule governs **price–consumption** problems: if the price of sugar rises by `x%`, consumption must be cut by `(x / (100 + x)) × 100 %` to keep total expenditure unchanged; if price falls by `x%`, consumption can rise by `(x / (100 − x)) × 100 %`.' },
        { t: 'p', text: 'When a quantity changes **successively** by `a%` and then by `b%` (for example, a salary hike followed by a cut, or length and breadth of a rectangle both changing), the net percentage change is NOT `a + b`. Because the second change applies to the *already changed* value, the exact formula is `Net % = a + b + (a × b) / 100`, where increases are positive (`+`) and decreases are negative (`−`). For a quantity growing or depreciating at a steady rate `r%` per year for `n` years (population or machine value), apply the compound factor: `Final = Initial × (1 ± r/100)^{n}`.' },
        { t: 'formula', name: 'Successive percentage change and population growth/depreciation', html: 'Net % = a + b + <frac>ab</frac> / 100 &nbsp;&nbsp;|&nbsp;&nbsp; P<sub>n</sub> = P<sub>0</sub> (1 &plusmn; <frac>r</frac> / 100)<sup>n</sup>', vars: [['a, b', 'successive % changes (+ for increase, − for decrease)'], ['P_0, P_n', 'initial value and value after n periods at rate r%']] },
        { t: 'h', text: 'Election and examination pass-mark problems' },
        { t: 'p', text: 'Two favourite STET/TRE word problems test careful reading of the percentage base. In **election problems**, distinguish carefully between *total voters on the list*, *votes polled*, and *valid votes*. If 10% of polled votes are invalid and the winner gets 54% of **valid** votes, the loser gets `100% − 54% = 46%` of valid votes, so the winning margin is `(54% − 46%) = 8%` of valid votes (which is `8% × 90% = 7.2%` of polled votes). In **exam pass-mark problems**, equate the passing score from both students: if Student 1 gets `p_{1}%` and fails by `f` marks while Student 2 gets `p_{2}%` and exceeds the pass mark by `e` marks, then `(p_{2} − p_{1})% of Max Marks = f + e`.' },
        { t: 'callout', kind: 'shortcut', title: 'Fraction multiplier method for messy successive changes', text: 'If a value increases by `16.67%` (`+1/6`, multiplier `7/6`) and then decreases by `14.28%` (`−1/7`, multiplier `6/7`), multiplying `(7/6) × (6/7) = 1` tells you instantly that the net change is **0%**! Whenever percentages match the `1/2` to `1/16` table, fraction multipliers beat `a + b + ab/100`.' },
        { t: 'example', n: '3.1', level: 1, title: 'Two-year population change and net percentage', problem: 'The population of a town is 80,000. It increases by 10% in the first year and decreases by 5% in the second year. Find the population after 2 years and the net percentage change.', recognise: 'Two successive percentage changes (`+10%`, `−5%`) applied to an initial base of 80,000.', method: 'Compute net percentage via `a + b + ab/100`, or multiply `80,000 × 1.10 × 0.95`.', steps: [
          'Net percentage change = `10 + (−5) + (10 × (−5)) / 100 = 5 − 0.5 = +4.5%`.',
          'Population after Year 1 = `80,000 × (110 / 100) = 88,000`.',
          'Population after Year 2 = `88,000 × (95 / 100) = 880 × 95 = 83,600`.'
        ], answer: 'Population = 83,600; net increase = 4.5%.', verify: '`4.5%` of `80,000 = 4.5 × 800 = 3,600`; `80,000 + 3,600 = 83,600`.' },
        { t: 'example', n: '3.2', level: 2, title: 'Examination maximum marks and pass percentage', problem: 'In an exam, Ravi scores 32% and fails by 24 marks, while Meera scores 44% and gets 36 marks more than the pass mark. Find the maximum marks, the pass mark, and the pass percentage.', recognise: 'Two students bracketing the same pass mark → percentage gap equals sum of shortfall and surplus.', method: 'Set `(44% − 32%) of Max = 24 + 36`, solve for Max, then compute Pass Mark and Pass %.', steps: [
          'Percentage difference = `44% − 32% = 12%`.',
          'Marks difference = `24 + 36 = 60` marks (24 below pass + 36 above pass).',
          'So `12%` of Max Marks = `60` → `1% = 5` → `Max Marks = 500`.',
          'Pass mark = `32% of 500 + 24 = 160 + 24 = 184` marks.',
          'Pass percentage = `(184 / 500) × 100 = 36.8%`.'
        ], answer: 'Maximum marks = 500; Pass mark = 184; Pass percentage = 36.8%.', verify: 'Check with Meera: `44% of 500 = 220`; `220 − 36 = 184` marks — exact match.' },
        { t: 'hinglish', text: '**Hinglish recap:** `1/2` se `1/16` tak fraction-to-percentage table rat lo — calculation aadhe time mein ho jaayegi. Do lagatar badlav (`a%` aur `b%`) ke liye `a + b + ab/100` lagao (badhe toh `+`, ghate toh `−`). Exam pass-mark mein dono students ke percentage ka antar = fail marks + extra marks!' }
      ]
    },
    {
      id: 't4',
      title: '4. Ratio, Proportion, Partnership and Averages',
      level: 2,
      blocks: [
        { t: 'p', text: 'A **ratio** `a : b` compares two quantities of the **same unit** by division (`a / b`, where `b ≠ 0`). Multiplying or dividing both terms of a ratio by the same non-zero number leaves the ratio unchanged (`6 : 9 = 2 : 3`). A **proportion** states that two ratios are equal: `a : b :: c : d` means `a / b = c / d`, which gives the fundamental cross-product rule **Product of Extremes = Product of Means** (`a × d = b × c`).' },
        { t: 'h', text: 'Combining ratios and named proportionals' },
        { t: 'p', text: 'Exams routinely give separate pairwise ratios such as `A : B = 2 : 3` and `B : C = 4 : 5` and ask for the combined ratio `A : B : C`. The rule is simple: **make the common bridge variable (`B`) identical** by scaling each ratio to the LCM of its `B` values. Here `LCM(3, 4) = 12`, so scale `2 : 3` by 4 (`8 : 12`) and `4 : 5` by 3 (`12 : 15`), giving `A : B : C = 8 : 12 : 15`. The quick "inverted-N" pattern (`2×4 : 3×4 : 3×5 = 8 : 12 : 15`) gives the same answer in one glance.' },
        { t: 'table', title: 'The three named proportionals', head: ['Term', 'Setup', 'Formula', 'Example'], rows: [
          ['**Fourth proportional** to `a, b, c`', '`a : b :: c : x`', '`x = (b × c) / a`', 'Fourth proportional to `3, 5, 12` is `(5 × 12)/3 = 20`.'],
          ['**Third proportional** to `a, b`', '`a : b :: b : x`', '`x = b^{2} / a`', 'Third proportional to `4, 6` is `36 / 4 = 9`.'],
          ['**Mean proportional** between `a` and `b`', '`a : x :: x : b`', '`x = √(a × b)`', 'Mean proportional between `9` and `25` is `√225 = 15`.']
        ] },
        { t: 'h', text: 'Partnership: Capital × Time rule' },
        { t: 'p', text: 'In a business **partnership**, profits (or losses) at the end of the period are divided in proportion to each partner’s **effective investment**, defined as `Capital × Time`. If all partners invest for the *same* duration (simple partnership), profits split strictly in the ratio of capitals. If partners join late, withdraw early, or change capital mid-year (compound partnership), compute the sum of `Capital × Months` for each partner. When an active (working) partner receives a fixed salary or percentage of profit for managing the business, subtract that remuneration from total profit first, and divide the remaining profit in the `Capital × Time` ratio.' },
        { t: 'h', text: 'Averages, weighted averages and replacement shortcuts' },
        { t: 'p', text: 'The **average** (arithmetic mean) of `n` observations is `Average = (Sum of observations) / n`, which rearranges to the workhorse identity `Sum = Average × n`. Whenever you combine two groups of sizes `n_{1}, n_{2}` with averages `A_{1}, A_{2}`, do NOT average `A_{1}` and `A_{2}` unless `n_{1} = n_{2}`! Always use the **weighted average**: `A_{combined} = (n_{1}A_{1} + n_{2}A_{2}) / (n_{1} + n_{2})`.' },
        { t: 'list', items: [
          '**Consecutive numbers / AP shortcut:** For any arithmetic progression (consecutive integers, consecutive even/odd numbers, or multiples of `k`), the average equals `(First + Last) / 2`, which is also the exact **middle term** when `n` is odd.',
          '**Replacement shortcut:** When one member of a group of `n` people (value `Old`) is replaced by a new member (value `New`) and the group average changes by `ΔAvg`: `New = Old + n × ΔAvg` (for an increase) or `New = Old − n × ΔAvg` (for a decrease).',
          '**Addition / removal of one member:** If a new person joins `n` people (making `n + 1`) and the average rises from `A` to `A + d`, then `New = A + (n + 1) × d` (or `New_Avg + n × d`).'
        ] },
        { t: 'callout', kind: 'analogy', title: 'Average as equal-height stacks of coins', text: 'Think of 15 students each holding a stack of 48 coins. If one student with 42 coins leaves and a new student enters, and afterwards *every* one of the 15 stacks rises by 0.6 coins, the newcomer must have brought enough coins to replace the missing 42 **plus** `15 × 0.6 = 9` extra coins to distribute across all 15 stacks — so `42 + 9 = 51`!' },
        { t: 'example', n: '4.1', level: 2, title: 'Combining ratios and compound partnership profit split', problem: '(a) If `A : B = 2 : 3` and `B : C = 4 : 5`, find `A : B : C`. (b) P invests ₹40,000 for 12 months, Q invests ₹50,000 for 8 months, and R invests ₹60,000 for 6 months. Out of a total profit of ₹93,000, find each partner’s share.', recognise: '(a) Bridge variable `B` links two ratios. (b) Different capitals and durations → profit ratio = `Capital × Time`.', method: 'Equalise `B` via LCM(3, 4); simplify `Capital × Months` ratios and split ₹93,000 proportionally.', steps: [
          'For (a): `A : B = 2 : 3 = 8 : 12` and `B : C = 4 : 5 = 12 : 15` → `A : B : C = 8 : 12 : 15`.',
          'For (b): Drop three zeros from capitals (`40, 50, 60`) and multiply by months: `P : Q : R = (40 × 12) : (50 × 8) : (60 × 6) = 480 : 400 : 360`.',
          'Divide each term by `HCF(480, 400, 360) = 40`: `P : Q : R = 12 : 10 : 9`.',
          'Sum of ratio parts = `12 + 10 + 9 = 31`. One ratio part = `93,000 ÷ 31 = ₹3,000`.',
          'Shares: `P = 12 × 3,000 = ₹36,000`, `Q = 10 × 3,000 = ₹30,000`, `R = 9 × 3,000 = ₹27,000`.'
        ], answer: '(a) 8 : 12 : 15; (b) P = ₹36,000, Q = ₹30,000, R = ₹27,000.', verify: '`36,000 + 30,000 + 27,000 = ₹93,000`.' },
        { t: 'example', n: '4.2', level: 2, title: 'Replacement average shortcut', problem: 'The average weight of 15 students in a class is 48 kg. One student weighing 42 kg leaves and a new student joins, causing the average weight of the class to increase by 0.6 kg. Find the weight of the new student.', recognise: 'Exact 1-for-1 replacement in a fixed group of `n = 15` → use `New = Old + n × ΔAvg`.', method: 'Add `15 × 0.6` to the outgoing student’s weight of 42 kg.', steps: [
          'Group size remains `n = 15`; average increases by `ΔAvg = +0.6 kg`.',
          'Total weight increase across the class = `15 × 0.6 = 9 kg`.',
          'Therefore, `New student’s weight = 42 + 9 = 51 kg`.'
        ], answer: '51 kg.', verify: 'Old total = `15 × 48 = 720 kg`; new total = `15 × 48.6 = 729 kg`; `729 − (720 − 42) = 51 kg`.' },
        { t: 'hinglish', text: '**Hinglish recap:** Ratio jodte waqt common letter (`B`) ko barabar karo. Partnership ka ek hi rule hai: **Profit ∝ Capital × Time**. Average mein jab ek member replace hota hai, toh `New = Old ± n × (Average mein badlav)` — poora sum nikalne ki zaroorat hi nahi!' }
      ]
    },
    {
      id: 't5',
      title: '5. Profit, Loss and Discount',
      level: 2,
      blocks: [
        { t: 'p', text: 'Commercial arithmetic revolves around three prices for any item: **Cost Price (CP)** — what the seller pays to buy or produce it; **Marked Price (MP)** (also called List Price or MRP) — the tag price printed on the item; and **Selling Price (SP)** — the actual amount paid by the buyer after any discount. Every mistake in this chapter happens when a student mixes up which price belongs in the **denominator**.' },
        { t: 'svg', svg: pldSvg, title: 'The CP – MP – SP commercial arithmetic chain', caption: 'Profit % and Loss % are always anchored on CP; Discount % is always anchored on MP. Both paths meet at SP.' },
        { t: 'terms', items: [
          ['Profit & Profit %', '`Profit = SP − CP` (when `SP > CP`). `Profit % = (Profit / CP) × 100`. Thus `SP = CP × (100 + P%) / 100`.'],
          ['Loss & Loss %', '`Loss = CP − SP` (when `CP > SP`). `Loss % = (Loss / CP) × 100`. Thus `SP = CP × (100 − L%) / 100`.'],
          ['Discount & Discount %', '`Discount = MP − SP`. `Discount % = (Discount / MP) × 100`. Thus `SP = MP × (100 − D%) / 100`.'],
          ['Markup %', 'Percentage by which MP is raised above CP: `Markup % = ((MP − CP) / CP) × 100`.']
        ] },
        { t: 'h', text: 'The master CP–MP link, successive discounts, and dishonest dealers' },
        { t: 'p', text: 'Since `SP = CP × (100 + P)/100` and simultaneously `SP = MP × (100 − D)/100`, equating the two expressions for SP produces one of the highest-utility formulas in all of aptitude: `MP / CP = (100 + P%) / (100 − D%)`. If there is a loss of `L%`, replace `+ P%` with `− L%`. With this single ratio, you can jump directly between CP, MP, profit %, and discount % without ever computing SP.' },
        { t: 'p', text: 'When a store advertises **successive discounts** of `d_{1}%` and `d_{2}%` (for example, "20% + 10% off"), the second discount is applied to the *already reduced* price, NOT the original MP. Hence the single equivalent discount is `D_{eq} = d_{1} + d_{2} − (d_{1} × d_{2}) / 100`. Notice the minus sign: `20% + 10%` gives `20 + 10 − 2 = 28%` off, never `30%`. For three successive discounts, multiply the remaining factors: `SP = MP × (1 − d_{1}/100)(1 − d_{2}/100)(1 − d_{3}/100)`.' },
        { t: 'p', text: 'In **dishonest dealer (false weight)** problems, a trader claims to sell at Cost Price but secretly uses a lighter weight (say, `800 g` instead of `1,000 g`). Remember: the trader’s actual cost is only for the `800 g` that left the shop, while the customer pays for `1,000 g`. Therefore, `Profit % = ((True weight − False weight) / False weight) × 100 = (Error / False weight) × 100`. Never put the true weight (`1,000 g`) in the denominator!' },
        { t: 'callout', kind: 'trap', title: 'The same-SP equal-gain/loss trap (ALWAYS a loss!)', text: 'Suppose a dealer sells two items at the **same Selling Price** (`SP_{1} = SP_{2}`), gaining `x%` on one and losing `x%` on the other. Beginners jump to "no profit, no loss" — which is **false**! Because the loss-making item had a *higher* Cost Price than the profit-making item, the rupee loss is strictly bigger than the rupee gain. The transaction ALWAYS results in a **net loss of `x^{2} / 100 %`**. (By contrast, if two items have the **same Cost Price** and are sold at `+x%` and `−x%`, then the net result truly is 0% — no profit, no loss.)' },
        { t: 'formula', name: 'Successive discount, dishonest dealer, and same-SP trap', html: 'D<sub>eq</sub> = d<sub>1</sub> + d<sub>2</sub> &minus; <frac>d<sub>1</sub>d<sub>2</sub></frac> / 100 &nbsp;|&nbsp; False-wt Gain % = <frac>Error</frac> / False wt &times; 100 &nbsp;|&nbsp; Same-SP Loss % = <frac>x<sup>2</sup></frac> / 100', vars: [['d_1, d_2', 'two successive discount percentages'], ['Error', 'True weight − False weight given to customer'], ['x', 'equal gain % and loss % on two items sold at identical SP']] },
        { t: 'example', n: '5.1', level: 2, title: 'Markup, discount, and working back to CP and MP', problem: 'A shopkeeper marks his goods 40% above the Cost Price and allows a 15% discount on the Marked Price. Find his profit percentage. If an article sells for ₹1,190, find its CP and MP.', recognise: 'Markup % and Discount % given → set `CP = 100` to find Profit %, then scale linearly to `SP = 1,190`.', method: 'Trace `CP = 100 → MP = 140 → SP = 140 × 0.85 = 119`.', steps: [
          'Assume `CP = 100`. Markup of 40% gives `MP = 100 + 40 = 140`.',
          'Discount of 15% on MP: `15% of 140 = 21`, so `SP = 140 − 21 = 119`.',
          'Since `CP = 100` and `SP = 119`, `Profit % = 19%`.',
          'Now scale to actual `SP = ₹1,190`: `119 parts = ₹1,190` → `1 part = ₹10`.',
          'Therefore `CP = 100 × 10 = ₹1,000` and `MP = 140 × 10 = ₹1,400`.'
        ], answer: 'Profit = 19%; CP = ₹1,000; MP = ₹1,400.', verify: 'Check `MP/CP = 1400/1000 = 1.4` and `(100 + 19)/(100 − 15) = 119/85 = 1.4` — exact match.' },
        { t: 'example', n: '5.2', level: 2, title: 'Same-SP trap and dishonest dealer false weight', problem: '(a) A trader sells two laptops for ₹24,000 each — one at a 20% profit and the other at a 20% loss. Find his overall profit or loss percentage and rupee amount. (b) A dishonest grocer claims to sell rice at Cost Price but uses an 800 g weight for 1 kg. Find his gain percentage.', recognise: '(a) Same SP with equal `+20%` and `−20%` → guaranteed loss of `x^{2}/100 %`. (b) False weight → `Error / False weight × 100`.', method: 'Compute both CPs explicitly to verify the `x^{2}/100` shortcut; apply `200 / 800 × 100` for Part (b).', steps: [
          'For (a) shortcut: `Net Loss % = 20^{2} / 100 = 400 / 100 = 4% loss`.',
          'Verify in rupees: `CP_{1} = 24,000 / 1.20 = ₹20,000`; `CP_{2} = 24,000 / 0.80 = ₹30,000`.',
          'Total CP = `₹50,000`; Total SP = `24,000 × 2 = ₹48,000` → `Net Loss = ₹2,000`, which is `(2,000 / 50,000) × 100 = 4%`.',
          'For (b): `True weight = 1,000 g`, `False weight = 800 g`, `Error = 200 g`.',
          '`Gain % = (200 / 800) × 100 = 25%`.'
        ], answer: '(a) 4% loss (₹2,000 loss); (b) 25% profit.', verify: 'In (b), trader buys 800 g for ₹800 (at ₹1/g) and collects ₹1,000 → profit ₹200 on ₹800 = 25%.' },
        { t: 'hinglish', text: '**Hinglish recap:** Profit/Loss hamesha **CP** par nikalta hai, aur Discount hamesha **MP** par. Ek hi SP par `x%` profit aur `x%` loss ho toh kabhi "no loss" mat lagana — hamesha **`x^{2}/100 %` ka LOSS** hota hai! Beimaan dukandaar ke sawal mein neeche hamesha **kam wala (false) weight** rakho: `(Error / False wt) × 100`.' }
      ]
    },
    {
      id: 't6',
      title: '6. Simple Interest (SI) and Compound Interest (CI)',
      level: 2,
      blocks: [
        { t: 'p', text: 'When money is borrowed or deposited, **interest** is the fee paid for using the **Principal (`P`)** over **Time (`T` years)** at an annual **Rate (`R%` per annum)**. The total money repaid at the end is the **Amount (`A = P + Interest`)**. What separates **Simple Interest (SI)** from **Compound Interest (CI)** is how interest behaves after the first period: under SI, interest is always computed on the *original* principal `P` (so interest earned each year is identical), whereas under CI, each period’s interest is added to the principal so that future interest earns **interest on interest**.' },
        { t: 'h', text: 'Core formulas and compounding frequencies' },
        { t: 'p', text: 'For Simple Interest, `SI = (P × R × T) / 100` and `A = P + SI = P(1 + RT/100)`. If time is given in months, divide by 12 (`T = m / 12`); if in days, divide by 365 (`T = d / 365`). For Compound Interest compounded annually, `A = P(1 + R/100)^{T}` and `CI = A − P`. Notice a critical exam fact: for **1 year compounded annually**, `SI` and `CI` are **exactly equal** (`P × R / 100`). Differences appear only from the second compounding period onwards.' },
        { t: 'table', title: 'Adjusting Rate (R) and Time (T) for compounding frequency', head: ['Compounding frequency', 'Periods per year', 'Effective rate per period', 'Total periods `n`', 'Amount formula `A`'], rows: [
          ['Annually', '1', '`R%`', '`T`', '`P(1 + R/100)^{T}`'],
          ['Half-yearly (semi-annually)', '2', '`R/2 %`', '`2T`', '`P(1 + R/200)^{2T}`'],
          ['Quarterly', '4', '`R/4 %`', '`4T`', '`P(1 + R/400)^{4T}`'],
          ['Monthly', '12', '`R/12 %`', '`12T`', '`P(1 + R/1200)^{12T}`']
        ] },
        { t: 'h', text: 'The 2-year and 3-year CI − SI difference formulas and doubling rules' },
        { t: 'p', text: 'Bihar STET and BPSC TRE papers love asking: "The difference between Compound Interest and Simple Interest on a sum for 2 years at `R%` is ₹`D`. Find the principal `P`." Instead of expanding `(1 + R/100)^{2}` every time, note that in Year 1 both earn `PR/100`; in Year 2, CI earns an *extra* `R%` on Year 1’s interest (`PR/100`). That extra interest-on-interest is exactly `P(R/100)^{2}`! Extending the same logic to 3 years gives `CI_{3} − SI_{3} = P(R/100)^{2} × (3 + R/100)`.' },
        { t: 'formula', name: 'SI, CI, and the 2-year / 3-year CI − SI difference', html: 'SI = <frac>PRT</frac> / 100 &nbsp;|&nbsp; A = P(1 + <frac>R</frac> / 100)<sup>T</sup> &nbsp;|&nbsp; (CI &minus; SI)<sub>2 yr</sub> = P(<frac>R</frac> / 100)<sup>2</sup>', vars: [['P, R, T', 'Principal, Rate % per annum, Time in years'], ['(CI − SI)_3 yr', 'P(R/100)^2 × (3 + R/100) for 3 full years']] },
        { t: 'p', text: 'Finally, master the **doubling-time rules** because SI and CI grow in fundamentally different ways. Under **Simple Interest**, growth is **linear**: if a sum doubles in `t` years (meaning `SI = P`, so `RT = 100`, or `R = 100/t`), it adds one `P` every `t` years — so it triples (`2P` interest) in `2t` years, and becomes `k` times in `(k − 1)t` years. Under **Compound Interest**, growth is **exponential (multiplicative)**: if a sum doubles in `t` years (`× 2`), it becomes `4` times (`2^{2}`) in `2t` years, `8` times (`2^{3}`) in `3t` years, and `2^{m}` times in `m × t` years! For quick mental estimates of CI doubling time at rate `R%`, the **Rule of 72** gives `t ≈ 72 / R` years.' },
        { t: 'callout', kind: 'trap', title: 'Linear (SI) vs Exponential (CI) tripling/quadrupling trap', text: 'If a sum **doubles in 5 years**: under **Simple Interest**, it becomes **4 times** (adds `3P` interest) in `3 × 5 = 15 years`. Under **Compound Interest**, it becomes **4 times** (`2^{2}`) in just `2 × 5 = 10 years`, and in 15 years it becomes `2^{3} = 8 times`! Always read whether the question says *Simple* or *Compound* interest before multiplying.' },
        { t: 'example', n: '6.1', level: 2, title: 'Half-yearly compound interest calculation', problem: 'Find the Amount and Compound Interest on ₹16,000 at 10% per annum for 1.5 years when interest is compounded half-yearly.', recognise: 'Compounded half-yearly → halve the annual rate (`10% → 5%`) and double the years (`1.5 → 3` half-years).', method: 'Use `A = P(1 + r/100)^{n}` with `r = 5%` (`21/20`) and `n = 3`.', steps: [
          'Effective rate per half-year `r = 10% / 2 = 5%`.',
          'Number of half-year periods `n = 1.5 × 2 = 3`.',
          'Growth factor per period = `1 + 5/100 = 21/20`.',
          '`A = 16,000 × (21/20)^{3} = 16,000 × (9,261 / 8,000) = 2 × 9,261 = ₹18,522`.',
          '`CI = A − P = 18,522 − 16,000 = ₹2,522`.'
        ], answer: 'Amount = ₹18,522; Compound Interest = ₹2,522.', verify: 'Year-by-half-year check: Period 1 interest = `800` (bal `16,800`); Period 2 = `840` (bal `17,640`); Period 3 = `882` (bal `18,522`). Total CI = `800 + 840 + 882 = ₹2,522`.' },
        { t: 'example', n: '6.2', level: 2, title: 'Finding Principal from the 2-year CI − SI difference', problem: 'The difference between Compound Interest and Simple Interest on a certain sum of money for 2 years at 8% per annum is ₹128. Find the principal sum.', recognise: '2-year `CI − SI` difference and rate `R = 8%` given → directly apply `Diff = P(R/100)^{2}`.', method: 'Rearrange to `P = Diff × (100/R)^{2}`.', steps: [
          'Formula: `CI − SI = P × (R / 100)^{2}`.',
          'Substitute `Diff = 128` and `R = 8`: `128 = P × (8 / 100)^{2} = P × (64 / 10,000)`.',
          'Solve for `P`: `P = (128 × 10,000) / 64 = 2 × 10,000 = ₹20,000`.'
        ], answer: 'Principal = ₹20,000.', verify: 'Check directly: `SI = 20,000 × 8 × 2 / 100 = ₹3,200`; `CI = 20,000 × (1.08)^{2} − 20,000 = 23,328 − 20,000 = ₹3,328`; `3,328 − 3,200 = ₹128`.' },
        { t: 'hinglish', text: '**Hinglish recap:** Half-yearly mein **Rate aadha, Time dugna**; quarterly mein **Rate chauthai, Time chauguna**. Do saal ke `CI − SI` ka seedha formula hai `P(R/100)^{2}`. Doubling wale sawal mein yaad rakho: SI mein paisa **jodkar** badhta hai (`(k−1)t`), jabki CI mein paisa **guna hokar** badhta hai (`2^{m}` in `m×t` years)!' }
      ]
    },
    {
      id: 't7',
      title: '7. Time and Work, Chain Rule, and Pipes and Cisterns',
      level: 2,
      blocks: [
        { t: 'p', text: 'In school textbooks, Time and Work problems are solved with fractions: if A finishes a job in 12 days, A does `1/12` of the work per day. While mathematically sound, adding and subtracting fractions like `1/12 + 1/18 − 1/24` under exam pressure is slow and error-prone. Competitive toppers replace fractions entirely with the **LCM-Unit Method**, which turns every Time & Work and Pipes & Cisterns problem into clean integer addition and subtraction.' },
        { t: 'h', text: 'The LCM-Unit Method (fastest exam trick!)' },
        { t: 'p', text: 'Instead of assuming Total Work = `1`, set **Total Work = LCM of all given individual times** (in "units"). Then each worker’s daily rate — called their **efficiency** — is simply `Efficiency = Total Work / Individual Time` (always an exact integer!). Once you have integer units per day, you can add efficiencies when people work together, multiply by days worked to find work completed, subtract from Total Work to find remaining work, and divide by the remaining worker’s efficiency to get the exact days needed.' },
        { t: 'callout', kind: 'shortcut', title: 'Efficiency is strictly inversely proportional to time', text: 'If A is **twice as efficient** as B (`Efficiency A : B = 2 : 1`), then A takes **half the time** B takes (`Time A : B = 1 : 2`). Also, when workers receive wages for completing a job together, **wages are divided strictly in proportion to the actual work done by each person** — which equals their efficiency ratio only if everyone worked for the same number of days.' },
        { t: 'h', text: 'Working together, leaving mid-way, and the MDH/W Chain Rule' },
        { t: 'p', text: 'Three variations dominate exams: (1) **Leaving after `k` days:** multiply combined efficiency by `k`, subtract from Total Work, and divide remaining units by whoever stays. (2) **Leaving `k` days before completion:** pretend the person did *not* leave — add `k × (their daily units)` to Total Work and divide the new total by the combined efficiency of all workers! (3) **Alternate days:** compute the work done in one full 2-day (or 3-day) cycle, take the largest whole number of cycles that fits inside Total Work, and finish the leftover units day by day.' },
        { t: 'p', text: 'When a problem compares two groups of workers with different headcounts (`M`), days (`D`), daily hours (`H`), and work outputs (`W`) — for example, "18 workers working 8 hours/day finish a job in 15 days; how many days for 12 workers working 9 hours/day?" — use the universal **MDH Chain Rule**: `(M_{1} × D_{1} × H_{1}) / W_{1} = (M_{2} × D_{2} × H_{2}) / W_{2}`. If efficiency `E` also differs, include `E` in the numerator (`M D H E / W = constant`).' },
        { t: 'h', text: 'Pipes and Cisterns: inlet (+) and outlet (−) pipes' },
        { t: 'p', text: '**Pipes and Cisterns** is mathematically identical to Time and Work, with one simple sign convention: an **inlet (filling) pipe** has **positive** efficiency (`+u` units/hour), while an **outlet (emptying / leak) pipe** has **negative** efficiency (`−u` units/hour). Set Tank Capacity = `LCM` of all pipe times, sum the signed rates to get Net Flow per hour, and compute `Time = Capacity / Net Flow`. If Net Flow is positive, the tank fills; if negative, an already full tank empties.' },
        { t: 'formula', name: 'LCM-unit efficiency and the MDH Chain Rule', html: 'Time = <frac>Total Work (LCM)</frac> / Net Efficiency &nbsp;&nbsp;|&nbsp;&nbsp; <frac>M<sub>1</sub> D<sub>1</sub> H<sub>1</sub></frac> / W<sub>1</sub> = <frac>M<sub>2</sub> D<sub>2</sub> H<sub>2</sub></frac> / W<sub>2</sub>', vars: [['M, D, H', 'Number of men/workers, Days, Hours per day'], ['W', 'Quantity of work done (set W_1 = W_2 = 1 if identical job)']] },
        { t: 'example', n: '7.1', level: 2, title: 'LCM-unit method when a worker leaves mid-way', problem: 'A can complete a project in 12 days and B can complete the same project in 18 days. Both start working together, but after 4 days A leaves. In how many more days will B finish the remaining work?', recognise: 'Individual times (12, 18) with mid-way departure → use LCM-unit method.', method: 'Take Total Work = `LCM(12, 18) = 36` units, compute 4 days of joint work, then divide remainder by B’s rate.', steps: [
          'Total Work = `LCM(12, 18) = 36 units`.',
          'A’s efficiency = `36 / 12 = 3 units/day`; B’s efficiency = `36 / 18 = 2 units/day`.',
          'Combined efficiency of A + B = `3 + 2 = 5 units/day`.',
          'Work completed in the first 4 days = `4 × 5 = 20 units`.',
          'Remaining work = `36 − 20 = 16 units`. B alone finishes it in `16 / 2 = 8 more days`.'
        ], answer: '8 more days (12 days in total).', verify: 'A worked 4 days (`4/12 = 1/3`); B worked `4 + 8 = 12` days (`12/18 = 2/3`); `1/3 + 2/3 = 1` full job.' },
        { t: 'example', n: '7.2', level: 2, title: 'Inlet/outlet pipes and the MDH Chain Rule', problem: '(a) Pipe A fills a cistern in 10 hours, Pipe B fills it in 15 hours, and outlet Pipe C empties the full cistern in 30 hours. If all three pipes are opened together, how long will it take to fill the cistern? (b) 18 workers working 8 hours a day finish a task in 15 days. How many days will 12 workers working 9 hours a day take to finish the same task?', recognise: '(a) Two inlets (+) and one outlet (−) → LCM tank capacity. (b) Same work with changed M, D, H → `M_{1}D_{1}H_{1} = M_{2}D_{2}H_{2}`.', method: 'Use `LCM(10, 15, 30) = 30` units for (a); solve `18 × 8 × 15 = 12 × 9 × D_{2}` for (b).', steps: [
          'For (a): Tank capacity = `LCM(10, 15, 30) = 30 units`.',
          'Rates: `A = +3 u/h`, `B = +2 u/h`, `C = −1 u/h`. Net filling rate = `3 + 2 − 1 = +4 u/h`.',
          'Time to fill = `30 / 4 = 7.5 hours` (`7 hours 30 minutes`).',
          'For (b): Since work is identical (`W_{1} = W_{2}`), `18 × 8 × 15 = 12 × 9 × D_{2}`.',
          '`2,160 = 108 × D_{2}` → `D_{2} = 2,160 / 108 = 20 days`.'
        ], answer: '(a) 7.5 hours (7 h 30 min); (b) 20 days.', verify: 'Check (a): `7.5/10 + 7.5/15 − 7.5/30 = 0.75 + 0.50 − 0.25 = 1.00`. Check (b): `12 × 9 × 20 = 2,160 = 18 × 8 × 15`.' },
        { t: 'hinglish', text: '**Hinglish recap:** Time & Work aur Pipes mein fraction (`1/12 + 1/18`) chhodo aur **LCM-Unit Method** apnao! Total kaam = sabhi times ka LCM, phir har vyakti ki per-day units nikalo. Inlet pipe `+`, outlet/leak pipe `−`. Aur men-days-hours wale sawal mein seedha `M_{1}D_{1}H_{1}/W_{1} = M_{2}D_{2}H_{2}/W_{2}` lagao.' }
      ]
    },
    {
      id: 't8',
      title: '8. Time, Speed and Distance: Average Speed, Trains, and Boats & Streams',
      level: 3,
      blocks: [
        { t: 'p', text: 'The entire topic of motion rests on one triangle of relationships: **Distance = Speed × Time** (`D = S × T`), hence `S = D / T` and `T = D / S`. When distance is constant, speed and time are **inversely proportional** (`S_{1} / S_{2} = T_{2} / T_{1}`). Before substituting numbers into any formula, always verify **unit consistency**: never mix kilometres per hour (`km/h`) with metres (`m`) and seconds (`s`).' },
        { t: 'h', text: 'Unit conversion (5/18 vs 18/5) and Average Speed' },
        { t: 'p', text: 'Since `1 km = 1,000 m` and `1 hour = 3,600 s`, `1 km/h = 1,000 / 3,600 = 5 / 18 m/s`. Therefore, to convert **km/h → m/s** (larger unit to smaller number), multiply by **`5/18`**; to convert **m/s → km/h** (smaller unit to larger number), multiply by **`18/5`**. Memorise the common multiples of 18: `18 km/h = 5 m/s`, `36 km/h = 10 m/s`, `54 km/h = 15 m/s`, `72 km/h = 20 m/s`, `90 km/h = 25 m/s`, `108 km/h = 30 m/s`.' },
        { t: 'p', text: 'The single most tested concept in Speed & Distance is **Average Speed**, which is ALWAYS defined as `Total Distance / Total Time`. When a vehicle covers two **equal distances** at speeds `x` and `y` (such as going from Patna to Gaya at `40 km/h` and returning at `60 km/h`), the average speed is the **harmonic mean**: `Average Speed = 2xy / (x + y)` — NEVER the arithmetic mean `(x + y) / 2`! The simple average `(x + y) / 2` applies *only* when the vehicle travels for two **equal intervals of time**.' },
        { t: 'callout', kind: 'trap', title: '2xy/(x+y) vs (x+y)/2 — the #1 speed trap', text: 'If you drive from A to B at `40 km/h` and return from B to A at `60 km/h`, you spend *more time* at the slower speed (`40 km/h`) than at the faster speed (`60 km/h`). Hence your true average speed is pulled below `50 km/h` to `2 × 40 × 60 / (40 + 60) = 48 km/h`. Whenever distances are equal, `2xy / (x + y)` is ALWAYS strictly less than `(x + y) / 2` (for `x ≠ y`).' },
        { t: 'h', text: 'Relative speed and Train crossing problems' },
        { t: 'p', text: 'When two objects move simultaneously, **relative speed** measures how fast the gap between them changes: if they move in **opposite directions** (towards or away from each other), their speeds **add** (`v_{rel} = v_{1} + v_{2}`); if they move in the **same direction** (chasing or overtaking), their speeds **subtract** (`v_{rel} = |v_{1} − v_{2}|`). For **Train problems**, the crossing finishes only when the *last coach* clears the object. A pole, tree, or standing man has negligible width, so `Distance = L` (the train’s own length). A platform, bridge, or tunnel has length `P`, so `Distance = L + P`. When two trains of lengths `L_{1}` and `L_{2}` cross or overtake each other, the total distance to cover is ALWAYS `L_{1} + L_{2}` in *both* opposite and same directions!' },
        { t: 'svg', svg: trainSvg, title: 'Train crossing distances and relative speed rules', caption: 'Distance is L for a pole, L + P for a platform, and always L₁ + L₂ for two trains — while relative speed adds for opposite directions and subtracts for the same direction.' },
        { t: 'h', text: 'Boats and Streams (Downstream vs Upstream)' },
        { t: 'p', text: 'Let `u` be the speed of a boat in **still water** and `v` be the speed of the **stream (current)**, with `u > v`. Moving **downstream** (with the current), the water pushes the boat forward, so `Downstream speed D = u + v`. Moving **upstream** (against the current), the water resists the boat, so `Upstream speed U = u − v`. Adding and subtracting these two equations yields the two instant recovery formulas: **`u = (D + U) / 2`** (still-water speed) and **`v = (D − U) / 2`** (stream speed).' },
        { t: 'formula', name: 'Average speed, Train crossing, and Boats & Streams', html: 'Avg Speed<sub>equal dist</sub> = <frac>2xy</frac> / (x + y) &nbsp;|&nbsp; t<sub>trains</sub> = <frac>L<sub>1</sub> + L<sub>2</sub></frac> / v<sub>rel</sub> &nbsp;|&nbsp; u = <frac>D + U</frac> / 2 ,&nbsp; v = <frac>D &minus; U</frac> / 2', vars: [['x, y', 'speeds over two equal distances'], ['v_rel', 'v_1 + v_2 (opposite) or |v_1 − v_2| (same direction)'], ['D, U', 'Downstream speed (u + v) and Upstream speed (u − v)']] },
        { t: 'example', n: '8.1', level: 2, title: 'Average speed for a round trip and a train crossing a platform', problem: '(a) A car drives from Patna to Gaya at 40 km/h and returns along the same route at 60 km/h. Find its average speed for the whole journey. (b) A train 180 m long running at 72 km/h crosses a 220 m platform. How many seconds does it take?', recognise: '(a) Equal forward and return distances → `2xy / (x + y)`. (b) Train + platform → convert speed to m/s and use `Distance = L + P`.', method: 'Plug `40, 60` into `2xy/(x+y)`; multiply `72 × 5/18` and divide `180 + 220` by the m/s speed.', steps: [
          'For (a): `Average speed = (2 × 40 × 60) / (40 + 60) = 4,800 / 100 = 48 km/h`.',
          'For (b): Convert speed to m/s: `72 × (5 / 18) = 4 × 5 = 20 m/s`.',
          'Total distance to cross platform = `L + P = 180 + 220 = 400 m`.',
          'Time taken = `400 / 20 = 20 seconds`.'
        ], answer: '(a) 48 km/h; (b) 20 seconds.', verify: 'For (a), assume distance = `120 km`: going takes `3 h`, returning takes `2 h`, total `240 km / 5 h = 48 km/h`.' },
        { t: 'example', n: '8.2', level: 3, title: 'Two trains in opposite directions and a boat in a stream', problem: '(a) Two trains of lengths 150 m and 210 m run on parallel tracks in opposite directions at 54 km/h and 36 km/h. In how many seconds will they completely cross each other? (b) A boat covers 36 km downstream in 3 hours and 24 km upstream in 4 hours. Find the speed of the boat in still water and the speed of the stream.', recognise: '(a) Opposite directions → add speeds, add lengths. (b) Find `D` and `U`, then apply `(D ± U)/2`.', method: 'Compute `v_{rel} = 90 km/h = 25 m/s` and divide `360 m`; compute `D = 12 km/h`, `U = 6 km/h`.', steps: [
          'For (a): Total distance = `150 + 210 = 360 m`.',
          'Relative speed (opposite directions) = `54 + 36 = 90 km/h = 90 × (5 / 18) = 25 m/s`.',
          'Time to cross = `360 / 25 = 14.4 seconds`.',
          'For (b): `Downstream speed D = 36 / 3 = 12 km/h`; `Upstream speed U = 24 / 4 = 6 km/h`.',
          'Boat speed in still water `u = (12 + 6) / 2 = 9 km/h`; Stream speed `v = (12 − 6) / 2 = 3 km/h`.'
        ], answer: '(a) 14.4 seconds; (b) Boat = 9 km/h, Stream = 3 km/h.', verify: 'Check (b): `u + v = 9 + 3 = 12 km/h` (36 km in 3 h); `u − v = 9 − 3 = 6 km/h` (24 km in 4 h).' },
        { t: 'hinglish', text: '**Hinglish recap:** `km/h` ko `m/s` banana ho toh **`× 5/18`**, aur ulta karna ho toh **`× 18/5`**. Barabar doori ke liye average speed hamesha **`2xy/(x+y)`** hoti hai. Train pole paar kare toh doori `L`, platform paar kare toh `L + P`, aur do trains hamesha `L_{1} + L_{2}` chalti hain — opposite direction mein speed jodo, same direction mein ghatao. Boat mein `u = (D+U)/2` aur stream `v = (D−U)/2`.' }
      ]
    },
    {
      id: 't9',
      title: '9. Number Series and Data Interpretation (Tables, Bar Charts, Pie Charts)',
      level: 3,
      blocks: [
        { t: 'p', text: 'The final block of QA.2 tests pattern recognition and real-world numerical reading through **Number Series** and **Data Interpretation (DI)**. Together, these two topics often carry 5 to 10 high-scoring questions in a single paper — and because a single DI table, bar chart, or pie chart usually spawns 3 to 5 linked questions, mastering fast reading and approximation yields a huge score return per minute invested.' },
        { t: 'h', text: 'Decoding Number Series systematically' },
        { t: 'p', text: 'Never stare blindly at a number series hoping inspiration strikes. Follow a **3-step diagnostic checklist**: first, check how fast the numbers grow. If growth is slow and steady, take **first differences** (and if needed, **second differences** — the difference of differences). If numbers jump rapidly (doubling, tripling, or multiplying), test a **geometric** or **multiply-and-add** rule (`× 2 + 1`, `× 3 − 2`, `× n + n`). If numbers bounce up and down unpredictably, check for **two interleaved alternating series** (odd positions vs even positions) or **squares/cubes ± n** (`n^{2} ± 1`, `n^{3} ± 1`, `n^{2} + n`).' },
        { t: 'table', title: 'Six core number series families to check in order', head: ['Series family', 'Visual clue', 'Classic example & rule'], rows: [
          ['Arithmetic (AP)', 'Constant difference between consecutive terms', '`5, 11, 17, 23, 29, 35` (constant `+6`)'],
          ['Difference-of-differences', 'First differences themselves form an AP or GP', '`3, 8, 18, 33, 53, 78` (diffs `+5, +10, +15, +20, +25`)'],
          ['Geometric / Multiply-add', 'Terms double, triple, or grow explosively', '`4, 9, 19, 39, 79, 159` (`× 2 + 1` at each step)'],
          ['Squares & Cubes `± n`', 'Terms sit right next to `1, 4, 9, 16, 25` or `1, 8, 27, 64, 125`', '`2, 9, 28, 65, 126, 217` (`n^{3} + 1` for `n = 1..6`)'],
          ['Prime-based', 'Differences or terms are `2, 3, 5, 7, 11, 13, 17`', '`10, 12, 15, 20, 27, 38` (adding primes `+2, +3, +5, +7, +11`)'],
          ['Alternating (two series)', 'Values rise and fall alternately', '`2, 15, 4, 12, 6, 9, 8` (odd terms `+2`; even terms `−3`)']
        ] },
        { t: 'h', text: 'Data Interpretation: Tables, Bar Charts, and Pie Charts' },
        { t: 'p', text: 'Data Interpretation questions do not introduce any new mathematics — they combine **addition, averages, ratios, and percentage change** from Topics 3 and 4 applied to visual datasets. Before computing anything, read the **chart title, axis labels, units** (thousands, lakhs, crores, or percentages), and **legend** carefully. A classic careless error is reading a bar height as `480` when the y-axis is labelled "in thousands" (`480,000`).' },
        { t: 'list', items: [
          '**Tables:** Read row and column totals cleanly; when asked for the "highest percentage growth", compare `(Change / Old)` visually before computing every row — a smaller jump on a much smaller base often beats a larger jump on a huge base.',
          '**Bar Charts:** Compare bar heights directly for ratios (you can cancel common trailing zeros immediately, e.g., `400 : 720 = 40 : 72 = 5 : 9`). For averages across 5 bars, pick an assumed mean (like `500`), sum the signed deviations (`−100 − 20 + 100 + 40 + 220 = +240`), divide by 5 (`+48`), and add back (`500 + 48 = 548`).',
          '**Pie Charts:** A full circle is **`360° = 100%`**. Memorise the golden conversion **`1% = 3.6°`** (so `10% = 36°`, `25% = 90°`, `50% = 180°`). To find a sector’s value from its angle `θ`, compute `(θ / 360) × Total`. To find the ratio of two sectors, just take the ratio of their percentages or central angles directly — you do NOT need the grand total!'
        ] },
        { t: 'svg', svg: diBarSvg, title: 'Sample Bar Chart for Data Interpretation (2022–2026)', caption: 'Worked Example 9.2 below extracts the total, average, ratio, and percentage growth directly from these five annual enrolment bars.' },
        { t: 'callout', kind: 'recognise', title: 'Approximation & ratio shortcuts in DI', text: 'When answer options are spread apart (say `18%`, `25%`, `31%`, `42%`), round messy 4-digit numbers to 2 significant digits to eliminate 3 options in five seconds. And remember: if a pie-chart question asks for the **ratio** or **percentage difference** between Sector A and Sector B, skip multiplying by the Total completely — work directly on the percentages or degrees!' },
        { t: 'example', n: '9.1', level: 2, title: 'Solving two classic number series', problem: 'Find the missing term in each series: (a) `3, 8, 18, 33, 53, ?`  (b) `2, 9, 28, 65, 126, ?`', recognise: '(a) Moderate steady growth → check first differences. (b) Terms sit 1 above perfect cubes (`1, 8, 27, 64, 125`) → `n^{3} + 1`.', method: 'Compute successive differences for (a); verify `n^{3} + 1` for `n = 1` to `6` in (b).', steps: [
          'For (a), compute first differences: `8 − 3 = 5`, `18 − 8 = 10`, `33 − 18 = 15`, `53 − 33 = 20`.',
          'Differences increase by `+5` each step, so the next difference is `25`. Missing term = `53 + 25 = 78`.',
          'For (b), compare each term with cubes: `1^{3} + 1 = 2`, `2^{3} + 1 = 9`, `3^{3} + 1 = 28`, `4^{3} + 1 = 65`, `5^{3} + 1 = 126`.',
          'Therefore the 6th term is `6^{3} + 1 = 216 + 1 = 217`.'
        ], answer: '(a) 78; (b) 217.', verify: 'Second differences in (a) are all identically `5`; in (b), `6^{3} = 216`, plus `1 = 217`.' },
        { t: 'example', n: '9.2', level: 2, title: 'Reading totals, average, ratio and growth from the Bar Chart', problem: 'Using the Student Enrolments bar chart above (`2022: 400`, `2023: 480`, `2024: 600`, `2025: 540`, `2026: 720`), find: (a) the 5-year average enrolment, (b) the ratio of 2022 to 2026 enrolments, and (c) the percentage growth from 2022 to 2026 and from 2023 to 2024.', recognise: 'Standard 4-part DI question set: sum/average, simplified ratio, and percentage change.', method: 'Sum all five bars and divide by 5; reduce `400 : 720`; compute `(New − Old)/Old × 100`.', steps: [
          'Total enrolments = `400 + 480 + 600 + 540 + 720 = 2,740`.',
          '(a) 5-year average = `2,740 / 5 = 548 students/year`.',
          '(b) Ratio `2022 : 2026 = 400 : 720`. Divide both by `HCF(400, 720) = 80` → `5 : 9`.',
          '(c) Growth `2022 → 2026`: `((720 − 400) / 400) × 100 = (320 / 400) × 100 = 80%`.',
          'Growth `2023 → 2024`: `((600 − 480) / 480) × 100 = (120 / 480) × 100 = (1/4) × 100 = 25%`.'
        ], answer: '(a) 548; (b) 5 : 9; (c) +80% (2022–2026) and +25% (2023–2024).', verify: 'Assumed mean check for average (base `500`): `(−100 − 20 + 100 + 40 + 220)/5 = +240/5 = +48` → `500 + 48 = 548`.' },
        { t: 'hinglish', text: '**Hinglish recap:** Number series mein pehle **difference** nikalo; agar numbers tezi se badhein toh `×` ya square/cube (`n^{2} ± 1`, `n^{3} ± 1`) dekho; upar-neeche jaye toh alternating series check karo. Pie chart ka golden number hai **`1% = 3.6°`** (`360° = 100%`). DI mein ratio ya percentage difference poochha ho toh grand total se multiply karne ka time bachao!' }
      ]
    },
    {
      id: 't10',
      title: '10. Exam Facts, Quantitative Aptitude Shortcuts, Traps and Revision Strategy',
      level: 2,
      blocks: [
        { t: 'p', text: 'Knowing the formulas is only half the battle in Bihar STET and BPSC TRE; the other half is **avoiding the deliberate traps** exam setters build into MCQ distractors and managing your clock so easy arithmetic marks are never left unattempted. Every wrong option in a competitive aptitude MCQ is engineered from a specific mistake — such as using `(x + y)/2` instead of `2xy/(x + y)`, calculating profit on SP instead of CP, or forgetting to halve the rate for half-yearly CI.' },
        { t: 'h', text: 'Master table of high-frequency Quantitative Aptitude traps' },
        { t: 'table', title: 'Top 10 exam traps and their exact truths', head: ['Common exam trap (wrong distractor)', 'Exact mathematical truth'], rows: [
          ['"Average speed for equal distances at `x` and `y` is `(x + y)/2`"', 'False — equal distances ALWAYS use the harmonic mean **`2xy / (x + y)`**; `(x + y)/2` is only for equal *time*.'],
          ['"Profit % = `(Profit / SP) × 100`"', 'False — Profit % and Loss % are ALWAYS calculated on **CP** (and Discount % on **MP**), unless the question explicitly specifies otherwise.'],
          ['"Selling two items at the same SP for `+x%` and `−x%` gives no profit, no loss"', 'False — it ALWAYS produces a **net loss of `x^{2}/100 %`**.'],
          ['"`HCF × LCM = a × b × c` for three numbers"', 'False — `HCF × LCM = product` holds **strictly for two numbers**.'],
          ['"`48 ÷ 6 × 2 = 48 ÷ 12 = 4`"', 'False — `÷` and `×` run **left to right**, giving `8 × 2 = 16`. Only `48 ÷ 6 of 2` equals `4`.'],
          ['"Successive discounts of `20%` and `10%` equal `30%` off"', 'False — `D_{eq} = 20 + 10 − (20 × 10)/100 = 28%` off.'],
          ['"Dishonest dealer using `800 g` for `1 kg` gains `20%`"', 'False — `Gain % = (200 / 800) × 100 = 25%` (divide by the **false weight** given, not `1,000 g`).'],
          ['"2-year `CI − SI` difference is `P × R / 100`"', 'False — `(CI − SI)_{2 yr} = P(R/100)^{2}`; for 1 year annually, `CI − SI = 0`.'],
          ['"Two trains in the same direction cover distance `|L_{1} − L_{2}|`"', 'False — only **speeds** subtract (`|v_{1} − v_{2}|`); **lengths ALWAYS add (`L_{1} + L_{2}`)** in both directions!'],
          ['"Bells tolling every 72 s toll `720 / 72 = 10` times in 12 minutes"', 'Careful — if they start together at `t = 0`, add `+ 1` for the initial toll → **11 times**.']
        ] },
        { t: 'h', text: '5-second question recognition and option-elimination toolkit' },
        { t: 'callout', kind: 'recognise', title: 'How to spot the exact shortcut in 5 seconds', text: 'See **bar / of / ÷** → VBODMAS ladder. See **bells / lights / tiles** → LCM (coincide) or HCF (tile/cut). See **16.67%, 12.5%, 14.28%** → swap to `1/6, 1/8, 1/7`. See **two equal SPs with ±x%** → `−x^{2}/100 %` loss. See **2-year CI−SI** → `P(R/100)^{2}`. See **A in x days, B in y days** → LCM-unit method. See **train + platform** → `× 5/18` and `L + P`. See **pie chart angle** → `1% = 3.6°`.' },
        { t: 'list', items: [
          '**Unit-digit elimination:** Before multiplying `347 × 689`, check the unit digit (`7 × 9 = 63 → ends in 3`). Often 2 or 3 MCQ options end in a different digit and vanish immediately.',
          '**Divisibility elimination:** If an answer must be a multiple of `9` or `11` (for instance, in ratio splits like `5 : 9`, or compound interest with `10%` where `(11/10)^{n}` puts a factor of `11` in the Amount), check the digit sum (mod 9) or alternating digit sum (mod 11) of the options first!',
          '**Digital sum (casting out 9s):** For exact arithmetic sums and products, the digital root (repeated sum of digits mod 9) of the LHS must equal the digital root of the RHS — a fast sanity check against careless carry errors.',
          '**Two-pass exam strategy:** On Pass 1, solve every 15–30 second question (VBODMAS, divisibility, unit digit, direct percentage/ratio/average, basic SI, simple train/pipe). Mark lengthy multi-step CI or messy DI calculations for Pass 2 so you never run out of time on easy guaranteed marks.'
        ] },
        { t: 'callout', kind: 'exam', title: '7-day Quantitative Aptitude revision schedule before the exam', text: 'Days 1–2: Drill tables up to 20, squares up to 30, cubes up to 15, fraction–percentage equivalents (`1/2` to `1/16`), VBODMAS, divisibility, and HCF/LCM. Days 3–4: Solve 25 mixed problems on Percentages, Ratio/Partnership/Averages, Profit/Loss/Discount, and SI/CI (focusing on `MP/CP`, dishonest dealer, and `P(R/100)^{2}`). Days 5–6: Drill LCM-unit Time & Work, Pipes, Train/Boat conversions, Number Series, and 3 full DI sets. Day 7: Review the 18 flashcards, the trap table above, and one timed 36-question mock.' },
        { t: 'example', n: '10.1', level: 1, title: 'Exam-speed price–consumption balance using fraction conversion', problem: 'The price of sugar rises by 25%. By what percentage must a household reduce its sugar consumption so that its monthly expenditure on sugar remains unchanged?', recognise: 'Constant expenditure (`Price × Consumption = constant`) with `+25%` price rise → use `x / (100 + x) × 100` or the fraction shift `+1/4 → −1/5`.', method: 'Convert `+25%` to `+1/4`; the exact inverse reduction is `−1/(4 + 1) = −1/5 = −20%`.', steps: [
          'Method 1 (Formula): Reduction % = `(25 / (100 + 25)) × 100 = (25 / 125) × 100 = 20%`.',
          'Method 2 (Fraction shortcut): Price moves from `4 → 5` (`+1/4`), so consumption must move from `5 → 4` (`−1/5 = −20%`).'
        ], answer: '20% reduction.', verify: 'Check: `1.25 × 0.80 = 1.00` (expenditure unchanged).' },
        { t: 'example', n: '10.2', level: 3, title: '3-year CI − SI difference verified by both formula and direct expansion', problem: 'Find the difference between Compound Interest and Simple Interest on ₹10,000 at 10% per annum for 3 years (compounded annually).', recognise: '3-year `CI − SI` difference → use `P(R/100)^{2} × (3 + R/100)`.', method: 'Substitute `P = 10,000` and `R = 10` into the 3-year difference formula and cross-check against `CI − SI`.', steps: [
          'Formula: `(CI − SI)_{3 yr} = P(R / 100)^{2} × (3 + R / 100)`.',
          'Substitute `P = 10,000`, `R = 10`: `10,000 × (10 / 100)^{2} × (3 + 10 / 100) = 10,000 × 0.01 × 3.1`.',
          'Compute: `100 × 3.1 = ₹310`.'
        ], answer: '₹310.', verify: 'Direct check: `SI = 10,000 × 10 × 3 / 100 = ₹3,000`; `CI = 10,000 × (1.1)^{3} − 10,000 = 13,310 − 10,000 = ₹3,310`; `3,310 − 3,000 = ₹310`.' },
        { t: 'hinglish', text: '**Hinglish recap:** Exam mein sabse zyada marks concept na aane se nahi, balki **traps** (`(x+y)/2` vs `2xy/(x+y)`, SP par profit, `x^{2}/100` bhoolna) mein phansne se katte hain. Har sawal solve karne ke baad ek second ke liye unit digit aur divisibility se option cross-check karo — accuracy 95%+ pahunch jaayegi!' }
      ]
    }
  ],
  summary: {
    points: [
      'VBODMAS priority: Vinculum (bar) → Brackets `( ) { } [ ]` → Of/Orders → Division & Multiplication (left to right) → Addition & Subtraction (left to right).',
      'Divisibility: 3 & 9 use digit sum; 4 & 8 use last 2 & 3 digits; 6 requires both 2 and 3; 11 uses alternating digit-sum difference (`0` or multiple of 11). Unit digits repeat in cycles dividing 4.',
      'HCF × LCM = `a × b` holds strictly for TWO integers. For fractions in lowest terms: `HCF = HCF(num)/LCM(den)` and `LCM = LCM(num)/HCF(den)`.',
      'Memorise fraction–percentage pairs `1/2` (`50%`) to `1/16` (`6.25%`). Successive change = `a + b + ab/100`; constant-expenditure reduction for `+x%` price rise = `x/(100 + x) × 100%`.',
      'Ratio & Average: equalise bridge variable to combine ratios; Partnership profit ∝ `Capital × Time`; Replacement average `New = Old ± n × ΔAvg`.',
      'Profit/Loss % is always on CP; Discount % is always on MP; `MP/CP = (100 + P%)/(100 − D%)`. Same-SP equal `±x%` ALWAYS yields `x^{2}/100 %` loss; dishonest dealer gain = `(Error / False weight) × 100`.',
      'Interest: `SI = PRT/100`; `A = P(1 + R/100)^{T}`; half-yearly uses `R/2, 2T`; quarterly uses `R/4, 4T`; 2-year `CI − SI = P(R/100)^{2}`; 3-year `CI − SI = P(R/100)^{2}(3 + R/100)`.',
      'Time & Work / Pipes: set Total Work = LCM of times, use signed integer efficiencies (+ inlet, − outlet), and apply `M_{1}D_{1}H_{1}/W_{1} = M_{2}D_{2}H_{2}/W_{2}`.',
      'Speed, Trains & Boats: `km/h → m/s` is `× 5/18`; equal-distance average speed = `2xy/(x + y)`; trains cover `L` (pole), `L + P` (platform), `L_{1} + L_{2}` (two trains); boats `u = (D + U)/2`, `v = (D − U)/2`.',
      'Series & DI: check differences, ratios, squares/cubes `± n`, and alternating terms; in pie charts `360° = 100%` (`1% = 3.6°`).'
    ],
    terms: [
      ['Vinculum', 'Horizontal bar over an arithmetic sub-expression; evaluated before all brackets in VBODMAS.'],
      ['Unit digit cyclicity', 'Repeating cycle (length 1, 2, or 4) of the last digit of successive powers `a^{n}`.'],
      ['HCF / LCM', 'Highest Common Factor (largest divisor of all numbers) and Least Common Multiple (smallest common multiple).'],
      ['Mean proportional', 'Number `x = √(ab)` satisfying `a : x :: x : b`.'],
      ['Marked Price (MP)', 'Tag or list price printed on an article; Discount % is always computed on MP.'],
      ['Compound Interest (CI)', 'Interest computed on Principal plus all accumulated prior interest (`A = P(1 + R/100)^{T}`).'],
      ['LCM-Unit Method', 'Setting Total Work = LCM of individual times so worker rates become exact integers.'],
      ['Relative Speed', 'Combined rate of approach/separation: `v_{1} + v_{2}` (opposite) or `|v_{1} − v_{2}|` (same direction).'],
      ['Downstream / Upstream', 'Boat moving with the current (`u + v`) versus against the current (`u − v`).'],
      ['Central Angle (Pie Chart)', 'Sector angle `θ = (% share) × 3.6°`, since `100% = 360°`.']
    ],
    mistakes: [
      'Evaluating `a ÷ b × c` as `a ÷ (b × c)` instead of left to right `(a ÷ b) × c`.',
      'Applying `HCF × LCM = a × b × c` to three or more numbers (it works only for two).',
      'Using `(x + y)/2` instead of `2xy/(x + y)` for average speed over equal distances.',
      'Computing Profit % on Selling Price instead of Cost Price, or Discount % on Cost Price instead of Marked Price.',
      'Concluding "no profit, no loss" when two items are sold at the same SP for `+x%` and `−x%` (always `x^{2}/100 %` loss).',
      'Dividing by True Weight (`1,000 g`) instead of False Weight in dishonest-dealer problems.',
      'Forgetting to halve `R` and double `T` for half-yearly Compound Interest, or subtracting train lengths instead of adding `L_{1} + L_{2}` in same-direction overtaking.'
    ]
  },
  formulaSheet: [
    ['VBODMAS order', 'Vinculum → ( ) { } [ ] → Of → ÷ , × (L→R) → + , − (L→R)'],
    ['HCF & LCM (2 numbers)', 'HCF(a, b) × LCM(a, b) = a × b'],
    ['HCF / LCM of fractions', 'HCF = HCF(num)/LCM(den);  LCM = LCM(num)/HCF(den)'],
    ['Successive % change', 'Net % = a + b + ab / 100'],
    ['Price–Consumption inverse', 'Cut % = x / (100 + x) × 100  (for +x% price rise)'],
    ['Proportionals', 'Mean = √(ab);  Third = b^{2}/a;  Fourth = bc/a'],
    ['Replacement average', 'New = Old ± n × ΔAvg'],
    ['CP – MP – SP master link', 'MP / CP = (100 + P%) / (100 − D%)'],
    ['Successive discount', 'D_{eq} = d_{1} + d_{2} − d_{1}d_{2} / 100'],
    ['Same-SP ±x% trap', 'Always Loss = x^{2} / 100 %'],
    ['Dishonest dealer gain %', '(Error / False weight) × 100'],
    ['Simple & Compound Interest', 'SI = PRT / 100;   A = P(1 + R/100)^{T}'],
    ['CI − SI difference', '2 yr: P(R/100)^{2};   3 yr: P(R/100)^{2}(3 + R/100)'],
    ['Chain rule (Work)', 'M_{1} D_{1} H_{1} / W_{1} = M_{2} D_{2} H_{2} / W_{2}'],
    ['Speed conversion & Avg speed', 'km/h × 5/18 = m/s;   Avg (equal dist) = 2xy / (x + y)'],
    ['Boats & Streams', 'D = u + v,  U = u − v;   u = (D + U)/2,  v = (D − U)/2'],
    ['Pie chart conversion', '360° = 100%   ⇒   1% = 3.6°']
  ],
  exam: {
    focus: [
      'Direct simplification (VBODMAS with vinculum and "of"), divisibility by 3, 8, 9, 11, and unit digit of large powers.',
      'HCF/LCM of fractions and word problems on bells tolling together, largest square tiles, and remainder divisors.',
      'Percentages (fraction table 1/2 to 1/16, successive change, price–consumption inverse, exam pass marks, elections).',
      'Commercial maths: CP–MP–SP chain, successive discounts, dishonest dealer, same-SP `x^{2}/100 %` loss trap, and 2-year `CI − SI` difference.',
      'LCM-unit Time & Work, Pipes & Cisterns, `2xy/(x+y)` average speed, train crossing (`L` vs `L + P`), boats & streams, number series, and 3–5 question DI sets.'
    ],
    note: 'No official STET/TRE PYQ texts are reproduced because verified papers with official keys are not in the repository; all 38 practice MCQs below are AI-generated (labelled) and every numerical calculation is programmatically verified.'
  },
  sources: [
    { label: 'NCERT Mathematics Textbooks — Classes 6, 7, 8, 9 & 10 (Number System, Comparing Quantities, Commercial Maths, Data Handling)' },
    { label: 'R. S. Aggarwal, Quantitative Aptitude for Competitive Examinations (S. Chand)' },
    { label: 'M. Tyra, Magical Book on Quicker Maths (BSC Publishing — LCM-unit, fraction-percentage and shortcut methods)' },
    { label: 'Bihar STET Paper II & BPSC TRE General Aptitude Syllabus Outline (QA.1 & QA.2)' }
  ],
  practice: [
    { id: 'p1', type: 'mcq', difficulty: 'E', q: 'Evaluate: `36 ÷ 6 × 3 + 2 of (10 − 6) − 4`.', options: ['10', '22', '26', '30'], answer: 1, explain: 'Bracket: `10 − 6 = 4`. Of: `2 × 4 = 8`. Left-to-right `÷, ×`: `36 ÷ 6 = 6`, `6 × 3 = 18`. Finally `18 + 8 − 4 = 22`.', label: 'AI-generated practice' },
    { id: 'p2', type: 'mcq', difficulty: 'E', q: 'Which of the following four-digit numbers is exactly divisible by 11?', options: ['4,275', '4,278', '4,279', '4,281'], answer: 2, explain: 'For `4,279`, sum of odd-place digits from right = `9 + 2 = 11` and even-place digits = `7 + 4 = 11`; difference `11 − 11 = 0`, so `4,279` is divisible by 11 (`4,279 ÷ 11 = 389`).', label: 'AI-generated practice' },
    { id: 'p3', type: 'mcq', difficulty: 'M', q: 'What is the unit digit of `8^{2025}`?', options: ['2', '4', '6', '8'], answer: 3, explain: 'Powers of 8 cycle in length 4 (`8, 4, 2, 6`). Dividing `25` by 4 gives remainder `1`, so the unit digit matches `8^{1} = 8`.', label: 'AI-generated practice' },
    { id: 'p4', type: 'mcq', difficulty: 'H', q: 'What is the remainder when `2^{31}` is divided by 5?', options: ['1', '2', '3', '4'], answer: 2, explain: 'Since `2^{4} = 16 ≡ 1 (mod 5)`, write `2^{31} = (2^{4})^{7} × 2^{3} ≡ 1^{7} × 8 = 8 ≡ 3 (mod 5)`.', label: 'AI-generated practice' },
    { id: 'p5', type: 'mcq', difficulty: 'E', q: 'Find the HCF of 36, 54, and 90.', options: ['9', '12', '18', '27'], answer: 2, explain: '`36 = 2^{2} × 3^{2}`, `54 = 2 × 3^{3}`, `90 = 2 × 3^{2} × 5`. Common minimum powers give `2^{1} × 3^{2} = 18`.', label: 'AI-generated practice' },
    { id: 'p6', type: 'mcq', difficulty: 'E', q: 'The HCF and LCM of two numbers are 12 and 180 respectively. If one number is 36, what is the other number?', options: ['48', '60', '72', '90'], answer: 1, explain: '`Other number = (HCF × LCM) / 36 = (12 × 180) / 36 = 60`.', label: 'AI-generated practice' },
    { id: 'p7', type: 'mcq', difficulty: 'M', q: 'What is the LCM of the fractions `3/4`, `6/7`, and `9/8`?', options: ['3/56', '9/4', '18', '36'], answer: 2, explain: '`LCM of fractions = LCM(3, 6, 9) / HCF(4, 7, 8) = 18 / 1 = 18`.', label: 'AI-generated practice' },
    { id: 'p8', type: 'mcq', difficulty: 'H', q: 'Find the greatest number that divides 43, 91, and 183 so as to leave the same remainder in each case.', options: ['4', '7', '9', '13'], answer: 0, explain: 'Take pairwise differences: `91 − 43 = 48`, `183 − 91 = 92`, `183 − 43 = 140`. `HCF(48, 92, 140) = 4` (each leaves remainder 3).', label: 'AI-generated practice' },
    { id: 'p9', type: 'mcq', difficulty: 'E', q: 'The fraction `1/8` expressed as a percentage is:', options: ['8.33%', '11.11%', '12.5%', '16.67%'], answer: 2, explain: '`(1 / 8) × 100 = 12.5%` (`12 1/2%`).', label: 'AI-generated practice' },
    { id: 'p10', type: 'mcq', difficulty: 'E', q: 'The price of a book is first increased by 20% and then decreased by 20%. What is the net percentage change?', options: ['No change (0%)', '4% decrease', '4% increase', '2% decrease'], answer: 1, explain: 'Successive change = `+20 − 20 + (20 × (−20))/100 = −4%` (a 4% decrease).', label: 'AI-generated practice' },
    { id: 'p11', type: 'mcq', difficulty: 'M', q: 'If the price of petrol increases by 25%, by what percentage must a motorist reduce petrol consumption so that expenditure remains unchanged?', options: ['16.67%', '20%', '25%', '33.33%'], answer: 1, explain: 'Reduction % = `x / (100 + x) × 100 = (25 / 125) × 100 = 20%`.', label: 'AI-generated practice' },
    { id: 'p12', type: 'mcq', difficulty: 'H', q: 'In an election between two candidates, 10% of the polled votes were invalid. The winner secured 54% of the valid votes and won by a majority of 1,620 votes. How many total votes were polled?', options: ['18,000', '20,000', '22,500', '25,000'], answer: 2, explain: 'Winner got 54% and loser 46% of valid votes → margin = `8%` of valid votes = `8% × 90% = 7.2%` of polled votes. Total = `1,620 / 0.072 = 22,500`.', label: 'AI-generated practice' },
    { id: 'p13', type: 'mcq', difficulty: 'E', q: 'If `A : B = 3 : 4` and `B : C = 6 : 5`, what is `A : B : C`?', options: ['9 : 12 : 10', '3 : 6 : 5', '9 : 12 : 15', '6 : 8 : 5'], answer: 0, explain: 'Equalise `B` to `LCM(4, 6) = 12`: `A : B = 9 : 12` and `B : C = 12 : 10`, giving `9 : 12 : 10`.', label: 'AI-generated practice' },
    { id: 'p14', type: 'mcq', difficulty: 'E', q: 'What is the mean proportional between 9 and 25?', options: ['12', '15', '17', '18'], answer: 1, explain: 'Mean proportional = `√(9 × 25) = √225 = 15`.', label: 'AI-generated practice' },
    { id: 'p15', type: 'mcq', difficulty: 'M', q: 'The average of 5 consecutive odd numbers is 27. What is the largest of these numbers?', options: ['29', '31', '33', '35'], answer: 1, explain: 'For 5 consecutive odd numbers, the average `27` is the middle (3rd) term. The five numbers are `23, 25, 27, 29, 31`; largest = `31`.', label: 'AI-generated practice' },
    { id: 'p16', type: 'mcq', difficulty: 'M', q: 'A invests ₹30,000 for 12 months and B invests ₹45,000 for 8 months in a business. Out of a total profit of ₹50,000, what is A’s share?', options: ['₹20,000', '₹25,000', '₹30,000', '₹35,000'], answer: 1, explain: '`A : B = (30,000 × 12) : (45,000 × 8) = 360,000 : 360,000 = 1 : 1`. So A receives half of ₹50,000 = `₹25,000`.', label: 'AI-generated practice' },
    { id: 'p17', type: 'mcq', difficulty: 'H', q: 'The average age of 10 teachers is 38 years. One teacher retires and a new 26-year-old teacher joins, causing the average age to drop by 2 years. What was the age of the retiring teacher?', options: ['42 years', '44 years', '46 years', '48 years'], answer: 2, explain: 'Replacement shortcut: average drops by 2 across 10 people (`−20 years` total), so the retiring teacher was `26 + 20 = 46 years` old.', label: 'AI-generated practice' },
    { id: 'p18', type: 'mcq', difficulty: 'E', q: 'An article bought for ₹600 is sold for ₹750. Find the profit percentage.', options: ['20%', '22.5%', '25%', '30%'], answer: 2, explain: '`Profit = 750 − 600 = ₹150`. `Profit % = (150 / 600) × 100 = 25%`.', label: 'AI-generated practice' },
    { id: 'p19', type: 'mcq', difficulty: 'E', q: 'Two successive discounts of 20% and 10% are equivalent to a single discount of:', options: ['26%', '28%', '29%', '30%'], answer: 1, explain: '`D_{eq} = 20 + 10 − (20 × 10)/100 = 30 − 2 = 28%`.', label: 'AI-generated practice' },
    { id: 'p20', type: 'mcq', difficulty: 'M', q: 'A dealer sells two bicycles at ₹4,500 each, gaining 10% on one and losing 10% on the other. What is his overall profit or loss percentage?', options: ['No profit, no loss', '1% profit', '1% loss', '2% loss'], answer: 2, explain: 'Same SP with equal `±10%` ALWAYS yields a net loss of `x^{2}/100 = 10^{2}/100 = 1% loss`.', label: 'AI-generated practice' },
    { id: 'p21', type: 'mcq', difficulty: 'M', q: 'A dishonest grocer claims to sell wheat at Cost Price but uses a 900 g weight for 1 kg. What is his profit percentage?', options: ['10%', '11.11%', '12.5%', '9.09%'], answer: 1, explain: '`Gain % = (Error / False weight) × 100 = (100 / 900) × 100 = 11 1/9% ≈ 11.11%`.', label: 'AI-generated practice' },
    { id: 'p22', type: 'mcq', difficulty: 'H', q: 'A shopkeeper marks his goods 25% above the Cost Price. What maximum discount percentage can he offer on the Marked Price to still earn a 10% profit?', options: ['10%', '12%', '15%', '16%'], answer: 1, explain: 'Let `CP = 100` → `MP = 125`, target `SP = 110`. Discount = `125 − 110 = 15` on `MP = 125` → `(15 / 125) × 100 = 12%`.', label: 'AI-generated practice' },
    { id: 'p23', type: 'mcq', difficulty: 'E', q: 'Find the Simple Interest on ₹8,000 at 7.5% per annum for 4 years.', options: ['₹2,000', '₹2,200', '₹2,400', '₹2,800'], answer: 2, explain: '`SI = (8,000 × 7.5 × 4) / 100 = 80 × 30 = ₹2,400`.', label: 'AI-generated practice' },
    { id: 'p24', type: 'mcq', difficulty: 'E', q: 'At what annual rate of Simple Interest will a sum of money double itself in 8 years?', options: ['10%', '12%', '12.5%', '15%'], answer: 2, explain: 'To double under SI, `SI = P`, so `R × T = 100` → `R = 100 / 8 = 12.5%` per annum.', label: 'AI-generated practice' },
    { id: 'p25', type: 'mcq', difficulty: 'M', q: 'Find the Compound Interest on ₹10,000 at 10% per annum for 2 years, compounded annually.', options: ['₹2,000', '₹2,050', '₹2,100', '₹2,200'], answer: 2, explain: '`A = 10,000 × (1.1)^{2} = ₹12,100`, so `CI = 12,100 − 10,000 = ₹2,100`.', label: 'AI-generated practice' },
    { id: 'p26', type: 'mcq', difficulty: 'H', q: 'What is the difference between Compound Interest and Simple Interest on ₹15,000 for 2 years at 6% per annum?', options: ['₹45', '₹54', '₹60', '₹90'], answer: 1, explain: '`Diff = P(R/100)^{2} = 15,000 × (6/100)^{2} = 15,000 × (36/10,000) = 1.5 × 36 = ₹54`.', label: 'AI-generated practice' },
    { id: 'p27', type: 'mcq', difficulty: 'E', q: 'A can finish a work in 10 days and B can finish the same work in 15 days. Working together, in how many days will they finish it?', options: ['5 days', '6 days', '7.5 days', '12.5 days'], answer: 1, explain: 'Total Work = `LCM(10, 15) = 30` units. `A = 3 u/day`, `B = 2 u/day`, combined = `5 u/day` → `30 / 5 = 6 days`.', label: 'AI-generated practice' },
    { id: 'p28', type: 'mcq', difficulty: 'M', q: 'Pipe A can fill a tank in 12 hours, while a leak B at the bottom can empty the full tank in 18 hours. If both are open simultaneously, how long will it take to fill the empty tank?', options: ['24 hours', '30 hours', '36 hours', '42 hours'], answer: 2, explain: 'Capacity = `LCM(12, 18) = 36` units. `A = +3 u/h`, `B = −2 u/h`, net = `+1 u/h` → `36 / 1 = 36 hours`.', label: 'AI-generated practice' },
    { id: 'p29', type: 'mcq', difficulty: 'M', q: 'If 15 men can complete a piece of work in 12 days, how many days will 20 men take to complete the same work?', options: ['8 days', '9 days', '10 days', '16 days'], answer: 1, explain: '`M_{1}D_{1} = M_{2}D_{2}` → `15 × 12 = 20 × D_{2}` → `D_{2} = 180 / 20 = 9 days`.', label: 'AI-generated practice' },
    { id: 'p30', type: 'mcq', difficulty: 'H', q: 'A is twice as efficient as B. Working together, they complete a job in 14 days. In how many days can A alone complete the job?', options: ['18 days', '21 days', '28 days', '42 days'], answer: 1, explain: 'Efficiency `A : B = 2 : 1` (combined `3 u/day`). Total work = `3 × 14 = 42 units`. A alone takes `42 / 2 = 21 days`.', label: 'AI-generated practice' },
    { id: 'p31', type: 'mcq', difficulty: 'E', q: 'Convert a speed of 90 km/h into metres per second (m/s).', options: ['18 m/s', '20 m/s', '25 m/s', '30 m/s'], answer: 2, explain: '`90 × (5 / 18) = 5 × 5 = 25 m/s`.', label: 'AI-generated practice' },
    { id: 'p32', type: 'mcq', difficulty: 'E', q: 'A train 150 m long passes an electric pole in 6 seconds. What is the speed of the train in km/h?', options: ['72 km/h', '80 km/h', '90 km/h', '108 km/h'], answer: 2, explain: 'Speed = `150 / 6 = 25 m/s` → `25 × (18 / 5) = 90 km/h`.', label: 'AI-generated practice' },
    { id: 'p33', type: 'mcq', difficulty: 'M', q: 'A car travels the first half of a journey at 30 km/h and the second half at 60 km/h. What is its average speed for the entire journey?', options: ['40 km/h', '42 km/h', '45 km/h', '48 km/h'], answer: 0, explain: 'Equal distances → `2xy / (x + y) = (2 × 30 × 60) / (30 + 60) = 3,600 / 90 = 40 km/h`.', label: 'AI-generated practice' },
    { id: 'p34', type: 'mcq', difficulty: 'M', q: 'A boat’s speed in still water is 11 km/h and the speed of the stream is 3 km/h. How many hours will it take to travel 56 km downstream?', options: ['3 hours', '4 hours', '5 hours', '7 hours'], answer: 1, explain: 'Downstream speed = `11 + 3 = 14 km/h`. Time = `56 / 14 = 4 hours`.', label: 'AI-generated practice' },
    { id: 'p35', type: 'mcq', difficulty: 'H', q: 'Two trains of lengths 140 m and 160 m are running in the SAME direction on parallel tracks at 60 km/h and 42 km/h respectively. How many seconds will the faster train take to completely overtake the slower train?', options: ['30 seconds', '45 seconds', '60 seconds', '75 seconds'], answer: 2, explain: 'Same direction → `v_{rel} = 60 − 42 = 18 km/h = 5 m/s`. Total length = `140 + 160 = 300 m`. Time = `300 / 5 = 60 seconds`.', label: 'AI-generated practice' },
    { id: 'p36', type: 'mcq', difficulty: 'E', q: 'Find the next number in the series: `5, 11, 17, 23, 29, ?`', options: ['33', '34', '35', '37'], answer: 2, explain: 'Arithmetic progression with common difference `+6`: `29 + 6 = 35`.', label: 'AI-generated practice' },
    { id: 'p37', type: 'mcq', difficulty: 'M', q: 'Find the next number in the series: `4, 9, 19, 39, 79, ?`', options: ['149', '158', '159', '169'], answer: 2, explain: 'Each term follows `× 2 + 1`: `79 × 2 + 1 = 158 + 1 = 159`.', label: 'AI-generated practice' },
    { id: 'p38', type: 'mcq', difficulty: 'M', q: 'In a pie chart representing a school’s annual budget, the library sector accounts for 25% of the total budget. What is the central angle of the library sector?', options: ['45°', '72°', '90°', '120°'], answer: 2, explain: 'Since `100% = 360°` (`1% = 3.6°`), `25% = 25 × 3.6° = 90°`.', label: 'AI-generated practice' }
  ],
  flashcards: [
    { q: 'What is the exact order of operations in VBODMAS?', a: 'Vinculum (bar) → Brackets `( ) { } [ ]` → Of/Orders → Division & Multiplication (left to right) → Addition & Subtraction (left to right).' },
    { q: 'State the divisibility rule for 11.', a: 'The difference between the sum of digits in odd places and the sum of digits in even places must be 0 or a multiple of 11.' },
    { q: 'How do you find the unit digit of a large power `a^{n}`?', a: 'Use the last digit of `a` and divide `n` by 4; use the remainder `r` (or `4` if `r = 0`) in the digit’s cycle.' },
    { q: 'When is `HCF × LCM = product of numbers` valid?', a: 'Strictly for TWO positive integers (`HCF(a, b) × LCM(a, b) = a × b`); it does NOT hold in general for 3 or more numbers.' },
    { q: 'Formulas for HCF and LCM of fractions?', a: 'Reduce to lowest terms first; `HCF = HCF(numerators) / LCM(denominators)` and `LCM = LCM(numerators) / HCF(denominators)`.' },
    { q: 'What are the percentage equivalents of `1/6`, `1/7`, `1/8`, `1/9`, `1/12`?', a: '`1/6 = 16.67%`, `1/7 = 14.28%`, `1/8 = 12.5%`, `1/9 = 11.11%`, `1/12 = 8.33%`.' },
    { q: 'Net percentage change for two successive changes `a%` and `b%`?', a: '`a + b + (a × b) / 100` (use `+` for increase and `−` for decrease).' },
    { q: 'If price rises by `x%`, by what % must consumption drop to keep spend fixed?', a: '`(x / (100 + x)) × 100 %`.' },
    { q: 'How is profit split in a business partnership?', a: 'In the ratio of `Capital × Time` for each partner (after deducting any fixed active-partner salary).' },
    { q: 'Shortcut when one member is replaced in a group of `n` and average changes by `ΔAvg`?', a: '`New = Old + n × ΔAvg` (if average rises) or `New = Old − n × ΔAvg` (if average falls).' },
    { q: 'Master formula linking MP, CP, Profit % and Discount %?', a: '`MP / CP = (100 + Profit %) / (100 − Discount %)`.' },
    { q: 'What happens when two items are sold at the SAME SP, one at `+x%` and one at `−x%`?', a: 'ALWAYS a net **loss** of `x^{2} / 100 %`.' },
    { q: 'Profit % formula for a dishonest dealer selling at CP with a false weight?', a: '`((True weight − False weight) / False weight) × 100 = (Error / False weight) × 100`.' },
    { q: 'Formulas for 2-year and 3-year `CI − SI` difference?', a: '2 years: `P(R/100)^{2}`; 3 years: `P(R/100)^{2} × (3 + R/100)`.' },
    { q: 'How do Rate and Time adjust for half-yearly and quarterly CI?', a: 'Half-yearly: `R/2` and `2T`; Quarterly: `R/4` and `4T`.' },
    { q: 'What is the LCM-unit method for Time & Work and Pipes?', a: 'Set Total Work = LCM of individual times; compute integer efficiencies (`+` for inlet, `−` for outlet); `Time = Work / Net Efficiency`.' },
    { q: 'Average speed for two equal distances at `x` and `y`, and `km/h → m/s` factor?', a: 'Average speed = `2xy / (x + y)`; convert `km/h → m/s` by multiplying by `5/18` (`m/s → km/h` by `18/5`).' },
    { q: 'Downstream/upstream recovery formulas and pie-chart degree rule?', a: 'Boat `u = (D + U)/2`, Stream `v = (D − U)/2`; in a pie chart, `100% = 360°` so `1% = 3.6°`.' }
  ]
});
})();
