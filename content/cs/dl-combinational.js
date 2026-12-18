/* FULL CHAPTER — Combinational circuits: the design procedure, half and full adders, half and full subtractors, the
   ripple-carry adder and its delay, the carry look-ahead adder, the adder-subtractor, the BCD adder, multiplexers and
   MUX trees, implementing functions with a MUX, demultiplexers and decoders, encoders and priority encoders, magnitude
   comparators, code converters (binary/Gray, BCD/Excess-3, 2421), seven-segment decoders, parity generators and checkers,
   hazards, and the common 74-series chips.
   Covers syllabus chapter DL.4 (STET Paper II CS unit on digital logic: combinational circuits).
   Written for Bihar Exam Academy 2027 (original explanations). Worked examples with an `engine` spec are recomputed by
   tests/tests.html ("Combinational circuits chapter") with app/js/engines.js. Practice questions are AI-generated (labelled). */
(function () {
var S = 'font-family:var(--sans)';
function t(x, y, s, o) { o = o || {}; return '<text x="' + x + '" y="' + y + '" font-size="' + (o.size || 13) + '"' + (o.anchor ? ' text-anchor="' + o.anchor + '"' : '') + (o.bold ? ' font-weight="700"' : '') + (o.mono ? ' font-family="var(--mono)"' : '') + ' fill="' + (o.fill || 'var(--ink)') + '">' + s + '</text>'; }
function rect(x, y, w, h, fill, rx, stroke) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (rx == null ? 4 : rx) + '" fill="' + fill + '" stroke="' + (stroke || 'var(--line)') + '"/>'; }
function wire(pts, col) { return '<path d="M' + pts.map(function (p) { return p[0] + ',' + p[1]; }).join(' L') + '" stroke="' + (col || 'var(--ink2)') + '" stroke-width="1.5" fill="none"/>'; }
function dot(x, y) { return '<circle cx="' + x + '" cy="' + y + '" r="3" fill="var(--ink2)"/>'; }
/* A gate body 40 px high at (x, y). Inputs enter at y+12 and y+28; the output leaves at y+20 from the returned x. */
function gate(x, y, type, fill) {
  fill = fill || 'var(--surface2)'; var o = '', st = ' stroke="var(--ink)" stroke-width="1.6"', out;
  var base = type.replace(/^N(?=AND|OR)/, '').replace(/^XN/, 'X');
  if (base === 'AND') { o += '<path d="M' + x + ',' + y + ' h24 a20,20 0 0 1 0,40 h-24 Z" fill="' + fill + '"' + st + '/>'; out = x + 44; }
  else { o += '<path d="M' + x + ',' + y + ' q16,20 0,40 q30,0 46,-20 q-16,-20 -46,-20 Z" fill="' + fill + '"' + st + '/>'; out = x + 46;
    if (base === 'XOR') o += '<path d="M' + (x - 7) + ',' + y + ' q16,20 0,40" fill="none"' + st + '/>'; }
  if (/^N(AND|OR)$/.test(type) || type === 'XNOR') { o += '<circle cx="' + (out + 4) + '" cy="' + (y + 20) + '" r="4" fill="var(--surface)"' + st + '/>'; out += 8; }
  return { svg: o, out: out };
}

/* 1. Half adder and a full adder built from two half adders */
var haFaSvg = (function () {
  var o = '<svg viewBox="0 0 660 300" role="img" aria-label="Left: a half adder. Inputs A and B go to an XOR gate giving Sum S = A XOR B and to an AND gate giving Carry C = AB. Right: a full adder made of two half adders and an OR gate. The first half adder adds A and B; its sum and the carry-in Cin go to the second half adder, whose sum is S = A XOR B XOR Cin. The two half-adder carries go to an OR gate giving Cout = AB + Cin(A XOR B)." style="' + S + '">';
  o += t(120, 22, 'Half adder', { anchor: 'middle', bold: true, size: 14 });
  var x1 = gate(110, 50, 'XOR'), a1 = gate(110, 130, 'AND');
  o += x1.svg + a1.svg;
  o += wire([[30, 62], [110, 62]]) + wire([[30, 78], [110, 78]]) + wire([[60, 62], [60, 142], [110, 142]]) + wire([[80, 78], [80, 158], [110, 158]]) + dot(60, 62) + dot(80, 78);
  o += t(22, 66, 'A', { anchor: 'end', bold: true }) + t(22, 82, 'B', { anchor: 'end', bold: true });
  o += wire([[x1.out, 70], [210, 70]]) + wire([[a1.out, 150], [210, 150]]);
  o += t(214, 74, 'S = A XOR B', { size: 12 }) + t(214, 154, 'C = AB', { size: 12 });
  o += t(120, 210, 'AB → S C:  00 → 0 0,  01 → 1 0,', { anchor: 'middle', size: 12, fill: 'var(--ink2)' }) + t(120, 228, '10 → 1 0,  11 → 0 1', { anchor: 'middle', size: 12, fill: 'var(--ink2)' });
  o += t(120, 256, '1 XOR + 1 AND (or 5 NAND gates)', { anchor: 'middle', size: 12, fill: 'var(--ink2)' });
  o += '<path d="M318,30 V280" stroke="var(--line)" stroke-dasharray="4 4"/>';
  o += t(490, 22, 'Full adder = 2 half adders + OR', { anchor: 'middle', bold: true, size: 14 });
  o += rect(390, 50, 80, 60, 'var(--surface2)', 6, 'var(--ink)') + t(430, 85, 'HA 1', { anchor: 'middle', bold: true });
  o += rect(500, 120, 80, 60, 'var(--surface2)', 6, 'var(--ink)') + t(540, 155, 'HA 2', { anchor: 'middle', bold: true });
  o += wire([[350, 65], [390, 65]]) + wire([[350, 95], [390, 95]]) + t(344, 69, 'A', { anchor: 'end', bold: true }) + t(344, 99, 'B', { anchor: 'end', bold: true });
  o += wire([[470, 65], [485, 65], [485, 135], [500, 135]]) + t(474, 60, 'A XOR B', { size: 11, fill: 'var(--ink2)' });
  o += wire([[350, 165], [500, 165]]) + t(344, 169, 'Cin', { anchor: 'end', bold: true });
  o += wire([[580, 135], [630, 135]]) + t(600, 128, 'S', { bold: true });
  var g = gate(560, 210, 'OR');
  o += g.svg + wire([[470, 95], [478, 95], [478, 222], [560, 222]]) + wire([[580, 165], [590, 165], [590, 200], [545, 200], [545, 238], [560, 238]]);
  o += t(500, 218, 'AB', { size: 11, fill: 'var(--ink2)' }) + t(596, 196, 'Cin(A XOR B)', { size: 11, fill: 'var(--ink2)' });
  o += wire([[g.out, 230], [640, 230]]) + t(612, 254, 'Cout', { bold: true });
  o += t(490, 284, 'S = A XOR B XOR Cin;  Cout = AB + Cin(A XOR B)', { anchor: 'middle', size: 12 });
  return o + '</svg>';
})();

/* 2. 4-bit ripple-carry adder */
var rippleSvg = (function () {
  var o = '<svg viewBox="0 0 660 230" role="img" aria-label="A 4-bit ripple-carry adder: four full adders FA3, FA2, FA1, FA0 from left to right. Each takes bits Ai and Bi from the top. The carry-in C0 enters FA0 on the right; each carry-out feeds the next full adder to its left (C1, C2, C3), and FA3 gives the final carry C4. The sum bits S3 to S0 come out at the bottom. The example adds 1011 and 0110: carries C1 to C4 are 0, 1, 1, 1 and the sum is 1 0001." style="' + S + '">';
  var bitsA = '1011', bitsB = '0110', sum = '0001', C = [0, 0, 1, 1, 1];
  for (var k = 0; k < 4; k++) {
    var i = 3 - k, x = 70 + k * 140;
    o += rect(x, 70, 90, 70, 'var(--surface2)', 6, 'var(--ink)') + t(x + 45, 110, 'FA' + i, { anchor: 'middle', bold: true, size: 15 });
    o += wire([[x + 25, 40], [x + 25, 70]]) + wire([[x + 65, 40], [x + 65, 70]]);
    o += t(x + 25, 34, 'A' + i + '=' + bitsA[k], { anchor: 'middle', size: 12 }) + t(x + 65, 34, 'B' + i + '=' + bitsB[k], { anchor: 'middle', size: 12 });
    o += wire([[x + 45, 140], [x + 45, 170]]) + t(x + 45, 188, 'S' + i + '=' + sum[k], { anchor: 'middle', size: 12, bold: true });
    if (k < 3) { o += wire([[x + 140, 105], [x + 90, 105]], 'var(--accent)') + t(x + 115, 98, 'C' + (i) + '=' + C[i], { anchor: 'middle', size: 11, fill: 'var(--accent)' }); }
  }
  o += wire([[650, 105], [580, 105]], 'var(--accent)') + t(640, 98, 'C0=0', { anchor: 'end', size: 11, fill: 'var(--accent)' });
  o += wire([[70, 105], [30, 105]], 'var(--accent)') + t(30, 98, 'C4=1', { size: 11, fill: 'var(--accent)' });
  o += t(330, 218, 'The carry ripples right to left: the last sum is ready only after every stage has passed its carry on.', { anchor: 'middle', size: 12, fill: 'var(--ink2)' });
  return o + '</svg>';
})();

/* 3. BCD adder block diagram */
var bcdSvg = (function () {
  var o = '<svg viewBox="0 0 660 270" role="img" aria-label="A one-digit BCD adder. The top 4-bit binary adder adds the BCD digits A and B and the carry-in, giving K and Z8 Z4 Z2 Z1. Correction logic computes Cout = K + Z8Z4 + Z8Z2. Cout is also fed as 0110 (adds 6) into a second 4-bit adder along with Z, giving the corrected BCD digit S8 S4 S2 S1." style="' + S + '">';
  o += rect(170, 40, 260, 56, 'var(--surface2)', 6, 'var(--ink)') + t(300, 73, '4-bit binary adder (first)', { anchor: 'middle', bold: true });
  o += wire([[220, 14], [220, 40]]) + wire([[300, 14], [300, 40]]) + wire([[470, 68], [430, 68]]);
  o += t(220, 12, 'A (BCD digit)', { anchor: 'middle', size: 12 }) + t(300, 12, 'B (BCD digit)', { anchor: 'middle', size: 12 }) + t(476, 72, 'Carry in', { size: 12 });
  o += wire([[170, 68], [110, 68], [110, 120]]) + t(100, 64, 'K', { anchor: 'end', bold: true });
  o += wire([[300, 96], [300, 190]]) + t(306, 112, 'Z8 Z4 Z2 Z1', { size: 12 }) + wire([[300, 128], [210, 128]]) + dot(300, 128);
  o += rect(40, 120, 170, 50, 'var(--surface)', 6, 'var(--accent)') + t(125, 142, 'Correction logic', { anchor: 'middle', bold: true, size: 12 }) + t(125, 160, 'K + Z8Z4 + Z8Z2', { anchor: 'middle', size: 12 });
  o += wire([[125, 170], [125, 205], [40, 205]]) + t(36, 222, 'Output carry Cout', { size: 12, bold: true });
  o += wire([[210, 145], [250, 145], [250, 190]]) + t(256, 176, 'adds 0 Cout Cout 0 (0110 when Cout = 1)', { size: 11, fill: 'var(--ink2)' });
  o += rect(170, 190, 260, 50, 'var(--surface2)', 6, 'var(--ink)') + t(300, 220, '4-bit binary adder (second)', { anchor: 'middle', bold: true });
  o += wire([[430, 215], [520, 215]]) + t(526, 212, 'S8 S4 S2 S1', { size: 12, bold: true }) + t(526, 228, '(corrected digit)', { size: 11, fill: 'var(--ink2)' });
  o += t(330, 262, 'If the first sum is 10 to 19, add 6 to skip the six unused codes 1010 to 1111.', { anchor: 'middle', size: 12, fill: 'var(--ink2)' });
  return o + '</svg>';
})();

/* 4. 4:1 multiplexer and its use as a function generator */
var muxSvg = (function () {
  var o = '<svg viewBox="0 0 660 290" role="img" aria-label="A 4-to-1 multiplexer drawn as a trapezoid with data inputs I0 to I3 on the left, select lines S1 and S0 at the bottom and output Y on the right. Y = S1′S0′I0 + S1′S0I1 + S1S0′I2 + S1S0I3. To implement F(A, B, C) = Σm(1, 3, 5, 6), A and B drive the select lines and the data inputs are I0 = C, I1 = C, I2 = C, I3 = C′." style="' + S + '">';
  o += '<path d="M190,40 L290,70 L290,210 L190,240 Z" fill="var(--surface2)" stroke="var(--ink)" stroke-width="1.6"/>';
  o += t(240, 145, '4 : 1', { anchor: 'middle', bold: true, size: 16 }) + t(240, 165, 'MUX', { anchor: 'middle', bold: true, size: 14 });
  var labels = ['C', 'C', 'C', 'C′'];
  for (var i = 0; i < 4; i++) { var y = 75 + i * 40; o += wire([[120, y], [190, y]]) + t(198, y + 4, 'I' + i, { size: 12 }) + t(112, y + 4, labels[i], { anchor: 'end', bold: true, fill: 'var(--accent)' }); }
  o += wire([[225, 230], [225, 270]]) + wire([[260, 220], [260, 270]]) + t(225, 284, 'S1 = A', { anchor: 'middle', size: 12, bold: true }) + t(275, 284, 'S0 = B', { anchor: 'middle', size: 12, bold: true });
  o += wire([[290, 140], [340, 140]]) + t(348, 144, 'Y = F', { bold: true });
  o += t(500, 40, 'Implementation table for F = Σm(1, 3, 5, 6)', { anchor: 'middle', bold: true, size: 12 });
  var rows = [['AB', 'C = 0', 'C = 1', 'Input'], ['00', 'm0: 0', 'm1: 1', 'I0 = C'], ['01', 'm2: 0', 'm3: 1', 'I1 = C'], ['10', 'm4: 0', 'm5: 1', 'I2 = C'], ['11', 'm6: 1', 'm7: 0', 'I3 = C′']];
  rows.forEach(function (r, k) { var y = 62 + k * 30; o += rect(390, y, 230, 30, k ? 'var(--surface)' : 'var(--surface2)', 0);
    r.forEach(function (c, j) { o += t(410 + j * 60, y + 20, c, { anchor: 'middle', size: 12, bold: !k || j === 3 }); }); });
  o += t(505, 232, 'Both 0 → 0; both 1 → 1;', { anchor: 'middle', size: 12, fill: 'var(--ink2)' }) + t(505, 250, 'equal to C → C; opposite to C → C′', { anchor: 'middle', size: 12, fill: 'var(--ink2)' });
  return o + '</svg>';
})();

/* 5. 3-to-8 decoder making a full adder */
var decSvg = (function () {
  var o = '<svg viewBox="0 0 660 320" role="img" aria-label="A 3-to-8 decoder with inputs A, B, C (A is the most significant) and an enable input EN. Its eight outputs D0 to D7 each go high for one input combination (one minterm). Outputs D1, D2, D4 and D7 feed one OR gate giving the full-adder sum S = Σm(1, 2, 4, 7); outputs D3, D5, D6 and D7 feed a second OR gate giving the carry C = Σm(3, 5, 6, 7)." style="' + S + '">';
  o += rect(150, 30, 120, 260, 'var(--surface2)', 6, 'var(--ink)') + t(210, 150, '3-to-8', { anchor: 'middle', bold: true, size: 15 }) + t(210, 170, 'decoder', { anchor: 'middle', bold: true, size: 14 });
  ['A', 'B', 'C'].forEach(function (v, i) { var y = 90 + i * 50; o += wire([[90, y], [150, y]]) + t(82, y + 4, v, { anchor: 'end', bold: true }) + t(160, y + 4, String(2 - i), { size: 11, fill: 'var(--ink2)' }); });
  o += wire([[210, 310], [210, 290]]) + t(222, 312, 'EN = 1', { size: 12 });
  for (var i = 0; i < 8; i++) { var y = 46 + i * 32; o += t(262, y + 4, 'D' + i, { anchor: 'end', size: 12 }) + wire([[270, y], [300, y]]); }
  var gs = gate(470, 70, 'OR'), gc = gate(470, 200, 'OR');
  o += gs.svg + gc.svg;
  [1, 2, 4, 7].forEach(function (d, k) { var y = 46 + d * 32, gy = 74 + k * 10; o += wire([[300, y], [330 + k * 12, y], [330 + k * 12, gy], [476, gy]], 'var(--accent)'); });
  [3, 5, 6, 7].forEach(function (d, k) { var y = 46 + d * 32, gy = 204 + k * 10; o += wire([[300, y], [400 + k * 12, y], [400 + k * 12, gy], [476, gy]]); });
  o += wire([[gs.out, 90], [560, 90]]) + t(566, 86, 'S = Σm(1,2,4,7)', { size: 12, bold: true }) + t(566, 104, '= A XOR B XOR C', { size: 11, fill: 'var(--ink2)' });
  o += wire([[gc.out, 220], [560, 220]]) + t(566, 216, 'C = Σm(3,5,6,7)', { size: 12, bold: true }) + t(566, 234, '= AB + AC + BC', { size: 11, fill: 'var(--ink2)' });
  return o + '</svg>';
})();

/* 6. Seven-segment display */
var segSvg = (function () {
  var o = '<svg viewBox="0 0 660 260" role="img" aria-label="Two seven-segment displays. The left one names the segments: a at the top, b top right, c bottom right, d at the bottom, e bottom left, f top left and g in the middle. The right one shows the digit 2 lit: segments a, b, g, e and d are on; c and f are off." style="' + S + '">';
  function digit(ox, on, labels) {
    var seg = { a: [ox + 20, 20, 80, 14], g: [ox + 20, 113, 80, 14], d: [ox + 20, 206, 80, 14], f: [ox + 4, 34, 14, 79], b: [ox + 102, 34, 14, 79], e: [ox + 4, 127, 14, 79], c: [ox + 102, 127, 14, 79] }, s = '';
    Object.keys(seg).forEach(function (k) { var r = seg[k], lit = on.indexOf(k) >= 0; s += rect(r[0], r[1], r[2], r[3], lit ? 'var(--accent)' : 'var(--surface2)', 6, 'var(--ink2)');
      if (labels) s += t(r[0] + r[2] / 2, r[1] + r[3] / 2 + 5, k, { anchor: 'middle', bold: true, size: 14 }); });
    return s;
  }
  o += digit(120, '', true) + t(180, 248, 'Segment names', { anchor: 'middle', size: 12, fill: 'var(--ink2)' });
  o += digit(400, 'abged', false) + t(460, 248, 'Digit 2: a, b, g, e, d on', { anchor: 'middle', size: 12, fill: 'var(--ink2)' });
  return o + '</svg>';
})();

BEA.reg.lesson({
  id: 'cs-dl-combinational', kind: 'full', exams: ['STET', 'TRE'], estMinutes: 420,
  title: 'Combinational Circuits: Adders, Subtractors, MUX, DEMUX, Decoders, Encoders, Comparators and Code Converters',
  sources: [
    { label: 'Standard textbooks this chapter is aligned with (concepts, not copied text): M. Morris Mano & Michael D. Ciletti, Digital Design (combinational logic: design procedure, adders, BCD adder, magnitude comparator, decoders, encoders, multiplexers); Thomas L. Floyd, Digital Fundamentals; R. P. Jain, Modern Digital Electronics; Anand Kumar, Fundamentals of Digital Circuits.' },
    { label: 'Chip numbers (standard 74-series facts): 7483 4-bit binary adder, 74182 look-ahead carry generator, 74151 8-to-1 MUX, 74153 dual 4-to-1 MUX, 74157 quad 2-to-1 MUX, 74138 3-to-8 decoder, 74154 4-to-16 decoder, 74148 8-to-3 priority encoder, 74147 decimal-to-BCD priority encoder, 7485 4-bit magnitude comparator, 7447 BCD-to-seven-segment decoder/driver, 74280 parity generator/checker.' },
    { label: 'Syllabus: STET Computer Science (Paper II) unit on digital logic, and the project’s chapter list DL.4 “Combinational circuits” (half and full adder and subtractor; ripple-carry and carry look-ahead adders; MUX, DEMUX, encoder, priority encoder, decoder; comparator and code converters). See docs/OFFICIAL_SYLLABUS_REGISTER.md.' },
    { label: 'Calculation engine: app/js/engines.js (E.fullAdder, E.fullSub, E.rippleAdd, E.rippleDelay, E.claExpr, E.cla, E.addSub, E.bcdAdd, E.muxImplement, E.treeCount, E.decoder, E.priorityEncode, E.magCompare, E.codeConvert, E.sevenSeg, E.segmentMinterms, E.parity, E.parityCheck, plus E.sortedSop and E.boolExpr from the Boolean algebra chapter). Every engine-tagged example is recomputed by tests/tests.html → “Combinational circuits chapter”.' }
  ],
  verifiedNote: 'Original explanations written for this platform. Every sum, carry, borrow, ripple delay, carry look-ahead expression, BCD correction, MUX input assignment, decoder output, priority code, comparison, code conversion, segment pattern, parity bit and minimal expression in the worked examples is recomputed by the platform’s own engines (minimal expressions use the Quine–McCluskey method with an exact cover search). Chip numbers are standard catalogue facts. No verified previous-year question text on this topic is available in this project’s sources, so none is shown as a PYQ; all practice questions are labelled AI-generated.',
  intro: {
    about: 'A combinational circuit is a circuit of gates whose outputs depend only on the inputs at this moment. This chapter takes the gates and K-maps of the last chapter and builds the standard blocks every computer uses: adders and subtractors, the ripple-carry and carry look-ahead adders, the BCD adder, multiplexers and demultiplexers, decoders and encoders, magnitude comparators, code converters, seven-segment decoders and parity circuits. For each block you learn what it does, its truth table and equations, how many gates or chips it needs, and how to use it to build other functions.',
    why: 'Combinational circuits are a regular source of questions: the full-adder equations, the number of select lines of a MUX, how many 4:1 MUXes make a 16:1 MUX, which outputs of a decoder make a given function, the priority-encoder output, binary-to-Gray conversion and the BCD correction rule. The adder, MUX and decoder reappear in the ALU, memory addressing and the CPU, so this chapter links digital logic to computer organisation.',
    outcomes: [
      'Follow the design procedure: words → truth table → minimal expressions → circuit, and analyse a given circuit back to its function',
      'Write and use the equations of the half adder, full adder, half subtractor and full subtractor, and count their gates',
      'Trace an n-bit ripple-carry addition, calculate its worst-case delay, and write the carry look-ahead equations',
      'Add two BCD numbers with the +6 correction and explain the BCD adder circuit',
      'Implement any function with a multiplexer or a decoder and OR gates, and size MUX and decoder trees',
      'Give the outputs of encoders, priority encoders and magnitude comparators for given inputs',
      'Convert between binary, Gray, BCD, Excess-3 and 2421 codes, design a code converter, and find seven-segment and parity outputs'
    ],
    prereq: ['Binary numbers and binary addition (chapter DL.1)', 'Truth tables, SOP forms and K-maps with don’t-cares (chapter DL.3)']
  },
  topics: [
  /* ------------------------------------------------------------ 1 */
  { id: 'c1', title: '1. Combinational circuits and the design procedure', level: 1, blocks: [
    { t: 'p', text: 'A **combinational circuit** has n inputs and m outputs, and every output is a Boolean function of the present inputs only. It has **no memory**: if you give the same inputs twice you get the same outputs twice. A **sequential circuit** (next chapter) also contains memory elements (flip-flops), so its output depends on the inputs and on what happened before.' },
    { t: 'table', title: 'Combinational vs sequential', head: ['Point', 'Combinational', 'Sequential'], rows: [['Output depends on', 'present inputs only', 'present inputs and the stored state'], ['Memory', 'none', 'flip-flops or latches'], ['Clock', 'not needed', 'usually needed'], ['Feedback path', 'none', 'present'], ['Examples', 'adder, MUX, decoder, comparator', 'flip-flop, register, counter']] },
    { t: 'steps', title: 'The design procedure (used for every block in this chapter)', items: ['Read the problem and decide the number of inputs and outputs; give each a name.', 'Write the **truth table**: one row for every input combination (2ⁿ rows).', 'For each output, write its minterms (and any don’t-cares) and **simplify** with a K-map.', 'Draw the **logic diagram** from the simplified expressions.', 'Check the circuit by testing a few rows of the truth table.'] },
    { t: 'p', text: '**Analysis** is the reverse job: you are given a circuit and asked what it does. Label the output of every gate, write each label as an expression of the inputs, and keep substituting until the final output is an expression of the inputs alone. Then build its truth table and recognise the function.' },
    { t: 'example', n: '1.1', level: 1, title: 'Design a 3-input majority voter',
      engine: { fn: 'sortedSop', args: [3, [3, 5, 6, 7]], expect: 'AB + AC + BC' },
      problem: 'Three judges press A, B, C (1 = yes). Design a circuit whose output is 1 when at least two judges say yes.',
      steps: ['Inputs A, B, C; output F.', 'Truth table: F = 1 for 011, 101, 110, 111 → minterms 3, 5, 6, 7.', 'K-map: three pairs, each covering m7 with one neighbour: AB (m6, m7), AC (m5, m7), BC (m3, m7).', 'Circuit: three 2-input AND gates feeding one 3-input OR gate.'],
      answer: 'F = AB + AC + BC', verify: 'Row 110 (A and B say yes): AB = 1, so F = 1 ✓. Row 100: every product is 0, so F = 0 ✓.' },
    { t: 'example', n: '1.2', level: 2, title: 'Analyse a circuit',
      engine: { fn: 'boolExpr', args: ['AB + C(A^B)'], expect: { minterms: [3, 5, 6, 7] } },
      problem: 'An XOR gate gives T1 = A ⊕ B. An AND gate gives T2 = T1·C, another AND gives T3 = AB, and an OR gate gives F = T2 + T3. What does the circuit do?',
      steps: ['F = AB + C(A ⊕ B).', 'Fill the truth table: F = 1 for rows 011 (C·(0 ⊕ 1)), 101, 110 (AB) and 111.', 'So F = Σm(3, 5, 6, 7), the same as the majority function of Example 1.1.'],
      answer: 'F is 1 when two or more inputs are 1: it is the carry of a full adder', verify: 'Row 011: AB = 0, A ⊕ B = 1 and C = 1, so F = 1 ✓.' },
    { t: 'p', text: '**Why build standard blocks?** Designing every circuit from gates would be slow. Instead, designers use well-known blocks such as adders, multiplexers and decoders, available as **MSI chips** (medium-scale integration, tens to hundreds of gates on one chip) or as ready-made blocks inside larger chips. Most of this chapter is about these blocks, what they do and how one block can be used to build another function.' },
    { t: 'p', text: '**Cost and speed.** Two numbers judge a combinational design. The **cost** is roughly the number of gates (or gate inputs, or chips). The **delay** is the time from an input change to a settled output, which depends on the number of gate levels in the longest path (the **critical path**). A two-level SOP circuit has small delay; factoring an expression to save gates usually adds levels. Much of this chapter is about this trade-off, the clearest case being the ripple-carry versus carry look-ahead adder.' },
    { t: 'hinglish', text: 'Combinational circuit ki output sirf abhi ke inputs par depend karti hai, koi memory nahi hoti. Design ke steps: inputs-outputs naam do → truth table → K-map se simplify → circuit banao → check karo. Analysis ulta hai: diye gaye circuit ka expression nikaalo.' },
    { t: 'check', id: 'c1c', q: { type: 'mcq', q: 'Which of these is NOT a combinational circuit?', options: ['Full adder', 'Multiplexer', 'Counter', 'Decoder'], answer: 2, explain: 'A counter stores its count in flip-flops, so it is sequential.' } }
  ] },
  /* ------------------------------------------------------------ 2 */
  { id: 'c2', title: '2. Half adder and full adder', level: 1, blocks: [
    { t: 'p', text: 'Adding two binary numbers column by column needs a circuit that adds the bits of one column. A **half adder (HA)** adds two bits A and B and gives a **sum** S and a **carry** C. It is called “half” because it has no input for a carry coming from the previous column.' },
    { t: 'table', title: 'Half adder truth table', head: ['A', 'B', 'Carry C', 'Sum S'], rows: [['0', '0', '0', '0'], ['0', '1', '0', '1'], ['1', '0', '0', '1'], ['1', '1', '1', '0']] },
    { t: 'formula', name: 'Half adder', html: 'S = A ⊕ B = A′B + AB′ &nbsp;&nbsp; C = AB', vars: [['S', 'sum bit (1 when exactly one input is 1)'], ['C', 'carry to the next column (1 only for 1 + 1)']] },
    { t: 'p', text: 'A **full adder (FA)** adds three bits: A, B and the carry-in Cin from the previous column. The largest sum is 1 + 1 + 1 = 3 = binary 11, so two outputs (Cout and S) are always enough. The sum is 1 when an odd number of inputs are 1, which is a 3-input XOR. The carry is 1 when two or more inputs are 1, which is the majority function.' },
    { t: 'table', title: 'Full adder truth table', head: ['A', 'B', 'Cin', 'Cout', 'S'], rows: [['0', '0', '0', '0', '0'], ['0', '0', '1', '0', '1'], ['0', '1', '0', '0', '1'], ['0', '1', '1', '1', '0'], ['1', '0', '0', '0', '1'], ['1', '0', '1', '1', '0'], ['1', '1', '0', '1', '0'], ['1', '1', '1', '1', '1']] },
    { t: 'formula', name: 'Full adder', html: 'S = A ⊕ B ⊕ Cin = Σm(1, 2, 4, 7) &nbsp;&nbsp; Cout = AB + ACin + BCin = AB + Cin(A ⊕ B) = Σm(3, 5, 6, 7)', vars: [['A ⊕ B ⊕ Cin', 'odd-parity function: cannot be simplified on a K-map (no two 1s are neighbours)'], ['Cout', 'majority of the three inputs']] },
    { t: 'svg', title: 'Half adder, and a full adder made from two half adders', svg: haFaSvg, caption: 'The first half adder adds A and B; the second adds Cin to that sum. Only one of the two half-adder carries can be 1 at a time, so an OR gate combines them.' },
    { t: 'p', text: '**Why two half adders work.** The first HA gives P = A ⊕ B and G = AB. The second HA adds Cin to P: its sum is P ⊕ Cin = A ⊕ B ⊕ Cin, and its carry is Cin·P. The total carry is G + Cin·P = AB + Cin(A ⊕ B). Expanding, Cin(A ⊕ B) = A′BCin + AB′Cin, and AB + A′BCin + AB′Cin simplifies to AB + ACin + BCin, so both carry forms are equal. The names G (generate) and P (propagate) come back in the carry look-ahead adder.' },
    { t: 'table', title: 'Gate counts (standard exam facts)', head: ['Circuit', 'With basic gates', 'NAND only', 'NOR only'], rows: [['Half adder', '1 XOR + 1 AND', '5', '5'], ['Full adder', '2 XOR + 2 AND + 1 OR (two HAs + OR)', '9', '9'], ['Full adder from half adders', '2 half adders + 1 OR gate', '—', '—']] },
    { t: 'example', n: '2.1', level: 1, title: 'Add 1 + 1 + 1 in a full adder',
      engine: { fn: 'fullAdder', args: [1, 1, 1], expect: { sum: 1, cout: 1 } },
      problem: 'A = 1, B = 1, Cin = 1. Find S and Cout.',
      steps: ['S = 1 ⊕ 1 ⊕ 1: 1 ⊕ 1 = 0, then 0 ⊕ 1 = 1.', 'Cout = AB + ACin + BCin = 1 + 1 + 1 = 1.', 'Check: 1 + 1 + 1 = 3 = binary 11.'],
      answer: 'S = 1, Cout = 1', verify: 'Cout S = 11₂ = 3 ✓.' },
    { t: 'example', n: '2.2', level: 2, title: 'Full-adder sum as minterms',
      engine: { fn: 'boolExpr', args: ['A^B^C'], expect: { minterms: [1, 2, 4, 7] } },
      problem: 'With C standing for Cin, list the minterms of S = A ⊕ B ⊕ C and explain why the K-map cannot simplify it.',
      steps: ['S = 1 when the number of 1s is odd: 001, 010, 100, 111 → m1, m2, m4, m7.', 'On a 3-variable K-map these four cells form a chessboard pattern: no two are next to each other.', 'So no group larger than one cell exists, and the canonical form A′B′C + A′BC′ + AB′C′ + ABC is already minimal as an SOP; XOR gates are cheaper.'],
      answer: 'S = Σm(1, 2, 4, 7): 4 minterms, no grouping possible', verify: 'Row 111: three 1s (odd) → S = 1 ✓.' },
    { t: 'hinglish', text: 'Half adder do bit jodta hai: S = A XOR B, C = AB. Full adder teen bit jodta hai: S = A XOR B XOR Cin, Cout = AB + Cin(A XOR B). Full adder = 2 half adder + 1 OR gate. NAND se half adder 5 gate, full adder 9 gate.' },
    { t: 'check', id: 'c2c', q: { type: 'mcq', q: 'How many half adders and OR gates make one full adder?', options: ['1 HA, 1 OR', '2 HA, 1 OR', '2 HA, 2 OR', '3 HA, 0 OR'], answer: 1, explain: 'Two half adders plus one OR gate for the two carries.' } }
  ] },
  /* ------------------------------------------------------------ 3 */
  { id: 'c3', title: '3. Half subtractor and full subtractor', level: 1, blocks: [
    { t: 'p', text: 'A **half subtractor** computes A − B for two bits and gives a **difference** D and a **borrow** Bo. A borrow is needed only for 0 − 1: the column borrows 2 from the next column, so 0 − 1 = 2 − 1 = 1 with Bo = 1.' },
    { t: 'table', title: 'Half subtractor truth table', head: ['A', 'B', 'Borrow Bo', 'Difference D'], rows: [['0', '0', '0', '0'], ['0', '1', '1', '1'], ['1', '0', '0', '1'], ['1', '1', '0', '0']] },
    { t: 'formula', name: 'Half subtractor', html: 'D = A ⊕ B &nbsp;&nbsp; Bo = A′B', vars: [['D', 'same as the half-adder sum'], ['Bo', 'differs from the half-adder carry AB: A is complemented']] },
    { t: 'p', text: 'A **full subtractor** computes A − B − Bin, where Bin is the borrow taken by the column on its right. The difference is again the 3-input XOR (odd parity). A borrow out is needed whenever B + Bin is more than A.' },
    { t: 'table', title: 'Full subtractor truth table', head: ['A', 'B', 'Bin', 'Bout', 'D'], rows: [['0', '0', '0', '0', '0'], ['0', '0', '1', '1', '1'], ['0', '1', '0', '1', '1'], ['0', '1', '1', '1', '0'], ['1', '0', '0', '0', '1'], ['1', '0', '1', '0', '0'], ['1', '1', '0', '0', '0'], ['1', '1', '1', '1', '1']] },
    { t: 'formula', name: 'Full subtractor', html: 'D = A ⊕ B ⊕ Bin &nbsp;&nbsp; Bout = A′B + A′Bin + B·Bin = A′B + Bin(A ⊕ B)′', vars: [['D', 'same function as the full-adder sum'], ['Bout', 'like the full-adder carry, but with A complemented']] },
    { t: 'p', text: '**Building one from the other.** A full subtractor can be made from two half subtractors and an OR gate, exactly like the full adder. And a half adder becomes a half subtractor if you put an inverter on A before the AND gate (A′B instead of AB). In practice, computers rarely use separate subtractors: they subtract with an adder by adding the 2’s complement (topic 5), so one circuit does both jobs.' },
    { t: 'example', n: '3.1', level: 1, title: 'Compute 0 − 1 − 1',
      engine: { fn: 'fullSub', args: [0, 1, 1], expect: { diff: 0, bout: 1 } },
      problem: 'A = 0, B = 1, Bin = 1. Find D and Bout.',
      steps: ['0 − 1 − 1 = −2. Borrow 2 from the next column: 2 + 0 − 1 − 1 = 0.', 'So D = 0 and Bout = 1.', 'Formula: D = 0 ⊕ 1 ⊕ 1 = 0; Bout = A′B + A′Bin + B·Bin = 1 + 1 + 1 = 1.'],
      answer: 'D = 0, Bout = 1', verify: 'Borrowed 2 − 2 = 0 ✓.' },
    { t: 'example', n: '3.2', level: 2, title: 'Minimal expression for the full-subtractor borrow',
      engine: { fn: 'sortedSop', args: [3, [1, 2, 3, 7]], expect: "A'B + A'C + BC" },
      problem: 'Using C for Bin, simplify Bout = Σm(1, 2, 3, 7).',
      steps: ['On the 3-variable map, m1, m3 (A = 0, C = 1) → A′C.', 'm2, m3 (A = 0, B = 1) → A′B.', 'm3, m7 (B = 1, C = 1) → BC.', 'All three pairs are essential.'],
      answer: 'Bout = A′B + A′C + BC', verify: 'Row 111: BC = 1 → Bout = 1; indeed 1 − 1 − 1 = −1 needs a borrow ✓.' },
    { t: 'table', title: 'Adder vs subtractor equations', head: ['Output', 'Adder', 'Subtractor'], rows: [['Half: result', 'S = A ⊕ B', 'D = A ⊕ B'], ['Half: carry/borrow', 'C = AB', 'Bo = A′B'], ['Full: result', 'S = A ⊕ B ⊕ Cin', 'D = A ⊕ B ⊕ Bin'], ['Full: carry/borrow', 'AB + ACin + BCin', 'A′B + A′Bin + BBin']] },
    { t: 'callout', kind: 'mistake', text: 'The sum and the difference are the same XOR function; only the carry and borrow differ. A common slip is writing the half-subtractor borrow as AB′ (that is the borrow of B − A, not A − B).' },
    { t: 'hinglish', text: 'Half subtractor: D = A XOR B, Borrow = A′B (sirf 0 − 1 par borrow). Full subtractor: D = A XOR B XOR Bin, Bout = A′B + A′Bin + B·Bin. Difference aur sum same hote hain, sirf borrow mein A ka complement aata hai.' },
    { t: 'check', id: 'c3c', q: { type: 'mcq', q: 'The borrow of a half subtractor (A − B) is:', options: ['AB', 'A′B', 'AB′', 'A + B'], answer: 1, explain: 'Borrow only for 0 − 1, i.e. A = 0, B = 1.' } }
  ] },
  /* ------------------------------------------------------------ 4 */
  { id: 'c4', title: '4. The ripple-carry adder and its delay', level: 2, blocks: [
    { t: 'p', text: 'To add two n-bit numbers, connect **n full adders** in a chain. Full adder i adds Ai, Bi and the carry Ci from stage i − 1, and passes its carry Ci+1 to stage i + 1. The first carry C0 is 0 for plain addition (a half adder could be used for the first stage). This is the **ripple-carry adder** (also called a parallel binary adder, since all the sum bits come out together). The 7483 chip is a 4-bit adder of this kind; chips are cascaded by joining C4 of one to C0 of the next.' },
    { t: 'svg', title: 'A 4-bit ripple-carry adder adding 1011 + 0110', svg: rippleSvg, caption: 'Each carry waits for the carry before it. Here C1 = 0, C2 = 1, C3 = 1 and C4 = 1, giving 1 0001 = 17 = 11 + 6.' },
    { t: 'example', n: '4.1', level: 1, title: 'Trace 1011 + 0110 through the stages',
      engine: { fn: 'rippleAdd', args: ['1011', '0110', 0], expect: { sum: '0001', cout: 1, carries: [0, 0, 1, 1, 1] } },
      problem: 'Add A = 1011 (11) and B = 0110 (6) with C0 = 0. Give each sum bit and carry.',
      steps: ['Stage 0: A0 = 1, B0 = 0, C0 = 0 → S0 = 1, C1 = 0.', 'Stage 1: A1 = 1, B1 = 1, C1 = 0 → S1 = 0, C2 = 1.', 'Stage 2: A2 = 0, B2 = 1, C2 = 1 → S2 = 0, C3 = 1.', 'Stage 3: A3 = 1, B3 = 0, C3 = 1 → S3 = 0, C4 = 1.'],
      answer: 'Sum 0001 with final carry C4 = 1, i.e. 10001 = 17', verify: '11 + 6 = 17 ✓.' },
    { t: 'p', text: '**Why it is slow.** The sum bit Si is correct only after Ci has arrived, and Ci waits for Ci−1, and so on back to C0. In the worst case (for example 1111 + 0001) a carry is born in stage 0 and travels through every stage. If one full adder needs time tc to produce its carry and ts to produce its sum, then for an n-bit ripple adder:' },
    { t: 'formula', name: 'Worst-case delay of an n-bit ripple-carry adder', html: 'Final carry Cn ready after n·tc &nbsp;&nbsp; Last sum bit Sn−1 ready after (n − 1)·tc + ts', vars: [['tc', 'carry delay of one full adder'], ['ts', 'sum delay of one full adder'], ['gate levels', 'with a 2-level carry circuit, Cn needs about 2n gate delays']] },
    { t: 'example', n: '4.2', level: 2, title: 'Delay of a 4-bit ripple adder',
      engine: { fn: 'rippleDelay', args: [4, 20, 30], expect: { coutDelay: 80, lastSumDelay: 90, worst: 90 } },
      problem: 'Each full adder has a carry delay of 20 ns and a sum delay of 30 ns. When are C4 and S3 correct in the worst case?',
      steps: ['C4 = 4 × 20 = 80 ns.', 'S3 needs C3, which is ready at 3 × 20 = 60 ns; then 30 ns more → 90 ns.', 'The adder output is complete only after the slower of the two: 90 ns.'],
      answer: 'C4 after 80 ns, S3 after 90 ns; the addition takes 90 ns', verify: 'At most about 1 / 90 ns ≈ 11 million additions per second.' },
    { t: 'example', n: '4.3', level: 2, title: 'A 16-bit adder from 4-bit chips',
      engine: { fn: 'rippleDelay', args: [16, 10], expect: { coutDelay: 160 } },
      problem: 'A 16-bit ripple adder is made by cascading four 4-bit adders. Each full adder needs 10 ns for its carry (take the sum delay as 10 ns too). What is the carry-out delay?',
      steps: ['There are 16 full adders in the carry chain.', 'C16 = 16 × 10 = 160 ns.', 'Doubling the word length doubles the delay: the delay grows linearly with n.'],
      answer: '160 ns', verify: 'Four times the 4-bit delay of 40 ns ✓.' },
    { t: 'p', text: '**Serial adder.** At the other extreme, a **serial adder** uses just one full adder and a flip-flop that remembers the carry. The two numbers are shifted in one bit at a time, least significant bit first, and n clock pulses add n-bit numbers. It is the cheapest adder but the slowest, and because of the flip-flop it is a sequential circuit. The ripple adder uses n full adders and finishes in one (long) step.' },
    { t: 'lab', lab: 'combo', name: 'Combinational circuits lab', text: 'Choose “Ripple-carry addition” to see every stage’s carry and sum for your own numbers.' },
    { t: 'hinglish', text: 'Ripple-carry adder mein n full adder chain mein hote hain; har carry pichhle carry ka intezaar karta hai. Final carry n × tc baad aata hai, aakhri sum bit (n − 1)·tc + ts baad. Bits badhne par delay seedha badhta hai.' },
    { t: 'check', id: 'c4c', q: { type: 'mcq', q: 'An 8-bit ripple adder has full adders with 5 ns carry delay. The final carry is ready after:', options: ['5 ns', '8 ns', '40 ns', '13 ns'], answer: 2, explain: '8 × 5 = 40 ns.' } }
  ] },
  /* ------------------------------------------------------------ 5 */
  { id: 'c5', title: '5. Carry look-ahead adder and the adder-subtractor', level: 3, blocks: [
    { t: 'p', text: 'The **carry look-ahead adder (CLA)** removes the ripple. For each bit position it forms two signals from Ai and Bi alone: **generate** Gi = AiBi (this stage makes a carry by itself) and **propagate** Pi = Ai ⊕ Bi (this stage passes an incoming carry on). Then the carry out of stage i is Ci+1 = Gi + PiCi. Substituting each carry into the next gives every carry directly in terms of G, P and C0:' },
    { t: 'formula', name: 'Carry look-ahead carries (4 bits)', html: 'C1 = G0 + P0C0<br>C2 = G1 + P1G0 + P1P0C0<br>C3 = G2 + P2G1 + P2P1G0 + P2P1P0C0<br>C4 = G3 + P3G2 + P3P2G1 + P3P2P1G0 + P3P2P1P0C0<br>Si = Pi ⊕ Ci', vars: [['Gi = AiBi', 'carry generated in stage i'], ['Pi = Ai ⊕ Bi', 'carry propagated through stage i (some books use Ai + Bi for the carry; the sum still needs the XOR)']] },
    { t: 'p', text: '**Reading C3 in words.** There is a carry into stage 3 if stage 2 generates one, **or** stage 1 generates one and stage 2 passes it, **or** stage 0 generates one and stages 1 and 2 pass it, **or** C0 is 1 and stages 0, 1 and 2 all pass it. Each carry is a two-level AND–OR expression, so after the G and P signals (one gate level) every carry is ready after two more gate levels, whatever its position. The sum needs one more XOR: about **4 gate delays** in all, instead of about 2n for the ripple adder.' },
    { t: 'example', n: '5.1', level: 2, title: 'Write C4 of a 4-bit CLA',
      engine: { fn: 'claExpr', args: [4], expect: { last: 'C4 = G3 + P3G2 + P3P2G1 + P3P2P1G0 + P3P2P1P0C0' } },
      problem: 'Expand C4 = G3 + P3C3 fully.',
      steps: ['C3 = G2 + P2G1 + P2P1G0 + P2P1P0C0.', 'C4 = G3 + P3C3 = G3 + P3G2 + P3P2G1 + P3P2P1G0 + P3P2P1P0C0.', 'It has 5 product terms; the largest AND gate has 5 inputs.'],
      answer: 'C4 = G3 + P3G2 + P3P2G1 + P3P2P1G0 + P3P2P1P0C0', verify: 'Ci+1 always has i + 2 terms: C4 has 5 ✓.' },
    { t: 'example', n: '5.2', level: 2, title: 'G, P and carries for 1011 + 0110',
      engine: { fn: 'cla', args: ['1011', '0110', 0], expect: { G: [0, 1, 0, 0], P: [1, 0, 1, 1], C: [0, 0, 1, 1, 1] } },
      problem: 'For A = 1011, B = 0110 and C0 = 0, find G0–G3, P0–P3 and the carries with the look-ahead equations.',
      steps: ['Bit 0: A0 = 1, B0 = 0 → G0 = 0, P0 = 1. Bit 1: 1, 1 → G1 = 1, P1 = 0.', 'Bit 2: 0, 1 → G2 = 0, P2 = 1. Bit 3: 1, 0 → G3 = 0, P3 = 1.', 'C1 = G0 + P0C0 = 0. C2 = G1 + … = 1. C3 = G2 + P2G1 + … = 0 + 1·1 = 1.', 'C4 = G3 + P3G2 + P3P2G1 + … = 0 + 0 + 1·1·1 = 1.'],
      answer: 'G = 0, 1, 0, 0 and P = 1, 0, 1, 1 (bit 0 first); carries C1–C4 = 0, 1, 1, 1', verify: 'Same carries as the ripple trace of Example 4.1 ✓, but computed in parallel.' },
    { t: 'p', text: '**The price.** The look-ahead circuit grows quickly: C4 needs AND gates with up to 5 inputs, and C16 would need 17-input gates. So large adders use **blocks**: four 4-bit CLA units, with a second level of look-ahead (the 74182 look-ahead carry generator) working on block-generate and block-propagate signals. This keeps gate sizes small and the delay roughly proportional to log n instead of n.' },
    { t: 'table', title: 'Ripple-carry vs carry look-ahead', head: ['Point', 'Ripple-carry', 'Carry look-ahead'], rows: [['Carry for bit i', 'waits for all lower carries', 'computed directly from G, P, C0'], ['Delay', 'grows with n (about 2n gate levels)', 'about 4 gate levels for one block'], ['Hardware', 'n full adders only', 'extra AND–OR logic; large fan-in'], ['Use', 'small or cheap adders', 'fast adders in processors']] },
    { t: 'p', text: '**Adder-subtractor.** Put an XOR gate on every B input, controlled by a mode line M, and connect M to C0 as well. When M = 0 the XOR passes B unchanged and C0 = 0, so the circuit adds. When M = 1 every B bit is inverted (B ⊕ 1 = B′) and C0 = 1, so the circuit computes A + B′ + 1 = A + (2’s complement of B) = A − B. For signed numbers, **overflow V = Cn ⊕ Cn−1**.' },
    { t: 'example', n: '5.3', level: 2, title: 'Subtract 7 − 5 on the adder-subtractor',
      engine: { fn: 'addSub', args: ['0111', '0101', 1], expect: { bIn: '1010', result: '0010', cout: 1, overflow: 0 } },
      problem: 'A = 0111, B = 0101, M = 1. What does the adder see, and what is the result?',
      steps: ['M = 1, so the XOR gates give B′ = 1010 and C0 = 1.', 'Add: 0111 + 1010 + 1 = 1 0010.', 'Ignore the carry out (C4 = 1 means no borrow for unsigned numbers). Result 0010 = 2.', 'C4 = 1 and C3 = 1 → V = 0, so no signed overflow.'],
      answer: '7 − 5 = 0010 = 2', verify: '7 − 5 = 2 ✓.' },
    { t: 'lab', lab: 'alu', name: 'ALU design lab', text: 'Use the ALU lab to see the carry look-ahead carries and the adder-subtractor on your own numbers.' },
    { t: 'hinglish', text: 'CLA mein har bit ke liye Gi = AiBi aur Pi = Ai XOR Bi banate hain; Ci+1 = Gi + PiCi. Sab carries ek saath 2 gate level mein ban jaate hain, isliye fast hai, par gates zyada lagte hain. Adder-subtractor: B par XOR, M = 1 par A − B.' },
    { t: 'check', id: 'c5c', q: { type: 'mcq', q: 'In a carry look-ahead adder, the generate signal Gi is:', options: ['Ai + Bi', 'Ai ⊕ Bi', 'AiBi', '(AiBi)′'], answer: 2, explain: 'A carry is generated when both bits are 1.' } }
  ] },
  /* ------------------------------------------------------------ 6 */
  { id: 'c6', title: '6. The BCD adder', level: 3, blocks: [
    { t: 'p', text: 'In **BCD** (8421 code) each decimal digit is stored in 4 bits, using only 0000 to 1001; the six patterns 1010 to 1111 are unused. When two BCD digits and a carry are added, the result is between 0 and 9 + 9 + 1 = 19. A plain 4-bit binary adder gives the right answer only for sums up to 9. For sums 10 to 19 the binary result is not valid BCD, so it must be corrected.' },
    { t: 'p', text: '**The +6 rule.** If the binary sum is more than 9, or the adder produced a carry, add 6 (0110) to the 4-bit result and send a carry of 1 to the next digit. Adding 6 skips over the six unused codes. For example 7 + 6 = 13 = 1101 (invalid); 1101 + 0110 = 1 0011, which is carry 1 and digit 3, i.e. 13 in BCD.' },
    { t: 'formula', name: 'BCD correction (carry to the next digit)', html: 'Cout = K + Z8Z4 + Z8Z2', vars: [['K', 'carry out of the first 4-bit binary adder (sums 16 to 19)'], ['Z8Z4', 'sums 12 to 15 (1100 to 1111)'], ['Z8Z2', 'sums 10, 11, 14, 15 (1010, 1011, 1110, 1111)'], ['When Cout = 1', 'a second adder adds 0110 to Z8Z4Z2Z1']] },
    { t: 'svg', title: 'One digit of a BCD adder', svg: bcdSvg, caption: 'Two 4-bit adders and three gates make one BCD digit; n digits need n such stages in a chain.' },
    { t: 'example', n: '6.1', level: 2, title: 'Add 58 + 67 in BCD',
      engine: { fn: 'bcdAdd', args: ['58', '67'], expect: { bcd: '0001 0010 0101', corrections: 2 } },
      problem: 'Add 0101 1000 (58) and 0110 0111 (67) in BCD.',
      steps: ['Units: 1000 + 0111 = 1111 (15) > 9 → add 0110: 1111 + 0110 = 1 0101 → digit 0101 (5), carry 1.', 'Tens: 0101 + 0110 + 1 = 1100 (12) > 9 → add 0110: 1100 + 0110 = 1 0010 → digit 0010 (2), carry 1.', 'Hundreds: the final carry gives 0001.'],
      answer: '0001 0010 0101 = 125', verify: '58 + 67 = 125 ✓.' },
    { t: 'example', n: '6.2', level: 1, title: 'A sum that needs no correction',
      engine: { fn: 'bcdAdd', args: ['5', '4'], expect: { bcd: '1001', corrections: 0 } },
      problem: 'Add 0101 (5) and 0100 (4) in BCD.',
      steps: ['0101 + 0100 = 1001 = 9.', '9 is not more than 9 and there is no carry, so no correction.'],
      answer: '1001 = 9', verify: '5 + 4 = 9 ✓.' },
    { t: 'example', n: '6.3', level: 2, title: 'A sum with a binary carry',
      engine: { fn: 'bcdAdd', args: ['8', '9'], expect: { bcd: '0001 0111' } },
      problem: 'Add 1000 (8) and 1001 (9) in BCD.',
      steps: ['1000 + 1001 = 1 0001: the binary adder carries (K = 1), and 0001 looks like a valid digit but is wrong.', 'K = 1, so correct: 0001 + 0110 = 0111, and the carry to the tens digit is 1.'],
      answer: '0001 0111 = 17', verify: '8 + 9 = 17 ✓. The K term is needed: without it the answer would wrongly read 11.' },
    { t: 'callout', kind: 'mistake', text: 'Do not test only “is the 4-bit result more than 9?”. Sums of 16 to 19 give results 0000 to 0011 with a carry, which look valid. The rule is: correct if the result is more than 9 OR there is a carry out.' },
    { t: 'p', text: '**Why use BCD at all?** BCD wastes space (4 bits hold only 10 of 16 values) and its arithmetic needs the extra correction, but conversion to and from decimal digits is trivial. That is why calculators, digital meters, clocks and some financial systems work in BCD: every digit goes straight to a display or a printed report without a binary-to-decimal conversion.' },
    { t: 'hinglish', text: 'BCD jodne par agar 4-bit sum 9 se zyada ho ya carry aaye, to 0110 (6) jodo aur agle digit ko carry 1 do. Correction ka formula: Cout = K + Z8Z4 + Z8Z2. Ek BCD digit adder mein 2 binary adder lagte hain.' },
    { t: 'check', id: 'c6c', q: { type: 'mcq', q: 'In BCD addition, the correction added to an invalid digit is:', options: ['0011', '0110', '1010', '1111'], answer: 1, explain: 'Add 6 to skip the six unused codes.' } }
  ] },
  /* ------------------------------------------------------------ 7 */
  { id: 'c7', title: '7. Multiplexers and implementing functions with a MUX', level: 2, blocks: [
    { t: 'p', text: 'A **multiplexer (MUX)**, or data selector, has 2ⁿ data inputs, **n select lines** and one output. The binary number on the select lines chooses which data input is connected to the output. It works like a rotary switch controlled by a binary number. MUXes are used to pick one of several sources onto a bus, to send several signals over one wire by time sharing, and to build logic functions.' },
    { t: 'formula', name: '4-to-1 multiplexer', html: 'Y = S1′S0′I0 + S1′S0I1 + S1S0′I2 + S1S0I3', vars: [['S1 S0', 'select lines; 00 picks I0, 01 picks I1, 10 picks I2, 11 picks I3'], ['2ⁿ : 1 MUX', 'n select lines; 2ⁿ AND gates of n + 1 inputs and one OR gate']] },
    { t: 'table', title: 'MUX sizes', head: ['MUX', 'Select lines', 'Common chip'], rows: [['2 : 1', '1', '74157 (four of them)'], ['4 : 1', '2', '74153 (two of them)'], ['8 : 1', '3', '74151'], ['16 : 1', '4', '74150'], ['2ⁿ : 1', 'n', '—']] },
    { t: 'p', text: '**A MUX as a universal function block.** Each minterm of the select variables opens exactly one data input, so a 2ⁿ:1 MUX with the variables on its select lines can make any function of n variables: tie input Ik to 1 if mk is a minterm of f and to 0 otherwise. Better still, a 2ⁿ:1 MUX can make any function of **n + 1 variables**: put the first n variables on the select lines and feed each data input with 0, 1, the last variable or its complement.' },
    { t: 'steps', title: 'Implementing f(n + 1 variables) with a 2ⁿ : 1 MUX', items: ['Put the first n variables on the select lines (the most significant on the highest select line).', 'Pair the minterms: input Ik controls minterms 2k (last variable 0) and 2k + 1 (last variable 1).', 'For each pair: both 0 → Ik = 0; both 1 → Ik = 1; only the odd one is 1 → Ik = the last variable; only the even one is 1 → Ik = its complement.', 'A don’t-care in a pair can be set to whichever value makes the input a constant.'] },
    { t: 'svg', title: 'A 4:1 MUX making F(A, B, C) = Σm(1, 3, 5, 6)', svg: muxSvg, caption: 'A and B choose the input; each input is 0, 1, C or C′ according to the pair of minterms it controls.' },
    { t: 'example', n: '7.1', level: 2, title: 'F(A, B, C) = Σm(1, 3, 5, 6) with a 4:1 MUX',
      engine: { fn: 'muxImplement', args: [3, [1, 3, 5, 6]], expect: { inputs: ['C', 'C', 'C', "C'"] } },
      problem: 'Use A and B as select lines. What goes on I0 to I3?',
      steps: ['I0 controls m0 (0) and m1 (1): F follows C → I0 = C.', 'I1: m2 = 0, m3 = 1 → C. I2: m4 = 0, m5 = 1 → C.', 'I3: m6 = 1, m7 = 0 → F is the opposite of C → I3 = C′.'],
      answer: 'I0 = C, I1 = C, I2 = C, I3 = C′', verify: 'A = 1, B = 1, C = 0 selects I3 = C′ = 1, and m6 is a minterm ✓.' },
    { t: 'example', n: '7.2', level: 3, title: 'A 4-variable function on an 8:1 MUX',
      engine: { fn: 'muxImplement', args: [4, [0, 1, 3, 4, 8, 9, 15]], expect: { inputs: ['1', 'D', "D'", '0', '1', '0', '0', 'D'] } },
      problem: 'Implement F(A, B, C, D) = Σm(0, 1, 3, 4, 8, 9, 15) with an 8:1 MUX, using A, B, C as select lines.',
      steps: ['Pairs (m0, m1) both 1 → I0 = 1. (m2, m3) = 0, 1 → I1 = D. (m4, m5) = 1, 0 → I2 = D′. (m6, m7) both 0 → I3 = 0.', '(m8, m9) both 1 → I4 = 1. (m10, m11) → 0. (m12, m13) → 0. (m14, m15) = 0, 1 → I7 = D.'],
      answer: 'I0 = 1, I1 = D, I2 = D′, I3 = 0, I4 = 1, I5 = 0, I6 = 0, I7 = D', verify: 'ABCD = 0100 selects I2 = D′ = 1, and m4 is a minterm ✓.' },
    { t: 'p', text: '**MUX trees.** A large MUX can be built from small ones in levels. For a 16:1 MUX from 4:1 MUXes, the first level has four 4:1 MUXes (using S1 S0), each picking one of four inputs; a fifth 4:1 MUX (using S3 S2) picks one of their four outputs. In general keep dividing the number of inputs by the size of the small MUX and add up the MUXes at each level.' },
    { t: 'example', n: '7.3', level: 2, title: 'How many 8:1 MUXes make a 32:1 MUX?',
      engine: { fn: 'treeCount', args: [32, 8], expect: { count: 5, perLevel: [4, 1] } },
      problem: 'Build a 32:1 MUX from 8:1 MUXes.',
      steps: ['First level: 32 ÷ 8 = 4 MUXes, using the 3 lowest select lines.', 'Second level: 4 outputs → 1 more MUX (only 4 of its 8 inputs are used, with 2 select lines).', 'Total = 4 + 1 = 5.'],
      answer: '5 MUXes', verify: 'Select lines: 3 + 2 = 5 = log₂ 32 ✓.' },
    { t: 'example', n: '7.4', level: 2, title: 'A 16:1 MUX from 2:1 MUXes',
      engine: { fn: 'treeCount', args: [16, 2], expect: { count: 15 } },
      problem: 'How many 2:1 MUXes make a 16:1 MUX?',
      steps: ['Levels: 8 + 4 + 2 + 1.', 'Total 15 (for a power of two, N inputs from 2:1 MUXes always need N − 1).'],
      answer: '15', verify: 'Each 2:1 MUX removes one candidate; 16 → 1 needs 15 ✓.' },
    { t: 'lab', lab: 'combo', name: 'Combinational circuits lab', text: 'Choose “MUX implementation” and give your own minterms to see the data inputs.' },
    { t: 'hinglish', text: 'MUX bahut inputs mein se ek ko output par bhejta hai; 2ⁿ inputs ke liye n select lines. 2ⁿ:1 MUX se n + 1 variable ka koi bhi function ban sakta hai: har input par 0, 1, last variable ya uska complement. 16:1 = 4:1 ke 5 MUX.' },
    { t: 'check', id: 'c7c', q: { type: 'mcq', q: 'How many select lines does a 32:1 multiplexer have?', options: ['4', '5', '6', '32'], answer: 1, explain: '2⁵ = 32.' } }
  ] },
  /* ------------------------------------------------------------ 8 */
  { id: 'c8', title: '8. Decoders and demultiplexers', level: 2, blocks: [
    { t: 'p', text: 'A **decoder** converts an n-bit binary code into one of **2ⁿ outputs**: exactly one output line is active, the one whose number equals the input. A 3-to-8 decoder (74138) has inputs A, B, C and outputs D0 to D7; input 101 makes D5 active. Each output is one minterm of the inputs, Dk = mk. Many decoders have **enable** inputs: when disabled, no output is active. Many chips (such as the 74138) have **active-low** outputs: the selected output goes to 0 and the others stay at 1.' },
    { t: 'example', n: '8.1', level: 1, title: 'Outputs of a 3-to-8 decoder',
      engine: { fn: 'decoder', args: ['101', 1], expect: { active: 'D5', outputs: '00100000' } },
      problem: 'A 3-to-8 decoder with active-high outputs is enabled and receives ABC = 101. Write the outputs D7 … D0.',
      steps: ['101₂ = 5, so D5 is the only active output.', 'Written D7 to D0: 0010 0000.'],
      answer: 'D5 = 1, all others 0: 00100000', verify: 'D5 = AB′C = 1·1·1 = 1 ✓.' },
    { t: 'example', n: '8.2', level: 1, title: 'The same input on an active-low decoder',
      engine: { fn: 'decoder', args: ['101', 1, true], expect: { outputs: '11011111' } },
      problem: 'The decoder is now a 74138-type with active-low outputs. Write D7 … D0 for ABC = 101.',
      steps: ['The selected output goes LOW and the rest stay HIGH.', 'D5 = 0, others 1 → 1101 1111.'],
      answer: '11011111', verify: 'Exactly one 0, at position 5 ✓.' },
    { t: 'p', text: '**Decoder + OR gates make any function.** Since each output is a minterm, any function in Σm form is the OR of the decoder outputs for its minterms. A full adder needs just one 3-to-8 decoder and two 4-input OR gates: S = D1 + D2 + D4 + D7 and C = D3 + D5 + D6 + D7. If a function has many minterms, it is cheaper to OR the outputs of its maxterms and invert (use a NOR), since f′ has fewer minterms.' },
    { t: 'svg', title: 'A full adder from a 3-to-8 decoder and two OR gates', svg: decSvg, caption: 'Each decoder output is one minterm; an OR gate collects the minterms of each function.' },
    { t: 'example', n: '8.3', level: 2, title: 'Check the decoder full adder',
      engine: { fn: 'boolExpr', args: ["A'B'C + A'BC' + AB'C' + ABC"], expect: { minterms: [1, 2, 4, 7] } },
      problem: 'Show that D1 + D2 + D4 + D7 is the full-adder sum.',
      steps: ['D1 = A′B′C, D2 = A′BC′, D4 = AB′C′, D7 = ABC.', 'Their OR is 1 exactly in rows 001, 010, 100, 111: the rows with an odd number of 1s.', 'That is A ⊕ B ⊕ C, the full-adder sum.'],
      answer: 'S = Σm(1, 2, 4, 7) = A ⊕ B ⊕ C', verify: 'Row 011 (two 1s): none of D1, D2, D4, D7 is active → S = 0 ✓.' },
    { t: 'p', text: '**Demultiplexer (DEMUX).** A DEMUX is the opposite of a MUX: it takes **one data input** and sends it to one of 2ⁿ outputs chosen by n select lines. A decoder with an enable input is a DEMUX: use the enable as the data input and the decoder inputs as the select lines. So the same 74138 chip is sold as a “decoder/demultiplexer”. A MUX at one end of a wire and a DEMUX at the other let several signals share the wire in turn (time-division multiplexing).' },
    { t: 'p', text: '**Decoder trees and enables.** A 4-to-16 decoder can be built from **two** 3-to-8 decoders using their enables: the most significant input A enables the first decoder when A = 0 (D0–D7) and the second when A = 1 (D8–D15). Without enables, decoders are joined in a tree: for example a 4-to-16 from 2-to-4 decoders uses one 2-to-4 for the upper two bits, whose four outputs enable four 2-to-4 decoders, five in total. Decoders are also used to select memory chips and I/O ports from the high address bits, and the 7442 decodes BCD to one of ten decimal lines.' },
    { t: 'example', n: '8.4', level: 2, title: 'A 6-to-64 decoder from 3-to-8 decoders',
      engine: { fn: 'treeCount', args: [64, 8], expect: { count: 9 } },
      problem: 'How many 3-to-8 decoders (with enables) make a 6-to-64 decoder?',
      steps: ['64 outputs ÷ 8 per decoder = 8 decoders at the output level, each decoding the lower 3 bits.', 'One more 3-to-8 decoder decodes the upper 3 bits and enables one of the 8.', 'Total 8 + 1 = 9.'],
      answer: '9 decoders', verify: 'Every one of the 64 outputs comes from exactly one output-level decoder ✓.' },
    { t: 'hinglish', text: 'Decoder n inputs ko 2ⁿ outputs mein badalta hai; ek hi output active hota hai, aur har output ek minterm hai. Decoder + OR gate se koi bhi function ban jaata hai. Enable wala decoder hi DEMUX ka kaam karta hai: ek input ko kai outputs mein se ek par bhejna.' },
    { t: 'check', id: 'c8c', q: { type: 'mcq', q: 'A full adder can be built with one 3-to-8 decoder and:', options: ['one OR gate', 'two OR gates', 'three AND gates', 'one XOR gate'], answer: 1, explain: 'One OR gate for the sum minterms and one for the carry minterms.' } }
  ] },
  /* ------------------------------------------------------------ 9 */
  { id: 'c9', title: '9. Encoders and priority encoders', level: 2, blocks: [
    { t: 'p', text: 'An **encoder** does the reverse of a decoder: it has 2ⁿ input lines and produces the n-bit code of the one active input. An 8-to-3 (octal-to-binary) encoder gives 101 when only D5 is 1. Each output bit is the OR of the inputs whose number has a 1 in that position.' },
    { t: 'formula', name: '8-to-3 encoder', html: 'A2 = D4 + D5 + D6 + D7 &nbsp;&nbsp; A1 = D2 + D3 + D6 + D7 &nbsp;&nbsp; A0 = D1 + D3 + D5 + D7', vars: [['A2', 'inputs 4–7 have a 1 in the 4s place'], ['A0', 'odd-numbered inputs']] },
    { t: 'p', text: '**Two problems with a plain encoder.** First, if no input is active the output is 000, the same as when D0 is active. Second, if two inputs are active together the output is wrong: D3 and D5 together give 011 OR 101 = 111, as if D7 were pressed. A **priority encoder** fixes both. When several inputs are active it outputs the code of the one with the **highest priority** (usually the highest number), and it has a **valid output V** that is 1 only when at least one input is active.' },
    { t: 'table', title: '4-to-2 priority encoder (D3 highest priority)', head: ['D3', 'D2', 'D1', 'D0', 'x y', 'V'], rows: [['0', '0', '0', '0', 'X X', '0'], ['0', '0', '0', '1', '0 0', '1'], ['0', '0', '1', 'X', '0 1', '1'], ['0', '1', 'X', 'X', '1 0', '1'], ['1', 'X', 'X', 'X', '1 1', '1']] },
    { t: 'p', text: 'Read the table from the bottom: if D3 is 1 the other inputs do not matter (X); D2 matters only when D3 = 0; and so on. From the table, **x = D3 + D2**, **y = D3 + D2′D1** and **V = D3 + D2 + D1 + D0**. The 74148 is an 8-to-3 priority encoder (with active-low inputs and outputs) and the 74147 is a 10-to-4 decimal-to-BCD priority encoder, the classic chip behind a numeric keypad.' },
    { t: 'example', n: '9.1', level: 2, title: 'Output of an 8-input priority encoder',
      engine: { fn: 'priorityEncode', args: ['00101100'], expect: { code: '101', valid: 1, winner: 'D5' } },
      problem: 'Inputs D7 … D0 = 0010 1100 (D5, D3 and D2 active). The highest input has priority. What is the output?',
      steps: ['Active inputs: D5, D3, D2.', 'The highest-numbered active input is D5.', 'Output = 5 in binary = 101, V = 1.'],
      answer: 'Code 101, V = 1', verify: 'A plain encoder would give 101 OR 011 OR 010 = 111, which is wrong ✓.' },
    { t: 'example', n: '9.2', level: 1, title: 'No input active',
      engine: { fn: 'priorityEncode', args: ['0000'], expect: { valid: 0 } },
      problem: 'All inputs of a 4-to-2 priority encoder are 0. What does V show?',
      steps: ['No input is active, so the code outputs carry no meaning (they are don’t-cares).', 'V = D3 + D2 + D1 + D0 = 0 tells the next circuit to ignore them.'],
      answer: 'V = 0', verify: 'Without V, “no key” and “key 0” would look the same ✓.' },
    { t: 'example', n: '9.3', level: 3, title: 'Derive y of the 4-to-2 priority encoder',
      engine: { fn: 'sortedSop', args: [4, [2, 3, 8, 9, 10, 11, 12, 13, 14, 15]], expect: "A + B'C" },
      problem: 'Write A = D3, B = D2, C = D1, D = D0. Output y is 1 when D3 = 1, or when D3 = 0, D2 = 0 and D1 = 1. Simplify y.',
      steps: ['D3 = 1: minterms 8 to 15.', 'D3 = 0, D2 = 0, D1 = 1: minterms 2 and 3.', 'K-map: the 8-cell group A and the pair m2, m3 grown with m10, m11 → B′C.'],
      answer: 'y = A + B′C = D3 + D2′D1', verify: 'D3 D2 D1 D0 = 0110: D2 wins → code 10, so y should be 0; A + B′C = 0 + 0 = 0 ✓.' },
    { t: 'callout', kind: 'tip', text: 'Exam pattern: “in a priority encoder with D3 highest, inputs 0110 give?” Find the highest active input (D2) and write its number in binary (10). Ignore every lower input.' },
    { t: 'hinglish', text: 'Encoder decoder ka ulta hai: 2ⁿ inputs se n-bit code. Do inputs ek saath active hon to simple encoder galat code deta hai. Priority encoder sabse badi priority wale input ka code deta hai aur V output batata hai ki koi input active hai ya nahi.' },
    { t: 'check', id: 'c9c', q: { type: 'mcq', q: 'In a 4-to-2 priority encoder (D3 highest), inputs D3D2D1D0 = 0101 give the code:', options: ['00', '01', '10', '11'], answer: 2, explain: 'D2 is the highest active input → 10.' } }
  ] },
  /* ------------------------------------------------------------ 10 */
  { id: 'c10', title: '10. Magnitude comparators', level: 2, blocks: [
    { t: 'p', text: 'A **magnitude comparator** compares two binary numbers A and B and has three outputs: **A > B**, **A = B** and **A < B**; exactly one of them is 1. For single bits, A > B only when A = 1 and B = 0, A < B only when A = 0 and B = 1, and A = B when both are the same, which is the XNOR.' },
    { t: 'formula', name: '1-bit comparator', html: '(A > B) = AB′ &nbsp;&nbsp; (A < B) = A′B &nbsp;&nbsp; (A = B) = A′B′ + AB = (A ⊕ B)′', vars: [['(A ⊕ B)′', 'XNOR: the equality gate']] },
    { t: 'p', text: '**n-bit comparison.** Define xi = (Ai ⊕ Bi)′, which is 1 when bit i of A equals bit i of B. Two numbers are equal only if every pair of bits is equal. To find which is larger, start at the **most significant bit**: the first position where the bits differ decides. A is larger if, at that position, A has the 1. Lower bits matter only when all higher bits are equal.' },
    { t: 'formula', name: '4-bit comparator', html: '(A = B) = x3x2x1x0<br>(A > B) = A3B3′ + x3A2B2′ + x3x2A1B1′ + x3x2x1A0B0′<br>(A < B) = A3′B3 + x3A2′B2 + x3x2A1′B1 + x3x2x1A0′B0', vars: [['xi', '(Ai ⊕ Bi)′, bit i equal'], ['A3', 'most significant bit']] },
    { t: 'example', n: '10.1', level: 2, title: 'Compare 1011 and 1001',
      engine: { fn: 'magCompare', args: ['1011', '1001'], expect: { gt: 1, lt: 0, eq: 0, decidedAtBit: 1 } },
      problem: 'A = 1011, B = 1001. Which output is 1, and which bit decides?',
      steps: ['Bit 3: 1 and 1, equal (x3 = 1). Bit 2: 0 and 0, equal (x2 = 1).', 'Bit 1: A1 = 1, B1 = 0 → different. The term x3x2A1B1′ = 1·1·1·1 = 1.', 'So A > B, decided at bit 1; bit 0 is not even looked at.'],
      answer: 'A > B (11 > 9), decided at bit 1', verify: '1011 = 11, 1001 = 9 ✓.' },
    { t: 'example', n: '10.2', level: 3, title: 'Design the A > B output of a 2-bit comparator',
      engine: { fn: 'sortedSop', args: [4, [4, 8, 9, 12, 13, 14]], expect: "ABD' + AC' + BC'D'" },
      problem: 'Inputs A1 A0 B1 B0 are written as variables A, B, C, D. Find the minimal SOP of the output “A > B”.',
      steps: ['List the rows with A1A0 greater than B1B0: 01 > 00 (m4); 10 > 00, 01 (m8, m9); 11 > 00, 01, 10 (m12, m13, m14).', 'K-map: m8, m9, m12, m13 → A1B1′ (written AC′).', 'm4, m12 → A0B1′B0′ (BC′D′); m12, m14 → A1A0B0′ (ABD′).'],
      answer: '(A > B) = A1B1′ + A0B1′B0′ + A1A0B0′ (ABD′ + AC′ + BC′D′)', verify: 'A = 10, B = 01 (row 1001 = m9): A1B1′ = 1 ✓.' },
    { t: 'p', text: '**Cascading.** The 7485 is a 4-bit magnitude comparator with three extra **cascade inputs** (A > B, A = B, A < B in). To compare 8-bit numbers, two 7485 chips are chained: the chip with the lower 4 bits passes its three outputs to the cascade inputs of the chip with the upper 4 bits. The upper chip decides from its own bits if they differ, and uses the cascade inputs only when its bits are equal, exactly as the MSB-first rule says. For the least significant chip the cascade input A = B is tied to 1.' },
    { t: 'p', text: '**Where comparators are used.** A comparator decides branches in a processor (is the count equal to the limit?), checks whether an address falls in a range, sorts values in hardware, and in a thermostat compares the measured temperature with the set value. In software, a comparison such as if (a > b) is done by subtracting and looking at the flags; a hardware comparator gives the answer without doing the subtraction.' },
    { t: 'hinglish', text: 'Comparator teen output deta hai: A > B, A = B, A < B. Sabse bade bit (MSB) se shuru karo; jahan pehli baar bit alag ho wahi faisla karta hai. Equal ke liye har bit ka XNOR 1 hona chahiye. 7485 4-bit comparator hai.' },
    { t: 'check', id: 'c10c', q: { type: 'mcq', q: 'For a 1-bit comparator, the A = B output is given by:', options: ['AB', 'A ⊕ B', '(A ⊕ B)′', 'A + B'], answer: 2, explain: 'Equality is the XNOR.' } }
  ] },
  /* ------------------------------------------------------------ 11 */
  { id: 'c11', title: '11. Code converters: Gray, BCD, Excess-3 and 2421', level: 2, blocks: [
    { t: 'p', text: 'A **code converter** is a combinational circuit that changes a number from one code to another. The common codes in exams are: **binary**; **Gray code**, in which consecutive numbers differ in exactly one bit; **BCD (8421)**, one 4-bit binary group per decimal digit; **Excess-3**, BCD + 3 for each digit; and **2421**, a weighted code with weights 2, 4, 2, 1. Excess-3 and 2421 are **self-complementing**: the 9’s complement of a digit is found by inverting its bits, which made decimal subtraction easy in older machines.' },
    { t: 'table', title: 'The decimal digits in five codes', head: ['Decimal', 'BCD 8421', 'Excess-3', '2421', 'Gray (4-bit)'], rows: [['0', '0000', '0011', '0000', '0000'], ['1', '0001', '0100', '0001', '0001'], ['2', '0010', '0101', '0010', '0011'], ['3', '0011', '0110', '0011', '0010'], ['4', '0100', '0111', '0100', '0110'], ['5', '0101', '1000', '1011', '0111'], ['6', '0110', '1001', '1100', '0101'], ['7', '0111', '1010', '1101', '0100'], ['8', '1000', '1011', '1110', '1100'], ['9', '1001', '1100', '1111', '1101']] },
    { t: 'formula', name: 'Binary ↔ Gray', html: 'Binary → Gray: G(n−1) = B(n−1), Gi = B(i+1) ⊕ Bi<br>Gray → binary: B(n−1) = G(n−1), Bi = B(i+1) ⊕ Gi', vars: [['Binary → Gray', 'XOR each pair of neighbouring binary bits: n − 1 XOR gates'], ['Gray → binary', 'XOR each Gray bit with the binary bit just found (a chain)']] },
    { t: 'example', n: '11.1', level: 1, title: 'Binary 1011 to Gray',
      engine: { fn: 'codeConvert', args: ['1011', 'bin', 'gray'], expect: { result: '1110' } },
      problem: 'Convert binary 1011 to Gray code.',
      steps: ['G3 = B3 = 1.', 'G2 = B3 ⊕ B2 = 1 ⊕ 0 = 1.', 'G1 = B2 ⊕ B1 = 0 ⊕ 1 = 1.', 'G0 = B1 ⊕ B0 = 1 ⊕ 1 = 0.'],
      answer: 'Gray 1110', verify: 'Converting back (Example 11.2) gives 1011 ✓.' },
    { t: 'example', n: '11.2', level: 2, title: 'Gray 1110 to binary',
      engine: { fn: 'codeConvert', args: ['1110', 'gray', 'bin'], expect: { result: '1011' } },
      problem: 'Convert Gray 1110 to binary.',
      steps: ['B3 = G3 = 1.', 'B2 = B3 ⊕ G2 = 1 ⊕ 1 = 0.', 'B1 = B2 ⊕ G1 = 0 ⊕ 1 = 1.', 'B0 = B1 ⊕ G0 = 1 ⊕ 0 = 1.'],
      answer: 'Binary 1011 (11)', verify: 'Note the chain: each binary bit uses the one just found ✓.' },
    { t: 'p', text: '**Why Gray code?** In a rotating shaft encoder, the position is read by sensors over a disc of tracks. With plain binary, going from 0111 to 1000 changes all four bits; if the sensors are slightly out of line, a reading in between could be any value. With Gray code only one bit changes per step, so a misreading is never off by more than one position. Gray code is also the order used on K-map edges (00, 01, 11, 10).' },
    { t: 'example', n: '11.3', level: 3, title: 'Design a BCD-to-Excess-3 converter: output w',
      engine: { fn: 'sortedSop', args: [4, [5, 6, 7, 8, 9], [10, 11, 12, 13, 14, 15]], expect: 'A + BC + BD' },
      problem: 'Inputs ABCD are a BCD digit (A is the 8s bit); outputs wxyz are its Excess-3 code. Codes 1010–1111 never occur (don’t-cares). Find w.',
      steps: ['w is the most significant bit of digit + 3: it is 1 for digits 5 to 9 (1000 to 1100) → minterms 5, 6, 7, 8, 9.', 'Don’t-cares 10 to 15 let the group A cover all of 8–15.', 'm5, m7, m13, m15 → BD; m6, m7, m14, m15 → BC.'],
      answer: 'w = A + BC + BD', verify: 'The other outputs: x = B′C + B′D + BC′D′, y = CD + C′D′, z = D′ (each checked the same way).' },
    { t: 'example', n: '11.4', level: 1, title: 'Decimal 59 in Excess-3',
      engine: { fn: 'codeConvert', args: ['59', 'dec', 'xs3'], expect: { result: '1000 1100' } },
      problem: 'Write 59 in Excess-3 code.',
      steps: ['5 + 3 = 8 → 1000.', '9 + 3 = 12 → 1100.'],
      answer: '1000 1100', verify: 'Subtract 3 from each group: 5, 9 ✓.' },
    { t: 'example', n: '11.5', level: 2, title: 'Decimal 47 in 2421 code',
      engine: { fn: 'codeConvert', args: ['47', 'dec', 'w2421'], expect: { result: '0100 1101' } },
      problem: 'Write 47 in the 2421 code (the standard self-complementing form).',
      steps: ['4 → 0100 (weight 4).', '7 → 1101 (2 + 4 + 0 + 1 = 7).', 'Self-complementing check: the 9’s complement of 7 is 2; inverting 1101 gives 0010 = 2 ✓.'],
      answer: '0100 1101', verify: 'Weights 2·0 + 4·1 + 2·0 + 1·0 = 4 and 2 + 4 + 0 + 1 = 7 ✓.' },
    { t: 'lab', lab: 'combo', name: 'Combinational circuits lab', text: 'Choose “Code conversion” to convert between binary, Gray, BCD, Excess-3, 2421 and decimal.' },
    { t: 'hinglish', text: 'Binary se Gray: pehla bit same, phir har do padosi bits ka XOR. Gray se binary: pehla bit same, phir pichhla binary bit XOR agla Gray bit. Excess-3 = har digit + 3. Excess-3 aur 2421 self-complementing hain.' },
    { t: 'check', id: 'c11c', q: { type: 'mcq', q: 'The Gray code of binary 0110 is:', options: ['0101', '0110', '0100', '0111'], answer: 0, explain: '0, 0⊕1 = 1, 1⊕1 = 0, 1⊕0 = 1 → 0101.' } }
  ] },
  /* ------------------------------------------------------------ 12 */
  { id: 'c12', title: '12. Seven-segment decoders and parity generators', level: 2, blocks: [
    { t: 'p', text: 'A **seven-segment display** shows a digit with seven bars named **a** (top), **b** (top right), **c** (bottom right), **d** (bottom), **e** (bottom left), **f** (top left) and **g** (middle). A **BCD-to-seven-segment decoder** takes a BCD digit and turns on the right segments. In a **common-cathode** display a segment lights when its input is 1; in a **common-anode** display it lights when its input is 0, so the decoder must have active-low outputs. The 7447 is the classic active-low decoder/driver for common-anode displays, and the 7448 has active-high outputs.' },
    { t: 'svg', title: 'Segment names and the digit 2', svg: segSvg, caption: 'Digit 2 uses five segments: a, b, g, e and d.' },
    { t: 'table', title: 'Segments lit for each digit (the usual pattern)', head: ['Digit', 'Segments on', 'Count'], rows: [['0', 'a b c d e f', '6'], ['1', 'b c', '2'], ['2', 'a b d e g', '5'], ['3', 'a b c d g', '5'], ['4', 'b c f g', '4'], ['5', 'a c d f g', '5'], ['6', 'a c d e f g', '6'], ['7', 'a b c', '3'], ['8', 'all seven', '7'], ['9', 'a b c d f g', '6']] },
    { t: 'callout', kind: 'exception', text: 'Some decoder chips, including the 7447, show 6 without the top bar a and 9 without the bottom bar d. Exam questions follow the table above unless they say otherwise.' },
    { t: 'p', text: '**Designing one segment.** Each segment is a separate 4-input function of the BCD digit ABCD, with minterms 10 to 15 as don’t-cares because those codes never occur. So a full decoder is seven K-maps. Segment e, for example, is lit only for 0, 2, 6 and 8.' },
    { t: 'example', n: '12.1', level: 1, title: 'Segments for the digit 7',
      engine: { fn: 'sevenSeg', args: [7], expect: { segments: 'abc', bits: '1110000', commonAnode: '0001111' } },
      problem: 'Which segments light for 7? Give the outputs abcdefg for a common-cathode and a common-anode display.',
      steps: ['7 uses the top bar and the right side: a, b, c.', 'Common cathode (1 = on): abcdefg = 1110000.', 'Common anode (0 = on): invert → 0001111.'],
      answer: 'a, b, c; 1110000 (common cathode), 0001111 (common anode)', verify: 'Three segments lit ✓.' },
    { t: 'example', n: '12.2', level: 3, title: 'Minimal expression for segment e',
      engine: { fn: 'sortedSop', args: [4, [0, 2, 6, 8], [10, 11, 12, 13, 14, 15]], expect: "B'D' + CD'" },
      problem: 'Segment e is on for digits 0, 2, 6 and 8. Find its minimal SOP using the don’t-cares 10 to 15.',
      steps: ['Minterms 0, 2, 6, 8; don’t-cares 10–15.', 'm0, m2, m8, m10 (the four corners, B = 0, D = 0) → B′D′.', 'm2, m6, m10, m14 (C = 1, D = 0) → CD′.'],
      answer: 'e = B′D′ + CD′', verify: 'Digit 4 = 0100: B′D′ = 0 and CD′ = 0 → e off ✓.' },
    { t: 'p', text: '**Parity generator and checker.** A **parity bit** is added to a group of data bits so that the total number of 1s is even (**even parity**) or odd (**odd parity**). The sender’s **parity generator** computes the bit with XOR gates: for even parity, P = D1 ⊕ D2 ⊕ … ⊕ Dn (it is 1 when the data has an odd number of 1s, making the total even). The receiver’s **parity checker** XORs all the received bits, including P; for even parity the result is 0 if no error is found and 1 if an error is detected.' },
    { t: 'example', n: '12.3', level: 1, title: 'Even parity bit for 1011001',
      engine: { fn: 'parity', args: ['1011001', true], expect: { ones: 4, parityBit: 0, sent: '10110010' } },
      problem: 'Find the even parity bit for the 7 data bits 1011001.',
      steps: ['Count the 1s: 1 + 0 + 1 + 1 + 0 + 0 + 1 = 4 (even).', 'The total is already even, so P = 0.'],
      answer: 'P = 0; the word sent is 1011001 0', verify: 'XOR of the bits = 0 for an even count ✓.' },
    { t: 'example', n: '12.4', level: 2, title: 'Check a received word',
      engine: { fn: 'parityCheck', args: ['10110011', true], expect: { error: 1 } },
      problem: 'Even parity is used. The word 1011001 1 (data plus parity) is received. Is there an error?',
      steps: ['Count all eight bits: five 1s (odd).', 'Even parity expects an even count, so the checker output is 1: an error is detected.'],
      answer: 'Error detected', verify: 'A single parity bit detects any odd number of flipped bits but cannot say which bit; it misses two flipped bits.' },
    { t: 'hinglish', text: 'Seven-segment mein a se g tak saat bar hote hain; har segment BCD digit ka alag function hai, 10–15 don’t-care. Common anode mein 0 se segment jalta hai (7447). Parity generator XOR se banta hai; checker saare bits ka XOR leta hai, 1 aaye to error.' },
    { t: 'check', id: 'c12c', q: { type: 'mcq', q: 'How many segments are lit to show the digit 8?', options: ['5', '6', '7', '8'], answer: 2, explain: 'All seven segments.' } }
  ] },
  /* ------------------------------------------------------------ 13 */
  { id: 'c13', title: '13. Hazards, choosing a block, and exam facts', level: 3, blocks: [
    { t: 'p', text: 'Real gates have delays, so for a short moment after an input change an output can show a wrong value before it settles. This short wrong pulse is a **glitch**, and the circuit condition that causes it is a **hazard**. A **static-1 hazard** is when the output should stay at 1 but briefly drops to 0; a static-0 hazard is a brief 1 where the output should stay 0. In a two-level SOP circuit, a static-1 hazard happens when two adjacent 1s on the K-map are covered by different groups: while the input moves from one group to the other, both products can be 0 for an instant.' },
    { t: 'p', text: '**Removing a hazard.** Add the **consensus term**: a redundant group that covers the two neighbouring 1s. For F = AB + A′C, when B = C = 1 and A changes, the output should stay at 1, but AB turns off while A′C turns on, and the inverter delay on A can leave a gap. Adding BC (the consensus of AB and A′C) keeps the output at 1 during the change. The function is unchanged, as the consensus theorem says; only the timing improves. Hazards matter most in asynchronous circuits; clocked circuits sample their inputs after the glitches have died away.' },
    { t: 'example', n: '13.1', level: 3, title: 'The hazard-free cover is the same function',
      engine: { fn: 'boolEquiv', args: ["AB + A'C", "AB + A'C + BC"], expect: { equal: true } },
      problem: 'Show that adding BC to F = AB + A′C does not change F.',
      steps: ['By the consensus theorem, AB + A′C + BC = AB + A′C.', 'Check the only rows where BC = 1: 011 (A′C = 1) and 111 (AB = 1); F was already 1 there.', 'So BC adds no new minterm; it only bridges the step between AB and A′C.'],
      answer: 'Both are Σm(1, 3, 6, 7): BC is redundant logically but removes the static-1 hazard', verify: 'Truth tables are identical ✓.' },
    { t: 'table', title: 'Choosing a block', head: ['Job', 'Best block', 'Why'], rows: [['Add two numbers', 'ripple or CLA adder', 'speed vs cost'], ['Pick one of several sources', 'MUX', 'select lines choose'], ['Send one signal to one of many places', 'DEMUX / decoder with enable', 'select lines choose the output'], ['Many functions of the same inputs', 'decoder + OR gates', 'minterms are shared'], ['One function of n + 1 variables', '2ⁿ : 1 MUX', 'no extra gates'], ['Keyboard to code', 'priority encoder', 'handles several keys and no key'], ['Drive a digit display', 'BCD-to-7-segment decoder', 'one output per segment']] },
    { t: 'table', title: 'Common 74-series chips (exam facts)', head: ['Chip', 'Function'], rows: [['7483', '4-bit binary full adder'], ['74182', 'look-ahead carry generator'], ['74151', '8-to-1 MUX'], ['74153', 'dual 4-to-1 MUX'], ['74157', 'quad 2-to-1 MUX'], ['74138', '3-to-8 decoder/demultiplexer (active-low outputs)'], ['74154', '4-to-16 decoder/demultiplexer'], ['74148', '8-to-3 priority encoder'], ['74147', '10-to-4 (decimal to BCD) priority encoder'], ['7485', '4-bit magnitude comparator'], ['7447', 'BCD to seven-segment decoder/driver (common anode)'], ['74280', '9-bit parity generator/checker']] },
    { t: 'p', text: '**Programmable logic.** Instead of wiring many chips, a designer can program one device. A **ROM** with n address lines is a decoder (all 2ⁿ minterms) followed by a programmable OR array, so it stores any truth table. A **PLA** (programmable logic array) has a programmable AND array and a programmable OR array, so it holds only the product terms needed. A **PAL** has a programmable AND array and a fixed OR array. These lead on to the FPGAs used today. The idea is the same as in this chapter: every function is a sum of products.' },
    { t: 'table', title: 'Quick numbers to remember', head: ['Item', 'Value'], rows: [['Select lines of 2ⁿ:1 MUX', 'n'], ['MUX for n + 1 variables', '2ⁿ : 1'], ['Decoder outputs for n inputs', '2ⁿ'], ['Gates in half adder (NAND)', '5'], ['Gates in full adder (NAND)', '9'], ['XOR gates in n-bit binary-to-Gray', 'n − 1'], ['BCD correction', 'add 0110 if sum > 9 or carry'], ['Ripple delay', 'n·tc for the final carry'], ['16:1 from 4:1 MUXes', '5'], ['4-to-16 from 3-to-8 decoders with enable', '2']] },
    { t: 'hinglish', text: 'Gate delay ki wajah se output kuch pal ke liye galat ho sakta hai (glitch); isse hazard kehte hain. Consensus term jodne se static-1 hazard hat jaata hai, function wahi rehta hai. Chip numbers yaad rakho: 7483 adder, 74151 MUX, 74138 decoder, 74148 priority encoder, 7485 comparator, 7447 seven-segment.' },
    { t: 'check', id: 'c13c', q: { type: 'mcq', q: 'The 74138 IC is a:', options: ['4-bit adder', '3-to-8 decoder', '8-to-1 MUX', 'magnitude comparator'], answer: 1, explain: '74138 is a 3-to-8 line decoder/demultiplexer.' } }
  ] }
  ],
  exam: {
    prelims: ['Half and full adder and subtractor equations and truth tables', 'Gate counts: HA 5 NAND, FA 9 NAND; FA from 2 HA + OR', 'Ripple-carry adder delay; carry look-ahead G, P and carry equations', 'Adder-subtractor with XOR gates; overflow Cn ⊕ Cn−1', 'BCD adder: add 6 when the sum is above 9 or a carry occurs', 'MUX: select lines, implementing functions, MUX trees', 'Decoder/DEMUX: outputs, enable, decoder + OR gates, decoder trees', 'Encoder and priority encoder outputs and the valid bit', 'Magnitude comparator equations (MSB first)', 'Binary–Gray, BCD–Excess-3, 2421 conversions; self-complementing codes', 'Seven-segment segments; common anode vs cathode; parity generator/checker', 'Static hazards and the consensus term; 74-series chip numbers'],
    mains: [], pyqIds: [],
    note: 'No previous-year question text on this topic is available in this project’s verified sources, so none is shown as a PYQ. Combinational circuits (adders, subtractors, MUX, DEMUX, encoders, decoders, comparators, code converters) are listed in the digital logic part of the STET Computer Science syllabus (as reported; see the Official syllabus register).'
  },
  summary: {
    points: ['A combinational circuit’s outputs depend only on its present inputs; design goes truth table → K-map → gates.', 'Half adder: S = A ⊕ B, C = AB. Full adder: S = A ⊕ B ⊕ Cin, Cout = AB + Cin(A ⊕ B); FA = 2 HA + OR.', 'Half subtractor: D = A ⊕ B, Bo = A′B. Full subtractor borrow: A′B + A′Bin + BBin.', 'Ripple adder: final carry after n·tc. CLA: Gi = AiBi, Pi = Ai ⊕ Bi, Ci+1 = Gi + PiCi, all carries in parallel.', 'Adder-subtractor: XOR B with M and set C0 = M; M = 1 gives A − B.', 'BCD adder: add 0110 when the 4-bit sum exceeds 9 or there is a carry: Cout = K + Z8Z4 + Z8Z2.', 'A 2ⁿ:1 MUX has n select lines and can make any function of n + 1 variables.', 'A decoder gives all 2ⁿ minterms; decoder + OR gates make any function; a decoder with enable is a DEMUX.', 'A priority encoder outputs the code of the highest active input and a valid bit.', 'A comparator decides at the first unequal bit from the MSB; equality is the AND of XNORs.', 'Gray code changes one bit per step: Gi = B(i+1) ⊕ Bi; Excess-3 = BCD + 3; Excess-3 and 2421 are self-complementing.', 'Seven-segment decoders have one function per segment with don’t-cares 10–15; parity uses XOR.'],
    dates: [],
    terms: [['Combinational circuit', 'output depends only on present inputs'], ['Propagate / generate', 'Pi = Ai ⊕ Bi / Gi = AiBi'], ['Select lines', 'inputs that choose a MUX input or DEMUX output'], ['Enable', 'input that turns a decoder on or off'], ['Priority encoder', 'encodes the highest active input'], ['Valid bit', 'shows that some input is active'], ['Self-complementing code', '9’s complement by inverting bits'], ['Static hazard', 'brief wrong output while it should stay constant'], ['Common anode', 'segment lights on a 0']],
    memory: ['FA carry = majority; FA sum = odd parity.', 'NAND count: half adder 5, full adder 9.', 'BCD: “more than nine, add six”.', 'MUX: 2ⁿ inputs, n selects; one more variable goes on the data inputs.', 'Comparator: decide at the first difference from the top.', 'Binary → Gray: copy the first bit, then XOR neighbours.']
  },
  formulaSheet: [['Half adder', 'S = A ⊕ B, C = AB'], ['Full adder', 'S = A ⊕ B ⊕ Cin, Cout = AB + Cin(A ⊕ B)'], ['Half subtractor', 'D = A ⊕ B, Bo = A′B'], ['Full subtractor', 'D = A ⊕ B ⊕ Bin, Bout = A′B + A′Bin + BBin'], ['Ripple delay', 'Cn after n·tc; last sum after (n − 1)tc + ts'], ['Carry look-ahead', 'Ci+1 = Gi + PiCi, Gi = AiBi, Pi = Ai ⊕ Bi'], ['Overflow', 'V = Cn ⊕ Cn−1'], ['BCD correction', 'Cout = K + Z8Z4 + Z8Z2; add 0110'], ['4:1 MUX', 'Y = S1′S0′I0 + S1′S0I1 + S1S0′I2 + S1S0I3'], ['Comparator (A > B)', 'A3B3′ + x3A2B2′ + x3x2A1B1′ + x3x2x1A0B0′'], ['Binary → Gray', 'Gi = B(i+1) ⊕ Bi'], ['Gray → binary', 'Bi = B(i+1) ⊕ Gi']],
  practice: [
    { id: 'q1', type: 'mcq', difficulty: 'E', q: 'The carry output of a half adder is:', options: ['A ⊕ B', 'AB', 'A + B', 'A′B'], answer: 1, explain: 'A carry only for 1 + 1.', label: 'AI-generated practice', engine: { fn: 'halfAdder', args: [1, 1], expect: { sum: 0, carry: 1 } } },
    { id: 'q2', type: 'mcq', difficulty: 'E', q: 'A full adder adds:', options: ['two bits', 'three bits', 'four bits', 'two bytes'], answer: 1, explain: 'A, B and the carry-in.', label: 'AI-generated practice' },
    { id: 'q3', type: 'mcq', difficulty: 'E', q: 'The sum output of a full adder is 1 when the number of 1s among A, B, Cin is:', options: ['even', 'odd', 'two or more', 'zero'], answer: 1, explain: 'S = A ⊕ B ⊕ Cin is the odd-parity function.', label: 'AI-generated practice', engine: { fn: 'fullAdder', args: [1, 0, 0], expect: { sum: 1, cout: 0 } } },
    { id: 'q4', type: 'mcq', difficulty: 'E', q: 'Minimum number of 2-input NAND gates for a half adder:', options: ['4', '5', '6', '9'], answer: 1, explain: '4 NANDs make the XOR and one more NAND (as an inverter on the shared AB′ signal) gives the carry: 5 in all.', label: 'AI-generated practice' },
    { id: 'q5', type: 'mcq', difficulty: 'E', q: 'Minimum number of 2-input NAND gates for a full adder:', options: ['5', '7', '9', '12'], answer: 2, explain: 'Standard result: 9 NAND gates.', label: 'AI-generated practice' },
    { id: 'q6', type: 'mcq', difficulty: 'E', q: 'The borrow output of a half subtractor (A − B) is:', options: ['AB', 'A′B', 'AB′', 'A ⊕ B'], answer: 1, explain: 'Borrow only for 0 − 1.', label: 'AI-generated practice', engine: { fn: 'halfSub', args: [0, 1], expect: { diff: 1, borrow: 1 } } },
    { id: 'q7', type: 'mcq', difficulty: 'M', q: 'For a full subtractor with A = 1, B = 1, Bin = 1, the outputs D and Bout are:', options: ['0, 0', '1, 0', '0, 1', '1, 1'], answer: 3, explain: '1 − 1 − 1 = −1: borrow 2 → 2 + 1 − 2 = 1, Bout = 1.', label: 'AI-generated practice', engine: { fn: 'fullSub', args: [1, 1, 1], expect: { diff: 1, bout: 1 } } },
    { id: 'q8', type: 'mcq', difficulty: 'M', q: 'In a 4-bit ripple-carry adder adding 0111 + 0001, the final carry C4 is:', options: ['0', '1', 'undefined', 'depends on C0 only'], answer: 0, explain: '7 + 1 = 8 = 1000 fits in 4 bits, so C4 = 0.', label: 'AI-generated practice', engine: { fn: 'rippleAdd', args: ['0111', '0001', 0], expect: { sum: '1000', cout: 0 } } },
    { id: 'q9', type: 'mcq', difficulty: 'M', q: 'A 32-bit ripple-carry adder uses full adders with a carry delay of 2 ns. The final carry is ready after:', options: ['2 ns', '32 ns', '64 ns', '16 ns'], answer: 2, explain: '32 × 2 = 64 ns.', label: 'AI-generated practice', engine: { fn: 'rippleDelay', args: [32, 2], expect: { coutDelay: 64 } } },
    { id: 'q10', type: 'mcq', difficulty: 'M', q: 'In a carry look-ahead adder, Ci+1 equals:', options: ['Gi · PiCi', 'Gi + PiCi', 'Pi + GiCi', 'Gi ⊕ Ci'], answer: 1, explain: 'Generate, or propagate an incoming carry.', label: 'AI-generated practice' },
    { id: 'q11', type: 'mcq', difficulty: 'M', q: 'How many product terms does C3 of a carry look-ahead adder have (including G2)?', options: ['2', '3', '4', '5'], answer: 2, explain: 'C3 = G2 + P2G1 + P2P1G0 + P2P1P0C0: 4 terms.', label: 'AI-generated practice', engine: { fn: 'claExpr', args: [3], expect: { last: 'C3 = G2 + P2G1 + P2P1G0 + P2P1P0C0' } } },
    { id: 'q12', type: 'mcq', difficulty: 'M', q: 'The main advantage of a carry look-ahead adder over a ripple-carry adder is:', options: ['fewer gates', 'higher speed', 'no XOR gates', 'works only for BCD'], answer: 1, explain: 'Carries are produced in parallel.', label: 'AI-generated practice' },
    { id: 'q13', type: 'mcq', difficulty: 'M', q: 'In an adder-subtractor, when the mode M = 1 the circuit computes:', options: ['A + B', 'A − B', 'B − A', 'A + B + 1'], answer: 1, explain: 'B is inverted and C0 = 1: A + B′ + 1 = A − B.', label: 'AI-generated practice', engine: { fn: 'addSub', args: ['1001', '0011', 1], expect: { result: '0110' } } },
    { id: 'q14', type: 'mcq', difficulty: 'M', q: 'Adding the BCD digits 0111 and 0101 gives, after correction:', options: ['1100', '0001 0010', '0001 0011', '1 1100'], answer: 1, explain: '7 + 5 = 12 = 1100 > 9 → add 0110 → 1 0010: carry 1, digit 2.', label: 'AI-generated practice', engine: { fn: 'bcdAdd', args: ['7', '5'], expect: { bcd: '0001 0010' } } },
    { id: 'q15', type: 'mcq', difficulty: 'M', q: 'A BCD adder adds 0110 when:', options: ['the sum is less than 9', 'the sum is greater than 9 or a carry is produced', 'the sum is odd', 'always'], answer: 1, explain: 'That is the correction rule.', label: 'AI-generated practice' },
    { id: 'q16', type: 'mcq', difficulty: 'E', q: 'An 8:1 multiplexer has how many select lines?', options: ['2', '3', '4', '8'], answer: 1, explain: '2³ = 8.', label: 'AI-generated practice' },
    { id: 'q17', type: 'mcq', difficulty: 'M', q: 'The minimum number of 4:1 MUXes needed to build a 16:1 MUX is:', options: ['4', '5', '6', '8'], answer: 1, explain: '4 at the first level + 1 at the second.', label: 'AI-generated practice', engine: { fn: 'treeCount', args: [16, 4], expect: { count: 5 } } },
    { id: 'q18', type: 'mcq', difficulty: 'M', q: 'A 4:1 MUX can implement any Boolean function of at most how many variables (with an inverter available)?', options: ['2', '3', '4', '5'], answer: 1, explain: 'n select variables plus one on the data inputs: 2 + 1 = 3.', label: 'AI-generated practice' },
    { id: 'q19', type: 'mcq', difficulty: 'H', q: 'F(A, B, C) = Σm(0, 2, 3, 6) is made with a 4:1 MUX, A and B on the select lines. The data inputs I0, I1, I2, I3 are:', options: ['C′, 1, 0, C′', 'C, 1, 0, C', 'C′, 0, 1, C′', '1, C′, 0, C'], answer: 0, explain: '(m0, m1) = 1, 0 → C′; (m2, m3) = 1, 1 → 1; (m4, m5) = 0, 0 → 0; (m6, m7) = 1, 0 → C′.', label: 'AI-generated practice', engine: { fn: 'muxImplement', args: [3, [0, 2, 3, 6]], expect: { inputs: ["C'", '1', '0', "C'"] } } },
    { id: 'q20', type: 'mcq', difficulty: 'E', q: 'A 4-to-16 decoder has how many outputs active at a time (when enabled)?', options: ['0', '1', '4', '16'], answer: 1, explain: 'Exactly one output corresponds to the input code.', label: 'AI-generated practice' },
    { id: 'q21', type: 'mcq', difficulty: 'M', q: 'A 3-to-8 decoder with active-low outputs receives 011. The outputs D7 … D0 are:', options: ['00001000', '11110111', '11111011', '00000100'], answer: 1, explain: 'D3 goes low; the rest stay high.', label: 'AI-generated practice', engine: { fn: 'decoder', args: ['011', 1, true], expect: { outputs: '11110111' } } },
    { id: 'q22', type: 'mcq', difficulty: 'M', q: 'A decoder with an enable input can be used as a:', options: ['multiplexer', 'demultiplexer', 'encoder', 'comparator'], answer: 1, explain: 'The enable becomes the data input and the inputs become select lines.', label: 'AI-generated practice' },
    { id: 'q23', type: 'mcq', difficulty: 'M', q: 'How many 2-to-4 decoders (with enables) make a 4-to-16 decoder in a tree?', options: ['4', '5', '6', '8'], answer: 1, explain: '4 output decoders + 1 to enable them.', label: 'AI-generated practice', engine: { fn: 'treeCount', args: [16, 4], expect: { count: 5 } } },
    { id: 'q24', type: 'mcq', difficulty: 'E', q: 'An 8-to-3 encoder with only D6 active outputs:', options: ['011', '110', '101', '111'], answer: 1, explain: '6 = 110.', label: 'AI-generated practice' },
    { id: 'q25', type: 'mcq', difficulty: 'M', q: 'An 8-input priority encoder (D7 highest) has D1, D4 and D6 active. Its output is:', options: ['001', '100', '110', '111'], answer: 2, explain: 'D6 has the highest priority → 110.', label: 'AI-generated practice', engine: { fn: 'priorityEncode', args: ['01010010'], expect: { code: '110' } } },
    { id: 'q26', type: 'mcq', difficulty: 'M', q: 'The valid output V of a priority encoder is 0 when:', options: ['D0 is active', 'two inputs are active', 'no input is active', 'the highest input is active'], answer: 2, explain: 'V = OR of all inputs.', label: 'AI-generated practice' },
    { id: 'q27', type: 'mcq', difficulty: 'E', q: 'In a 1-bit comparator, A > B is given by:', options: ['AB', 'A′B', 'AB′', 'A ⊕ B'], answer: 2, explain: 'A = 1, B = 0.', label: 'AI-generated practice' },
    { id: 'q28', type: 'mcq', difficulty: 'M', q: 'Comparing A = 0110 and B = 0101, which bit position (0 = LSB) decides the result?', options: ['bit 3', 'bit 2', 'bit 1', 'bit 0'], answer: 2, explain: 'Bits 3 and 2 are equal; bit 1 differs (1 vs 0), so A > B.', label: 'AI-generated practice', engine: { fn: 'magCompare', args: ['0110', '0101'], expect: { gt: 1, decidedAtBit: 1 } } },
    { id: 'q29', type: 'mcq', difficulty: 'E', q: 'The Gray code of binary 1001 is:', options: ['1101', '1110', '1011', '1100'], answer: 0, explain: '1, 1⊕0 = 1, 0⊕0 = 0, 0⊕1 = 1 → 1101.', label: 'AI-generated practice', engine: { fn: 'codeConvert', args: ['1001', 'bin', 'gray'], expect: { result: '1101' } } },
    { id: 'q30', type: 'mcq', difficulty: 'M', q: 'Gray code 1101 in binary is:', options: ['1001', '1011', '1110', '1101'], answer: 0, explain: '1, 1⊕1 = 0, 0⊕0 = 0, 0⊕1 = 1 → 1001.', label: 'AI-generated practice', engine: { fn: 'codeConvert', args: ['1101', 'gray', 'bin'], expect: { result: '1001' } } },
    { id: 'q31', type: 'mcq', difficulty: 'E', q: 'The Excess-3 code of decimal 6 is:', options: ['0110', '1001', '0011', '1100'], answer: 1, explain: '6 + 3 = 9 = 1001.', label: 'AI-generated practice', engine: { fn: 'codeConvert', args: ['6', 'dec', 'xs3'], expect: { result: '1001' } } },
    { id: 'q32', type: 'mcq', difficulty: 'M', q: 'Which of these codes is self-complementing?', options: ['BCD 8421', 'Gray', 'Excess-3', 'ASCII'], answer: 2, explain: 'Inverting an Excess-3 digit gives its 9’s complement.', label: 'AI-generated practice' },
    { id: 'q33', type: 'mcq', difficulty: 'M', q: 'Which segments are lit for the digit 4 on a seven-segment display?', options: ['a, b, c', 'b, c, f, g', 'a, f, g, c', 'b, c, e, g'], answer: 1, explain: 'Top-left f, middle g and the right side b, c.', label: 'AI-generated practice', engine: { fn: 'sevenSeg', args: [4], expect: { segments: 'bcfg' } } },
    { id: 'q34', type: 'mcq', difficulty: 'M', q: 'The odd parity bit for the data 1101 is:', options: ['0', '1', '2', 'none needed'], answer: 0, explain: 'Three 1s already (odd), so P = 0.', label: 'AI-generated practice', engine: { fn: 'parity', args: ['1101', false], expect: { parityBit: 0 } } },
    { id: 'q35', type: 'mcq', difficulty: 'H', q: 'A static-1 hazard in an SOP circuit is removed by:', options: ['adding the consensus term', 'removing an essential prime implicant', 'using only NOR gates', 'adding a flip-flop'], answer: 0, explain: 'The redundant consensus group bridges the two groups.', label: 'AI-generated practice' }
  ],
  flashcards: [
    { q: 'Half adder outputs?', a: 'S = A ⊕ B, C = AB.' }, { q: 'Full adder outputs?', a: 'S = A ⊕ B ⊕ Cin, Cout = AB + Cin(A ⊕ B).' },
    { q: 'Full adder from half adders?', a: '2 half adders + 1 OR gate.' }, { q: 'NAND gates for HA / FA?', a: '5 / 9.' },
    { q: 'Half subtractor borrow?', a: 'A′B.' }, { q: 'Full subtractor borrow?', a: 'A′B + A′Bin + B·Bin.' },
    { q: 'Ripple adder final carry delay?', a: 'n × carry delay of one full adder.' }, { q: 'CLA generate and propagate?', a: 'Gi = AiBi, Pi = Ai ⊕ Bi; Ci+1 = Gi + PiCi.' },
    { q: 'Adder-subtractor trick?', a: 'XOR B with M and set C0 = M; M = 1 gives A − B.' }, { q: 'BCD correction?', a: 'Add 0110 if the sum is above 9 or a carry occurs.' },
    { q: 'Select lines of a 2ⁿ:1 MUX?', a: 'n.' }, { q: 'Function size for a 2ⁿ:1 MUX?', a: 'Any function of n + 1 variables.' },
    { q: 'Decoder output k equals?', a: 'Minterm mk of the inputs.' }, { q: 'Decoder with enable works as?', a: 'A demultiplexer.' },
    { q: 'Priority encoder valid bit?', a: 'V = 1 when any input is active.' }, { q: 'Binary → Gray?', a: 'Copy the MSB; then XOR neighbouring bits.' },
    { q: 'Self-complementing codes?', a: 'Excess-3 and 2421.' }, { q: 'Common anode display?', a: 'Segment lights on a 0 (7447 driver).' }
  ]
});
})();
