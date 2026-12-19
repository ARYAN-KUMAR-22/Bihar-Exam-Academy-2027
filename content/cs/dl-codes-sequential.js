/* FULL CHAPTER — Binary codes, error detection/correction and sequential circuits: weighted and non-weighted binary
   codes (BCD 8421, +6 addition correction, 2421, Excess-3 self-complementing property, Gray unit-distance code and
   Binary↔Gray XOR conversions); alphanumeric and character codes (7-bit ASCII, Extended ASCII, EBCDIC, ISCII, Unicode
   UTF-8/UTF-16/UTF-32); error detection and correction (even/odd parity, Hamming distance, Hamming(7,4) encoding and
   syndrome decoding); combinational vs sequential circuits, latches vs flip-flops, NOR/NAND SR latches and clocked SR
   flip-flop; JK, D and T flip-flops with truth, characteristic and excitation tables plus Preset/Clear; race-around
   condition and Master-Slave JK flip-flop; registers, shift registers (SISO, SIPO, PISO, PIPO, universal) and Ring /
   Johnson counters; asynchronous (ripple) up/down counters, cumulative propagation delay and decoding glitches;
   synchronous counters, Mod-N counters, frequency division, cascading and decade (BCD) counters; exam facts, traps
   and revision strategy with interactive Hamming lab. Covers syllabus chapters DL.2 (Codes) and DL.5 (Sequential
   circuits) for Bihar STET Paper II and BPSC TRE Higher Secondary Computer Science.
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

/* SVG 1: 4-bit Binary-to-Gray XOR Converter Circuit */
var binGraySvg = (function () {
  var o = '<svg viewBox="0 0 680 230" role="img" aria-label="Four-bit Binary-to-Gray code converter circuit. MSB B3 passes directly to G3. Three XOR gates compute G2 equals B3 XOR B2, G1 equals B2 XOR B1, and G0 equals B1 XOR B0." style="' + S + ';max-width:680px;width:100%">';
  o += t(340, 22, '4-bit Binary-to-Gray Code Converter (3 XOR gates)', { anchor: 'middle', bold: true, size: 14 });
  var ys = [56, 102, 148, 194];
  var bl = ['B3 (MSB)', 'B2', 'B1', 'B0 (LSB)'];
  var gl = ['G3 = B3', 'G2 = B3 ⊕ B2', 'G1 = B2 ⊕ B1', 'G0 = B1 ⊕ B0'];
  ys.forEach(function (y, i) {
    o += rect(20, y - 14, 92, 28, DIM, 5) + t(66, y + 5, bl[i], { anchor: 'middle', bold: true, size: 12, mono: true });
    o += rect(510, y - 14, 150, 28, i === 0 ? OK : HI, 5) + t(585, y + 5, gl[i], { anchor: 'middle', bold: true, size: 12, mono: true });
  });
  // Direct wire for B3 -> G3
  o += arrow(112, 56, 510, 56, ACC);
  // Tap dots and XOR gates for G2, G1, G0
  for (var i = 1; i <= 3; i++) {
    var yTop = ys[i - 1], yBot = ys[i], tapX = 165 + (i - 1) * 35;
    o += circ(tapX, yTop, 3.5, ACC, ACC);
    o += line(tapX, yTop, tapX, yBot - 8, ACC, 1.5);
    o += arrow(tapX, yBot - 8, 315, yBot - 8, ACC);
    o += arrow(112, yBot, 315, yBot + 8, 'var(--ink2)');
    // XOR gate block
    o += rect(315, yBot - 16, 78, 32, 'var(--surface)', 14, ACC);
    o += t(354, yBot + 5, 'XOR (⊕)', { anchor: 'middle', bold: true, size: 12, fill: ACC });
    o += arrow(393, yBot, 510, yBot, ACC);
  }
  return o + '</svg>';
})();

/* SVG 2: SR, JK, D and T Flip-Flop Symbols & Clock Edge Notation */
var ffSymbolsSvg = (function () {
  var o = '<svg viewBox="0 0 680 250" role="img" aria-label="Logic symbols for edge-triggered SR, JK, D and T flip-flops showing inputs, clock triangle for positive edge, bubble plus triangle for negative edge, and complementary outputs Q and Q-bar." style="' + S + ';max-width:680px;width:100%">';
  o += t(340, 20, 'Standard Edge-Triggered Flip-Flop Symbols & Clock Edge Notation', { anchor: 'middle', bold: true, size: 14 });
  var ffs = [
    { name: 'SR Flip-Flop', sub: 'Positive-edge', in1: 'S', in2: 'R', neg: false, bg: DIM },
    { name: 'JK Flip-Flop', sub: 'Negative-edge', in1: 'J', in2: 'K', neg: true, bg: HI },
    { name: 'D Flip-Flop', sub: 'Positive-edge', in1: 'D', in2: null, neg: false, bg: OK },
    { name: 'T Flip-Flop', sub: 'Negative-edge', in1: 'T', in2: null, neg: true, bg: DIM }
  ];
  ffs.forEach(function (f, i) {
    var x = 18 + i * 166;
    o += rect(x, 36, 152, 162, 'var(--surface)', 8);
    o += t(x + 76, 56, f.name, { anchor: 'middle', bold: true, size: 12 });
    o += t(x + 76, 72, f.sub, { anchor: 'middle', size: 10, fill: 'var(--ink2)' });
    // Core FF box
    var bx = x + 36, by = 84, bw = 80, bh = 96;
    o += rect(bx, by, bw, bh, f.bg, 4, ACC);
    // Input 1
    o += line(x + 12, by + 22, bx, by + 22, 'var(--ink2)', 1.5);
    o += t(bx + 10, by + 26, f.in1, { bold: true, size: 12, mono: true });
    // Input 2 (if SR/JK)
    if (f.in2) {
      o += line(x + 12, by + 76, bx, by + 76, 'var(--ink2)', 1.5);
      o += t(bx + 10, by + 80, f.in2, { bold: true, size: 12, mono: true });
    }
    // Clock input with triangle (+ optional bubble)
    var cy = by + 48;
    if (f.neg) {
      o += line(x + 12, cy, bx - 8, cy, ACC, 1.6);
      o += circ(bx - 4, cy, 4, 'var(--surface)', ACC);
    } else {
      o += line(x + 12, cy, bx, cy, ACC, 1.6);
    }
    o += '<path d="M' + bx + ',' + (cy - 7) + ' L' + (bx + 11) + ',' + cy + ' L' + bx + ',' + (cy + 7) + '" fill="none" stroke="' + ACC + '" stroke-width="1.5"/>';
    o += t(x + 14, cy - 6, 'CLK', { size: 9, fill: ACC, bold: true });
    // Outputs Q and Q'
    o += line(bx + bw, by + 24, x + 142, by + 24, 'var(--ink2)', 1.5);
    o += t(bx + bw - 16, by + 28, 'Q', { bold: true, size: 12, mono: true });
    o += line(bx + bw + 8, by + 74, x + 142, by + 74, 'var(--ink2)', 1.5);
    o += circ(bx + bw + 4, by + 74, 4, 'var(--surface)', 'var(--ink2)');
    o += t(bx + bw - 19, by + 78, "Q'", { bold: true, size: 12, mono: true });
  });
  // Legend strip at bottom
  o += rect(18, 208, 644, 30, DIM, 6);
  o += t(340, 227, 'Triangle (▷) = edge-triggered   |   No bubble = Rising edge (0→1)   |   Bubble (○▷) = Falling edge (1→0)', { anchor: 'middle', size: 11, bold: true });
  return o + '</svg>';
})();

/* SVG 3: Master-Slave JK Flip-Flop Block Diagram */
var masterSlaveSvg = (function () {
  var o = '<svg viewBox="0 0 680 245" role="img" aria-label="Master-Slave JK flip-flop block diagram. A Master JK latch receives J, K, feedback from Q-bar and Q, and the uninverted clock. Its outputs feed a Slave SR latch clocked by an inverted clock signal, isolating outputs during the clock HIGH phase." style="' + S + ';max-width:680px;width:100%">';
  o += t(340, 22, 'Master-Slave JK Flip-Flop (Eliminates Race-Around Condition)', { anchor: 'middle', bold: true, size: 14 });
  // Master block
  o += rect(120, 54, 175, 118, HI, 8, ACC);
  o += t(207, 82, 'MASTER', { anchor: 'middle', bold: true, size: 14, fill: ACC });
  o += t(207, 100, '(Clocked JK Latch)', { anchor: 'middle', size: 11, fill: 'var(--ink2)' });
  o += t(207, 122, 'Active when CLK = 1', { anchor: 'middle', size: 11, bold: true });
  o += t(134, 80, 'J', { bold: true, mono: true }) + t(134, 152, 'K', { bold: true, mono: true });
  o += t(274, 80, 'Qm', { bold: true, mono: true, size: 11 }) + t(270, 152, "Qm'", { bold: true, mono: true, size: 11 });
  // Slave block
  o += rect(385, 54, 175, 118, OK, 8, ACC);
  o += t(472, 82, 'SLAVE', { anchor: 'middle', bold: true, size: 14, fill: ACC });
  o += t(472, 100, '(Clocked SR Latch)', { anchor: 'middle', size: 11, fill: 'var(--ink2)' });
  o += t(472, 122, 'Active when CLK = 0', { anchor: 'middle', size: 11, bold: true });
  o += t(396, 80, 'S', { bold: true, mono: true }) + t(396, 152, 'R', { bold: true, mono: true });
  o += t(542, 80, 'Q', { bold: true, mono: true }) + t(538, 152, "Q'", { bold: true, mono: true });
  // External J, K inputs
  o += arrow(45, 76, 120, 76, 'var(--ink2)') + t(30, 80, 'J', { bold: true, mono: true, size: 13 });
  o += arrow(45, 148, 120, 148, 'var(--ink2)') + t(30, 152, 'K', { bold: true, mono: true, size: 13 });
  // Master to Slave links
  o += arrow(295, 76, 385, 76, ACC);
  o += arrow(295, 148, 385, 148, ACC);
  // Final Q and Q' outputs
  o += arrow(560, 76, 635, 76, 'var(--ink2)') + t(646, 80, 'Q', { bold: true, mono: true, size: 13 });
  o += arrow(560, 148, 635, 148, 'var(--ink2)') + t(646, 152, "Q'", { bold: true, mono: true, size: 13 });
  // Feedback lines (Q' -> Master J gate, Q -> Master K gate)
  o += circ(595, 76, 3.5, ACC, ACC) + line(595, 76, 595, 36, ACC, 1.3, true) + line(595, 36, 82, 36, ACC, 1.3, true) + line(82, 36, 82, 134, ACC, 1.3, true) + arrow(82, 134, 120, 134, ACC, true);
  o += circ(612, 148, 3.5, ACC, ACC) + line(612, 148, 612, 186, ACC, 1.3, true) + line(612, 186, 66, 186, ACC, 1.3, true) + line(66, 186, 66, 92, ACC, 1.3, true) + arrow(66, 92, 120, 92, ACC, true);
  // Clock line + NOT gate to Slave
  o += line(45, 214, 326, 214, ACC, 1.8) + t(26, 218, 'CLK', { bold: true, size: 11, fill: ACC });
  o += circ(207, 214, 3.5, ACC, ACC) + arrow(207, 214, 207, 172, ACC);
  // Inverter triangle
  o += '<path d="M326,204 L350,214 L326,224 Z" fill="var(--surface)" stroke="' + ACC + '" stroke-width="1.6"/>';
  o += circ(354, 214, 4, 'var(--surface)', ACC);
  o += t(339, 236, 'NOT (CLK\')', { anchor: 'middle', size: 10, fill: ACC, bold: true });
  o += line(358, 214, 472, 214, ACC, 1.8) + arrow(472, 214, 472, 172, ACC);
  return o + '</svg>';
})();

/* SVG 4: 4-bit SISO / SIPO Shift Register */
var shiftRegSvg = (function () {
  var o = '<svg viewBox="0 0 680 220" role="img" aria-label="Four-bit shift register built from four D flip-flops connected in cascade. Serial data enters D3, shifts one stage right on every rising clock edge from Q3 to D2 to Q2 to D1 to Q1 to D0 to Q0, with parallel taps available at Q3 through Q0 for SIPO operation." style="' + S + ';max-width:680px;width:100%">';
  o += t(340, 22, '4-bit Right-Shift Register (SISO & SIPO Architecture)', { anchor: 'middle', bold: true, size: 14 });
  var xs = [105, 235, 365, 495];
  var labels = ['FF3 (D3)', 'FF2 (D2)', 'FF1 (D1)', 'FF0 (D0)'];
  var qs = ['Q3', 'Q2', 'Q1', 'Q0'];
  // Serial In
  o += arrow(22, 86, 105, 86, ACC) + t(58, 76, 'Serial In', { anchor: 'middle', size: 11, bold: true, fill: ACC });
  xs.forEach(function (x, i) {
    o += rect(x, 60, 88, 92, i % 2 === 0 ? HI : OK, 6, ACC);
    o += t(x + 44, 80, labels[i], { anchor: 'middle', bold: true, size: 11 });
    o += t(x + 12, 92, 'D', { bold: true, mono: true, size: 12 });
    o += t(x + 70, 92, 'Q', { bold: true, mono: true, size: 12 });
    // Clock triangle at bottom
    o += '<path d="M' + (x + 37) + ',152 L' + (x + 44) + ',141 L' + (x + 51) + ',152" fill="none" stroke="' + ACC + '" stroke-width="1.5"/>';
    // Parallel output tap going up
    var tapX = x + 106;
    if (i < 3) {
      o += arrow(x + 88, 86, xs[i + 1], 86, ACC);
      o += circ(tapX, 86, 3.5, 'var(--ink2)', 'var(--ink2)') + arrow(tapX, 86, tapX, 42, 'var(--ink2)');
      o += t(tapX, 37, qs[i], { anchor: 'middle', bold: true, mono: true, size: 11 });
    } else {
      o += arrow(x + 88, 86, 652, 86, ACC) + t(624, 76, 'Serial Out', { anchor: 'middle', size: 11, bold: true, fill: ACC });
      o += circ(604, 86, 3.5, 'var(--ink2)', 'var(--ink2)') + arrow(604, 86, 604, 42, 'var(--ink2)');
      o += t(604, 37, 'Q0', { anchor: 'middle', bold: true, mono: true, size: 11 });
    }
    // Common clock bus tap
    o += circ(x + 44, 184, 3.5, ACC, ACC) + line(x + 44, 184, x + 44, 152, ACC, 1.5);
  });
  o += line(26, 184, 539, 184, ACC, 1.8) + t(58, 202, 'Common CLK', { anchor: 'middle', size: 11, bold: true, fill: ACC });
  o += t(390, 205, 'SIPO: read Q3–Q0 after 4 clocks   |   SISO: read serially after 4 + 3 = 7 clocks', { anchor: 'middle', size: 11, fill: 'var(--ink2)' });
  return o + '</svg>';
})();

/* SVG 5: 3-bit Asynchronous (Ripple) Up-Counter Timing & Frequency Division */
var rippleSvg = (function () {
  var o = '<svg viewBox="0 0 680 260" role="img" aria-label="Timing diagram of a 3-bit negative-edge-triggered ripple up-counter showing frequency division. Q0 toggles on every falling edge of CLK giving frequency f/2. Q1 toggles on every falling edge of Q0 giving f/4. Q2 toggles on every falling edge of Q1 giving f/8, counting from 000 to 111." style="' + S + ';max-width:680px;width:100%">';
  o += t(340, 20, '3-bit Ripple Up-Counter (Mod-8) Timing & Frequency Division', { anchor: 'middle', bold: true, size: 14 });
  var x0 = 110, step = 66;
  function wave(y, bits, col) {
    var d = 'M' + x0 + ',' + (bits[0] ? y - 16 : y + 10);
    for (var i = 0; i < bits.length; i++) {
      var x = x0 + i * step, yv = bits[i] ? y - 16 : y + 10;
      if (i > 0) d += ' L' + x + ',' + yv;
      d += ' L' + (x + step) + ',' + yv;
    }
    return '<path d="' + d + '" fill="none" stroke="' + col + '" stroke-width="2"/>';
  }
  // Labels
  var rows = [
    ['CLK (f)', 58, ACC],
    ['Q0 (f / 2)', 108, 'var(--ink)'],
    ['Q1 (f / 4)', 158, 'var(--ink)'],
    ['Q2 (f / 8)', 208, ACC]
  ];
  rows.forEach(function (r) {
    o += t(18, r[1] + 4, r[0], { bold: true, size: 12, mono: true, fill: r[2] });
  });
  // Vertical falling-edge guide lines
  for (var k = 0; k <= 8; k++) {
    var gx = x0 + k * step;
    o += line(gx, 38, gx, 224, 'var(--line)', 1, true);
    if (k < 8) {
      var bin = ((k >> 2) & 1) + '' + ((k >> 1) & 1) + '' + (k & 1);
      o += t(gx + step / 2, 246, k + ' (' + bin + ')', { anchor: 'middle', size: 10, mono: true, bold: true });
    }
  }
  // CLK wave (8 full cycles, falling edge at each grid line)
  var clkD = 'M' + x0 + ',42';
  for (var c = 0; c < 8; c++) {
    var cx = x0 + c * step;
    clkD += ' L' + cx + ',68 L' + (cx + step / 2) + ',68 L' + (cx + step / 2) + ',42 L' + (cx + step) + ',42';
  }
  o += '<path d="' + clkD + '" fill="none" stroke="' + ACC + '" stroke-width="2"/>';
  // Q0, Q1, Q2 waves
  o += wave(108, [0, 1, 0, 1, 0, 1, 0, 1], 'var(--ink)');
  o += wave(158, [0, 0, 1, 1, 0, 0, 1, 1], 'var(--ink)');
  o += wave(208, [0, 0, 0, 0, 1, 1, 1, 1], ACC);
  o += t(18, 246, 'State:', { bold: true, size: 11, fill: 'var(--ink2)' });
  return o + '</svg>';
})();

BEA.reg.lesson({
  id: 'cs-dl-codes-sequential',
  title: 'Binary Codes, Error Detection/Correction and Sequential Circuits (Flip-Flops, Registers, Counters)',
  kind: 'full',
  verifiedNote: 'Every binary code conversion, BCD addition, Hamming(7,4) encoding/syndrome decode, characteristic/excitation equation, shift-register cycle count and counter frequency calculation has been independently verified against Morris Mano (Digital Design, 5th ed.), Thomas L. Floyd (Digital Fundamentals, 11th ed.) and A. Anand Kumar (Fundamentals of Digital Circuits). Practice questions are AI-generated (labelled).',
  intro: {
    about: 'A complete, exam-focused chapter combining syllabus units DL.2 (Binary Codes, Alphanumeric Codes and Error Detection/Correction) and DL.5 (Sequential Circuits: Latches, Flip-Flops, Race-Around and Master-Slave, Shift Registers, Ring/Johnson Counters, Asynchronous Ripple Counters and Synchronous Mod-N Counters).',
    why: 'Binary codes (BCD +6 correction, Excess-3, Gray code, ASCII/Unicode, Hamming code) and sequential circuits (SR/JK/D/T flip-flops, race-around, shift-register clock cycles, Mod-N counters and frequency division) appear in almost every Bihar STET Paper II and BPSC TRE Higher Secondary Computer Science paper. These questions are compact, formula-driven and 100 % scoring once the core tables and edge cases are mastered.',
    outcomes: [
      'Encode and decode decimal numbers in BCD (8421), Excess-3 and Gray code, perform BCD addition with the +6 correction rule, and convert between Binary and Gray using XOR.',
      'Compare 7-bit ASCII, Extended ASCII, EBCDIC, ISCII and Unicode (UTF-8, UTF-16, UTF-32) and compute exact character codes and byte sizes.',
      'Compute parity bits, Hamming distance error limits, minimum Hamming parity bits (2^{r} ≥ m + r + 1), and perform full Hamming(7,4) encoding and single-bit syndrome error correction.',
      'Distinguish combinational from sequential circuits and level-triggered latches from edge-triggered flip-flops, and trace NOR and NAND SR latches.',
      'Write truth tables, characteristic equations and excitation tables for SR, JK, D and T flip-flops and explain Preset/Clear asynchronous overrides.',
      'Explain the race-around condition in level-triggered JK flip-flops and how Master-Slave and edge-triggered designs eliminate it.',
      'Calculate exact load/read clock cycles for SISO, SIPO, PISO and PIPO shift registers, and compare Ring (mod-n) and Johnson (mod-2n) counters.',
      'Calculate ripple counter propagation delay and maximum clock frequency (f_{max} = 1 / (n × t_{pd})), and design or analyse synchronous, Mod-N, decade (BCD) and cascaded frequency-dividing counters.'
    ],
    prereq: [
      'DL.1 Number Systems (binary, decimal, hexadecimal conversions and 1’s/2’s complements)',
      'DL.3 Boolean Algebra and Logic Gates (AND, OR, NOT, NAND, NOR, XOR truth tables and De Morgan’s laws)',
      'DL.4 Combinational Circuits (half/full adders and multiplexers, helpful for universal shift registers and synchronous counters)'
    ]
  },
  topics: [
    {
      id: 't1',
      title: '1. Weighted and non-weighted binary codes: BCD (8421), Excess-3 and Gray code',
      level: 1,
      blocks: [
        { t: 'p', text: 'Digital hardware stores everything as sequences of `0` and `1`, yet humans work with decimal digits, letters, sensor angles and punctuation. A **binary code** is a systematic rule that maps symbols, numbers or characters onto fixed-length or variable-length bit patterns. Choosing the right code is not cosmetic: one code makes decimal display hardware cheap (**BCD**), another simplifies 9’s-complement decimal subtraction (**Excess-3**), and a third eliminates multi-bit glitches on mechanical shaft encoders (**Gray code**).' },
        { t: 'p', text: 'Binary numeric codes fall into two broad families. In a **weighted code**, each bit position carries a fixed numerical weight `w_{3}, w_{2}, w_{1}, w_{0}`, and the decimal value of a 4-bit codeword `b_{3}b_{2}b_{1}b_{0}` is the weighted sum `b_{3}w_{3} + b_{2}w_{2} + b_{1}w_{1} + b_{0}w_{0}`. Examples include **8421 BCD** (weights 8, 4, 2, 1), **2421** (weights 2, 4, 2, 1), **5211**, and the negatively weighted **84-2-1** code. In a **non-weighted code**, bit positions do not have fixed arithmetic weights — the two most important exam examples are **Excess-3 (XS-3)** and **Gray code**.' },
        { t: 'h', text: 'BCD (8421) code and the +6 addition correction' },
        { t: 'p', text: '**Binary-Coded Decimal (BCD)**, specifically **8421 BCD**, encodes each individual decimal digit `0` through `9` into its standard 4-bit unsigned binary equivalent (`0000` through `1001`). Because 4 bits can represent `2^{4} = 16` combinations while decimal uses only 10 digits, the six 4-bit patterns `1010` (10), `1011` (11), `1100` (12), `1101` (13), `1110` (14) and `1111` (15) are **invalid (don’t-care) BCD codes**. Never confuse BCD with pure binary: decimal `19` is `10011_{2}` (5 bits) in pure binary, whereas in BCD it is `0001 1001` (8 bits, one nibble per decimal digit). BCD uses more bits than pure binary, but converting between BCD and seven-segment decimal displays requires zero division by 10.' },
        { t: 'p', text: 'When two BCD digits are added on a standard 4-bit binary adder, the binary sum can land in the six forbidden states (`1010` to `1111`) or generate a 4-bit carry `C_{out} = 1` (meaning the sum reached 16, 17, 18 or 19, skipping past the 6 invalid states). In **either** case — whenever the 4-bit sum is **greater than 9 (`1001`)** OR **produces a carry out (`C_{out} = 1`)** — you MUST add **`6` (`0110_{2}`)** to that nibble to skip over the six unused states and restore a valid BCD digit plus the proper decimal carry into the next higher decade.' },
        { t: 'formula', name: 'BCD addition correction rule', html: 'If 4-bit sum &gt; 9 (1001) OR Carry<sub>out</sub> = 1 &nbsp;&rArr;&nbsp; Add 6 (0110<sub>2</sub>)', vars: [['6 (0110)', 'number of invalid 4-bit states skipped (1010 through 1111)'], ['Carry_out', 'carry out of bit 3 into the next decimal digit']] },
        { t: 'h', text: 'Excess-3 (XS-3) code and the self-complementing property' },
        { t: 'p', text: '**Excess-3 (XS-3)** is a **non-weighted**, **self-complementing** 4-bit decimal code formed by adding `3` (`0011_{2}`) to each decimal digit and writing the 4-bit binary result. Thus `0` becomes `0011` (3), `5` becomes `1000` (8), and `9` becomes `1100` (12). The six invalid Excess-3 patterns are `0000`, `0001`, `0010` (at the low end) and `1101`, `1110`, `1111` (at the high end). A code is **self-complementing** if taking the **1’s complement** (flipping every bit) of the codeword for decimal digit `d` produces the exact codeword for its **9’s complement** `(9 - d)`. For example, digit `2` in Excess-3 is `0101`; inverting every bit gives `1010` (10), which is Excess-3 for `10 - 3 = 7 = 9 - 2`. Notice that **8421 BCD is NOT self-complementing** (inverting `0010` gives `1101`, an invalid BCD code), whereas **Excess-3**, **2421**, **5211** and **84-2-1** are all self-complementing (a weighted code is self-complementing whenever the sum of its weights equals 9).' },
        { t: 'h', text: 'Gray code (reflected binary / unit-distance code)' },
        { t: 'p', text: '**Gray code** is a **non-weighted**, **unit-distance** (also called **cyclic** or **reflected binary**) code in which any two consecutive numbers — including wrap-around from the last codeword back to `0` — differ in **exactly one bit position** (Hamming distance = 1). In standard binary, transitioning from `7` (`0111`) to `8` (`1000`) flips all four bits simultaneously; on a physical rotary shaft encoder or asynchronous bus, slight mechanical or wire skew can momentarily produce false intermediate readings like `1111` (15) or `0000` (0). Because Gray code flips only one bit per step, no spurious transient state can ever appear between adjacent positions. Gray code is also the exact ordering used along the rows and columns of **Karnaugh maps (K-maps)** so adjacent cells differ in a single variable.' },
        { t: 'svg', svg: binGraySvg, title: '4-bit Binary-to-Gray XOR converter circuit', caption: 'The MSB copies straight through (G3 = B3); every remaining Gray bit is the XOR of two adjacent binary bits.' },
        { t: 'formula', name: 'Binary ↔ Gray XOR conversion rules', html: 'Binary &rarr; Gray: G<sub>n&minus;1</sub> = B<sub>n&minus;1</sub>, &nbsp; G<sub>i</sub> = B<sub>i+1</sub> &oplus; B<sub>i</sub> &nbsp;&nbsp;|&nbsp;&nbsp; Gray &rarr; Binary: B<sub>n&minus;1</sub> = G<sub>n&minus;1</sub>, &nbsp; B<sub>i</sub> = B<sub>i+1</sub> &oplus; G<sub>i</sub>', vars: [['B_{n-1}, G_{n-1}', 'most significant bits (always identical)'], ['⊕', 'XOR operation (0 if bits match, 1 if bits differ)']] },
        { t: 'table', title: 'Complete 4-bit code table for decimal digits 0–9 (plus 10–15 in binary/Gray)', head: ['Decimal', '8421 BCD', 'Excess-3 (XS-3)', '2421 (self-comp.)', '4-bit Gray'], rows: [
          ['0', '0000', '0011', '0000', '0000'],
          ['1', '0001', '0100', '0001', '0001'],
          ['2', '0010', '0101', '0010', '0011'],
          ['3', '0011', '0110', '0011', '0010'],
          ['4', '0100', '0111', '0100', '0110'],
          ['5', '0101', '1000', '1011', '0111'],
          ['6', '0110', '1001', '1100', '0101'],
          ['7', '0111', '1010', '1101', '0100'],
          ['8', '1000', '1011', '1110', '1100'],
          ['9', '1001', '1100', '1111', '1101']
        ] },
        { t: 'callout', kind: 'analogy', title: 'Why Gray code stops shaft-encoder glitches', text: 'Imagine crossing a bridge where four planks must flip at once to move from step 7 to step 8 — if one plank lags by a millisecond, you fall through a gap (a false state like 15). Gray code flips **only one plank** at every step, so you are always standing on either the old step or the new step — never a wrong number.' },
        { t: 'example', n: '1.1', level: 1, title: 'Pure binary vs 8421 BCD encoding', problem: 'Convert decimal `249` into (a) 8421 BCD and (b) pure binary, and compare the number of bits required.', recognise: 'BCD encodes each decimal digit separately in 4 bits; pure binary converts the whole integer at once.', method: 'Map digits 2, 4, 9 to 4-bit nibbles for BCD; divide 249 repeatedly by 2 for pure binary.', steps: [
          'BCD encoding: `2 → 0010`, `4 → 0100`, `9 → 1001`, giving `0010 0100 1001` (12 bits).',
          'Pure binary: `249 = 128 + 64 + 32 + 16 + 8 + 1 = 11111001_{2}` (8 bits).',
          'BCD needs `12 - 8 = 4` extra bits because 6 of every 16 nibble patterns are unused.'
        ], answer: 'BCD = `0010 0100 1001` (12 bits); Pure binary = `11111001_{2}` (8 bits).', verify: 'Check `128 + 64 + 32 + 16 + 8 + 1 = 249`; each BCD nibble is ≤ 9.' },
        { t: 'example', n: '1.2', level: 2, title: 'Multi-digit BCD addition with +6 correction', problem: 'Perform `58 + 79` in 8421 BCD, showing every +6 correction clearly.', recognise: 'Add digit-by-digit in 4-bit binary; add `0110` whenever a nibble sum exceeds 9 OR produces a carry out.', method: 'Add units (`8 + 9`), apply +6 if needed, pass carry to tens (`5 + 7 + carry`), apply +6 if needed.', steps: [
          'Encode inputs: `58 = 0101 1000`, `79 = 0111 1001`.',
          'Units nibble: `1000 (8) + 1001 (9) = 1 0001` (binary 17: lower nibble `0001`, `C_{out} = 1`). Even though `0001 ≤ 9`, `C_{out} = 1` triggers the **+6 rule**: `0001 + 0110 = 0111` (7), with carry `1` to the tens digit.',
          'Tens nibble: `0101 (5) + 0111 (7) + 0001 (carry) = 1101` (binary 13 > 9, invalid BCD). Apply **+6**: `1101 + 0110 = 1 0011` → tens digit `0011` (3), carry `1` (`0001`) to hundreds.',
          'Combine nibbles: `0001 0011 0111`.'
        ], answer: '`0001 0011 0111_{BCD}` (representing decimal `137`).', verify: 'Decimal check: `58 + 79 = 137`. Every output nibble (`1, 3, 7`) is valid BCD.' },
        { t: 'example', n: '1.3', level: 1, title: 'Excess-3 encoding and self-complementing check', problem: 'Encode decimal `29` in Excess-3, take its bitwise 1’s complement, and verify that the result is the Excess-3 code of the 9’s complement of `29`.', recognise: 'Excess-3 = each decimal digit + 3 in 4-bit binary; 1’s complement gives the 9’s complement.', method: 'Add 3 to each digit, invert all 8 bits, then subtract 3 from each nibble.', steps: [
          'Digit `2`: `2 + 3 = 5 = 0101`. Digit `9`: `9 + 3 = 12 = 1100`. So `29_{10} = 0101 1100_{XS-3}`.',
          'Bitwise 1’s complement of `0101 1100` is `1010 0011`.',
          'Decode each nibble by subtracting 3: `1010 (10) - 3 = 7`, and `0011 (3) - 3 = 0` → decimal `70`.',
          '9’s complement of `29` is `99 - 29 = 70` — exact match!'
        ], answer: '`29_{10} = 0101 1100_{XS-3}`; 1’s complement = `1010 0011_{XS-3} = 70_{10}`.', verify: '`29 + 70 = 99`, confirming the self-complementing property.' },
        { t: 'example', n: '1.4', level: 2, title: 'Binary ↔ Gray code conversion (5-bit)', problem: '(a) Convert binary `10110_{2}` to Gray code. (b) Convert Gray code `11101_{G}` back to binary.', recognise: 'Keep MSB unchanged; XOR adjacent binary bits for Binary→Gray; XOR previous binary bit with current Gray bit for Gray→Binary.', method: 'Apply `G_{i} = B_{i+1} ⊕ B_{i}` for (a) and `B_{i} = B_{i+1} ⊕ G_{i}` for (b).', steps: [
          '(a) Binary `B_{4}B_{3}B_{2}B_{1}B_{0} = 10110`: `G_{4} = 1`; `G_{3} = 1 ⊕ 0 = 1`; `G_{2} = 0 ⊕ 1 = 1`; `G_{1} = 1 ⊕ 1 = 0`; `G_{0} = 1 ⊕ 0 = 1` → Gray = `11101`.',
          '(b) Gray `G_{4}G_{3}G_{2}G_{1}G_{0} = 11101`: `B_{4} = 1`; `B_{3} = 1 ⊕ 1 = 0`; `B_{2} = 0 ⊕ 1 = 1`; `B_{1} = 1 ⊕ 0 = 1`; `B_{0} = 1 ⊕ 1 = 0` → Binary = `10110`.'
        ], answer: '(a) `11101_{G}`; (b) `10110_{2}`.', verify: 'Converting Binary → Gray → Binary returns the exact original pattern `10110`.' },
        { t: 'callout', kind: 'trap', title: 'Don’t miss the BCD carry-out trap!', text: 'In `8 + 9 = 17` (`1000 + 1001 = 1 0001`), the lower 4 bits are `0001` (which looks like a valid BCD digit `1`). Students who only check "sum > 9" forget to add 6! Always check **BOTH** conditions: `sum > 9` **OR** `C_{out} = 1`.' },
        { t: 'hinglish', text: '**Hinglish recap:** **BCD (8421)** mein har decimal digit 4-bit binary banta hai (`1010–1111` invalid hain), aur addition mein sum > 9 ya carry = 1 aaye toh **+6 (`0110`)** jodna zaroori hai. **Excess-3** non-weighted aur **self-complementing** hai (har digit mein +3). **Gray code** unit-distance hai — adjacent numbers sirf **1 bit** mein alag hote hain; MSB same rakho aur baaki ke liye **XOR** lagao.' }
      ]
    },
    {
      id: 't2',
      title: '2. Alphanumeric and character codes: ASCII, Extended ASCII, EBCDIC, ISCII and Unicode',
      level: 1,
      blocks: [
        { t: 'p', text: 'Computers process far more than numbers: keyboards, text files, source code, URLs and Hindi/English documents require **alphanumeric (character) codes** that assign a unique binary integer to every letter, digit, punctuation mark and control signal (such as Enter, Tab or Backspace). Over six decades, character encoding evolved from 7-bit English-only **ASCII** and IBM’s 8-bit **EBCDIC**, through national 8-bit extensions like India’s **ISCII**, to the universal **Unicode** standard used across the modern web and operating systems.' },
        { t: 'h', text: 'ASCII (7-bit) and Extended ASCII (8-bit)' },
        { t: 'p', text: '**ASCII (American Standard Code for Information Interchange)**, standardised as ANSI X3.4, is a **7-bit** code capable of representing `2^{7} = 128` distinct characters (code points `0` to `127`, or `0x00` to `0x7F`). It divides cleanly into two zones: **33 non-printing control characters** (`0–31` plus `127` DEL, including `NUL = 0`, `BS = 8`, `HT/Tab = 9`, `LF = 10`, `CR = 13`, `ESC = 27`) and **95 printable characters** (`32` Space through `126` `~`). Inside the printable range, three anchor values are tested relentlessly in STET and TRE exams: **`\'0\'` = 48 (`0x30`)** through `\'9\'` = 57 (`0x39`), **`\'A\'` = 65 (`0x41`)** through `\'Z\'` = 90 (`0x5A`), and **`\'a\'` = 97 (`0x61`)** through `\'z\'` = 122 (`0x7A`). Notice the elegant binary design: uppercase and lowercase versions of the same letter differ by exactly **`32` (`2^{5}`)** — flipping a single bit (bit 5) converts `\'A\'` (`1000001`) to `\'a\'` (`1100001`), and the lower 4 bits of `\'0\'`–`\'9\'` equal their exact BCD values (`0000`–`1001`).' },
        { t: 'p', text: 'Because computers store memory in 8-bit bytes, the unused 8th bit of 7-bit ASCII was historically used either as a **parity bit** for error detection or to create **Extended ASCII** (`2^{8} = 256` characters, `0–255`). The lower half (`0–127`) stays identical to 7-bit ASCII, while the upper half (`128–255`) holds accented European letters, math symbols and box-drawing graphics (such as ISO-8859-1 / Latin-1 or Windows-1252). Because different regions defined incompatible upper halves, Extended ASCII could not reliably mix English, Hindi, Arabic and Chinese in a single document.' },
        { t: 'h', text: 'EBCDIC and ISCII' },
        { t: 'p', text: '**EBCDIC (Extended Binary Coded Decimal Interchange Code)** is an **8-bit** character encoding (`2^{8} = 256` characters) developed by **IBM** in the 1960s for System/360 mainframes and still supported on IBM z/OS systems. Unlike ASCII, EBCDIC’s alphabet codes are **non-contiguous** — there are gaps between `\'I\'` and `\'J\'` and between `\'R\'` and `\'S\'` — which makes simple range checks like `ch >= \'A\' && ch <= \'Z\'` non-portable on pure EBCDIC machines.' },
        { t: 'p', text: '**ISCII (Indian Script Code for Information Interchange)** is an **8-bit** encoding (`256` code positions) introduced by the **Bureau of Indian Standards (BIS)** in 1991 (IS 13194:1991) to represent Indian languages. Its lower 128 positions (`0–127`) are identical to **7-bit ASCII** for English compatibility, while the upper 128 positions (`128–255`) encode the phonetic alphabet shared by **10 Brahmi-based Indian scripts** — Devanagari (Hindi, Marathi, Sanskrit), Bengali-Assamese, Gurmukhi (Punjabi), Gujarati, Oriya, Tamil, Telugu, Kannada and Malayalam. Because ISCII is phonetic, the same character byte sequence can be transliterated across scripts by switching the script attribute, and ISCII directly influenced the layout of Unicode’s Indic blocks (`U+0900–U+0D7F`).' },
        { t: 'h', text: 'Unicode: UTF-8, UTF-16 and UTF-32' },
        { t: 'p', text: '**Unicode** assigns a single universal **code point** (written `U+XXXX`, ranging from `U+0000` to `U+10FFFF`, supporting **1,114,112** code points across 17 planes) to virtually every character in every living and historic writing system, plus math operators and emoji. Unicode itself is the character map; **UTF (Unicode Transformation Format)** defines how code points are stored as bytes:' },
        { t: 'list', items: [
          '**UTF-8 (variable-length, 1 to 4 bytes):** Dominant encoding of the World Wide Web. Every 7-bit ASCII character (`U+0000–U+007F`) is encoded as **1 byte** identical to ASCII (`0xxxxxxx`), making UTF-8 **100 % backwards-compatible with ASCII** and free of byte-order (endianness) ambiguity. Latin/Greek/Cyrillic/Arabic take **2 bytes**; Devanagari (`U+0900–U+097F`, e.g., `\'अ\' = U+0905`) and most CJK characters take **3 bytes**; supplementary symbols and emoji (`U+10000–U+10FFFF`) take **4 bytes**.',
          '**UTF-16 (variable-length, 2 or 4 bytes):** Used internally by Windows APIs, Java and JavaScript strings. Basic Multilingual Plane (BMP, `U+0000–U+FFFF`, covering ASCII, Devanagari and common CJK) takes **2 bytes**; supplementary characters (`U+10000–U+10FFFF`) use a **4-byte surrogate pair**. Requires a Byte Order Mark (BOM) or explicit endianness (UTF-16LE / UTF-16BE).',
          '**UTF-32 (fixed-length, 4 bytes):** Every single Unicode code point is stored directly as a fixed **4-byte (32-bit)** integer. O(1) character indexing is trivial, but memory usage is 4× larger than ASCII for English text.'
        ] },
        { t: 'table', title: 'Comparison of major alphanumeric and character codes', head: ['Code', 'Bit / byte width', 'Max characters', 'Key feature & exam fact'], rows: [
          ['ASCII', '7 bits', '128 (0–127)', 'Universal baseline; `\'0\'=48`, `\'A\'=65`, `\'a\'=97`, Space=32; 33 control + 95 printable'],
          ['Extended ASCII', '8 bits (1 byte)', '256 (0–255)', 'Lower 128 = ASCII; upper 128 = regional/Latin-1 or graphics symbols'],
          ['EBCDIC', '8 bits (1 byte)', '256', 'IBM mainframe code; letters A–Z are **not** contiguous'],
          ['ISCII', '8 bits (1 byte)', '256 (ASCII + Indic)', 'BIS standard (1991); covers 10 Brahmi-derived Indian scripts (Devanagari, etc.)'],
          ['UTF-8', 'Variable: 1–4 bytes', '1,114,112 code points', 'ASCII-compatible (1 B), Devanagari = 3 B, emoji = 4 B; no endianness issue'],
          ['UTF-16', 'Variable: 2 or 4 bytes', '1,114,112 code points', 'BMP = 2 B (including Devanagari); supplementary = 4 B surrogate pair'],
          ['UTF-32', 'Fixed: 4 bytes', '1,114,112 code points', 'Direct 32-bit code point storage; fast indexing, highest memory cost']
        ] },
        { t: 'example', n: '2.1', level: 1, title: 'ASCII decimal, hexadecimal and binary arithmetic', problem: 'Using the ASCII anchors (`\'0\'=48`, `\'A\'=65`, `\'a\'=97`), find the decimal, hexadecimal and 7-bit binary ASCII codes of (a) `\'M\'`, (b) `\'m\'`, and (c) `\'7\'`.', recognise: 'Letters and digits are contiguous in ASCII; lowercase = uppercase + 32.', method: 'Compute offset from `\'A\'` or `\'0\'`, then convert to hex and 7-bit binary.', steps: [
          '(a) `\'M\'` is the 13th letter, so offset from `\'A\'` is `13 - 1 = 12`. Decimal = `65 + 12 = 77`. Hex = `0x4D` (`4 × 16 + 13 = 77`). 7-bit binary = `1001101`.',
          '(b) `\'m\'` = `\'M\' + 32 = 77 + 32 = 109`. Hex = `0x6D`. 7-bit binary = `1101101` (notice only bit 5 flipped from `0` to `1`).',
          '(c) `\'7\'` = `48 + 7 = 55`. Hex = `0x37`. 7-bit binary = `0110111` (lower 4 bits `0111` = 7).'
        ], answer: '`\'M\' = 77 (0x4D, 1001101)`; `\'m\' = 109 (0x6D, 1101101)`; `\'7\' = 55 (0x37, 0110111)`.', verify: '`109 - 77 = 32`; `55 - 48 = 7`.' },
        { t: 'example', n: '2.2', level: 2, title: 'Comparing UTF-8, UTF-16 and UTF-32 storage sizes', problem: 'A text string contains 10 English ASCII letters (`"PatnaBihar"`) followed by 4 Devanagari characters (each in the `U+0900–U+097F` BMP block). Calculate the exact byte size in UTF-8, UTF-16 and UTF-32 (excluding BOM).', recognise: 'ASCII = 1 B in UTF-8, 2 B in UTF-16, 4 B in UTF-32. Devanagari = 3 B in UTF-8, 2 B in UTF-16, 4 B in UTF-32.', method: 'Multiply character counts by their per-character byte width in each UTF encoding.', steps: [
          'UTF-8: `10 × 1 + 4 × 3 = 10 + 12 = 22` bytes.',
          'UTF-16: `10 × 2 + 4 × 2 = 20 + 8 = 28` bytes (all 14 characters lie in the BMP).',
          'UTF-32: `(10 + 4) × 4 = 14 × 4 = 56` bytes.'
        ], answer: 'UTF-8 = `22 B`; UTF-16 = `28 B`; UTF-32 = `56 B`.', verify: 'Notice that for purely Devanagari text, UTF-16 (2 B/char) is smaller than UTF-8 (3 B/char), whereas for ASCII-heavy text UTF-8 wins.' },
        { t: 'callout', kind: 'shortcut', title: 'Three ASCII numbers you must memorise', text: 'Remember **`0 → 48`**, **`A → 65`**, **`a → 97`**, and **`Space → 32`**. Every other digit or letter is just simple addition (`\'Z\' = 65 + 25 = 90`, `\'z\' = 97 + 25 = 122`, `\'9\' = 48 + 9 = 57`), and toggling case is always `± 32` (XOR with `0x20`).' },
        { t: 'hinglish', text: '**Hinglish recap:** Standard **ASCII 7-bit** ka hota hai (`128` characters: `\'0\'=48`, `\'A\'=65`, `\'a\'=97`), aur **Extended ASCII** `8-bit` (`256`). **EBCDIC** IBM mainframes ka 8-bit code hai. **ISCII** 8-bit Indian scripts (Devanagari etc.) ke liye bana tha. Aajkal **Unicode** chalta hai — **UTF-8** variable (1–4 bytes, ASCII ke saath 100 % compatible), **UTF-16** (2 ya 4 bytes) aur **UTF-32** (fixed 4 bytes).' }
      ]
    },
    {
      id: 't3',
      title: '3. Error detection and correction codes: parity, Hamming distance and Hamming(7,4)',
      level: 2,
      blocks: [
        { t: 'p', text: 'When binary data travels across a noisy wire or sits in DRAM exposed to cosmic rays, electromagnetic interference can flip a `0` to `1` or a `1` to `0`. **Error-detecting** and **error-correcting codes** deliberately append controlled **redundant (check) bits** to the original data bits so the receiver can verify integrity — and in stronger codes, pinpoint and repair corrupted bits without requesting retransmission.' },
        { t: 'h', text: 'Even and odd parity bits' },
        { t: 'p', text: 'The simplest error-detecting mechanism appends a single **parity bit** (`P`) to an `m`-bit data word to form an `(m + 1)`-bit codeword. In **even parity**, `P` is chosen so that the total number of `1`s across the entire codeword (data + `P`) is **even** (`P` equals the XOR of all data bits). In **odd parity**, `P` is chosen so that the total number of `1`s is **odd** (`P` equals the XNOR of all data bits). A single parity bit detects **any odd number of bit errors** (1, 3, 5, …) because flipping an odd count of bits changes the parity. However, it **cannot detect an even number of bit errors** (such as 2 flipped bits, which cancel each other’s parity change) and it **cannot correct** any error because it only signals *that* an error happened, not *which* bit flipped.' },
        { t: 'h', text: 'Hamming distance and error-handling bounds' },
        { t: 'p', text: 'The **Hamming distance** `d(x, y)` between two equal-length binary codewords `x` and `y` is the number of bit positions in which they differ — equivalently, the number of `1`s in their bitwise XOR `x ⊕ y`. The **minimum Hamming distance** `d_{min}` of a code is the smallest Hamming distance between any two distinct valid codewords. This single integer completely determines the code’s guaranteed error-detection and error-correction power:' },
        { t: 'formula', name: 'Hamming distance detection & correction limits', html: 'Detect up to s errors: d<sub>min</sub> &ge; s + 1 &nbsp;&nbsp;|&nbsp;&nbsp; Correct up to t errors: d<sub>min</sub> &ge; 2t + 1', vars: [['d_{min}', 'minimum Hamming distance between any two valid codewords'], ['s', 'maximum guaranteed detectable bit errors (s = d_{min} − 1)'], ['t', 'maximum guaranteed correctable bit errors (t = floor((d_{min} − 1) / 2))']] },
        { t: 'p', text: 'Check how clean those bounds are: a simple parity code has `d_{min} = 2`, so it detects `2 - 1 = 1` error (`s = 1`) and corrects `floor(1/2) = 0` errors. Standard **Hamming(7,4)** has `d_{min} = 3`, so it can **detect up to 2 errors** (if used purely for detection) OR **correct any 1-bit error** (`t = 1`). Adding one overall parity bit creates **Hamming(8,4) SECDED** (Single-Error Correcting, Double-Error Detecting) with `d_{min} = 4`, which corrects 1-bit errors and simultaneously detects 2-bit errors.' },
        { t: 'h', text: 'Hamming code construction and syndrome decoding' },
        { t: 'p', text: 'Invented by Richard W. Hamming in 1950, a **Hamming code** adds `r` parity bits to `m` data bits to form an `n = m + r` bit codeword capable of locating and correcting **any single-bit error** (including an error in one of the parity bits themselves). Because `r` parity check bits produce `2^{r}` syndrome patterns — one pattern (`00…0`) meaning "no error" and `m + r` non-zero patterns identifying each of the `m + r` bit positions — `r` must satisfy the fundamental **Hamming inequality**:' },
        { t: 'formula', name: 'Minimum parity bits in Hamming code', html: '2<sup>r</sup> &ge; m + r + 1', vars: [['m', 'number of data (message) bits'], ['r', 'minimum number of redundant parity bits'], ['n = m + r', 'total codeword length']] },
        { t: 'p', text: 'Number bit positions starting at **`1`** (from right/LSB = position 1 up to position `n`). Every bit position that is a **power of 2** (`1, 2, 4, 8, 16, …`) holds a **parity bit** (`P_{1}, P_{2}, P_{4}, P_{8}, …`); all remaining positions (`3, 5, 6, 7, 9, 10, 11, …`) hold the **data bits**. Each parity bit `P_{k}` checks every bit position whose binary index has a `1` in the `k`-weight column (the classic "check `k`, skip `k`" rule):' },
        { t: 'list', items: [
          '**`P_{1}` (position 1 = `001_{2}`):** checks positions with bit 0 = 1 → **1, 3, 5, 7, 9, 11, …** (check 1, skip 1).',
          '**`P_{2}` (position 2 = `010_{2}`):** checks positions with bit 1 = 1 → **2, 3, 6, 7, 10, 11, …** (check 2, skip 2).',
          '**`P_{4}` (position 4 = `100_{2}`):** checks positions with bit 2 = 1 → **4, 5, 6, 7, 12, 13, 14, 15, …** (check 4, skip 4).',
          '**`P_{8}` (position 8 = `1000_{2}`):** checks positions with bit 3 = 1 → **8, 9, 10, 11, 12, 13, 14, 15, …** (check 8, skip 8).'
        ] },
        { t: 'p', text: 'At the receiver, you recompute each parity check group (including its own parity bit) to obtain check bits `C_{1}, C_{2}, C_{4}, …` (`0` if parity is valid, `1` if parity failed). Writing these check bits in descending weight order `(…C_{4}C_{2}C_{1})_{2}` yields the **syndrome**. If the syndrome is `0`, no single-bit error occurred; if it is a non-zero binary number `k`, **bit position `k` is corrupted** — simply flip bit `k` to repair the codeword!' },
        { t: 'table', title: 'Hamming(7,4) bit layout (positions 7 down to 1)', head: ['Bit position', '7', '6', '5', '4', '3', '2', '1'], rows: [
          ['Binary index', '111', '110', '101', '100', '011', '010', '001'],
          ['Bit type', 'D_{7}', 'D_{6}', 'D_{5}', 'P_{4}', 'D_{3}', 'P_{2}', 'P_{1}'],
          ['Checked by P_{1}?', 'Yes', '—', 'Yes', '—', 'Yes', '—', 'Yes'],
          ['Checked by P_{2}?', 'Yes', 'Yes', '—', '—', 'Yes', 'Yes', '—'],
          ['Checked by P_{4}?', 'Yes', 'Yes', 'Yes', 'Yes', '—', '—', '—']
        ] },
        { t: 'example', n: '3.1', level: 1, title: 'Parity bit and Hamming distance error bounds', problem: '(a) Find the even-parity and odd-parity bits for the 7-bit data word `1011001`. (b) A block code has minimum Hamming distance `d_{min} = 5`. How many bit errors can it guarantee to detect, and how many can it guarantee to correct?', recognise: 'Count 1s for parity; use `s = d_{min} - 1` and `t = floor((d_{min} - 1)/2)` for Hamming distance.', method: 'Apply parity definition and both distance formulas.', steps: [
          '(a) `1011001` contains four `1`s (already even). Even-parity bit `P_{even} = 0`; odd-parity bit `P_{odd} = 1`.',
          '(b) Detection capacity: `s = d_{min} - 1 = 5 - 1 = 4` errors.',
          'Correction capacity: `t = floor((5 - 1) / 2) = floor(4 / 2) = 2` errors.'
        ], answer: '(a) `P_{even} = 0`, `P_{odd} = 1`; (b) Detects up to `4` errors, corrects up to `2` errors.', verify: 'Check `2t + 1 = 2(2) + 1 = 5 ≤ d_{min}`.' },
        { t: 'example', n: '3.2', level: 1, title: 'Minimum Hamming parity bits for different message lengths', problem: 'Find the minimum number of parity bits `r` required by Hamming code for message sizes `m = 4, 8, 11` and `16` bits.', recognise: 'Test smallest integer `r` satisfying `2^{r} ≥ m + r + 1`.', method: 'Evaluate `2^{r}` against `m + r + 1` for each `m`.', steps: [
          '`m = 4`: try `r = 3` → `2^{3} = 8 ≥ 4 + 3 + 1 = 8` ✓ → `r = 3` (Hamming(7,4)).',
          '`m = 8`: `r = 3` gives `8 < 12` (fails); `r = 4` gives `2^{4} = 16 ≥ 8 + 4 + 1 = 13` ✓ → `r = 4` (Hamming(12,8)).',
          '`m = 11`: `r = 4` gives `16 ≥ 11 + 4 + 1 = 16` ✓ → `r = 4` (Hamming(15,11)).',
          '`m = 16`: `r = 4` gives `16 < 21` (fails); `r = 5` gives `2^{5} = 32 ≥ 16 + 5 + 1 = 22` ✓ → `r = 5` (Hamming(21,16)).'
        ], answer: '`r = 3` (for `m = 4`), `r = 4` (for `m = 8` and `11`), `r = 5` (for `m = 16`).', verify: 'Notice `r = 4` covers all message lengths from `m = 5` up to `m = 11`.' },
        { t: 'example', n: '3.3', level: 2, title: 'Hamming(7,4) encoding with even parity', problem: 'Encode the 4-bit data word `1011` (placed into positions `D_{7}D_{6}D_{5}D_{3} = 1011`) into a 7-bit even-parity Hamming codeword.', recognise: 'Place data in positions 7, 6, 5, 3 and compute `P_{1}, P_{2}, P_{4}` so each parity group has an even number of 1s.', method: 'Fill the 7-slot frame `D_{7} D_{6} D_{5} P_{4} D_{3} P_{2} P_{1}` and XOR each parity group.', steps: [
          'Place data bits: `D_{7} = 1, D_{6} = 0, D_{5} = 1, D_{3} = 1`. Frame so far: `1 0 1 P_{4} 1 P_{2} P_{1}`.',
          '`P_{1}` (checks 1, 3, 5, 7): `D_{3} ⊕ D_{5} ⊕ D_{7} = 1 ⊕ 1 ⊕ 1 = 1` → `P_{1} = 1` (four 1s total).',
          '`P_{2}` (checks 2, 3, 6, 7): `D_{3} ⊕ D_{6} ⊕ D_{7} = 1 ⊕ 0 ⊕ 1 = 0` → `P_{2} = 0` (two 1s total).',
          '`P_{4}` (checks 4, 5, 6, 7): `D_{5} ⊕ D_{6} ⊕ D_{7} = 1 ⊕ 0 ⊕ 1 = 0` → `P_{4} = 0` (two 1s total).',
          'Assemble `(pos 7 → pos 1)`: `1 0 1 0 1 0 1`.'
        ], answer: 'Transmitted Hamming(7,4) codeword = `1010101`.', verify: 'Group sums: `{1,3,5,7} → 4` (even), `{2,3,6,7} → 2` (even), `{4,5,6,7} → 2` (even).' },
        { t: 'example', n: '3.4', level: 3, title: 'Hamming(7,4) syndrome decoding and single-bit error correction', problem: 'A 7-bit even-parity Hamming codeword is received as `1000101` (positions `7` down to `1`). Detect whether an error occurred, locate the exact corrupted bit, and recover the original 4-bit data.', recognise: 'Recompute `C_{1}, C_{2}, C_{4}` across their groups and read `(C_{4}C_{2}C_{1})_{2}` as the error position.', method: 'XOR each parity group; flip the bit indicated by the syndrome; extract `D_{7}D_{6}D_{5}D_{3}`.', steps: [
          'Label received bits `(pos 7 → 1)`: `b_{7}=1, b_{6}=0, b_{5}=0, b_{4}=0, b_{3}=1, b_{2}=0, b_{1}=1`.',
          '`C_{1}` (pos 1, 3, 5, 7): `1 ⊕ 1 ⊕ 0 ⊕ 1 = 1` (odd → fail).',
          '`C_{2}` (pos 2, 3, 6, 7): `0 ⊕ 1 ⊕ 0 ⊕ 1 = 0` (even → pass).',
          '`C_{4}` (pos 4, 5, 6, 7): `0 ⊕ 0 ⊕ 0 ⊕ 1 = 1` (odd → fail).',
          'Syndrome = `(C_{4}C_{2}C_{1})_{2} = (101)_{2} = 5`. Thus **bit position 5** is in error!',
          'Flip `b_{5}` from `0` to `1` → corrected codeword = `1010101`. Extract data `(b_{7}b_{6}b_{5}b_{3}) = 1011`.'
        ], answer: 'Error at bit position `5`; corrected codeword = `1010101`; original data = `1011`.', verify: 'Matches the exact codeword constructed in Example 3.3.' },
        { t: 'callout', kind: 'mistake', title: 'Writing the syndrome in reverse order', text: 'Always form the syndrome as **`(C_{4}C_{2}C_{1})_{2}`** (highest weight on the left, `C_{1}` on the right). Writing `(C_{1}C_{2}C_{4})_{2}` would turn position `4` (`100`) into position `1` (`001`) and flip the wrong bit!' },
        { t: 'hinglish', text: '**Hinglish recap:** Single **parity bit** sirf odd number of errors (1, 3, 5…) pakad sakta hai, correct nahi kar sakta. **Hamming code** single-bit error ko locate aur fix dono karta hai: formula hai **`2^{r} ≥ m + r + 1`**, parity bits positions **`1, 2, 4, 8…`** par baithte hain, aur receiver par **`(C_{4}C_{2}C_{1})_{2}`** syndrome seedha galti wale bit ka position number bata deta hai.' }
      ]
    },
    {
      id: 't4',
      title: '4. Combinational vs sequential circuits, latches vs flip-flops and SR latch/flip-flop',
      level: 1,
      blocks: [
        { t: 'p', text: 'Every digital system is built from two complementary classes of logic. A **combinational circuit** (such as an adder, multiplexer, decoder or comparator) has **no memory** and **no feedback path**: its outputs at any instant depend **solely on the present inputs**. A **sequential circuit** (such as a flip-flop, register, counter or CPU control unit) contains **memory elements** linked by a **feedback path** from output back to input, so its outputs depend on **both the present inputs and the past history (present state `Q(t)`)**.' },
        { t: 'table', title: 'Combinational circuits vs sequential circuits', head: ['Feature', 'Combinational circuit', 'Sequential circuit'], rows: [
          ['Output depends on', 'Present inputs only', 'Present inputs **and** past state `Q(t)`'],
          ['Memory element', 'None', 'Required (latches / flip-flops)'],
          ['Feedback path', 'Absent', 'Present (output feeds back to input)'],
          ['Clock signal', 'Not required', 'Required in synchronous sequential circuits'],
          ['Speed & complexity', 'Faster, simpler to design', 'Slower (clock + setup/hold), higher complexity'],
          ['Examples', 'Half/Full Adder, MUX, Decoder, Encoder', 'Flip-Flops, Registers, Counters, Finite State Machines']
        ] },
        { t: 'p', text: 'Sequential circuits are further divided into **synchronous (clocked)** sequential circuits — where state transitions happen only at discrete instants controlled by a global **clock pulse** — and **asynchronous (unclocked)** sequential circuits, where state changes occur immediately whenever any input changes (making them faster in theory, but prone to races and hazards). A single binary memory cell that stores **1 bit** (`0` or `1`) is a **bistable multivibrator** because it has two stable states (`Q = 0` Reset, `Q = 1` Set) and complementary outputs `Q` and `Q\'`.' },
        { t: 'h', text: 'Latches vs flip-flops: level-triggered vs edge-triggered' },
        { t: 'p', text: 'Both latches and flip-flops store 1 bit, but they differ critically in **when** they sample their inputs. A **latch** is **level-triggered (transparent)**: as long as its Enable (or Clock) line stays at its active logic level (say HIGH), any change on its inputs passes straight through to `Q`. A **flip-flop** is **edge-triggered**: it samples its inputs and updates `Q` **only** during the brief transition of the clock — either the **positive (rising) edge** (`0 → 1`, marked by a plain triangle `▷` on the CLK pin) or the **negative (falling) edge** (`1 → 0`, marked by a bubble plus triangle `○▷`). At all other times, the flip-flop holds its stored bit regardless of input chatter.' },
        { t: 'p', text: 'To guarantee clean capture on a clock edge, every real flip-flop specifies two timing windows: **setup time (`t_{su}`)** is the minimum time data must remain stable **before** the active clock edge, and **hold time (`t_{h}`)** is the minimum time data must remain stable **after** the active clock edge. Violating either causes **metastability** (an unpredictable intermediate output).' },
        { t: 'h', text: 'SR latch (active-HIGH NOR form and active-LOW NAND form)' },
        { t: 'p', text: 'The foundational 1-bit storage element is the **SR (Set–Reset) latch**, constructed by cross-coupling either two **NOR gates** or two **NAND gates**.' },
        { t: 'list', items: [
          '**Active-HIGH NOR SR Latch:** Cross-coupled NOR gates with inputs `S` (Set) and `R` (Reset). When `S = 0, R = 0`, both gates pass the stored state (**Hold / No change**). `S = 1, R = 0` forces `Q = 1, Q\' = 0` (**Set**). `S = 0, R = 1` forces `Q = 0, Q\' = 1` (**Reset**). **`S = 1, R = 1` is INVALID (forbidden)** because it forces both `Q = 0` and `Q\' = 0`, violating `Q\' = NOT(Q)`, and returning simultaneously to `S = R = 0` leaves the latch in an indeterminate race state.',
          '**Active-LOW NAND S\'R\' Latch:** Cross-coupled NAND gates with active-LOW inputs `S\'` and `R\'`. Here **`S\' = 1, R\' = 1` is Hold**, `S\' = 0, R\' = 1` is **Set (`Q = 1`)**, `S\' = 1, R\' = 0` is **Reset (`Q = 0`)**, and **`S\' = 0, R\' = 0` is INVALID (forbidden)** because it forces `Q = Q\' = 1`.'
        ] },
        { t: 'h', text: 'Clocked (gated) SR flip-flop' },
        { t: 'p', text: 'Adding two steering NAND (or AND) gates in front of an SR latch gated by a clock signal `CLK` creates a **clocked SR latch / flip-flop**. When `CLK = 0`, the steering gates isolate the latch so `S` and `R` are ignored (**Hold**). When the active clock arrives, `S = 0, R = 0` holds `Q`; `S = 0, R = 1` resets `Q = 0`; `S = 1, R = 0` sets `Q = 1`; and **`S = 1, R = 1` remains INVALID (indeterminate)** — the exact limitation that motivated the JK flip-flop.' },
        { t: 'table', title: 'NOR SR latch vs NAND S\'R\' latch vs Clocked SR flip-flop', head: ['Inputs (S, R) or (S\', R\')', 'NOR SR Latch (Active-HIGH)', 'NAND S\'R\' Latch (Active-LOW)', 'Clocked SR FF (on active CLK)'], rows: [
          ['0, 0', 'Hold (`Q(t)`)', '**Invalid** (`Q = Q\' = 1`)', 'Hold (`Q(t)`)'],
          ['0, 1', 'Reset (`Q = 0`)', 'Set (`Q = 1`)', 'Reset (`Q = 0`)'],
          ['1, 0', 'Set (`Q = 1`)', 'Reset (`Q = 0`)', 'Set (`Q = 1`)'],
          ['1, 1', '**Invalid** (`Q = Q\' = 0`)', 'Hold (`Q(t)`)', '**Invalid / Indeterminate**']
        ] },
        { t: 'example', n: '4.1', level: 1, title: 'Tracing NOR SR latch vs NAND S\'R\' latch outputs', problem: 'Starting from `Q = 0`, apply the input sequence `(1, 0) → (0, 0) → (0, 1) → (1, 1)` to (a) an active-HIGH NOR SR latch and (b) an active-LOW NAND S\'R\' latch. Trace `Q` after each step.', recognise: 'NOR latch is active-HIGH (`1,1` invalid, `0,0` hold); NAND latch is active-LOW (`0,0` invalid, `1,1` hold).', method: 'Evaluate each input pair against the respective latch truth table.', steps: [
          '(a) NOR SR Latch (initial `Q = 0`): `(1,0)` Sets `Q = 1` → `(0,0)` Holds `Q = 1` → `(0,1)` Resets `Q = 0` → `(1,1)` enters **Invalid** (`Q = Q\' = 0`).',
          '(b) NAND S\'R\' Latch (initial `Q = 0`): `(1,0)` has `R\' = 0` so it Resets `Q = 0` → `(0,0)` enters **Invalid** (`Q = Q\' = 1`) → `(0,1)` has `S\' = 0` so it Sets `Q = 1` → `(1,1)` Holds `Q = 1`.'
        ], answer: '(a) NOR: `1 → 1 → 0 → Invalid`; (b) NAND: `0 → Invalid → 1 → 1`.', verify: 'Notice how `(0, 0)` and `(1, 1)` swap roles completely between NOR and NAND latches.' },
        { t: 'callout', kind: 'analogy', title: 'Latch vs Flip-Flop: open window vs camera shutter', text: 'A **latch** is like an open window — whenever the Enable level is HIGH, whatever happens outside immediately appears inside. A **flip-flop** is like a **camera shutter** — it captures the scene only at the exact split-second click of the clock edge, ignoring any motion before or after.' },
        { t: 'hinglish', text: '**Hinglish recap:** Combinational circuit mein memory nahi hoti; **sequential circuit** mein memory aur feedback hota hai. **Latch** level-triggered hota hai, jabki **Flip-Flop** edge-triggered (triangle `▷` = rising edge, bubble `○▷` = falling edge). NOR SR latch mein **`S=1, R=1`** invalid hai, aur NAND S\'R\' latch mein **`S\'=0, R\'=0`** invalid hai.' }
      ]
    },
    {
      id: 't5',
      title: '5. JK, D and T flip-flops: truth tables, characteristic equations, excitation tables and Preset/Clear',
      level: 2,
      blocks: [
        { t: 'p', text: 'While the SR flip-flop establishes 1-bit clocked memory, its forbidden `S = R = 1` state is a major design headache. Three refined flip-flops solve this cleanly and form the universal toolkit of digital design: the **JK flip-flop** (general-purpose, eliminates the invalid state by toggling), the **D flip-flop** (Delay / Data, ideal for registers and memory), and the **T flip-flop** (Toggle, ideal for binary counters).' },
        { t: 'svg', svg: ffSymbolsSvg, title: 'Standard edge-triggered flip-flop symbols', caption: 'SR and D are drawn positive-edge triggered here; JK and T are drawn negative-edge triggered (with an inversion bubble on CLK).' },
        { t: 'h', text: 'Function and truth tables of JK, D and T flip-flops' },
        { t: 'list', items: [
          '**JK Flip-Flop:** Named after Jack Kilby (or traditionally J = Set, K = Reset), it feeds `Q\'` back to the `J` AND gate and `Q` back to the `K` AND gate. For `(J, K) = (0, 0)` it **Holds** `Q(t)`; `(0, 1)` **Resets** to `0`; `(1, 0)` **Sets** to `1`; and **`(1, 1)` Toggles** (`Q(t+1) = Q\'(t)`), turning the SR invalid state into a hugely useful complement operation.',
          '**D (Data / Delay) Flip-Flop:** Built from an SR or JK flip-flop by tying `K = J\'` (or `R = S\'`) through a single inverter. It has **one data input `D`** and zero invalid states: on every active clock edge, **`Q(t+1) = D`**. It simply delays the input bit by one clock cycle, which is why registers and pipeline latches are built almost exclusively from D flip-flops.',
          '**T (Toggle) Flip-Flop:** Built from a JK flip-flop by tying `J = K = T` (or from a D flip-flop with `D = T ⊕ Q`). When `T = 0`, it **Holds** (`Q(t+1) = Q(t)`); when `T = 1`, it **Toggles** (`Q(t+1) = Q\'(t)`). Feeding a constant `T = 1` makes the output switch on every clock edge, dividing the clock frequency by 2.'
        ] },
        { t: 'h', text: 'Characteristic equations (for circuit analysis)' },
        { t: 'p', text: 'A **characteristic table** lists every combination of inputs and present state `Q(t)` to give the next state `Q(t+1)`. Minimising that table on a K-map produces the **characteristic equation** — used when you are *given* a circuit and want to find its next state:' },
        { t: 'formula', name: 'Characteristic equations of all four flip-flops', html: 'SR: Q(t+1) = S + R\'Q &nbsp;(SR=0) &nbsp;|&nbsp; JK: Q(t+1) = JQ\' + K\'Q &nbsp;|&nbsp; D: Q(t+1) = D &nbsp;|&nbsp; T: Q(t+1) = T &oplus; Q = TQ\' + T\'Q', vars: [['Q(t)', 'present state before the active clock edge'], ['Q(t+1)', 'next state immediately after the active clock edge']] },
        { t: 'h', text: 'Master excitation table (for circuit design)' },
        { t: 'p', text: 'An **excitation table** reverses the question: when *designing* a counter or state machine, you already know the required transition `Q(t) → Q(t+1)` and need to find the **minimum input values** (with `X` = don’t-care) that force that transition. Memorising this single master table lets you design any synchronous counter or convert any flip-flop into any other flip-flop in seconds:' },
        { t: 'table', title: 'Master excitation table for SR, JK, D and T flip-flops', head: ['Transition `Q(t) → Q(t+1)`', 'SR (`S, R`)', 'JK (`J, K`)', 'D (`D`)', 'T (`T`)'], rows: [
          ['`0 → 0` (Hold 0)', '`0, X`', '`0, X`', '`0`', '`0`'],
          ['`0 → 1` (Set)', '`1, 0`', '`1, X`', '`1`', '`1`'],
          ['`1 → 0` (Reset)', '`0, 1`', '`X, 1`', '`0`', '`1`'],
          ['`1 → 1` (Hold 1)', '`X, 0`', '`X, 0`', '`1`', '`0`']
        ] },
        { t: 'p', text: 'Notice why **JK flip-flops are the easiest to minimise in synchronous counter design**: every single row of the JK excitation table contains a **don’t-care (`X`)**! Half of the K-map cells become `X`, yielding smaller gate circuits than SR or D flip-flops.' },
        { t: 'h', text: 'Asynchronous overriding inputs: Preset (PR\') and Clear (CLR\')' },
        { t: 'p', text: 'When power is first switched on, a flip-flop’s initial state is random (`0` or `1`). Practical flip-flop ICs (such as the 74LS76 JK or 74LS74 D flip-flop) include two **asynchronous** inputs — **Preset (`PR\'` or `SET\'`)** and **Clear (`CLR\'` or `RESET\'`)** — that are usually **active-LOW** (indicated by bubbles on the symbol). Asynchronous means they **override the clock and all synchronous inputs (`J, K, D, T`) immediately**: pulling `PR\' = 0, CLR\' = 1` forces `Q = 1` at once; pulling `PR\' = 1, CLR\' = 0` forces `Q = 0` at once; keeping `PR\' = 1, CLR\' = 1` allows normal clocked operation; and **`PR\' = 0, CLR\' = 0` is forbidden/invalid**.' },
        { t: 'example', n: '5.1', level: 2, title: 'Next-state calculation using characteristic equations', problem: 'A JK flip-flop currently stores `Q(t) = 1`. Find `Q(t+1)` when (a) `J = 0, K = 1`, (b) `J = 1, K = 1`, and (c) find `Q(t+1)` for a T flip-flop with `Q(t) = 1, T = 1`.', recognise: 'Plug values directly into `Q(t+1) = JQ\' + K\'Q` and `Q(t+1) = T ⊕ Q`.', method: 'Evaluate Boolean expressions with `Q = 1, Q\' = 0`.', steps: [
          '(a) `J = 0, K = 1, Q = 1`: `Q(t+1) = (0)(0) + (0)(1) = 0` (Reset).',
          '(b) `J = 1, K = 1, Q = 1`: `Q(t+1) = (1)(0) + (0)(1) = 0` (Toggle from 1 to 0).',
          '(c) `T = 1, Q = 1`: `Q(t+1) = 1 ⊕ 1 = 0` (Toggle from 1 to 0).'
        ], answer: '(a) `0`; (b) `0`; (c) `0`.', verify: 'In all three cases, `Q` transitions from `1` to `0`, matching the truth tables.' },
        { t: 'example', n: '5.2', level: 2, title: 'Excitation table lookup and D-to-T flip-flop conversion', problem: '(a) Using the master excitation table, find the required `(J, K)` inputs for the transition sequence `0 → 1 → 1 → 0`. (b) Write the combinational logic needed to convert a D flip-flop into a T flip-flop.', recognise: '(a) Look up each consecutive pair in the JK excitation table. (b) Match characteristic equations: set `D = Q_{T}(t+1)`.', method: 'Read `(0→1)`, `(1→1)`, `(1→0)` for JK; equate `D` to `T ⊕ Q`.', steps: [
          '(a) `0 → 1` requires `(J, K) = (1, X)`; `1 → 1` requires `(X, 0)`; `1 → 0` requires `(X, 1)`.',
          '(b) A D flip-flop obeys `Q(t+1) = D`, while a T flip-flop requires `Q(t+1) = T ⊕ Q`. Setting **`D = T ⊕ Q`** (one XOR gate feeding `D` from `T` and feedback `Q`) turns a D flip-flop into a T flip-flop.'
        ], answer: '(a) `(1, X)`, `(X, 0)`, `(X, 1)`; (b) `D = T ⊕ Q` (one 2-input XOR gate).', verify: 'When `T = 0`, `D = 0 ⊕ Q = Q` (Hold); when `T = 1`, `D = 1 ⊕ Q = Q\'` (Toggle).' },
        { t: 'callout', kind: 'shortcut', title: 'Memorise the JK excitation table in 5 seconds', text: 'Read the `J` column top-to-bottom: **`0, 1, X, X`**. Read the `K` column top-to-bottom: **`X, X, 1, 0`** (exact mirror!). For **D**, the column is just `Q(t+1)` (`0, 1, 0, 1`). For **T**, it is `Q(t) ⊕ Q(t+1)` (`0, 1, 1, 0`).' },
        { t: 'hinglish', text: '**Hinglish recap:** Charo characteristic equations rat lo: SR = `S + R\'Q`, JK = `JQ\' + K\'Q`, D = `D`, T = `T ⊕ Q`. Excitation table mein JK sabse mast hai (`J = 0,1,X,X`, `K = X,X,1,0`) kyunki har row mein don’t-care (`X`) milta hai. **Preset** aur **Clear** asynchronous inputs hain — ye clock ka intezaar nahi karte, turant `Q = 1` ya `Q = 0` kar dete hain.' }
      ]
    },
    {
      id: 't6',
      title: '6. Race-around condition and the Master-Slave JK flip-flop',
      level: 2,
      blocks: [
        { t: 'p', text: 'The JK flip-flop eliminated the SR invalid state by making `J = K = 1` toggle the output. However, if you build a **level-triggered** JK flip-flop (enabled for the entire duration `T_{high}` while `CLK = 1`), that very toggle feedback creates a serious malfunction known as the **race-around condition**.' },
        { t: 'h', text: 'Why race-around happens' },
        { t: 'p', text: 'Suppose a level-triggered JK flip-flop has **`J = 1, K = 1`** and initial state `Q = 0`. When `CLK` goes HIGH (`1`) and stays HIGH for pulse width `T_{high}` (also written `t_{w}`), the output `Q` changes from `0` to `1` after one internal **propagation delay `t_{pd}`** (typically a few nanoseconds). Because `Q` and `Q\'` are wired directly back to the input NAND gates and **`CLK` is still HIGH**, the flip-flop immediately sees the new state `Q = 1` with `J = K = 1` and toggles *again* to `Q = 0` after another `t_{pd}`, then back to `1`, then `0` — oscillating uncontrollably (`0 → 1 → 0 → 1 → …`) for as long as the clock stays HIGH! When the clock finally falls to `0`, the final state of `Q` is completely unpredictable.' },
        { t: 'formula', name: 'Condition for Race-Around to occur', html: 'J = K = 1 &nbsp;&nbsp;AND&nbsp;&nbsp; t<sub>pd</sub> &lt; T<sub>high</sub> &nbsp;(i.e., clock pulse width t<sub>w</sub> &gt; propagation delay t<sub>pd</sub>)', vars: [['t_{pd}', 'propagation delay of the JK flip-flop'], ['T_{high} (t_{w})', 'duration for which the clock pulse remains HIGH']] },
        { t: 'h', text: 'Three ways to eliminate race-around' },
        { t: 'list', items: [
          '**Make `T_{high} < t_{pd}` (narrow clock pulse):** Theoretically prevents a second toggle before the clock drops, but impractical in real ICs because `t_{pd}` is tiny (nanoseconds) and varies with temperature and voltage.',
          '**Edge-triggered JK flip-flop:** Uses an internal edge-detector (RC differentiator or gate-delay pulse-narrowing circuit) so the flip-flop responds only for an infinitesimal instant on the rising or falling clock edge — the standard approach in modern ICs.',
          '**Master-Slave JK flip-flop:** Cascades two clocked latches — a **Master** and a **Slave** — driven by **complementary (inverted) clock signals**, ensuring the master and slave are **never enabled at the same time**.'
        ] },
        { t: 'h', text: 'How the Master-Slave JK flip-flop works' },
        { t: 'svg', svg: masterSlaveSvg, title: 'Master-Slave JK flip-flop architecture', caption: 'Master captures inputs while CLK = 1 (Slave is locked); Slave copies Master output while CLK = 0 (Master is locked). Feedback never loops during one clock cycle.' },
        { t: 'p', text: 'Trace one full clock pulse on the Master-Slave JK flip-flop when `J = K = 1` and initially `Q = 0`:' },
        { t: 'list', items: [
          '**Phase 1 — Clock HIGH (`CLK = 1`, `CLK\' = 0`):** The **Master** is enabled and the **Slave** is disabled (isolated). Seeing `J = 1, K = 1` and feedback `Q = 0, Q\' = 1` from the locked Slave, the Master sets its internal output to `Q_{m} = 1`. Crucially, because the Slave is disabled, the final output `Q` stays `0` — so the feedback wires back to the Master **do not change**, and the Master toggles **at most once**.',
          '**Phase 2 — Clock LOW (`CLK = 0`, `CLK\' = 1`):** On the falling edge, the **Master** is disabled (locking `Q_{m} = 1`) and the **Slave** is enabled. The Slave simply copies `Q_{m} = 1` to the final output `Q = 1`. Even though the feedback wires now flip, the Master is locked out until the next clock cycle. Result: **exactly one clean toggle per clock pulse**, taking effect on the **negative (falling) edge** of `CLK`!'
        ] },
        { t: 'callout', kind: 'trap', title: '1’s catching in pulse-triggered Master-Slave JK', text: 'A classic Master-Slave JK flip-flop is **pulse-triggered** (not strictly edge-triggered): while `CLK = 1`, the Master stays open to `J` and `K`. If a brief noise glitch raises `J = 1` during `CLK = 1` and drops back to `0` before the falling edge, the Master latches that `1` ("1’s catching") and transfers it to the Slave on the falling edge. True **edge-triggered** flip-flops eliminate even 1’s catching.' },
        { t: 'example', n: '6.1', level: 2, title: 'Checking whether race-around occurs at a given clock frequency', problem: 'A level-triggered JK flip-flop with propagation delay `t_{pd} = 15 ns` is driven by a `10 MHz` square-wave clock (50 % duty cycle) with `J = K = 1`. Will the race-around condition occur? If so, approximately how many times will the output toggle during a single HIGH clock phase?', recognise: 'Compute clock period `T = 1 / f`, find `T_{high} = 0.5 × T`, and compare with `t_{pd}`.', method: 'Compare `T_{high}` against `t_{pd}` and divide `T_{high} / t_{pd}`.', steps: [
          'Clock period: `T = 1 / (10 × 10^{6} Hz) = 100 ns`.',
          'At 50 % duty cycle, HIGH pulse width `T_{high} = 100 ns / 2 = 50 ns`.',
          'Since `t_{pd} (15 ns) < T_{high} (50 ns)` and `J = K = 1`, **race-around WILL occur**.',
          'Number of toggles during one HIGH pulse: `floor(50 / 15) = 3` uncontrolled toggles.'
        ], answer: 'Yes, race-around occurs (`t_{pd} = 15 ns < T_{high} = 50 ns`), causing ~3 uncontrolled toggles per HIGH pulse.', verify: 'Using a Master-Slave or edge-triggered JK flip-flop restricts this to exactly **1 toggle per clock cycle**.' },
        { t: 'hinglish', text: '**Hinglish recap:** Level-triggered JK flip-flop mein jab **`J = K = 1`** ho aur clock HIGH time `T_{high}` propagation delay `t_{pd}` se bada ho (`t_{pd} < T_{high}`), toh output ek hi pulse mein baar-baar toggle hone lagta hai — ise **Race-Around Condition** kehte hain. **Master-Slave JK** mein Master `CLK = 1` par chalta hai aur Slave `CLK = 0` par (inverter ki wajah se dono ek saath ON nahi hote), isliye har clock pulse par sirf **ek baar** clean toggle hota hai.' }
      ]
    },
    {
      id: 't7',
      title: '7. Registers, shift registers (SISO, SIPO, PISO, PIPO, universal) and Ring/Johnson counters',
      level: 2,
      blocks: [
        { t: 'p', text: 'A single flip-flop stores **1 bit**. Grouping `n` flip-flops (almost always **D flip-flops**) driven by a **common clock** forms an **`n`-bit register** capable of storing an `n`-bit binary word (up to `2^{n}` distinct values). A **buffer (parallel-load) register** loads all `n` bits simultaneously on one clock edge and holds them until the next load. A **shift register** wires the `Q` output of each flip-flop to the `D` input of the next flip-flop so bits march left or right by **one bit position per clock pulse**.' },
        { t: 'p', text: 'Shifting bits is not just for storage: shifting an unsigned binary number **left by 1 bit** multiplies it by **2** (provided no overflow occurs), and shifting **right by 1 bit** performs integer division by **2**. Shift registers also perform **serial-to-parallel** conversion (receiving bits one-by-one over UART/USB/SPI and assembling a byte for the CPU) and **parallel-to-serial** conversion (sending a CPU byte out onto a single wire).' },
        { t: 'svg', svg: shiftRegSvg, title: '4-bit SISO / SIPO shift register', caption: 'All four D flip-flops share one common clock. Serial data enters D3 and shifts right one stage per clock edge; parallel taps Q3–Q0 give SIPO output.' },
        { t: 'h', text: 'The four shift register modes and exact clock cycle counts' },
        { t: 'p', text: 'Exam numericals love asking how many clock pulses an `n`-bit shift register needs to **load (enter)** and **read (extract)** an `n`-bit word. Memorise the exact distinction: the **first** serial output bit is already sitting on the last flip-flop (`Q_{0}`) the instant loading finishes, so reading `n` bits serially takes only **`n - 1` additional clocks**, not `n`!' },
        { t: 'table', title: 'Exact clock cycle counts for n-bit shift registers', head: ['Type', 'Full name', 'Clocks to LOAD n bits', 'Extra clocks to READ n bits', 'Total clocks (load + read)'], rows: [
          ['**SISO**', 'Serial-In, Serial-Out', '`n`', '`n - 1`', '`2n - 1` (used as time-delay line)'],
          ['**SIPO**', 'Serial-In, Parallel-Out', '`n`', '`0` (all bits ready at once)', '`n` (serial → parallel converter)'],
          ['**PISO**', 'Parallel-In, Serial-Out', '`1` (parallel load)', '`n - 1` (shift out remaining)', '`n` (parallel → serial converter)'],
          ['**PIPO**', 'Parallel-In, Parallel-Out', '`1`', '`0` (all bits ready at once)', '`1` (fastest; buffer/storage register)']
        ] },
        { t: 'p', text: 'A **Universal (Bidirectional) Shift Register** (such as the classic 74LS194 4-bit IC) can perform all four operations — **Hold (no change)**, **Shift Right**, **Shift Left** and **Parallel Load** — by placing a **`4 × 1` multiplexer** in front of every D flip-flop controlled by two mode-select lines `S_{1}S_{0}` (`00` = Hold, `01` = Shift Right, `10` = Shift Left, `11` = Parallel Load).' },
        { t: 'h', text: 'Shift-register counters: Ring counter vs Johnson (Twisted-Ring) counter' },
        { t: 'p', text: 'Connecting the serial output of a shift register back to its serial input turns it into a **shift-register counter** with zero external next-state logic:' },
        { t: 'list', items: [
          '**Ring Counter (Mod-`n`):** Connects **`Q_{0}` directly back to `D_{n-1}`**. Pre-loaded with a single `1` (e.g., `1000` for `n = 4`), that lone `1` circulates endlessly (`1000 → 0100 → 0010 → 0001 → 1000`). With `n` flip-flops it has **`n` valid states** (modulus = `n`), **`2^{n} - n` unused states**, and requires **no decoding gates** (each flip-flop output directly represents one state). Output frequency = `f_{clk} / n`.',
          '**Johnson Counter / Twisted-Ring / Switch-Tail / Möbius Counter (Mod-`2n`):** Connects the **complemented output `Q_{0}\'`** back to `D_{n-1}`. Starting from `0000` (`n = 4`), it fills with `1`s and then empties back to `0`s: `0000 → 1000 → 1100 → 1110 → 1111 → 0111 → 0011 → 0001 → 0000`. With `n` flip-flops it achieves **`2n` valid states** (modulus = `2n`, twice a Ring counter!), **`2^{n} - 2n` unused states**, output frequency `f_{clk} / (2n)`, and only **1 bit changes per clock** (making decoding completely **glitch-free** using simple 2-input AND gates).'
        ] },
        { t: 'table', title: 'Ring counter vs Johnson counter for n flip-flops', head: ['Property', 'Ring counter', 'Johnson (Twisted-Ring) counter'], rows: [
          ['Feedback connection', '`Q_{0} → D_{n-1}` (direct)', '`Q_{0}\' → D_{n-1}` (complemented)'],
          ['Modulus (number of states)', '`n` (Mod-`n`)', '`2n` (Mod-`2n`)'],
          ['Unused states', '`2^{n} - n`', '`2^{n} - 2n`'],
          ['Flip-flops needed for Mod-`M`', '`M` flip-flops', '`M / 2` flip-flops (for even `M`)'],
          ['Output frequency', '`f_{in} / n`', '`f_{in} / (2n)`'],
          ['Decoding logic', 'None needed (one-hot)', 'One 2-input AND gate per state (glitch-free)']
        ] },
        { t: 'example', n: '7.1', level: 2, title: 'Clock cycles and time delay in 8-bit shift registers', problem: 'An 8-bit data byte is processed by SISO, SIPO, PISO and PIPO shift registers clocked at `2 MHz`. (a) Find the total clock pulses needed to load and read the full byte in each mode. (b) Find the total time delay through the 8-bit SISO register.', recognise: 'Use `2n - 1` (SISO), `n` (SIPO/PISO), `1` (PIPO). Delay for `n`-bit SISO shift-through = `n × T` (or `(2n - 1) × T` for full load+unload).', method: 'Substitute `n = 8` and `T = 1 / (2 MHz) = 0.5 µs`.', steps: [
          '(a) **SISO:** `8` to load + `7` to read = `2(8) - 1 = 15` clocks. **SIPO:** `8 + 0 = 8` clocks. **PISO:** `1 + 7 = 8` clocks. **PIPO:** `1 + 0 = 1` clock.',
          '(b) Clock period `T = 1 / (2 × 10^{6} Hz) = 0.5 µs`. Time for a single bit to travel from input to output of an 8-stage SISO delay line = `8 × 0.5 µs = 4 µs` (and full 8-bit load + serial read = `15 × 0.5 µs = 7.5 µs`).'
        ], answer: '(a) SISO: `15`, SIPO: `8`, PISO: `8`, PIPO: `1` clocks; (b) `4 µs` bit delay (`7.5 µs` full load+read).', verify: 'Notice PIPO is 15× faster than SISO for an 8-bit word.' },
        { t: 'example', n: '7.2', level: 2, title: 'Ring counter vs Johnson counter for Mod-10', problem: 'How many flip-flops and how many unused states are present in (a) a Mod-10 Ring counter and (b) a Mod-10 Johnson counter?', recognise: 'Ring: `n = M`, unused = `2^{n} - n`. Johnson: `n = M / 2`, unused = `2^{n} - 2n`.', method: 'Plug `M = 10` into both sets of formulas.', steps: [
          '(a) Mod-10 **Ring counter**: needs `n = 10` flip-flops; total possible states = `2^{10} = 1024`; unused states = `1024 - 10 = 1014`.',
          '(b) Mod-10 **Johnson counter**: needs `n = 10 / 2 = 5` flip-flops; total possible states = `2^{5} = 32`; unused states = `32 - 10 = 22`.'
        ], answer: '(a) Ring: `10` FFs, `1014` unused states; (b) Johnson: `5` FFs, `22` unused states.', verify: 'A standard binary Mod-10 counter needs only `ceil(log_{2} 10) = 4` flip-flops (6 unused states), showing the hardware-vs-decoding trade-off.' },
        { t: 'callout', kind: 'exam', title: 'High-frequency STET/TRE shift register hits', text: 'Memorise these four instant answers: (1) SISO total cycles = **`2n - 1`**; (2) 1-bit left shift = **multiply by 2**, 1-bit right shift = **divide by 2**; (3) Ring counter = **Mod-`n`** (`Q → D`); (4) Johnson counter = **Mod-`2n`** (`Q\' → D`, also called **Twisted-Ring** or **Switch-Tail** counter).' },
        { t: 'hinglish', text: '**Hinglish recap:** Shift register mein `n`-bit data ke liye: **SISO** = `n` load + `n-1` read = `2n-1` clocks; **SIPO** = `n`; **PISO** = `n`; **PIPO** = sirf `1` clock. **Ring counter** (`Q` wapas `D` mein) `n` states deta hai, jabki **Johnson / Twisted-Ring counter** (`Q\'` wapas `D` mein) double yaani **`2n` states** deta hai!' }
      ]
    },
    {
      id: 't8',
      title: '8. Asynchronous (ripple) counters: up/down counting, propagation delay and decoding glitches',
      level: 2,
      blocks: [
        { t: 'p', text: 'A **counter** is a sequential circuit that steps through a predefined sequence of binary states on incoming clock pulses, used for counting events, measuring time, generating memory addresses and dividing clock frequencies. Counters come in two fundamental architectures: **asynchronous (ripple) counters** and **synchronous counters**.' },
        { t: 'h', text: 'How an asynchronous (ripple) counter works' },
        { t: 'p', text: 'In an **asynchronous (ripple) counter**, the external clock `CLK` drives **only the first (LSB) flip-flop `FF_{0}`**. Every subsequent flip-flop is clocked by the output (`Q` or `Q\'`) of the **previous** flip-flop, with all toggle inputs tied permanently HIGH (`J = K = 1` or `T = 1`). Just as a wave ripples from one domino to the next, a state change in `FF_{0}` triggers `FF_{1}`, which in turn triggers `FF_{2}`, and so on — hence the name **ripple counter**.' },
        { t: 'svg', svg: rippleSvg, title: '3-bit negative-edge ripple up-counter timing diagram', caption: 'Each stage halves the frequency of the previous stage: Q0 = f/2, Q1 = f/4, Q2 = f/8. Reading Q2 Q1 Q0 traces 000 → 001 → … → 111 → 000.' },
        { t: 'h', text: 'Up-counter vs Down-counter wiring rule (golden exam table)' },
        { t: 'p', text: 'Whether a ripple counter counts **UP** (`0, 1, 2, …, 2^{n} - 1`) or **DOWN** (`2^{n} - 1, …, 2, 1, 0`) depends on two choices: the **clock edge** (negative vs positive) and **which output (`Q` vs `Q\'`)** feeds the next stage’s clock pin. A simple rule nails all four combinations without guessing:' },
        { t: 'table', title: 'Ripple counter Up vs Down wiring rules', head: ['Flip-flop clock edge', 'Output connected to next CLK', 'Counting direction'], rows: [
          ['**Negative (falling) edge**', '`Q` → next CLK', '**UP counter** (`0 → 1 → 2 → …`)'],
          ['**Negative (falling) edge**', '`Q\'` → next CLK', '**DOWN counter** (`7 → 6 → 5 → …`)'],
          ['**Positive (rising) edge**', '`Q\'` → next CLK', '**UP counter** (`0 → 1 → 2 → …`)'],
          ['**Positive (rising) edge**', '`Q` → next CLK', '**DOWN counter** (`7 → 6 → 5 → …`)']
        ] },
        { t: 'p', text: 'Why? When counting UP in binary, bit `Q_{1}` must toggle whenever `Q_{0}` transitions from **`1 → 0`** (a **falling edge** on `Q_{0}`, which is simultaneously a **rising edge** on `Q_{0}\'`). Conversely, when counting DOWN, `Q_{1}` must toggle whenever `Q_{0}` transitions from **`0 → 1`** (a **rising edge** on `Q_{0}`, or a **falling edge** on `Q_{0}\'`).' },
        { t: 'h', text: 'Cumulative propagation delay and maximum clock frequency' },
        { t: 'p', text: 'Because flip-flops switch one after another rather than simultaneously, their individual propagation delays **add up**. In the worst-case transition — for example, `0111 → 1000` (or `1111 → 0000`) in a 4-bit ripple counter — all `n` flip-flops must toggle in sequence, taking a total settling time of **`n × t_{pd}`**. The next clock edge must not arrive before the MSB has finished settling, which caps the **maximum operating clock frequency `f_{max}`**:' },
        { t: 'formula', name: 'Ripple counter delay and maximum clock frequency', html: 'T<sub>min</sub> = n &times; t<sub>pd</sub> &nbsp;&nbsp;&rArr;&nbsp;&nbsp; f<sub>max</sub> = <frac>1</frac> / (n &times; t<sub>pd</sub>)', vars: [['n', 'number of flip-flops (bits) in the ripple counter'], ['t_{pd}', 'propagation delay of a single flip-flop'], ['f_{max}', 'maximum safe input clock frequency']] },
        { t: 'h', text: 'Decoding glitches (transient false states)' },
        { t: 'p', text: 'During the ripple transition from `011` (3) to `100` (4) in a 3-bit ripple counter, `Q_{0}` falls first (`011 → 010`), then `Q_{1}` falls (`010 → 000`), and finally `Q_{2}` rises (`000 → 100`). For a brief `t_{pd}` window, the counter momentarily outputs the false states `010` (2) and `000` (0)! If a combinational decoder watches `Q_{2}Q_{1}Q_{0}`, those momentary states create narrow voltage spikes called **decoding glitches (decoding spikes)**. Strobe gating or switching to a **synchronous counter** eliminates these glitches.' },
        { t: 'example', n: '8.1', level: 2, title: '4-bit ripple counter delay and maximum clock frequency', problem: 'A 4-bit asynchronous (ripple) counter uses JK flip-flops each having a propagation delay of `t_{pd} = 25 ns`. Calculate (a) the worst-case total propagation delay, (b) the maximum allowable clock frequency `f_{max}`, and (c) the output frequency at the MSB `Q_{3}` when clocked at `8 MHz`.', recognise: 'Use `T_{total} = n × t_{pd}`, `f_{max} = 1 / (n × t_{pd})`, and `f_{MSB} = f_{in} / 2^{n}`.', method: 'Plug `n = 4` and `t_{pd} = 25 ns` into each formula.', steps: [
          '(a) Worst-case propagation delay = `4 × 25 ns = 100 ns`.',
          '(b) Maximum clock frequency `f_{max} = 1 / (100 × 10^{-9} s) = 10^{7} Hz = 10 MHz`.',
          '(c) Since `8 MHz ≤ 10 MHz`, the counter operates reliably. A 4-bit binary counter has modulus `2^{4} = 16`, so `f(Q_{3}) = 8 MHz / 16 = 500 kHz`.'
        ], answer: '(a) `100 ns`; (b) `10 MHz`; (c) `500 kHz`.', verify: 'Check stage-by-stage division at `8 MHz`: `Q_{0} = 4 MHz`, `Q_{1} = 2 MHz`, `Q_{2} = 1 MHz`, `Q_{3} = 500 kHz`.' },
        { t: 'callout', kind: 'trap', title: 'Watch the edge-polarity flip in UP/DOWN ripple counters!', text: 'Students often memorise "`Q` to CLK = UP counter" and get trapped when a question specifies **positive-edge-triggered** flip-flops! On positive-edge flip-flops, `Q → CLK` makes a **DOWN** counter; you must connect **`Q\' → CLK`** for an UP counter.' },
        { t: 'hinglish', text: '**Hinglish recap:** **Ripple (asynchronous) counter** mein external clock sirf pehle flip-flop (`FF_{0}`) ko milta hai; baaki sab pichle `Q` ya `Q\'` se clock hote hain. Negative-edge par `Q → CLK` = **UP**, `Q\' → CLK` = **DOWN** (positive-edge par ulta). Delay judta jaata hai (`n × t_{pd}`), isliye **`f_{max} = 1 / (n × t_{pd})`** hota hai aur ripple ke dauran **decoding glitches** aate hain.' }
      ]
    },
    {
      id: 't9',
      title: '9. Synchronous counters, Mod-N counters, frequency division, cascading and decade (BCD) counters',
      level: 3,
      blocks: [
        { t: 'p', text: 'In a **synchronous (parallel) counter**, **every flip-flop receives the exact same external clock pulse simultaneously**. Instead of rippling the clock from stage to stage, small combinational logic gates (usually AND gates) feed the `J, K` or `T` inputs so that bit `Q_{k}` toggles only when **all lower-order bits `Q_{k-1} … Q_{0}` are `1`** (for an up-counter: `T_{0} = 1`, `T_{1} = Q_{0}`, `T_{2} = Q_{1}Q_{0}`, `T_{3} = Q_{2}Q_{1}Q_{0}`). Because all flip-flops switch together on the same clock edge, propagation delays **do not accumulate** across stages, decoding glitches disappear, and the counter can run at much higher clock frequencies: **`f_{max} = 1 / (t_{pd} + t_{comb})`** (where `t_{comb}` is the delay of one combinational AND gate level).' },
        { t: 'table', title: 'Asynchronous (ripple) vs synchronous counters', head: ['Property', 'Asynchronous (Ripple) counter', 'Synchronous (Parallel) counter'], rows: [
          ['Clocking', 'External CLK to `FF_{0}` only; previous output clocks next stage', 'Common external CLK to **all** flip-flops simultaneously'],
          ['Total settling delay', '`n × t_{pd}` (grows linearly with `n`)', '`t_{pd} + t_{comb}` (independent of `n` with parallel carry)'],
          ['Maximum frequency `f_{max}`', 'Lower (`1 / (n × t_{pd})`)', 'Much higher (`1 / (t_{pd} + t_{comb})`)'],
          ['Decoding glitches', 'Present (transient ripple states)', 'Absent (all outputs change together)'],
          ['Hardware & custom sequences', 'Simpler wiring; hard to build arbitrary sequences', 'More AND gates; easy to design any arbitrary count sequence']
        ] },
        { t: 'h', text: 'Mod-N counters, flip-flop count and unused states' },
        { t: 'p', text: 'The **modulus (`N` or Mod-`N`)** of a counter is the **total number of distinct states** it cycles through before repeating. A full `n`-bit binary counter has modulus `2^{n}` (counting `0` through `2^{n} - 1`). To build a **Mod-`N` counter** (where `N` is not necessarily a power of 2, such as Mod-6, Mod-10 or Mod-12), the minimum number of flip-flops `n` must satisfy `2^{n} ≥ N`, which gives **`n = ceil(log_{2}(N))`**, leaving **`2^{n} - N` unused (skipped) states**. Truncating a natural binary counter to Mod-`N` is done by detecting the binary pattern for `N` (the first unwanted state) with a **NAND gate** and wiring its output to the active-LOW **`CLR\'`** pins of all flip-flops so the counter resets immediately to `00…0`.' },
        { t: 'h', text: 'Decade (BCD / Mod-10) counter' },
        { t: 'p', text: 'The **decade (Mod-10 / BCD) counter** (such as the famous 74LS90 IC) counts the ten valid BCD states **`0000` (0) through `1001` (9)** and resets to `0000` on the tenth clock pulse. Because `2^{3} = 8 < 10 ≤ 16 = 2^{4}`, it requires **`n = 4` flip-flops** (`Q_{3}Q_{2}Q_{1}Q_{0}`) and has `16 - 10 = 6` unused states (`1010` to `1111`). On the 10th clock pulse, the counter briefly enters **`1010`** (`Q_{3} = 1, Q_{2} = 0, Q_{1} = 1, Q_{0} = 0`). Feeding **`Q_{3}` and `Q_{1}`** into a **2-input NAND gate** wired to all four active-LOW `CLR\'` pins detects `1010` the instant it appears (it is the *first* state where both `Q_{3}` and `Q_{1}` are `1`) and immediately clears the counter back to `0000`!' },
        { t: 'h', text: 'Frequency division and cascading counters' },
        { t: 'p', text: 'Every Mod-`N` counter acts as a **divide-by-`N` frequency divider**: if you feed a clock of frequency `f_{in}`, the MSB output repeats once every `N` input clock pulses, giving output frequency **`f_{out} = f_{in} / N`**. When a **Mod-`M`** counter is cascaded (connected in series) with a **Mod-`N`** counter (the MSB output of the first drives the clock input of the second), their moduli **multiply** to form a **`Mod-(M × N)`** counter — NOT `M + N`! For example, a digital clock builds a **Mod-60** seconds counter by cascading a **Mod-10** (units) counter with a **Mod-6** (tens) counter (`10 × 6 = 60`), dividing a `60 Hz` input down to `1 Hz`.' },
        { t: 'formula', name: 'Mod-N flip-flops, frequency division & cascading', html: 'n = &lceil;log<sub>2</sub>(N)&rceil; &nbsp;&nbsp;|&nbsp;&nbsp; Unused = 2<sup>n</sup> &minus; N &nbsp;&nbsp;|&nbsp;&nbsp; f<sub>out</sub> = <frac>f<sub>in</sub></frac> / N &nbsp;&nbsp;|&nbsp;&nbsp; Mod-M &times; Mod-N = Mod-(MN)', vars: [['n', 'minimum flip-flops for a Mod-N binary counter'], ['f_{in}, f_{out}', 'input clock frequency and MSB output frequency'], ['M, N', 'moduli of two cascaded counters']] },
        { t: 'example', n: '9.1', level: 2, title: 'Synchronous vs ripple counter speed comparison', problem: 'Compare the maximum clock frequency of a 4-bit ripple counter and a 4-bit synchronous counter if each flip-flop has `t_{pd} = 25 ns` and each synchronous AND gate has `t_{comb} = 15 ns`.', recognise: 'Ripple: `1 / (n × t_{pd})`; Synchronous: `1 / (t_{pd} + t_{comb})`.', method: 'Evaluate both expressions and take their ratio.', steps: [
          '4-bit Ripple counter: `T_{min} = 4 × 25 ns = 100 ns` → `f_{max} = 1 / 100 ns = 10 MHz`.',
          '4-bit Synchronous counter: `T_{min} = 25 ns + 15 ns = 40 ns` → `f_{max} = 1 / 40 ns = 25 MHz`.',
          'Speedup ratio: `25 MHz / 10 MHz = 2.5×` faster (and the gap widens even more for 8-bit or 16-bit counters).'
        ], answer: 'Ripple `f_{max} = 10 MHz`; Synchronous `f_{max} = 25 MHz` (`2.5×` faster).', verify: 'For an 8-bit counter with the same gates, ripple drops to `5 MHz` while parallel synchronous stays near `25 MHz`.' },
        { t: 'example', n: '9.2', level: 2, title: 'Mod-N flip-flop count, cascaded modulus and output frequency', problem: '(a) Find the minimum flip-flops and unused states for a Mod-12 counter and a Mod-60 counter. (b) A `12 MHz` clock drives three cascaded counters: Mod-4, Mod-5 and Mod-6. Find the overall modulus and final output frequency.', recognise: 'Use `n = ceil(log_{2} N)`, `unused = 2^{n} - N`, `Mod_{total} = M_{1} × M_{2} × M_{3}` and `f_{out} = f_{in} / Mod_{total}`.', method: 'Compute powers of 2 for (a); multiply moduli and divide `12 MHz` for (b).', steps: [
          '(a) Mod-12: `2^{3} = 8 < 12 ≤ 16 = 2^{4}` → `n = 4` flip-flops, `16 - 12 = 4` unused states.',
          'Mod-60 (single binary counter): `2^{5} = 32 < 60 ≤ 64 = 2^{6}` → `n = 6` flip-flops, `64 - 60 = 4` unused states.',
          '(b) Overall modulus = `4 × 5 × 6 = 120` (Mod-120 counter).',
          'Final output frequency = `12 MHz / 120 = 12,000 kHz / 120 = 100 kHz`.'
        ], answer: '(a) Mod-12: `4` FFs (`4` unused); Mod-60: `6` FFs (`4` unused); (b) Overall Mod-`120`, `f_{out} = 100 kHz`.', verify: 'Stage-by-stage frequencies: `12 MHz → ÷4 → 3 MHz → ÷5 → 600 kHz → ÷6 → 100 kHz`.' },
        { t: 'callout', kind: 'mistake', title: 'Adding instead of multiplying cascaded moduli', text: 'When a Mod-4 and a Mod-6 counter are cascaded, the combined modulus is **`4 × 6 = 24`**, NEVER `4 + 6 = 10`. Also check whether a question asks for minimum flip-flops for a **single** Mod-60 counter (`6` FFs) vs a **cascaded** Mod-6 × Mod-10 counter (`3 + 4 = 7` FFs).' },
        { t: 'hinglish', text: '**Hinglish recap:** **Synchronous counter** mein sabhi flip-flops ko ek saath common clock milta hai — isliye ye fast aur glitch-free hota hai (`f_{max} = 1 / (t_{pd} + t_{comb})`). Mod-`N` ke liye **`n = ceil(log_{2} N)`** flip-flops aur **`2^{n} - N`** unused states hote hain. Decade (Mod-10) counter mein 4 FFs lagte hain aur `1010` (`Q_{3}·Q_{1}`) par NAND gate se `CLR\'` reset hota hai. Cascaded counters ka modulus **multiply** hota hai (`M × N`)!' }
      ]
    },
    {
      id: 't10',
      title: '10. Exam facts, codes & sequential circuit traps and revision strategy',
      level: 2,
      blocks: [
        { t: 'p', text: 'DL.2 (Codes) and DL.5 (Sequential Circuits) are among the highest-return chapters in Bihar STET Paper II and BPSC TRE Computer Science because almost every question tests a crisp, verifiable rule — a +6 BCD correction, a Gray XOR conversion, an ASCII anchor, a Hamming syndrome, a flip-flop excitation entry, a shift-register cycle count or a Mod-N frequency division. Use the interactive Hamming lab, the trap table and the 5-second recognition checklist below to lock in full marks.' },
        { t: 'lab', lab: 'hamming', name: 'Hamming code lab', text: 'Encode data bits and locate single-bit errors using Hamming parity bits.' },
        { t: 'table', title: 'High-frequency STET / TRE exam traps in DL.2 and DL.5', head: ['Common exam trap', 'Exact truth'], rows: [
          ['"8421 BCD is a self-complementing code"', 'False — **8421 BCD is NOT self-complementing**. **Excess-3, 2421, 5211 and 84-2-1** are self-complementing.'],
          ['"Add +6 in BCD addition only when the 4-bit sum > 9"', 'Incomplete — add `0110` (+6) whenever the 4-bit sum > 9 **OR** `Carry_{out} = 1` (e.g., `8 + 9 = 1 0001`).'],
          ['"ASCII is an 8-bit code with 256 characters"', 'Standard **ASCII is 7-bit** (`128` characters). **Extended ASCII** and **EBCDIC** are 8-bit (`256` characters).'],
          ['"A single parity bit can detect 2-bit errors or correct 1-bit errors"', 'False — a single parity bit detects only an **odd** number of errors (1, 3, 5…) and corrects **zero** errors.'],
          ['"A latch and a flip-flop are both edge-triggered"', 'False — a **latch is level-triggered**; a **flip-flop is edge-triggered**.'],
          ['"In a NAND SR latch, S\'=1, R\'=1 is invalid"', 'False — in a **NAND** S\'R\' latch, **`0, 0` is invalid** and `1, 1` is Hold (opposite of a NOR SR latch).'],
          ['"Reading n bits serially out of a SISO/PISO register takes n extra clocks"', 'False — the first bit is already at the output after loading, so reading takes **`n - 1`** extra clocks (SISO total = `2n - 1`, PISO total = `n`).'],
          ['"An n-flip-flop Johnson counter has modulus n"', 'False — **Ring = Mod-`n`** (`Q → D`), **Johnson / Twisted-Ring = Mod-`2n`** (`Q\' → D`).'],
          ['"Cascading Mod-M and Mod-N gives Mod-(M + N)"', 'False — cascaded moduli **multiply** to **`Mod-(M × N)`**, and frequencies divide by `M × N`.' ]
        ] },
        { t: 'callout', kind: 'recognise', title: 'How to spot DL.2 and DL.5 questions in 5 seconds', text: 'See **valid/invalid nibbles or +6** → BCD (8421). See **self-complementing / 9’s complement** → Excess-3 or 2421. See **unit-distance / K-map / shaft encoder / XOR** → Gray code. See **48 / 65 / 97** → ASCII (`0 / A / a`). See **`2^{r} ≥ m + r + 1` or syndrome** → Hamming code. See **`J=K=1` + `t_{pd} < T_{high}`** → Race-Around → Master-Slave JK. See **SISO/SIPO/PISO/PIPO** → `2n-1, n, n, 1`. See **ripple `f_{max}`** → `1 / (n × t_{pd})`. See **Mod-N / frequency divider** → `ceil(log_{2} N)` and `f_{in} / N`.' },
        { t: 'h', text: 'Three-step revision plan before exam day' },
        { t: 'list', items: [
          '**10-minute table drill:** Write from memory the 0–9 table for BCD, Excess-3 and Gray, the ASCII anchors (`48, 65, 97`), the four characteristic equations (`S + R\'Q`, `JQ\' + K\'Q`, `D`, `T ⊕ Q`), and the master excitation table (`J = 0,1,X,X`, `K = X,X,1,0`).',
          '**10-minute numerical drill:** Solve one multi-digit BCD addition with carry, one 5-bit Binary↔Gray conversion, one Hamming(7,4) encode + syndrome decode in the lab above, one SISO/PISO cycle problem, one ripple `f_{max}` problem, and one cascaded Mod-N frequency divider.',
          '**5-minute trap scan:** Review the nine traps in the table above — especially NOR vs NAND invalid states, positive vs negative edge ripple up/down wiring, and Ring (`n`) vs Johnson (`2n`) modulus.'
        ] },
        { t: 'callout', kind: 'limit', title: 'Beyond the syllabus boundary', text: 'STET and TRE questions on Hamming codes stay within single-error-correcting even/odd parity codes (`d_{min} = 3`, usually Hamming(7,4) or finding `r`). Advanced cyclic redundancy checks (CRC polynomials) belong to Data Link Layer (CN.3), and Mealy vs Moore state-reduction tables are rare beyond basic definitions (Mealy output depends on present state + input; Moore output depends on present state only).' },
        { t: 'hinglish', text: '**Hinglish recap:** Exam se pehle bas 25 minute mein poora DL.2 + DL.5 revise ho jaata hai: upar ke **Hamming code lab** mein 2–3 examples khud encode aur decode karke dekh lo, charo flip-flop equations + excitation table ek baar bina dekhe likh lo, aur `2n-1 / n / n / 1` aur `Mod-(M×N)` pakka kar lo — ek bhi number nahi katega!' }
      ]
    }
  ],
  summary: {
    points: [
      '8421 BCD is a weighted code (valid 0000–1001, invalid 1010–1111); in BCD addition, add 6 (0110) whenever the 4-bit sum > 9 OR Carry_out = 1.',
      'Excess-3 (digit + 3) is non-weighted and self-complementing (1’s complement gives 9’s complement). Gray code is non-weighted and unit-distance (Hamming distance = 1 between adjacent numbers; MSB stays same, rest use XOR).',
      'Standard ASCII is 7-bit (128 chars: \'0\'=48, \'A\'=65, \'a\'=97); Extended ASCII and IBM EBCDIC are 8-bit (256 chars); ISCII is 8-bit for 10 Indian scripts; Unicode uses UTF-8 (1–4 B, ASCII-compatible), UTF-16 (2/4 B) and UTF-32 (fixed 4 B).',
      'Single parity detects odd bit errors only. Minimum Hamming distance d_min detects up to (d_min − 1) errors and corrects up to floor((d_min − 1)/2) errors. Hamming code needs 2^r ≥ m + r + 1 parity bits at positions 1, 2, 4, 8…; syndrome (C4 C2 C1)_2 points directly to a single-bit error.',
      'Sequential circuits have memory and feedback. Latches are level-triggered; flip-flops are edge-triggered. NOR SR latch has invalid state S=R=1; NAND S\'R\' latch has invalid state S\'=R\'=0.',
      'Characteristic equations: SR = S + R\'Q (SR=0); JK = JQ\' + K\'Q; D = D; T = T ⊕ Q. Preset (PR\') and Clear (CLR\') are asynchronous overriding inputs.',
      'Race-around occurs in a level-triggered JK flip-flop when J = K = 1 and t_pd < T_high; eliminated by Master-Slave JK (complementary clocks) or edge-triggered flip-flops.',
      'n-bit shift register total clocks (load + read): SISO = 2n − 1, SIPO = n, PISO = n, PIPO = 1. Ring counter (Q→D) is Mod-n (unused 2^n − n); Johnson counter (Q\'→D) is Mod-2n (unused 2^n − 2n).',
      'Ripple counters clock only FF0 externally (delay = n × t_pd, f_max = 1/(n × t_pd), decoding glitches). Synchronous counters share a common clock (delay = t_pd + t_comb, glitch-free).',
      'Mod-N counter needs n = ceil(log2 N) flip-flops (unused = 2^n − N), divides frequency by N (f_out = f_in / N), and cascading Mod-M with Mod-N yields Mod-(M × N).'
    ],
    terms: [
      ['BCD (8421)', 'Weighted 4-bit code representing each decimal digit 0–9; patterns 1010–1111 are invalid.'],
      ['Self-complementing code', 'Code whose bitwise 1’s complement produces the codeword of the 9’s complement (e.g., Excess-3, 2421).'],
      ['Gray code', 'Non-weighted unit-distance (reflected binary) code where consecutive values differ in exactly one bit.'],
      ['Hamming distance', 'Number of bit positions in which two equal-length binary codewords differ.'],
      ['Syndrome', 'Binary word formed by recomputed Hamming check bits (C4 C2 C1) that identifies a single-bit error position (0 = no error).'],
      ['Latch vs Flip-Flop', 'Level-triggered (transparent) vs edge-triggered 1-bit bistable memory element.'],
      ['Excitation table', 'Table listing required flip-flop inputs (with don’t-cares) to achieve a desired Q(t) → Q(t+1) transition.'],
      ['Race-around condition', 'Uncontrolled repeated toggling in a level-triggered JK flip-flop when J = K = 1 and t_pd < T_high.'],
      ['Johnson counter', 'Twisted-ring shift-register counter feeding Q\' back to D, yielding modulus 2n with n flip-flops.'],
      ['Modulus (Mod-N)', 'Total number of distinct states a counter cycles through before repeating; equals its frequency division ratio.']
    ],
    mistakes: [
      'Forgetting to add +6 (0110) in BCD addition when Carry_out = 1 even though the lower 4 bits are ≤ 9.',
      'Assuming 8421 BCD is self-complementing (only Excess-3, 2421, 5211 and 84-2-1 are self-complementing).',
      'Reversing the Hamming syndrome bit order (writing C1 C2 C4 instead of C4 C2 C1).',
      'Confusing NOR SR latch invalid state (1, 1) with NAND S\'R\' latch invalid state (0, 0).',
      'Counting n instead of n − 1 extra clocks to shift out serial data in SISO and PISO registers.',
      'Adding cascaded counter moduli (M + N) instead of multiplying them (M × N).'
    ]
  },
  formulaSheet: [
    ['BCD addition correction', 'If 4-bit sum > 9 OR Carry_out = 1 → Add 6 (0110_2)'],
    ['Binary → Gray', 'G_{n-1} = B_{n-1},  G_i = B_{i+1} ⊕ B_i'],
    ['Gray → Binary', 'B_{n-1} = G_{n-1},  B_i = B_{i+1} ⊕ G_i'],
    ['ASCII key anchors', '\'0\' = 48 (0x30),  \'A\' = 65 (0x41),  \'a\' = 97 (0x61),  Space = 32'],
    ['Hamming distance bounds', 'Detect s: d_min ≥ s + 1  |  Correct t: d_min ≥ 2t + 1'],
    ['Hamming parity bits', '2^r ≥ m + r + 1  (parity at positions 1, 2, 4, 8, …)'],
    ['Flip-Flop characteristic equations', 'SR: S + R\'Q (SR=0) | JK: JQ\' + K\'Q | D: D | T: T ⊕ Q'],
    ['Race-around condition', 'Level-triggered JK with J = K = 1 and t_pd < T_high'],
    ['n-bit shift register clocks (load + read)', 'SISO: 2n − 1 | SIPO: n | PISO: n | PIPO: 1'],
    ['Ring vs Johnson counter (n FFs)', 'Ring: Mod-n (unused 2^n − n) | Johnson: Mod-2n (unused 2^n − 2n)'],
    ['Ripple counter max frequency', 'f_max = 1 / (n × t_pd)  (Synchronous: 1 / (t_pd + t_comb))'],
    ['Mod-N, frequency division & cascading', 'n = ceil(log2 N),  f_out = f_in / N,  Mod-M × Mod-N = Mod-(MN)']
  ],
  exam: {
    focus: [
      'BCD invalid states (1010–1111), +6 addition correction, Excess-3 self-complementing property, and Binary↔Gray XOR conversions.',
      'ASCII bit width (7-bit) and numeric anchors (\'0\'=48, \'A\'=65, \'a\'=97), EBCDIC (IBM 8-bit), ISCII (Indian scripts) and UTF-8/16/32 byte widths.',
      'Hamming inequality (2^r ≥ m + r + 1), parity bit positions (1, 2, 4, 8), and Hamming(7,4) single-bit syndrome decoding.',
      'NOR vs NAND SR latch invalid states, latch vs flip-flop triggering, JK/D/T characteristic and excitation tables, and race-around elimination via Master-Slave JK.',
      'SISO/SIPO/PISO/PIPO clock cycles, Ring (Mod-n) vs Johnson (Mod-2n) counters, ripple counter f_max = 1/(n × t_pd), Mod-N flip-flop counts and cascaded frequency division.'
    ],
    note: 'No official STET/TRE PYQ texts are included because verified papers with official keys are not in the repository; all practice items below are AI-generated (labelled).'
  },
  sources: [
    { label: 'M. Morris Mano & Michael D. Ciletti, Digital Design, 5th ed. (Chapters 1, 5, 6)' },
    { label: 'Thomas L. Floyd, Digital Fundamentals, 11th ed. (Chapters 2, 7, 8, 9)' },
    { label: 'A. Anand Kumar, Fundamentals of Digital Circuits, 4th ed. (Chapters 2, 9, 10, 11)' },
    { label: 'NCERT Class 11 Computer Science — Chapter 2: Encoding Schemes and Number System (ASCII, ISCII, Unicode)' }
  ],
  practice: [
    { id: 'p1', type: 'mcq', difficulty: 'E', q: 'In 8421 BCD, how many 4-bit binary combinations are invalid (unused)?', options: ['4', '6', '8', '10'], answer: 1, explain: '4 bits give 16 combinations; 0–9 (10 patterns) are valid and 1010–1111 (6 patterns) are invalid.', label: 'AI-generated practice' },
    { id: 'p2', type: 'mcq', difficulty: 'E', q: 'The 8421 BCD representation of decimal 47 is:', options: ['101111', '0100 0111', '0111 0100', '0111 1010'], answer: 1, explain: 'Each decimal digit is encoded in 4 bits: 4 → 0100 and 7 → 0111, giving 0100 0111.', label: 'AI-generated practice' },
    { id: 'p3', type: 'mcq', difficulty: 'M', q: 'When adding two 8421 BCD digits on a 4-bit binary adder, when must 6 (0110) be added as a correction?', options: ['Only when the 4-bit sum is odd', 'Only when the 4-bit sum is greater than 9', 'Whenever the 4-bit sum > 9 OR Carry_out = 1', 'Only when Carry_out = 0'], answer: 2, explain: 'Both an invalid nibble (> 9) and a 4-bit carry-out (sum 16–19, e.g., 8 + 9 = 1 0001) require adding 0110 (+6).', label: 'AI-generated practice' },
    { id: 'p4', type: 'mcq', difficulty: 'M', q: 'What is the 8421 BCD sum of 0111 (7) and 1000 (8) after proper BCD correction?', options: ['1111', '0001 0101', '0001 0110', '0001 0100'], answer: 1, explain: '0111 + 1000 = 1111 (15 > 9). Adding 0110 gives 1 0101 → 0001 0101 (decimal 15).', label: 'AI-generated practice' },
    { id: 'p5', type: 'mcq', difficulty: 'E', q: 'Which of the following is a non-weighted, self-complementing binary code?', options: ['8421 BCD', 'Excess-3', 'Gray code', 'Pure binary'], answer: 1, explain: 'Excess-3 is non-weighted and self-complementing (its 1’s complement gives the 9’s complement).', label: 'AI-generated practice' },
    { id: 'p6', type: 'mcq', difficulty: 'E', q: 'The Excess-3 code for decimal digit 6 is:', options: ['0110', '1000', '1001', '1010'], answer: 2, explain: 'Excess-3 adds 3 to the decimal digit: 6 + 3 = 9 = 1001_2.', label: 'AI-generated practice' },
    { id: 'p7', type: 'mcq', difficulty: 'E', q: 'Why is Gray code preferred in mechanical rotary shaft encoders and K-maps?', options: ['It uses fewer bits than binary', 'It is a weighted arithmetic code', 'Any two adjacent values differ in exactly one bit', 'It can correct two-bit transmission errors'], answer: 2, explain: 'Gray code is a unit-distance code (Hamming distance = 1 between consecutive values), eliminating multi-bit transition glitches.', label: 'AI-generated practice' },
    { id: 'p8', type: 'mcq', difficulty: 'M', q: 'Convert the 4-bit binary number 1101 to Gray code:', options: ['1011', '1001', '1110', '0110'], answer: 0, explain: 'G3 = 1; G2 = 1⊕1 = 0; G1 = 1⊕0 = 1; G0 = 0⊕1 = 1 → 1011.', label: 'AI-generated practice' },
    { id: 'p9', type: 'mcq', difficulty: 'M', q: 'Convert the 4-bit Gray code 1010 back to standard binary:', options: ['1100', '1110', '1011', '1001'], answer: 0, explain: 'B3 = 1; B2 = 1⊕0 = 1; B1 = 1⊕1 = 0; B0 = 0⊕0 = 0 → 1100.', label: 'AI-generated practice' },
    { id: 'p10', type: 'mcq', difficulty: 'E', q: 'Standard ASCII is a ______-bit code capable of representing ______ distinct characters.', options: ['7-bit, 128', '8-bit, 256', '6-bit, 64', '16-bit, 65536'], answer: 0, explain: 'Standard ASCII uses 7 bits, representing 2^7 = 128 characters (0–127).', label: 'AI-generated practice' },
    { id: 'p11', type: 'mcq', difficulty: 'E', q: 'What are the decimal ASCII values of \'0\', \'A\' and \'a\' respectively?', options: ['48, 65, 97', '32, 64, 96', '48, 64, 97', '49, 65, 98'], answer: 0, explain: 'ASCII anchors: \'0\' = 48 (0x30), \'A\' = 65 (0x41), \'a\' = 97 (0x61).', label: 'AI-generated practice' },
    { id: 'p12', type: 'mcq', difficulty: 'M', q: 'If the ASCII code of \'A\' is 65, what is the decimal ASCII code of \'g\'?', options: ['71', '102', '103', '104'], answer: 2, explain: '\'a\' = 97; \'g\' is 6 positions after \'a\' (a=0, b=1, c=2, d=3, e=4, f=5, g=6), so 97 + 6 = 103.', label: 'AI-generated practice' },
    { id: 'p13', type: 'mcq', difficulty: 'E', q: 'Which 8-bit character encoding was developed by the Bureau of Indian Standards (BIS) to represent Indian scripts like Devanagari alongside ASCII?', options: ['EBCDIC', 'ISCII', 'UTF-32', 'Baudot'], answer: 1, explain: 'ISCII (Indian Script Code for Information Interchange) keeps 7-bit ASCII in 0–127 and encodes 10 Brahmi-based Indian scripts in 128–255.', label: 'AI-generated practice' },
    { id: 'p14', type: 'mcq', difficulty: 'M', q: 'Which statement about UTF-8 is TRUE?', options: ['Every Unicode character uses exactly 2 bytes', 'It is incompatible with 7-bit ASCII', 'It uses 1 to 4 bytes per character and encodes 7-bit ASCII in 1 byte', 'It requires a Byte Order Mark to resolve endianness'], answer: 2, explain: 'UTF-8 is variable-length (1–4 bytes), 100 % backwards-compatible with 7-bit ASCII (1 byte), and free of endianness issues.', label: 'AI-generated practice' },
    { id: 'p15', type: 'mcq', difficulty: 'E', q: 'A single even-parity bit appended to a data word can:', options: ['Detect and correct any single-bit error', 'Detect any odd number of bit errors, but cannot correct errors', 'Detect any two-bit error', 'Correct up to two bit errors'], answer: 1, explain: 'Single parity has d_min = 2: it detects odd numbers of flipped bits (1, 3, 5…) but misses even-bit errors and cannot locate errors.', label: 'AI-generated practice' },
    { id: 'p16', type: 'mcq', difficulty: 'M', q: 'What is the minimum Hamming distance d_min required for a code to guarantee correction of up to 2 bit errors?', options: ['3', '4', '5', '6'], answer: 2, explain: 'To correct t errors, d_min ≥ 2t + 1. For t = 2, d_min ≥ 2(2) + 1 = 5.', label: 'AI-generated practice' },
    { id: 'p17', type: 'mcq', difficulty: 'M', q: 'How many minimum Hamming parity bits r are required to protect an 8-bit data word (m = 8) against single-bit errors?', options: ['3', '4', '5', '6'], answer: 1, explain: 'Check 2^r ≥ m + r + 1: for r = 3, 8 < 12 (fails); for r = 4, 16 ≥ 8 + 4 + 1 = 13 (passes). So r = 4.', label: 'AI-generated practice' },
    { id: 'p18', type: 'mcq', difficulty: 'H', q: 'In a 7-bit even-parity Hamming codeword received as 1000101 (positions 7 down to 1), which bit position is corrupted?', options: ['No error (position 0)', 'Position 3', 'Position 5', 'Position 6'], answer: 2, explain: 'C1 (pos 1,3,5,7) = 1⊕1⊕0⊕1 = 1; C2 (pos 2,3,6,7) = 0⊕1⊕0⊕1 = 0; C4 (pos 4,5,6,7) = 0⊕0⊕0⊕1 = 1. Syndrome (C4 C2 C1)_2 = 101_2 = 5.', label: 'AI-generated practice' },
    { id: 'p19', type: 'mcq', difficulty: 'E', q: 'Which feature fundamentally distinguishes a sequential circuit from a combinational circuit?', options: ['Use of NAND gates only', 'Presence of memory elements and a feedback path', 'Absence of a clock signal', 'Output depends solely on present inputs'], answer: 1, explain: 'Sequential circuits include memory elements and feedback so outputs depend on both present inputs and past state.', label: 'AI-generated practice' },
    { id: 'p20', type: 'mcq', difficulty: 'E', q: 'The primary difference between a latch and a flip-flop is that:', options: ['A latch stores 2 bits while a flip-flop stores 1 bit', 'A latch is level-triggered while a flip-flop is edge-triggered', 'A latch uses a clock edge while a flip-flop never uses an enable signal', 'A flip-flop cannot be built from NAND gates'], answer: 1, explain: 'Latches are level-triggered (transparent while enabled); flip-flops are edge-triggered (sample only on rising or falling clock edge).', label: 'AI-generated practice' },
    { id: 'p21', type: 'mcq', difficulty: 'E', q: 'In an active-LOW NAND S\'R\' latch, which input combination is INVALID (forbidden)?', options: ['S\' = 0, R\' = 0', 'S\' = 0, R\' = 1', 'S\' = 1, R\' = 0', 'S\' = 1, R\' = 1'], answer: 0, explain: 'In a NAND S\'R\' latch, S\' = 0, R\' = 0 forces both Q and Q\' to 1 (invalid); S\' = 1, R\' = 1 is Hold.', label: 'AI-generated practice' },
    { id: 'p22', type: 'mcq', difficulty: 'E', q: 'What is the characteristic equation of a JK flip-flop?', options: ['Q(t+1) = JQ + K\'Q\'', 'Q(t+1) = JQ\' + K\'Q', 'Q(t+1) = J\'Q + KQ\'', 'Q(t+1) = J + K\'Q'], answer: 1, explain: 'From the JK characteristic table, Q(t+1) = JQ\' + K\'Q.', label: 'AI-generated practice' },
    { id: 'p23', type: 'mcq', difficulty: 'M', q: 'According to the JK flip-flop excitation table, what inputs (J, K) are required for the transition Q(t) = 1 to Q(t+1) = 0?', options: ['0, X', '1, X', 'X, 1', 'X, 0'], answer: 2, explain: 'To move from 1 → 0, a JK flip-flop can either Reset (0, 1) or Toggle (1, 1), so J = X and K = 1.', label: 'AI-generated practice' },
    { id: 'p24', type: 'mcq', difficulty: 'M', q: 'How can a D flip-flop be converted into a T flip-flop?', options: ['Connect D = T', 'Connect D = T\'', 'Connect D = T ⊕ Q', 'Connect D = T · Q'], answer: 2, explain: 'A D flip-flop obeys Q(t+1) = D, and a T flip-flop requires Q(t+1) = T ⊕ Q, so set D = T ⊕ Q.', label: 'AI-generated practice' },
    { id: 'p25', type: 'mcq', difficulty: 'E', q: 'In a flip-flop IC, the Preset (PR\') and Clear (CLR\') inputs are:', options: ['Synchronous inputs that wait for the next clock edge', 'Asynchronous overriding inputs that set or reset Q immediately', 'Used only in combinational adders', 'Always active-HIGH and tied to J and K'], answer: 1, explain: 'Preset and Clear are asynchronous inputs that force Q = 1 or Q = 0 immediately, overriding the clock and synchronous inputs.', label: 'AI-generated practice' },
    { id: 'p26', type: 'mcq', difficulty: 'M', q: 'The race-around condition occurs in a level-triggered JK flip-flop when:', options: ['J = 0, K = 0 and t_pd > T_high', 'J = 1, K = 0 and t_pd < T_high', 'J = 1, K = 1 and t_pd < T_high', 'J = 1, K = 1 and t_pd > T_high'], answer: 2, explain: 'When J = K = 1 and propagation delay t_pd is smaller than the HIGH clock pulse width T_high, Q toggles repeatedly within one pulse.', label: 'AI-generated practice' },
    { id: 'p27', type: 'mcq', difficulty: 'E', q: 'How does a Master-Slave JK flip-flop eliminate the race-around condition?', options: ['By removing the feedback from Q and Q\'', 'By clocking Master and Slave with inverted clocks so both are never enabled together', 'By forcing J = K = 0 during every clock pulse', 'By increasing the propagation delay of the Master'], answer: 1, explain: 'Master is active on CLK = 1 while Slave is locked; Slave copies Master on CLK = 0 while Master is locked — preventing feedback loops.', label: 'AI-generated practice' },
    { id: 'p28', type: 'mcq', difficulty: 'M', q: 'How many total clock pulses are required to enter an 8-bit word into an 8-bit SISO shift register AND read all 8 bits out serially?', options: ['8', '15', '16', '17'], answer: 1, explain: 'SISO takes n = 8 clocks to load and n − 1 = 7 extra clocks to read out: 2n − 1 = 2(8) − 1 = 15 clocks.', label: 'AI-generated practice' },
    { id: 'p29', type: 'mcq', difficulty: 'E', q: 'Which shift register mode loads and reads an n-bit word in the fewest clock pulses (just 1 clock pulse)?', options: ['SISO', 'SIPO', 'PISO', 'PIPO'], answer: 3, explain: 'Parallel-In Parallel-Out (PIPO) loads all n bits in 1 clock pulse and presents all n outputs immediately.', label: 'AI-generated practice' },
    { id: 'p30', type: 'mcq', difficulty: 'M', q: 'Shifting an unsigned binary number 2 positions to the left in a shift register (without overflow) is equivalent to:', options: ['Dividing by 2', 'Multiplying by 2', 'Multiplying by 4', 'Dividing by 4'], answer: 2, explain: 'Each 1-bit left shift multiplies by 2; 2 left shifts multiply by 2^2 = 4.', label: 'AI-generated practice' },
    { id: 'p31', type: 'mcq', difficulty: 'M', q: 'A 5-flip-flop Johnson (twisted-ring) counter has how many valid states and how many unused states?', options: ['5 valid, 27 unused', '10 valid, 22 unused', '16 valid, 16 unused', '32 valid, 0 unused'], answer: 1, explain: 'An n-FF Johnson counter has 2n = 10 valid states and 2^n − 2n = 32 − 10 = 22 unused states.', label: 'AI-generated practice' },
    { id: 'p32', type: 'mcq', difficulty: 'M', q: 'In a ripple counter built from POSITIVE-edge-triggered JK flip-flops (J = K = 1), connecting Q of each stage to the CLK of the next stage produces:', options: ['An UP counter', 'A DOWN counter', 'A Ring counter', 'A synchronous decade counter'], answer: 1, explain: 'On positive-edge flip-flops, Q → CLK toggles the next stage on 0→1 transitions, which counts DOWN (Q\' → CLK counts UP).', label: 'AI-generated practice' },
    { id: 'p33', type: 'mcq', difficulty: 'H', q: 'A 4-bit asynchronous (ripple) counter uses flip-flops with t_pd = 20 ns each. What is its maximum reliable clock frequency f_max?', options: ['50 MHz', '25 MHz', '12.5 MHz', '10 MHz'], answer: 2, explain: 'Total ripple delay = n × t_pd = 4 × 20 ns = 80 ns. f_max = 1 / (80 × 10^-9 s) = 12.5 MHz.', label: 'AI-generated practice' },
    { id: 'p34', type: 'mcq', difficulty: 'E', q: 'What is the minimum number of flip-flops required to construct a Mod-10 (decade / BCD) counter?', options: ['3', '4', '5', '10'], answer: 1, explain: 'n = ceil(log2 10) = 4 flip-flops (since 2^3 = 8 < 10 ≤ 16 = 2^4), leaving 6 unused states.', label: 'AI-generated practice' },
    { id: 'p35', type: 'mcq', difficulty: 'M', q: 'In a 4-bit ripple decade (Mod-10) counter (Q3 Q2 Q1 Q0), which two outputs are fed to a 2-input NAND gate connected to active-LOW CLR\' to reset the counter on state 10?', options: ['Q3 and Q0', 'Q3 and Q1', 'Q3 and Q2', 'Q2 and Q1'], answer: 1, explain: 'Decimal 10 is 1010_2 (Q3 = 1, Q1 = 1); this is the first count where both Q3 and Q1 are HIGH, so NAND(Q3, Q1) clears the counter to 0000.', label: 'AI-generated practice' },
    { id: 'p36', type: 'mcq', difficulty: 'H', q: 'A 24 MHz clock is applied to a cascade of a Mod-3 counter, a Mod-4 counter and a Mod-5 counter. What is the final output frequency?', options: ['2 MHz', '1.2 MHz', '400 kHz', '200 kHz'], answer: 2, explain: 'Combined modulus = 3 × 4 × 5 = 60. Output frequency = 24 MHz / 60 = 0.4 MHz = 400 kHz.', label: 'AI-generated practice' }
  ],
  flashcards: [
    { q: 'Which 4-bit patterns are invalid in 8421 BCD?', a: '1010, 1011, 1100, 1101, 1110 and 1111 (decimal 10 through 15 — 6 unused states).' },
    { q: 'When do you add +6 (0110) during BCD addition?', a: 'Whenever the 4-bit binary sum > 9 (1001) OR Carry_out = 1.' },
    { q: 'Why is Excess-3 called a self-complementing code?', a: 'Taking the bitwise 1’s complement of any Excess-3 digit produces the Excess-3 code of its 9’s complement (9 − d).' },
    { q: 'Rules for Binary → Gray and Gray → Binary conversion?', a: 'Keep MSB identical; Binary→Gray: G_i = B_{i+1} ⊕ B_i; Gray→Binary: B_i = B_{i+1} ⊕ G_i.' },
    { q: 'Bit width and key decimal anchors of standard ASCII?', a: '7-bit (128 chars): Space = 32, \'0\' = 48, \'A\' = 65, \'a\' = 97 (case difference = 32).' },
    { q: 'Contrast EBCDIC, ISCII and UTF-8.', a: 'EBCDIC: 8-bit IBM mainframe code. ISCII: 8-bit BIS code for 10 Indian scripts. UTF-8: variable 1–4 B Unicode, ASCII-compatible.' },
    { q: 'Error detection and correction limits for minimum Hamming distance d_min?', a: 'Detects up to (d_min − 1) errors; corrects up to floor((d_min − 1) / 2) errors.' },
    { q: 'Hamming code parity-bit formula and parity bit positions?', a: '2^r ≥ m + r + 1; parity bits occupy power-of-2 positions: 1, 2, 4, 8, 16, …' },
    { q: 'How does Hamming syndrome decoding locate a single-bit error?', a: 'Recompute check bits C1, C2, C4…; the binary value (C4 C2 C1)_2 directly gives the corrupted bit position (0 = no error).' },
    { q: 'Invalid input states of NOR SR latch vs NAND S\'R\' latch?', a: 'NOR SR latch: S = 1, R = 1 is invalid (0, 0 is Hold). NAND S\'R\' latch: S\' = 0, R\' = 0 is invalid (1, 1 is Hold).' },
    { q: 'Characteristic equations of SR, JK, D and T flip-flops?', a: 'SR: S + R\'Q (SR=0); JK: JQ\' + K\'Q; D: D; T: T ⊕ Q.' },
    { q: 'JK flip-flop excitation table for 0→0, 0→1, 1→0, 1→1?', a: '0→0: (0, X); 0→1: (1, X); 1→0: (X, 1); 1→1: (X, 0).' },
    { q: 'When does the race-around condition occur, and how is it fixed?', a: 'In a level-triggered JK flip-flop when J = K = 1 and t_pd < T_high; eliminated by Master-Slave JK or edge-triggered flip-flops.' },
    { q: 'Total clock pulses (load + read) for n-bit SISO, SIPO, PISO and PIPO?', a: 'SISO: 2n − 1; SIPO: n; PISO: n; PIPO: 1.' },
    { q: 'Modulus and unused states of Ring vs Johnson counter with n flip-flops?', a: 'Ring (Q→D): Mod-n, unused 2^n − n. Johnson (Q\'→D): Mod-2n, unused 2^n − 2n.' },
    { q: 'Negative-edge vs positive-edge ripple UP counter wiring?', a: 'Negative-edge: Q → next CLK gives UP. Positive-edge: Q\' → next CLK gives UP.' },
    { q: 'Maximum clock frequency f_max of an n-bit ripple vs synchronous counter?', a: 'Ripple: f_max = 1 / (n × t_pd). Synchronous: f_max = 1 / (t_pd + t_comb).' },
    { q: 'Minimum flip-flops for Mod-N and overall modulus of cascaded Mod-M and Mod-N?', a: 'n = ceil(log2 N) flip-flops; cascaded modulus = M × N; f_out = f_in / (M × N).' }
  ]
});
})();
