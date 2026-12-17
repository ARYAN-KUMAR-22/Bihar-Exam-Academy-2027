/* FULL CHAPTER — Number systems: bases and positional value, conversions (including fractions), grouping between binary,
   octal and hex, binary addition, subtraction, multiplication and division, r's and (r−1)'s complements, signed numbers
   (sign-magnitude, 1's and 2's complement), overflow and sign extension, and floating point with IEEE 754.
   Covers syllabus chapter DL.1 (STET Paper II CS unit 1 "Digital logic and number systems"; TRE Classes 11–12 CS).
   Written for Bihar Exam Academy 2027 (original explanations). Worked examples with an `engine` spec are recomputed by
   tests/tests.html ("Number systems chapter") with app/js/engines.js. Practice questions are AI-generated (labelled). */
(function () {
var S = 'font-family:var(--sans)';
function t(x, y, s, o) { o = o || {}; return '<text x="' + x + '" y="' + y + '" font-size="' + (o.size || 13) + '"' + (o.anchor ? ' text-anchor="' + o.anchor + '"' : '') + (o.bold ? ' font-weight="700"' : '') + (o.mono ? ' font-family="var(--mono)"' : '') + ' fill="' + (o.fill || 'var(--ink)') + '">' + s + '</text>'; }
function rect(x, y, w, h, fill, rx) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (rx == null ? 4 : rx) + '" fill="' + fill + '" stroke="var(--line)"/>'; }
function arrow(x1, y1, x2, y2, col) { col = col || 'var(--ink2)'; var a = Math.atan2(y2 - y1, x2 - x1), h = 7;
  return '<path d="M' + x1 + ',' + y1 + ' L' + x2 + ',' + y2 + '" stroke="' + col + '" stroke-width="1.6" fill="none"/><path d="M' + (x2 - h * Math.cos(a - 0.45)).toFixed(1) + ',' + (y2 - h * Math.sin(a - 0.45)).toFixed(1) + ' L' + x2 + ',' + y2 + ' L' + (x2 - h * Math.cos(a + 0.45)).toFixed(1) + ',' + (y2 - h * Math.sin(a + 0.45)).toFixed(1) + '" stroke="' + col + '" stroke-width="1.6" fill="none"/>'; }

/* 1. Place values of 1101.101 (base 2) */
var placeSvg = (function () {
  var o = '<svg viewBox="0 0 660 190" role="img" aria-label="Place values of the binary number 1101.101. Left of the point the places are worth 8, 4, 2 and 1 (2 to the power 3, 2, 1, 0). Right of the point they are worth one half, one quarter and one eighth (2 to the power minus 1, minus 2, minus 3). The digits 1, 1, 0, 1, 1, 0, 1 give 8 + 4 + 0 + 1 + 0.5 + 0 + 0.125 = 13.625." style="' + S + '">';
  var D = ['1', '1', '0', '1', '.', '1', '0', '1'], P = ['2³', '2²', '2¹', '2⁰', '', '2⁻¹', '2⁻²', '2⁻³'], V = ['8', '4', '2', '1', '', '0.5', '0.25', '0.125'], X0 = 60, W = 66;
  D.forEach(function (d, i) { var x = X0 + i * W; if (d === '.') { o += t(x + 28, 82, '.', { anchor: 'middle', bold: true, size: 30 }); return; }
    o += t(x + 28, 30, P[i], { anchor: 'middle', size: 13, fill: 'var(--ink2)' }) + t(x + 28, 50, V[i], { anchor: 'middle', size: 12, mono: true }) + rect(x, 60, 56, 40, d === '1' ? 'var(--brand-soft)' : 'var(--surface2)') + t(x + 28, 87, d, { anchor: 'middle', bold: true, size: 20, mono: true }); });
  o += t(330, 135, '8 + 4 + 0 + 1  +  0.5 + 0 + 0.125  =  13.625', { anchor: 'middle', size: 15, bold: true, mono: true });
  o += t(330, 165, 'value = Σ digit × base^position (positions …2, 1, 0 | −1, −2 … around the point)', { anchor: 'middle', size: 12, fill: 'var(--ink2)' });
  return o + '</svg>';
})();

/* 2. Division ladder for 45 and multiplication ladder for 0.625 */
var ladderSvg = (function () {
  var o = '<svg viewBox="0 0 660 240" role="img" aria-label="Converting 45.625 to binary. Left: repeated division of 45 by 2 gives remainders 1, 0, 1, 1, 0, 1, read from bottom to top as 101101. Right: repeated multiplication of 0.625 by 2 gives whole-number parts 1, 0, 1, read from top to bottom as .101. So 45.625 is 101101.101 in binary." style="' + S + '">';
  var rows = [['45', '22', '1'], ['22', '11', '0'], ['11', '5', '1'], ['5', '2', '1'], ['2', '1', '0'], ['1', '0', '1']];
  o += t(30, 22, 'Whole part: ÷ 2, keep remainders', { bold: true, size: 12 });
  rows.forEach(function (r, i) { var y = 46 + i * 28; o += t(40, y, '2 | ' + r[0], { mono: true, size: 13 }) + t(150, y, '→ ' + r[1], { mono: true, size: 13 }) + rect(205, y - 16, 26, 22, 'var(--brand-soft)', 3) + t(218, y, r[2], { anchor: 'middle', mono: true, bold: true }); });
  o += arrow(250, 196, 250, 36, 'var(--accent)') + t(262, 120, 'read up', { size: 12, fill: 'var(--accent)' }) + t(40, 228, '45 = 101101₂', { bold: true, mono: true });
  var F = [['0.625 × 2', '1.25', '1'], ['0.25 × 2', '0.5', '0'], ['0.5 × 2', '1.0', '1']];
  o += t(370, 22, 'Fraction: × 2, keep whole parts', { bold: true, size: 12 });
  F.forEach(function (r, i) { var y = 46 + i * 28; o += t(370, y, r[0] + ' = ' + r[1], { mono: true, size: 13 }) + rect(560, y - 16, 26, 22, 'var(--accent-soft)', 3) + t(573, y, r[2], { anchor: 'middle', mono: true, bold: true }); });
  o += arrow(605, 36, 605, 112, 'var(--accent)') + t(560, 135, 'read down', { size: 12, fill: 'var(--accent)' }) + t(370, 165, '0.625 = .101₂ (stops: fraction became 0)', { size: 12, mono: true });
  o += t(370, 228, '45.625 = 101101.101₂', { bold: true, mono: true, size: 14 });
  return o + '</svg>';
})();

/* 3. Grouping 101101.101 into octal and hex */
var groupSvg = (function () {
  var o = '<svg viewBox="0 0 660 200" role="img" aria-label="Grouping bits from the binary point. For octal, groups of three: 101 101 . 101 gives 5 5 . 5, so 55.5 in octal. For hexadecimal, groups of four, padding with zeros on the outside: 0010 1101 . 1010 gives 2 D . A, so 2D.A in hex." style="' + S + '">';
  function row(y, groups, digs, label, fill) { var x = 120; o += t(20, y + 22, label, { bold: true, size: 13 });
    groups.forEach(function (g, i) { if (g === '.') { o += t(x + 6, y + 26, '.', { bold: true, size: 24 }); x += 22; return; } var w = g.length * 16 + 14; o += rect(x, y, w, 34, fill) + t(x + w / 2, y + 23, g, { anchor: 'middle', mono: true, bold: true, size: 14 }) + t(x + w / 2, y + 58, digs[i], { anchor: 'middle', bold: true, size: 16, fill: 'var(--accent)' }); x += w + 10; }); }
  row(20, ['101', '101', '.', '101'], ['5', '5', '', '5'], 'Octal (3s)', 'var(--brand-soft)');
  row(110, ['0010', '1101', '.', '1010'], ['2', 'D', '', 'A'], 'Hex (4s)', 'var(--accent-soft)');
  o += t(460, 48, '= 55.5₈', { bold: true, mono: true, size: 16 }) + t(460, 138, '= 2D.A₁₆', { bold: true, mono: true, size: 16 });
  o += t(460, 78, 'group outwards from the point;', { size: 11, fill: 'var(--ink2)' }) + t(460, 168, 'pad zeros on the outer ends', { size: 11, fill: 'var(--ink2)' });
  return o + '</svg>';
})();

/* 4. 4-bit two's complement wheel */
var wheelSvg = (function () {
  var o = '<svg viewBox="0 0 660 370" role="img" aria-label="A wheel of all sixteen 4-bit patterns. Going clockwise from 0000 at the top: 0000 is 0, 0001 is 1, up to 0111 which is 7. The next pattern 1000 is minus 8, then 1001 is minus 7, up to 1111 which is minus 1, and then back to 0000. Adding 1 moves one step clockwise. Crossing from 0111 to 1000 is overflow: 7 + 1 gives minus 8." style="' + S + '">';
  var cx = 220, cy = 185, R = 125;
  for (var i = 0; i < 16; i++) { var a = -Math.PI / 2 + i * Math.PI / 8, x = cx + R * Math.cos(a), y = cy + R * Math.sin(a), v = i < 8 ? i : i - 16, b = ('000' + i.toString(2)).slice(-4);
    o += '<circle cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="20" fill="' + (i < 8 ? 'var(--brand-soft)' : 'var(--accent-soft)') + '" stroke="var(--line)"/>' + t(x.toFixed(1), (y + 5).toFixed(1), v < 0 ? '−' + (-v) : String(v), { anchor: 'middle', bold: true, size: 13 });
    var lx = cx + (R + 40) * Math.cos(a), ly = cy + (R + 40) * Math.sin(a); o += t(lx.toFixed(1), (ly + 4).toFixed(1), b, { anchor: 'middle', mono: true, size: 11, fill: 'var(--ink2)' }); }
  o += t(cx, cy - 6, '4-bit', { anchor: 'middle', bold: true }) + t(cx, cy + 14, '2’s complement', { anchor: 'middle', size: 12 });
  var a1 = -Math.PI / 2 + 7.5 * Math.PI / 8; o += '<path d="M' + (cx + (R - 34) * Math.cos(a1)).toFixed(1) + ',' + (cy + (R - 34) * Math.sin(a1)).toFixed(1) + ' L' + (cx + (R + 24) * Math.cos(a1)).toFixed(1) + ',' + (cy + (R + 24) * Math.sin(a1)).toFixed(1) + '" stroke="var(--accent)" stroke-width="3"/>';
  o += t(430, 60, 'Patterns 0000–0111: 0 to +7', { size: 13 }) + t(430, 84, 'Patterns 1000–1111: −8 to −1', { size: 13 });
  o += t(430, 120, 'Adding 1 = one step clockwise.', { size: 13 }) + t(430, 152, 'Crossing the thick line', { size: 13, fill: 'var(--accent)', bold: true }) + t(430, 172, '(0111 → 1000) is overflow:', { size: 13, fill: 'var(--accent)' }) + t(430, 192, '7 + 1 gives −8.', { size: 13, fill: 'var(--accent)' });
  o += t(430, 232, 'Range of n bits:', { size: 13, bold: true }) + t(430, 254, '−2ⁿ⁻¹ to 2ⁿ⁻¹ − 1', { size: 13, mono: true }) + t(430, 276, '(4 bits: −8 to +7)', { size: 13, mono: true });
  return o + '</svg>';
})();

/* 5. IEEE 754 single precision layout for −13.625 */
var ieeeSvg = (function () {
  var o = '<svg viewBox="0 0 660 210" role="img" aria-label="IEEE 754 single precision has 32 bits: 1 sign bit, 8 exponent bits and 23 fraction (mantissa) bits. For minus 13.625: sign 1; exponent 10000010, which is 130 = 3 + 127; fraction 10110100000000000000000. In hexadecimal the whole pattern is C15A0000. Value = (−1) to the power S × 1.fraction × 2 to the power (E − 127)." style="' + S + '">';
  o += rect(20, 40, 30, 44, 'var(--accent-soft)') + t(35, 68, '1', { anchor: 'middle', mono: true, bold: true });
  o += rect(54, 40, 150, 44, 'var(--brand-soft)') + t(129, 68, '10000010', { anchor: 'middle', mono: true, bold: true, size: 14 });
  o += rect(208, 40, 432, 44, 'var(--surface2)') + t(424, 68, '10110100000000000000000', { anchor: 'middle', mono: true, bold: true, size: 14 });
  o += t(35, 30, 'S', { anchor: 'middle', bold: true }) + t(129, 30, 'exponent E (8 bits)', { anchor: 'middle', bold: true, size: 12 }) + t(424, 30, 'fraction / mantissa M (23 bits)', { anchor: 'middle', bold: true, size: 12 });
  o += t(35, 104, '1 bit', { anchor: 'middle', size: 11, fill: 'var(--ink2)' }) + t(129, 104, '130 = 3 + bias 127', { anchor: 'middle', size: 11, fill: 'var(--ink2)' }) + t(424, 104, 'bits after the hidden leading 1', { anchor: 'middle', size: 11, fill: 'var(--ink2)' });
  o += t(330, 138, '−13.625 = −1101.101₂ = −1.101101 × 2³', { anchor: 'middle', mono: true, size: 13 });
  o += t(330, 164, 'value = (−1)^S × 1.M × 2^(E − 127)  ·  hex C15A0000', { anchor: 'middle', mono: true, size: 13, bold: true });
  o += t(330, 194, 'Double precision: 1 + 11 + 52 bits, bias 1023', { anchor: 'middle', size: 12, fill: 'var(--ink2)' });
  return o + '</svg>';
})();

BEA.reg.lesson({
  id: 'cs-dl-number-systems', kind: 'full', exams: ['STET', 'TRE'], estMinutes: 400,
  title: 'Number Systems: Conversions, Binary Arithmetic, Complements, Signed Numbers and IEEE 754',
  sources: [
    { label: 'Standard textbooks this chapter is aligned with (concepts, not copied text): M. Morris Mano & Michael D. Ciletti, Digital Design (number systems, complements, signed binary numbers); M. Morris Mano, Computer System Architecture (data representation, floating point); Thomas L. Floyd, Digital Fundamentals; R. P. Jain, Modern Digital Electronics; NCERT Class 11 Computer Science, chapter “Encoding Schemes and Number System”.' },
    { label: 'Standard: IEEE 754-2019 (IEEE Standard for Floating-Point Arithmetic; first published 1985): binary32 single precision with 1 sign, 8 exponent and 23 fraction bits, bias 127; binary64 double precision with 1, 11 and 52 bits, bias 1023; special values zero, subnormal, infinity and NaN.' },
    { label: 'Syllabus: STET Computer Science (Paper II) unit on digital logic and number systems, and the project’s chapter list DL.1 “Number systems” (bases and positional value; conversions including fractions; binary arithmetic; sign-magnitude, 1’s and 2’s complement and ranges; floating point and IEEE 754). See docs/OFFICIAL_SYLLABUS_REGISTER.md.' },
    { label: 'Calculation engine: app/js/engines.js (E.convertBase, E.groupBits, E.complements, E.addBinary, E.subComplement, E.signedAdd, E.binMul, E.binDiv, E.ieee754, E.ieee754Decode). IEEE 754 bit patterns come from the browser’s own floating-point encoding. Every engine-tagged example is recomputed by tests/tests.html → “Number systems chapter”.' }
  ],
  verifiedNote: 'Original explanations written for this platform. Every conversion, sum, difference, product, quotient, complement, range, overflow flag and IEEE 754 bit pattern in the worked examples is recomputed by the platform’s own engines; the IEEE 754 patterns come from the computer’s own floating-point hardware, so they follow the standard exactly. No verified previous-year question text on this topic is available in this project’s sources, so none is shown as a PYQ; all practice questions are labelled AI-generated.',
  intro: {
    about: 'Computers store everything — numbers, text, pictures — as patterns of 0s and 1s. This chapter teaches how to read and write numbers in binary, octal, decimal and hexadecimal and convert between them, including fractions; how to add, subtract, multiply and divide in binary; how computers store negative numbers using sign-magnitude, 1’s complement and 2’s complement, and how to spot overflow; and how real numbers such as −13.625 or 0.1 are stored in the IEEE 754 floating-point format. Every method is shown step by step, with a check at the end.',
    why: 'Number systems is the most reliable scoring topic in digital logic: conversion, complement, range and IEEE 754 questions come in almost every computer science paper and take under a minute once the method is automatic. It is also the first chapter of NCERT Class 11 Computer Science, so as a teacher you will teach exactly these steps.',
    outcomes: [
      'Explain base, digit set and positional value, and find the largest n-digit number in any base',
      'Convert any base to decimal, including fractions, by positional value',
      'Convert decimal to any base by repeated division and repeated multiplication, and recognise non-terminating fractions',
      'Convert between binary, octal and hexadecimal by grouping bits from the point',
      'Add, subtract, multiply and divide binary numbers with carries and borrows',
      'Find r’s and (r − 1)’s complements and subtract using 1’s and 2’s complement',
      'Write a signed integer in sign-magnitude, 1’s and 2’s complement and give the range of n bits',
      'Add signed numbers in 2’s complement and detect overflow; sign-extend a number',
      'Encode a decimal number in IEEE 754 single precision and decode a hex pattern back to decimal'
    ],
    prereq: ['Powers of 2 up to 2¹⁰ = 1024', 'Long division and place value from school mathematics']
  },
  topics: [
  /* ------------------------------------------------------------ 1 */
  { id: 'd1', title: '1. Number systems, base and positional value', level: 1, blocks: [
    { t: 'p', text: 'A **number system** is a way of writing numbers with a fixed set of symbols called **digits**. The number of digits is the **base** or **radix** (r). Decimal has base 10 (digits 0–9); **binary** base 2 (0, 1); **octal** base 8 (0–7); **hexadecimal** base 16 (0–9 and A, B, C, D, E, F for 10–15). A number’s base is written as a subscript: 1011₂, 157₈, 2F₁₆, or as (1011)₂.' },
    { t: 'p', text: 'All four are **positional** (weighted) systems: each place has a weight that is a power of the base. Places to the left of the point have weights r⁰, r¹, r², …; places to the right have weights r⁻¹, r⁻², … . Computers use binary because an electronic switch has two reliable states (off/on, low/high voltage); octal and hex are short-hands for binary, since one octal digit is exactly 3 bits and one hex digit exactly 4 bits.' },
    { t: 'svg', title: 'Place values in binary', svg: placeSvg, caption: 'Each digit is multiplied by its place value; the products are added.' },
    { t: 'formula', html: 'N = d<sub>n−1</sub>r<sup>n−1</sup> + … + d<sub>1</sub>r + d<sub>0</sub> + d<sub>−1</sub>r<sup>−1</sup> + d<sub>−2</sub>r<sup>−2</sup> + …', name: 'Positional value in base r', vars: [['d', 'a digit, 0 ≤ d ≤ r − 1'], ['r', 'the base (radix)'], ['n', 'number of digits before the point']] },
    { t: 'table', title: 'The four bases', head: ['System', 'Base', 'Digits', 'Example', 'Bits per digit'], rows: [['Binary', '2', '0, 1', '1101₂', '1'], ['Octal', '8', '0–7', '725₈', '3'], ['Decimal', '10', '0–9', '469₁₀', '—'], ['Hexadecimal', '16', '0–9, A–F', '1D5₁₆', '4']] },
    { t: 'table', title: 'Counting from 0 to 15 (learn this table)', head: ['Decimal', 'Binary', 'Octal', 'Hex', 'Decimal', 'Binary', 'Octal', 'Hex'], rows: [['0', '0000', '0', '0', '8', '1000', '10', '8'], ['1', '0001', '1', '1', '9', '1001', '11', '9'], ['2', '0010', '2', '2', '10', '1010', '12', 'A'], ['3', '0011', '3', '3', '11', '1011', '13', 'B'], ['4', '0100', '4', '4', '12', '1100', '14', 'C'], ['5', '0101', '5', '5', '13', '1101', '15', 'D'], ['6', '0110', '6', '6', '14', '1110', '16', 'E'], ['7', '0111', '7', '7', '15', '1111', '17', 'F']] },
    { t: 'p', text: '**Two counting facts.** With n digits in base r you can write **rⁿ** different numbers, from 0 to **rⁿ − 1** (largest 3-digit octal = 777₈ = 8³ − 1 = 511). To write a number N in binary you need ⌊log₂ N⌋ + 1 bits (for 100: 2⁶ = 64 ≤ 100 < 128 = 2⁷, so 7 bits). Units: 4 bits = 1 **nibble**, 8 bits = 1 **byte**; 1 KB = 1024 bytes in the binary convention (1 KiB), and 1000 bytes in the SI convention.' },
    { t: 'callout', kind: 'analogy', text: 'A car’s odometer in base 10 rolls 9 → 0 and carries 1. A binary odometer has only 0 and 1, so it rolls 1 → 0 and carries at every second step: 0, 1, 10, 11, 100 …' },
    { t: 'hinglish', text: 'Base matlab kitne alag digits hain. Binary mein sirf 0 aur 1, octal mein 0 se 7, hex mein 0–9 aur A–F. Har position ka “weight” base ki power hota hai: right se 1, 2, 4, 8 … (binary). Point ke baad ½, ¼, ⅛ …' },
    { t: 'check', id: 'd1c', q: { type: 'mcq', q: 'Which is NOT a valid octal number?', options: ['157', '270', '389', '600'], answer: 2, explain: 'Octal digits are 0–7; 8 and 9 are not allowed.' } }
  ] },
  /* ------------------------------------------------------------ 2 */
  { id: 'd2', title: '2. Any base to decimal (including fractions)', level: 1, blocks: [
    { t: 'p', text: 'To convert from any base to decimal, **multiply each digit by its place value and add** (the positional formula above). For the fraction part the place values are r⁻¹, r⁻², …, that is 1/r, 1/r², … .' },
    { t: 'example', n: '2.1', level: 1, title: 'Octal to decimal',
      engine: { fn: 'convertBase', args: ['725', 8, 10], expect: { result: '469' } },
      problem: 'Convert (725)₈ to decimal.',
      steps: ['Place values (from the right): 8⁰ = 1, 8¹ = 8, 8² = 64.', '7 × 64 = 448; 2 × 8 = 16; 5 × 1 = 5.', 'Add: 448 + 16 + 5 = **469**.'],
      answer: '(725)₈ = (469)₁₀', verify: '469 ÷ 8 = 58 r 5; 58 ÷ 8 = 7 r 2; 7 → read up 725 ✓.' },
    { t: 'example', n: '2.2', level: 2, title: 'Binary with a fraction',
      engine: { fn: 'convertBase', args: ['1101.101', 2, 10], expect: { decimal: 13.625 } },
      problem: 'Convert (1101.101)₂ to decimal.',
      steps: ['Whole part: 1×8 + 1×4 + 0×2 + 1×1 = 13.', 'Fraction: 1×½ + 0×¼ + 1×⅛ = 0.5 + 0.125 = 0.625.', 'Total: **13.625**.'],
      answer: '13.625', verify: 'See the place-value figure above ✓.' },
    { t: 'example', n: '2.3', level: 2, title: 'Hex with a fraction',
      engine: { fn: 'convertBase', args: ['3A.C', 16, 10], expect: { decimal: 58.75 } },
      problem: 'Convert (3A.C)₁₆ to decimal.',
      steps: ['3 × 16 = 48; A = 10 → 10 × 1 = 10; whole part 58.', 'C = 12 → 12 × 16⁻¹ = 12/16 = 0.75.', 'Total: **58.75**.'],
      answer: '58.75', verify: '58 = 0011 1010₂ and .75 = .1100₂ → 3A.C ✓.' },
    { t: 'p', text: '**A faster way for long numbers — nested multiplication (Horner’s method).** Start with the leftmost digit; then, for each next digit, multiply what you have by the base and add the digit. For 725₈: 7 → 7 × 8 + 2 = 58 → 58 × 8 + 5 = **469**. It gives the same answer with fewer multiplications and no powers to remember, which saves time in an exam with a 5- or 6-digit hex number. For a fraction, work from the rightmost digit leftwards and divide instead: .101₂ → (1 ÷ 2 = 0.5, then (0 + 0.5) ÷ 2 = 0.25, then (1 + 0.25) ÷ 2 = 0.625).' },
    { t: 'p', text: 'The same method works for any base, even unusual ones that appear in reasoning-style questions (base 3, 5 or 7). A digit must always be **smaller than the base**: “(352)₅” is not a valid number, because 5 is not a base-5 digit. To go between two bases that are not powers of 2, such as base 5 to base 3, go through decimal: first to decimal by positional value, then from decimal by repeated division.' },
    { t: 'example', n: '2.4', level: 2, title: 'An unusual base',
      engine: { fn: 'convertBase', args: ['342', 5, 10], expect: { result: '97' } },
      problem: 'Convert (342)₅ to decimal.',
      steps: ['Check the digits: 3, 4 and 2 are all less than 5, so the number is valid.', 'Nested multiplication: 3 → 3 × 5 + 4 = 19 → 19 × 5 + 2 = **97**.', 'Or by place values: 3 × 25 + 4 × 5 + 2 × 1 = 75 + 20 + 2 = 97.'],
      answer: '(342)₅ = 97', verify: '97 ÷ 5 = 19 r 2; 19 ÷ 5 = 3 r 4; 3 ÷ 5 = 0 r 3 → read up 342 ✓.' },
    { t: 'callout', kind: 'mistake', text: 'Counting positions from 1 instead of 0. The rightmost whole-number digit has weight r⁰ = 1, not r¹.' },
    { t: 'check', id: 'd2c', q: { type: 'mcq', q: '(2F)₁₆ in decimal is:', options: ['32', '45', '47', '215'], answer: 2, explain: '2 × 16 + 15 = 47.' } }
  ] },
  /* ------------------------------------------------------------ 3 */
  { id: 'd3', title: '3. Decimal to any base: repeated division and repeated multiplication', level: 2, blocks: [
    { t: 'steps', title: 'Method', items: ['**Whole part**: divide by the new base r again and again; write each remainder; stop when the quotient is 0; read the remainders **from bottom to top**.', '**Fraction part**: multiply the fraction by r again and again; each time write the whole-number part (0 to r − 1) and keep only the fraction; stop when the fraction becomes 0 or you have enough digits; read the digits **from top to bottom**.', 'Join the two parts with the point.'] },
    { t: 'svg', title: '45.625 to binary', svg: ladderSvg, caption: 'Remainders are read upwards; fraction digits downwards.' },
    { t: 'example', n: '3.1', level: 2, title: 'Decimal with a fraction to binary',
      engine: { fn: 'convertBase', args: ['45.625', 10, 2], expect: { result: '101101.101', exact: true } },
      problem: 'Convert 45.625 to binary.',
      steps: ['45 ÷ 2 = 22 r 1; 22 ÷ 2 = 11 r 0; 11 ÷ 2 = 5 r 1; 5 ÷ 2 = 2 r 1; 2 ÷ 2 = 1 r 0; 1 ÷ 2 = 0 r 1.', 'Read up: **101101**.', '0.625 × 2 = 1.25 → 1; 0.25 × 2 = 0.5 → 0; 0.5 × 2 = 1.0 → 1; fraction now 0, stop.', 'Read down: **.101**.'],
      answer: '45.625 = (101101.101)₂', verify: '32 + 8 + 4 + 1 + 0.5 + 0.125 = 45.625 ✓.' },
    { t: 'example', n: '3.2', level: 2, title: 'Decimal to hexadecimal',
      engine: { fn: 'convertBase', args: ['2024', 10, 16], expect: { result: '7E8' } },
      problem: 'Convert 2024 to hexadecimal.',
      steps: ['2024 ÷ 16 = 126 r 8.', '126 ÷ 16 = 7 r 14 (E).', '7 ÷ 16 = 0 r 7.', 'Read up: **7E8**.'],
      answer: '(7E8)₁₆', verify: '7 × 256 + 14 × 16 + 8 = 1792 + 224 + 8 = 2024 ✓.' },
    { t: 'example', n: '3.3', level: 3, title: 'A fraction that never ends',
      engine: { fn: 'convertBase', args: ['0.1', 10, 2, 8], expect: { result: '0.00011001', exact: false } },
      problem: 'Convert 0.1 to binary (8 places).',
      steps: ['0.1 × 2 = 0.2 → 0; 0.2 × 2 = 0.4 → 0; 0.4 × 2 = 0.8 → 0; 0.8 × 2 = 1.6 → 1.', '0.6 × 2 = 1.2 → 1; 0.2 × 2 = 0.4 → 0; 0.4 → 0; 0.8 → 1 …', 'The pattern 0011 repeats for ever: 0.1 = 0.0**0011 0011** …₂.', 'To 8 places: **0.00011001**.'],
      answer: '0.00011001…₂ (non-terminating)', verify: 'A decimal fraction ends in binary only if, written as a fraction in lowest terms, its denominator is a power of 2; 0.1 = 1/10 has a factor 5 ✓.' },
    { t: 'callout', kind: 'exam', text: 'This is why 0.1 + 0.2 is not exactly 0.3 in most programming languages: 0.1 and 0.2 are stored rounded (topic 10).' },
    { t: 'hinglish', text: 'Whole part ke liye baar-baar base se bhaag do aur remainder neeche se upar padho. Fraction ke liye baar-baar base se guna karo aur poore hisse upar se neeche padho. 0.1 jaise kuch fractions binary mein kabhi khatam nahi hote.' },
    { t: 'check', id: 'd3c', q: { type: 'mcq', q: '(0.75)₁₀ in binary is:', options: ['0.01', '0.11', '0.101', '0.111'], answer: 1, explain: '0.75 × 2 = 1.5 → 1; 0.5 × 2 = 1.0 → 1.' } }
  ] },
  /* ------------------------------------------------------------ 4 */
  { id: 'd4', title: '4. Binary, octal and hex by grouping bits', level: 1, blocks: [
    { t: 'p', text: 'Because 8 = 2³ and 16 = 2⁴, conversion between binary and octal or hex needs no arithmetic. **Binary → octal**: group the bits in **3s**; **binary → hex**: group in **4s**. Group **outwards from the binary point** — to the left for the whole part, to the right for the fraction — and add zeros at the outer ends to complete a group. Then replace each group by its digit. **Octal or hex → binary**: write each digit as 3 or 4 bits. **Octal ↔ hex**: go through binary.' },
    { t: 'svg', title: 'Grouping 101101.101', svg: groupSvg, caption: 'Groups start at the point and move outwards.' },
    { t: 'example', n: '4.1', level: 1, title: 'Binary to octal and hex',
      engine: { fn: 'groupBits', args: ['1011011110', 4], expect: ['0010', '1101', '1110'] },
      problem: 'Convert 1011011110₂ to octal and hexadecimal.',
      steps: ['Octal: 1 011 011 110 → 001 011 011 110 → 1 3 3 6 → **1336₈**.', 'Hex: 10 1101 1110 → 0010 1101 1110 → 2 D E → **2DE₁₆**.'],
      answer: '1336₈ and 2DE₁₆', verify: 'Both equal 734: 1×512 + 3×64 + 3×8 + 6 = 734; 2×256 + 13×16 + 14 = 734 ✓.' },
    { t: 'example', n: '4.2', level: 2, title: 'Hex to octal through binary',
      engine: { fn: 'convertBase', args: ['3A7', 16, 8], expect: { result: '1647' } },
      problem: 'Convert (3A7)₁₆ to octal.',
      steps: ['Hex → binary (4 bits each): 3 = 0011, A = 1010, 7 = 0111 → 001110100111.', 'Regroup in 3s from the right: 001 110 100 111.', 'Octal digits: 1 6 4 7 → **1647₈**.'],
      answer: '(1647)₈', verify: '3A7₁₆ = 935 and 1647₈ = 512 + 384 + 32 + 7 = 935 ✓.' },
    { t: 'p', text: '**Why grouping works.** In binary, three neighbouring places have weights 4, 2 and 1 times some power of 8 (because 2³ = 8). So every block of three bits, taken from the point, is exactly one octal digit (0 to 7), and every block of four bits is exactly one hex digit (0 to 15). No information is lost or added, which is why the conversion needs no arithmetic at all. Converting through decimal would give the same answer but takes much longer and invites mistakes.' },
    { t: 'p', text: '**Where you will meet octal and hex.** Hexadecimal is used for memory addresses and machine code (an 8-bit byte is exactly two hex digits, so 1011 0110 is B6), and for colours in web pages (#FF8800 means red FF = 255, green 88 = 136, blue 00 = 0). Octal is used for Unix/Linux file permissions: in chmod 755, each digit is three bits rwx, so 7 = 111 = read, write and execute, and 5 = 101 = read and execute.' },
    { t: 'callout', kind: 'trap', text: 'Grouping from the left end of 1011011110 gives 101 101 111 0 — wrong. Always start at the point.' },
    { t: 'check', id: 'd4c', q: { type: 'mcq', q: '(110101)₂ in hexadecimal is:', options: ['35', 'D1', '65', '53'], answer: 0, explain: '0011 0101 → 3 5.' } }
  ] },
  /* ------------------------------------------------------------ 5 */
  { id: 'd5', title: '5. Binary addition and multiplication', level: 1, blocks: [
    { t: 'table', title: 'Rules', head: ['Addition', 'Result', 'Multiplication', 'Result'], rows: [['0 + 0', '0', '0 × 0', '0'], ['0 + 1 = 1 + 0', '1', '0 × 1 = 1 × 0', '0'], ['1 + 1', '0, carry 1 (= 10₂)', '1 × 1', '1'], ['1 + 1 + 1', '1, carry 1 (= 11₂)', '', '']] },
    { t: 'example', n: '5.1', level: 1, title: 'Addition with carries',
      engine: { fn: 'addBinary', args: ['101101', '11011'], expect: { sum: '1001000', carryOut: 1 } },
      problem: 'Add 101101₂ (45) and 11011₂ (27).',
      steps: ['Line up: 101101 + 011011.', 'Bit 0: 1 + 1 = 0 carry 1. Bit 1: 0 + 1 + 1 = 0 carry 1. Bit 2: 1 + 0 + 1 = 0 carry 1.', 'Bit 3: 1 + 1 + 1 = 1 carry 1. Bit 4: 0 + 1 + 1 = 0 carry 1. Bit 5: 1 + 0 + 1 = 0 carry 1.', 'Final carry 1 becomes a new bit: **1001000**.'],
      answer: '1001000₂ = 72', verify: '45 + 27 = 72 = 64 + 8 ✓.' },
    { t: 'p', text: '**Multiplication** is shift-and-add, exactly like decimal long multiplication but easier: for each 1 in the multiplier write the multiplicand shifted left by that bit’s position; for each 0 write zeros; then add the partial products.' },
    { t: 'example', n: '5.2', level: 2, title: 'Shift and add',
      engine: { fn: 'binMul', args: ['1101', '101'], expect: { product: '1000001', partials: ['1101', '00000', '110100'] } },
      problem: 'Multiply 1101₂ (13) by 101₂ (5).',
      steps: ['Multiplier bit 0 is 1 → 1101.', 'Bit 1 is 0 → 00000.', 'Bit 2 is 1 → 1101 shifted 2 places → 110100.', 'Add: 1101 + 110100 = **1000001**.'],
      answer: '1000001₂ = 65', verify: '13 × 5 = 65 = 64 + 1 ✓.' },
    { t: 'p', text: '**Size of the answer.** Adding two n-bit numbers gives at most n + 1 bits (the extra bit is the final carry). Multiplying an n-bit number by an m-bit number gives at most **n + m** bits: 1111 × 111 = 15 × 7 = 105 = 1101001, which is 7 bits = 4 + 3. When a computer keeps only a fixed number of bits (say 8), a final carry that does not fit means the unsigned result is too large: this is **unsigned overflow**, and the processor records it in its carry flag.' },
    { t: 'callout', kind: 'tip', text: 'Shifting a binary number one place left doubles it; one place right halves it (dropping the last bit). That is why multiplying by 2ⁿ is just a shift.' },
    { t: 'check', id: 'd5c', q: { type: 'mcq', q: '1011₂ + 0111₂ =', options: ['10010', '10000', '11110', '10100'], answer: 0, explain: '11 + 7 = 18 = 10010₂.' } }
  ] },
  /* ------------------------------------------------------------ 6 */
  { id: 'd6', title: '6. Binary subtraction (borrow) and division', level: 2, blocks: [
    { t: 'table', title: 'Subtraction rules', head: ['A − B', 'Difference', 'Borrow'], rows: [['0 − 0', '0', '0'], ['1 − 0', '1', '0'], ['1 − 1', '0', '0'], ['0 − 1', '1', '1 (borrow 2 from the next place: 10₂ − 1 = 1)']] },
    { t: 'p', text: 'Direct subtraction works like decimal: when the top bit is 0 and the bottom bit is 1, borrow from the next place to the left (that place drops by 1, this place gains 2). Example: 1010 − 0111: bit 0: 0 − 1, borrow → 10 − 1 = 1; bit 1: (1 − 1 borrowed) = 0 − 1, borrow → 1; bit 2: (0 − 1 borrowed) → borrow → 10 − 1 − 1 = 0; bit 3: 1 − 1 borrowed − 0 = 0 → **0011** (10 − 7 = 3). Computers instead subtract by **adding a complement** (topic 7), which needs only an adder.' },
    { t: 'table', title: '1010 − 0111 column by column (right to left)', head: ['Column', 'Top bit (after borrows)', 'Bottom bit', 'Action', 'Result bit'], rows: [['0', '0', '1', 'borrow from column 1 → 10 − 1', '1'], ['1', '1 − 1 = 0', '1', 'borrow from column 2 → 10 − 1', '1'], ['2', '0 − 1 → borrow from column 3 → 10 − 1 = 1', '1', '1 − 1', '0'], ['3', '1 − 1 = 0', '0', '0 − 0', '0']] },
    { t: 'p', text: '**Why computers prefer complements.** Direct subtraction needs a separate subtractor circuit and a rule for which number is bigger. With complements, A − B is turned into A + (complement of B), so the same adder circuit does both jobs; only an inverter on each bit of B (and a carry-in of 1 for the “+1”) is added. This is exactly how the adder/subtractor in an ALU is built.' },
    { t: 'p', text: '**Division** is long division with only two possible quotient digits: bring down the next bit; if the running value is at least the divisor, write 1 and subtract, otherwise write 0.' },
    { t: 'example', n: '6.1', level: 2, title: 'Binary long division',
      engine: { fn: 'binDiv', args: ['11011', '101'], expect: { quotient: '101', remainder: '10' } },
      problem: 'Divide 11011₂ (27) by 101₂ (5).',
      steps: ['1 < 101 → 0; 11 < 101 → 0; 110 ≥ 101 → 1, remainder 1.', 'Bring down 1 → 11 < 101 → 0.', 'Bring down 1 → 111 ≥ 101 → 1, remainder 10.', 'Quotient **101**, remainder **10**.'],
      answer: 'Quotient 101₂ (5), remainder 10₂ (2)', verify: '5 × 5 + 2 = 27 ✓.' },
    { t: 'example', n: '6.2', level: 2, title: 'A longer division',
      engine: { fn: 'binDiv', args: ['101101', '110'], expect: { quotient: '111', remainder: '11' } },
      problem: 'Divide 101101₂ (45) by 110₂ (6).',
      steps: ['1, 10, 101 are each less than 110 → 0, 0, 0.', '1011 ≥ 110 → 1, remainder 101.', 'Bring down 0 → 1010 ≥ 110 → 1, remainder 100.', 'Bring down 1 → 1001 ≥ 110 → 1, remainder 11.', 'Quotient **111**, remainder **11**.'],
      answer: 'Quotient 111₂ (7), remainder 11₂ (3)', verify: '7 × 6 + 3 = 45 ✓.' },
    { t: 'check', id: 'd6c', q: { type: 'mcq', q: '1100₂ − 0101₂ =', options: ['0111', '0110', '1001', '0101'], answer: 0, explain: '12 − 5 = 7 = 0111.' } }
  ] },
  /* ------------------------------------------------------------ 7 */
  { id: 'd7', title: '7. Complements and subtraction by addition', level: 2, blocks: [
    { t: 'p', text: 'Every base r has two complements. For an n-digit number N: the **(r − 1)’s complement** is (rⁿ − 1) − N: subtract each digit from r − 1. The **r’s complement** is rⁿ − N = (r − 1)’s complement + 1. In decimal these are the **9’s** and **10’s** complements; in binary the **1’s** and **2’s** complements.' },
    { t: 'table', title: 'Complements at a glance', head: ['Base', '(r − 1)’s complement', 'r’s complement', 'Example'], rows: [['10', '9’s: subtract each digit from 9', '10’s: 9’s + 1', '9’s of 2468 = 7531; 10’s = 7532'], ['2', '1’s: flip every bit', '2’s: 1’s + 1', '1’s of 0110 = 1001; 2’s = 1010'], ['8', '7’s', '8’s', '7’s of 352 = 425; 8’s = 426'], ['16', '15’s (F’s)', '16’s', '15’s of 3A = C5; 16’s = C6']] },
    { t: 'callout', kind: 'tip', text: 'Quick 2’s complement: copy bits from the right up to and including the first 1, then flip all the bits to its left. 0110100 → 1001100.' },
    { t: 'steps', title: 'A − B using 2’s complement (unsigned, n bits)', items: ['Make A and B the same length n.', 'Add A and the 2’s complement of B.', 'If there is a **carry out** of the top bit, drop it: the result is positive and is the answer.', 'If there is **no carry**, the answer is negative: take the 2’s complement of the result and put a minus sign.'] },
    { t: 'example', n: '7.1', level: 2, title: 'Positive answer',
      engine: { fn: 'subComplement', args: ['1010', '0111', '2'], expect: { addend: '1001', sumBits: '0011', carry: 1, value: 3 } },
      problem: 'Find 1010₂ − 0111₂ using 2’s complement.',
      steps: ['2’s complement of 0111: flip → 1000, add 1 → **1001**.', '1010 + 1001 = **1 0011** (carry out 1).', 'Carry → positive; drop it: **0011**.'],
      answer: '0011₂ = 3', verify: '10 − 7 = 3 ✓.' },
    { t: 'example', n: '7.2', level: 2, title: 'Negative answer',
      engine: { fn: 'subComplement', args: ['0111', '1010', '2'], expect: { addend: '0110', sumBits: '1101', carry: 0, negative: true, magnitude: '0011', value: -3 } },
      problem: 'Find 0111₂ − 1010₂ using 2’s complement.',
      steps: ['2’s complement of 1010: 0101 + 1 = **0110**.', '0111 + 0110 = **1101** (no carry).', 'No carry → negative: 2’s complement of 1101 = 0010 + 1 = **0011**.', 'Answer **−0011**.'],
      answer: '−0011₂ = −3', verify: '7 − 10 = −3 ✓.' },
    { t: 'example', n: '7.3', level: 3, title: 'With 1’s complement (end-around carry)',
      engine: { fn: 'subComplement', args: ['1010', '0111', '1'], expect: { addend: '1000', sumBits: '0010', carry: 1, magnitude: '0011', value: 3 } },
      problem: 'Find 1010₂ − 0111₂ using 1’s complement.',
      steps: ['1’s complement of 0111: **1000**.', '1010 + 1000 = **1 0010** (carry out 1).', 'Add the carry back to the result (end-around carry): 0010 + 1 = **0011**.'],
      answer: '0011₂ = 3', verify: 'Same as example 7.1 ✓.' },
    { t: 'callout', kind: 'mistake', text: 'In 2’s complement subtraction the carry is discarded; in 1’s complement subtraction it is added back. Mixing the two rules is the most common error.' },
    { t: 'check', id: 'd7c', q: { type: 'mcq', q: 'The 10’s complement of 4570 is:', options: ['5429', '5430', '5530', '4571'], answer: 1, explain: '9’s complement 5429 + 1 = 5430.' } }
  ] },
  /* ------------------------------------------------------------ 8 */
  { id: 'd8', title: '8. Signed numbers: sign-magnitude, 1’s and 2’s complement', level: 2, blocks: [
    { t: 'p', text: 'A computer stores a fixed number of bits, n. To store negative integers, the leftmost bit (MSB) is used as a **sign bit** (0 = positive, 1 = negative). There are three ways to write the rest. Positive numbers look the same in all three.' },
    { t: 'table', title: '−45 in 8 bits', head: ['Representation', 'Rule for a negative number', '−45'], rows: [['Sign-magnitude', 'sign bit 1, then the magnitude', '1 0101101'], ['1’s complement', 'flip every bit of +45', '1101 0010'], ['2’s complement', '1’s complement + 1', '1101 0011']] },
    { t: 'example', n: '8.1', level: 2, title: 'All three forms',
      engine: { fn: 'complements', args: [-45, 8], expect: { magnitude: '00101101', signMagnitude: '10101101', ones: '11010010', twos: '11010011' } },
      problem: 'Write −45 in 8-bit sign-magnitude, 1’s complement and 2’s complement.',
      steps: ['+45 = 00101101.', 'Sign-magnitude: change the sign bit → **10101101**.', '1’s complement: flip every bit → **11010010**.', '2’s complement: add 1 → **11010011**.'],
      answer: '10101101; 11010010; 11010011', verify: '2’s complement check: 11010011 = −128 + 64 + 16 + 2 + 1 = −45 ✓.' },
    { t: 'table', title: 'Range of n bits', head: ['Representation', 'Range', '8 bits', 'Zeros'], rows: [['Unsigned', '0 to 2ⁿ − 1', '0 to 255', 'one'], ['Sign-magnitude', '−(2ⁿ⁻¹ − 1) to 2ⁿ⁻¹ − 1', '−127 to +127', 'two (+0 and −0)'], ['1’s complement', '−(2ⁿ⁻¹ − 1) to 2ⁿ⁻¹ − 1', '−127 to +127', 'two (00000000 and 11111111)'], ['2’s complement', '−2ⁿ⁻¹ to 2ⁿ⁻¹ − 1', '−128 to +127', 'one']] },
    { t: 'example', n: '8.2', level: 3, title: 'The one extra negative',
      engine: { fn: 'complements', args: [-128, 8], expect: { twos: '10000000', signMagnitude: null, ones: null, ranges: { unsigned: [0, 255], signMagnitude: [-127, 127], ones: [-127, 127], twos: [-128, 127] } } },
      problem: 'Can −128 be stored in 8 bits? In which representation?',
      steps: ['Sign-magnitude and 1’s complement stop at −127, because they waste a pattern on −0.', '2’s complement has only one zero, so the pattern 10000000 is free for **−128**.', 'So −128 fits only in 2’s complement: **10000000**.'],
      answer: 'Only in 2’s complement (10000000)', verify: 'Weight of the MSB in 2’s complement is −2⁷ = −128, and all other bits are 0 ✓.' },
    { t: 'svg', title: 'The 4-bit wheel', svg: wheelSvg, caption: '2’s complement turns the number line into a circle.' },
    { t: 'p', text: '**Why 2’s complement wins**: one zero; one extra value; and the same adder adds signed and unsigned numbers — no special rule for the sign. Reading a 2’s complement number is easy: give the MSB the weight **−2ⁿ⁻¹** and the other bits their usual positive weights.' },
    { t: 'hinglish', text: 'Negative number ke liye: sign-magnitude mein sirf sign bit 1 karo; 1’s complement mein saare bits ulat do; 2’s complement mein ulat kar 1 jodo. 8 bits mein 2’s complement ki range −128 se +127 hai, baaki dono mein −127 se +127, kyunki unme do zero hote hain.' },
    { t: 'check', id: 'd8c', q: { type: 'mcq', q: 'The range of 6-bit 2’s complement numbers is:', options: ['−31 to +31', '−32 to +31', '−64 to +63', '0 to 63'], answer: 1, explain: '−2⁵ to 2⁵ − 1.' } }
  ] },
  /* ------------------------------------------------------------ 9 */
  { id: 'd9', title: '9. 2’s complement addition, overflow and sign extension', level: 3, blocks: [
    { t: 'p', text: 'To add signed numbers in 2’s complement, just add the n-bit patterns and **ignore any carry out** of the MSB. The result is correct unless the true answer is outside the range — **overflow**. The rule: overflow happens only when **both numbers have the same sign and the result has the other sign** (equivalently, the carry into the MSB differs from the carry out of it). Adding a positive and a negative number can never overflow.' },
    { t: 'example', n: '9.1', level: 2, title: 'Mixed signs: no overflow',
      engine: { fn: 'signedAdd', args: [45, -20, 8], expect: { a: '00101101', b: '11101100', sum: '00011001', carryOut: 1, overflow: false, value: 25 } },
      problem: 'Add +45 and −20 in 8-bit 2’s complement.',
      steps: ['+45 = 00101101; −20 = 2’s complement of 00010100 = 11101100.', 'Add: 00101101 + 11101100 = 1 00011001.', 'Ignore the carry out: **00011001** = +25.', 'Signs were different → no overflow is possible.'],
      answer: '00011001 = +25', verify: '45 − 20 = 25 ✓.' },
    { t: 'example', n: '9.2', level: 3, title: 'Overflow with two positives',
      engine: { fn: 'signedAdd', args: [100, 50, 8], expect: { a: '01100100', b: '00110010', sum: '10010110', carryOut: 0, overflow: true, value: -106 } },
      problem: 'Add +100 and +50 in 8-bit 2’s complement.',
      steps: ['01100100 + 00110010 = **10010110**.', 'Both inputs are positive (MSB 0) but the result has MSB 1 → **overflow**.', 'Read as 2’s complement the pattern is −106, which is wrong: the true sum 150 is above +127.'],
      answer: 'Overflow (150 does not fit in 8 bits)', verify: 'Carry into the MSB = 1, carry out = 0; they differ → overflow ✓.' },
    { t: 'example', n: '9.3', level: 3, title: 'Two negatives: with and without overflow',
      engine: { fn: 'signedAdd', args: [-20, -30, 8], expect: { sum: '11001110', carryOut: 1, overflow: false, value: -50 } },
      problem: 'Add −20 + −30, and −100 + −50, in 8 bits.',
      steps: ['−20 = 11101100, −30 = 11100010; sum 1 11001110 → drop carry → 11001110 = **−50**, sign still 1 → no overflow.', '−100 = 10011100, −50 = 11001110; sum 1 01101010 → 01101010 = +106: two negatives gave a positive → **overflow** (−150 is below −128).'],
      answer: '−50 (correct); −100 + −50 overflows', verify: 'A carry out alone does not mean overflow in signed arithmetic ✓.' },
    { t: 'p', text: '**Why the sign rule works, and the carry rule.** If the two inputs have different signs, the true sum lies between them, so it always fits. Only two large positives (or two large negatives) can push the result past the end of the range, and when that happens the sign bit flips. A circuit detects the same thing by comparing two carries: **overflow V = (carry into the MSB) XOR (carry out of the MSB)**. In example 9.2 the carry into the sign column is 1 and the carry out is 0, so V = 1. Processors store this in the overflow (V) flag, separately from the carry (C) flag used for unsigned numbers.' },
    { t: 'p', text: '**Subtraction overflow.** A − B is done as A + (−B), so overflow in subtraction happens when A and B have **different** signs and the result’s sign differs from A’s. Example in 8 bits: 100 − (−50) = 150, which does not fit, and the hardware adds 01100100 + 00110010 and sees two positives giving a negative.' },
    { t: 'p', text: '**Sign extension**: to copy a 2’s complement number into more bits, repeat the sign bit on the left. −3 in 4 bits is 1101; in 8 bits it is **1111 1101**, not 0000 1101. Positive numbers get extra 0s.' },
    { t: 'callout', kind: 'trap', text: 'Carry out ≠ overflow. In unsigned addition a carry out means the result is too big; in signed (2’s complement) addition the carry out is ignored and only the sign rule decides overflow.' },
    { t: 'check', id: 'd9c', q: { type: 'mcq', q: 'In 4-bit 2’s complement, 0110 + 0011 gives:', options: ['1001 = +9', '1001 with overflow', '0001', '1111'], answer: 1, explain: '6 + 3 = 9 > +7; two positives give MSB 1.' } }
  ] },
  /* ------------------------------------------------------------ 10 */
  { id: 'd10', title: '10. Fixed point, floating point and normalisation', level: 2, blocks: [
    { t: 'p', text: 'Integers have no fraction. To store real numbers there are two methods. **Fixed point** keeps the binary point at a fixed place (say 8 whole bits and 8 fraction bits): simple, but the range is small. **Floating point** stores a number like scientific notation, **± M × 2ᴱ**: a **mantissa** (significand) M for the digits and an **exponent** E for where the point goes, so the same bits cover very small and very large numbers.' },
    { t: 'p', text: '**A fixed-point example.** Suppose 8 bits are split as 4 whole bits and 4 fraction bits. Then 0101.1000 = 5.5, the smallest step is 2⁻⁴ = 0.0625, and the largest unsigned value is 1111.1111 = 15.9375. Every number is stored with the same absolute accuracy, but nothing above 16 or below 0.0625 (other than 0) can be stored. Money in paise or sensor readings with a known range are often stored this way, because fixed-point arithmetic is fast and exact within its range.' },
    { t: 'p', text: '**Range versus precision.** Floating point trades exact spacing for range. The mantissa decides **precision** (how many significant digits), and the exponent decides **range** (how big or small). Because the same number of mantissa bits is used at every size, the gap between neighbouring floating-point numbers grows as the numbers grow: near 1 the gap in single precision is 2⁻²³ ≈ 1.19 × 10⁻⁷, near 1,000,000 it is 2⁻⁴ = 0.0625. More exponent bits give more range; more mantissa bits give more precision.' },
    { t: 'p', text: '**Normalisation** fixes the form so each number has one pattern: move the point until exactly one 1 is before it, **1.xxxx × 2ᴱ**. Because that leading 1 is always there, IEEE 754 does not store it (the **hidden bit**), gaining one bit of precision. Example: 1101.101₂ = 1.101101 × 2³ (point moved 3 places left, so E = +3); 0.00101₂ = 1.01 × 2⁻³.' },
    { t: 'p', text: 'The exponent is stored with a **bias** added, so that it is never negative and patterns can be compared like unsigned integers: stored E = true exponent + bias, with bias 127 for single precision and 1023 for double.' },
    { t: 'check', id: 'd10c', q: { type: 'mcq', q: 'Normalised, 0.0110₂ is:', options: ['1.10 × 2⁻²', '0.110 × 2⁻¹', '1.10 × 2²', '11.0 × 2⁻³'], answer: 0, explain: 'Move the point 2 places right: exponent −2.' } }
  ] },
  /* ------------------------------------------------------------ 11 */
  { id: 'd11', title: '11. IEEE 754 single and double precision', level: 3, blocks: [
    { t: 'svg', title: 'The 32 bits of −13.625', svg: ieeeSvg, caption: 'Sign, biased exponent, then the fraction after the hidden 1.' },
    { t: 'table', title: 'The two main formats', head: ['Format', 'Total', 'Sign', 'Exponent', 'Fraction', 'Bias', 'Decimal digits'], rows: [['Single (binary32)', '32', '1', '8', '23', '127', 'about 7'], ['Double (binary64)', '64', '1', '11', '52', '1023', 'about 15–16']] },
    { t: 'formula', html: 'value = (−1)<sup>S</sup> × 1.M × 2<sup>E − bias</sup>', name: 'Normal IEEE 754 numbers', vars: [['S', 'sign bit'], ['E', 'stored (biased) exponent, 1 to 254 for single'], ['M', 'stored fraction bits; 1.M is the significand'], ['bias', '127 single, 1023 double']] },
    { t: 'steps', title: 'Encode a decimal number (single precision)', items: ['Sign bit S: 0 for positive, 1 for negative.', 'Convert |x| to binary (topic 3).', 'Normalise to 1.f × 2ᵉ.', 'Stored exponent E = e + 127, written in 8 bits.', 'Fraction: the bits after the point in 1.f, padded with 0s to 23 bits.', 'Write S | E | fraction; group in 4s for hex.'] },
    { t: 'example', n: '11.1', level: 3, title: 'Encode −13.625',
      engine: { fn: 'ieee754', args: ['-13.625', 32], expect: { sign: '1', exponent: '10000010', mantissa: '10110100000000000000000', hex: 'C15A0000', unbiased: 3, exact: true } },
      problem: 'Write −13.625 in IEEE 754 single precision (binary and hex).',
      steps: ['Negative → **S = 1**.', '13.625 = 1101.101₂ (topic 2).', 'Normalise: 1.101101 × 2³ → e = 3.', 'E = 3 + 127 = 130 = **10000010**.', 'Fraction: 101101 then 17 zeros → **10110100000000000000000**.', 'Bits: 1 10000010 10110100000000000000000 → 1100 0001 0101 1010 0000 … → **C15A0000**.'],
      answer: '1 10000010 10110100000000000000000 = C15A0000₁₆', verify: 'Decoding C15A0000 gives −1.703125 × 2³ = −13.625 ✓.' },
    { t: 'example', n: '11.2', level: 3, title: 'Encode 85.125',
      engine: { fn: 'ieee754', args: ['85.125', 32], expect: { sign: '0', exponent: '10000101', mantissa: '01010100100000000000000', hex: '42AA4000' } },
      problem: 'Write 85.125 in IEEE 754 single precision.',
      steps: ['S = 0.', '85 = 1010101; 0.125 = .001 → 1010101.001₂.', 'Normalise: 1.010101001 × 2⁶ → E = 6 + 127 = 133 = **10000101**.', 'Fraction: **01010100100000000000000**.', 'Hex: 0100 0010 1010 1010 0100 0000 … → **42AA4000**.'],
      answer: '42AA4000₁₆', verify: '1.010101001₂ × 64 = 1010101.001₂ = 85.125 ✓.' },
    { t: 'example', n: '11.3', level: 3, title: 'Decode a hex pattern',
      engine: { fn: 'ieee754Decode', args: ['3F800000'], expect: { sign: '0', biasedExponent: 127, unbiased: 0, value: 1 } },
      problem: 'What decimal number is the single-precision pattern 3F800000?',
      steps: ['3F800000 = 0011 1111 1000 0000 … .', 'S = 0; E = 01111111 = 127 → e = 0; fraction all 0.', 'Value = +1.0 × 2⁰ = **1**.'],
      answer: '1.0', verify: 'The fraction is zero, so the significand is the hidden 1 alone ✓.' },
    { t: 'example', n: '11.4', level: 3, title: '0.1 is stored rounded',
      engine: { fn: 'ieee754', args: ['0.1', 32], expect: { hex: '3DCCCCCD', exponent: '01111011', unbiased: -4, exact: false } },
      problem: 'Encode 0.1 in single precision. Is it exact?',
      steps: ['0.1 = 0.000110011001100…₂ = 1.10011001100… × 2⁻⁴.', 'E = −4 + 127 = 123 = 01111011.', 'The fraction 1001 1001 1001 … is cut at 23 bits and **rounded** → …1101.', 'Pattern **3DCCCCCD**, which is about 0.100000001490116 — **not exact**.'],
      answer: '3DCCCCCD (rounded; not exactly 0.1)', verify: 'The non-terminating binary of 0.1 from example 3.3 ✓.' },
    { t: 'table', title: 'Special values (single precision)', head: ['Exponent bits', 'Fraction', 'Meaning'], rows: [['all 0 (00000000)', 'all 0', '±0 (two zeros, +0 and −0)'], ['all 0', 'not 0', 'subnormal (denormal): 0.M × 2⁻¹²⁶, for numbers too small to normalise'], ['1 to 254', 'any', 'normal number'], ['all 1 (11111111)', 'all 0', '±infinity (e.g. 1/0, or 1e39 which is too big)'], ['all 1', 'not 0', 'NaN, “not a number” (e.g. 0/0, √−1)']] },
    { t: 'example', n: '11.5', level: 3, title: 'Too big for single precision',
      engine: { fn: 'ieee754', args: ['1e39', 32], expect: { exponent: '11111111', kind: 'infinity', hex: '7F800000' } },
      problem: 'What happens when 10³⁹ is stored in single precision?',
      steps: ['The largest single-precision number is about 3.4 × 10³⁸.', '10³⁹ is larger, so it **overflows to infinity**.', 'Pattern: exponent all 1s, fraction 0 → **7F800000**.'],
      answer: '+∞ (7F800000)', verify: 'Double precision (up to about 1.8 × 10³⁰⁸) holds it easily ✓.' },
    { t: 'table', title: 'Range and precision', head: ['', 'Single (32-bit)', 'Double (64-bit)'], rows: [['Exponent range (normal numbers)', '−126 to +127 (stored 1 to 254)', '−1022 to +1023 (stored 1 to 2046)'], ['Largest number', 'about 3.4 × 10³⁸', 'about 1.8 × 10³⁰⁸'], ['Smallest normal number', '2⁻¹²⁶ ≈ 1.18 × 10⁻³⁸', '2⁻¹⁰²² ≈ 2.2 × 10⁻³⁰⁸'], ['Gap after 1 (machine epsilon)', '2⁻²³ ≈ 1.19 × 10⁻⁷', '2⁻⁵² ≈ 2.2 × 10⁻¹⁶'], ['Significant decimal digits', 'about 7', 'about 15–16']] },
    { t: 'p', text: '**Rounding.** When the exact binary fraction is longer than 23 (or 52) bits, the standard’s default rule is **round to nearest, ties to even**: keep the nearest representable value, and if the value is exactly halfway, choose the one whose last bit is 0. That is why 0.1 becomes 3DCCCCCD (rounded up in the last place) rather than 3DCCCCCC. The tiny error that remains is called **round-off error**; it is why programs compare floating-point numbers with a small tolerance instead of using ==.' },
    { t: 'p', text: '**Why a bias and not 2’s complement for the exponent?** With a biased exponent, larger exponent fields always mean larger numbers, so two positive floating-point numbers can be compared just like unsigned integers, bit pattern against bit pattern. The bias is 2^(k−1) − 1 for a k-bit exponent: 2⁷ − 1 = 127 and 2¹⁰ − 1 = 1023.' },
    { t: 'callout', kind: 'exam', text: 'Remember the four numbers: single 1 + 8 + 23, bias 127; double 1 + 11 + 52, bias 1023. Exponent field all 0s or all 1s is special.' },
    { t: 'hinglish', text: 'IEEE 754 single mein 32 bits: 1 sign, 8 exponent, 23 fraction. Number ko 1.xxx × 2^e mein likho; exponent mein 127 jodo; point ke baad ke bits fraction mein. Shuru wala 1 store nahi hota (hidden bit).' },
    { t: 'check', id: 'd11c', q: { type: 'mcq', q: 'The bias of the exponent in IEEE 754 double precision is:', options: ['127', '255', '1023', '2047'], answer: 2, explain: '2¹⁰ − 1 = 1023.' } }
  ] },
  /* ------------------------------------------------------------ 12 */
  { id: 'd12', title: '12. Exam facts, shortcuts and traps', level: 2, blocks: [
    { t: 'table', title: 'Quick facts', head: ['Topic', 'Fact'], rows: [
      ['Digits', 'binary 0–1; octal 0–7; hex 0–9, A–F (A = 10 … F = 15)'], ['Largest n-digit number in base r', 'rⁿ − 1'], ['Bits per digit', 'octal 3, hex 4'],
      ['Decimal → base r', 'whole part ÷ r (read up); fraction × r (read down)'], ['Group bits', 'outwards from the point'], ['Terminating binary fraction', 'only if the denominator (lowest terms) is a power of 2'],
      ['r’s complement', '(r − 1)’s complement + 1'], ['2’s complement shortcut', 'copy to the first 1 from the right, flip the rest'],
      ['2’s complement subtraction', 'carry → drop it (positive); no carry → negative, take the 2’s complement'], ['1’s complement subtraction', 'end-around carry'],
      ['Ranges (n bits)', 'unsigned 0 … 2ⁿ − 1; sign-magnitude and 1’s ±(2ⁿ⁻¹ − 1); 2’s −2ⁿ⁻¹ … 2ⁿ⁻¹ − 1'], ['Two zeros', 'sign-magnitude and 1’s complement'],
      ['Overflow (signed)', 'same-sign inputs, different-sign result'], ['Sign extension', 'repeat the sign bit'],
      ['IEEE 754 single', '1 + 8 + 23, bias 127'], ['IEEE 754 double', '1 + 11 + 52, bias 1023'], ['Special patterns', 'exponent all 0 → zero/subnormal; all 1 → infinity/NaN']] },
    { t: 'callout', kind: 'trap', text: 'Six traps: (1) octal has no 8 or 9; (2) group bits from the point, not from the left end; (3) remainders are read upwards; (4) 2’s complement subtraction drops the carry, 1’s complement adds it back; (5) a carry out is not signed overflow; (6) the IEEE 754 fraction excludes the hidden leading 1.' },
    { t: 'steps', title: 'Speed method for any conversion question', items: ['If one base is 2, 8 or 16 and the other is 2, 8 or 16: use grouping.', 'If one base is 10: positional value (to decimal) or division/multiplication (from decimal).', 'Otherwise go through decimal or binary.', 'Always check by converting back.'] },
    { t: 'lab', lab: 'base', name: 'Number system converter', text: 'Convert any number between bases 2 to 16, with fractions, and see every division and multiplication.' },
    { t: 'lab', lab: 'complement', name: 'Binary arithmetic & complements', text: 'Sign-magnitude, 1’s and 2’s complement for n bits, ranges, and binary addition with carries.' },
    { t: 'lab', lab: 'ieee754', name: 'Binary arithmetic and IEEE 754 lab', text: 'Subtract by 1’s or 2’s complement, add signed numbers and see overflow, multiply and divide in binary, and encode or decode IEEE 754 numbers. The first sample loads this chapter’s worked examples.' }
  ] }
  ],
  exam: {
    prelims: ['Bases, digits and positional value; largest n-digit number', 'Any base → decimal, with fractions', 'Decimal → any base by division and multiplication; non-terminating fractions', 'Binary ↔ octal ↔ hex by grouping', 'Binary addition, subtraction, multiplication and division', '9’s/10’s and 1’s/2’s complements; subtraction by complement', 'Sign-magnitude, 1’s and 2’s complement; ranges; two zeros', 'Signed addition, overflow detection, sign extension', 'Fixed vs floating point; normalisation; bias', 'IEEE 754 single and double formats, encoding, decoding, special values'],
    mains: [], pyqIds: [],
    note: 'No previous-year question text on this topic is available in this project’s verified sources, so none is shown as a PYQ. Number systems is listed in the digital logic part of the STET Computer Science syllabus (as reported; see the Official syllabus register).'
  },
  summary: {
    points: ['A base-r system uses digits 0 to r − 1, and each place is worth a power of r; n digits reach rⁿ − 1.', 'To decimal: add digit × place value, using negative powers after the point.', 'From decimal: divide the whole part (remainders read up) and multiply the fraction (whole parts read down).', 'A binary fraction ends only if the denominator is a power of 2; 0.1 never ends.', 'Octal = 3-bit groups, hex = 4-bit groups, always counted outwards from the point.', 'Binary arithmetic uses 1 + 1 = 10; multiplication is shift-and-add; division is long division with 0 or 1.', 'r’s complement = (r − 1)’s complement + 1; subtraction becomes addition of a complement.', 'Sign-magnitude and 1’s complement have two zeros and range ±(2ⁿ⁻¹ − 1); 2’s complement has one zero and range −2ⁿ⁻¹ to 2ⁿ⁻¹ − 1.', 'Signed overflow: two same-sign numbers give a result of the other sign.', 'Floating point stores ± 1.M × 2ᴱ with a biased exponent and a hidden leading 1.', 'IEEE 754: single 1 + 8 + 23, bias 127; double 1 + 11 + 52, bias 1023; exponent all 0s or all 1s marks zero, subnormal, infinity or NaN.'],
    dates: [['1985', 'IEEE 754 floating-point standard first published'], ['2008', 'IEEE 754 revised (adds decimal formats and fused multiply-add)'], ['2019', 'Current revision, IEEE 754-2019']],
    terms: [['Radix', 'the base of a number system'], ['Nibble', '4 bits'], ['Byte', '8 bits'], ['MSB / LSB', 'most / least significant bit'], ['1’s complement', 'every bit flipped'], ['2’s complement', '1’s complement + 1'], ['Overflow', 'result outside the representable range'], ['Sign extension', 'copying the sign bit into new high bits'], ['Normalised', '1.xxx × 2ᴱ form'], ['Bias', 'constant added to the exponent (127 or 1023)'], ['Hidden bit', 'the leading 1 not stored in IEEE 754'], ['NaN', 'not a number']],
    memory: ['Hex digits: A10, B11, C12, D13, E14, F15.', '“Divide up, multiply down.”', 'Octal 3, Hex 4 — “O-3, H-4”.', '2’s complement: “copy till first 1, then flip”.', 'IEEE single “1-8-23, 127”; double “1-11-52, 1023”.']
  },
  formulaSheet: [['Value in base r', 'Σ dᵢ × rⁱ'], ['Largest n-digit number', 'rⁿ − 1'], ['Bits needed for N', '⌊log₂ N⌋ + 1'], ['(r − 1)’s complement', '(rⁿ − 1) − N'], ['r’s complement', 'rⁿ − N'], ['Unsigned range', '0 to 2ⁿ − 1'], ['Sign-magnitude / 1’s range', '−(2ⁿ⁻¹ − 1) to 2ⁿ⁻¹ − 1'], ['2’s complement range', '−2ⁿ⁻¹ to 2ⁿ⁻¹ − 1'], ['IEEE 754 value', '(−1)ˢ × 1.M × 2^(E − bias)'], ['Biases', 'single 127, double 1023']],
  practice: [
    { id: 'q1', type: 'mcq', difficulty: 'E', q: 'The base of the hexadecimal system is:', options: ['8', '10', '16', '2'], answer: 2, explain: 'Sixteen digits, 0–9 and A–F.', label: 'AI-generated practice' },
    { id: 'q2', type: 'mcq', difficulty: 'E', q: '(10110)₂ in decimal is:', options: ['20', '22', '26', '24'], answer: 1, explain: '16 + 4 + 2 = 22.', label: 'AI-generated practice', engine: { fn: 'convertBase', args: ['10110', 2, 10], expect: { result: '22' } } },
    { id: 'q3', type: 'mcq', difficulty: 'E', q: '(57)₁₀ in binary is:', options: ['111001', '110101', '111011', '101101'], answer: 0, explain: '32 + 16 + 8 + 1 = 57.', label: 'AI-generated practice', engine: { fn: 'convertBase', args: ['57', 10, 2], expect: { result: '111001' } } },
    { id: 'q4', type: 'mcq', difficulty: 'E', q: 'The largest 4-digit binary number in decimal is:', options: ['16', '15', '8', '31'], answer: 1, explain: '2⁴ − 1 = 15.', label: 'AI-generated practice' },
    { id: 'q5', type: 'mcq', difficulty: 'M', q: '(0.375)₁₀ in binary is:', options: ['0.011', '0.101', '0.0111', '0.110'], answer: 0, explain: '0.375 × 2 = 0.75 → 0; 1.5 → 1; 1.0 → 1.', label: 'AI-generated practice', engine: { fn: 'convertBase', args: ['0.375', 10, 2], expect: { result: '0.011' } } },
    { id: 'q6', type: 'mcq', difficulty: 'M', q: '(11.01)₂ in decimal is:', options: ['3.1', '3.25', '3.01', '2.25'], answer: 1, explain: '2 + 1 + 0.25.', label: 'AI-generated practice', engine: { fn: 'convertBase', args: ['11.01', 2, 10], expect: { decimal: 3.25 } } },
    { id: 'q7', type: 'mcq', difficulty: 'M', q: '(347)₈ in decimal is:', options: ['231', '229', '347', '233'], answer: 0, explain: '3 × 64 + 4 × 8 + 7 = 231.', label: 'AI-generated practice', engine: { fn: 'convertBase', args: ['347', 8, 10], expect: { result: '231' } } },
    { id: 'q8', type: 'mcq', difficulty: 'M', q: '(255)₁₀ in hexadecimal is:', options: ['EF', 'FF', 'FE', '100'], answer: 1, explain: '15 × 16 + 15.', label: 'AI-generated practice', engine: { fn: 'convertBase', args: ['255', 10, 16], expect: { result: 'FF' } } },
    { id: 'q9', type: 'mcq', difficulty: 'M', q: '(1110101.11)₂ in octal is:', options: ['165.6', '725.3', '165.3', '351.6'], answer: 0, explain: '001 110 101 . 110 → 1 6 5 . 6.', label: 'AI-generated practice', engine: { fn: 'convertBase', args: ['1110101.11', 2, 8], expect: { result: '165.6' } } },
    { id: 'q10', type: 'mcq', difficulty: 'M', q: '(B4)₁₆ in binary is:', options: ['10110100', '11010100', '10111000', '01001011'], answer: 0, explain: 'B = 1011, 4 = 0100.', label: 'AI-generated practice', engine: { fn: 'convertBase', args: ['B4', 16, 2], expect: { result: '10110100' } } },
    { id: 'q11', type: 'mcq', difficulty: 'H', q: '(715)₈ in hexadecimal is:', options: ['1CD', '1DC', 'E3D', '2CD'], answer: 0, explain: '111 001 101 → 0001 1100 1101 → 1 C D.', label: 'AI-generated practice', engine: { fn: 'convertBase', args: ['715', 8, 16], expect: { result: '1CD' } } },
    { id: 'q12', type: 'mcq', difficulty: 'M', q: 'Which decimal fraction has a finite binary form?', options: ['0.1', '0.2', '0.3', '0.375'], answer: 3, explain: '0.375 = 3/8, a power-of-2 denominator.', label: 'AI-generated practice', engine: { fn: 'convertBase', args: ['0.2', 10, 2, 8], expect: { exact: false } } },
    { id: 'q13', type: 'mcq', difficulty: 'E', q: '1101₂ + 1011₂ =', options: ['11000', '10110', '11010', '10111'], answer: 0, explain: '13 + 11 = 24.', label: 'AI-generated practice', engine: { fn: 'addBinary', args: ['1101', '1011'], expect: { sum: '11000' } } },
    { id: 'q14', type: 'mcq', difficulty: 'M', q: '111₂ × 11₂ =', options: ['10101', '11101', '10011', '1111'], answer: 0, explain: '7 × 3 = 21.', label: 'AI-generated practice', engine: { fn: 'binMul', args: ['111', '11'], expect: { product: '10101' } } },
    { id: 'q15', type: 'mcq', difficulty: 'M', q: '100011₂ ÷ 101₂ gives:', options: ['quotient 111, remainder 0', 'quotient 110, remainder 1', 'quotient 111, remainder 1', 'quotient 101, remainder 10'], answer: 0, explain: '35 ÷ 5 = 7 r 0.', label: 'AI-generated practice', engine: { fn: 'binDiv', args: ['100011', '101'], expect: { quotient: '111', remainder: '0' } } },
    { id: 'q16', type: 'mcq', difficulty: 'E', q: 'The 1’s complement of 10110010 is:', options: ['01001101', '01001110', '10110011', '01001100'], answer: 0, explain: 'Flip every bit.', label: 'AI-generated practice' },
    { id: 'q17', type: 'mcq', difficulty: 'M', q: 'The 2’s complement of 01011000 is:', options: ['10100111', '10101000', '10100100', '01011001'], answer: 1, explain: 'Copy up to the first 1 from the right (1000), flip the rest (1010).', label: 'AI-generated practice' },
    { id: 'q18', type: 'mcq', difficulty: 'M', q: 'The 9’s complement of 0729 is:', options: ['9270', '9271', '0271', '9280'], answer: 0, explain: '9 − each digit: 9270.', label: 'AI-generated practice' },
    { id: 'q19', type: 'mcq', difficulty: 'H', q: 'Using 2’s complement, 0101₂ − 1100₂ equals:', options: ['−0111', '+0111', '−1001', '1001'], answer: 0, explain: '0101 + 0100 = 1001, no carry → negative; 2’s complement of 1001 = 0111.', label: 'AI-generated practice', engine: { fn: 'subComplement', args: ['0101', '1100', '2'], expect: { negative: true, magnitude: '0111', value: -7 } } },
    { id: 'q20', type: 'mcq', difficulty: 'H', q: 'In 1’s complement subtraction 1100₂ − 0101₂, after adding 1100 + 1010 the carry is:', options: ['discarded', 'added back to give 0111', 'ignored and the result is negative', 'added to the MSB'], answer: 1, explain: '1 0110 → end-around carry → 0111 = 7.', label: 'AI-generated practice', engine: { fn: 'subComplement', args: ['1100', '0101', '1'], expect: { carry: 1, magnitude: '0111', value: 7 } } },
    { id: 'q21', type: 'mcq', difficulty: 'M', q: '−25 in 8-bit 2’s complement is:', options: ['11100111', '10011001', '11100110', '00011001'], answer: 0, explain: '+25 = 00011001 → flip 11100110 → +1 = 11100111.', label: 'AI-generated practice', engine: { fn: 'complements', args: [-25, 8], expect: { twos: '11100111', signMagnitude: '10011001', ones: '11100110' } } },
    { id: 'q22', type: 'mcq', difficulty: 'M', q: 'The 8-bit 2’s complement number 11110110 equals:', options: ['−10', '−9', '246', '−118'], answer: 0, explain: '−128 + 64 + 32 + 16 + 4 + 2 = −10.', label: 'AI-generated practice', engine: { fn: 'complements', args: [-10, 8], expect: { twos: '11110110' } } },
    { id: 'q23', type: 'mcq', difficulty: 'E', q: 'The range of 8-bit 2’s complement numbers is:', options: ['−127 to +127', '−128 to +127', '0 to 255', '−128 to +128'], answer: 1, explain: '−2⁷ to 2⁷ − 1.', label: 'AI-generated practice' },
    { id: 'q24', type: 'mcq', difficulty: 'M', q: 'Which representations have two zeros?', options: ['2’s complement only', 'sign-magnitude and 1’s complement', 'all three', 'none'], answer: 1, explain: '+0 and −0 both exist there.', label: 'AI-generated practice' },
    { id: 'q25', type: 'mcq', difficulty: 'M', q: 'The range of 10-bit sign-magnitude numbers is:', options: ['−512 to 511', '−511 to 511', '0 to 1023', '−1023 to 1023'], answer: 1, explain: '±(2⁹ − 1).', label: 'AI-generated practice' },
    { id: 'q26', type: 'mcq', difficulty: 'H', q: 'In 8-bit 2’s complement, 01110000 + 00110000:', options: ['gives 10100000 with overflow', 'gives 10100000 = +160', 'gives 00100000', 'cannot be added'], answer: 0, explain: '112 + 48 = 160 > 127; two positives give MSB 1.', label: 'AI-generated practice', engine: { fn: 'signedAdd', args: [112, 48, 8], expect: { sum: '10100000', overflow: true } } },
    { id: 'q27', type: 'mcq', difficulty: 'H', q: 'In 8-bit 2’s complement, −50 + −60:', options: ['overflows', 'gives −110 with no overflow', 'gives +146', 'gives −110 with overflow'], answer: 1, explain: '−110 ≥ −128, so it fits; the carry out is ignored.', label: 'AI-generated practice', engine: { fn: 'signedAdd', args: [-50, -60, 8], expect: { value: -110, overflow: false, carryOut: 1 } } },
    { id: 'q28', type: 'mcq', difficulty: 'M', q: 'Sign-extending the 4-bit 2’s complement number 1010 to 8 bits gives:', options: ['00001010', '11111010', '10001010', '10100000'], answer: 1, explain: 'Repeat the sign bit 1.', label: 'AI-generated practice' },
    { id: 'q29', type: 'mcq', difficulty: 'E', q: 'IEEE 754 single precision uses how many exponent bits?', options: ['7', '8', '11', '23'], answer: 1, explain: '1 sign, 8 exponent, 23 fraction.', label: 'AI-generated practice' },
    { id: 'q30', type: 'mcq', difficulty: 'M', q: 'In single precision the stored exponent of 6.5 (= 1.101 × 2²) is:', options: ['2', '127', '129', '130'], answer: 2, explain: '2 + 127 = 129.', label: 'AI-generated practice', engine: { fn: 'ieee754', args: ['6.5', 32], expect: { biasedExponent: 129, hex: '40D00000' } } },
    { id: 'q31', type: 'mcq', difficulty: 'H', q: 'The IEEE 754 single-precision pattern of −0.75 is:', options: ['BF400000', '3F400000', 'BF000000', 'C0400000'], answer: 0, explain: '−1.1 × 2⁻¹: S = 1, E = 126, fraction 1000…', label: 'AI-generated practice', engine: { fn: 'ieee754', args: ['-0.75', 32], expect: { hex: 'BF400000', exponent: '01111110' } } },
    { id: 'q32', type: 'mcq', difficulty: 'H', q: 'The single-precision pattern 41200000 represents:', options: ['10', '20', '2.5', '5'], answer: 0, explain: 'S 0, E 130 → e = 3, significand 1.01 → 1.25 × 8 = 10.', label: 'AI-generated practice', engine: { fn: 'ieee754Decode', args: ['41200000'], expect: { value: 10, unbiased: 3 } } },
    { id: 'q33', type: 'mcq', difficulty: 'M', q: 'An IEEE 754 pattern with exponent bits all 1 and fraction 0 means:', options: ['zero', 'NaN', 'infinity', 'the largest normal number'], answer: 2, explain: 'All-1 exponent, zero fraction = ±∞.', label: 'AI-generated practice', engine: { fn: 'ieee754Decode', args: ['FF800000'], expect: { kind: 'infinity', sign: '1' } } },
    { id: 'q34', type: 'mcq', difficulty: 'M', q: 'Why is the leading 1 of the mantissa not stored in IEEE 754?', options: ['it is always 1 for normal numbers, so storing it wastes a bit', 'it is stored in the exponent', 'it is the sign bit', 'it is rounded off'], answer: 0, explain: 'The hidden bit gives one extra bit of precision.', label: 'AI-generated practice' },
    { id: 'q35', type: 'mcq', difficulty: 'M', q: 'Double precision has how many fraction bits and what bias?', options: ['23 and 127', '52 and 1023', '52 and 1024', '53 and 2047'], answer: 1, explain: '1 + 11 + 52 bits.', label: 'AI-generated practice', engine: { fn: 'ieee754', args: ['-13.625', 64], expect: { hex: 'C02B400000000000', bias: 1023 } } }
  ],
  flashcards: [
    { q: 'Digits of hex?', a: '0–9 and A (10) to F (15).' }, { q: 'Largest n-digit number in base r?', a: 'rⁿ − 1.' },
    { q: 'Decimal → binary method?', a: 'Whole part ÷ 2, remainders read up; fraction × 2, whole parts read down.' }, { q: 'When does a decimal fraction end in binary?', a: 'When its denominator in lowest terms is a power of 2.' },
    { q: 'Binary ↔ octal/hex?', a: 'Group 3 or 4 bits outwards from the point.' }, { q: '1 + 1 + 1 in binary?', a: '11: sum 1, carry 1.' },
    { q: 'r’s complement?', a: '(r − 1)’s complement + 1 = rⁿ − N.' }, { q: '2’s complement shortcut?', a: 'Copy bits from the right to the first 1, flip the rest.' },
    { q: 'A − B by 2’s complement?', a: 'A + 2’s comp(B); carry → drop it; no carry → negative, re-complement.' }, { q: '1’s complement subtraction carry?', a: 'Added back (end-around carry).' },
    { q: '8-bit ranges?', a: 'Unsigned 0–255; sign-magnitude and 1’s −127…127; 2’s −128…127.' }, { q: 'Signed overflow rule?', a: 'Same-sign inputs, result of the other sign.' },
    { q: 'Sign extension?', a: 'Copy the sign bit into the new high bits.' }, { q: 'Normalised floating point?', a: '1.xxx × 2ᴱ.' },
    { q: 'IEEE 754 single?', a: '1 sign + 8 exponent + 23 fraction, bias 127.' }, { q: 'IEEE 754 double?', a: '1 + 11 + 52, bias 1023.' },
    { q: '−13.625 in single precision?', a: 'C15A0000.' }, { q: 'Exponent all 1s?', a: 'Infinity (fraction 0) or NaN (fraction not 0).' }
  ]
});
})();
