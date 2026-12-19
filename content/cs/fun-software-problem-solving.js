/* FULL CHAPTER — Software, Office Tools, Digital India IT Applications and Computational Thinking:
   software taxonomy (system software: OS, device drivers, firmware, language translators; application software;
   utility software; middleware); language translators & execution pipeline (compiler, interpreter, assembler,
   preprocessor, linker, loader) and 5 generations of programming languages (1GL to 5GL); software licensing and
   distribution (open source, proprietary, freeware, shareware, public domain; GPL, MIT, Apache licences);
   word processing & presentation tools (formatting, styles, mail merge, headers/footers, macros, slide layouts,
   transitions vs animations, essential shortcuts); spreadsheets (relative, absolute and mixed cell references,
   formulas and functions SUM/AVERAGE/COUNT/COUNTA/COUNTIF/IF/MIN/MAX/VLOOKUP, charts, pivot tables, macros);
   IT in governance & daily life in India (G2C, G2B, G2G, G2E, Digital India, DigiLocker, UPI, Aadhaar/AePS,
   UMANG, GeM, SWAYAM, DIKSHA); master computer abbreviations & full forms; computational thinking & problem
   solving (NCERT Class 11: 4 steps of problem solving, decomposition, pattern recognition, abstraction,
   algorithm design); algorithms, flowcharts & pseudocode (standard symbols, dry-run trace tables, verifying
   and comparing algorithms); types of programming errors & debugging (syntax, logical, run-time) plus exam
   facts and revision strategy.
   Covers syllabus chapters FUN.4, FUN.5 and FUN.6 (Bihar STET Paper II and BPSC TRE Computer Science).
   Written for Bihar Exam Academy 2027 (original explanations). Practice questions are AI-generated (labelled). */
(function () {
var S = 'font-family:var(--sans)';
function t(x, y, s, o) { o = o || {}; return '<text x="' + x + '" y="' + y + '" font-size="' + (o.size || 13) + '"' + (o.anchor ? ' text-anchor="' + o.anchor + '"' : '') + (o.bold ? ' font-weight="700"' : '') + (o.mono ? ' font-family="var(--mono)"' : '') + ' fill="' + (o.fill || 'var(--ink)') + '">' + s + '</text>'; }
function rect(x, y, w, h, fill, rx, stroke) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (rx == null ? 4 : rx) + '" fill="' + fill + '" stroke="' + (stroke || 'var(--line)') + '"/>'; }
function line(x1, y1, x2, y2, col, w, dash) { return '<path d="M' + x1 + ',' + y1 + ' L' + x2 + ',' + y2 + '" stroke="' + (col || 'var(--ink2)') + '" stroke-width="' + (w || 1.4) + '" fill="none"' + (dash ? ' stroke-dasharray="5 4"' : '') + '/>'; }
function circ(cx, cy, r, fill, stroke) { return '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="' + (fill || 'var(--surface)') + '" stroke="' + (stroke || 'var(--ink2)') + '" stroke-width="1.6"/>'; }
function head(x1, y1, x2, y2, col) { var a = Math.atan2(y2 - y1, x2 - x1), h = 7; return '<path d="M' + x2 + ',' + y2 + ' L' + (x2 - h * Math.cos(a - 0.4)).toFixed(1) + ',' + (y2 - h * Math.sin(a - 0.4)).toFixed(1) + ' L' + (x2 - h * Math.cos(a + 0.4)).toFixed(1) + ',' + (y2 - h * Math.sin(a + 0.4)).toFixed(1) + ' Z" fill="' + (col || 'var(--ink2)') + '"/>'; }
function arrow(x1, y1, x2, y2, col, dash) { return line(x1, y1, x2, y2, col, col ? 2 : 1.4, dash) + head(x1, y1, x2, y2, col); }
function diamond(cx, cy, rx, ry, fill, stroke) { return '<polygon points="' + cx + ',' + (cy - ry) + ' ' + (cx + rx) + ',' + cy + ' ' + cx + ',' + (cy + ry) + ' ' + (cx - rx) + ',' + cy + '" fill="' + fill + '" stroke="' + (stroke || 'var(--line)') + '" stroke-width="1.5"/>'; }
function para(x, y, w, h, sk, fill, stroke) { return '<polygon points="' + (x + sk) + ',' + y + ' ' + (x + w) + ',' + y + ' ' + (x + w - sk) + ',' + (y + h) + ' ' + x + ',' + (y + h) + '" fill="' + fill + '" stroke="' + (stroke || 'var(--line)') + '" stroke-width="1.5"/>'; }
var HI = 'var(--accent-soft, #fde8c8)', DIM = 'var(--surface2, #eef0f3)', OK = 'var(--ok-soft, #d8f0dc)', ACC = 'var(--accent, #c2410c)';

/* SVG 1: Software Layers Stack */
var layersSvg = (function () {
  var o = '<svg viewBox="0 0 680 310" role="img" aria-label="Layered software architecture stack from bottom to top: Hardware, Firmware and BIOS, Operating System and Device Drivers, Utilities, Language Translators and Middleware, Application Software, and End User." style="' + S + ';max-width:680px;width:100%">';
  o += t(340, 22, 'Computer System Software Stack (User to Hardware)', { anchor: 'middle', size: 15, bold: true });
  var layers = [
    [40, 'End User', 'Interacts through GUI / CLI / Touch / Voice', 'var(--surface)', 'var(--ink2)'],
    [82, 'Application Software', 'Word, Excel, Browsers, Tally, Media Players, Custom ERP', HI, ACC],
    [124, 'Utilities, Translators & Middleware', 'Antivirus, Defragmenter, Compilers, API Gateways, MOM', OK, 'var(--ink2)'],
    [166, 'Operating System & Device Drivers', 'Windows, Linux, macOS, Android + Printer/GPU/NIC Drivers', HI, ACC],
    [208, 'Firmware (BIOS / UEFI)', 'Permanent boot code stored in ROM / Flash on motherboard', DIM, 'var(--ink2)'],
    [250, 'Physical Hardware', 'CPU, RAM, SSD, Motherboard, I/O Devices', DIM, 'var(--ink2)']
  ];
  layers.forEach(function (L, idx) {
    o += rect(80, L[0], 520, 34, L[3], 6, L[4]);
    o += t(96, L[0] + 21, L[1], { size: 12.5, bold: true });
    o += t(586, L[0] + 21, L[2], { anchor: 'end', size: 11, fill: 'var(--ink2)' });
    if (idx < layers.length - 1) {
      o += arrow(60, L[0] + 22, 60, L[0] + 44, ACC);
      o += arrow(620, L[0] + 44, 620, L[0] + 22, 'var(--ink2)');
    }
  });
  o += t(34, 168, 'Requests', { anchor: 'middle', size: 10, bold: true, fill: ACC });
  o += t(652, 168, 'Results', { anchor: 'middle', size: 10, bold: true, fill: 'var(--ink2)' });
  o += t(340, 300, 'System Software (Firmware + OS + Drivers + Translators + Utilities) shields Applications from raw hardware.', { anchor: 'middle', size: 11, fill: 'var(--ink2)' });
  return o + '</svg>';
})();

/* SVG 2: Compiler vs Interpreter & Execution Pipeline */
var translatorSvg = (function () {
  var o = '<svg viewBox="0 0 680 275" role="img" aria-label="Comparison of Compiler execution pipeline (Source Code to Compiler to Object Code to Linker to Executable to Loader to RAM) versus Interpreter pipeline (Source Code translated and executed line by line)." style="' + S + ';max-width:680px;width:100%">';
  o += t(340, 22, 'Compilation + Linking + Loading Pipeline vs Interpretation', { anchor: 'middle', size: 14, bold: true });
  /* Compiler row */
  o += rect(14, 38, 652, 108, 'var(--surface)', 8);
  o += t(28, 58, 'A. Compiler Pipeline (C, C++, Rust, Go) — Translates entire program first', { size: 12, bold: true, fill: ACC });
  var cSteps = [
    [26, 'Source Code', '.c / .cpp', DIM],
    [134, 'Compiler', 'Checks all syntax', HI],
    [242, 'Object Code', '.obj / .o', DIM],
    [350, 'Linker', '+ Libraries', OK],
    [458, 'Executable', '.exe / ELF', HI],
    [566, 'Loader', 'Into RAM', OK]
  ];
  cSteps.forEach(function (st, i) {
    o += rect(st[0], 72, 88, 56, st[3], 6);
    o += t(st[0] + 44, 96, st[1], { anchor: 'middle', size: 11, bold: true });
    o += t(st[0] + 44, 114, st[2], { anchor: 'middle', size: 10, fill: 'var(--ink2)' });
    if (i < cSteps.length - 1) o += arrow(st[0] + 88, 100, st[0] + 108, 100, ACC);
  });
  /* Interpreter row */
  o += rect(14, 160, 652, 100, 'var(--surface)', 8);
  o += t(28, 180, 'B. Interpreter Flow (Python*, Ruby, Shell) — Translates & runs one statement at a time', { size: 12, bold: true, fill: 'var(--ink)' });
  o += rect(34, 194, 130, 50, DIM, 6) + t(99, 217, 'Source Code', { anchor: 'middle', size: 11.5, bold: true }) + t(99, 233, 'Line 1, 2, 3...', { anchor: 'middle', size: 10, fill: 'var(--ink2)' });
  o += arrow(164, 219, 214, 219, ACC);
  o += rect(214, 194, 176, 50, HI, 6, ACC) + t(302, 216, 'Interpreter', { anchor: 'middle', size: 12, bold: true }) + t(302, 233, 'Read → Translate → Execute', { anchor: 'middle', size: 10, fill: 'var(--ink2)' });
  o += arrow(390, 219, 440, 219, ACC);
  o += rect(440, 194, 198, 50, OK, 6) + t(539, 216, 'Immediate Output / Error', { anchor: 'middle', size: 11.5, bold: true }) + t(539, 233, 'Stops at first syntax/runtime error', { anchor: 'middle', size: 10, fill: 'var(--ink2)' });
  return o + '</svg>';
})();

/* SVG 3: Spreadsheet Relative vs Absolute vs Mixed Reference Grid */
var sheetRefSvg = (function () {
  var o = '<svg viewBox="0 0 680 265" role="img" aria-label="Spreadsheet grid illustrating how Relative (A1), Absolute ($A$1), and Mixed ($A1 and A$1) cell references change when copied from cell C2 to D3." style="' + S + ';max-width:680px;width:100%">';
  o += t(340, 22, 'Spreadsheet Reference Copying: Shift = +1 Column, +1 Row (C2 → D3)', { anchor: 'middle', size: 14, bold: true });
  /* Left mini sheet */
  o += rect(18, 38, 250, 206, 'var(--surface)', 8);
  o += t(143, 58, 'Worksheet Grid (Tax Rate in $E$1 = 10%)', { anchor: 'middle', size: 11.5, bold: true });
  var cols = ['', 'A', 'B', 'C', 'D'];
  cols.forEach(function (c, i) {
    var x = 28 + i * 46;
    o += rect(x, 68, 46, 26, DIM, 2) + t(x + 23, 85, c, { anchor: 'middle', size: 11, bold: true });
  });
  var grid = [
    ['1', 'Item', 'Price', 'Tax', 'New'],
    ['2', 'Pen', '100', 'C2*', ''],
    ['3', 'Book', '200', '', 'D3*'],
    ['4', 'Bag', '500', '', '']
  ];
  grid.forEach(function (row, r) {
    var y = 94 + r * 34;
    row.forEach(function (val, c) {
      var x = 28 + c * 46;
      var fill = c === 0 ? DIM : (r === 1 && c === 3) ? HI : (r === 2 && c === 4) ? OK : 'var(--surface)';
      o += rect(x, y, 46, 34, fill, 2) + t(x + 23, y + 21, val, { anchor: 'middle', size: 11, bold: c === 0 || (r === 1 && c === 3) || (r === 2 && c === 4) });
    });
  });
  o += arrow(189, 145, 225, 174, ACC);
  /* Right comparison table */
  o += rect(286, 38, 376, 206, 'var(--surface)', 8);
  o += t(474, 58, 'How Each Reference Type Transforms (C2 → D3)', { anchor: 'middle', size: 11.5, bold: true });
  var rows = [
    ['Type', 'In C2', 'Copied to D3', 'What locks?'],
    ['Relative', '=B2*E1', '=C3*F2', 'Nothing locked'],
    ['Absolute', '=B2*$E$1', '=C3*$E$1', 'Col E & Row 1'],
    ['Mixed (Col)', '=$B2*E1', '=$B3*F2', 'Col B locked'],
    ['Mixed (Row)', '=B$2*E1', '=C$2*F2', 'Row 2 locked']
  ];
  var xs = [296, 388, 478, 566], ws = [92, 90, 88, 86];
  rows.forEach(function (r, idx) {
    var y = 68 + idx * 33;
    r.forEach(function (cell, j) {
      var fill = idx === 0 ? DIM : (idx === 2 ? OK : idx === 1 ? HI : 'var(--surface)');
      o += rect(xs[j], y, ws[j], 33, fill, 2);
      o += t(xs[j] + ws[j] / 2, y + 21, cell, { anchor: 'middle', size: 10.5, bold: idx === 0 || j === 0, mono: idx > 0 && (j === 1 || j === 2) });
    });
  });
  o += t(340, 258, 'Rule: A dollar sign ($) freezes ONLY the letter or number immediately following it.', { anchor: 'middle', size: 11, fill: 'var(--ink2)' });
  return o + '</svg>';
})();

/* SVG 4: Computational Thinking 4 Pillars */
var ctPillarsSvg = (function () {
  var o = '<svg viewBox="0 0 680 250" role="img" aria-label="The four pillars of Computational Thinking supporting Problem Solving: Decomposition, Pattern Recognition, Abstraction, and Algorithm Design." style="' + S + ';max-width:680px;width:100%">';
  o += rect(60, 14, 560, 42, HI, 8, ACC);
  o += t(340, 34, 'COMPUTATIONAL THINKING (NCERT Class 11)', { anchor: 'middle', size: 13.5, bold: true });
  o += t(340, 50, 'Formulating a complex problem so a computer (or human) can solve it systematically', { anchor: 'middle', size: 10.5, fill: 'var(--ink2)' });
  var pillars = [
    ['1. Decomposition', 'Break big problem', 'into smaller parts', 'e.g. Fee, Marks, Rank', DIM],
    ['2. Pattern Recog.', 'Spot similarities', '& repeating trends', 'e.g. Same grade rule', OK],
    ['3. Abstraction', 'Keep key details,', 'hide the noise', 'e.g. Roll + % only', HI],
    ['4. Algorithm', 'Write exact step-', 'by-step solution', 'e.g. Flowchart / Code', OK]
  ];
  pillars.forEach(function (p, i) {
    var x = 20 + i * 164;
    o += arrow(x + 76, 56, x + 76, 78, ACC);
    o += rect(x, 78, 152, 114, p[4], 8);
    o += t(x + 76, 102, p[0], { anchor: 'middle', size: 12, bold: true });
    o += t(x + 76, 128, p[1], { anchor: 'middle', size: 11 });
    o += t(x + 76, 145, p[2], { anchor: 'middle', size: 11 });
    o += t(x + 76, 174, p[3], { anchor: 'middle', size: 10, fill: 'var(--ink2)' });
  });
  o += rect(60, 206, 560, 32, DIM, 6);
  o += t(340, 226, '4-Step Problem Solving Cycle:  1. Analyse  →  2. Design Algorithm  →  3. Code  →  4. Test & Debug', { anchor: 'middle', size: 11.5, bold: true, fill: ACC });
  return o + '</svg>';
})();

/* SVG 5: Flowchart Standard Symbols & Worked Example */
var flowchartSvg = (function () {
  var o = '<svg viewBox="0 0 680 315" role="img" aria-label="Left: standard ANSI flowchart symbols (Oval Terminator, Parallelogram Input/Output, Rectangle Process, Diamond Decision, Arrow Flowline). Right: worked flowchart checking whether an integer N is Even or Odd." style="' + S + ';max-width:680px;width:100%">';
  /* Left panel: Symbols */
  o += rect(12, 12, 310, 290, 'var(--surface)', 8);
  o += t(167, 34, 'Standard Flowchart Symbols', { anchor: 'middle', size: 13, bold: true });
  /* Oval */
  o += rect(34, 48, 96, 30, OK, 15, ACC) + t(82, 67, 'Start / Stop', { anchor: 'middle', size: 10.5, bold: true });
  o += t(144, 62, 'Terminator (Oval)', { size: 11.5, bold: true }) + t(144, 76, 'Marks start or end', { size: 10, fill: 'var(--ink2)' });
  /* Parallelogram */
  o += para(32, 94, 100, 30, 14, HI, ACC) + t(82, 113, 'Input / Output', { anchor: 'middle', size: 10, bold: true });
  o += t(144, 108, 'Input / Output (Parallelogram)', { size: 11.5, bold: true }) + t(144, 122, 'Read data or print result', { size: 10, fill: 'var(--ink2)' });
  /* Rectangle */
  o += rect(34, 140, 96, 30, DIM, 2, 'var(--ink2)') + t(82, 159, 'x = a + b', { anchor: 'middle', size: 10.5, bold: true, mono: true });
  o += t(144, 154, 'Process (Rectangle)', { size: 11.5, bold: true }) + t(144, 168, 'Calculation or assignment', { size: 10, fill: 'var(--ink2)' });
  /* Diamond */
  o += diamond(82, 206, 48, 22, HI, ACC) + t(82, 210, 'N > 0?', { anchor: 'middle', size: 10, bold: true });
  o += t(144, 204, 'Decision (Diamond)', { size: 11.5, bold: true }) + t(144, 218, 'Yes / No branch condition', { size: 10, fill: 'var(--ink2)' });
  /* Arrow & Connector */
  o += arrow(36, 260, 88, 260, ACC) + circ(114, 260, 12, DIM, 'var(--ink2)') + t(114, 264, 'A', { anchor: 'middle', size: 10, bold: true });
  o += t(144, 256, 'Flowline & Connector', { size: 11.5, bold: true }) + t(144, 270, 'Execution order & page link', { size: 10, fill: 'var(--ink2)' });
  /* Right panel: Even/Odd Example */
  o += rect(338, 12, 330, 290, 'var(--surface)', 8);
  o += t(503, 34, 'Example: Check Even or Odd', { anchor: 'middle', size: 13, bold: true });
  o += rect(458, 44, 90, 26, OK, 13, ACC) + t(503, 61, 'START', { anchor: 'middle', size: 10.5, bold: true });
  o += arrow(503, 70, 503, 86, ACC);
  o += para(448, 86, 110, 28, 12, HI, ACC) + t(503, 104, 'INPUT N', { anchor: 'middle', size: 10.5, bold: true });
  o += arrow(503, 114, 503, 130, ACC);
  o += rect(446, 130, 114, 26, DIM, 2) + t(503, 147, 'R = N mod 2', { anchor: 'middle', size: 10.5, bold: true, mono: true });
  o += arrow(503, 156, 503, 172, ACC);
  o += diamond(503, 194, 52, 22, HI, ACC) + t(503, 198, 'R == 0?', { anchor: 'middle', size: 10.5, bold: true });
  /* Yes branch */
  o += line(451, 194, 405, 194, ACC, 1.6) + arrow(405, 194, 405, 222, ACC);
  o += t(428, 188, 'Yes', { anchor: 'middle', size: 10, bold: true, fill: ACC });
  o += para(352, 222, 106, 26, 10, OK, 'var(--ink2)') + t(405, 239, 'PRINT "Even"', { anchor: 'middle', size: 10, bold: true });
  /* No branch */
  o += line(555, 194, 601, 194, 'var(--ink2)', 1.6) + arrow(601, 194, 601, 222, 'var(--ink2)');
  o += t(578, 188, 'No', { anchor: 'middle', size: 10, bold: true });
  o += para(548, 222, 106, 26, 10, DIM, 'var(--ink2)') + t(601, 239, 'PRINT "Odd"', { anchor: 'middle', size: 10, bold: true });
  /* Merge to STOP */
  o += line(405, 248, 405, 279, 'var(--ink2)', 1.4) + arrow(405, 279, 458, 279, 'var(--ink2)');
  o += line(601, 248, 601, 279, 'var(--ink2)', 1.4) + arrow(601, 279, 548, 279, 'var(--ink2)');
  o += rect(458, 266, 90, 26, OK, 13, ACC) + t(503, 283, 'STOP', { anchor: 'middle', size: 10.5, bold: true });
  return o + '</svg>';
})();

BEA.reg.lesson({
  id: 'cs-fun-software-problem-solving',
  title: 'Software, Office Tools, Digital India IT Applications and Computational Thinking',
  kind: 'full',
  verifiedNote: 'All concepts follow NCERT Class 11 Computer Science (Chapters 1 & 4), NCERT Class 11 Informatics Practices, P.K. Sinha (Computer Fundamentals), and official MeitY, NPCI, UIDAI, GNU and OSI documentation. Every spreadsheet formula copy, function evaluation, and flowchart dry-run trace table has been independently verified step-by-step. Practice questions are AI-generated (labelled).',
  intro: {
    about: 'A complete, exam-ready chapter uniting three core foundations of Bihar STET Paper II and BPSC TRE Computer Science: FUN.4 (Software taxonomy, language translators, linker/loader, 5 language generations, and software licensing), FUN.5 (Word processors, presentation software, spreadsheets with cell-referencing and formula numericals, Digital India e-governance platforms, and master computer abbreviations), and FUN.6 (NCERT Class 11 Computational Thinking, problem-solving steps, algorithms, flowcharts, pseudocode, dry-run trace tables, and programming error types).',
    why: 'Together, FUN.4, FUN.5 and FUN.6 account for a steady, high-accuracy slice of every Bihar STET Paper II and BPSC TRE Higher Secondary CS paper. Examiners repeatedly ask direct conceptual and applied questions on compiler vs interpreter, linker vs loader, GPL vs MIT licensing, Excel absolute/relative/mixed references (`$A$1` vs `A1`), `COUNT` vs `COUNTA`, DigiLocker/UPI/AePS/UMANG/GeM, standard flowchart symbols, dry-run tracing, and syntax vs logical vs run-time errors.',
    outcomes: [
      'Classify any software component accurately into System software (OS, drivers, firmware, translators), Application software, Utility software, or Middleware.',
      'Compare Assembler, Compiler and Interpreter, trace the complete compilation–linking–loading pipeline, and identify all five generations of programming languages (1GL to 5GL).',
      'Distinguish Open Source, Proprietary, Freeware, Shareware and Public Domain software, and contrast GPL (copyleft), MIT and Apache 2.0 licences.',
      'Master Word Processing (styles, Mail Merge, macros), Presentations (transitions vs animations, Slide Master), and essential keyboard shortcuts.',
      'Solve spreadsheet numericals involving Relative (`A1`), Absolute (`$A$1`) and Mixed (`$A1`/`A$1`) references, `SUM`, `AVERAGE`, `COUNT`, `COUNTA`, `COUNTIF`, `IF`, `MIN`, `MAX`, `VLOOKUP`, charts and Pivot Tables.',
      'Map Indian e-governance models (G2C, G2B, G2G, G2E) and platforms (Digital India, DigiLocker, UPI, Aadhaar/AePS, UMANG, GeM, SWAYAM, DIKSHA) and recall master computer abbreviations.',
      'Apply the 4 steps of problem solving and the 4 pillars of Computational Thinking (Decomposition, Pattern Recognition, Abstraction, Algorithm Design), trace flowcharts/pseudocode with dry-run tables, and classify Syntax, Logical and Run-time errors.'
    ],
    prereq: [
      'FUN.1–FUN.3 Computer hardware basics (CPU, RAM, ROM, secondary storage, I/O devices)',
      'Basic binary representation and simple arithmetic (modulo, averages, percentages)'
    ]
  },
  topics: [
    {
      id: 't1',
      title: '1. Software taxonomy: System software, Application software, Utilities and Middleware',
      level: 1,
      blocks: [
        { t: 'p', text: 'A computer’s physical components — the CPU, RAM, motherboard, keyboard and SSD — are called **hardware**. Hardware by itself is inert silicon and copper; it cannot even display a blinking cursor without instructions. **Software** is a structured collection of computer programs, libraries and associated documentation that directs hardware to perform specific tasks. In NCERT Class 11 Computer Science (Chapter 1), software is broadly organised into **System Software** (which operates and manages the computer itself) and **Application Software** (which performs tasks directly for end users), with **Utility Software** and **Middleware** playing specialised supporting roles.' },
        { t: 'svg', svg: layersSvg, title: 'Layered architecture of computer software', caption: 'Each layer hides the complexity of the layers below it, allowing application programmers to write code without knowing exact hardware register addresses.' },
        { t: 'callout', kind: 'analogy', title: 'The symphony orchestra analogy', text: 'Think of **hardware** as the musical instruments (violins, drums, flutes). The **Operating System** is the conductor who schedules who plays when and manages the stage. **Device drivers** are the individual musicians who know how to hold and play each specific instrument. **Utilities** are the tuners and repair technicians who keep instruments clean and in tune. **Application software** is the musical score (a raga or film song) that the audience actually came to hear.' },
        { t: 'h', text: '1.1 System Software: the engine beneath the hood' },
        { t: 'p', text: '**System software** provides the core platform on which all other software runs. It communicates directly with hardware, allocates memory and CPU time, manages files, and exposes safe, uniform interfaces to higher layers. There are four key categories of system software tested in every CS exam:' },
        { t: 'list', items: [
          '**Operating System (OS):** The master resource manager and interface between user and hardware. It manages processes (CPU scheduling), primary memory (RAM allocation and virtual memory), secondary storage (file systems), I/O devices, security and networking. Classic examples: **Microsoft Windows**, **Linux** (Ubuntu, Fedora, BOSS), **macOS**, **Android**, **iOS**, and **UNIX**.',
          '**Device Drivers:** Small, hardware-specific system programs that translate generic OS commands (such as *Print this page* or *Draw a pixel*) into exact electrical or register-level instructions understood by a particular device model (HP LaserJet printer, NVIDIA GPU, Realtek Wi-Fi adapter). Without the right driver, the OS cannot control the hardware, even when the hardware is physically plugged in.',
          '**Firmware:** Low-level, permanent (or semi-permanent) software etched directly into non-volatile memory chips (**ROM**, **PROM**, **EPROM**, or **Flash EEPROM**) on hardware devices. The most famous example is **BIOS** (Basic Input/Output System) or modern **UEFI** (Unified Extensible Firmware Interface) stored on the motherboard, which runs the **POST** (Power-On Self-Test) at startup and invokes the bootloader to load the OS into RAM. Routers, washing machines, smart TVs and SSD controllers also run embedded firmware.',
          '**Language Translators (System Utilities for Programming):** Programs such as **Assemblers**, **Compilers** and **Interpreters** that convert human-readable assembly or high-level source code into binary machine code (`0`s and `1`s) that the CPU can execute directly (covered in full detail in Topic 2).'
        ] },
        { t: 'h', text: '1.2 Application Software: tools built for user goals' },
        { t: 'p', text: '**Application software** sits on top of the operating system and helps users accomplish real-world tasks — writing a letter, calculating exam results, editing a photo, booking a train ticket or managing hospital records. Application software is classified into two major groups:' },
        { t: 'list', items: [
          '**General-Purpose Application Software (Packaged / Off-the-Shelf):** Built for broad, everyday tasks used across millions of homes and offices. Examples include **Word Processors** (MS Word, LibreOffice Writer, Google Docs), **Spreadsheets** (MS Excel, LibreOffice Calc), **Presentation Tools** (MS PowerPoint, LibreOffice Impress), **Web Browsers** (Chrome, Firefox, Edge), **DBMS** (MySQL, Oracle, MS Access), and **Graphics/Media tools** (GIMP, Adobe Photoshop, VLC Media Player).',
          '**Customised / Bespoke (Special-Purpose) Application Software:** Designed specifically to match the exact workflow of one organisation or domain. Examples include **Indian Railways PRS (Passenger Reservation System)**, **core banking software** (Finacle), **school attendance and fee portals**, **hospital management systems**, **TallyPrime** for Indian GST accounting, and **inventory/payroll software** built for a state government department.'
        ] },
        { t: 'h', text: '1.3 Utility Software: maintenance and housekeeping' },
        { t: 'p', text: '**Utility software** (often grouped under system software in NCERT because it assists the OS in maintaining the computer) performs focused housekeeping, diagnostic, optimisation and protection tasks. While an OS can boot without extra utilities, utilities keep a system healthy, fast and secure:' },
        { t: 'table', title: 'Core Utility Software Types and Their Exact Roles', head: ['Utility Type', 'Primary Function', 'Concrete Examples'], rows: [
          ['Antivirus / Anti-malware', 'Scans memory, files and downloads to detect, quarantine and remove viruses, worms, trojans and ransomware.', 'Windows Defender, Quick Heal, Kaspersky, ClamAV'],
          ['File Compression / Archiving', 'Reduces file size using lossless algorithms (ZIP, RAR, 7z, GZIP) to save disk space and speed up transfers.', '7-Zip, WinRAR, WinZip, gzip/tar'],
          ['Disk Defragmenter', 'Reorganises scattered (fragmented) file blocks on a magnetic **HDD** into contiguous sectors so read/write heads seek faster. *(Not needed on SSDs — wears out flash cells!)*', 'Windows Optimize Drives, Defraggler'],
          ['Disk Cleanup / Partitioning', 'Removes temporary files, cache and Recycle Bin leftovers; creates, resizes or formats disk partitions.', 'Windows Disk Cleanup, GParted, Disk Management'],
          ['Backup & Recovery', 'Creates scheduled copies of critical data onto external drives or cloud storage to recover after hardware failure or ransomware.', 'Windows Backup, Time Machine, rsync, Bacula'],
          ['Encryption / Password Tools', 'Scrambles files or entire disks using cryptographic keys so stolen hardware cannot be read.', 'BitLocker, VeraCrypt, GPG']
        ] },
        { t: 'h', text: '1.4 Middleware: the invisible glue in distributed systems' },
        { t: 'p', text: 'In modern multi-tier and cloud computing, **middleware** is software that sits *between* the operating system/network layer and distributed application components, enabling separate applications — often written in different languages and running on different operating systems — to communicate, exchange data and share transactions reliably. Examples include **Database Middleware** (**ODBC** and **JDBC** drivers that let a Java or Python app talk to Oracle, PostgreSQL or MySQL uniformly), **Message-Oriented Middleware (MOM)** such as **Apache Kafka** and **RabbitMQ** (which pass asynchronous messages between microservices), **Application Servers** (Apache Tomcat, JBoss), **Object Request Brokers (CORBA)**, and **API Gateways**. Think of middleware as the plumbing and translator connecting independent apps across a network.' },
        { t: 'table', title: 'System Software vs Application Software vs Utility Software', head: ['Dimension', 'System Software', 'Application Software', 'Utility Software'], rows: [
          ['Primary goal', 'Manage hardware and provide a platform for other programs', 'Solve specific end-user or business tasks', 'Maintain, optimise, diagnose and protect the system'],
          ['Necessity to boot/run', 'Essential — computer cannot operate without OS/firmware', 'Optional — computer boots fine without Word or games', 'Helpful — some bundled with OS, others installed separately'],
          ['Hardware dependency', 'High (often tied to CPU architecture and devices)', 'Low (runs through OS APIs)', 'Medium (interacts closely with file system, disk or registry)'],
          ['Examples', 'Linux, Windows, BIOS, Printer Driver, GCC Compiler', 'MS Word, Excel, Chrome, Tally, VLC, IRCTC app', '7-Zip, Antivirus, Disk Defragmenter, Backup tools']
        ] },
        { t: 'callout', kind: 'trap', title: 'Exam Trap: Where do Firmware and Utilities belong?', text: 'Two classic MCQs trip up students: (1) **Firmware** is *software* stored permanently inside *hardware* (ROM/Flash) — it is **NOT** pure hardware and **NOT** application software. (2) **Disk Defragmenter** speeds up **HDDs** (mechanical spinning disks), whereas running traditional defragmentation on an **SSD** is unnecessary and reduces flash lifespan (SSDs use **TRIM** instead). (3) In NCERT classification, **System Utilities** and **Device Drivers** are subcategories of **System Software**.' },
        { t: 'example', n: '1.1', level: 1, title: 'Classifying six real-world software items', problem: 'Classify each of the following as Operating System, Device Driver, Firmware, Utility Software, Application Software, or Middleware: (a) UEFI BIOS, (b) 7-Zip, (c) JDBC driver, (d) LibreOffice Calc, (e) Canon printer driver, (f) Ubuntu Linux.', recognise: 'Match each item to its layer in the software stack: hardware-embedded boot code = Firmware; hardware-specific translator = Driver; core resource manager = OS; housekeeping = Utility; cross-system connector = Middleware; end-user tool = Application.', method: 'Test what happens if the item is removed and who its primary consumer is (hardware, OS, another app, or end user).', steps: [
          '(a) **UEFI BIOS** is etched into motherboard flash ROM and runs POST before the OS loads → **Firmware**.',
          '(b) **7-Zip** performs file compression/archiving housekeeping → **Utility Software**.',
          '(c) **JDBC driver** bridges Java applications and relational databases uniformly → **Middleware**.',
          '(d) **LibreOffice Calc** is a general-purpose spreadsheet used directly by people → **Application Software**.',
          '(e) **Canon printer driver** translates OS print calls into Canon hardware commands → **Device Driver**.',
          '(f) **Ubuntu Linux** manages CPU, RAM, files and I/O → **Operating System**.'
        ], answer: '(a) Firmware, (b) Utility Software, (c) Middleware, (d) Application Software, (e) Device Driver, (f) Operating System.', verify: 'Notice how none of these overlap: firmware lives on ROM, drivers talk to specific peripherals, middleware connects software tiers, utilities maintain the machine, OS manages resources, and applications serve the user.' },
        { t: 'hinglish', text: '**Hinglish recap:** Computer ke bina **System Software** (OS, BIOS firmware, device drivers, translators) ke chalna namumkin hai. **Application Software** (Word, Excel, Browser, Tally) user ka kaam karta hai. **Utility Software** (Antivirus, 7-Zip, Defragmenter, Backup) system ki safai aur suraksha karta hai. Aur **Middleware** (JDBC, Kafka, API Gateway) do alag-alag apps ya database ke beech pul (bridge) ka kaam karta hai.' }
      ]
    },
    {
      id: 't2',
      title: '2. Language Translators, Linker, Loader and 5 Generations of Programming Languages',
      level: 2,
      blocks: [
        { t: 'p', text: 'A CPU’s control unit and ALU understand **only** one language: **machine language**, which consists purely of binary bit patterns (`0`s and `1`s) representing opcodes and memory addresses. Writing real programs directly in binary is painfully slow, error-prone and tied to a single processor family. Therefore, programmers write instructions in **assembly language** or **high-level languages (HLL)** like C, Java or Python, and rely on **language translators** (also called language processors) to convert that **source code** into executable **machine code**.' },
        { t: 'svg', svg: translatorSvg, title: 'Compiler + Linker + Loader pipeline vs Interpreter execution', caption: 'Compiled languages produce standalone machine-code executables via Compiler → Linker → Loader; interpreted languages translate and execute statements dynamically.' },
        { t: 'h', text: '2.1 Assembler, Compiler and Interpreter compared' },
        { t: 'p', text: 'The three classic language translators differ in the language they accept, how much code they translate at once, whether they create an independent object file, and how they report errors:' },
        { t: 'list', items: [
          '**Assembler:** Translates **Assembly language** (2GL, which uses short symbolic mnemonics like `MOV`, `ADD`, `SUB`, `JMP`) into binary **machine code** (1GL). Typically, one assembly instruction maps roughly one-to-one to one machine instruction. Examples: **NASM**, **MASM**, **GAS** (GNU Assembler).',
          '**Compiler:** Translates an **entire** high-level language (3GL) program into **object code / machine code** in a single pass (or multi-phase compilation: lexical analysis → syntax analysis → semantic analysis → intermediate code → optimisation → code generation). If there are syntax errors, the compiler lists all of them together and refuses to produce an executable until they are fixed. Once compiled and linked, the resulting executable runs very fast without needing the compiler again. Examples: **GCC** (C/C++), **Clang**, **rustc** (Rust).',
          '**Interpreter:** Translates and executes a high-level program **one statement (line) at a time**. It does **not** generate a standalone `.exe` machine-code file. If line 5 has an error, lines 1–4 still execute and execution halts immediately at line 5, making debugging interactive and beginner-friendly. However, because translation happens repeatedly during every run (especially inside loops), pure interpretation is slower than compiled native execution. Examples: **Python** (CPython compiles to `.pyc` bytecode then interprets it on PVM), **Ruby**, **Bash**, **PHP**.'
        ] },
        { t: 'table', title: 'Compiler vs Interpreter vs Assembler (High-Yield Exam Comparison)', head: ['Feature', 'Compiler', 'Interpreter', 'Assembler'], rows: [
          ['Input language', 'High-Level Language (C, C++, Pascal)', 'High-Level Language (Python, Ruby, JS)', 'Assembly Language (mnemonics like `ADD`, `MOV`)'],
          ['Translation unit', 'Entire source program at once', 'One line / statement at a time', 'Entire assembly file (1-to-1 mnemonic mapping)'],
          ['Object / Executable file?', 'Yes (produces `.obj`/`.o`, linked to `.exe`)', 'No standalone native executable created', 'Yes (produces binary machine object code)'],
          ['Execution speed', 'Fast (native CPU instructions already ready)', 'Slower (translates on the fly every run)', 'Fastest (direct hardware-level instructions)'],
          ['Error reporting', 'Lists all syntax errors after scanning whole file', 'Stops immediately at the first error encountered', 'Reports invalid mnemonics/operands during assembly'],
          ['Memory requirement', 'Higher during compilation (stores object code)', 'Lower (no separate object file saved on disk)', 'Very low'],
          ['Debugging ease', 'Harder (must recompile after every fix)', 'Easier (immediate line-by-line feedback)', 'Hard (low-level register/memory debugging)']
        ] },
        { t: 'callout', kind: 'recognise', title: 'Hybrid Languages & JIT Compilation (Java, Python, C#)', text: 'Modern languages often combine **both** compilation and interpretation! **Java** uses `javac` (a compiler) to turn `.java` source into platform-independent **bytecode** (`.class`), which the **JVM** (Java Virtual Machine) executes using an interpreter plus a **JIT (Just-In-Time) compiler** that compiles hot loops into native machine code at run time. Similarly, **CPython** compiles `.py` source into `.pyc` bytecode and executes it on the Python Virtual Machine (PVM). In basic STET MCQs, Python is still classified as an **interpreted** language and C/C++ as **compiled**.' },
        { t: 'h', text: '2.2 The Full Execution Pipeline: Preprocessor, Compiler, Linker and Loader' },
        { t: 'p', text: 'Students often confuse **Linker** and **Loader** — this is one of the most frequently repeated BPSC TRE questions. Trace the exact four-stage journey of a C program (`main.c`) from text file to running process:' },
        { t: 'list', items: [
          '**Stage 1 — Preprocessor:** Processes directives starting with `#` (such as `#include <stdio.h>` and `#define PI 3.14`), strips comments, and expands macros to produce expanded source code.',
          '**Stage 2 — Compiler (and Assembler):** Checks syntax and translates the expanded source code into **relocatable object code** (`main.o` or `main.obj`). At this point, calls to external library functions like `printf()` or `sqrt()` are still unresolved placeholders.',
          '**Stage 3 — Linker (Link Editor):** Combines one or more object files (`main.o`, `helper.o`) with required **library files** (like `libc` for `printf`) and **resolves all external symbol references** to produce a single complete **executable file** (`a.out` or `program.exe`). **Static linking** copies library code directly into the executable (larger file, self-contained); **dynamic linking** (`.dll` on Windows, `.so` on Linux) links shared libraries at load/run time (smaller file, shared RAM).',
          '**Stage 4 — Loader:** A core component of the Operating System that reads the executable file from secondary storage (SSD/HDD), **loads it into primary memory (RAM)**, allocates stack/heap space, adjusts relocatable addresses (**relocation**), and hands control of the CPU to the program’s entry point (`main()`).'
        ] },
        { t: 'callout', kind: 'shortcut', title: '1-Line Memory Hook: Linker vs Loader', text: '**Linker** = **L**inks object files + libraries on **disk** to resolve external references and build `.exe`. **Loader** = **L**oads the `.exe` from disk into **RAM** so the CPU can execute it.' },
        { t: 'h', text: '2.3 Five Generations of Programming Languages (1GL to 5GL)' },
        { t: 'p', text: 'Programming languages evolved across five generations, moving steadily away from raw hardware details (**low-level**) toward human thought and declarative problem statements (**high-level**):' },
        { t: 'table', title: 'The Five Generations of Programming Languages (1GL–5GL)', head: ['Generation', 'Category & Core Idea', 'Translator Needed?', 'Key Characteristics & Examples'], rows: [
          ['1GL (1940s)', 'Machine Language (Low-Level)', 'None — CPU executes directly', 'Pure binary `0`s and `1`s; fastest execution; completely machine-dependent and extremely hard to debug.'],
          ['2GL (1950s)', 'Assembly Language (Low-Level)', '**Assembler**', 'Uses symbolic mnemonics (`MOV`, `ADD`, `CMP`) and register names; still machine-dependent; used in device drivers, BIOS, embedded systems.'],
          ['3GL (1950s–present)', 'High-Level Procedural / OOP Languages', '**Compiler** or **Interpreter**', 'English-like syntax, portable across CPUs; specifies **how** to solve a problem step-by-step. Examples: **FORTRAN**, **COBOL**, **C**, **C++**, **Java**, **Python**, **Pascal**.'],
          ['4GL (1970s–present)', 'Very High-Level / Declarative / Non-Procedural', 'Query optimiser / 4GL compiler / interpreter', 'Specifies **what** result is wanted rather than *how* to loop/fetch it; dramatically boosts productivity. Examples: **SQL**, **MATLAB**, **SAS**, **Oracle Reports**, **ABAP**.'],
          ['5GL (1980s–present)', 'AI, Logic & Constraint-Based Languages', 'Inference engine / logic interpreter', 'Uses facts, rules, constraints and natural-language/AI reasoning so the system derives solutions automatically. Examples: **Prolog**, **Mercury**, **OPS5**, **LISP** (often grouped in AI).']
        ] },
        { t: 'callout', kind: 'exam', title: 'High-Frequency 1GL–5GL Exam Facts', text: '**Low-level languages** = **1GL + 2GL** (machine-dependent). **High-level languages** = **3GL, 4GL, 5GL** (machine-independent). **FORTRAN** (1957, Formula Translation) was the first widely used 3GL for scientific computing; **COBOL** (Common Business-Oriented Language) dominated business data processing; **SQL** is the textbook example of a **4GL**; **Prolog** (Programming in Logic) is the textbook example of a **5GL**.' },
        { t: 'example', n: '2.1', level: 2, title: 'Tracing which tool catches which failure in the C build pipeline', problem: 'A programmer writes a C program `calc.c` that calls `myHelper()` defined in `helper.c`. Identify which tool (Preprocessor, Compiler, Linker, or Loader) handles each situation: (a) Expanding `#include <math.h>`, (b) Reporting a missing semicolon on line 12, (c) Reporting "undefined reference to `myHelper`" when `helper.o` is forgotten, (d) Copying the final `calc.exe` into RAM and starting execution.', recognise: 'Map each event to its exact stage in the build-and-run pipeline: `#` directives → Preprocessor; syntax check → Compiler; unresolved external symbol → Linker; loading into RAM → Loader.', method: 'Check whether the error/action occurs on source text, object files, or the final executable.', steps: [
          '(a) `#include <math.h>` is a macro/header directive handled before compilation → **Preprocessor**.',
          '(b) A missing semicolon is a C grammar (syntax) violation detected while translating source to object code → **Compiler**.',
          '(c) `"undefined reference to myHelper"` means the compiler accepted the function call, but no object file supplied its body when merging object modules → **Linker**.',
          '(d) Copying `calc.exe` from disk into RAM and jumping to `main()` is performed by the OS → **Loader**.'
        ], answer: '(a) Preprocessor, (b) Compiler, (c) Linker, (d) Loader.', verify: 'Notice that an "undefined reference" error is always a Linker error, never a Loader error, because the executable could not even be created yet.' },
        { t: 'example', n: '2.2', level: 1, title: 'Identifying language generations from code snippets', problem: 'Identify the programming language generation (1GL, 2GL, 3GL, 4GL, or 5GL) for each snippet: (a) `10110000 01100001`, (b) `MOV AL, 61h`, (c) `SELECT name FROM students WHERE marks > 90;`, (d) `for (int i = 0; i < 10; i++) sum += i;`, (e) `grandparent(X, Z) :- parent(X, Y), parent(Y, Z).`', recognise: 'Pure binary = 1GL; mnemonics = 2GL; procedural loop = 3GL; declarative database query = 4GL; logic rule (Prolog) = 5GL.', method: 'Match the level of abstraction and paradigm of each snippet.', steps: [
          '(a) Pure binary bits (`10110000 01100001`) executed directly by the CPU → **1GL (Machine Language)**.',
          '(b) Symbolic mnemonic `MOV` with register `AL` → **2GL (Assembly Language)**.',
          '(c) SQL query stating *what* rows to retrieve without writing a loop → **4GL (Declarative / Non-procedural)**.',
          '(d) C/Java `for` loop specifying *how* to iterate step-by-step → **3GL (High-Level Procedural)**.',
          '(e) Prolog Horn-clause logic rule defining a relationship for an inference engine → **5GL (Logic / AI Language)**.'
        ], answer: '(a) 1GL, (b) 2GL, (c) 4GL, (d) 3GL, (e) 5GL.', verify: 'Every generation from 1GL to 5GL moves one step higher in abstraction away from raw CPU bit patterns.' },
        { t: 'hinglish', text: '**Hinglish recap:** **Assembler** 2GL (Assembly) ko machine code mein badalta hai. **Compiler** poora program ek saath translate karke object/exe file banata hai (fast run), jabki **Interpreter** line-by-line translate aur run karta hai (debugging aasan). **Linker** object files aur libraries ko jodkar `.exe` banata hai, aur **Loader** us `.exe` ko disk se **RAM** mein load karta hai. Languages ki 5 peedhiyan hain: 1GL (Binary) → 2GL (Assembly) → 3GL (C/Java/Python) → 4GL (SQL) → 5GL (Prolog/AI).' }
      ]
    },
    {
      id: 't3',
      title: '3. Software Licensing and Distribution Models (FOSS, Proprietary, Freeware, Shareware, GPL, MIT, Apache)',
      level: 1,
      blocks: [
        { t: 'p', text: 'When you install a program, you rarely buy ownership of its code; instead, you receive a **software licence** — a legal contract specifying how you may use, copy, inspect, modify and redistribute the software. Understanding distribution models and open-source licences is explicitly required under syllabus unit **FUN.4** and NCERT Class 11 Computer Science (Chapter 1: Free and Open Source Software).' },
        { t: 'h', text: '3.1 Five Core Software Distribution Categories' },
        { t: 'table', title: 'Software Distribution & Ownership Models Compared', head: ['Category', 'Source Code Open?', 'Cost to User', 'Modify & Redistribute?', 'Classic Examples'], rows: [
          ['**Open Source (FOSS)**', 'Yes (publicly available)', 'Usually free of cost ("free as in freedom")', 'Yes, under licence terms (GPL, MIT, Apache)', 'Linux kernel, LibreOffice, Python, GIMP, Firefox, VLC, BOSS Linux'],
          ['**Proprietary (Closed Source)**', 'No (trade secret)', 'Paid licence / subscription (EULA)', 'No — reverse engineering & copying prohibited', 'Microsoft Windows, MS Office, Adobe Photoshop, Oracle DB, TallyPrime'],
          ['**Freeware**', 'No (closed source)', 'Free of cost (₹0 forever)', 'No — cannot view/edit source or sell it', 'Adobe Acrobat Reader, Skype, WhatsApp, Google Chrome (binary), WinRAR? *(No — WinRAR is Shareware!)*'],
          ['**Shareware**', 'No (closed source)', 'Free for a **trial period** (e.g., 30 days) or limited features; pay to unlock', 'Redistribution of trial installer allowed; source closed', 'WinRAR, WinZip, IDM (Internet Download Manager), early trial antivirus'],
          ['**Public Domain**', 'Yes (if released)', 'Free of cost', 'Completely unrestricted — copyright waived or expired', 'SQLite (dedicated to public domain), NASA public code, CC0 works']
        ] },
        { t: 'callout', kind: 'trap', title: 'Classic Exam Trap: Freeware ≠ Free Software (FOSS)!', text: 'In software terminology, **Freeware** means **free of price** (gratis) with **closed source code** — you cannot inspect or modify Adobe Reader or WhatsApp. **Free Software / FOSS** (championed by Richard Stallman and the Free Software Foundation) means **freedom** (libre): freedom to run, study the source code, modify, and redistribute copies. As Stallman famously phrased it: *"Free as in free speech, not as in free beer."* FOSS can even be sold commercially (like Red Hat Enterprise Linux support) while remaining Free and Open Source!' },
        { t: 'h', text: '3.2 The Four Essential Freedoms (FSF) & Open Source Definition (OSI)' },
        { t: 'p', text: 'The **Free Software Foundation (FSF)** defines Free Software by four numbered freedoms (0 through 3): **Freedom 0** — run the program as you wish, for any purpose; **Freedom 1** — study how the program works and change it (requires access to source code); **Freedom 2** — redistribute exact copies to help others; and **Freedom 3** — distribute copies of your modified versions to others. The **Open Source Initiative (OSI)** maintains the Open Source Definition (10 criteria including free redistribution, source code availability, derived works, and no discrimination against persons or fields of endeavour). Together, the two movements are called **FOSS** (Free and Open Source Software) or **FLOSS** (Free/Libre and Open Source Software).' },
        { t: 'h', text: '3.3 Open Source Licences: Copyleft (GPL) vs Permissive (MIT, Apache, BSD)' },
        { t: 'p', text: 'Not all open-source licences place the same obligation on developers who reuse the code. The single most important distinction tested in exams is **Copyleft** versus **Permissive** licensing:' },
        { t: 'list', items: [
          '**GNU GPL (General Public License — Strong Copyleft):** Created by Richard Stallman for the GNU Project and used by the **Linux kernel** and **GCC**. Under GPL (v2/v3), anyone is free to use, study, modify and distribute the code — **on the strict condition** that any derivative work distributed to others **must also be licensed under the same GPL** with its source code open. This "share-alike" viral protection is called **Copyleft** (a playful wordplay on copyright: using copyright law to guarantee freedom rather than restrict it). You cannot take GPL code, modify it, and release a closed-source proprietary binary.',
          '**GNU LGPL (Lesser General Public License — Weak Copyleft):** Allows proprietary software to *link* dynamically to an LGPL library without turning the entire proprietary application into GPL, while still requiring modifications to the LGPL library itself to remain open.',
          '**MIT License (Permissive):** One of the shortest, simplest licences in the world (originating at Massachusetts Institute of Technology). Anyone can use, copy, modify, merge, publish, distribute, sublicense and even **sell closed-source proprietary products** containing MIT-licensed code, as long as they preserve the original copyright notice and licence text. Used by **jQuery**, **React**, **Node.js**, and **VS Code** (core).',
          '**Apache License 2.0 (Permissive + Explicit Patent Grant):** Like MIT, Apache 2.0 permits reuse in both open-source and proprietary commercial software without forcing the derivative to become open source. However, Apache 2.0 adds three major enterprise protections: (1) an **explicit patent grant** from contributors to users (with a patent-retaliation clause), (2) a requirement to document significant changes made to files, and (3) a clause clarifying that project trademarks are not automatically granted. Used by **Android (AOSP)**, **Apache HTTP Server**, **Kubernetes**, and **TensorFlow**.',
          '**BSD License (2-Clause / 3-Clause — Permissive):** Very similar to MIT; the 3-clause version adds a non-endorsement clause preventing reuse of the author’s name to promote derivative products. Used by **FreeBSD** and **Nginx**.'
        ] },
        { t: 'table', title: 'GPL vs MIT vs Apache 2.0 at a Glance', head: ['Licence', 'Family', 'Can include in closed-source product?', 'Must release modified source?', 'Explicit Patent Grant?'], rows: [
          ['**GNU GPL v2/v3**', 'Strong Copyleft', 'No (derivative must also be GPL)', 'Yes (mandatory if distributed)', 'Yes in GPLv3 (implicit in v2)'],
          ['**MIT**', 'Permissive', 'Yes (keep copyright notice)', 'No', 'No explicit patent clause'],
          ['**Apache 2.0**', 'Permissive', 'Yes (keep notice + state changes)', 'No', 'Yes (explicit patent grant + retaliation)']
        ] },
        { t: 'callout', kind: 'exam', title: 'Indian Government FOSS Policy & BOSS Linux', text: 'Under the Government of India’s **Policy on Adoption of Open Source Software (2015)** by MeitY, government e-governance systems are encouraged to prefer Open Source Software over proprietary software to avoid vendor lock-in and save licence fees. **BOSS (Bharat Operating System Solutions)** is an Indian GNU/Linux distribution developed by **C-DAC** with support for Indian regional languages including Hindi.' },
        { t: 'example', n: '3.1', level: 2, title: 'Choosing the right licence and distribution category', problem: 'A startup builds a commercial closed-source billing app and wants to embed an open-source PDF library without being forced to release its own billing app’s source code. (a) Can it embed a **GPL v3** library directly into its closed-source binary? (b) Can it embed an **MIT** or **Apache 2.0** library? (c) If the startup releases a 30-day free trial of its closed-source billing app that asks for payment after 30 days, what distribution model is that?', recognise: 'GPL = strong copyleft (viral); MIT/Apache = permissive (allows closed-source derivatives); 30-day closed-source trial = Shareware.', method: 'Apply the copyleft vs permissive rule for (a) and (b), and the Freeware vs Shareware definition for (c).', steps: [
          '(a) **No.** GPL v3 is a strong copyleft licence: linking/embedding GPL code into a distributed binary requires the combined work to be released under GPL with source code.',
          '(b) **Yes.** Both MIT and Apache 2.0 are permissive licences; the startup may embed them inside a proprietary commercial product as long as it includes the copyright/licence notices (and change notices for Apache 2.0).',
          '(c) A closed-source program distributed free for a limited trial period (30 days) after which the user must pay to continue legally is **Shareware** (not Freeware, which is free permanently).'
        ], answer: '(a) No (GPL copyleft), (b) Yes (MIT/Apache 2.0 are permissive), (c) Shareware.', verify: 'Check the distinction: Freeware = ₹0 forever, closed source; Shareware = free trial then pay, closed source; FOSS = open source with freedoms.' },
        { t: 'hinglish', text: '**Hinglish recap:** **Proprietary** software ka source code band hota hai aur paise lagte hain (Windows, MS Office). **Freeware** free hota hai par source code band (Adobe Reader). **Shareware** trial ke liye free hota hai, baad mein pay karna padta hai (WinRAR, IDM). **Open Source (FOSS)** mein source code khula hota hai — **GPL** (copyleft) bolta hai "agar mera code use kiya toh apna code bhi open rakho", jabki **MIT** aur **Apache 2.0** (permissive) closed-source apps mein bhi use karne dete hain (Apache mein explicit patent grant bhi hota hai).' }
      ]
    }
,
    {
      id: 't4',
      title: '4. Word Processing and Presentation Tools: Formatting, Mail Merge, Macros and Shortcuts',
      level: 1,
      blocks: [
        { t: 'p', text: 'Office productivity suites — such as **Microsoft Office** (Word, Excel, PowerPoint), **LibreOffice** (Writer, Calc, Impress — open-source), and **Google Workspace** (Docs, Sheets, Slides) — are the most widely used general-purpose applications in schools, banks and government offices. Bihar STET and BPSC TRE papers regularly test document features (**Styles**, **Mail Merge**, **Headers/Footers**, **Macros**), presentation mechanics (**Slide Master**, **Transitions vs Animations**), and standard keyboard shortcuts.' },
        { t: 'h', text: '4.1 Word Processing Essentials (MS Word / LibreOffice Writer)' },
        { t: 'p', text: 'A **word processor** creates, edits, formats, stores and prints structured text documents (default extensions: `.docx` in modern MS Word, `.doc` in legacy Word 97–2003, `.odt` in LibreOffice Writer, `.rtf` for Rich Text Format). Beyond basic typing, five core concepts appear repeatedly in exams:' },
        { t: 'list', items: [
          '**Formatting Levels:** **Character formatting** applies to selected letters/words (font face, size in points, Bold, Italic, Underline, superscript `x^{2}`, subscript `H_{2}O`, highlight). **Paragraph formatting** applies to whole paragraphs (alignment: Left, Centre, Right, Justify; line spacing; indentation; bullets/numbering). **Page formatting** controls margins, orientation (**Portrait** vertical vs **Landscape** horizontal), paper size (A4/Letter) and columns.',
          '**Styles & Automatic Table of Contents:** A **Style** (e.g., *Heading 1*, *Heading 2*, *Normal*) is a saved bundle of formatting attributes. Applying Heading styles consistently across a 100-page report lets you change the look of every heading in one click **and** automatically generate a live **Table of Contents (TOC)** with exact page numbers.',
          '**Headers, Footers, Footnotes & Endnotes:** A **Header** appears in the top margin of every page (document title, chapter name); a **Footer** appears in the bottom margin (page numbers, date). A **Footnote** explains a citation at the bottom of the *same page*, whereas an **Endnote** collects all notes together at the *end of the section or entire document*.',
          '**Page Break vs Section Break:** A **Page Break** (`Ctrl + Enter`) simply forces subsequent text onto a new page. A **Section Break** divides the document into independent formatting zones so you can mix Portrait and Landscape pages, switch from 1 column to 2 columns, or restart page numbering (`i, ii, iii` for preface and `1, 2, 3` for Chapter 1) inside the same file.',
          '**Track Changes & Comments:** Used during collaborative editing to record every insertion, deletion and formatting edit by each reviewer so the author can accept or reject them individually.',
          '**Macros:** A **Macro** is a recorded sequence of repetitive commands/keystrokes (written under the hood in **VBA — Visual Basic for Applications** in MS Office or Basic/Python in LibreOffice) that replays automatically with a single button click or shortcut, eliminating manual repetition.'
        ] },
        { t: 'h', text: '4.2 Mail Merge: Mass Personalisation in One Click' },
        { t: 'p', text: '**Mail Merge** is one of the highest-frequency syllabus topics in FUN.5. Imagine a school principal who needs to send personalised admit cards or fee-reminder letters to 500 students — the body text is identical, but each student’s **Name**, **Roll Number**, **Father’s Name** and **Exam Centre** are unique. Typing 500 letters manually is slow and error-prone. Mail Merge automates this using **two distinct inputs** to produce **one merged output**:' },
        { t: 'list', items: [
          '**1. Main Document (Template):** Contains the fixed, common text (the letter body, letterhead, instructions) plus special placeholders called **Merge Fields** (e.g., `«Name»`, `«RollNo»`, `«Centre»`).',
          '**2. Data Source (Recipient List):** A structured table of variable records — usually an **Excel spreadsheet**, **CSV file**, **Word table**, **Access database**, or **Outlook contacts** — where each column header matches a Merge Field and each row represents one recipient.',
          '**3. Merged Output:** Running Mail Merge substitutes each row from the Data Source into the Main Document to generate 500 personalised letters, envelopes, mailing labels, or individual emails.'
        ] },
        { t: 'callout', kind: 'exam', title: 'Mail Merge Formula & Exam Favourite', text: 'If a Data Source has `N` recipient rows (excluding the header row) and the Main Document is `P` pages long, Mail Merge generates `N` individual letters spanning `N × P` total pages in a combined output document. Always remember the two required inputs: **Main Document** + **Data Source**.' },
        { t: 'h', text: '4.3 Presentation Software (MS PowerPoint / LibreOffice Impress)' },
        { t: 'p', text: 'Presentation software creates slide decks (`.pptx` in modern PowerPoint, `.ppt` in legacy versions, `.odp` in LibreOffice Impress) for visual communication. Know these exact distinctions:' },
        { t: 'list', items: [
          '**Slide Layouts vs Slide Master:** A **Slide Layout** defines the arrangement of placeholders (Title, Content, Two Content, Comparison, Blank) on a *single* slide. The **Slide Master** is the parent blueprint controlling the theme, fonts, background, footer and logo across the *entire* presentation — adding a school logo once on the Slide Master displays it automatically on every slide.',
          '**Transitions vs Animations (Classic Exam Distinction!):** A **Slide Transition** is the visual motion effect that occurs when moving **from one slide to the next** (e.g., Fade, Wipe, Push, Morph) — each slide has at most one transition. An **Animation** is a visual effect applied to **individual objects inside a slide** (text bullet, image, chart, shape) — grouped into **Entrance**, **Emphasis**, **Exit** and **Motion Path** animations. One slide can contain many animations.',
          '**Presentation Views:** **Normal View** (default editing with thumbnail pane, main slide and speaker notes), **Slide Sorter View** (grid of miniature slides for fast reordering and deleting), **Notes Page View** (full page showing slide + printable speaker notes), **Reading View** (windowed preview), and **Slide Show View** (full-screen live delivery).'
        ] },
        { t: 'table', title: 'Essential Keyboard Shortcuts Across Office Tools (Must-Memorise)', head: ['Shortcut', 'Action / Function', 'Where Used'], rows: [
          ['`Ctrl + C` / `Ctrl + X` / `Ctrl + V`', 'Copy / Cut / Paste', 'Universal (Word, Excel, PPT, OS)'],
          ['`Ctrl + Z` / `Ctrl + Y`', 'Undo last action / Redo (repeat) last action', 'Universal'],
          ['`Ctrl + F` / `Ctrl + H`', 'Find text / Find and **Replace** text', 'Word, Excel, PPT, Browsers'],
          ['`Ctrl + S` / `Ctrl + P`', 'Save document / Print document', 'Universal'],
          ['`Ctrl + N` / `Ctrl + O` / `Ctrl + W`', 'New document / Open file / Close current window', 'Universal'],
          ['`Ctrl + B` / `Ctrl + I` / `Ctrl + U`', 'Bold / Italic / Underline', 'Word, Excel, PPT'],
          ['`Ctrl + A` / `Ctrl + K`', 'Select All / Insert **Hyperlink**', 'Word, Excel, PPT'],
          ['`Ctrl + L` / `E` / `R` / `J`', 'Align Left / **Centre (`E`)** / Right / Justify', 'Word, PowerPoint'],
          ['`Ctrl + Enter`', 'Insert a manual **Page Break**', 'Word / Writer'],
          ['`Ctrl + M` / `Ctrl + D`', 'Insert a **New Slide** (`Ctrl+M`) / Duplicate selected slide (`Ctrl+D`)', 'PowerPoint / Impress'],
          ['`F5` / `Shift + F5`', 'Start Slide Show **from Beginning** (`F5`) / **from Current Slide** (`Shift+F5`)', 'PowerPoint / Impress'],
          ['`B` or `W` (during Slide Show)', 'Temporarily turn screen **Black** (`B`) or **White** (`W`); press again to resume', 'PowerPoint Slide Show'],
          ['`F7` / `F12`', 'Spell Check & Grammar (`F7`) / **Save As** dialog (`F12`)', 'MS Office']
        ] },
        { t: 'callout', kind: 'mistake', title: 'Three Shortcut Traps Students Miss', text: '(1) Centre alignment is **`Ctrl + E`** (because `Ctrl + C` is Copy!). (2) Insert Hyperlink is **`Ctrl + K`** (because `Ctrl + H` is Find & Replace!). (3) In PowerPoint, **`Ctrl + N`** creates a brand-new *presentation file*, whereas **`Ctrl + M`** inserts a *new slide* in the current presentation — and **`F5`** starts from Slide 1 while **`Shift + F5`** starts from the current slide.' },
        { t: 'example', n: '4.1', level: 1, title: 'Mail Merge & Office shortcut application', problem: 'An exam controller uses MS Word Mail Merge with a 2-page admit card template and an Excel file having 1 header row and 350 student rows. (a) What are the two inputs called? (b) How many total pages will the merged output document contain? (c) Later, while presenting exam instructions in PowerPoint, the controller is on Slide 8 of 20 and wants to launch the slideshow directly from Slide 8 and then add a Fade effect between Slide 8 and Slide 9. Which shortcut and which PowerPoint feature should they use?', recognise: 'Mail Merge = Main Document + Data Source; exclude the header row when counting records; Shift+F5 starts from current slide; slide-to-slide effect = Transition.', method: 'Multiply data rows by template pages, then match the presentation actions to their exact terms.', steps: [
          '(a) The 2-page admit card template is the **Main Document**, and the Excel student file is the **Data Source**.',
          '(b) Excluding the 1 header row, there are `350` recipient records. Each record produces a `2`-page admit card, so total pages = `350 × 2 = 700` pages.',
          '(c) To launch from Slide 8 (current slide), press **`Shift + F5`** (pressing `F5` would jump back to Slide 1). To add a Fade effect between Slide 8 and Slide 9, apply a **Slide Transition** (not an Animation, which applies only to objects inside a slide).'
        ], answer: '(a) Main Document and Data Source; (b) 700 pages; (c) Shift + F5 and Slide Transition.', verify: 'Double-check: 350 student rows (header row does NOT generate a letter) × 2 pages = 700 pages.' },
        { t: 'hinglish', text: '**Hinglish recap:** Word mein **Styles** se automatic Table of Contents banta hai, **Mail Merge** = Main Document + Data Source se hazaaron personalised letters ek saath bante hain, aur **Macro** repetitive steps ko record karke replay karta hai. PowerPoint mein **Transition** ek slide se doosri slide par aane ka effect hai, jabki **Animation** slide ke andar text/photo par lagta hai. Shortcuts pakke rakho: `Ctrl+H` (Replace), `Ctrl+K` (Hyperlink), `Ctrl+E` (Centre), `Ctrl+M` (New Slide), `F5` (Slide 1 se show), `Shift+F5` (Current slide se show).' }
      ]
    },
    {
      id: 't5',
      title: '5. Spreadsheets (Excel / Calc) Mastery: Cell References, Formulas, Functions, Charts and Pivot Tables',
      level: 2,
      blocks: [
        { t: 'p', text: 'A **spreadsheet** (MS Excel `.xlsx`, LibreOffice Calc `.ods`, Google Sheets) organises numerical and tabular data into a grid of **rows** (numbered `1, 2, 3, ...`, up to `1,048,576` rows in modern Excel) and **columns** (lettered `A, B, ..., Z, AA, ..., XFD` — `16,384` columns). A **Workbook** is the entire spreadsheet file, containing one or more **Worksheets** (tabs). The intersection of a column and a row is a **Cell**, uniquely identified by its **Cell Address** (e.g., `B5` means Column B, Row 5). A rectangular block of cells is a **Range**, written with a colon like `A1:C10` (which contains `3 × 10 = 30` cells). The **Name Box** shows the active cell’s address, and the **Formula Bar** displays the underlying formula (every formula **must** begin with an equals sign `=`).' },
        { t: 'h', text: '5.1 Cell References: Relative (`A1`), Absolute (`$A$1`) and Mixed (`$A1`, `A$1`)' },
        { t: 'p', text: 'Formula copying is the #1 quantitative question in FUN.5. When you copy a formula from one cell to another, Excel adjusts cell references automatically based on the **row shift (`Δr`)** and **column shift (`Δc`)** — **unless** a dollar sign (`$`) locks that coordinate. Pressing **`F4`** while editing a reference cycles through all four states (`A1 → $A$1 → A$1 → $A1`).' },
        { t: 'svg', svg: sheetRefSvg, title: 'Relative vs Absolute vs Mixed cell referencing during copy', caption: 'Moving a formula from C2 to D3 shifts unlocked columns by +1 (B→C, E→F) and unlocked rows by +1 (2→3, 1→2); any coordinate preceded by $ stays frozen.' },
        { t: 'table', title: 'Four Cell Reference Modes and Copying Rules', head: ['Reference', 'Type', 'Column Changes?', 'Row Changes?', 'Typical Use Case'], rows: [
          ['`A1`', '**Relative**', 'Yes (shifts by `Δc`)', 'Yes (shifts by `Δr`)', 'Row-by-row totals like `=B2*C2` copied down a billing column'],
          ['`$A$1`', '**Absolute**', 'No (locked)', 'No (locked)', 'Fixed constant like GST rate `18%` or discount stored in one cell `$E$1`'],
          ['`$A1`', '**Mixed (Col locked)**', 'No (Col A locked)', 'Yes (shifts by `Δr`)', 'Row headers in Column A multiplied across multiple columns'],
          ['`A$1`', '**Mixed (Row locked)**', 'Yes (shifts by `Δc`)', 'No (Row 1 locked)', 'Column headers in Row 1 multiplied down multiple rows']
        ] },
        { t: 'example', n: '5.1', level: 2, title: 'Copying Relative, Absolute and Mixed formulas across cells', problem: '(a) Cell `C2` contains `=B2*$E$1`. What does the formula become when copied to `C5`, and what does it become when copied to `D3`? (b) Cell `C2` contains `=$A2+B$1`. What does the formula become when copied to `E5`?', recognise: 'Compute column shift Δc and row shift Δr from source cell to target cell; apply shifts only to coordinates without a `$` sign.', method: 'Handle each reference coordinate independently.', steps: [
          '(a1) Copying `C2 → C5`: column shift `Δc = 0` (`C→C`), row shift `Δr = +3` (`2→5`). `B2` becomes `B5`; `$E$1` stays `$E$1`. Result in `C5`: **`=B5*$E$1`**.',
          '(a2) Copying `C2 → D3`: column shift `Δc = +1` (`C→D`), row shift `Δr = +1` (`2→3`). `B2` becomes `C3`; `$E$1` stays `$E$1`. Result in `D3`: **`=C3*$E$1`**.',
          '(b) Copying `C2 → E5`: column shift `Δc = +2` (`C→E`), row shift `Δr = +3` (`2→5`).',
          'For `$A2`: column `A` is locked (`$A`), row `2 + 3 = 5` → `$A5`.',
          'For `B$1`: column `B + 2 = D`, row `1` is locked (`$1`) → `D$1`.',
          'Result in `E5`: **`=$A5+D$1`**.'
        ], answer: '(a) In C5: `=B5*$E$1`; in D3: `=C3*$E$1`. (b) In E5: `=$A5+D$1`.', verify: 'Check every `$`: in `=$A5+D$1`, `$A` never moved and `$1` never moved, while `2+3=5` and `B+2=D`.' },
        { t: 'example', n: '5.2', level: 2, title: 'Building a multiplication table with one Mixed-Reference formula', problem: 'In a worksheet, Row 1 holds `B1 = 2`, `C1 = 3`, `D1 = 4`, and Column A holds `A2 = 5`, `A3 = 6`. A student enters `=$A2*B$1` in cell `B2` and copies it across the entire range `B2:D3`. Find the formula and evaluated value in cells `B2` and `D3`.', recognise: '`$A2` locks Column A (so it always reads the row factor) and `B$1` locks Row 1 (so it always reads the column factor).', method: 'Evaluate in `B2`, then apply shift `Δc = +2` (`B→D`) and `Δr = +1` (`2→3`) to reach `D3`.', steps: [
          'In `B2`: `=$A2*B$1` = `A2 × B1` = `5 × 2 = 10`.',
          'Copy `B2 → D3` (`Δc = +2`, `Δr = +1`): `$A2` shifts row by `+1` → `$A3`; `B$1` shifts column by `+2` → `D$1`.',
          'Formula in `D3`: `=$A3*D$1`.',
          'Evaluate `D3`: `A3 × D1` = `6 × 4 = 24`.'
        ], answer: 'B2 has `=$A2*B$1` (= 10); D3 has `=$A3*D$1` (= 24).', verify: 'If the student had typed `=A2*B1` (relative), `D3` would wrongly become `=C3*D2`, multiplying already-computed products instead of the headers!' },
        { t: 'h', text: '5.2 Essential Spreadsheet Functions and Operator Precedence' },
        { t: 'p', text: 'Formulas obey standard precedence: **Parentheses `()`** → **Exponentiation `^`** → **Multiplication/Division `*`, `/`** (left to right) → **Addition/Subtraction `+`, `-`** (left to right) → **Concatenation `&`** → **Comparison `=`, `<`, `>`, `<=`, `>=`, `<>`**. Note that in Excel, `2^3^2` evaluates left-to-right as `(2^3)^2 = 64` (unlike Python’s right-associative `2**(3**2) = 512`), so always use parentheses for clarity.' },
        { t: 'table', title: 'High-Yield Excel / Calc Functions', head: ['Function & Syntax', 'Exact Behaviour', 'Exam Trap to Watch'], rows: [
          ['`SUM(range)`', 'Adds all numeric values in the range (ignores text & blank cells).', 'Numbers stored as text in a range are ignored by `SUM`.'],
          ['`AVERAGE(range)`', 'Arithmetic mean = `SUM(numeric) / COUNT(numeric)`.', 'Ignores blanks & text, **but INCLUDES `0`** in the denominator!'],
          ['`COUNT(range)`', 'Counts cells containing **numbers only** (dates/times are numbers).', 'Does **NOT** count text strings or blanks.'],
          ['`COUNTA(range)`', 'Counts **all non-empty cells** (numbers, text, booleans, errors).', '`A` stands for "All" (non-blank).'],
          ['`COUNTBLANK(range)`', 'Counts strictly empty cells in the range.', '`COUNTBLANK + COUNTA = total cells in range`.'],
          ['`COUNTIF(range, criteria)`', 'Counts cells meeting a condition, e.g., `=COUNTIF(B2:B10, ">=40")`.', 'Criteria with operators (`>`, `<`, `>=`) **must** be inside double quotes!'],
          ['`IF(cond, val_true, val_false)`', 'Evaluates condition; returns 2nd arg if TRUE, 3rd arg if FALSE.', 'Can be nested for multi-tier grading (`A+`, `A`, `Pass`, `Fail`).'],
          ['`MIN(range)` / `MAX(range)`', 'Returns smallest / largest numeric value in the range.', 'Ignores text and empty cells.'],
          ['`VLOOKUP(val, table, col_idx, FALSE)`', 'Searches `val` vertically in the **leftmost column** of `table` and returns the value from column `col_idx` in the same row.', '`FALSE` (or `0`) = **Exact match**; `TRUE` (default) = approximate match requiring sorted first column!'],
          ['`ROUND(num, digits)`', 'Rounds `num` to `digits` decimal places (`ROUND(12.678, 1)` = `12.7`).', 'Negative digits round left of decimal: `ROUND(146, -1) = 150`.']
        ] },
        { t: 'example', n: '5.3', level: 2, title: 'Evaluating SUM, COUNT, COUNTA, COUNTBLANK and AVERAGE with mixed data', problem: 'Cells `A1:A6` contain: `A1 = 10`, `A2 = 20`, `A3 = "Absent"`, `A4` is blank, `A5 = 30`, `A6 = 0`. Evaluate: (a) `=SUM(A1:A6)`, (b) `=COUNT(A1:A6)`, (c) `=COUNTA(A1:A6)`, (d) `=COUNTBLANK(A1:A6)`, (e) `=AVERAGE(A1:A6)`.', recognise: 'Distinguish numeric cells (including `0`) from text (`"Absent"`) and blank (`A4`).', method: 'Classify all 6 cells first, then apply each function’s exact rule.', steps: [
          'Cell classification: Numeric = `{A1: 10, A2: 20, A5: 30, A6: 0}` (4 cells). Text = `{A3: "Absent"}` (1 cell). Blank = `{A4}` (1 cell).',
          '(a) `=SUM(A1:A6)` = `10 + 20 + 30 + 0 = 60`.',
          '(b) `=COUNT(A1:A6)` counts numeric cells only → **`4`** (remember `0` IS a number!).',
          '(c) `=COUNTA(A1:A6)` counts all non-empty cells (`A1, A2, A3, A5, A6`) → **`5`**.',
          '(d) `=COUNTBLANK(A1:A6)` counts empty cells (`A4`) → **`1`**.',
          '(e) `=AVERAGE(A1:A6)` = `SUM / COUNT` = `60 / 4 = 15`.'
        ], answer: '(a) 60, (b) 4, (c) 5, (d) 1, (e) 15.', verify: 'Check `COUNTA + COUNTBLANK = 5 + 1 = 6` total cells, and check that `AVERAGE` divides by `4` (not `6` and not `5`).' },
        { t: 'example', n: '5.4', level: 2, title: 'Evaluating COUNTIF and nested IF grading formulas', problem: 'Marks of 5 students are stored in `B2:B6` as `85, 42, 33, 91, 28`. Evaluate: (a) `=COUNTIF(B2:B6, ">=40")`, (b) `=IF(B3>=40, "Pass", "Fail")`, (c) `=IF(B5>=90, "A+", IF(B5>=75, "A", IF(B5>=40, "Pass", "Fail")))`, and (d) the same nested `IF` applied to `B4`.', recognise: 'Check exact cell indices: `B2=85`, `B3=42`, `B4=33`, `B5=91`, `B6=28`.', method: 'Test conditions sequentially from outermost `IF` inward.', steps: [
          '(a) Count values `>= 40` in `{85, 42, 33, 91, 28}`: qualifying values are `85`, `42`, `91` → **`3`**.',
          '(b) `B3 = 42`. Is `42 >= 40`? TRUE → returns **`"Pass"`**.',
          '(c) `B5 = 91`. Outermost check `91 >= 90` is TRUE → immediately returns **`"A+"`** (inner `IF`s are skipped).',
          '(d) `B4 = 33`. Check `33 >= 90` (FALSE) → check `33 >= 75` (FALSE) → check `33 >= 40` (FALSE) → falls through to **`"Fail"`**.'
        ], answer: '(a) 3, (b) "Pass", (c) "A+", (d) "Fail".', verify: 'Notice `33 < 40`, so 2 students failed (`33, 28`) and 3 passed (`85, 42, 91`), matching `COUNTIF = 3`.' },
        { t: 'example', n: '5.5', level: 2, title: 'Evaluating VLOOKUP, MAX and MIN on a student table', problem: 'A table in `A2:C5` stores Roll No, Name and Score: `A2="R101", B2="Asha", C2=88`; `A3="R102", B3="Bipin", C3=74`; `A4="R103", B4="Chandan", C4=95`; `A5="R104", B5="Divya", C5=62`. Evaluate: (a) `=VLOOKUP("R103", A2:C5, 3, FALSE)` and (b) `=MAX(C2:C5) - MIN(C2:C5)`.', recognise: '`VLOOKUP` searches column 1 of `A2:C5` (`A2:A5`) for exact match `"R103"` and pulls from column index 3 (Column C).', method: 'Locate the matching row in Column A, read the 3rd column, then compute range `MAX − MIN`.', steps: [
          '(a) Scan `A2:A5` for exact match `"R103"` → found at Row 4 (`A4`).',
          'Column index `3` inside `A2:C5` is Column C (`A=1, B=2, C=3`). Read `C4 = 95`.',
          '(b) `MAX(C2:C5)` = `max(88, 74, 95, 62) = 95`. `MIN(C2:C5)` = `min(88, 74, 95, 62) = 62`.',
          'Difference = `95 - 62 = 33`.'
        ], answer: '(a) 95; (b) 33.', verify: 'If column index had been `2`, `VLOOKUP` would have returned `"Chandan"`; if `"R109"` were searched with `FALSE`, it would return `#N/A`.' },
        { t: 'h', text: '5.3 Common Spreadsheet Errors, Charts, Pivot Tables and Macros' },
        { t: 'list', items: [
          '**Six Standard Excel Errors:** `#DIV/0!` (dividing by zero or an empty cell), `#VALUE!` (wrong data type, e.g., `=5+"hello"`), `#NAME?` (misspelled function name like `=SUMM(A1:A5)` or unquoted text), `#REF!` (invalid cell reference after deleting a referenced row/column), `#N/A` (value not found in `VLOOKUP`/`MATCH`), and `####` (not a formula bug — column is simply too narrow to display the number or date).',
          '**Charts (Visualising Data):** **Column / Bar Chart** compares discrete categories (marks by subject); **Line Chart** shows continuous trends over time (monthly rainfall or stock prices); **Pie Chart** shows parts-of-a-whole percentages summing to 100 % for a single series; **XY Scatter Plot** reveals correlation between two numeric variables.',
          '**Pivot Tables:** A powerful interactive summarisation tool that lets you drag and drop fields into four areas — **Rows**, **Columns**, **Values** (Sum, Count, Average) and **Filters** — to slice, group and aggregate thousands of raw records instantly without writing a single manual formula. For example, from 10,000 district exam rows, a Pivot Table gives District-wise × Subject-wise average scores in 10 seconds.',
          '**Conditional Formatting & Macros:** Conditional formatting automatically highlights cells meeting a rule (e.g., marks `< 33` in red). Spreadsheet **Macros** record repetitive formatting, sorting or report-generation sequences in VBA/Basic so monthly reports run in one click.'
        ] },
        { t: 'hinglish', text: '**Hinglish recap:** Excel mein `$` lock ka symbol hai — `A1` relative (hilta hai), `$A$1` absolute (freeze), `$A1`/`A$1` mixed. `COUNT` sirf numbers ginta hai (`0` bhi number hai!), `COUNTA` sabhi non-empty cells ginta hai, aur `AVERAGE` text/blank ko chhodkar sirf numeric cells se divide karta hai. `VLOOKUP` pehle column mein dhoondhkar right side ka column laata hai (`FALSE` = exact match). Aur **Pivot Table** bina formula likhe bade data ka instant summary banata hai!' }
      ]
    },
    {
      id: 't6',
      title: '6. IT in Governance and Daily Life in India: E-Governance Models and Digital India Platforms',
      level: 1,
      blocks: [
        { t: 'p', text: '**E-Governance** (Electronic Governance) is the application of Information and Communication Technology (ICT) to deliver government services, exchange information, and integrate stand-alone systems between citizens, businesses and government agencies in a **SMART** manner (**Simple, Moral, Accountable, Responsive and Transparent**). India’s **Digital Public Infrastructure (DPI)** — often called the **India Stack** (Aadhaar + UPI + DigiLocker) — is now studied globally and tested directly in Bihar STET and BPSC TRE exams.' },
        { t: 'h', text: '6.1 The Four Models (Interactions) of E-Governance' },
        { t: 'table', title: 'Four E-Governance Interaction Models with Indian Examples', head: ['Model', 'Full Form', 'Who Interacts?', 'Real Indian Examples'], rows: [
          ['**G2C**', 'Government to Citizen', 'Government agencies ↔ General public', 'Online birth/caste/income certificates (Bihar **RTPS / ServicePlus**), **DigiLocker**, **UMANG**, Passport Seva, IRCTC, income tax e-filing'],
          ['**G2B**', 'Government to Business', 'Government ↔ Private companies & traders', '**GST Portal** (`gst.gov.in`), **GeM** (Government e-Marketplace), MCA21 company registration, e-tendering portals'],
          ['**G2G**', 'Government to Government', 'Central ↔ State ↔ District departments', '**e-Office**, **CCTNS** (Crime & Criminal Tracking Network), **PFMS** (Public Financial Management System), SmartGov'],
          ['**G2E**', 'Government to Employee', 'Government ↔ Its own civil servants/staff', 'Online payroll, GPF/NPS portals, **e-HRMS**, leave & transfer management, **iGOT Karmayogi** training']
        ] },
        { t: 'callout', kind: 'shortcut', title: 'Quick Classification Check for G2C / G2B / G2G / G2E', text: 'Ask one question: **Who is on the other end of the portal?** Citizen applying for a certificate or passport → **G2C**. Company filing GST or bidding on GeM → **G2B**. Two government departments sharing files/funds → **G2G**. Government staff checking salary slip or leave → **G2E**.' },
        { t: 'h', text: '6.2 Flagship Digital India Initiatives and Platforms (Exam Must-Knows)' },
        { t: 'list', items: [
          '**Digital India Programme:** Launched on **1 July 2015** by the Government of India (coordinated by **MeitY** — Ministry of Electronics and Information Technology) to transform India into a digitally empowered society and knowledge economy. It rests on **three Vision Areas**: (1) *Digital Infrastructure as a Core Utility to Every Citizen*, (2) *Governance & Services on Demand*, and (3) *Digital Empowerment of Citizens* — supported by **Nine Pillars** (Broadband Highways / BharatNet, Universal Access to Mobile Connectivity, Public Internet Access / CSCs, e-Governance, e-Kranti, Information for All, Electronics Manufacturing, IT for Jobs, and Early Harvest Programmes).',
          '**DigiLocker:** A flagship **cloud-based digital document wallet** under Digital India (by **MeitY**) linked to a citizen’s Aadhaar/mobile number. Citizens can store and access authentic digital documents issued directly by source agencies — **CBSE/BSEB marksheets, Driving Licence, Vehicle RC, PAN, Aadhaar**. Under Rule 9A of the **Information Technology (Preservation and Retention of Information by Intermediaries Providing Digital Locker Facilities) Rules, 2016**, issued documents in DigiLocker are **legally at par with original physical documents**.',
          '**UPI (Unified Payments Interface):** Developed and operated by **NPCI (National Payments Corporation of India)** and launched in **2016** (regulated by RBI). UPI powers real-time, 24×7×365 inter-bank peer-to-peer (P2P) and peer-to-merchant (P2M) transfers through a single mobile app using a **Virtual Payment Address (VPA)** like `name@bank` or QR codes — without sharing bank account numbers or IFSC codes. **BHIM** (Bharat Interface for Money) is NPCI’s official UPI app; UPI Lite supports small-value offline-like rapid payments.',
          '**Aadhaar & AePS:** **Aadhaar** is a **12-digit unique identification number** issued by **UIDAI (Unique Identification Authority of India)** based on demographic and biometric data (10 fingerprints, 2 iris scans, photograph). **AePS (Aadhaar Enabled Payment System)** — also operated by **NPCI** — allows any Aadhaar-seeded bank account holder to perform basic banking transactions (cash withdrawal, balance enquiry, mini-statement, Aadhaar-to-Aadhaar fund transfer) at rural **Business Correspondents / Micro-ATMs** using only their Aadhaar number and biometric authentication, driving massive financial inclusion.',
          '**UMANG (Unified Mobile Application for New-age Governance):** Developed by **MeitY** and **NeGD** (National e-Governance Division), UMANG is a single multilingual mobile app acting as a one-stop gateway to **hundreds of Central, State and local government services** — EPFO passbook, DigiLocker, Gas booking, PAN, Passport, CBSE results, and state portals — all inside one unified interface.',
          '**GeM (Government e-Marketplace):** An online **G2B** public procurement portal (launched 2016 under the Ministry of Commerce & Industry) where Central/State ministries, PSUs and schools buy goods and services transparently from registered sellers and MSMEs via direct purchase, bidding or reverse auction.',
          '**SWAYAM & DIKSHA (Digital Education):** **SWAYAM** (*Study Webs of Active-Learning for Young Aspiring Minds*) is the Ministry of Education’s free national **MOOC** (Massive Open Online Courses) platform covering Class 9 to post-graduation across **four quadrants**: (1) Video lectures, (2) Downloadable reading material, (3) Self-assessment quizzes, and (4) Online discussion forum. **DIKSHA** (*Digital Infrastructure for Knowledge Sharing*) is the national platform developed by **NCERT / Ministry of Education** offering QR-coded digital textbooks, e-content and teacher training modules (NISHTHA) for school education across Indian languages.'
        ] },
        { t: 'table', title: 'Digital India Platforms: Agency, Model and Core Purpose', head: ['Platform', 'Operated / Launched By', 'Primary Model', 'Core Function'], rows: [
          ['**DigiLocker**', 'MeitY', 'G2C', 'Authentic cloud document wallet legally equivalent to originals'],
          ['**UPI / BHIM**', 'NPCI (RBI regulated)', 'FinTech / DPI', '24×7 instant inter-bank mobile payments via VPA / QR'],
          ['**Aadhaar**', 'UIDAI', 'Identity DPI', '12-digit biometric + demographic unique ID'],
          ['**AePS**', 'NPCI', 'Financial Inclusion', 'Biometric micro-ATM banking using Aadhaar number'],
          ['**UMANG**', 'MeitY & NeGD', 'G2C (Unified App)', 'Single mobile app aggregating Central & State e-services'],
          ['**GeM**', 'Ministry of Commerce', 'G2B', 'Transparent online public procurement marketplace'],
          ['**SWAYAM**', 'Ministry of Education', 'G2C (Education)', 'National MOOCs platform (Class 9 to PG, 4 quadrants)'],
          ['**DIKSHA**', 'NCERT / MoE', 'G2C (School Ed.)', 'QR-coded school textbooks & teacher training content']
        ] },
        { t: 'callout', kind: 'exam', title: 'Quick Bonus Platforms Often Paired in GK/CS Questions', text: '**BharatNet** (optical fibre broadband to Gram Panchayats), **e-NAM** (National Agriculture Market for farmers), **FASTag** (RFID-based electronic toll collection on NHAI highways), **e-Hospital / ABDM** (Ayushman Bharat Digital Mission health IDs), and **CSC** (Common Services Centres delivering digital services in rural villages).' },
        { t: 'example', n: '6.1', level: 1, title: 'Matching real-world Indian scenarios to e-governance models and platforms', problem: 'Identify the e-governance model (G2C, G2B, G2G, G2E) and the most appropriate Indian platform for each case: (a) A student in Patna shows a legally valid digital Class 12 marksheet during verification. (b) A school principal procures 30 desktop computers online through a transparent government tender portal. (c) A villager withdraws ₹2,000 using fingerprint authentication at a local micro-ATM without a debit card. (d) A state teacher accesses QR-coded NCERT textbook videos and NISHTHA training.', recognise: 'Match both the interaction pair (G2C/G2B/G2G/G2E) and the flagship Indian platform.', method: 'Check who is transacting and which specific platform’s mandate matches.', steps: [
          '(a) Citizen accessing an issued government certificate → **G2C**, platform: **DigiLocker**.',
          '(b) Government school buying hardware from registered private vendors → **G2B**, platform: **GeM (Government e-Marketplace)**.',
          '(c) Biometric cash withdrawal via Aadhaar at a micro-ATM → **AePS (Aadhaar Enabled Payment System)** operated by **NPCI** (financial inclusion / G2C banking).',
          '(d) School teacher accessing QR-coded NCERT content and training → **G2C / G2E (Education)**, platform: **DIKSHA**.'
        ], answer: '(a) G2C — DigiLocker; (b) G2B — GeM; (c) AePS (NPCI); (d) DIKSHA (NCERT/MoE).', verify: 'Do not confuse DIKSHA (school textbooks + QR + teacher training) with SWAYAM (MOOCs courses with 4 quadrants and credit transfer).' },
        { t: 'hinglish', text: '**Hinglish recap:** E-Governance ke 4 model hain: **G2C** (Citizen), **G2B** (Business — GST, GeM), **G2G** (Dept to Dept — e-Office), **G2E** (Employees — payroll/e-HRMS). **Digital India** 1 July 2015 ko launch hua. **DigiLocker** (MeitY) mein digital documents original ke barabar valid hain. **UPI** aur **AePS** dono **NPCI** chalata hai; **Aadhaar** (12-digit) **UIDAI** deta hai. **UMANG** ek hi app mein saari sarkari services deta hai, **GeM** sarkari khareed ke liye hai, aur **SWAYAM** (MOOCs) / **DIKSHA** (QR textbooks) digital education ke liye hain.' }
      ]
    },
    {
      id: 't7',
      title: '7. Master Computer Abbreviations and Full Forms (Exam Quick-Reference Compendium)',
      level: 1,
      blocks: [
        { t: 'p', text: 'Direct full-form MCQs are guaranteed free marks in Bihar STET Paper II and BPSC TRE Computer Science — provided you do not fall for subtle one-word distractors (such as *HyperText Transfer Protocol* vs *HyperText Transmission Protocol*, or *Uniform Resource Locator* vs *Universal Resource Locator*). Below is a curated, syllabus-complete master reference organised into three logical domains so you remember *what each acronym actually does*, not just blind letters.' },
        { t: 'h', text: '7.1 Hardware, Booting, Memory and Display Abbreviations' },
        { t: 'table', title: 'Hardware, Firmware, Ports & Display Full Forms', head: ['Abbreviation', 'Exact Full Form', 'One-Line Core Meaning'], rows: [
          ['**CPU**', 'Central Processing Unit', 'Brain of the computer consisting of ALU, CU and Registers'],
          ['**ALU / CU**', 'Arithmetic Logic Unit / Control Unit', 'ALU does math & logic; CU fetches, decodes and coordinates instructions'],
          ['**RAM / ROM**', 'Random Access Memory / Read-Only Memory', 'RAM is volatile working memory; ROM is non-volatile permanent memory'],
          ['**SRAM / DRAM**', 'Static RAM / Dynamic RAM', 'SRAM (flip-flops, fast, used in **Cache**); DRAM (capacitors, needs refresh, main RAM)'],
          ['**PROM / EPROM / EEPROM**', 'Programmable / Erasable Programmable / Electrically Erasable Programmable ROM', 'Non-volatile ROM family; EEPROM / Flash allows electrical erasing (used in BIOS & SSDs)'],
          ['**BIOS / UEFI**', 'Basic Input/Output System / Unified Extensible Firmware Interface', 'Motherboard firmware that initialises hardware and starts the bootloader'],
          ['**POST**', 'Power-On Self-Test', 'Diagnostic hardware check run by BIOS/UEFI immediately on power-on'],
          ['**CMOS**', 'Complementary Metal-Oxide-Semiconductor', 'Low-power battery-backed chip storing BIOS settings and real-time clock'],
          ['**SSD / HDD**', 'Solid-State Drive / Hard Disk Drive', 'SSD uses fast flash memory (no moving parts); HDD uses spinning magnetic platters'],
          ['**USB**', 'Universal Serial Bus', 'Standard plug-and-play interface for peripherals and power delivery'],
          ['**HDMI / VGA**', 'High-Definition Multimedia Interface / Video Graphics Array', 'HDMI carries uncompressed digital video + audio; VGA is legacy analogue video'],
          ['**LCD / LED / OLED**', 'Liquid Crystal Display / Light-Emitting Diode / Organic Light-Emitting Diode', 'OLED pixels emit their own light (no backlight needed → true blacks, thin panels)'],
          ['**GPU / SMPS / UPS**', 'Graphics Processing Unit / Switched-Mode Power Supply / Uninterruptible Power Supply', 'GPU renders graphics & AI; SMPS converts AC to regulated DC; UPS gives battery backup'],
          ['**DPI / PPM**', 'Dots Per Inch / Pages Per Minute', 'DPI measures print/scan resolution; PPM measures printer speed']
        ] },
        { t: 'h', text: '7.2 Software, Character Encoding, Programming and File Format Abbreviations' },
        { t: 'table', title: 'Software, Encoding & Media Format Full Forms', head: ['Abbreviation', 'Exact Full Form', 'One-Line Core Meaning'], rows: [
          ['**OS / GUI / CLI**', 'Operating System / Graphical User Interface / Command-Line Interface', 'GUI uses windows/icons/mouse; CLI uses typed text commands'],
          ['**ASCII**', 'American Standard Code for Information Interchange', '7-bit character encoding representing 128 characters (`A=65`, `a=97`, `0=48`)'],
          ['**UTF / UNICODE**', 'Unicode Transformation Format', 'Universal encoding covering virtually all world scripts including Devanagari (Hindi)'],
          ['**API / SDK / IDE**', 'Application Programming Interface / Software Development Kit / Integrated Development Environment', 'API lets software talk to software; IDE bundles editor + compiler + debugger'],
          ['**PDF**', 'Portable Document Format', 'Adobe-originated fixed-layout document format preserving fonts/layout everywhere'],
          ['**JPEG (JPG)**', 'Joint Photographic Experts Group', '**Lossy** compressed image format ideal for photographs'],
          ['**PNG**', 'Portable Network Graphics', '**Lossless** image format supporting transparent backgrounds'],
          ['**GIF / SVG**', 'Graphics Interchange Format / Scalable Vector Graphics', 'GIF supports 256-colour animations; SVG uses XML math vectors (scales infinitely)'],
          ['**CSV / JSON / XML**', 'Comma-Separated Values / JavaScript Object Notation / eXtensible Markup Language', 'Standard structured data-interchange text formats'],
          ['**SQL / DBMS / RDBMS**', 'Structured Query Language / Database Management System / Relational DBMS', 'SQL queries relational tables managed by an RDBMS (MySQL, PostgreSQL, Oracle)'],
          ['**FOSS / GPL / EULA**', 'Free and Open Source Software / General Public License / End-User License Agreement', 'Core open-source and proprietary software legal terms']
        ] },
        { t: 'h', text: '7.3 Networking, Internet, Security and Cloud Abbreviations' },
        { t: 'table', title: 'Networking, Web & Security Full Forms', head: ['Abbreviation', 'Exact Full Form', 'One-Line Core Meaning'], rows: [
          ['**PAN / LAN / MAN / WAN**', 'Personal / Local / Metropolitan / Wide Area Network', 'Networks classified by increasing geographical coverage'],
          ['**ISP**', 'Internet Service Provider', 'Company providing Internet connectivity (Jio, Airtel, BSNL)'],
          ['**URL / URI**', 'Uniform Resource Locator / Uniform Resource Identifier', 'URL is a web address specifying **where** and **how** to fetch a resource'],
          ['**HTTP / HTTPS**', 'HyperText Transfer Protocol / HTTP Secure', 'Web request-response protocol; HTTPS adds **TLS/SSL** encryption'],
          ['**HTML / CSS**', 'HyperText Markup Language / Cascading Style Sheets', 'HTML structures web page content; CSS controls layout and visual styling'],
          ['**DNS**', 'Domain Name System', 'Phonebook of the Internet translating domain names (`bihar.gov.in`) to IP addresses'],
          ['**DHCP**', 'Dynamic Host Configuration Protocol', 'Automatically assigns IP address, subnet mask and gateway to joining devices'],
          ['**IP / TCP / UDP**', 'Internet Protocol / Transmission Control Protocol / User Datagram Protocol', 'IP routes packets; TCP is reliable connection-oriented; UDP is fast connectionless'],
          ['**MAC / NIC**', 'Media Access Control / Network Interface Card', '48-bit burned-in hardware address on every network card'],
          ['**VPN**', 'Virtual Private Network', 'Creates an encrypted tunnel over a public network for privacy and remote access'],
          ['**FTP / SFTP**', 'File Transfer Protocol / SSH File Transfer Protocol', 'Protocols for uploading and downloading files between client and server'],
          ['**SMTP / POP3 / IMAP**', 'Simple Mail Transfer / Post Office Protocol v3 / Internet Message Access Protocol', 'SMTP **sends** email; POP3/IMAP **receive** email (IMAP syncs across devices)'],
          ['**VoIP / IoT**', 'Voice over Internet Protocol / Internet of Things', 'VoIP carries voice calls over IP; IoT connects smart sensors/appliances'],
          ['**SaaS / PaaS / IaaS**', 'Software / Platform / Infrastructure as a Service', 'The three standard cloud computing service models']
        ] },
        { t: 'callout', kind: 'trap', title: 'Top 8 One-Word Full-Form Traps in Exams', text: 'Watch out for wrong look-alike words: (1) **URL** = **Uniform** (NOT Universal) Resource Locator; (2) **HTTP** = HyperText **Transfer** (NOT Transmission) Protocol; (3) **BIOS** = **Basic** (NOT Binary) Input/Output System; (4) **POST** = Power-On **Self-Test** (NOT System Test); (5) **PNG** = Portable **Network** Graphics (NOT New Graphics); (6) **DHCP** = Dynamic **Host** Configuration Protocol (NOT Hypertext); (7) **OLED** = **Organic** Light-Emitting Diode (NOT Optical); (8) **DNS** = Domain Name **System** (NOT Server, though DNS servers run the system).' },
        { t: 'example', n: '7.1', level: 1, title: 'Spotting subtle full-form traps and functional differences', problem: 'Answer each quick-fire exam check: (a) Which image format is lossless and supports transparency — JPEG or PNG? (b) Which protocol sends outgoing emails and which two protocols retrieve incoming emails? (c) Expand `POST`, `DHCP`, `OLED` and `URL` verbatim.', recognise: 'Pair every acronym with both its exact spelling and its technical function.', method: 'Recall the exact canonical wording without substituting synonyms.', steps: [
          '(a) **PNG** (*Portable Network Graphics*) uses lossless compression and supports alpha transparency; JPEG (*Joint Photographic Experts Group*) is lossy and does not support transparency.',
          '(b) **SMTP** (*Simple Mail Transfer Protocol*) sends/relays outgoing emails; **POP3** (*Post Office Protocol v3*) and **IMAP** (*Internet Message Access Protocol*) retrieve incoming emails.',
          '(c) `POST` = **Power-On Self-Test**; `DHCP` = **Dynamic Host Configuration Protocol**; `OLED` = **Organic Light-Emitting Diode**; `URL` = **Uniform Resource Locator**.'
        ], answer: '(a) PNG; (b) Send: SMTP, Receive: POP3 and IMAP; (c) Power-On Self-Test, Dynamic Host Configuration Protocol, Organic Light-Emitting Diode, Uniform Resource Locator.', verify: 'Check every bolded keyword: *Uniform* (not Universal), *Host* (not Hypertext), *Organic* (not Optical), *Self-Test* (not System Test).' },
        { t: 'hinglish', text: '**Hinglish recap:** Full forms mein ek shabd ka farq poora number kaat sakta hai! Yaad rakho: URL mein **Uniform** (Universal nahi), HTTP mein **Transfer** (Transmission nahi), BIOS mein **Basic** (Binary nahi), POST mein **Self-Test**, OLED mein **Organic**, DHCP mein **Host**, aur PNG = **Portable Network Graphics** (lossless + transparent). Email bhejne ke liye **SMTP** aur padhne ke liye **POP3/IMAP**!' }
      ]
    }
,
    {
      id: 't8',
      title: '8. Computational Thinking and Problem Solving (NCERT Class 11 Foundation)',
      level: 2,
      blocks: [
        { t: 'p', text: 'Computers are extraordinarily fast at executing arithmetic and comparisons, yet they possess zero intuition of their own: a computer cannot solve a problem until a human formulates an exact, unambiguous procedure for it. **Computational Thinking** — a central theme of **NCERT Class 11 Computer Science (Chapter 4: Introduction to Problem Solving)** — is the disciplined thought process of breaking down a complex real-world problem, spotting underlying structure, filtering out irrelevant noise, and designing a step-by-step solution that a computer (or another person) can carry out reliably.' },
        { t: 'svg', svg: ctPillarsSvg, title: 'The Four Pillars of Computational Thinking and the 4-Step Problem-Solving Cycle', caption: 'Computational thinking bridges the gap between an informal human problem statement and working, verified computer code.' },
        { t: 'h', text: '8.1 The Four Steps of Problem Solving (NCERT Class 11)' },
        { t: 'p', text: 'Jumping straight into typing code without planning is the most common cause of buggy programs. NCERT Class 11 formalises software problem solving into **four sequential stages**:' },
        { t: 'list', items: [
          '**Step 1 — Analysing the Problem:** Read and understand the problem statement thoroughly before touching the keyboard. Identify the **exact inputs** (what data is given and its valid range/types), the **required processing** (formulas, rules, edge cases), and the **expected outputs** (format and precision). A clear **Problem Statement** prevents solving the wrong problem.',
          '**Step 2 — Developing an Algorithm:** Design a finite, precise, step-by-step logical procedure to transform the inputs into the outputs. Algorithms are language-independent (they work whether you later code in Python, C++ or Java) and are usually represented using **flowcharts** or **pseudocode**.',
          '**Step 3 — Coding:** Translate the verified algorithm into a specific high-level programming language (such as Python, C or Java) following its exact grammar (syntax) and naming conventions.',
          '**Step 4 — Testing and Debugging:** Execute the program against diverse **test cases** — normal inputs, **boundary/edge cases** (like `0`, negative numbers, empty lists, exact cutoff marks), and invalid inputs — to confirm it meets specifications. Whenever an error (bug) surfaces, locate its root cause and fix it (**debugging**). After deployment, ongoing **maintenance** adapts the software to new requirements.'
        ] },
        { t: 'h', text: '8.2 The Four Pillars of Computational Thinking' },
        { t: 'table', title: 'Four Pillars of Computational Thinking Explained', head: ['Pillar', 'Core Meaning', 'Everyday / CS Example'], rows: [
          ['**1. Decomposition**', 'Breaking a large, intimidating problem into smaller, independent, manageable sub-problems (modules) that can be solved and tested separately.', 'Splitting an e-commerce app into Login, Product Search, Shopping Cart, Payment Gateway and Order Tracking modules.'],
          ['**2. Pattern Recognition**', 'Observing similarities, recurring structures, trends or repeated rules across sub-problems or datasets so one general solution replaces repetitive work.', 'Noticing that calculating GPA for 500 students follows the exact same weighted-average formula → replace 500 manual blocks with one loop/function.'],
          ['**3. Abstraction**', 'Filtering out irrelevant low-level details and keeping **only** the essential attributes and behaviour needed to model and solve the problem.', 'A metro route map shows station names and interchange lines while omitting street widths, buildings and exact GPS curves; a Student class keeps `rollNo` and `marks` while ignoring hair colour.'],
          ['**4. Algorithm Design**', 'Formulating a clear, ordered, finite set of step-by-step instructions that takes valid inputs and always terminates with the correct output.', 'Writing a step-by-step recipe/flowchart to find the greatest common divisor (GCD) or sort roll numbers in ascending order.']
        ] },
        { t: 'callout', kind: 'analogy', title: 'Planning a School Annual Function with the 4 Pillars', text: '**Decomposition:** Split the function into Stage Setup, Invitations, Sound System, Cultural Schedule and Refreshments. **Pattern Recognition:** Notice every dance/speech item needs the same 3 checks (mic test, backdrop, timer). **Abstraction:** On the Principal’s master schedule, show only *Time, Item Name and Coordinator* — hide cable lengths and chair brand names. **Algorithm Design:** Write the exact minute-by-minute run sheet from 10:00 AM Welcome to 1:00 PM National Anthem.' },
        { t: 'h', text: '8.3 Five Mandatory Characteristics of a Good Algorithm (NCERT Class 11)' },
        { t: 'p', text: 'Not every vague set of instructions qualifies as an algorithm. Following Donald Knuth and NCERT Class 11, a valid algorithm must satisfy **five strict properties**:' },
        { t: 'list', items: [
          '**1. Precision (Definiteness):** Every step must be crystal clear and unambiguous — never write *"add a few numbers"*; write *"add the first `N` integers from `1` to `N`"* .',
          '**2. Uniqueness:** Results of each step are uniquely defined and depend strictly on the input and the results of preceding steps (deterministic behaviour).',
          '**3. Finiteness:** The algorithm **must terminate after a finite number of steps** for all valid inputs. A loop that runs forever (`while True:` with no exit) violates finiteness and is **not** a valid algorithm.',
          '**4. Input:** The algorithm receives **zero or more** well-defined inputs from outside.',
          '**5. Output:** The algorithm must produce **at least one** well-defined output (a procedure that produces no result at all solves nothing).'
        ] },
        { t: 'callout', kind: 'trap', title: 'Exam Trap: Zero Inputs Allowed, Zero Outputs NOT Allowed!', text: 'MCQs love testing Knuth’s classic rule: an algorithm can have **zero or more inputs** (for example, an algorithm that prints the first 10 prime numbers takes 0 external inputs), **but** it MUST produce **at least one output** and MUST finish in **finite steps**.' },
        { t: 'example', n: '8.1', level: 2, title: 'Applying the 4 Pillars of Computational Thinking to a School Result Portal', problem: 'A state board needs to build a software system that processes marks of 1,00,000 students across 5 subjects, prints grade cards, and generates the Top-10 merit list. Show explicitly how each of the four pillars of Computational Thinking applies to this task.', recognise: 'Map the problem cleanly to Decomposition, Pattern Recognition, Abstraction, and Algorithm Design without mixing them up.', method: 'Identify sub-modules (Decomposition), repeating calculations (Pattern Recognition), essential vs ignored student fields (Abstraction), and ordered logic (Algorithm Design).', steps: [
          '**Decomposition:** Divide the system into four sub-problems: (i) Data entry & validation of marks, (ii) Total/percentage/grade calculation, (iii) Sorting students by total marks to extract Top-10, and (iv) Printing individual grade cards.',
          '**Pattern Recognition:** Recognise that every student’s 5-subject percentage (`Total / 5`) and grade slab (`>=90 A+`, `>=75 A`, `>=40 Pass`, `<40 Fail`) follow the exact same rule, so one reusable function inside a loop handles all 1,00,000 students.',
          '**Abstraction:** Retain only essential data attributes (`RollNo`, `Name`, `Subject1..5`, `Total`, `Grade`) and ignore irrelevant details such as student height, home wall colour or pen brand.',
          '**Algorithm Design:** Define exact finite steps: Read 5 marks → validate each is in `0..100` → compute `Total` and `Percentage` → assign `Grade` via `IF-ELSE` ladder → sort descending by `Total` → output first 10 records and individual cards.'
        ], answer: 'Decomposition = 4 modules; Pattern Recognition = uniform percentage/grade rule in a loop; Abstraction = keeping only RollNo, Name, Marks; Algorithm Design = exact finite processing sequence.', verify: 'Check that Abstraction hides irrelevant details rather than splitting tasks (splitting tasks is Decomposition!).' },
        { t: 'hinglish', text: '**Hinglish recap:** Problem solving ke 4 steps hain: **Analyse → Design Algorithm → Code → Test & Debug**. Computational Thinking ke 4 pillars hain: **Decomposition** (badi problem ko chhote hisson mein todna), **Pattern Recognition** (similar rules pehchanna), **Abstraction** (faltu details chhupakar sirf zaroori cheezein rakhna), aur **Algorithm Design** (exact step-by-step finite tareeka). Achhe algorithm mein **0 ya zyada inputs**, **kam se kam 1 output**, aur **finiteness** (loop rukna chahiye) zaroori hai!' }
      ]
    },
    {
      id: 't9',
      title: '9. Algorithms, Flowcharts, Pseudocode, Dry-Run Trace Tables and Algorithm Efficiency',
      level: 3,
      blocks: [
        { t: 'p', text: 'Once an algorithm is conceived, programmers represent it visually using a **Flowchart** or textually using **Pseudocode** before writing real code. Both representations are completely independent of any specific programming language syntax, making them easy to review, verify with a **dry-run trace table**, and compare for speed and memory efficiency.' },
        { t: 'h', text: '9.1 Standard ANSI/ISO Flowchart Symbols' },
        { t: 'p', text: 'A **flowchart** is a graphical diagram that depicts the sequence of operations and decision branches in an algorithm using standardised geometric shapes linked by directional arrows (**flowlines**). Every shape carries an exact, universally tested meaning:' },
        { t: 'svg', svg: flowchartSvg, title: 'Standard Flowchart Symbols and Worked Even/Odd Flowchart', caption: 'Left: the core ANSI/ISO shapes tested in STET and BPSC TRE. Right: a complete single-decision flowchart checking whether an input integer N is Even or Odd.' },
        { t: 'table', title: 'Standard Flowchart Symbols and Exam Rules', head: ['Shape / Symbol', 'Official Name', 'Exact Purpose', 'Arrow Rule'], rows: [
          ['**Oval / Rounded Pill**', 'Terminator (Start / Stop)', 'Marks the entry (`START`) and exit (`STOP` / `END`) of the flowchart.', '`START` has 1 outgoing arrow; `STOP` has incoming arrow(s) only.'],
          ['**Parallelogram**', 'Input / Output (I/O)', 'Reads input from user/file (`INPUT N`, `READ A, B`) or displays output (`PRINT Sum`).', '1 incoming, 1 outgoing arrow.'],
          ['**Rectangle**', 'Process / Computation', 'Performs arithmetic calculation, variable assignment or data manipulation (`Sum = Sum + i`).', '1 incoming, 1 outgoing arrow.'],
          ['**Diamond (Rhombus)**', 'Decision / Branching', 'Tests a Boolean condition (`N > 0?`, `R == 0?`, `i <= N?`) and splits control flow.', '1 incoming arrow; **2 outgoing arrows** labelled **Yes/True** and **No/False**.'],
          ['**Arrow (Line)**', 'Flowline', 'Connects shapes and indicates the exact direction of execution flow.', 'Usually flows top-to-bottom and left-to-right.'],
          ['**Small Circle**', 'On-page Connector', 'Links two distant parts of a complex flowchart on the same page using matching letters (`A` → `A`).', 'Avoids messy crossing lines.'],
          ['**Pentagon (Home Plate)**', 'Off-page Connector', 'Continues a large flowchart onto a different page.', 'Labelled with page/symbol reference.']
        ] },
        { t: 'h', text: '9.2 Pseudocode and the Three Fundamental Control Structures' },
        { t: 'p', text: '**Pseudocode** (literally *"not real code"*) expresses an algorithm in crisp, structured English keywords mixed with mathematical notation — readable by humans yet close enough to code to translate effortlessly into Python, C or Java. Every structured algorithm is built from just **three control structures** (Böhm–Jacopini theorem):' },
        { t: 'list', items: [
          '**1. Sequence:** Statements execute strictly one after another from top to bottom (e.g., `INPUT L, B` → `Area = L * B` → `PRINT Area`).',
          '**2. Selection (Branching / Decision):** Chooses between alternative paths based on a condition (`IF condition THEN ... ELSE ... ENDIF`). Used for Pass/Fail, Even/Odd, Leap Year or Largest of 3 numbers.',
          '**3. Iteration (Repetition / Looping):** Repeats a block of statements while a condition holds (`WHILE condition DO ... ENDWHILE`, `FOR i = 1 TO N DO ... ENDFOR`). Used for sums, factorials, tables and searching arrays.'
        ] },
        { t: 'h', text: '9.3 Dry-Run Trace Tables: Verifying Algorithms by Hand' },
        { t: 'p', text: 'A **dry run** is the manual, step-by-step execution of an algorithm or flowchart on paper using a **trace table** — a table with one column for each variable, condition and output, and one row for each step or loop iteration. Dry-running catches off-by-one loop bugs (`i < N` vs `i <= N`), uninitialised variables, and infinite loops *before* you ever touch a compiler. In STET and BPSC TRE exams, you are frequently given a 6-line pseudocode or flowchart and asked: *"What will be printed when `N = 4`?"* Always build a quick 4-row trace table instead of guessing in your head!' },
        { t: 'example', n: '9.1', level: 2, title: 'Dry-run trace table: Computing Factorial of N = 4', problem: 'Trace the following pseudocode for input `N = 4` and find the exact output printed:\n`INPUT N` ; `fact = 1` ; `i = 1` ; `WHILE i <= N DO` `{ fact = fact * i ; i = i + 1 }` ; `PRINT fact`.', recognise: 'Iterative loop multiplying `fact` by `i` from `1` through `N` inclusive.', method: 'Create a trace table tracking `i`, condition `i <= 4`, updated `fact`, and updated `i` after every iteration.', steps: [
          'Initialisation: `N = 4`, `fact = 1`, `i = 1`.',
          'Iteration 1: Check `1 <= 4` (TRUE) → `fact = 1 × 1 = 1`; `i = 1 + 1 = 2`.',
          'Iteration 2: Check `2 <= 4` (TRUE) → `fact = 1 × 2 = 2`; `i = 2 + 1 = 3`.',
          'Iteration 3: Check `3 <= 4` (TRUE) → `fact = 2 × 3 = 6`; `i = 3 + 1 = 4`.',
          'Iteration 4: Check `4 <= 4` (TRUE) → `fact = 6 × 4 = 24`; `i = 4 + 1 = 5`.',
          'Iteration 5 check: `5 <= 4` (FALSE) → Loop terminates; executes `PRINT fact` → prints **`24`**.'
        ], answer: 'Output printed is `24` (and final loop counter `i` upon exit is `5`).', verify: 'Check `4! = 4 × 3 × 2 × 1 = 24`. Also test the boundary case `N = 0`: `1 <= 0` is FALSE immediately, so it prints `fact = 1`, which is mathematically right (`0! = 1`)!' },
        { t: 'example', n: '9.2', level: 3, title: 'Dry-run trace table: Counting and summing digits of N = 347', problem: 'Trace this loop for `N = 347` (where `%` is modulo remainder and `//` is integer division):\n`s = 0` ; `c = 0` ; `WHILE N > 0 DO` `{ d = N % 10 ; s = s + d ; c = c + 1 ; N = N // 10 }` ; `PRINT c, s`. What values of `c` and `s` are printed?', recognise: '`N % 10` extracts the last digit; `N // 10` chops off the last digit. So `c` counts digits and `s` sums them.', method: 'Track `N`, `d`, `s`, and `c` across every pass of the `WHILE` loop.', steps: [
          'Start: `N = 347`, `s = 0`, `c = 0`.',
          'Pass 1 (`347 > 0` TRUE): `d = 347 % 10 = 7`; `s = 0 + 7 = 7`; `c = 0 + 1 = 1`; `N = 347 // 10 = 34`.',
          'Pass 2 (`34 > 0` TRUE): `d = 34 % 10 = 4`; `s = 7 + 4 = 11`; `c = 1 + 1 = 2`; `N = 34 // 10 = 3`.',
          'Pass 3 (`3 > 0` TRUE): `d = 3 % 10 = 3`; `s = 11 + 3 = 14`; `c = 2 + 1 = 3`; `N = 3 // 10 = 0`.',
          'Check 4 (`0 > 0` FALSE): Loop exits. Prints `c = 3` and `s = 14`.'
        ], answer: '`c = 3` (number of digits) and `s = 14` (sum of digits).', verify: '`347` has `3` digits (`3`, `4`, `7`) and `3 + 4 + 7 = 14`. Edge-case insight: for `N = 0`, this `WHILE N > 0` loop prints `c = 0`, showing why boundary testing matters!' },
        { t: 'h', text: '9.4 Verifying and Comparing Algorithms: Correctness, Time and Space Efficiency' },
        { t: 'p', text: 'Two completely different algorithms can solve the exact same problem correctly — for instance, finding whether a roll number exists in a sorted list of `1,000,000` students. How do computer scientists decide which algorithm is better? By comparing **Time Complexity** (how the number of elementary operations grows with input size `n`) and **Space Complexity** (how much extra memory/RAM the algorithm consumes):' },
        { t: 'table', title: 'Comparing Two Classic Algorithms for Searching a Sorted List of n Items', head: ['Algorithm', 'Strategy', 'Worst-Case Comparisons (`n = 1,000,000`)', 'Time Complexity', 'Requirement'], rows: [
          ['**Linear Search**', 'Check every element one by one from index `0` to `n − 1`.', 'Up to **1,000,000** checks', '`O(n)` (Linear)', 'Works on sorted OR unsorted lists'],
          ['**Binary Search**', 'Compare with middle element; discard half the remaining list each step.', 'At most **20** checks (`log_{2}(1,000,000) ≈ 19.93`)', '`O(log n)` (Logarithmic)', 'List **MUST be sorted** first']
        ] },
        { t: 'callout', kind: 'exam', title: 'Verifying Correctness: Why Test Cases Matter', text: 'In NCERT Class 11, **verification** means checking that an algorithm produces the right output not only for typical inputs, but also for **boundary inputs** (e.g., `N = 0`, `N = 1`, negative numbers, equal numbers like `a = b = 5` in a "find largest" flowchart) and terminates cleanly without entering an infinite loop.' },
        { t: 'hinglish', text: '**Hinglish recap:** Flowchart ke 5 symbols bilkul rat lo: **Oval** = Start/Stop, **Parallelogram** = Input/Output, **Rectangle** = Process/Calculation, **Diamond** = Decision (Yes/No), **Arrow** = Flow direction. Pseudocode human-readable logic hai jo teen structures (**Sequence, Selection, Iteration**) se banta hai. Exam mein koi bhi loop aaye toh hawa mein guess mat karo — 30 second mein **Dry-Run Trace Table** bana lo, 100 % sahi answer aayega!' }
      ]
    },
    {
      id: 't10',
      title: '10. Types of Programming Errors, Debugging Techniques and High-Yield Exam Strategy',
      level: 3,
      blocks: [
        { t: 'p', text: 'Even experienced software engineers rarely write bug-free code on the first attempt. A defect in a program that causes it to fail to compile, crash unexpectedly, or produce wrong results is called a **bug**, and the systematic process of finding and fixing bugs is called **debugging** (popularised after a real moth was found trapped in a relay of the Harvard Mark II computer in 1947). NCERT Class 11 and all Bihar CS exams classify programming errors into **three fundamental categories**: **Syntax Errors**, **Logical Errors**, and **Run-Time Errors**.' },
        { t: 'h', text: '10.1 Syntax Errors vs Logical Errors vs Run-Time Errors' },
        { t: 'table', title: 'Complete Comparison of the Three Programming Error Types', head: ['Feature', 'Syntax Error (Compile-Time)', 'Run-Time Error (Exception)', 'Logical Error (Semantic Bug)'], rows: [
          ['**What went wrong?**', 'Violation of the language’s grammar/punctuation rules.', 'Syntactically valid code attempts an impossible/illegal operation while running.', 'Syntactically valid code runs cleanly to completion, but implements the **wrong formula or logic**.'],
          ['**When detected?**', 'Before execution (during compilation / parsing).', 'During program execution (program crashes or raises an exception).', 'Only when a human or test suite inspects the **wrong output**!'],
          ['**Does program execute?**', 'No (compiler refuses to build; interpreter halts at parse).', 'Starts executing, then aborts abnormally mid-run unless caught.', 'Yes — runs from start to finish with zero error messages.'],
          ['**Difficulty to find**', '**Easiest** (compiler/IDE points to the exact line number).', '**Moderate** (stack trace pinpoints the crashing line and exception type).', '**Hardest to find!** (No compiler warning and no crash — only wrong answers.)'],
          ['**Concrete examples**', 'Missing semicolon `;` in C/Java, missing colon `:` after `if` in Python, misspelled keyword `pritn(x)`, unmatched parenthesis `((a+b)`.', 'Division by zero (`10 / 0`), opening a missing file (`FileNotFoundError`), array index out of bounds, invalid type cast (`int("abc")`), memory overflow.', 'Writing `avg = a + b / 2` instead of `(a + b) / 2`, using `<` instead of `>`, off-by-one loop (`i < N` instead of `i <= N`), using `+` instead of `*` for area.']
        ] },
        { t: 'callout', kind: 'trap', title: 'The #1 Most Repeated Error MCQ in STET & BPSC TRE', text: 'Question: *"Which type of programming error is the hardest to detect and fix?"* Answer: **Logical error** — because neither the compiler nor the operating system flags any error message; the program executes smoothly and outputs a plausible-looking but **incorrect** result!' },
        { t: 'example', n: '10.1', level: 2, title: 'Classifying Syntax, Logical and Run-Time errors in four code snippets', problem: 'Classify each of the following bugs as a **Syntax Error**, **Logical Error**, or **Run-Time Error**:\n(a) `if marks >= 40 print("Pass")` in Python (missing colon `:`)\n(b) `average = a + b / 2` to compute the average of `a = 10` and `b = 20`\n(c) `speed = distance / time` when the user inputs `time = 0`\n(d) `open("report.txt")` when `report.txt` does not exist in the folder.', recognise: 'Check grammar violation → Syntax; crashes mid-run on valid syntax → Run-time; runs without crashing but outputs wrong number → Logical.', method: 'Test each snippet against parser rules, execution safety, and mathematical correctness.', steps: [
          '(a) Missing `:` after the `if` condition breaks Python’s grammar rules before execution even begins → **Syntax Error**.',
          '(b) `average = a + b / 2` has valid syntax and never crashes, but operator precedence divides `b` by `2` first: `10 + (20 / 2) = 20.0` instead of `(10 + 20) / 2 = 15.0` → **Logical Error**.',
          '(c) `distance / 0` has valid syntax, yet dividing by zero is mathematically undefined and throws `ZeroDivisionError` during execution → **Run-Time Error**.',
          '(d) `open("report.txt")` has valid syntax, yet the missing file causes `FileNotFoundError` during execution → **Run-Time Error**.'
        ], answer: '(a) Syntax Error, (b) Logical Error, (c) Run-Time Error, (d) Run-Time Error.', verify: 'Verify (b): `(10 + 20) / 2 = 15.0`, whereas `10 + 20 / 2 = 20.0`. Because no crash occurs, only testing reveals this logical bug.' },
        { t: 'h', text: '10.2 Practical Debugging and Testing Techniques' },
        { t: 'p', text: 'Modern developers combine structured testing with systematic debugging tools to eliminate all three error classes:' },
        { t: 'list', items: [
          '**Dry-Run Trace Tables:** Hand-tracing variable values line by line (as practised in Topic 9) is the fastest way to catch logical errors in small loops and exams.',
          '**Print / Logging Statements:** Inserting temporary `print()` statements inside loops or branches reveals intermediate variable values and confirms which branch actually executed.',
          '**Interactive IDE Debugger:** Setting **breakpoints** (pausing execution at a chosen line), **stepping over/into** instructions one line at a time, and inspecting a **Watch window** of live variable values.',
          '**Exception Handling (`try...except` / `try...catch`):** Proactively catching predictable **run-time errors** (like zero denominators, invalid user input or missing files) so the program recovers gracefully with a friendly message instead of crashing.',
          '**Unit, Integration and Boundary Testing:** Testing individual functions (**unit testing**), testing modules together (**integration testing**), and explicitly testing edge values (`0`, `-1`, max size, empty string) where off-by-one bugs hide.'
        ] },
        { t: 'h', text: '10.3 High-Yield Exam Facts & 15-Minute Revision Strategy (FUN.4 + FUN.5 + FUN.6)' },
        { t: 'p', text: 'Before your Bihar STET Paper II or BPSC TRE Computer Science exam, do a rapid three-pass check across all three syllabus chapters covered here:' },
        { t: 'list', items: [
          '**Pass 1 — FUN.4 (Software & Licensing, 5 mins):** Revise the 4 System Software pillars (OS, Drivers, Firmware/BIOS, Translators); Compiler vs Interpreter table; **Linker** (resolves external references on disk) vs **Loader** (loads `.exe` into RAM); 1GL–5GL examples (`SQL` = 4GL, `Prolog` = 5GL); **Freeware ≠ FOSS**; **GPL** (copyleft) vs **MIT/Apache 2.0** (permissive, Apache has patent grant).',
          '**Pass 2 — FUN.5 (Office Tools, Digital India & Abbreviations, 5 mins):** Revise **Mail Merge** (Main Document + Data Source); **Transition** (slide-to-slide) vs **Animation** (object inside slide); tricky shortcuts (`Ctrl+E`, `Ctrl+H`, `Ctrl+K`, `Ctrl+M`, `F5`, `Shift+F5`); Excel `$` locking (`A1`, `$A$1`, `$A1`, `A$1`); `COUNT` vs `COUNTA` vs `AVERAGE` (remember `0` counts!); `VLOOKUP(..., FALSE)`; G2C/G2B/G2G/G2E; **Digital India** (1 July 2015), **DigiLocker** (MeitY), **UPI & AePS** (NPCI), **Aadhaar** (UIDAI), **UMANG**, **GeM**, **SWAYAM**, **DIKSHA**; and the top 8 one-word full-form traps.',
          '**Pass 3 — FUN.6 (Computational Thinking, Flowcharts & Errors, 5 mins):** Revise the 4 Problem-Solving Steps (Analyse → Algorithm → Code → Test/Debug); the 4 CT Pillars (**Decomposition, Pattern Recognition, Abstraction, Algorithm Design**); Knuth’s 5 properties (0+ inputs, ≥1 output, finiteness); 5 Flowchart symbols (Oval, Parallelogram, Rectangle, Diamond, Arrow); always draw a quick trace table for loop MCQs; and remember **Logical Error = hardest to find**, **Syntax = compile-time**, **Run-time = division by zero / file missing**.'
        ] },
        { t: 'callout', kind: 'recognise', title: 'Exam-Hall Time Saver', text: 'In Bihar STET / BPSC TRE papers, FUN.4, FUN.5 and FUN.6 questions take **20–40 seconds each** and carry almost zero ambiguity when your definitions and Excel/trace rules are sharp. Lock these marks in early so you have extra time for OS scheduling, SQL joins and Boolean algebra!' },
        { t: 'hinglish', text: '**Hinglish recap:** Programming errors 3 tarah ke hote hain: **Syntax error** (grammar ki galti — compiler/interpreter turant pakad leta hai), **Run-time error** (chalte waqt crash — jaise `10/0` ya missing file), aur **Logical error** (program bina crash hue **galat output** deta hai — yeh **sabse mushkil** hota hai dhoondhna!). Debugging ke liye trace table, print statements, debugger breakpoints aur `try-except` use karo.' }
      ]
    }
  ],
  summary: {
    points: [
      'Software taxonomy: System software (OS, device drivers, firmware like BIOS/UEFI, language translators) runs the machine; Application software (general-purpose & customised) serves end users; Utility software (antivirus, compression, defragmenter, backup) maintains it; Middleware (JDBC, Kafka, API gateways) bridges distributed apps.',
      'Translators & Pipeline: Assembler (2GL → 1GL), Compiler (whole 3GL program → object code, fast run), Interpreter (line-by-line, easy debug). Linker resolves external references and builds the executable on disk; Loader loads the executable into RAM.',
      'Five Language Generations: 1GL Machine (binary) → 2GL Assembly (mnemonics) → 3GL HLL (C, Java, Python) → 4GL Declarative (SQL, MATLAB) → 5GL Logic/AI (Prolog).',
      'Licensing: FOSS (open source + 4 freedoms) vs Proprietary (closed, paid) vs Freeware (free, closed) vs Shareware (trial then pay, closed) vs Public Domain. GNU GPL is strong copyleft; MIT and Apache 2.0 are permissive (Apache adds explicit patent grant).',
      'Office Tools: Mail Merge = Main Document + Data Source; Slide Transition = between slides vs Animation = objects inside a slide; key shortcuts: Ctrl+H (Replace), Ctrl+K (Hyperlink), Ctrl+E (Centre), Ctrl+M (New Slide), F5 (Slide 1), Shift+F5 (Current Slide).',
      'Spreadsheets: `$` freezes the coordinate immediately after it (`A1` relative, `$A$1` absolute, `$A1`/`A$1` mixed). `COUNT` counts numbers only (including `0`); `COUNTA` counts all non-empty cells; `AVERAGE = SUM / COUNT`; `VLOOKUP(..., FALSE)` performs exact vertical lookup; Pivot Tables summarise large data interactively.',
      'Digital India & E-Governance: G2C (DigiLocker, UMANG, RTPS), G2B (GeM, GST), G2G (e-Office, PFMS), G2E (e-HRMS). Digital India (1 July 2015); UPI & AePS by NPCI; Aadhaar (12-digit) by UIDAI; SWAYAM (MOOCs, 4 quadrants) & DIKSHA (NCERT QR textbooks).',
      'Computational Thinking (NCERT Class 11): 4 steps (Analyse, Design Algorithm, Code, Test/Debug); 4 pillars (Decomposition, Pattern Recognition, Abstraction, Algorithm Design); good algorithms have 0+ inputs, ≥1 output, precision, uniqueness and finiteness.',
      'Flowcharts & Errors: Oval (Start/Stop), Parallelogram (I/O), Rectangle (Process), Diamond (Decision), Arrows (Flow). Syntax errors = compile-time grammar bugs; Run-time errors = execution crashes (`10/0`, missing file); Logical errors = wrong output without crashing (hardest to detect).'
    ],
    terms: [
      ['Firmware', 'Permanent low-level software stored in non-volatile ROM/Flash on hardware (e.g., BIOS/UEFI).'],
      ['Middleware', 'Software layer connecting OS/network with distributed applications (e.g., JDBC, Kafka, API Gateway).'],
      ['Linker vs Loader', 'Linker combines object files + libraries to resolve external references into an executable; Loader loads that executable into RAM.'],
      ['Copyleft (GPL)', 'Open-source licensing rule requiring any distributed derivative work to remain open under the same licence.'],
      ['Mail Merge', 'Word processing feature merging a fixed Main Document with a variable Data Source to create mass personalised documents.'],
      ['Absolute Reference (`$A$1`)', 'Spreadsheet cell address locked on both column and row so it does not shift when copied.'],
      ['Pivot Table', 'Interactive spreadsheet summary tool grouping and aggregating large tables across Rows, Columns, Values and Filters.'],
      ['AePS / UPI / DigiLocker', 'India Stack DPI: NPCI’s Aadhaar biometric banking (AePS), instant VPA payments (UPI), and MeitY’s legally valid document wallet (DigiLocker).'],
      ['Abstraction', 'Computational thinking pillar that hides irrelevant details and keeps only essential features of a problem.'],
      ['Dry-Run Trace Table', 'Step-by-step manual table recording variable values across every iteration to verify an algorithm before coding.'],
      ['Logical Error', 'Bug where syntactically valid code runs without crashing but produces incorrect output — the hardest error to detect.']
    ],
    mistakes: [
      'Confusing Freeware (free price, closed source) with Free/Open Source Software (open source + 4 freedoms).',
      'Swapping Linker and Loader: Linker resolves external references on disk; Loader loads the executable into RAM.',
      'Forgetting that `0` IS counted as a number by `COUNT` and `AVERAGE`, while text and blanks are ignored.',
      'Mixing up Slide Transitions (between slides) with Animations (objects inside a slide), or `F5` (from Slide 1) with `Shift+F5` (from current slide).',
      'Writing Universal instead of **Uniform** in URL, Transmission instead of **Transfer** in HTTP, or Optical instead of **Organic** in OLED.',
      'Assuming an algorithm cannot have 0 inputs (it CAN have 0 inputs, but MUST have ≥1 output and MUST terminate in finite steps).',
      'Calling a `ZeroDivisionError` a logical error — dividing by zero crashes the program during execution, making it a **run-time error**.'
    ]
  },
  formulaSheet: [
    ['Spreadsheet Copy Shift', 'Target coordinate = Source coordinate + (Δc, Δr) for every part WITHOUT a `$` sign'],
    ['Excel `AVERAGE(range)`', '`SUM(numeric cells) / COUNT(numeric cells)` — ignores text & blanks, INCLUDES `0`'],
    ['Excel Cell Count Identity', '`COUNTA(range) + COUNTBLANK(range) = Total cells in range`'],
    ['Excel `VLOOKUP` Exact Match', '`=VLOOKUP(lookup_val, table_range, col_index, FALSE)` — searches leftmost column only'],
    ['Mail Merge Total Pages', '`Total Pages = (Number of Data Rows excluding Header) × (Pages in Main Document)`'],
    ['Flowchart Core Shapes', 'Oval = Start/Stop | Parallelogram = I/O | Rectangle = Process | Diamond = Decision'],
    ['Search Complexity Comparison', 'Linear Search = `O(n)` (any list) vs Binary Search = `O(log n)` (sorted list only)'],
    ['Error Detection Rule', 'Won’t compile = Syntax | Crashes mid-run = Run-time | Runs fine, wrong answer = Logical']
  ],
  exam: {
    focus: [
      'Direct MCQs on System vs Application vs Utility software, Firmware (BIOS/POST), Linker vs Loader, Compiler vs Interpreter, and 1GL–5GL examples.',
      'Software licensing contrasts: Open Source vs Freeware vs Shareware, and GPL (copyleft) vs MIT/Apache 2.0 (permissive).',
      'Applied spreadsheet numericals: copying formulas with `A1`, `$A$1`, `$A1`, `A$1`; evaluating `SUM`, `AVERAGE`, `COUNT`, `COUNTA`, `COUNTIF`, `IF`, `MIN`, `MAX`, `VLOOKUP`.',
      'Office tools & Digital India: Mail Merge inputs, Transitions vs Animations, shortcuts (`Ctrl+H/K/E/M`, `F5`, `Shift+F5`), G2C/G2B/G2G/G2E, DigiLocker, UPI, AePS, UMANG, GeM, SWAYAM, DIKSHA, and full forms.',
      'NCERT Class 11 Computational Thinking: 4 pillars, 4 problem-solving steps, standard flowchart symbols, short loop dry-run outputs, and Syntax vs Logical vs Run-time error identification.'
    ],
    note: 'No official STET/TRE PYQ texts are included because verified papers with official keys are not in the repository; all practice items below are AI-generated (labelled).'
  },
  sources: [
    { label: 'NCERT Class 11 Computer Science — Chapter 1 (Computer System) & Chapter 4 (Introduction to Problem Solving)' },
    { label: 'NCERT Class 11 Informatics Practices — Computer System & Emerging Trends' },
    { label: 'P.K. Sinha & Priti Sinha, Computer Fundamentals, 8th ed. (Software, Languages & Office Tools)' },
    { label: 'MeitY Digital India, DigiLocker, UMANG, NPCI (UPI/AePS), UIDAI (Aadhaar) & MoE (SWAYAM/DIKSHA) Official Portals' },
    { label: 'Free Software Foundation (GNU GPL) & Open Source Initiative (MIT / Apache 2.0 License Definitions)' }
  ],
  practice: [
    { id: 'p1', type: 'mcq', difficulty: 'E', q: 'Which of the following is an example of Firmware?', options: ['LibreOffice Writer', 'Motherboard BIOS / UEFI', '7-Zip archiver', 'VLC Media Player'], answer: 1, explain: 'Firmware is permanent low-level software stored in non-volatile ROM/Flash on hardware; motherboard BIOS/UEFI is the classic example.', label: 'AI-generated practice' },
    { id: 'p2', type: 'mcq', difficulty: 'E', q: 'A small system program that translates generic Operating System commands into hardware-specific instructions for a particular printer model is called a:', options: ['Compiler', 'Device Driver', 'Spreadsheet', 'Middleware'], answer: 1, explain: 'A Device Driver acts as the hardware-specific translator between the OS and a peripheral device.', label: 'AI-generated practice' },
    { id: 'p3', type: 'mcq', difficulty: 'M', q: 'Why is running a traditional Disk Defragmenter NOT recommended on a Solid-State Drive (SSD)?', options: ['SSDs cannot store fragmented files', 'SSDs have no moving read/write heads and extra writes reduce flash memory lifespan', 'Disk Defragmenter works only on Linux', 'Defragmenting deletes the operating system'], answer: 1, explain: 'Defragmenters reduce mechanical seek time on spinning HDDs; SSDs have near-zero random-access latency and finite flash write cycles (SSDs use TRIM instead).', label: 'AI-generated practice' },
    { id: 'p4', type: 'mcq', difficulty: 'M', q: 'ODBC/JDBC database connectors and message brokers like Apache Kafka that connect distributed applications across different platforms are examples of:', options: ['Firmware', 'Utility Software', 'Middleware', 'Device Drivers'], answer: 2, explain: 'Middleware sits between the OS/network and distributed applications to enable seamless communication and data exchange.', label: 'AI-generated practice' },
    { id: 'p5', type: 'mcq', difficulty: 'E', q: 'Which language translator converts Assembly language (2GL) mnemonics such as MOV and ADD into binary machine code?', options: ['Compiler', 'Interpreter', 'Assembler', 'Linker'], answer: 2, explain: 'An Assembler translates 2GL assembly language mnemonics into 1GL binary machine code.', label: 'AI-generated practice' },
    { id: 'p6', type: 'mcq', difficulty: 'E', q: 'Which statement accurately distinguishes a Compiler from an Interpreter?', options: ['A compiler translates and executes line by line; an interpreter translates the entire program at once', 'A compiler translates the entire source program into object code before execution; an interpreter translates and executes one statement at a time', 'An interpreter generates a standalone .exe file; a compiler does not', 'A compiler works only on 1GL machine code'], answer: 1, explain: 'Compilers translate the whole program at once to produce object/executable code (fast run), whereas interpreters translate and execute line-by-line (easier interactive debugging).', label: 'AI-generated practice' },
    { id: 'p7', type: 'mcq', difficulty: 'M', q: 'In the C/C++ build-and-run pipeline, which system program combines object files with library modules and resolves external symbol references to create an executable?', options: ['Preprocessor', 'Assembler', 'Linker', 'Loader'], answer: 2, explain: 'The Linker merges object files and libraries and resolves external references to produce the final executable file on disk.', label: 'AI-generated practice' },
    { id: 'p8', type: 'mcq', difficulty: 'E', q: 'Which component of the Operating System copies an executable file from secondary storage into primary memory (RAM) and initiates execution?', options: ['Compiler', 'Linker', 'Loader', 'Debugger'], answer: 2, explain: 'The Loader reads the executable from disk, loads it into RAM, performs relocation if needed, and transfers control to its entry point.', label: 'AI-generated practice' },
    { id: 'p9', type: 'mcq', difficulty: 'E', q: 'SQL (Structured Query Language) is the classic textbook example of which generation of programming languages?', options: ['2GL (Assembly)', '3GL (Procedural HLL)', '4GL (Declarative / Non-procedural)', '5GL (Logic / AI)'], answer: 2, explain: '4GL languages like SQL specify WHAT data is required rather than HOW to loop and fetch it.', label: 'AI-generated practice' },
    { id: 'p10', type: 'mcq', difficulty: 'M', q: 'Prolog, which uses facts, logic rules and an inference engine for AI reasoning, belongs to which programming language generation?', options: ['1GL', '3GL', '4GL', '5GL'], answer: 3, explain: '5GL (Fifth-Generation Languages) are logic, constraint and AI-oriented languages such as Prolog and Mercury.', label: 'AI-generated practice' },
    { id: 'p11', type: 'mcq', difficulty: 'E', q: 'Software that is distributed free of charge for a 30-day trial period, after which the user must pay to continue legally, with closed source code, is called:', options: ['Freeware', 'Shareware', 'Open Source Software', 'Public Domain'], answer: 1, explain: 'Shareware offers a free trial or limited version with closed source and requires payment for full/continued use.', label: 'AI-generated practice' },
    { id: 'p12', type: 'mcq', difficulty: 'M', q: 'How does Freeware differ from Free and Open Source Software (FOSS)?', options: ['Freeware always charges a subscription fee', 'Freeware is free of cost but keeps its source code closed, whereas FOSS grants freedoms to view, modify and redistribute source code', 'FOSS cannot be used for commercial purposes', 'Freeware is always licensed under GNU GPL'], answer: 1, explain: 'Freeware (e.g., Adobe Reader) is gratis with closed source; FOSS provides open source code and the four freedoms.', label: 'AI-generated practice' },
    { id: 'p13', type: 'mcq', difficulty: 'H', q: 'Which open-source licence enforces strong "copyleft", requiring any distributed derivative work to also be released under the same open-source licence?', options: ['MIT License', 'Apache License 2.0', 'GNU GPL (General Public License)', '2-Clause BSD License'], answer: 2, explain: 'GNU GPL is a strong copyleft licence; MIT, Apache 2.0 and BSD are permissive licences that allow closed-source commercial derivatives.', label: 'AI-generated practice' },
    { id: 'p14', type: 'mcq', difficulty: 'M', q: 'Which permissive open-source licence is widely used by Android (AOSP) and Kubernetes and includes an explicit patent grant from contributors?', options: ['GNU GPL v2', 'Apache License 2.0', 'Shareware EULA', 'Public Domain'], answer: 1, explain: 'Apache License 2.0 is a permissive licence notable for its explicit patent grant and patent-retaliation clause.', label: 'AI-generated practice' },
    { id: 'p15', type: 'mcq', difficulty: 'E', q: 'Which two input components are required to perform a Mail Merge in MS Word or LibreOffice Writer?', options: ['Slide Master and Animation Pane', 'Main Document and Data Source', 'Pivot Table and Macro Recorder', 'Header and Footer'], answer: 1, explain: 'Mail Merge combines a fixed Main Document (with merge fields) and a variable Data Source (Excel/CSV/table of recipients).', label: 'AI-generated practice' },
    { id: 'p16', type: 'mcq', difficulty: 'E', q: 'In MS PowerPoint, what is the difference between a Slide Transition and an Animation?', options: ['Transitions apply to objects inside a slide; Animations apply between slides', 'Transitions occur when moving from one slide to the next; Animations apply to individual objects inside a slide', 'Both terms mean the exact same thing', 'Animations work only in Slide Sorter view'], answer: 1, explain: 'A Transition controls how one slide enters/exits into the next; an Animation controls Entrance, Emphasis, Exit or Motion Path of objects on a slide.', label: 'AI-generated practice' },
    { id: 'p17', type: 'mcq', difficulty: 'E', q: 'In MS PowerPoint, which shortcut starts the Slide Show from the CURRENT slide instead of Slide 1?', options: ['F5', 'Shift + F5', 'Ctrl + M', 'Ctrl + F5'], answer: 1, explain: 'F5 starts the slideshow from Slide 1; Shift + F5 starts from the currently selected slide.', label: 'AI-generated practice' },
    { id: 'p18', type: 'mcq', difficulty: 'M', q: 'Which keyboard shortcuts respectively open Find & Replace, insert a Hyperlink, and Centre-align a paragraph in MS Word?', options: ['Ctrl+R, Ctrl+H, Ctrl+C', 'Ctrl+H, Ctrl+K, Ctrl+E', 'Ctrl+F, Ctrl+L, Ctrl+M', 'Ctrl+H, Ctrl+I, Ctrl+J'], answer: 1, explain: 'Ctrl+H = Find & Replace, Ctrl+K = Insert Hyperlink, and Ctrl+E = Centre Align.', label: 'AI-generated practice' },
    { id: 'p19', type: 'mcq', difficulty: 'M', q: 'If cell C2 in Excel contains the formula `=B2*$E$1` and is copied to cell D5, what will the formula in D5 become?', options: ['=C5*$E$1', '=C5*$F$4', '=B5*$E$1', '=D5*$E$1'], answer: 0, explain: 'Copying C2 → D5 shifts column by +1 (B→C) and row by +3 (2→5). `$E$1` is absolute, so it remains unchanged: `=C5*$E$1`.', label: 'AI-generated practice' },
    { id: 'p20', type: 'mcq', difficulty: 'H', q: 'Cell B2 contains the mixed-reference formula `=$A2*B$1`. When copied to cell E4, the formula becomes:', options: ['=$D4*E$3', '=$A4*E$1', '=$A2*E$1', '=$D2*B$3'], answer: 1, explain: 'Shift from B2 to E4 is +3 columns and +2 rows. `$A` is locked (row 2+2=4 → `$A4`); `$1` is locked (col B+3=E → `E$1`), giving `=$A4*E$1`.', label: 'AI-generated practice' },
    { id: 'p21', type: 'mcq', difficulty: 'M', q: 'Cells A1:A5 hold `10`, `"Text"`, `0`, *(blank)*, `20`. What do `=COUNT(A1:A5)` and `=COUNTA(A1:A5)` return respectively?', options: ['2 and 4', '3 and 4', '3 and 5', '4 and 5'], answer: 1, explain: '`COUNT` counts numeric cells only (`10, 0, 20` → 3; `0` IS numeric). `COUNTA` counts all non-empty cells (`10, "Text", 0, 20` → 4).', label: 'AI-generated practice' },
    { id: 'p22', type: 'mcq', difficulty: 'H', q: 'For the same range A1:A5 containing `10`, `"Text"`, `0`, *(blank)*, `20`, what does `=AVERAGE(A1:A5)` evaluate to?', options: ['6', '7.5', '10', '15'], answer: 2, explain: '`AVERAGE` divides the sum of numeric cells (`10 + 0 + 20 = 30`) by the count of numeric cells (`3`, including `0` but ignoring text and blank): `30 / 3 = 10`.', label: 'AI-generated practice' },
    { id: 'p23', type: 'mcq', difficulty: 'M', q: 'Marks in B2:B6 are `55, 38, 72, 40, 29`. What does `=COUNTIF(B2:B6, ">=40")` return?', options: ['2', '3', '4', '5'], answer: 1, explain: 'Values greater than or equal to 40 are `55`, `72`, and `40` — a total of 3 cells.', label: 'AI-generated practice' },
    { id: 'p24', type: 'mcq', difficulty: 'M', q: 'In Excel, what is the purpose of passing `FALSE` (or `0`) as the fourth argument in `=VLOOKUP(val, A2:D50, 3, FALSE)`?', options: ['It sorts the table automatically', 'It forces an exact match rather than an approximate match', 'It searches horizontally across Row 2', 'It hides `#N/A` errors'], answer: 1, explain: '`FALSE` (or `0`) instructs `VLOOKUP` to look for an exact match in the leftmost column; `TRUE` (default) performs an approximate match on a sorted column.', label: 'AI-generated practice' },
    { id: 'p25', type: 'mcq', difficulty: 'E', q: 'Which spreadsheet feature allows you to interactively summarise, group and aggregate thousands of rows across Rows, Columns, Values and Filters without writing manual formulas?', options: ['Mail Merge', 'Slide Master', 'Pivot Table', 'Page Break'], answer: 2, explain: 'A Pivot Table dynamically slices and aggregates large tabular datasets without manual formulas.', label: 'AI-generated practice' },
    { id: 'p26', type: 'mcq', difficulty: 'E', q: 'A company filing monthly GST returns or bidding on the Government e-Marketplace (GeM) represents which e-governance model?', options: ['G2C', 'G2B', 'G2G', 'G2E'], answer: 1, explain: 'Interactions between Government and private Businesses/suppliers (GST portal, GeM) are G2B (Government to Business).', label: 'AI-generated practice' },
    { id: 'p27', type: 'mcq', difficulty: 'E', q: 'Which Indian organisation developed and operates both UPI (Unified Payments Interface) and AePS (Aadhaar Enabled Payment System)?', options: ['UIDAI', 'NPCI', 'NCERT', 'TRAI'], answer: 1, explain: 'NPCI (National Payments Corporation of India) operates UPI, BHIM and AePS; UIDAI issues Aadhaar.', label: 'AI-generated practice' },
    { id: 'p28', type: 'mcq', difficulty: 'E', q: 'Which Digital India platform provides citizens with a legally valid cloud wallet for CBSE/BSEB marksheets, Driving Licence and Vehicle RC?', options: ['GeM', 'SWAYAM', 'DigiLocker', 'e-NAM'], answer: 2, explain: 'DigiLocker (MeitY) stores authentic digital documents issued directly by source agencies, legally at par with physical originals under IT Rules 2016.', label: 'AI-generated practice' },
    { id: 'p29', type: 'mcq', difficulty: 'M', q: 'Which Indian digital education platform developed by NCERT/MoE provides QR-coded school textbooks and teacher training modules (NISHTHA)?', options: ['UMANG', 'DIKSHA', 'BHIM', 'PFMS'], answer: 1, explain: 'DIKSHA (Digital Infrastructure for Knowledge Sharing) hosts QR-coded school textbooks and teacher training; SWAYAM hosts MOOCs for Class 9 to PG.', label: 'AI-generated practice' },
    { id: 'p30', type: 'mcq', difficulty: 'E', q: 'What is the exact full form of `POST` executed by BIOS/UEFI when a computer powers on?', options: ['Pre-Operating System Transfer', 'Power-On Self-Test', 'Peripheral Output System Test', 'Primary OS Startup Tool'], answer: 1, explain: 'POST stands for Power-On Self-Test — the hardware diagnostic check run immediately at startup.', label: 'AI-generated practice' },
    { id: 'p31', type: 'mcq', difficulty: 'E', q: 'What are the exact full forms of `URL`, `DHCP` and `OLED` respectively?', options: ['Universal Resource Locator, Dynamic Hypertext Control Protocol, Optical LED', 'Uniform Resource Locator, Dynamic Host Configuration Protocol, Organic Light-Emitting Diode', 'Uniform Reference Link, Data Host Control Protocol, Organic Liquid Display', 'Unified Resource Locator, Domain Host Configuration Protocol, Optical Light-Emitting Diode'], answer: 1, explain: 'Watch the exact keywords: Uniform (not Universal), Host (not Hypertext), and Organic (not Optical).', label: 'AI-generated practice' },
    { id: 'p32', type: 'mcq', difficulty: 'E', q: 'Which image file format uses lossless compression and supports transparent backgrounds?', options: ['JPEG', 'PNG', 'MP3', 'CSV'], answer: 1, explain: 'PNG (Portable Network Graphics) is lossless and supports alpha transparency, whereas JPEG is lossy and has no transparency.', label: 'AI-generated practice' },
    { id: 'p33', type: 'mcq', difficulty: 'E', q: 'In Computational Thinking, the pillar of hiding irrelevant details and retaining only the essential attributes needed to model a problem is called:', options: ['Decomposition', 'Pattern Recognition', 'Abstraction', 'Compilation'], answer: 2, explain: 'Abstraction filters out unnecessary detail to focus on the core model; Decomposition breaks a big problem into smaller sub-problems.', label: 'AI-generated practice' },
    { id: 'p34', type: 'mcq', difficulty: 'M', q: 'Which of the following is NOT a required characteristic of a valid algorithm?', options: ['It must terminate after a finite number of steps', 'It must produce at least one output', 'It must accept at least one external input', 'Each step must be precise and unambiguous'], answer: 2, explain: 'An algorithm may take ZERO or more inputs (e.g., printing the first 10 primes takes 0 inputs), but it MUST produce at least one output and terminate in finite steps.', label: 'AI-generated practice' },
    { id: 'p35', type: 'mcq', difficulty: 'E', q: 'In a standard flowchart, which two shapes represent Input/Output and a Decision (branching condition) respectively?', options: ['Rectangle and Oval', 'Parallelogram and Diamond', 'Diamond and Parallelogram', 'Circle and Rectangle'], answer: 1, explain: 'Parallelogram = Input/Output; Diamond (Rhombus) = Decision with Yes/No branches; Rectangle = Process; Oval = Start/Stop.', label: 'AI-generated practice' },
    { id: 'p36', type: 'mcq', difficulty: 'H', q: 'Trace this pseudocode for `N = 5`: `s = 0; i = 1; WHILE i <= N DO { IF i % 2 != 0 THEN s = s + i; i = i + 1 } PRINT s`. What is printed?', options: ['6', '9', '12', '15'], answer: 1, explain: 'The loop adds odd integers from 1 to 5: `i=1` (s=1), `i=2` (skip), `i=3` (s=4), `i=4` (skip), `i=5` (s=9), then `i=6` exits. Printed output = `9`.', label: 'AI-generated practice' },
    { id: 'p37', type: 'mcq', difficulty: 'M', q: 'A program written to compute the average of `a = 10` and `b = 20` uses `avg = a + b / 2`. It compiles cleanly and prints `20.0` without crashing. This is an example of a:', options: ['Syntax error', 'Run-time error', 'Logical error', 'Linker error'], answer: 2, explain: 'The syntax is valid and no crash occurs, but missing parentheses cause wrong output (`20.0` instead of `15.0`) — a classic Logical error.', label: 'AI-generated practice' },
    { id: 'p38', type: 'mcq', difficulty: 'E', q: 'Attempting to divide a number by zero (`x / 0`) or open a non-existent file during program execution triggers which category of error?', options: ['Syntax error', 'Run-time error', 'Logical error', 'Compilation warning'], answer: 1, explain: 'Division by zero and missing files cannot be predicted from syntax alone and cause crashes/exceptions during execution — Run-time errors.', label: 'AI-generated practice' }
  ],
  flashcards: [
    { q: 'Four core subcategories of System Software?', a: 'Operating System (OS), Device Drivers, Firmware (BIOS/UEFI), and Language Translators (Assembler, Compiler, Interpreter).' },
    { q: 'Exact difference between Linker and Loader?', a: 'Linker combines object files + libraries on disk to resolve external references into an executable; Loader loads that executable into RAM.' },
    { q: 'Compiler vs Interpreter in one line?', a: 'Compiler translates the whole program at once into object code (fast run); Interpreter translates and executes line-by-line (easy debug).' },
    { q: 'The 5 Generations of Programming Languages (1GL–5GL)?', a: '1GL Machine (binary) → 2GL Assembly (mnemonics) → 3GL HLL (C, Java, Python) → 4GL Declarative (SQL) → 5GL Logic/AI (Prolog).' },
    { q: 'Freeware vs Shareware vs FOSS?', a: 'Freeware = free forever, closed source; Shareware = free trial then pay, closed source; FOSS = open source + 4 freedoms.' },
    { q: 'GNU GPL vs MIT vs Apache 2.0?', a: 'GPL = strong copyleft (derivatives must stay GPL); MIT & Apache 2.0 = permissive (allow closed-source use; Apache adds explicit patent grant).' },
    { q: 'Two required inputs for Mail Merge?', a: 'Main Document (fixed template with merge fields) + Data Source (recipient table like Excel/CSV).' },
    { q: 'Slide Transition vs Animation in PowerPoint?', a: 'Transition = effect between consecutive slides; Animation = effect on individual objects inside a slide.' },
    { q: 'Essential tricky Office shortcuts: Replace, Hyperlink, Centre, New Slide, Current Slide Show?', a: 'Ctrl+H (Replace), Ctrl+K (Hyperlink), Ctrl+E (Centre), Ctrl+M (New Slide), Shift+F5 (Slide Show from current slide).' },
    { q: 'Relative vs Absolute vs Mixed Excel references?', a: '`A1` (both shift), `$A$1` (both locked), `$A1` (col locked, row shifts), `A$1` (col shifts, row locked).' },
    { q: 'Difference between COUNT, COUNTA and AVERAGE in Excel?', a: 'COUNT counts numbers only (including 0); COUNTA counts all non-empty cells; AVERAGE = SUM / COUNT (ignores text/blank, includes 0).' },
    { q: 'What does a Pivot Table do?', a: 'Interactively summarises, groups and aggregates large datasets across Rows, Columns, Values and Filters without manual formulas.' },
    { q: 'Four E-Governance models with one Indian example each?', a: 'G2C (DigiLocker/UMANG), G2B (GeM/GST), G2G (e-Office/PFMS), G2E (e-HRMS/iGOT).' },
    { q: 'Agencies behind DigiLocker, UPI/AePS, Aadhaar, and DIKSHA?', a: 'DigiLocker = MeitY; UPI & AePS = NPCI; Aadhaar (12-digit) = UIDAI; DIKSHA = NCERT / Ministry of Education.' },
    { q: 'Exact full forms of BIOS, POST, URL, HTTP, DHCP, PNG, OLED?', a: 'Basic I/O System; Power-On Self-Test; Uniform Resource Locator; HyperText Transfer Protocol; Dynamic Host Configuration Protocol; Portable Network Graphics; Organic LED.' },
    { q: 'Four Pillars of Computational Thinking (NCERT Class 11)?', a: 'Decomposition, Pattern Recognition, Abstraction, and Algorithm Design.' },
    { q: 'Standard Flowchart symbols for Start/Stop, I/O, Process, Decision?', a: 'Oval = Start/Stop; Parallelogram = Input/Output; Rectangle = Process; Diamond = Decision (Yes/No).' },
    { q: 'Three Programming Error types and which is hardest to find?', a: 'Syntax (compile-time grammar), Run-time (crash like `10/0`), Logical (runs fine, wrong output — HARDEST to find).' }
  ]
});
})();
