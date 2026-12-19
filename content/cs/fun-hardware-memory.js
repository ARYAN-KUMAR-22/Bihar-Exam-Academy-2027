/* FULL CHAPTER — Computer Fundamentals: Generations, Hardware, Peripherals, Memory Hierarchy and Storage:
   definition, characteristics (speed, accuracy, diligence, versatility, storage, GIGO) and limitations;
   data vs information and the IPO data processing cycle; five generations of computers (Vacuum Tubes to ULSI/AI);
   classification by signal (Analog, Digital, Hybrid) and size/power (Micro, Mini, Mainframe, Supercomputer —
   PARAM 8000, AIRAWAT, FLOPS); Von Neumann block diagram (Input, CPU [ALU, CU, Registers], Memory, Output);
   input devices (Keyboard, Mouse, Scanner, OMR, OCR, MICR, Barcode/QR, Biometric, Touch screen, Joystick, Light pen);
   output devices (CRT/LCD/LED/OLED monitors, resolution, refresh rate, DPI; Impact vs Non-Impact printers;
   Plotters, Projectors, Speakers); ports and system buses (USB, HDMI, VGA, DisplayPort, PCIe, SATA, RJ-45;
   Address, Data and Control buses with 2^k memory-capacity numericals); units of storage and IEC binary vs
   SI decimal prefixes (bit, nibble, byte, KB–YB, 1 TB = 931.32 GiB); primary memory (SRAM vs DRAM, MROM, PROM,
   EPROM, EEPROM, Flash) and the memory hierarchy pyramid; secondary storage (HDD platter/track/sector/cylinder
   geometry, capacity and access-time numericals; SSD NAND/NVMe/SATA; CD/DVD/Blu-ray; pen drives; cloud storage);
   exam facts, traps and revision strategy.
   Covers syllabus chapters FUN.1, FUN.2 and FUN.3 (Bihar STET Paper II and BPSC TRE Computer Science).
   Written for Bihar Exam Academy 2027 (original textbook-standard explanations).
   Practice questions are AI-generated (labelled). */
(function () {
var S = 'font-family:var(--sans)';
function t(x, y, s, o) { o = o || {}; return '<text x="' + x + '" y="' + y + '" font-size="' + (o.size || 13) + '"' + (o.anchor ? ' text-anchor="' + o.anchor + '"' : '') + (o.bold ? ' font-weight="700"' : '') + (o.mono ? ' font-family="var(--mono)"' : '') + ' fill="' + (o.fill || 'var(--ink)') + '">' + s + '</text>'; }
function rect(x, y, w, h, fill, rx, stroke) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (rx == null ? 4 : rx) + '" fill="' + fill + '" stroke="' + (stroke || 'var(--line)') + '"/>'; }
function line(x1, y1, x2, y2, col, w, dash) { return '<path d="M' + x1 + ',' + y1 + ' L' + x2 + ',' + y2 + '" stroke="' + (col || 'var(--ink2)') + '" stroke-width="' + (w || 1.4) + '" fill="none"' + (dash ? ' stroke-dasharray="5 4"' : '') + '/>'; }
function circ(cx, cy, r, fill, stroke) { return '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="' + (fill || 'var(--surface)') + '" stroke="' + (stroke || 'var(--ink2)') + '" stroke-width="1.6"/>'; }
function head(x1, y1, x2, y2, col) { var a = Math.atan2(y2 - y1, x2 - x1), h = 7; return '<path d="M' + x2 + ',' + y2 + ' L' + (x2 - h * Math.cos(a - 0.4)).toFixed(1) + ',' + (y2 - h * Math.sin(a - 0.4)).toFixed(1) + ' L' + (x2 - h * Math.cos(a + 0.4)).toFixed(1) + ',' + (y2 - h * Math.sin(a + 0.4)).toFixed(1) + ' Z" fill="' + (col || 'var(--ink2)') + '"/>'; }
function arrow(x1, y1, x2, y2, col, dash) { return line(x1, y1, x2, y2, col, col ? 2 : 1.4, dash) + head(x1, y1, x2, y2, col); }
function biArrow(x1, y1, x2, y2, col, dash) { return line(x1, y1, x2, y2, col, col ? 2 : 1.4, dash) + head(x1, y1, x2, y2, col) + head(x2, y2, x1, y1, col); }
var HI = 'var(--accent-soft, #fde8c8)', DIM = 'var(--surface2, #eef0f3)', OK = 'var(--ok-soft, #d8f0dc)', ACC = 'var(--accent, #c2410c)';

/* SVG 1: Five Generations of Computers Timeline */
var generationsSvg = (function () {
  var o = '<svg viewBox="0 0 680 248" role="img" aria-label="Timeline of the five generations of computers: 1st Generation (1940-1956) Vacuum Tubes and ENIAC, 2nd Generation (1956-1963) Transistors and IBM 1401, 3rd Generation (1964-1971) Integrated Circuits and IBM 360, 4th Generation (1971-present) VLSI Microprocessors and Intel 4004, 5th Generation (Present and beyond) ULSI, Parallel Processing and AI." style="' + S + ';max-width:680px;width:100%">';
  o += t(340, 20, 'Five Generations of Computers — Hardware Evolution Timeline', { anchor: 'middle', size: 13, bold: true });
  var gens = [
    ['1st Gen', '1940–1956', 'Vacuum Tubes', 'Machine lang.', 'ENIAC, UNIVAC', DIM],
    ['2nd Gen', '1956–1963', 'Transistors', 'Assembly/COBOL', 'IBM 1401', OK],
    ['3rd Gen', '1964–1971', 'IC (SSI/MSI)', 'HLLs + OS', 'IBM 360', HI],
    ['4th Gen', '1971–Now', 'VLSI / CPU', 'GUI, C, PCs', 'Intel 4004', OK],
    ['5th Gen', 'Now & Next', 'ULSI / AI', 'Parallel, NLP', 'PARAM, AI', HI]
  ];
  gens.forEach(function (g, i) {
    var x = 14 + i * 132;
    o += rect(x, 34, 120, 152, g[5], 8);
    o += t(x + 60, 56, g[0], { anchor: 'middle', size: 14, bold: true });
    o += t(x + 60, 74, g[1], { anchor: 'middle', size: 11, bold: true, fill: ACC });
    o += line(x + 12, 84, x + 108, 84, 'var(--line)', 1);
    o += t(x + 60, 106, g[2], { anchor: 'middle', size: 12, bold: true });
    o += t(x + 60, 132, g[3], { anchor: 'middle', size: 11, fill: 'var(--ink2)' });
    o += t(x + 60, 162, g[4], { anchor: 'middle', size: 11, mono: true });
    if (i < 4) o += arrow(x + 120, 110, x + 132, 110, ACC);
  });
  o += arrow(40, 212, 640, 212, ACC);
  o += t(340, 206, 'Speed, Memory Capacity & Reliability Increase  →', { anchor: 'middle', size: 11, bold: true, fill: ACC });
  o += t(340, 232, '←  Physical Size, Heat Generation & Power Consumption Decrease', { anchor: 'middle', size: 11, fill: 'var(--ink2)' });
  return o + '</svg>';
})();

/* SVG 2: Von Neumann Computer Block Diagram */
var vonNeumannSvg = (function () {
  var o = '<svg viewBox="0 0 680 296" role="img" aria-label="Von Neumann block diagram of a computer showing Input Unit feeding into the Central Processing Unit containing Control Unit, Arithmetic Logic Unit, and Registers, connected bidirectionally to Primary Memory and Secondary Storage, and sending results to the Output Unit." style="' + S + ';max-width:680px;width:100%">';
  o += t(340, 20, 'Von Neumann Block Diagram of a Digital Computer', { anchor: 'middle', size: 13, bold: true });
  // Input Unit
  o += rect(16, 86, 118, 92, DIM, 8);
  o += t(75, 118, 'INPUT UNIT', { anchor: 'middle', size: 12, bold: true });
  o += t(75, 138, 'Keyboard, Mouse,', { anchor: 'middle', size: 10, fill: 'var(--ink2)' });
  o += t(75, 152, 'OMR, OCR, MICR', { anchor: 'middle', size: 10, fill: 'var(--ink2)' });
  // CPU container
  o += rect(178, 36, 324, 150, 'var(--surface)', 10, ACC);
  o += t(340, 56, 'CENTRAL PROCESSING UNIT (CPU)', { anchor: 'middle', size: 12, bold: true, fill: ACC });
  // CU
  o += rect(194, 68, 138, 52, HI, 6);
  o += t(263, 90, 'Control Unit (CU)', { anchor: 'middle', size: 11, bold: true });
  o += t(263, 108, 'Fetch, Decode, Timing', { anchor: 'middle', size: 10, fill: 'var(--ink2)' });
  // ALU
  o += rect(348, 68, 138, 52, OK, 6);
  o += t(417, 90, 'ALU', { anchor: 'middle', size: 11, bold: true });
  o += t(417, 108, '+ − × ÷  AND OR NOT', { anchor: 'middle', size: 10, fill: 'var(--ink2)' });
  // Registers
  o += rect(194, 132, 292, 42, DIM, 6);
  o += t(340, 150, 'Registers (Fastest on-chip storage)', { anchor: 'middle', size: 11, bold: true });
  o += t(340, 166, 'PC · IR · MAR · MDR · Accumulator', { anchor: 'middle', size: 10, mono: true, fill: 'var(--ink2)' });
  // Memory container
  o += rect(178, 212, 324, 58, OK, 8);
  o += t(260, 236, 'Primary Memory', { anchor: 'middle', size: 11, bold: true });
  o += t(260, 254, 'RAM, ROM, Cache', { anchor: 'middle', size: 10, fill: 'var(--ink2)' });
  o += line(340, 220, 340, 262, 'var(--line)', 1.2);
  o += t(420, 236, 'Secondary Storage', { anchor: 'middle', size: 11, bold: true });
  o += t(420, 254, 'SSD, HDD, Optical', { anchor: 'middle', size: 10, fill: 'var(--ink2)' });
  // Output Unit
  o += rect(546, 86, 118, 92, DIM, 8);
  o += t(605, 118, 'OUTPUT UNIT', { anchor: 'middle', size: 12, bold: true });
  o += t(605, 138, 'Monitor, Printer,', { anchor: 'middle', size: 10, fill: 'var(--ink2)' });
  o += t(605, 152, 'Plotter, Speaker', { anchor: 'middle', size: 10, fill: 'var(--ink2)' });
  // Data arrows (solid)
  o += arrow(134, 132, 178, 132, ACC);
  o += arrow(502, 132, 546, 132, ACC);
  o += biArrow(340, 186, 340, 212, ACC);
  o += biArrow(332, 94, 348, 94, 'var(--ink2)');
  // Control signals (dashed)
  o += arrow(194, 82, 134, 102, 'var(--ink2)', true);
  o += arrow(486, 82, 546, 102, 'var(--ink2)', true);
  // Legend
  o += line(168, 286, 204, 286, ACC, 2) + head(168, 286, 204, 286, ACC);
  o += t(212, 290, 'Data / Instruction Flow', { size: 10, fill: 'var(--ink2)' });
  o += line(388, 286, 424, 286, 'var(--ink2)', 1.4, true) + head(388, 286, 424, 286, 'var(--ink2)');
  o += t(432, 290, 'Control Signals (from CU)', { size: 10, fill: 'var(--ink2)' });
  return o + '</svg>';
})();

/* SVG 3: System Bus Architecture (Address, Data, Control) */
var systemBusSvg = (function () {
  var o = '<svg viewBox="0 0 680 264" role="img" aria-label="System bus architecture connecting CPU, Main Memory, and I/O Modules via three buses: unidirectional Address Bus driven only by CPU, bidirectional Data Bus carrying words, and bidirectional Control Bus carrying timing and read/write signals." style="' + S + ';max-width:680px;width:100%">';
  o += t(340, 20, 'System Bus Architecture — Unidirectional vs Bidirectional Lines', { anchor: 'middle', size: 13, bold: true });
  // Top blocks: CPU, Memory, I/O
  o += rect(46, 36, 154, 58, HI, 8, ACC);
  o += t(123, 62, 'CPU', { anchor: 'middle', size: 14, bold: true });
  o += t(123, 80, '(Bus Master)', { anchor: 'middle', size: 10, fill: 'var(--ink2)' });

  o += rect(263, 36, 154, 58, OK, 8);
  o += t(340, 62, 'Main Memory', { anchor: 'middle', size: 13, bold: true });
  o += t(340, 80, '(2^k Locations)', { anchor: 'middle', size: 10, mono: true, fill: 'var(--ink2)' });

  o += rect(480, 36, 154, 58, DIM, 8);
  o += t(557, 62, 'I/O Modules', { anchor: 'middle', size: 13, bold: true });
  o += t(557, 80, '(USB, Disk, NIC)', { anchor: 'middle', size: 10, fill: 'var(--ink2)' });

  // Three horizontal bus rails
  var rails = [
    { y: 134, label: 'Address Bus (Unidirectional: CPU → Mem/I/O, width k → 2^k)', fill: HI, col: ACC },
    { y: 184, label: 'Data Bus (Bidirectional: carries data/instructions, width w = word size)', fill: OK, col: 'var(--ink)' },
    { y: 234, label: 'Control Bus (Bidirectional group: RD, WR, CLK, IRQ, Reset)', fill: DIM, col: 'var(--ink2)' }
  ];
  rails.forEach(function (r) {
    o += rect(36, r.y - 12, 608, 24, r.fill, 4, r.col);
    o += t(340, r.y + 4, r.label, { anchor: 'middle', size: 11, bold: true });
  });

  // Vertical connections: Address Bus (CPU down only; Memory & I/O up only)
  o += arrow(92, 94, 92, 122, ACC);
  o += arrow(308, 122, 308, 94, ACC);
  o += arrow(525, 122, 525, 94, ACC);

  // Data Bus (bidirectional on all three)
  o += biArrow(123, 94, 123, 172, 'var(--ink)');
  o += biArrow(340, 94, 340, 172, 'var(--ink)');
  o += biArrow(557, 94, 557, 172, 'var(--ink)');

  // Control Bus (bidirectional on all three, dashed)
  o += biArrow(154, 94, 154, 222, 'var(--ink2)', true);
  o += biArrow(372, 94, 372, 222, 'var(--ink2)', true);
  o += biArrow(589, 94, 589, 222, 'var(--ink2)', true);

  return o + '</svg>';
})();

/* SVG 4: Memory Hierarchy Pyramid */
var memoryHierarchySvg = (function () {
  var o = '<svg viewBox="0 0 680 284" role="img" aria-label="Memory hierarchy pyramid from top to bottom: CPU Registers (fastest, smallest, costliest), Cache L1/L2/L3 (SRAM), Main Memory (DRAM), Secondary Storage (SSD and HDD), and Tertiary/Offline Storage (Optical discs and Magnetic Tape, slowest, largest, cheapest per bit)." style="' + S + ';max-width:680px;width:100%">';
  o += t(340, 20, 'Computer Memory Hierarchy Pyramid', { anchor: 'middle', size: 13, bold: true });
  var tiers = [
    ['Registers (Inside CPU · <1 ns · Bytes)', 210, HI],
    ['Cache L1 / L2 / L3 (SRAM · 1–15 ns · KB–MB)', 300, OK],
    ['Main Memory (DRAM · 50–70 ns · GB)', 390, HI],
    ['Secondary Storage (SSD / HDD · μs–ms · GB–TB)', 480, OK],
    ['Tertiary / Offline (Optical, Tape · s · TB–PB)', 560, DIM]
  ];
  tiers.forEach(function (tr, i) {
    var w = tr[1], x = 340 - w / 2, y = 38 + i * 44;
    o += rect(x, y, w, 38, tr[2], 6, i === 0 ? ACC : 'var(--line)');
    o += t(340, y + 23, tr[0], { anchor: 'middle', size: 11, bold: i < 3 });
  });
  // Left upward arrow (Speed & Cost/bit increase)
  o += arrow(34, 246, 34, 46, ACC);
  o += t(44, 92, 'Faster', { size: 10, bold: true, fill: ACC });
  o += t(44, 108, 'Costlier/bit', { size: 10, fill: 'var(--ink2)' });
  o += t(44, 124, 'Smaller', { size: 10, fill: 'var(--ink2)' });
  // Right downward arrow (Capacity increases)
  o += arrow(646, 46, 646, 246, 'var(--ink2)');
  o += t(636, 174, 'Larger', { anchor: 'end', size: 10, bold: true });
  o += t(636, 190, 'Cheaper/bit', { anchor: 'end', size: 10, fill: 'var(--ink2)' });
  o += t(636, 206, 'Slower', { anchor: 'end', size: 10, fill: 'var(--ink2)' });
  o += t(340, 274, 'Volatile (Registers, Cache, Main RAM)  vs  Non-Volatile (SSD, HDD, Optical, Tape)', { anchor: 'middle', size: 11, fill: 'var(--ink2)' });
  return o + '</svg>';
})();

/* SVG 5: HDD Platter, Track, Sector & Cylinder Geometry */
var hddGeometrySvg = (function () {
  var o = '<svg viewBox="0 0 680 264" role="img" aria-label="Hard disk drive geometry showing top-down view of a circular platter with central spindle, concentric tracks, pie-slice sector, track-sector data block, and read/write actuator arm, alongside a side view illustrating a vertical cylinder across stacked platters." style="' + S + ';max-width:680px;width:100%">';
  o += t(340, 20, 'Hard Disk Drive (HDD) Geometry — Platter, Track, Sector & Cylinder', { anchor: 'middle', size: 13, bold: true });
  // Left: Top-down platter view
  var cx = 200, cy = 144;
  o += circ(cx, cy, 96, DIM, 'var(--ink2)');
  o += circ(cx, cy, 74, 'none', 'var(--line)');
  o += circ(cx, cy, 52, 'none', 'var(--line)');
  o += circ(cx, cy, 30, 'none', 'var(--line)');
  // Highlighted sector wedge (pie slice between -40 deg and -10 deg)
  o += '<path d="M200,144 L273.5,82.3 A96,96 0 0,1 294.5,127.3 Z" fill="' + HI + '" stroke="' + ACC + '" stroke-width="1.4" opacity="0.85"/>';
  // Highlighted track-sector block (between r=52 and r=74)
  o += '<path d="M239.8,110.6 L256.7,96.4 A74,74 0 0,1 272.9,131.2 L251.2,135.0 A52,52 0 0,0 239.8,110.6 Z" fill="' + OK + '" stroke="' + ACC + '" stroke-width="1.8"/>';
  // Spindle
  o += circ(cx, cy, 14, 'var(--surface)', ACC);
  o += t(cx, cy + 4, 'S', { anchor: 'middle', size: 10, bold: true, fill: ACC });
  // Actuator arm + R/W Head
  o += circ(336, 224, 12, HI, ACC);
  o += line(328, 214, 246, 152, ACC, 3);
  o += rect(238, 145, 14, 12, ACC, 2, ACC);
  // Labels on top view
  o += t(44, 62, 'Concentric Track', { size: 11, bold: true }) + arrow(118, 66, 148, 92, 'var(--ink2)');
  o += t(312, 62, 'Sector (wedge)', { size: 11, bold: true, fill: ACC }) + arrow(310, 66, 282, 92, ACC);
  o += t(312, 124, 'Track Sector (512 B / 4 KiB)', { size: 10, bold: true }) + arrow(310, 122, 266, 118, ACC);
  o += t(28, 226, 'Spindle (5400–7200 RPM)', { size: 10, fill: 'var(--ink2)' }) + arrow(146, 220, 192, 158, 'var(--ink2)');
  o += t(354, 228, 'Actuator Arm', { size: 10, bold: true, fill: ACC });
  o += t(354, 242, '& R/W Head', { size: 10, fill: 'var(--ink2)' });

  // Divider
  o += line(448, 36, 448, 248, 'var(--line)', 1.2, true);

  // Right: Side-view Cylinder across 3 stacked platters
  o += t(564, 50, 'Side View: Cylinder', { anchor: 'middle', size: 12, bold: true });
  o += rect(558, 72, 12, 144, DIM, 2, 'var(--ink2)');
  [92, 134, 176].forEach(function (py, idx) {
    o += rect(484, py, 160, 12, OK, 3, 'var(--ink2)');
    o += t(652, py + 9, 'P' + (idx + 1), { size: 10, fill: 'var(--ink2)' });
  });
  // Vertical cylinder dashed rails
  o += line(510, 76, 510, 206, ACC, 2, true);
  o += line(618, 76, 618, 206, ACC, 2, true);
  o += t(564, 228, 'Same track radius across all', { anchor: 'middle', size: 10, bold: true, fill: ACC });
  o += t(564, 242, 'surfaces = 1 Cylinder (0 seek)', { anchor: 'middle', size: 10, fill: 'var(--ink2)' });
  return o + '</svg>';
})();

BEA.reg.lesson({
  id: 'cs-fun-hardware-memory',
  title: 'Computer Fundamentals: Generations, Hardware, Peripherals, Memory Hierarchy and Storage',
  kind: 'full',
  verifiedNote: 'All numerical examples (address-bus capacity 2^k, SI decimal vs IEC binary storage conversions, display framebuffers, effective access time, HDD geometry and rotational latency) have been verified step by step. Concepts follow P.K. Sinha (Computer Fundamentals), V. Rajaraman (Fundamentals of Computers), NCERT Class 11 Computer Science (Chapter 1: Computer System), and William Stallings (Computer Organization and Architecture). Practice questions are AI-generated (labelled).',
  intro: {
    about: 'A complete, textbook-standard chapter covering Bihar STET Paper II and BPSC TRE Higher Secondary Computer Science syllabus units FUN.1 (Introduction to Computers), FUN.2 (Hardware and Peripherals) and FUN.3 (Memory and Storage). It builds from computer characteristics, the IPO data processing cycle, the five generations, classification and the Von Neumann block diagram, through every major input/output device, port and system bus, down to binary vs decimal storage units, SRAM/DRAM/ROM, the memory hierarchy pyramid, HDD/SSD/optical mechanics and cloud storage.',
    why: 'Computer Fundamentals, peripherals, memory types and storage units contribute direct, high-accuracy MCQs in every Bihar STET Paper II and BPSC TRE Computer Science paper — and they also form the foundation for Computer Organization, Operating Systems and Networking. Mastering exact distinctions (OMR vs OCR vs MICR, Address vs Data bus direction, KiB vs KB, SRAM vs DRAM, Impact vs Non-Impact printers, and HDD latency math) turns easy traps into guaranteed marks.',
    outcomes: [
      'Explain the characteristics, limitations, GIGO principle, data-vs-information distinction and IPO data processing cycle of a computer.',
      'Compare all five generations of computers by switching component, memory, language, speed, size and landmark machines.',
      'Classify computers by signal (Analog, Digital, Hybrid) and scale (Micro, Mini, Mainframe, Supercomputer including PARAM 8000 and AIRAWAT) and draw the Von Neumann block diagram.',
      'Differentiate key input devices (OMR, OCR, MICR, Barcode/QR, Biometrics) and output devices (CRT/LCD/LED/OLED monitors, Impact vs Non-Impact printers, Plotters).',
      'Identify external/internal ports (USB, HDMI, VGA, DisplayPort, PCIe, SATA, RJ-45) and compute maximum addressable memory (2^k) and bus bandwidth from system bus widths.',
      'Convert fluently across bit, nibble, byte and KB–YB, resolve SI decimal vs IEC binary discrepancies (1 TB = 931.32 GiB), and solve HDD capacity, rotational latency and cache Effective Access Time numericals.'
    ],
    prereq: [
      'Basic arithmetic and powers of 2 (2^10 = 1024, 2^20, 2^30) and powers of 10 (10^3, 10^6, 10^9, 10^12)',
      'Familiarity with everyday computing devices such as keyboards, monitors, USB drives and smartphones'
    ]
  },
  topics: [
    /* =====================================================================
       TOPIC 1 — FUN.1: Definition, Characteristics, Limitations & IPO Cycle
       ===================================================================== */
    {
      id: 't1',
      title: 'Definition, Characteristics, Limitations & Data Processing Cycle (IPO)',
      level: 1,
      blocks: [
        { t: 'p', text: 'A **computer** is a programmable, electronic data-processing machine that accepts raw **data** and **instructions** as input, stores them in memory, processes the data arithmetically and logically according to the stored program, and produces meaningful **information** as output. The word *computer* originates from the Latin verb *computare* ("to calculate"), yet a modern digital computer does far more than arithmetic: it edits documents, renders medical scans, routes railway reservations and runs artificial intelligence models because any text, sound, image or decision rule can be encoded as binary numbers (`0` and `1`).' },
        { t: 'p', text: 'Two ideas separate a true computer from a simple pocket calculator. First is the **stored-program concept** (formalised by John von Neumann in 1945): both the data to be processed and the step-by-step program instructions reside inside the same electronic memory, allowing the machine to change its task instantly by loading a different program without rewiring hardware. Second is **automatic execution**: once started, the machine executes millions or billions of instructions sequentially without continuous human intervention.' },
        { t: 'h', text: 'Core Characteristics of a Computer' },
        { t: 'list', items: [
          '**Speed:** A computer performs millions to billions of operations per second. Processing intervals are measured in **milliseconds** (`10^{-3}` s), **microseconds** (`10^{-6}` s), **nanoseconds** (`10^{-9}` s) and **picoseconds** (`10^{-12}` s). Modern CPUs execute instructions in fractions of a nanosecond.',
          '**Accuracy:** Given a bug-free program and valid input, a computer executes every calculation with consistent precision (typically 15–17 significant decimal digits in IEEE-754 double-precision floating point). Almost all "computer errors" are actually human errors in programming or data entry.',
          '**Diligence (No Fatigue):** Unlike humans, a computer never suffers from boredom, tiredness or loss of concentration. It performs the 10-millionth calculation with the exact same speed and accuracy as the first.',
          '**Versatility:** By simply switching software, the same hardware can calculate payroll, play high-definition video, simulate weather patterns and verify biometric attendance.',
          '**Storage Capacity (Power of Remembering):** Computers store vast quantities of data in primary and secondary memory and retrieve any record accurately years later without memory decay.',
          '**Automation & Reliability:** Once a program is launched, execution proceeds automatically from start to finish; solid-state electronic components have high Mean Time Between Failures (MTBF).'
        ] },
        { t: 'callout', kind: 'trap', title: 'GIGO — Garbage In, Garbage Out', text: '**GIGO** summarises the boundary between computer accuracy and human responsibility: if you feed inaccurate, incomplete or poorly formatted input ("garbage in"), even the fastest, most accurate computer will inevitably produce incorrect output ("garbage out"). A computer verifies syntax only if programmed to do so; it cannot tell whether a clerk typed ₹5,000 instead of ₹50,000.' },
        { t: 'h', text: 'Limitations of a Computer' },
        { t: 'p', text: 'Examiners frequently test what a computer **cannot** do on its own. Recognizing these boundaries prevents falling for exaggerated statements in true/false MCQs:' },
        { t: 'list', items: [
          '**Zero IQ (No Independent Intelligence):** A computer has **zero intrinsic IQ**. It cannot think, reason or make decisions outside the explicit instructions or mathematical models provided by humans. Even modern AI systems optimise statistical functions defined by human engineers.',
          '**No Feelings, Emotions or Moral Judgement:** Computers lack empathy, intuition, ethics and taste; they cannot judge fairness or context beyond programmed rules.',
          '**No Self-Learning Without Algorithms:** A traditional computer does not learn from its own mistakes unless explicitly equipped with machine-learning software and training data.',
          '**Dependence on Electricity and Instructions:** Without stable power and a valid program (software), computer hardware is an inert box of silicon and metal.'
        ] },
        { t: 'h', text: 'Data vs Information & the Data Hierarchy' },
        { t: 'p', text: 'A foundational distinction in FUN.1 is between **data** and **information**. **Data** consists of raw, unorganised facts, figures, symbols or observations that by themselves carry little decision-making value — for example, the isolated list `78, 84, 91, 65, 88`. **Information** is data that has been collected, validated, organised, summarised or processed within a context so that it becomes meaningful and actionable — for example, *"Roll No. 1042 scored 406/500 (81.2%, First Division, Rank 3 in District Patna)"*. Notice that **information for one stage can become raw data for a higher stage**: a student\'s individual marksheet is information to the student, but serves as raw data when the Bihar School Examination Board computes the state-wide pass percentage.' },
        { t: 'table', title: 'Data vs Information — Key Differences', head: ['Dimension', 'Data', 'Information'], rows: [
          ['Meaning', 'Raw, unorganised facts and figures', 'Processed, structured, meaningful output'],
          ['Dependency', 'Independent of information', 'Depends directly on data and processing'],
          ['Decision Value', 'Insufficient for direct decision-making', 'Directly supports analysis and decisions'],
          ['Role in IPO Cycle', 'Enters at the **Input** stage', 'Emerges at the **Output** stage'],
          ['Example', 'Individual daily temperatures: 38, 41, 39', 'Weekly average temperature: 39.3 °C (Heatwave Alert)']
        ] },
        { t: 'p', text: 'Inside computer systems, data is organised into a six-level **Data Hierarchy** from smallest to largest: **Bit** (a single `0` or `1`) → **Byte / Character** (8 bits representing one letter or digit) → **Field** (a group of related characters, such as `Student_Name`) → **Record** (a collection of related fields describing one entity, such as one student\'s row) → **File / Table** (a collection of related records) → **Database** (an integrated collection of related files/tables).' },
        { t: 'h', text: 'The Data Processing Cycle (IPO + Storage & Feedback)' },
        { t: 'p', text: 'Every computer task follows the **IPO (Input–Process–Output) Cycle**, extended in real systems with **Storage** and **Feedback**:' },
        { t: 'steps', title: 'Four Stages of the Data Processing Cycle', items: [
          '**Input:** Raw data and instructions are captured, coded into binary, and entered via input devices (keyboard, OMR scanner, barcode reader, sensor).',
          '**Processing:** The CPU transforms raw data through arithmetic (`+`, `−`, `×`, `÷`), logical comparisons (`<`, `=`, `>`), sorting, classifying, aggregating and summarising.',
          '**Output:** Processed results are converted back from binary into human-readable form (screen display, printed marksheet, audio alert, chart).',
          '**Storage & Feedback:** Intermediate and final results are saved in primary or secondary storage for future retrieval, while **feedback** checks whether output meets requirements (triggering corrections if GIGO errors appear).'
        ] },
        { t: 'example', n: '1.1', level: 1, title: 'Mapping the IPO Cycle and GIGO to an OMR Exam Result System', problem: 'In a Bihar STET exam, 50,000 candidates mark OMR sheets. During scanning, an operator accidentally loads the wrong answer key file for Set B. Identify the Input, Process, Output, Storage and the principle illustrated by the incorrect merit list.', recognise: 'Any workflow turning raw facts into decisions maps onto Input → Process → Output → Storage; wrong input causing wrong output despite error-free hardware is GIGO.', method: 'Assign each real-world artefact to its IPO stage, then diagnose the error source.', steps: [
          '**Input:** Candidate OMR bubble sheets (raw marked choices) and the answer key file.',
          '**Processing:** OMR scanner digitises bubbles; CPU compares each candidate\'s responses against the answer key, sums correct marks, and sorts candidates by score.',
          '**Output:** Individual scorecards and the published merit list.',
          '**Storage:** Scanned images, response database and final result PDFs archived on disk/cloud.',
          '**Error Principle:** The hardware and program ran without bugs, yet the wrong answer key (garbage input) produced an invalid merit list (garbage output) — a textbook example of **GIGO**.'
        ], answer: 'Input = OMR sheets + answer key; Process = matching, totalling, sorting; Output = scorecards/merit list; Storage = result database; Error principle = GIGO.', verify: 'Notice that CPU accuracy was 100%, confirming that GIGO stems from human input error, not hardware failure.' },
        { t: 'hinglish', text: '**Hinglish recap:** Computer ek electronic machine hai jo **IPO (Input → Process → Output)** cycle par kaam karti hai. Iski strengths hain **Speed, Accuracy, Diligence (thakta nahi), Versatility aur Storage**, lekin iska **IQ zero** hota hai aur koi feelings nahi hoti. Agar aap galat data dalenge toh galat result aayega — isi ko **GIGO (Garbage In, Garbage Out)** kehte hain. **Data** raw facts hote hain aur process hone ke baad wahi **Information** ban jaate hain.' }
      ]
    },

    /* =====================================================================
       TOPIC 2 — FUN.1: Five Generations of Computers
       ===================================================================== */
    {
      id: 't2',
      title: 'Five Generations of Computers: Vacuum Tubes to ULSI & AI',
      level: 1,
      blocks: [
        { t: 'p', text: 'The history of modern electronic computers (from the 1940s onward) is divided into **five generations**, each defined by a breakthrough in the core **electronic switching technology** used to represent binary states (`0` and `1`). Every generational leap shrank the physical switch from a glass bulb the size of a light bulb down to nanoscale transistors packed by the billions onto a single silicon die — simultaneously cutting cost, size and heat while multiplying speed and memory capacity by orders of magnitude.' },
        { t: 'svg', svg: generationsSvg, title: 'Five Generations of Computers — Hardware Evolution Timeline', caption: 'Each generation is anchored by its signature switching component: Vacuum Tubes → Transistors → Integrated Circuits → VLSI Microprocessors → ULSI & Artificial Intelligence.' },
        { t: 'h', text: '1st Generation (1940–1956): Vacuum Tubes' },
        { t: 'p', text: 'First-generation computers used thousands of fragile glass **vacuum tubes** (thermionic valves) for circuitry and **magnetic drums** for main memory. They occupied entire rooms, consumed tens of kilowatts of electricity, generated immense heat requiring heavy air-conditioning, and suffered frequent tube burnouts. Programming was done exclusively in binary **machine language** (`0`s and `1`s), with input via **punched cards** and paper tape and output on printouts. Processing speed was measured in **milliseconds** (`10^{-3}` s).' },
        { t: 'list', items: [
          '**ENIAC (1945/1946):** *Electronic Numerical Integrator and Computer*, built by **J. Presper Eckert and John Mauchly** at the University of Pennsylvania (~18,000 vacuum tubes, weighed ~30 tonnes). Often cited as the first general-purpose electronic digital computer (programmed by patch cables/switches rather than stored program).',
          '**EDVAC (1949/1951):** *Electronic Discrete Variable Automatic Computer* — first design incorporating **John von Neumann\'s stored-program architecture** using binary arithmetic.',
          '**EDSAC (1949):** Built at Cambridge University (Maurice Wilkes) — first practical stored-program computer to run regular calculations.',
          '**UNIVAC-I (1951):** *Universal Automatic Computer* — the first commercially produced general-purpose computer (famous for predicting the 1952 US presidential election). Also **IBM 701** and **IBM 650**.'
        ] },
        { t: 'h', text: '2nd Generation (1956–1963): Transistors' },
        { t: 'p', text: 'Invented at **Bell Labs** in 1947 by **John Bardeen, Walter Brattain and William Shockley**, the solid-state **transistor** replaced bulky vacuum tubes. Computers became dramatically smaller, faster (speed in **microseconds**, `10^{-6}` s), more energy-efficient and far more reliable, though they still required air-conditioned rooms. Main memory moved from magnetic drums to **magnetic core memory** (tiny ferrite rings), while magnetic tapes and early magnetic disks served as secondary storage. Software leaped forward from raw binary to **assembly language** (using mnemonics like `ADD`, `MOV`) and the earliest **high-level languages** — **FORTRAN** (1957, scientific) and **COBOL** (1959, business). Landmark machines include **IBM 1401**, **IBM 7094**, **CDC 1604** and **UNIVAC 1108**.' },
        { t: 'h', text: '3rd Generation (1964–1971): Integrated Circuits (ICs)' },
        { t: 'p', text: 'The invention of the **Integrated Circuit (IC)** — placing dozens to hundreds of transistors, resistors and capacitors onto a single tiny **silicon semiconductor chip** (pioneered by **Jack Kilby** and **Robert Noyce**) — launched the third generation. Early ICs used **SSI** (Small-Scale Integration) and **MSI** (Medium-Scale Integration). Speed reached **nanoseconds** (`10^{-9}` s). For the first time, users interacted through **keyboards and monitors** instead of punched cards alone, and **operating systems** supported **multiprogramming** and **time-sharing**, letting multiple programs share one CPU. High-level languages such as **BASIC**, **Pascal**, **ALGOL-68** and early **C** flourished. Iconic machines: **IBM System/360** (a compatible family of mainframes), **DEC PDP-8**, **PDP-11** and **Honeywell-6000**.' },
        { t: 'h', text: '4th Generation (1971–Present): Microprocessors & VLSI' },
        { t: 'p', text: 'Placing an entire CPU onto a single silicon chip created the **microprocessor**, inaugurated by the **Intel 4004** (4-bit microprocessor, 1971, designed by Ted Hoff, Federico Faggin and colleagues). Fourth-generation chips evolved from **LSI** (Large-Scale Integration, thousands of transistors) to **VLSI** (Very Large-Scale Integration, millions of transistors). Semiconductor **RAM and ROM** replaced magnetic cores, **Graphical User Interfaces (GUIs)** and the **mouse** made computing accessible to ordinary households, and **LANs** plus the **Internet** connected machines globally. Landmark machines include **Altair 8800**, **Apple II**, **IBM PC (1981)**, **Apple Macintosh (1984)** and the **Cray-1** supercomputer.' },
        { t: 'h', text: '5th Generation (Present & Beyond): ULSI, Parallel Processing & AI' },
        { t: 'p', text: 'Fifth-generation computing combines **ULSI** (Ultra Large-Scale Integration — billions of transistors per chip) with **Artificial Intelligence (AI)**, **massive parallel processing**, **natural language processing (NLP)**, **voice/image recognition**, **cloud computing**, **neural accelerators (GPUs/TPUs)** and emerging **quantum computing**. Rather than merely following fixed imperative scripts, fifth-generation systems understand human speech, translate languages, diagnose medical scans and run knowledge-based expert systems. Representative systems include modern AI supercomputers (**India\'s PARAM Siddhi-AI and AIRAWAT**, **Frontier**), robotics and autonomous agents.' },
        { t: 'table', title: 'Master Comparison Table — Five Generations of Computers', head: ['Generation & Period', 'Core Component', 'Primary / Secondary Memory', 'Languages & Software', 'Speed & Examples'], rows: [
          ['1st (1940–1956)', 'Vacuum Tubes', 'Magnetic drum; punched cards', 'Machine language (binary); no OS', 'Milliseconds; ENIAC, EDVAC, EDSAC, UNIVAC-I, IBM 701'],
          ['2nd (1956–1963)', 'Transistors', 'Magnetic core; magnetic tape/disk', 'Assembly, FORTRAN, COBOL; batch OS', 'Microseconds; IBM 1401, IBM 7094, CDC 1604'],
          ['3rd (1964–1971)', 'IC (SSI & MSI)', 'Magnetic core / early semiconductor RAM', 'BASIC, Pascal, ALGOL; multiprogramming OS', 'Nanoseconds; IBM System/360, PDP-8, PDP-11'],
          ['4th (1971–Present)', 'Microprocessor (LSI & VLSI)', 'Semiconductor RAM/ROM; HDD, floppy', 'C, C++, SQL, GUI OS (Windows, macOS, Linux)', 'Picoseconds / GHz; Intel 4004, IBM PC, Apple Mac, Cray-1'],
          ['5th (Present & Beyond)', 'ULSI, AI, Parallel / Quantum', 'High-density DDR5, NVMe SSD, Cloud', 'Python, Prolog, NLP, Deep Learning, Voice', 'Peta/ExaFLOPS; PARAM Siddhi-AI, AIRAWAT, Frontier']
        ] },
        { t: 'callout', kind: 'exam', title: 'Top 5 Exam Favorites from Computer Generations', text: '1. **First commercial computer:** UNIVAC-I (1951). 2. **Stored-program concept:** John von Neumann (EDVAC). 3. **Father of the Computer:** Charles Babbage (Analytical Engine); **First Programmer:** Ada Lovelace. 4. **First microprocessor:** Intel 4004 (1971, 4-bit). 5. **IC inventor:** Jack Kilby (Texas Instruments) and Robert Noyce (Fairchild).' },
        { t: 'example', n: '2.1', level: 1, title: 'Identifying Computer Generations from Hardware & Software Clues', problem: 'Identify the computer generation for each system: (a) Uses magnetic core memory and COBOL with transistors; (b) Uses IBM System/360 with keyboard/monitor and multiprogramming; (c) Uses Intel 4004 and VLSI; (d) Uses ULSI and voice-driven AI.', recognise: 'Match the signature switching device (Vacuum Tube, Transistor, IC, VLSI/Microprocessor, ULSI/AI) first; software and memory confirm the match.', method: 'Map each clue against the five-generation progression.', steps: [
          '(a) **Transistors + magnetic core + COBOL** → **2nd Generation (1956–1963)**.',
          '(b) **IBM System/360 + keyboard/monitor + multiprogramming** → **3rd Generation (1964–1971, ICs)**.',
          '(c) **Intel 4004 + VLSI microprocessor** → **4th Generation (1971–present)**.',
          '(d) **ULSI + voice-driven Artificial Intelligence** → **5th Generation (present & beyond)**.'
        ], answer: '(a) 2nd Gen, (b) 3rd Gen, (c) 4th Gen, (d) 5th Gen.', verify: 'Check the switching hardware sequence: Vacuum Tube (1) → Transistor (2) → IC (3) → VLSI Microprocessor (4) → ULSI/AI (5). Every item matches uniquely.' },
        { t: 'hinglish', text: '**Hinglish recap:** Paanch generations ka sabse aasan shortcut yaad rakho — **V-T-I-M-A**: **1st = Vacuum Tubes** (ENIAC, UNIVAC), **2nd = Transistors** (IBM 1401, FORTRAN/COBOL), **3rd = IC** (IBM 360, SSI/MSI), **4th = Microprocessor / VLSI** (Intel 4004, IBM PC), aur **5th = ULSI + AI** (Parallel processing, NLP). Har generation mein size aur heat kam hui, speed aur memory badhi.' }
      ]
    },

    /* =====================================================================
       TOPIC 3 — FUN.1: Classification of Computers & Von Neumann Block Diagram
       ===================================================================== */
    {
      id: 't3',
      title: 'Classification of Computers & Von Neumann Block Diagram',
      level: 2,
      blocks: [
        { t: 'p', text: 'Computers are classified along two primary axes in Indian competitive exams: (1) **by type of data/signal handled** (Analog, Digital, Hybrid) and (2) **by physical size, processing power and user capacity** (Microcomputer, Minicomputer, Mainframe, Supercomputer). Understanding both taxonomies — along with the universal **Von Neumann architecture** that powers digital computers — directly covers the second half of FUN.1.' },
        { t: 'h', text: 'Classification by Signal / Data Representation' },
        { t: 'table', title: 'Analog vs Digital vs Hybrid Computers', head: ['Type', 'Signal Nature', 'How It Works', 'Accuracy & Speed', 'Real-World Examples'], rows: [
          ['**Analog**', 'Continuous physical quantities (voltage, pressure, temperature, rotation)', 'Measures continuously without converting to digits', 'Fast real-time response; lower precision (limited by scale reading)', 'Car speedometer needle, mercury thermometer, seismograph, slide rule, analog voltmeter'],
          ['**Digital**', 'Discrete binary digits (`0` and `1`)', 'Counts and manipulates binary pulses via logic gates', 'Very high accuracy, programmable, repeatable', 'Laptops, desktops, smartphones, digital watches, calculators, ATMs'],
          ['**Hybrid**', 'Both continuous (analog) and discrete (digital)', 'Captures continuous physical measurements via sensors, converts via ADC, processes digitally', 'Combines analog real-time sensing with digital precision & storage', 'Hospital ICU ECG/patient monitors, petrol-pump fuel & price dispensers, flight simulators, radar systems']
        ] },
        { t: 'h', text: 'Classification by Size and Processing Power' },
        { t: 'list', items: [
          '**Microcomputer (Personal Computer):** Built around a single-chip microprocessor and designed for **one user at a time**. Includes desktops, laptops, notebooks, tablets, smartphones, gaming consoles and high-end engineering **workstations**. Lowest cost, highest ubiquity.',
          '**Minicomputer (Mid-Range Computer):** Sits between a microcomputer and a mainframe. Supports **dozens to a couple of hundred simultaneous users** in medium-sized departments, university labs or factory automation. Classic examples: **DEC PDP-11**, **VAX**, **IBM AS/400**.',
          '**Mainframe Computer:** Large, ultra-reliable enterprise server engineered for **massive I/O throughput** (processing millions of simultaneous business transactions per second with 99.999% uptime). Used by **banks (core banking)**, **Indian Railways (IRCTC ticketing)**, **airlines**, **insurance firms** and census departments. Classic example: **IBM zSeries (z16)**.',
          '**Supercomputer:** The fastest, most expensive class of computer, built from tens of thousands of parallel processors and GPUs to solve **compute-intensive scientific problems** — weather forecasting, climate modelling, molecular dynamics, nuclear simulation, space research and large-scale AI training. Speed is measured in **FLOPS** (*Floating-Point Operations Per Second*): MegaFLOPS (`10^{6}`), GigaFLOPS (`10^{9}`), TeraFLOPS (`10^{12}`), **PetaFLOPS** (`10^{15}`) and **ExaFLOPS** (`10^{18}`).'
        ] },
        { t: 'callout', kind: 'exam', title: 'India\'s Supercomputers — Must-Know Facts for Bihar STET & BPSC TRE', text: '**PARAM 8000** (1991), developed by **C-DAC** (Centre for Development of Advanced Computing, Pune) under **Dr. Vijay Bhatkar**, is India\'s first indigenously built supercomputer. Later milestones include **PARAM Yuva II**, **Pratyush** and **Mihir** (weather forecasting at IITM Pune / NCMRWF), **PARAM Siddhi-AI** (C-DAC Pune), and **AIRAWAT** (AI Research, Analytics and Knowledge Assimilation Platform at C-DAC Pune, rated at ~13.17 petaFLOPS peak AI compute, ranked #75 globally in the TOP500 June 2023 list). Globally, **Cray-1** (1976, Seymour Cray) is the iconic early supercomputer, and **Frontier** (USA, 2022) was the first publicly confirmed exascale (`> 1` ExaFLOPS) supercomputer.' },
        { t: 'callout', kind: 'trap', title: 'Mainframe vs Supercomputer — The Classic Exam Distinction', text: 'Do not confuse **Mainframe** and **Supercomputer**: a **Supercomputer** channels all its parallel power into executing **one or a few gigantic scientific calculations** as fast as possible (high **FLOPS**). A **Mainframe** excels at handling **thousands of concurrent users and high-volume I/O transactions** reliably (high **MIPS / TPS** — transactions per second), such as banking and railway reservations.' },
        { t: 'h', text: 'Von Neumann Architecture & Block Diagram of a Computer' },
        { t: 'p', text: 'Proposed by **John von Neumann** in his 1945 *First Draft of a Report on the EDVAC*, the **Von Neumann architecture** defines five functional units that appear in virtually every modern general-purpose computer: **Input Unit**, **Control Unit (CU)**, **Arithmetic Logic Unit (ALU)**, **Memory Unit** and **Output Unit**. Together, the CU, ALU and high-speed on-chip **Registers** form the **Central Processing Unit (CPU)** — often called the "brain" of the computer.' },
        { t: 'svg', svg: vonNeumannSvg, title: 'Von Neumann Block Diagram of a Digital Computer', caption: 'Solid arrows show data and instruction flow; dashed arrows show timing and coordination signals issued by the Control Unit (CU).' },
        { t: 'terms', items: [
          ['Input Unit', 'Accepts human-readable data and instructions, converts them into binary codes (`0` and `1`), and supplies them to primary memory for processing.'],
          ['Arithmetic Logic Unit (ALU)', 'The computational engine inside the CPU that performs all **arithmetic operations** (`+`, `−`, `×`, `÷`) and **logical/bitwise operations** (`<`, `>`, `=`, `AND`, `OR`, `NOT`, shifts).'],
          ['Control Unit (CU)', 'The "nerve centre" or "traffic police" of the CPU. It **does not process data itself**; instead, it fetches instructions from memory, decodes opcodes, and sends timed electrical control signals telling the ALU, registers, memory and I/O devices what to do and when.'],
          ['CPU Registers', 'Tiny, ultra-fast volatile storage cells inside the CPU itself. Key special-purpose registers: **PC (Program Counter)** holds the address of the *next* instruction to fetch; **IR (Instruction Register)** holds the *current* instruction being decoded; **MAR (Memory Address Register)** holds the memory address being read/written; **MDR / MBR (Memory Data/Buffer Register)** holds the actual data word transferred to/from memory; **AC (Accumulator)** holds intermediate ALU results.'],
          ['Memory Unit', 'Stores active programs, input data, intermediate results and final output in **Primary Memory** (RAM/ROM/Cache, directly accessed by CPU) and retains them permanently in **Secondary Storage** (SSD/HDD).'],
          ['Output Unit', 'Converts binary results from memory back into human-understandable visual, printed or audio form.']
        ] },
        { t: 'p', text: 'Every instruction executes through the repeating **Fetch–Decode–Execute (Instruction) Cycle**: (1) **Fetch:** CU places `PC` into `MAR`, reads the instruction from memory into `MDR` and `IR`, and increments `PC`; (2) **Decode:** CU interprets the opcode in `IR` and identifies operands; (3) **Execute:** ALU performs the operation (or memory/I/O transfer occurs) and writes the result back to a register or memory. Because a classic Von Neumann machine shares **one single bus** for both instructions and data, the CPU cannot fetch an instruction and read data in the exact same clock cycle — a famous limitation called the **Von Neumann Bottleneck** (mitigated in modern CPUs by split L1 Instruction and L1 Data caches, a **Modified Harvard** design).' },
        { t: 'example', n: '3.1', level: 2, title: 'Converting Supercomputer FLOPS Across SI Scales', problem: 'India\'s AIRAWAT supercomputer has a rated peak compute performance of `13.17` PetaFLOPS. Express this speed in (a) TeraFLOPS, (b) GigaFLOPS, and (c) raw floating-point operations per second in scientific notation.', recognise: 'FLOPS uses standard SI decimal powers of 10: Kilo = 10^3, Mega = 10^6, Giga = 10^9, Tera = 10^12, Peta = 10^15, Exa = 10^18.', method: 'Multiply by 10^3 for each step downward in the SI prefix ladder.', steps: [
          '1 PetaFLOPS = `10^{15}` FLOPS, 1 TeraFLOPS = `10^{12}` FLOPS, 1 GigaFLOPS = `10^{9}` FLOPS.',
          '(a) In TeraFLOPS: `13.17 × 10^{15} ÷ 10^{12} = 13.17 × 10^{3} = 13,170` TeraFLOPS.',
          '(b) In GigaFLOPS: `13,170 × 10^{3} = 13,170,000` GigaFLOPS (`1.317 × 10^{7}` GFLOPS).',
          '(c) Raw operations per second: `13.17 × 10^{15} = 1.317 × 10^{16}` floating-point operations per second.'
        ], answer: '(a) 13,170 TeraFLOPS; (b) 13,170,000 GigaFLOPS; (c) 1.317 × 10^16 FLOPS.', verify: 'Check: `1.317 × 10^{16} / 10^{15} = 13.17` PetaFLOPS. Note that 1 ExaFLOPS (`10^{18}`) would be `~75.9×` faster than `13.17` PetaFLOPS.' },
        { t: 'hinglish', text: '**Hinglish recap:** Signal ke hisaab se 3 types: **Analog** (continuous, jaise speedometer), **Digital** (0/1, jaise laptop), **Hybrid** (dono ka mix, jaise ICU monitor ya petrol pump). Size ke hisaab se: **Micro < Mini < Mainframe** (banking/IRCTC, high transactions) **< Supercomputer** (weather/AI, speed **FLOPS** mein, India ka pehla **PARAM 8000**). CPU ke teen hisse: **ALU** (calculation/logic), **CU** (control/traffic police — khud calculate nahi karta), aur **Registers** (PC, IR, MAR, MDR, Accumulator).' }
      ]
    },

    /* =====================================================================
       TOPIC 4 — FUN.2: Input Devices
       ===================================================================== */
    {
      id: 't4',
      title: 'Input Devices: Keyboard, Pointing, OMR, OCR, MICR, Barcode & Biometrics',
      level: 1,
      blocks: [
        { t: 'p', text: 'An **input device** is any peripheral hardware component that captures data, commands or physical signals from the outside world and converts them into binary electrical signals the CPU can process. Input devices are grouped into four practical families: **text-entry devices** (keyboards), **pointing devices** (mouse, trackball, touchpad, joystick, light pen), **optical/magnetic recognition scanners** (flatbed scanner, OMR, OCR, MICR, barcode/QR readers) and **multimedia/biometric sensors** (touch screens, microphones, cameras, fingerprint/iris scanners).' },
        { t: 'h', text: 'Keyboard & Pointing Devices' },
        { t: 'list', items: [
          '**Keyboard:** The primary text-input device, most commonly using the **QWERTY** layout (named after the first six letters on the top-left alphabetic row, invented by Christopher Latham Sholes). A standard full-size keyboard has **104 keys** (101–108 depending on OS keys) divided into: **Alphanumeric keys**, **Function keys** (`F1`–`F12`), **Modifier keys** (`Shift`, `Ctrl`, `Alt`, `Windows/Cmd` — change the action of another key), **Toggle keys** (`Caps Lock`, `Num Lock`, `Scroll Lock` — switch a mode ON/OFF), **Navigation keys** (Arrows, `Home`, `End`, `PgUp`, `PgDn`) and a **Numeric keypad**. Internally, pressing a key generates a unique **scan code** sent to the keyboard controller.',
          '**Mouse:** Invented by **Douglas Engelbart** (1964). Tracks 2D motion across a surface to move an on-screen pointer. Older **mechanical mice** used a rolling rubber ball and optical encoder wheels; modern **optical mice** use an LED and tiny image sensor, while **laser mice** use an infrared laser diode for higher **DPI (Dots Per Inch)** tracking sensitivity and operation on glossy surfaces.',
          '**Trackball & Touchpad:** A **trackball** is essentially an upside-down mechanical mouse where the user rolls the exposed ball with fingers (saves desk space, popular in CAD/medical consoles). A **touchpad (trackpad)** on laptops senses finger position via capacitance.',
          '**Joystick:** A pivoted control stick that transmits 2D/3D angle coordinates — widely used in **video games, flight simulators, CAD and industrial crane/drone controllers**.',
          '**Light Pen:** A handheld photosensitive wand used directly against a **CRT monitor** screen. When the electron beam sweeps past the pen\'s tip, a photodiode detects the light pulse and timing reveals the exact pixel coordinates. Light pens do **not** work on standard LCD/LED screens (which use capacitive styluses or graphics digitiser tablets instead).'
        ] },
        { t: 'h', text: 'Optical & Magnetic Scanning Devices (High-Yield Exam Core)' },
        { t: 'p', text: 'Every Bihar STET and BPSC TRE CS paper loves testing the exact difference between **Scanner, OMR, OCR, MICR and Barcode/QR readers**. Read the physical mechanism behind each one carefully so you never mix them up:' },
        { t: 'table', title: 'Master Comparison — OMR vs OCR vs MICR vs Barcode/QR Reader', head: ['Device', 'Full Form', 'What It Reads', 'Physical Mechanism', 'Primary Real-World Use'], rows: [
          ['**OMR**', 'Optical Mark Recognition (or Reader)', 'Presence/absence of dark pencil or pen marks inside pre-printed bubbles/boxes', 'Shines light onto sheet; dark marks reflect **less light** than blank paper', 'Competitive exam answer sheets (STET, BPSC, NEET, OMR sheets), attendance sheets, surveys'],
          ['**OCR**', 'Optical Character Recognition', 'Printed, typed or neatly handwritten **characters/text** on paper', 'Scans bitmap image, matches letter shapes via pattern recognition / AI into editable **ASCII/Unicode text**', 'Digitising books, legal documents, passports, utility bills, searchable PDFs'],
          ['**MICR**', 'Magnetic Ink Character Recognition', 'Special characters printed in **iron-oxide magnetic ink** (E-13B or CMC-7 font)', 'Magnetises ink and reads unique magnetic waveform of each digit — **immune to stamps, ink smudges and folding**', '**Bank cheques** (the 9-digit MICR code at the bottom: 3 digits City + 3 digits Bank + 3 digits Branch)'],
          ['**Barcode / QR**', 'Barcode Reader / Quick Response Scanner', '1D parallel black-and-white vertical bars (UPC/EAN) or 2D square matrix dots (QR)', 'Laser or LED/camera measures reflected light pattern and decodes product ID or URL/UPI string', 'Supermarket billing (POS), library books, courier parcels, UPI payments (QR)']
        ] },
        { t: 'callout', kind: 'trap', title: 'OMR vs OCR vs MICR — Three Instant Elimination Triggers', text: '• If the question mentions **multiple-choice exam answer sheets / darkened bubbles** → always **OMR** (OMR cannot read arbitrary sentences). • If the question mentions **converting a scanned printed page into editable Word/ASCII text** → always **OCR**. • If the question mentions **bank cheques or magnetic iron-oxide ink** → always **MICR**.' },
        { t: 'p', text: 'A **Flatbed Image Scanner** (using a CCD or CIS optical sensor) captures a complete photo/document as a **raster bitmap image** (JPEG/PNG/PDF). By itself, a scanner produces only a *picture* of text; you need **OCR software** on top of the scanned image to convert that picture into editable characters.' },
        { t: 'h', text: 'Touch Screens, Biometric Sensors & Multimedia Input' },
        { t: 'list', items: [
          '**Touch Screen:** Acts simultaneously as an **input and output device** (I/O device). **Resistive** touch screens use two flexible conductive layers pressed together by any object (finger, gloved hand, plastic stylus — common in ATMs and POS kiosks). **Capacitive** touch screens sense the tiny electrical charge distortion of a bare human finger (supports multi-touch gestures like pinch-to-zoom — standard in smartphones and tablets). **Infrared** touch screens use a bezel grid of IR LEDs and photodetectors (large interactive classroom smartboards).',
          '**Biometric Sensors:** Capture unique physiological or behavioural human traits for authentication — **fingerprint scanners** (optical, capacitive or ultrasonic), **iris scanners** (coloured ring patterns around the pupil), **retina scanners** (blood-vessel pattern at the back of the eye), **facial recognition** and **voice recognition**. India\'s **Aadhaar** system uses fingerprint and iris biometrics.',
          '**Audio & Video Input:** A **microphone** converts acoustic pressure waves into analog electrical voltage, which an **ADC (Analog-to-Digital Converter)** on the sound card samples into digital audio. **Webcams** and **digital cameras** use CMOS/CCD image sensors to capture video frames.',
          '**Smart Card & RFID Readers:** Smart cards embed an IC chip (EMV debit/credit cards, SIM cards, Metro cards); **RFID (Radio Frequency Identification)** reads tags wirelessly via radio waves (used in **FASTag** highway tolling and warehouse inventory).'
        ] },
        { t: 'example', n: '4.1', level: 1, title: 'Selecting the Exact Input Device for Four Real-World Scenarios', problem: 'Choose the most appropriate input device for each task: (a) Clearing 100,000 cheques overnight at an RBI clearing house; (b) Grading 2 lakh Bihar STET multiple-choice bubble sheets; (c) Converting a 1960s printed Hindi/English textbook into an editable document; (d) Checking out groceries at a supermarket counter.', recognise: 'Match each task\'s physical medium (magnetic ink, shaded bubbles, printed letters, vertical bar codes) directly to MICR, OMR, OCR or Barcode Reader.', method: 'Eliminate devices that cannot read the required medium or lack the required accuracy/speed.', steps: [
          '(a) Bank cheques carry iron-oxide magnetic ink digits that must be read reliably even if stamped or folded → **MICR (Magnetic Ink Character Recognition)**.',
          '(b) Multiple-choice answer sheets contain pre-printed bubbles shaded in dark pen/pencil → **OMR (Optical Mark Recognition)**.',
          '(c) Converting printed text pages into editable digital characters → **Scanner + OCR (Optical Character Recognition)**.',
          '(d) Supermarket products carry 1D UPC/EAN bar codes encoding item IDs for instant price lookup → **Barcode Reader**.'
        ], answer: '(a) MICR, (b) OMR, (c) Scanner with OCR, (d) Barcode Reader.', verify: 'Check: Could OCR read cheques? Stamps and signatures over digits would cause errors, whereas MICR reads the magnetic waveform underneath. Could OMR convert textbook paragraphs? No, OMR only detects marks in fixed positions.' },
        { t: 'hinglish', text: '**Hinglish recap:** Input devices mein exam ka sabse favourite combo hai **OMR vs OCR vs MICR**: **OMR** = exam ki bubble sheet (dark mark padhta hai), **OCR** = printed page ko editable text banata hai, **MICR** = bank cheque ka magnetic ink code (9 digits: 3 city + 3 bank + 3 branch). Yaad rakho **Touch Screen** dono input aur output device hai, aur **Light Pen** purane CRT monitor par chalta hai.' }
      ]
    },
    /* =====================================================================
       TOPIC 5 — FUN.2: Output Devices
       ===================================================================== */
    {
      id: 't5',
      title: 'Output Devices: Monitors, Printers (Impact vs Non-Impact), Plotters & Audio',
      level: 2,
      blocks: [
        { t: 'p', text: 'An **output device** translates binary results produced by the CPU into human-perceptible text, graphics, sound or physical hardcopy. Output is classified into two broad categories: **Softcopy output** (temporary, intangible output displayed on a monitor, projector or played through speakers — disappears when power is turned off) and **Hardcopy output** (permanent, tangible output printed on paper or film by printers and plotters).' },
        { t: 'h', text: 'Monitors (Visual Display Units — VDUs)' },
        { t: 'p', text: 'A monitor displays images as a grid of tiny luminous dots called **pixels** (*picture elements*). Display technology has evolved through four major generations, each tested directly in competitive exams:' },
        { t: 'table', title: 'Monitor Display Technologies — CRT vs LCD vs LED vs OLED', head: ['Technology', 'Working Principle', 'Key Strengths', 'Key Limitations'], rows: [
          ['**CRT** (Cathode Ray Tube)', 'Electron gun fires beams across a phosphor-coated glass screen inside a vacuum tube', 'Wide viewing angles, deep contrast, works with light pens', 'Very bulky, heavy, high power draw, emits heat and flicker'],
          ['**LCD** (Liquid Crystal Display)', 'Liquid crystal molecules twist polarised light from a **CCFL** (Cold Cathode Fluorescent Lamp) backlight', 'Slim, lightweight, low power, zero geometric distortion', 'Needs backlight (no true black), narrower viewing angles on TN panels'],
          ['**LED** (LED-backlit LCD)', 'Same liquid-crystal pixel matrix, but uses **Light Emitting Diodes** instead of CCFL for backlighting', 'Thinner, brighter, lower power, longer life and better contrast than CCFL LCD', 'Still relies on a backlight; black pixels can show slight light bleed'],
          ['**OLED** (Organic LED)', 'Each pixel contains organic electroluminescent compounds that **emit their own light** (no backlight needed)', '**True pure blacks** (pixels switch completely off), ultra-fast response, flexible/curved panels', 'Higher cost; risk of static-image **burn-in** over long periods']
        ] },
        { t: 'p', text: 'Four quantitative specifications govern monitor quality and video memory sizing:' },
        { t: 'list', items: [
          '**Resolution:** Total number of horizontal × vertical pixels on screen — e.g., **HD** (`1280 × 720`), **Full HD / 1080p** (`1920 × 1080` = 2,073,600 pixels), **QHD / 1440p** (`2560 × 1440`) and **4K UHD** (`3840 × 2160` = 8,294,400 pixels). Higher resolution produces sharper detail.',
          '**Refresh Rate (Hz):** Number of complete frames the monitor redraws per second. Standard office monitors run at **60 Hz**; smooth gaming/modern displays run at **120 Hz**, **144 Hz** or **240 Hz**. Higher refresh rates reduce flicker and motion blur.',
          '**Pixel Density (PPI) vs Print Resolution (DPI):** **PPI (Pixels Per Inch)** measures screen sharpness, whereas **DPI (Dots Per Inch)** measures how many microscopic ink/toner dots a printer places per linear inch (e.g., 600 DPI or 1200 DPI). **Dot pitch** (in mm) is the diagonal distance between adjacent same-colour sub-pixels — a *smaller* dot pitch means a *sharper* image.',
          '**Color Depth (Bits Per Pixel — bpp):** Number of bits encoding each pixel\'s colour. **8-bit** gives `2^{8} = 256` colours; **24-bit True Color** (8 bits Red + 8 bits Green + 8 bits Blue = 3 bytes/pixel) gives `2^{24} = 16,777,216` (~16.7 million) colours.'
        ] },
        { t: 'formula', name: 'Video Framebuffer Memory Size', html: 'Framebuffer Size (bytes) = Width × Height × (Color Depth in bits / 8)', vars: [
          ['Width × Height', 'screen resolution in pixels'],
          ['Color Depth / 8', 'bytes required to store one pixel (e.g., 24-bit = 3 bytes, 32-bit RGBA = 4 bytes)']
        ] },
        { t: 'example', n: '5.1', level: 2, title: 'Calculating Video Framebuffer Memory for a Full HD Display', problem: 'How much minimum video RAM (framebuffer memory) is needed to store a single uncompressed frame of a Full HD (`1920 × 1080`) display at 24-bit True Color? Express your answer in both bytes and MiB (rounded to two decimal places).', recognise: 'Total pixels × bytes per pixel gives raw framebuffer bytes; divide by 2^20 = 1,048,576 to convert to binary MiB.', method: 'Compute pixel count, multiply by 3 bytes/pixel, then divide by 1,048,576.', steps: [
          'Total pixels = `1920 × 1080 = 2,073,600` pixels.',
          'Bytes per pixel = `24 bits ÷ 8 = 3` bytes.',
          'Framebuffer size in bytes = `2,073,600 × 3 = 6,220,800` bytes.',
          'Convert to MiB (`1 MiB = 1,048,576 B`): `6,220,800 ÷ 1,048,576 ≈ 5.9326 MiB` → **`5.93 MiB`**.'
        ], answer: '6,220,800 bytes (approx. 5.93 MiB).', verify: 'Check: `5.9326 × 1,048,576 ≈ 6,220,782` bytes (matches within rounding). Note that double-buffering (front + back buffer) doubles this to ~11.87 MiB.' },
        { t: 'h', text: 'Printers: Impact vs Non-Impact' },
        { t: 'p', text: 'Printers produce permanent **hardcopy** output and are divided into two fundamental classes based on whether a mechanical element physically strikes the paper:' },
        { t: 'list', items: [
          '**Impact Printers** strike a metal pin or embossed character hammer against an **inked ribbon**, pressing it onto paper (like a mechanical typewriter). Because of physical impact, they are **noisy**, slower and lower-resolution, **but they are the ONLY printers capable of printing multi-part carbon copies** (e.g., railway reservation charts, bank challans, GST duplicate invoices). Sub-types: (1) **Dot Matrix Printer (DMP)** — prints characters as patterns of dots using a 9-pin or 24-pin printhead; speed measured in **CPS (Characters Per Second)**; low running cost; (2) **Daisy Wheel Printer** — rotating wheel with moulded characters on spokes; produces crisp "letter-quality" text but **cannot print graphics**; (3) **Line Printers (Drum, Chain, Band)** — print an entire line nearly simultaneously; speed measured in **LPM (Lines Per Minute)**; used in high-volume mainframe centres.',
          '**Non-Impact Printers** form images **without physically touching the paper** (using ink jets, electrostatic lasers or heat). They are **quiet, fast, capable of high-DPI colour/graphics**, and **cannot produce carbon copies**. Speed is measured in **PPM (Pages Per Minute)**. Sub-types: (1) **Inkjet Printer** — sprays microscopic droplets of **liquid ink** (Cyan, Magenta, Yellow, Black — **CMYK**) through thermal or piezoelectric nozzles; ideal for home photos and colour documents; (2) **Laser Printer** — uses a **laser beam** to draw an electrostatic image onto a photosensitive drum, attracts **dry powdered toner**, transfers it to paper and permanently melts it with a heated **fuser roller**; fastest, sharpest text, lowest cost per page in offices; (3) **Thermal Printer** — applies selective heat to chemically coated **heat-sensitive thermal paper** (no ink ribbon or toner required); used in **ATM slips, POS supermarket receipts, bus tickets and barcode labels**.'
        ] },
        { t: 'table', title: 'Impact vs Non-Impact Printers — Exam Comparison', head: ['Feature', 'Impact Printers (Dot Matrix, Daisy Wheel, Line)', 'Non-Impact Printers (Inkjet, Laser, Thermal)'], rows: [
          ['Physical Contact', 'Printhead/hammer physically strikes inked ribbon & paper', 'No mechanical contact with paper'],
          ['Carbon Copies', '**Yes** (supports multi-part continuous stationery)', '**No** (cannot make carbon copies)'],
          ['Noise Level', 'High (loud clicking/hammering)', 'Very low / virtually silent'],
          ['Print Quality & Graphics', 'Low-to-medium DPI (Daisy wheel: text only, no graphics)', 'High DPI (600–2400+ DPI), crisp text & photo graphics'],
          ['Speed Unit', '**CPS** (character printers) or **LPM** (line printers)', '**PPM** (Pages Per Minute)'],
          ['Consumable', 'Inked fabric ribbon', 'Liquid ink (Inkjet), dry **toner** (Laser), thermal paper (Thermal)']
        ] },
        { t: 'h', text: 'Plotters, Projectors & Audio Output' },
        { t: 'list', items: [
          '**Plotters:** Specialised vector-graphics hardcopy output devices used by **architects, civil/mechanical engineers and cartographers** to draw precise, continuous lines on large paper sheets (A1/A0) for **CAD blueprints, circuit schematics and maps**. Two main types: **Drum Plotter** (paper rolls back and forth on a rotating cylinder while pens move horizontally) and **Flatbed Plotter** (paper stays flat on a table while a gantry moves pens in X and Y axes).',
          '**Projectors:** Project enlarged softcopy video onto a wall or screen using **LCD** (three liquid-crystal RGB panels) or **DLP** (*Digital Light Processing*, using millions of microscopic tilting mirrors on a DMD chip). Brightness is rated in **ANSI Lumens**.',
          '**Speakers & Headphones:** Convert digital audio streams into analog electrical signals via a **DAC (Digital-to-Analog Converter)**, then vibrate a speaker cone with an electromagnet to create sound waves.'
        ] },
        { t: 'example', n: '5.2', level: 1, title: 'Choosing the Right Hardcopy Output Device', problem: 'Match each requirement to the ideal output device: (a) Printing 3-ply carbon-copy bank challans at a branch counter; (b) Printing 500 crisp monochrome question papers rapidly in a school office; (c) Printing instant billing receipts at a grocery POS counter without ink cartridges; (d) Producing an A0-size CAD architectural blueprint.', recognise: 'Check carbon-copy requirement, volume/speed, inkless thermal paper, and large-format vector engineering drawings.', method: 'Map each physical constraint to the uniquely suited printer or plotter.', steps: [
          '(a) Multi-part carbon copies require physical mechanical pressure → **Dot Matrix (Impact) Printer**.',
          '(b) High-volume, fast, crisp monochrome text at low per-page cost → **Laser Printer**.',
          '(c) Instant narrow receipts without ink or toner refills → **Thermal Printer**.',
          '(d) Large-format A0 precision vector blueprints → **Plotter (Drum or Flatbed)**.'
        ], answer: '(a) Dot Matrix Printer, (b) Laser Printer, (c) Thermal Printer, (d) Plotter.', verify: 'Neither Laser nor Inkjet can make carbon copies; Daisy Wheel cannot draw blueprints; Thermal paper fades over time so it is unsuitable for archival question papers.' },
        { t: 'hinglish', text: '**Hinglish recap:** Monitors mein **CRT** purana aur bhaari tha, **LCD/LED** patle hain (backlight use karte hain), aur **OLED** mein har pixel khud roshni deta hai (true black, no backlight). Printers ke do bade group: **Impact** (Dot Matrix, Daisy Wheel, Line — shor karte hain par **carbon copy** nikal sakte hain; speed **CPS/LPM**) aur **Non-Impact** (Inkjet liquid ink, Laser dry **toner**, Thermal bina ink heat paper — shant, fast, speed **PPM**, carbon copy nahi). Engineering maps aur CAD drawings ke liye **Plotter** use hota hai.' }
      ]
    },

    /* =====================================================================
       TOPIC 6 — FUN.2: Ports, Connectors & System Buses
       ===================================================================== */
    {
      id: 't6',
      title: 'Ports, Connectors & System Bus Architecture (with 2^k Memory Numericals)',
      level: 2,
      blocks: [
        { t: 'p', text: 'Inside a computer and along its rear/side panel, **ports** and **buses** are the electrical highways that connect the CPU, memory and external peripherals. A **port** is a physical socket/interface where an external device cable or internal drive plugs into the motherboard; a **bus** is a shared collection of parallel conducting wires (traces on the motherboard PCB) carrying binary address, data and control signals between internal subsystems.' },
        { t: 'h', text: 'External & Internal Ports and Interfaces' },
        { t: 'table', title: 'Essential Computer Ports & Interfaces — Exam Reference', head: ['Port / Interface', 'Signal & Role', 'Key Technical Specifications'], rows: [
          ['**USB** (Universal Serial Bus)', 'Serial, hot-swappable, plug-and-play data + power (up to **127 devices** per host controller)', 'Connectors: **Type-A** (rectangular), **Type-B**, **Micro-USB**, **Type-C** (reversible, supports USB-PD power & DisplayPort Alt Mode). Speeds: USB 1.1 (**12 Mbps**), USB 2.0 (**480 Mbps**), USB 3.0 / 3.2 Gen 1 (**5 Gbps**, blue port), USB 3.2 Gen 2 (**10 Gbps**), USB4 (**40 Gbps**)'],
          ['**VGA** (Video Graphics Array)', '**Analog** video only (no audio)', '15-pin D-sub connector (3 rows of 5 pins, typically blue); legacy monitors and projectors'],
          ['**HDMI** (High-Definition Multimedia Interface)', 'Uncompressed **digital video + multi-channel digital audio** over one cable', 'Standard for TVs, monitors, laptops, projectors; HDMI 2.1 supports up to 48 Gbps (4K@120Hz / 8K@60Hz)'],
          ['**DisplayPort (DP)**', 'High-bandwidth **digital video + audio**', 'Preferred on PC monitors and GPUs; supports high refresh rates, locking connector and **daisy-chaining** (MST) multiple monitors'],
          ['**Ethernet (RJ-45)**', 'Wired LAN networking (twisted-pair UTP cable)', '8P8C modular jack; Fast Ethernet (**100 Mbps**), Gigabit Ethernet (**1 Gbps**), 10GbE (**10 Gbps**)'],
          ['**SATA** (Serial ATA)', 'Internal storage interface (motherboard ↔ HDD / 2.5" SSD / optical drive)', 'Serial point-to-point cable replacing wide ribbon PATA/IDE; **SATA III = 6 Gbps** (~550–600 MB/s practical)'],
          ['**PCIe** (PCI Express)', 'High-speed internal serial expansion bus (GPUs, NVMe SSDs, NICs)', 'Uses point-to-point **lanes** (`x1`, `x4`, `x8`, `x16`); PCIe 3.0 ≈ 1 GB/s per lane, PCIe 4.0 ≈ 2 GB/s per lane, PCIe 5.0 ≈ 4 GB/s per lane'],
          ['**Legacy Ports**', 'Older motherboard connectors (still asked in exams)', '**PS/2** (6-pin round: purple = keyboard, green = mouse); **Serial / COM (RS-232)** sends **1 bit at a time**; **Parallel / LPT (25-pin)** sends **8 bits simultaneously** (old dot-matrix printers)']
        ] },
        { t: 'h', text: 'The System Bus: Address Bus, Data Bus & Control Bus' },
        { t: 'p', text: 'Inside the motherboard, the **System Bus** interconnects the **CPU**, **Main Memory** and **I/O Modules**. It is divided into **three functional buses**, each with a strict directionality and distinct effect on computer performance — one of the most heavily tested topics in FUN.2 and Computer Organization:' },
        { t: 'svg', svg: systemBusSvg, title: 'System Bus Architecture — Unidirectional vs Bidirectional Lines', caption: 'Only the Address Bus is strictly unidirectional (CPU → Memory/I/O). The Data Bus is bidirectional, and the Control Bus is a bidirectional bundle of timing and command lines.' },
        { t: 'terms', items: [
          ['Address Bus (Unidirectional)', 'Carries the binary memory address (or I/O port address) of the location the CPU wants to read or write. Because the CPU (or active DMA bus master) always specifies *where* data lives, the address bus is **strictly unidirectional** (CPU → Memory/I/O). If the address bus has `k` parallel lines (width = `k` bits), the CPU can uniquely address at most `2^{k}` distinct memory locations.'],
          ['Data Bus (Bidirectional)', 'Carries the actual data bytes and instruction opcodes between CPU, memory and I/O. Because the CPU both **reads** from and **writes** to memory, the data bus is **bidirectional**. Its width `w` (e.g., 16-bit, 32-bit, 64-bit) defines how many bits transfer in a single bus cycle — directly matching the processor\'s **word size** and strongly influencing throughput.'],
          ['Control Bus (Bidirectional Group)', 'Carries command, status and synchronisation signals: **Memory Read (`MEMR`)**, **Memory Write (`MEMW`)**, **I/O Read/Write**, **System Clock (`CLK`)**, **Interrupt Request (`IRQ`)**, **Interrupt Acknowledge (`INTA`)**, **Bus Request/Grant** and **Reset**. Individual control lines are unidirectional, so collectively the control bus is **bidirectional** (some signals leave the CPU, like `MEMR`; others enter the CPU, like `IRQ`).']
        ] },
        { t: 'formula', name: 'Maximum Addressable Memory & Bus Bandwidth', html: 'Max Locations = 2^{k}  |  Max Memory = 2^{k} × (Location Size in Bytes)  |  Bandwidth = (Data Bus Width in Bytes) × Bus Frequency', vars: [
          ['k', 'number of address bus lines (address width in bits)'],
          ['Location Size', '1 byte for byte-addressable memory (standard in modern PCs), or word size for word-addressable memory'],
          ['Data Bus Width', 'number of data lines divided by 8 (e.g., 64-bit = 8 bytes per transfer)']
        ] },
        { t: 'callout', kind: 'trap', title: 'Exam Trap — Address Bus Direction & Byte vs Word Addressability', text: '1. Never mark Address Bus as bidirectional — it is **unidirectional** (from CPU to Memory/I/O). 2. Always check whether the question says **byte-addressable** (1 byte per address — default if unstated) or **word-addressable** (e.g., 2 bytes or 4 bytes per address). A 20-bit address bus addresses `2^{20} = 1,048,576` locations = **1 MiB** if byte-addressable, or **2 MiB** if 16-bit word-addressable.' },
        { t: 'example', n: '6.1', level: 1, title: 'Maximum Addressable RAM from Address Bus Width', problem: 'A byte-addressable computer has (a) a 24-bit address bus, and (b) a 32-bit address bus. Calculate the maximum physical RAM each processor can directly address.', recognise: 'Byte-addressable memory means 1 byte per unique address; `k` address lines yield `2^{k}` bytes.', method: 'Split `2^{k}` using the benchmark powers `2^{10} = 1 KiB`, `2^{20} = 1 MiB`, `2^{30} = 1 GiB`.', steps: [
          '(a) For `k = 24`: `2^{24} B = 2^{4} × 2^{20} B = 16 × 1 MiB = 16 MiB` (16,777,216 bytes).',
          '(b) For `k = 32`: `2^{32} B = 2^{2} × 2^{30} B = 4 × 1 GiB = 4 GiB` (4,294,967,296 bytes).'
        ], answer: '(a) 16 MiB; (b) 4 GiB.', verify: 'This is exactly why classic 32-bit operating systems (like 32-bit Windows without PAE) could not directly address more than 4 GiB of RAM!' },
        { t: 'example', n: '6.2', level: 2, title: 'Finding Required Address Lines (Byte-Addressable vs Word-Addressable)', problem: 'A server motherboard supports `64 GiB` of RAM. How many address bus lines `k` are required if memory is (a) **byte-addressable**, and (b) **32-bit (4-byte) word-addressable**?', recognise: 'To find `k`, compute the total number of addressable units `N = Total Capacity ÷ Unit Size`, then take `k = log_{2}(N)`.', method: 'Express `64 GiB` purely as a power of 2, divide by the unit size, and read off the exponent.', steps: [
          'Convert `64 GiB` to bytes: `64 = 2^{6}` and `1 GiB = 2^{30} B`, so `64 GiB = 2^{6} × 2^{30} = 2^{36}` bytes.',
          '(a) **Byte-addressable** (1 byte/address): `N = 2^{36}` locations → `k = 36` address lines.',
          '(b) **4-byte word-addressable**: `N = 2^{36} ÷ 4 = 2^{36} ÷ 2^{2} = 2^{34}` words → `k = 34` address lines.'
        ], answer: '(a) 36 address lines; (b) 34 address lines.', verify: 'Reverse check: `2^{34}` words × `4 B/word = 2^{36} B = 64 GiB`. Fewer address lines are needed when each address points to a wider multi-byte word.' },
        { t: 'example', n: '6.3', level: 2, title: 'Computing Peak Data Bus Bandwidth', problem: 'A 64-bit data bus operates at a bus transfer rate of `800 MHz` (one 64-bit transfer per cycle). What is its peak data transfer bandwidth in GB/s (SI decimal)?', recognise: 'Bandwidth = bytes transferred per cycle × cycles per second.', method: 'Convert 64 bits to bytes, then multiply by `800 × 10^{6}` Hz.', steps: [
          'Data bus width in bytes = `64 bits ÷ 8 = 8` bytes per cycle.',
          'Cycles per second = `800 MHz = 800 × 10^{6}` cycles/s.',
          'Peak bandwidth = `8 B × 800 × 10^{6} s^{-1} = 6,400 × 10^{6} B/s = 6.4 × 10^{9} B/s = 6.4 GB/s`.'
        ], answer: '6.4 GB/s.', verify: 'Check: 8 bytes × 0.8 billion transfers/s = 6.4 billion bytes/s = 6.4 GB/s.' },
        { t: 'hinglish', text: '**Hinglish recap:** Ports mein **VGA** sirf analog video deta hai (15-pin, no audio), **HDMI** aur **DisplayPort** digital video + audio dono dete hain, **USB** hot-swappable hai (max 127 devices, Type-C reversible), aur **RJ-45** Ethernet LAN port hai. **System Bus** ke 3 hisse: **Address Bus** hamesha **unidirectional** hota hai (`k` lines → `2^{k}` max memory locations), **Data Bus** **bidirectional** hota hai (word size batata hai), aur **Control Bus** read/write/clock/interrupt signals chalata hai.' }
      ]
    },

    /* =====================================================================
       TOPIC 7 — FUN.3: Units of Storage & Binary vs Decimal Prefixes
       ===================================================================== */
    {
      id: 't7',
      title: 'Units of Storage & Binary (IEC) vs Decimal (SI) Prefixes',
      level: 2,
      blocks: [
        { t: 'p', text: 'Because digital circuits represent information using two voltage states (`0` and `1`), every file, instruction, photograph and database table is measured in binary storage units. Mastering the exact storage ladder from **bit** up to **Yottabyte**, and separating **IEC binary prefixes (`1024`)** from **SI decimal prefixes (`1000`)**, is one of the highest-return skills in FUN.3.' },
        { t: 'h', text: 'Fundamental Storage Units: Bit, Nibble, Byte & Word' },
        { t: 'list', items: [
          '**Bit (Binary Digit, symbol `b`):** The **smallest unit of data** in a computer. Holds a single binary value: either `0` (OFF) or `1` (ON).',
          '**Nibble:** A group of **4 bits** (half a byte). Since `2^{4} = 16`, one nibble represents exactly **one hexadecimal digit** (`0`–`F`).',
          '**Byte (symbol `B`):** A group of **8 bits** (2 nibbles). Can represent `2^{8} = 256` distinct values (`0` to `255`), sufficient for **one standard ASCII character**. A byte is the **smallest addressable unit** in modern RAM.',
          '**Word:** The natural chunk of bits that a CPU processes, stores in a general-purpose register and transfers over its data bus in one operation (commonly **16-bit**, **32-bit** or **64-bit**).'
        ] },
        { t: 'h', text: 'The Complete Storage Ladder & IEC Binary vs SI Decimal Prefixes' },
        { t: 'p', text: 'Historically, computer scientists noticed that `2^{10} = 1,024` is very close to `10^{3} = 1,000`, so they loosely called `1,024` bytes a "Kilobyte". As capacities grew into gigabytes and terabytes, that 2.4% gap per step compounded into a massive discrepancy! To end confusion, the **IEC (International Electrotechnical Commission, 1998)** standardised dedicated **binary prefixes** (`KiB, MiB, GiB, TiB` — powers of `1024 = 2^{10}`), reserving **SI decimal prefixes** (`KB, MB, GB, TB` — powers of `1000 = 10^{3}`) for exact powers of 10.' },
        { t: 'table', title: 'Complete Storage Unit Ladder — IEC Binary (2^10) vs SI Decimal (10^3)', head: ['Step', 'IEC Binary Unit', 'Exact Binary Value', 'SI Decimal Unit', 'Exact Decimal Value', 'Gap (Binary ÷ Decimal)'], rows: [
          ['0', 'Byte (`B`)', '`1 B` (`8 bits`)', 'Byte (`B`)', '`1 B` (`8 bits`)', '0.0%'],
          ['1', 'Kibibyte (`KiB`)', '`2^{10} B = 1,024 B`', 'Kilobyte (`KB`)', '`10^{3} B = 1,000 B`', '+2.4%'],
          ['2', 'Mebibyte (`MiB`)', '`2^{20} B = 1,048,576 B`', 'Megabyte (`MB`)', '`10^{6} B = 10^{3} KB`', '+4.9%'],
          ['3', 'Gibibyte (`GiB`)', '`2^{30} B = 1,073,741,824 B`', 'Gigabyte (`GB`)', '`10^{9} B = 10^{3} MB`', '+7.4%'],
          ['4', 'Tebibyte (`TiB`)', '`2^{40} B = 1,024 GiB`', 'Terabyte (`TB`)', '`10^{12} B = 10^{3} GB`', '+10.0%'],
          ['5', 'Pebibyte (`PiB`)', '`2^{50} B = 1,024 TiB`', 'Petabyte (`PB`)', '`10^{15} B = 10^{3} TB`', '+12.6%'],
          ['6', 'Exbibyte (`EiB`)', '`2^{60} B = 1,024 PiB`', 'Exabyte (`EB`)', '`10^{18} B = 10^{3} PB`', '+15.3%'],
          ['7', 'Zebibyte (`ZiB`)', '`2^{70} B = 1,024 EiB`', 'Zettabyte (`ZB`)', '`10^{21} B = 10^{3} EB`', '+18.1%'],
          ['8', 'Yobibyte (`YiB`)', '`2^{80} B = 1,024 ZiB`', 'Yottabyte (`YB`)', '`10^{24} B = 10^{3} ZB`', '+20.9%']
        ] },
        { t: 'callout', kind: 'shortcut', title: 'Mnemonic for Ascending Storage Order', text: 'Remember **B → K → M → G → T → P → E → Z → Y** with **"Big Kings Make Giant Towers, People Enjoy Zesty Yams"** (Byte, Kilo, Mega, Giga, Tera, Peta, Exa, Zetta, Yotta). In 2022, SI also added **Ronnabyte (`10^{27}`)** and **Quettabyte (`10^{30}`)** above Yottabyte.' },
        { t: 'callout', kind: 'trap', title: 'Two Classic Exam Traps: Case of `b` vs `B` and Textbook `1024` Convention', text: '1. **Lowercase `b` = bits, Uppercase `B` = Bytes (`1 B = 8 b`)**: Internet plans are advertised in **Mbps** (*megabits* per second), whereas file sizes are measured in **MB** (*megabytes*). A `100 Mbps` fibre connection downloads at `100 ÷ 8 = 12.5 MB/s`, NOT `100 MB/s`! 2. **Traditional Exam Convention:** In many Indian exam MCQs (STET/BPSC/NCERT) that do not mention IEC/SI explicitly, `1 KB = 1024 B`, `1 MB = 1024 KB`, `1 GB = 1024 MB` is the expected answer — unless the question specifically contrasts SI decimal (`1000`) against IEC binary (`1024`) or asks about advertised hard-disk capacity.' },
        { t: 'example', n: '7.1', level: 1, title: 'Converting MiB to Bytes, Nibbles and Bits', problem: 'How many (a) bytes, (b) nibbles, and (c) bits are contained in `2 MiB` (2 binary megabytes)?', recognise: 'Use `1 MiB = 2^{20} = 1,048,576` bytes, `1 byte = 2 nibbles`, and `1 byte = 8 bits`.', method: 'Multiply step by step using exact powers of 2.', steps: [
          '(a) Bytes: `2 MiB = 2 × 1,024 × 1,024 = 2 × 1,048,576 = 2,097,152` bytes (`2^{21}` bytes).',
          '(b) Nibbles (`2` per byte): `2,097,152 × 2 = 4,194,304` nibbles (`2^{22}` nibbles).',
          '(c) Bits (`8` per byte): `2,097,152 × 8 = 16,777,216` bits (`2^{24}` bits).'
        ], answer: '(a) 2,097,152 bytes; (b) 4,194,304 nibbles; (c) 16,777,216 bits.', verify: 'Check powers of 2: `2^{21}` bytes × `2^{3}` bits/byte = `2^{24} = 16,777,216` bits; `16,777,216 ÷ 4 = 4,194,304` nibbles.' },
        { t: 'example', n: '7.2', level: 2, title: 'Why a "1 TB" Hard Drive Shows ~931 GiB in Windows', problem: 'You buy a brand-new external hard drive labelled **"1 TB"** by the manufacturer (SI decimal). When you plug it into Windows (which divides by binary `2^{30}` to report gigabytes), what capacity in GiB does Windows display? Also compute the display size of a **"500 GB"** SSD.', recognise: 'Storage manufacturers sell drives in **SI decimal** (`1 TB = 10^{12} B`), while Windows calculates capacity in **IEC binary GiB** (`1 GiB = 2^{30} = 1,073,741,824 B`) — even though Windows prints the label "GB".', method: 'Divide the exact SI decimal byte count by `2^{30} = 1,073,741,824`.', steps: [
          'Manufacturer\'s 1 TB (SI decimal) = `1,000,000,000,000` bytes (`10^{12}` B).',
          '1 GiB (IEC binary) = `1,024 × 1,024 × 1,024 = 1,073,741,824` bytes (`2^{30}` B).',
          'Windows displayed capacity for 1 TB = `1,000,000,000,000 ÷ 1,073,741,824 = 931.32257... ≈ 931.32 GiB` (shown as **"931 GB"**).',
          'For a 500 GB (SI decimal) SSD (`500 × 10^{9}` B): `500,000,000,000 ÷ 1,073,741,824 = 465.66128... ≈ 465.66 GiB` (shown as **"465 GB"**).'
        ], answer: '1 TB drive shows ~931.32 GiB; 500 GB SSD shows ~465.66 GiB.', verify: 'Notice `465.66 × 2 = 931.32` GiB! None of your disk space is "missing" or defective — it is purely the difference between base-1000 and base-1024 measurement.' },
        { t: 'example', n: '7.3', level: 2, title: 'File Download Time — Separating Mbps (bits) from MB (Bytes)', problem: 'How many seconds will it take to download a `600 MB` (SI decimal, `600 × 10^{6}` bytes) software installer over a steady `100 Mbps` (`100 × 10^{6}` bits/second) broadband connection?', recognise: 'File size is in **Bytes (uppercase B)** while network speed is in **bits per second (lowercase b)**. Convert both to bits (or both to bytes) before dividing.', method: 'Multiply MB by 8 to get megabits (Mb), then divide by Mbps.', steps: [
          'Convert file size from megabytes to megabits: `600 MB × 8 bits/byte = 4,800 Mb` (megabits).',
          'Divide total megabits by link speed: `Time = 4,800 Mb ÷ 100 Mbps = 48` seconds.',
          '(Alternative method: `100 Mbps ÷ 8 = 12.5 MB/s`; `600 MB ÷ 12.5 MB/s = 48` seconds.)'
        ], answer: '48 seconds.', verify: 'If a candidate forgets the factor of 8, they mistakenly answer `600 / 100 = 6` seconds — always check `b` vs `B`!' },
        { t: 'hinglish', text: '**Hinglish recap:** Sabse chhoti unit **bit** (0 ya 1), **4 bits = 1 Nibble**, **8 bits = 1 Byte**. Ladder yaad rakho: **KB → MB → GB → TB → PB → EB → ZB → YB**. **IEC binary** mein har step `1024 = 2^{10}` hota hai (`KiB, MiB, GiB`), aur **SI decimal** mein `1000 = 10^{3}` (`KB, MB, GB`). Isi wajah se 1 TB (`10^{12}` B) hard disk Windows mein `10^{12} ÷ 2^{30} ≈ 931.32 GiB` dikhti hai. Aur yaad rakhna: chhota `b` = bit, bada `B` = Byte (`1 B = 8 b`)!' }
      ]
    },
    /* =====================================================================
       TOPIC 8 — FUN.3: Primary Memory (RAM, ROM) & Memory Hierarchy Pyramid
       ===================================================================== */
    {
      id: 't8',
      title: 'Primary Memory (SRAM, DRAM, ROM Types) & the Memory Hierarchy Pyramid',
      level: 2,
      blocks: [
        { t: 'p', text: '**Primary Memory** (also called **Main Memory** or **Internal Memory**) is the high-speed semiconductor memory that the CPU accesses **directly** over the system bus to fetch active instructions and operands. Unlike secondary storage (SSD/HDD), primary memory has nanosecond-level access times, smaller capacity and higher cost per gigabyte. Primary memory consists of two complementary families: **RAM (Random Access Memory)** — volatile read/write working space — and **ROM (Read-Only Memory)** — non-volatile firmware storage that wakes the computer up when power is switched on.' },
        { t: 'h', text: 'RAM: Static RAM (SRAM) vs Dynamic RAM (DRAM)' },
        { t: 'p', text: 'RAM is **random access** because any memory cell can be read or written in roughly the same constant time regardless of its physical address (unlike sequential magnetic tape), and it is **volatile** because all stored bits vanish the instant electrical power is removed. The two hardware implementations of RAM — **SRAM** and **DRAM** — are among the most frequently compared concepts in Bihar STET and BPSC TRE:' },
        { t: 'table', title: 'SRAM vs DRAM — Complete Architectural Comparison', head: ['Property', 'SRAM (Static RAM)', 'DRAM (Dynamic RAM)'], rows: [
          ['Storage Cell Circuit', '**Flip-flops** (typically 6 transistors — 6T per bit)', '**1 Transistor + 1 Capacitor** (1T1C per bit)'],
          ['Periodic Refreshing', '**Not required** (retains bit as long as power stays ON)', '**Required** every few milliseconds (capacitor leaks electric charge)'],
          ['Access Speed', '**Very fast** (~1–5 ns)', 'Slower (~50–70 ns)'],
          ['Storage Density & Size', 'Low density (6 transistors take larger silicon area)', '**High density** (compact 1T1C cells pack gigabytes on one DIMM)'],
          ['Cost per Bit', 'High (expensive)', 'Low (economical)'],
          ['Power Consumption', 'Lower idle power, higher active switching power', 'Continuous refresh power overhead'],
          ['Primary Role', '**CPU Cache Memory (L1, L2, L3)**', '**Main System RAM (DDR4, DDR5 SDRAM)**']
        ] },
        { t: 'p', text: 'Modern PC main memory uses **SDRAM** (*Synchronous DRAM*, synchronised to the system clock) and specifically **DDR SDRAM** (*Double Data Rate* — DDR3, DDR4, DDR5), which transfers data on **both the rising edge and the falling edge** of every clock cycle, effectively doubling transfer rate without doubling clock frequency.' },
        { t: 'h', text: 'ROM (Read-Only Memory) & Its Five Types' },
        { t: 'p', text: 'When you press the power button, RAM is completely empty. The CPU needs a permanent, **non-volatile** set of startup instructions — the **BIOS** (*Basic Input/Output System*) or modern **UEFI** (*Unified Extensible Firmware Interface*) — to run **POST** (*Power-On Self-Test*, checking RAM, keyboard and drives) and load the operating system bootloader from disk into RAM. That permanent firmware lives in **ROM**:' },
        { t: 'list', items: [
          '**Masked ROM (MROM):** Data is permanently hardwired into the silicon mask during factory fabrication. Cheapest in massive quantities, completely **unmodifiable** after manufacture.',
          '**PROM (Programmable ROM):** Manufactured blank; a technician writes data **once** (OTP — *One-Time Programmable*) using a PROM programmer that permanently blows microscopic fusible links. Once programmed, it cannot be erased.',
          '**EPROM (Erasable Programmable ROM):** Can be erased and reprogrammed multiple times. To erase, the chip must be removed from the circuit and its transparent **quartz glass window** exposed to **ultraviolet (UV) light** for ~15–20 minutes — erasing the *entire* chip at once.',
          '**EEPROM (Electrically Erasable Programmable ROM):** Can be erased and rewritten **electrically, byte-by-byte**, right inside the circuit without removing the chip or using UV light. Slower to write than RAM and has finite write endurance (~10^{5}–10^{6} cycles).',
          '**Flash Memory:** A high-speed, high-density derivative of EEPROM that erases and rewrites data in **blocks (pages/sectors)** instead of single bytes, making it dramatically faster and cheaper. **NOR Flash** supports execute-in-place (used for modern UEFI BIOS chips and microcontrollers); **NAND Flash** offers ultra-high density (used in **SSDs, USB pen drives, SD cards and smartphone storage**).'
        ] },
        { t: 'callout', kind: 'trap', title: 'Exam Trap — EPROM vs EEPROM vs Flash Erase Method', text: '• **PROM** = fusible links, write **once**, never erasable. • **EPROM** = **UV light** through quartz window, erases **whole chip**. • **EEPROM** = **electrical** erase, **byte-by-byte**. • **Flash** = **electrical** erase, **block-by-block** (faster than EEPROM).' },
        { t: 'h', text: 'The Memory Hierarchy Pyramid & Locality of Reference' },
        { t: 'p', text: 'Computer architects face an unavoidable physical trade-off: **fast memory is expensive and small**, while **cheap, large memory is slow**. No single technology can give us 2 TB of 1-nanosecond storage at ₹5,000. The solution is the **Memory Hierarchy** — arranging multiple tiers of memory in a pyramid so that the CPU enjoys the *speed* of the top tier (Registers & SRAM Cache) at the *cost per bit* of the bottom tiers (DRAM & SSD/HDD).' },
        { t: 'svg', svg: memoryHierarchySvg, title: 'Computer Memory Hierarchy Pyramid', caption: 'Moving up the pyramid increases speed and cost per bit while decreasing capacity; moving down increases capacity and lowers cost per bit while increasing access latency.' },
        { t: 'p', text: 'Why does a tiny 64 KiB L1 cache satisfy over 90% of CPU memory requests? Because real programs obey the **Principle of Locality of Reference**:' },
        { t: 'list', items: [
          '**Temporal Locality (Locality in Time):** If the CPU accesses a memory location now (e.g., a loop counter variable or loop body instruction), it is very likely to access that **exact same location again soon**. Keeping recently used items in cache exploits temporal locality.',
          '**Spatial Locality (Locality in Space):** If the CPU accesses address `X` (e.g., array element `A[0]`), it is very likely to access **nearby addresses `X+1, X+2, ...`** next. Fetching entire contiguous **cache lines** (typically 64 bytes) from RAM exploits spatial locality.'
        ] },
        { t: 'p', text: 'Modern CPUs use three cache levels: **L1 Cache** (smallest: 32–128 KiB per core, fastest: ~1 ns, split into L1i for instructions and L1d for data), **L2 Cache** (medium: 256 KiB–2 MiB per core, ~3–5 ns) and **L3 Cache** (largest: 8–64+ MiB, shared across all CPU cores, ~10–15 ns). When the CPU finds requested data in cache, it is a **Cache Hit** (probability = hit ratio `h`); otherwise it is a **Cache Miss** (miss ratio `1 − h`) and must fetch from slower Main RAM.' },
        { t: 'formula', name: 'Effective Access Time (EAT) of a Cache–RAM System', html: 'Hierarchical (Serial): EAT = h × T_{c} + (1 − h) × (T_{c} + T_{m}) = T_{c} + (1 − h) × T_{m}   |   Simultaneous (Parallel): EAT = h × T_{c} + (1 − h) × T_{m}', vars: [
          ['h', 'cache hit ratio (between 0 and 1, e.g., 0.90 for 90% hits)'],
          ['T_{c}', 'cache memory access time (ns)'],
          ['T_{m}', 'main memory (DRAM) access time (ns)']
        ] },
        { t: 'example', n: '8.1', level: 2, title: 'Computing Effective Access Time (EAT) for a Cache + DRAM System', problem: 'A CPU has an L1 cache with access time `T_{c} = 2 ns` and a main DRAM with access time `T_{m} = 50 ns`. If the cache hit ratio is `90%` (`h = 0.90`), calculate the Effective Access Time (EAT) assuming **hierarchical (serial) lookup**, where main memory is accessed only after a cache miss is detected.', recognise: 'Serial/hierarchical lookup always pays `T_{c}` first, and pays an extra `T_{m}` only on misses `(1 − h)`.', method: 'Substitute `h = 0.90`, `T_{c} = 2 ns`, `T_{m} = 50 ns` into `EAT = T_{c} + (1 − h) × T_{m}`.', steps: [
          'Hit ratio `h = 0.90` → Miss ratio `1 − h = 1 − 0.90 = 0.10`.',
          'On a hit (`90%` of accesses), time = `2 ns`.',
          'On a miss (`10%` of accesses), time = `T_{c} + T_{m} = 2 + 50 = 52 ns`.',
          'Weighted average: `EAT = (0.90 × 2) + (0.10 × 52) = 1.8 + 5.2 = 7.0 ns`.',
          '(Shortcut check: `T_{c} + (1 − h) × T_{m} = 2 + 0.10 × 50 = 2 + 5 = 7.0 ns`.)'
        ], answer: '7.0 ns (a ~7.1× speedup compared to 50 ns DRAM without cache!).', verify: 'Notice that if the question instead stated **simultaneous (parallel) lookup**, `EAT = 0.90 × 2 + 0.10 × 50 = 1.8 + 5.0 = 6.8 ns`. Always read whether lookup is hierarchical or simultaneous.' },
        { t: 'example', n: '8.2', level: 1, title: 'Matching Memory Technologies to Hardware Requirements', problem: 'Select the exact memory type (`Register`, `SRAM`, `DRAM`, `EPROM`, `EEPROM`, `NAND Flash`) for each requirement: (a) Fastest storage inside the CPU holding the current instruction; (b) L2 cache requiring no periodic refresh; (c) 16 GB main system memory requiring periodic refresh; (d) Legacy ROM erased by ultraviolet light; (e) Modern SSD and USB pen drive storage.', recognise: 'Match speed, volatility, refresh behaviour and erase mechanism.', method: 'Pair each requirement directly with its defining memory technology.', steps: [
          '(a) Fastest on-chip storage holding current instruction → **CPU Register** (specifically the Instruction Register, IR).',
          '(b) L2 cache built with flip-flops, no refresh → **SRAM (Static RAM)**.',
          '(c) 16 GB main memory built with 1T1C capacitors needing periodic refresh → **DRAM (Dynamic RAM)**.',
          '(d) Erased via UV light through a quartz window → **EPROM**.',
          '(e) High-density block-erasable non-volatile storage for SSDs and pen drives → **NAND Flash Memory**.'
        ], answer: '(a) Register, (b) SRAM, (c) DRAM, (d) EPROM, (e) NAND Flash.', verify: 'Check volatility: (a), (b), (c) are volatile; (d) and (e) are non-volatile.' },
        { t: 'hinglish', text: '**Hinglish recap:** **RAM** volatile hai (light gayi, data gaya). **SRAM** flip-flops se banta hai, refresh nahi chahiye, bahut fast aur mehnga → **Cache (L1/L2/L3)** mein use hota hai. **DRAM** 1 transistor + 1 capacitor se banta hai, baar-baar **refresh** chahiye, sasta aur bada → **Main RAM** mein use hota hai. **ROM** non-volatile hai (BIOS/UEFI + POST rakhta hai): **PROM** (1 baar write), **EPROM** (UV light se poora erase), **EEPROM** (bijli se byte-by-byte erase), **Flash** (block-by-block erase). **Memory Hierarchy** upar se neeche: **Registers → Cache → RAM → SSD/HDD → Optical/Tape** (upar tez aur mehnga, neeche slow aur bada).' }
      ]
    },

    /* =====================================================================
       TOPIC 9 — FUN.3: Secondary Storage (HDD, SSD, Optical, Flash) & Cloud
       ===================================================================== */
    {
      id: 't9',
      title: 'Secondary Storage (HDD Geometry & Math, SSD, Optical, Flash) & Cloud Storage',
      level: 3,
      blocks: [
        { t: 'p', text: '**Secondary Storage** (also called **Auxiliary** or **External Storage**) provides **non-volatile**, high-capacity, low-cost permanent retention for the operating system, applications and user files. Because the CPU cannot execute instructions directly from secondary storage, programs and data must first be copied into Primary Memory (RAM). Secondary storage spans four physical technologies — **Magnetic (HDD & Tape)**, **Solid-State Flash (SSD, Pen Drive, SD Card)**, **Optical (CD, DVD, Blu-ray)** — plus modern **Cloud Storage**.' },
        { t: 'h', text: 'Hard Disk Drive (HDD) — Mechanical Geometry & Numericals' },
        { t: 'p', text: 'A **Hard Disk Drive (HDD)** is an electromechanical magnetic storage device consisting of one or more rigid circular **platters** (aluminium or glass coated with ferromagnetic material) mounted on a central **spindle** that spins continuously at **5,400 RPM**, **7,200 RPM** (standard desktop), or **10,000–15,000 RPM** (enterprise servers). Both the top and bottom faces of each platter are magnetic **recording surfaces** (so `P` double-sided platters provide `2P` recording surfaces), each served by its own **read/write head** mounted on a single ganged **actuator arm**.' },
        { t: 'svg', svg: hddGeometrySvg, title: 'Hard Disk Drive (HDD) Geometry — Platter, Track, Sector & Cylinder', caption: 'Every recording surface is divided into concentric tracks and pie-slice sectors. A cylinder is the vertical stack of all tracks at the exact same radius across all platter surfaces.' },
        { t: 'terms', items: [
          ['Track', 'One of thousands of concentric circular rings on a platter surface where magnetic bits are recorded.'],
          ['Sector', 'A pie-slice wedge dividing tracks into fixed-size addressable data blocks — historically **512 bytes**, and **4 KiB (4,096 bytes)** on modern Advanced Format drives. A sector is the smallest physical unit of disk I/O.'],
          ['Cylinder', 'The vertical set of all tracks located at the **same radius** across all recording surfaces. Because all read/write heads move together on one actuator arm, the drive can read/write an entire cylinder without moving the arm (**zero additional seek time**).'],
          ['Seek Time', 'The mechanical time taken by the actuator arm to move the read/write head radially to the target **track/cylinder** (typically 3–10 ms).'],
          ['Rotational Latency (Delay)', 'Once the head is on the right track, the waiting time for the spinning platter to bring the target **sector** underneath the head. On average, the disk waits for **half a full rotation**.'],
          ['Transfer Time', 'The time taken to actually read/write the requested bytes as they pass beneath the head (`Bytes ÷ Transfer Rate`).']
        ] },
        { t: 'formula', name: 'HDD Total Capacity & Average Access Time', html: 'Capacity = Surfaces × Tracks/Surface × Sectors/Track × Bytes/Sector   |   Avg Rotational Latency = (1 / 2) × (60,000 / RPM) ms = 30,000 / RPM ms   |   Access Time = Seek Time + Avg Rotational Latency + Transfer Time', vars: [
          ['Surfaces', 'number of usable recording surfaces (for P double-sided platters, Surfaces = 2P)'],
          ['RPM', 'spindle rotational speed in Revolutions Per Minute (e.g., 5400, 7200, 10000)'],
          ['30,000 / RPM', 'average half-rotation waiting time in milliseconds (since 1 minute = 60,000 ms)']
        ] },
        { t: 'example', n: '9.1', level: 2, title: 'Calculating Hard Disk Drive (HDD) Total Storage Capacity', problem: 'A hard disk pack has **4 double-sided platters** (all surfaces usable), **1,024 tracks per surface**, **64 sectors per track**, and **512 bytes per sector**. Calculate the total storage capacity of the disk in **MiB**.', recognise: 'Multiply all four geometric dimensions together; convert every factor to powers of 2 for error-free binary capacity.', method: 'Surfaces = `4 × 2 = 8`; express `8, 1024, 64, 512` as powers of 2, add exponents, and divide by `2^{20}`.', steps: [
          'Number of recording surfaces = `4 platters × 2 sides = 8 = 2^{3}`.',
          'Tracks per surface = `1,024 = 2^{10}`.',
          'Sectors per track = `64 = 2^{6}`.',
          'Bytes per sector = `512 = 2^{9}`.',
          'Total capacity in bytes = `2^{3} × 2^{10} × 2^{6} × 2^{9} = 2^{3+10+6+9} = 2^{28}` bytes.',
          'Convert to MiB (`1 MiB = 2^{20} B`): `2^{28} ÷ 2^{20} = 2^{8} MiB = 256 MiB`.'
        ], answer: '256 MiB (268,435,456 bytes).', verify: 'Direct multiplication check: `8 × 1024 = 8,192`; `8,192 × 64 = 524,288` sectors; `524,288 × 512 = 268,435,456` B; `268,435,456 ÷ 1,048,576 = 256` MiB.' },
        { t: 'example', n: '9.2', level: 3, title: 'Computing Total HDD Access Time (Seek + Rotational Latency + Transfer)', problem: 'A **7,200 RPM** hard disk has an average **seek time of 8 ms** and a sustained **data transfer rate of 100 MB/s** (SI decimal). Calculate the average total time (in milliseconds, rounded to two decimal places) required to read a contiguous **100 KB** (`0.1 MB`) block.', recognise: 'Total Access Time = Seek Time + Average Rotational Latency + Transfer Time. Remember rotational latency is **half** of one rotation period!', method: 'Compute 1 full rotation in ms, halve it, compute transfer time in ms, and sum all three components.', steps: [
          'Time for 1 full rotation = `60,000 ms ÷ 7,200 RPM = 8.3333 ms`.',
          'Average rotational latency (half rotation) = `8.3333 ÷ 2 = 4.1667 ms` (also directly `30,000 ÷ 7,200 = 4.1667 ms`).',
          'Transfer time for `100 KB = 0.1 MB` at `100 MB/s`: `0.1 ÷ 100 s = 0.001 s = 1.00 ms`.',
          'Total Average Access Time = `8.00 + 4.1667 + 1.00 = 13.1667 ms ≈ 13.17 ms`.'
        ], answer: '13.17 ms.', verify: 'Check each term: Seek (`8 ms`) and Rotational Latency (`4.17 ms`) dominate because they are mechanical motions — which is why replacing an HDD with a zero-moving-parts SSD makes laptops feel dramatically faster.' },
        { t: 'h', text: 'Solid State Drives (SSD): NAND Flash, SATA vs NVMe' },
        { t: 'p', text: 'A **Solid State Drive (SSD)** stores data electronically in non-volatile **NAND Flash** memory cells (**SLC** = 1 bit/cell, fastest & longest-lived; **MLC** = 2 bits/cell; **TLC** = 3 bits/cell, mainstream; **QLC** = 4 bits/cell, highest density). Because an SSD has **zero spinning platters or moving actuator arms**, it has virtually zero seek/rotational latency (~0.05–0.1 ms), is completely silent, consumes less battery power and survives drops/vibration. SSD controllers use **Wear Leveling** (spreading writes evenly so no flash block wears out prematurely) and the OS **TRIM** command (pre-erasing deleted blocks to keep write speeds high).' },
        { t: 'p', text: 'Two main interfaces connect SSDs to a motherboard: **SATA III SSDs** (2.5-inch or M.2 SATA, capped at **~550 MB/s** by the legacy SATA bus) and **NVMe SSDs** (*Non-Volatile Memory Express*, mounted in an **M.2** slot directly over **PCIe** lanes, reaching **3,500 MB/s** on PCIe 3.0 x4, **7,000+ MB/s** on PCIe 4.0 x4 and **14,000+ MB/s** on PCIe 5.0 x4).' },
        { t: 'table', title: 'HDD vs SSD — Key Comparison', head: ['Feature', 'Hard Disk Drive (HDD)', 'Solid State Drive (SSD)'], rows: [
          ['Technology', 'Magnetic spinning platters + mechanical R/W arm', 'Semiconductor **NAND Flash** chips (no moving parts)'],
          ['Typical Read/Write Speed', '80–160 MB/s', 'SATA SSD: ~550 MB/s; **NVMe PCIe SSD**: 3,500–7,000+ MB/s'],
          ['Access Latency', 'High (~10–15 ms due to seek + rotation)', 'Ultra-low (~0.05–0.1 ms)'],
          ['Durability & Noise', 'Fragile to shock/drops; audible hum & clicks', 'Shock-resistant, completely silent'],
          ['Cost per GB & Archival Size', 'Lowest cost/GB; huge capacities (4–24 TB common)', 'Higher cost/GB (falling rapidly); ideal for OS & apps']
        ] },
        { t: 'h', text: 'Optical Discs, Removable Flash & Magnetic Tape' },
        { t: 'p', text: '**Optical storage** uses a focused laser beam to read microscopic indentations (**pits**) and flat reflective areas (**lands**) arranged along a **single continuous spiral track** on a 12 cm polycarbonate disc. Shorter laser wavelengths focus into smaller spots, packing dramatically more data onto the exact same disc diameter:' },
        { t: 'table', title: 'Optical Discs — CD vs DVD vs Blu-ray', head: ['Optical Medium', 'Laser Wavelength & Colour', 'Standard Capacity', 'Common Variants'], rows: [
          ['**CD** (Compact Disc)', '780 nm (Infrared)', '**700 MB** (or 80 min audio)', 'CD-ROM (read-only), CD-R (write-once), CD-RW (rewritable)'],
          ['**DVD** (Digital Versatile Disc)', '650 nm (Red)', '**4.7 GB** (single-layer) / **8.5 GB** (dual-layer)', 'DVD-ROM, DVD-R / DVD+R, DVD-RW'],
          ['**Blu-ray Disc (BD)**', '405 nm (Blue-violet)', '**25 GB** (single-layer) / **50 GB** (dual-layer)', 'BD-ROM, BD-R, BD-RE (Rewritable)']
        ] },
        { t: 'p', text: '**USB Pen Drives (Thumb Drives)** and **SD / microSD Cards** use compact, removable NAND Flash memory for portable file transfer, cameras and smartphones. **Magnetic Tape** (such as LTO cartridges) is a **sequential-access** medium (to read data in the middle, the tape must fast-forward past earlier data) — slow for random access, but offering the **lowest cost per TB** and 30-year archival lifespan for enterprise data-centre backups.' },
        { t: 'h', text: 'Cloud Storage Basics' },
        { t: 'p', text: '**Cloud Storage** stores user data on remote, professionally managed server arrays in global data centres accessed over the Internet — familiar consumer examples include **Google Drive**, **Microsoft OneDrive**, **Apple iCloud** and **Dropbox**, while enterprise object storage includes **Amazon S3** and **Google Cloud Storage**. Core advantages are **on-demand scalability** (expand from 15 GB to 2 TB without buying physical disks), **automatic multi-device synchronisation**, **geographic redundancy** (copies across multiple data centres protect against local fire or laptop theft) and **easy link-based collaboration**. Key trade-offs are **dependence on Internet connectivity**, **ongoing subscription fees** for large quotas, and **data privacy/security considerations** (requiring strong authentication and encryption in transit and at rest).' },
        { t: 'hinglish', text: '**Hinglish recap:** **HDD** mein magnetic **platters** ghumte hain (5400/7200 RPM), unpar gol **tracks** aur pie-slice **sectors** (512 B ya 4 KiB) hote hain; sabhi platters ke same-radius tracks milkar **Cylinder** banate hain. Access time = **Seek + Avg Rotational Latency (`30,000 / RPM` ms) + Transfer**. **SSD** mein koi moving part nahi hota (NAND Flash), **NVMe PCIe** SSD sabse fast hai. Optical discs: **CD = 700 MB** (infrared), **DVD = 4.7 GB** (red laser), **Blu-ray = 25 GB** (blue-violet laser). **Cloud storage** (Google Drive, OneDrive) online scalability aur sync deta hai.' }
      ]
    },

    /* =====================================================================
       TOPIC 10 — Exam Facts, High-Frequency Traps & Revision Strategy
       ===================================================================== */
    {
      id: 't10',
      title: 'Exam Facts, Computer Fundamentals Traps & Revision Strategy',
      level: 2,
      blocks: [
        { t: 'p', text: 'Questions from FUN.1, FUN.2 and FUN.3 in Bihar STET Paper II and BPSC TRE Higher Secondary Computer Science are almost always **concept-precision checks**: the examiner puts two closely related terms side by side (`OMR` vs `OCR`, `SRAM` vs `DRAM`, `EPROM` vs `EEPROM`, `KiB` vs `KB`, `Unidirectional` vs `Bidirectional`, `Impact` vs `Non-Impact`) and awards full marks to candidates who know the exact distinguishing property without guessing.' },
        { t: 'h', text: 'Top 10 High-Frequency Exam Traps & How to Beat Them' },
        { t: 'table', title: 'Computer Fundamentals Trap Radar (FUN.1 – FUN.3)', head: ['Trap Area', 'Common Wrong Answer', 'Exact Verified Truth'], rows: [
          ['**1. OMR vs OCR vs MICR**', 'Using OCR for exam bubble sheets or bank cheques', '**OMR** = darkened bubbles (exams); **OCR** = printed text → editable characters; **MICR** = magnetic iron-oxide ink on **bank cheques**'],
          ['**2. Address Bus Direction**', 'Calling all three system buses bidirectional', '**Address Bus is strictly UNIDIRECTIONAL** (CPU → Memory/I/O); **Data Bus** is bidirectional'],
          ['**3. SRAM vs DRAM**', 'Saying DRAM is faster or used in L1 cache', '**SRAM** = flip-flops, NO refresh, faster → **Cache**; **DRAM** = 1T1C capacitor, NEEDS refresh, cheaper → **Main RAM**'],
          ['**4. Binary vs Decimal Prefix**', 'Assuming a 1 TB drive shows 1,000 GB in Windows', 'SI `1 TB = 10^{12} B`; Windows divides by `2^{30}` → shows **`~931.32 GiB`**; `1 KiB = 1,024 B` vs `1 KB (SI) = 1,000 B`'],
          ['**5. Bits (`b`) vs Bytes (`B`)**', 'Dividing MB directly by Mbps without ×8', '`1 Byte = 8 bits`; a `100 Mbps` link downloads at `100 ÷ 8 = 12.5 MB/s`'],
          ['**6. Impact vs Non-Impact**', 'Thinking Laser printers can print carbon copies', 'Only **Impact printers** (Dot Matrix, Daisy Wheel, Line) make carbon copies; Laser uses dry **toner**, Thermal uses heat paper'],
          ['**7. EPROM vs EEPROM**', 'Mixing up UV and electrical erasing', '**EPROM** = **UV light** (full chip); **EEPROM** = **electrical** (byte-by-byte); **Flash** = electrical (block-by-block)'],
          ['**8. Control Unit Role**', 'Saying the CU performs arithmetic or stores data', '**ALU** performs arithmetic/logic; **CU** only fetches, decodes and sends timing/control signals'],
          ['**9. Fastest Memory Tier**', 'Picking L1 Cache or RAM as the fastest memory', '**CPU Registers** are the fastest (and smallest) storage tier — faster than L1 Cache'],
          ['**10. HDD Rotational Latency**', 'Using full rotation time `60,000 / RPM` as average latency', 'Average rotational latency is **HALF a rotation**: `30,000 / RPM` ms (e.g., `4.17 ms` at 7,200 RPM)']
        ] },
        { t: 'h', text: 'One-Glance High-Yield Exam Fact Sheet (FUN.1, FUN.2 & FUN.3)' },
        { t: 'list', items: [
          '**Pioneers & Landmarks:** Charles Babbage (Father of Computer — Analytical Engine), Ada Lovelace (first programmer), Alan Turing (Turing Machine, Father of Modern CS), John von Neumann (stored-program architecture — EDVAC), Eckert & Mauchly (ENIAC, UNIVAC-I), Jack Kilby & Robert Noyce (Integrated Circuit), Intel 4004 (first microprocessor, 1971), Douglas Engelbart (mouse), Dr. Vijay Bhatkar / C-DAC Pune (**PARAM 8000**, India\'s first supercomputer, 1991).',
          '**Dual-Role (Both Input & Output) Devices:** Touch Screen, Modem, Network Interface Card (NIC), Fax Machine, Headset (mic + speaker), Multifunction Printer (MFP).',
          '**Port Quick-ID:** VGA = 15-pin **analog** video (no audio); HDMI / DisplayPort = **digital** video + audio; USB = up to 127 devices, hot-swappable, Type-C reversible; RJ-45 = Ethernet LAN; PCIe = high-speed internal GPU/NVMe lanes; SATA III = 6 Gbps internal drive cable.',
          '**Optical Disc Capacities:** CD = **700 MB** (780 nm IR), DVD = **4.7 GB** single-layer / 8.5 GB dual-layer (650 nm red), Blu-ray = **25 GB** single-layer / 50 GB dual-layer (405 nm blue-violet).',
          '**Exact Powers of 2 to Memorise Cold:** `2^{8} = 256`, `2^{10} = 1,024` (1 KiB), `2^{16} = 65,536` (64 KiB), `2^{20} = 1,048,576` (1 MiB), `2^{24} = 16 MiB`, `2^{30} = 1 GiB`, `2^{32} = 4 GiB`, `2^{40} = 1 TiB`.'
        ] },
        { t: 'h', text: '3-Pass Revision Strategy for Full Marks' },
        { t: 'steps', title: 'How to Revise FUN.1 – FUN.3 in 45 Minutes Before the Exam', items: [
          '**Pass 1 (15 min — Tables & Diagrams):** Trace the 5 SVG diagrams visually — Generations timeline (`V-T-I-M-A`), Von Neumann block diagram (solid data vs dashed control), System Bus directions (Address unidirectional!), Memory Hierarchy pyramid (Registers → Cache → RAM → SSD/HDD → Tape) and HDD Platter/Track/Sector/Cylinder.',
          '**Pass 2 (15 min — Formula & Numerical Drills):** Practice 4 rapid mental calculations without a calculator: (1) `k`-bit address bus → `2^{k}` RAM; (2) `2^{n}` byte/nibble/bit conversions & `1 TB → 931.32 GiB`; (3) `EAT = T_{c} + (1 − h)T_{m}`; (4) HDD avg rotational latency `30,000 / RPM` ms and capacity in powers of 2.',
          '**Pass 3 (15 min — Trap Elimination & MCQs):** Drill all 38 practice MCQs and 18 flashcards below, flagging any question where you hesitated between two similar options (especially OMR/OCR/MICR, EPROM/EEPROM, and Impact/Non-Impact printers).'
        ] },
        { t: 'callout', kind: 'recognise', title: 'Exam-Day 5-Second Verification Rule', text: 'Before clicking your final MCQ answer on a Computer Fundamentals question, check three tiny words: **(1)** `bit` (`b`) vs `Byte` (`B`); **(2)** `unidirectional` vs `bidirectional`; **(3)** `volatile` vs `non-volatile`. Over half of all silly mistakes in FUN.1–FUN.3 come from misreading one of those three words.' },
        { t: 'hinglish', text: '**Hinglish recap:** Exam hall mein 3 cheezein hamesha double-check karna: chhota `b` (bit) ya bada `B` (Byte), **unidirectional** (sirf Address Bus) ya **bidirectional** (Data Bus), aur **volatile** (RAM/Cache/Registers) ya **non-volatile** (ROM/Flash/SSD/HDD). Agar aapne 5 diagrams, 4 numerical formulas aur upar ki Trap Radar table pakki kar li, toh FUN.1, FUN.2 aur FUN.3 se 100% score pakka hai!' }
      ]
    }
  ],
  summary: {
    points: [
      'A computer processes raw data into meaningful information via the IPO (Input–Process–Output + Storage/Feedback) cycle. Key strengths: speed, accuracy, diligence, versatility and storage; key limitations: zero IQ, no feelings and GIGO (Garbage In, Garbage Out).',
      'Five Generations (V-T-I-M-A): 1st Vacuum Tubes (ENIAC, EDVAC, UNIVAC-I), 2nd Transistors (IBM 1401, FORTRAN/COBOL), 3rd ICs (IBM 360, multiprogramming), 4th VLSI Microprocessors (Intel 4004, PCs, GUI), 5th ULSI, AI & Parallel Processing.',
      'Classification by signal: Analog (continuous), Digital (binary 0/1), Hybrid (ICU monitors, petrol pumps). By size/power: Microcomputer < Minicomputer < Mainframe (high TPS banking/railways) < Supercomputer (high FLOPS scientific/AI — PARAM 8000, AIRAWAT).',
      'Von Neumann CPU contains ALU (arithmetic/logic), Control Unit (fetch/decode/control signals — does not compute) and Registers (PC, IR, MAR, MDR, Accumulator).',
      'High-yield Input devices: OMR (exam bubble sheets), OCR (printed text → editable characters), MICR (bank cheques, 9-digit magnetic iron-oxide ink), Barcode/QR, Biometrics and Touch Screen (both I/O).',
      'Output devices: Monitors (CRT, LCD, LED, OLED — self-emissive true black); Impact printers (Dot Matrix, Daisy Wheel, Line — noisy, CPS/LPM, carbon copies) vs Non-Impact printers (Inkjet liquid ink, Laser dry toner, Thermal heat paper — quiet, PPM, no carbon copies); Plotters for CAD.',
      'Ports & Buses: VGA (15-pin analog video only), HDMI/DisplayPort (digital video+audio), USB (hot-swappable, 127 devices, Type-C reversible), RJ-45 (Ethernet), PCIe (GPU/NVMe), SATA III (6 Gbps). Address Bus is strictly unidirectional (k lines → 2^k locations); Data Bus is bidirectional (word size).',
      'Storage Units: 1 bit (0/1), 4 bits = 1 nibble, 8 bits = 1 byte. Ladder: B → KB → MB → GB → TB → PB → EB → ZB → YB. IEC binary uses 1024 (2^10) while SI decimal uses 1000 (10^3); thus a 1 TB SI drive shows ~931.32 GiB in Windows.',
      'Primary Memory: SRAM (flip-flops, no refresh, Cache) vs DRAM (1T1C capacitor, needs refresh, Main RAM). ROM: MROM, PROM (OTP), EPROM (UV erase), EEPROM (electrical byte erase), Flash (electrical block erase). Hierarchy (fastest→slowest): Registers → L1/L2/L3 Cache → RAM → SSD/HDD → Optical/Tape.',
      'Secondary & Cloud: HDD Capacity = Surfaces × Tracks × Sectors × Bytes/Sector; Access Time = Seek + (30,000 / RPM) + Transfer. SSD uses NAND Flash (NVMe PCIe >> SATA). Optical: CD 700 MB, DVD 4.7 GB, Blu-ray 25 GB. Cloud (Google Drive, OneDrive) gives scalability and sync.'
    ],
    terms: [
      ['GIGO (Garbage In, Garbage Out)', 'Flawed input produces flawed output regardless of hardware accuracy or speed.'],
      ['Stored-Program Concept', 'Von Neumann principle storing both program instructions and data in the same primary memory.'],
      ['FLOPS', 'Floating-Point Operations Per Second — standard performance metric for supercomputers.'],
      ['OMR / OCR / MICR', 'Optical Mark Recognition (exam bubbles), Optical Character Recognition (editable text), Magnetic Ink Character Recognition (bank cheques).'],
      ['Impact vs Non-Impact Printer', 'Impact strikes an inked ribbon (carbon copies, noisy); Non-Impact prints without physical contact (quiet, high DPI, no carbon copies).'],
      ['System Bus (Address / Data / Control)', 'Internal motherboard pathways: Address (unidirectional, 2^k locations), Data (bidirectional, word size), Control (timing & RD/WR/IRQ signals).'],
      ['IEC Binary vs SI Decimal', 'Binary prefixes (KiB, MiB, GiB = powers of 1024) vs Decimal prefixes (KB, MB, GB = powers of 1000).'],
      ['SRAM vs DRAM', 'Static RAM (flip-flops, no refresh, CPU cache) vs Dynamic RAM (capacitor+transistor, periodic refresh, main memory).'],
      ['Locality of Reference', 'Temporal (reusing recent addresses) and Spatial (accessing nearby addresses) principles making CPU caches effective.'],
      ['Cylinder (HDD)', 'Vertical stack of tracks at the exact same radius across all platter surfaces (accessible with zero arm movement).']
    ],
    mistakes: [
      'Confusing OMR (exam bubble sheets) with OCR (converting printed text to editable characters) or MICR (bank cheques).',
      'Marking the Address Bus as bidirectional — the Address Bus is strictly unidirectional from CPU to Memory/I/O.',
      'Saying DRAM is used for CPU cache or that SRAM requires periodic refreshing (exact opposite!).',
      'Forgetting the factor of 8 when converting network speed in Mbps (megabits/s) to file transfer speed in MB/s (megabytes/s).',
      'Using full rotation time (60,000 / RPM ms) instead of half rotation (30,000 / RPM ms) for HDD average rotational latency.',
      'Assuming a 1 TB hard drive is defective because Windows displays ~931 GB (actually 931.32 GiB due to SI 10^12 vs IEC 2^30).',
      'Claiming Laser or Inkjet printers can print multi-part carbon copies (only Impact printers like Dot Matrix can).',
      'Confusing EPROM (erased by UV light through a quartz window) with EEPROM (erased electrically byte-by-byte).'
    ]
  },
  formulaSheet: [
    ['Max Addressable Memory (k-bit address bus)', 'Max Locations = 2^{k};  Max RAM = 2^{k} × Location Size (Bytes)'],
    ['Required Address Bus Lines (for N locations)', 'k = log_{2}(N)'],
    ['Peak Data Bus Bandwidth', 'Bandwidth = (Data Bus Width in bits / 8) × Bus Clock Frequency'],
    ['Video Framebuffer Memory', 'Size (Bytes) = Width × Height × (Bits per Pixel / 8)'],
    ['Basic Binary Conversions', '1 Nibble = 4 bits;  1 Byte = 8 bits;  1 KiB = 2^{10} B = 1,024 B'],
    ['SI Decimal TB to IEC Binary GiB', 'Displayed GiB = (TB × 10^{12}) / 2^{30}  (1 TB ≈ 931.32 GiB)'],
    ['Download Time (Bytes vs bits/s)', 'Time (s) = (File Size in Bytes × 8) / Speed in bits per second'],
    ['Cache Effective Access Time (Hierarchical)', 'EAT = T_{c} + (1 − h) × T_{m}   [Simultaneous: h × T_{c} + (1 − h) × T_{m}]'],
    ['HDD Total Capacity', 'Capacity = Surfaces × Tracks/Surface × Sectors/Track × Bytes/Sector'],
    ['HDD Average Rotational Latency', 'Avg Rotational Latency = (1 / 2) × (60,000 / RPM) ms = 30,000 / RPM ms'],
    ['HDD Total Average Access Time', 'Access Time = Seek Time + Avg Rotational Latency + Transfer Time']
  ],
  exam: {
    focus: [
      'Direct MCQs on the five computer generations (switching component, landmark machines ENIAC/UNIVAC/IBM 1401/IBM 360/Intel 4004, languages).',
      'Analog vs Digital vs Hybrid, Mainframe vs Supercomputer (FLOPS, PARAM 8000, AIRAWAT), and Von Neumann CPU units (ALU, CU, PC/IR/MAR/MDR).',
      'Input/Output distinctions: OMR vs OCR vs MICR, CRT/LCD/LED/OLED, Impact (Dot Matrix/Daisy Wheel/Line) vs Non-Impact (Inkjet/Laser/Thermal) printers, Plotters.',
      'Ports (VGA analog vs HDMI/DP digital, USB versions, PCIe, SATA, RJ-45) and System Bus directionality + 2^k maximum RAM numericals.',
      'Storage unit ladder (bit → nibble → byte → KB–YB), IEC binary (1024) vs SI decimal (1000), Mbps vs MB/s, SRAM vs DRAM, ROM variants (PROM/EPROM/EEPROM/Flash), Memory Hierarchy, and HDD capacity/rotational latency math.'
    ],
    note: 'No official STET/TRE PYQ texts are included because verified papers with official keys are not in the repository; all practice items below are AI-generated (labelled).'
  },
  sources: [
    { label: 'P. K. Sinha & Priti Sinha, Computer Fundamentals, 8th ed. (Chapters 1, 2, 4, 7, 8, 9)' },
    { label: 'V. Rajaraman & Neeharika Adabala, Fundamentals of Computers, 6th ed. (Chapters 1–5)' },
    { label: 'NCERT Class 11 Computer Science — Chapter 1: Computer System' },
    { label: 'William Stallings, Computer Organization and Architecture, 11th ed. (Chapters 3–6)' }
  ],
  practice: [
    { id: 'p1', type: 'mcq', difficulty: 'E', q: 'The computer principle "GIGO" (Garbage In, Garbage Out) directly highlights the dependence of output quality on:', options: ['CPU clock speed', 'Input data accuracy', 'Hard disk capacity', 'Monitor refresh rate'], answer: 1, explain: 'GIGO states that inaccurate or flawed input inevitably yields inaccurate output, regardless of how fast or accurate the computer hardware is.', label: 'AI-generated practice' },
    { id: 'p2', type: 'mcq', difficulty: 'E', q: 'Which of the following is a fundamental LIMITATION of a computer rather than a characteristic?', options: ['Diligence', 'Versatility', 'Zero IQ', 'High storage capacity'], answer: 2, explain: 'Computers possess speed, accuracy, diligence, versatility and storage, but they have zero intrinsic IQ and cannot think independently.', label: 'AI-generated practice' },
    { id: 'p3', type: 'mcq', difficulty: 'E', q: 'In the data hierarchy, which sequence is ordered strictly from smallest to largest?', options: ['Bit → Byte → Field → Record → File → Database', 'Byte → Bit → Record → Field → File → Database', 'Bit → Field → Byte → Record → Database → File', 'Bit → Byte → Record → Field → File → Database'], answer: 0, explain: 'The six-level data hierarchy runs Bit → Byte/Character → Field → Record → File/Table → Database.', label: 'AI-generated practice' },
    { id: 'p4', type: 'mcq', difficulty: 'E', q: 'Which electronic switching component characterised the First Generation of computers (1940–1956)?', options: ['Transistors', 'Vacuum tubes', 'Integrated circuits', 'VLSI microprocessors'], answer: 1, explain: 'First-generation machines such as ENIAC, EDVAC and UNIVAC-I used vacuum tubes.', label: 'AI-generated practice' },
    { id: 'p5', type: 'mcq', difficulty: 'E', q: 'The IBM System/360 mainframe family is a landmark computer of which generation?', options: ['First Generation', 'Second Generation', 'Third Generation', 'Fourth Generation'], answer: 2, explain: 'IBM System/360 (1964) was the flagship Third Generation computer family built with Integrated Circuits (ICs).', label: 'AI-generated practice' },
    { id: 'p6', type: 'mcq', difficulty: 'E', q: 'Which was the world\'s first commercially produced general-purpose electronic computer?', options: ['ENIAC', 'UNIVAC-I', 'IBM 1401', 'Altair 8800'], answer: 1, explain: 'UNIVAC-I (1951), built by Eckert and Mauchly, was the first commercial general-purpose computer.', label: 'AI-generated practice' },
    { id: 'p7', type: 'mcq', difficulty: 'M', q: 'The Intel 4004 (1971), which inaugurated the Fourth Generation of computers, was the first commercial:', options: ['Vacuum-tube mainframe', 'Single-chip microprocessor', 'Magnetic core memory module', 'Optical laser drive'], answer: 1, explain: 'The Intel 4004 was the first commercial single-chip 4-bit microprocessor, launching the 4th generation.', label: 'AI-generated practice' },
    { id: 'p8', type: 'mcq', difficulty: 'M', q: 'High-level languages FORTRAN and COBOL were first introduced during which computer generation?', options: ['First Generation', 'Second Generation', 'Third Generation', 'Fourth Generation'], answer: 1, explain: 'Second-generation transistor computers (1956–1963) introduced assembly language and early high-level languages FORTRAN and COBOL.', label: 'AI-generated practice' },
    { id: 'p9', type: 'mcq', difficulty: 'E', q: 'A hospital ICU patient-monitoring system that measures continuous heartbeat voltage and displays digital BPM graphs is a:', options: ['Analog computer', 'Digital computer', 'Hybrid computer', 'Microcontroller only'], answer: 2, explain: 'Hybrid computers combine continuous analog sensing with discrete digital processing and display.', label: 'AI-generated practice' },
    { id: 'p10', type: 'mcq', difficulty: 'E', q: 'India\'s first indigenously developed supercomputer, created by C-DAC Pune in 1991, is:', options: ['AIRAWAT', 'PARAM 8000', 'Pratyush', 'Cray-1'], answer: 1, explain: 'PARAM 8000 (1991), led by Dr. Vijay Bhatkar at C-DAC Pune, was India\'s first indigenous supercomputer.', label: 'AI-generated practice' },
    { id: 'p11', type: 'mcq', difficulty: 'E', q: 'The processing speed of supercomputers is conventionally measured in:', options: ['DPI', 'PPM', 'FLOPS', 'RPM'], answer: 2, explain: 'Supercomputer performance is measured in FLOPS (Floating-Point Operations Per Second), typically PetaFLOPS or ExaFLOPS.', label: 'AI-generated practice' },
    { id: 'p12', type: 'mcq', difficulty: 'M', q: 'Which CPU register holds the memory address of the NEXT instruction to be fetched?', options: ['Instruction Register (IR)', 'Program Counter (PC)', 'Accumulator (AC)', 'Memory Data Register (MDR)'], answer: 1, explain: 'The Program Counter (PC) always points to the address of the next instruction in the fetch-decode-execute cycle.', label: 'AI-generated practice' },
    { id: 'p13', type: 'mcq', difficulty: 'M', q: 'Which statement accurately describes the Control Unit (CU) in a Von Neumann CPU?', options: ['It executes arithmetic additions and multiplications', 'It stores permanent BIOS firmware', 'It fetches, decodes instructions and issues timing/control signals without processing data itself', 'It converts analog audio signals into digital samples'], answer: 2, explain: 'The ALU performs arithmetic and logic; the CU orchestrates fetching, decoding and timing signals across all units.', label: 'AI-generated practice' },
    { id: 'p14', type: 'mcq', difficulty: 'E', q: 'Which input device is specifically used by banks to process cheques printed with iron-oxide ink?', options: ['OMR', 'OCR', 'MICR', 'Barcode reader'], answer: 2, explain: 'MICR (Magnetic Ink Character Recognition) reads iron-oxide magnetic ink codes at the bottom of bank cheques even if folded or stamped.', label: 'AI-generated practice' },
    { id: 'p15', type: 'mcq', difficulty: 'E', q: 'Which device is used to evaluate shaded multiple-choice answer sheets in competitive exams like Bihar STET and BPSC?', options: ['OMR', 'OCR', 'MICR', 'Light pen'], answer: 0, explain: 'OMR (Optical Mark Recognition) detects dark pencil or pen marks inside pre-printed answer bubbles.', label: 'AI-generated practice' },
    { id: 'p16', type: 'mcq', difficulty: 'M', q: 'Converting a scanned page of a printed book into editable text in a word processor requires:', options: ['OMR software', 'OCR software', 'MICR hardware', 'A drum plotter'], answer: 1, explain: 'OCR (Optical Character Recognition) recognises printed character shapes in a scanned image and converts them to editable ASCII/Unicode text.', label: 'AI-generated practice' },
    { id: 'p17', type: 'mcq', difficulty: 'M', q: 'On a standard keyboard, Caps Lock, Num Lock and Scroll Lock are categorised as:', options: ['Modifier keys', 'Function keys', 'Toggle keys', 'Navigation keys'], answer: 2, explain: 'Toggle keys switch an input mode ON or OFF with each press; Shift, Ctrl and Alt are modifier keys.', label: 'AI-generated practice' },
    { id: 'p18', type: 'mcq', difficulty: 'E', q: 'Which display technology uses self-emissive organic pixels that require NO backlight and produce true blacks?', options: ['CRT', 'CCFL LCD', 'LED-backlit LCD', 'OLED'], answer: 3, explain: 'In OLED (Organic Light Emitting Diode) displays, each pixel emits its own light and turns completely off for pure black.', label: 'AI-generated practice' },
    { id: 'p19', type: 'mcq', difficulty: 'E', q: 'Which of the following is an IMPACT printer capable of producing multi-part carbon copies?', options: ['Laser printer', 'Inkjet printer', 'Dot Matrix printer', 'Thermal printer'], answer: 2, explain: 'Dot Matrix printers physically strike an inked ribbon against paper, making them impact printers suitable for carbon copies.', label: 'AI-generated practice' },
    { id: 'p20', type: 'mcq', difficulty: 'E', q: 'A Laser printer uses which consumable to form crisp text and images on paper?', options: ['Liquid CMYK ink cartridges', 'Dry powdered toner', 'Heat-sensitive thermal ribbon only', 'Fabric inked ribbon'], answer: 1, explain: 'Laser printers electrostatically attract dry powdered toner onto a photosensitive drum and melt it onto paper via a heated fuser.', label: 'AI-generated practice' },
    { id: 'p21', type: 'mcq', difficulty: 'M', q: 'Which output device is specifically designed to produce large-format A0/A1 vector CAD blueprints and engineering maps?', options: ['Thermal printer', 'Daisy wheel printer', 'Plotter', 'Dot matrix printer'], answer: 2, explain: 'Drum and flatbed plotters draw high-precision continuous vector lines on large sheets for CAD, architecture and cartography.', label: 'AI-generated practice' },
    { id: 'p22', type: 'mcq', difficulty: 'H', q: 'How much minimum uncompressed framebuffer RAM is required for a 1920 × 1080 display at 24-bit True Color?', options: ['2.07 MiB', '4.15 MiB', '5.93 MiB', '7.91 MiB'], answer: 2, explain: '1920 × 1080 = 2,073,600 pixels × 3 bytes/pixel = 6,220,800 bytes; 6,220,800 ÷ 1,048,576 = 5.93 MiB.', label: 'AI-generated practice' },
    { id: 'p23', type: 'mcq', difficulty: 'E', q: 'Which video connector transmits ONLY analog video signals over 15 pins and carries no audio?', options: ['HDMI', 'DisplayPort', 'VGA', 'USB Type-C'], answer: 2, explain: 'VGA (Video Graphics Array) is a 15-pin D-sub analog-only video port without audio support.', label: 'AI-generated practice' },
    { id: 'p24', type: 'mcq', difficulty: 'E', q: 'Which system bus is strictly UNIDIRECTIONAL from the CPU to Memory and I/O modules?', options: ['Data bus', 'Address bus', 'Control bus', 'PCIe serial bus'], answer: 1, explain: 'The Address bus carries target memory/I/O addresses strictly from the CPU (bus master) to memory and I/O devices.', label: 'AI-generated practice' },
    { id: 'p25', type: 'mcq', difficulty: 'M', q: 'A byte-addressable CPU has a 24-bit address bus. What is the maximum RAM it can directly address?', options: ['4 MiB', '8 MiB', '16 MiB', '32 MiB'], answer: 2, explain: '2^24 bytes = 2^4 × 2^20 bytes = 16 MiB.', label: 'AI-generated practice' },
    { id: 'p26', type: 'mcq', difficulty: 'H', q: 'How many address bus lines are needed to address 64 GiB of memory if the computer is 4-byte (32-bit) word-addressable?', options: ['32', '34', '36', '38'], answer: 1, explain: '64 GiB = 2^36 bytes. Dividing by 4 bytes (2^2) per word gives 2^34 addressable words, requiring 34 address lines.', label: 'AI-generated practice' },
    { id: 'p27', type: 'mcq', difficulty: 'H', q: 'A 64-bit data bus operates at 800 MHz (one transfer per cycle). Its peak SI transfer bandwidth is:', options: ['3.2 GB/s', '6.4 GB/s', '12.8 GB/s', '51.2 GB/s'], answer: 1, explain: '64 bits = 8 bytes/cycle; 8 B × 800 × 10^6 s^-1 = 6.4 × 10^9 B/s = 6.4 GB/s.', label: 'AI-generated practice' },
    { id: 'p28', type: 'mcq', difficulty: 'E', q: 'One Nibble is equal to how many bits?', options: ['2 bits', '4 bits', '8 bits', '16 bits'], answer: 1, explain: 'A nibble is 4 bits (half a byte), representing exactly one hexadecimal digit (0–F).', label: 'AI-generated practice' },
    { id: 'p29', type: 'mcq', difficulty: 'M', q: 'How many nibbles are contained in 1 KiB (1,024 bytes)?', options: ['512', '1,024', '2,048', '8,192'], answer: 2, explain: '1 byte = 2 nibbles, so 1,024 bytes = 1,024 × 2 = 2,048 nibbles.', label: 'AI-generated practice' },
    { id: 'p30', type: 'mcq', difficulty: 'M', q: 'Why does a newly purchased "1 TB" (SI decimal) hard disk appear as approximately 931 GiB in Windows?', options: ['Windows reserves 69 GB for BIOS firmware', 'Bad sectors occupy 7% of every new disk', 'Manufacturers define 1 TB = 10^12 B while Windows divides by 2^30 = 1,073,741,824 B', 'NTFS compresses files by 6.9% automatically'], answer: 2, explain: '10^12 ÷ 2^30 = 1,000,000,000,000 ÷ 1,073,741,824 ≈ 931.32 GiB.', label: 'AI-generated practice' },
    { id: 'p31', type: 'mcq', difficulty: 'H', q: 'At a steady 100 Mbps (SI) internet speed, how long does it take to download a 600 MB (SI decimal) file?', options: ['6 seconds', '24 seconds', '48 seconds', '60 seconds'], answer: 2, explain: '600 MB × 8 bits/byte = 4,800 Mb; 4,800 Mb ÷ 100 Mbps = 48 seconds.', label: 'AI-generated practice' },
    { id: 'p32', type: 'mcq', difficulty: 'E', q: 'Which type of RAM uses 6-transistor flip-flops, requires NO periodic refreshing, and is used in CPU Cache?', options: ['DRAM', 'SDRAM', 'SRAM', 'VRAM'], answer: 2, explain: 'SRAM (Static RAM) uses flip-flops, needs no refresh, is fastest and costliest, and is used for L1/L2/L3 cache.', label: 'AI-generated practice' },
    { id: 'p33', type: 'mcq', difficulty: 'E', q: 'Which type of ROM is erased by exposing its quartz window to ultraviolet (UV) light?', options: ['MROM', 'PROM', 'EPROM', 'EEPROM'], answer: 2, explain: 'EPROM (Erasable Programmable ROM) is erased completely using UV light; EEPROM is erased electrically byte-by-byte.', label: 'AI-generated practice' },
    { id: 'p34', type: 'mcq', difficulty: 'M', q: 'Which order correctly ranks memory tiers from FASTEST to SLOWEST access time?', options: ['Cache → Registers → RAM → SSD → HDD', 'Registers → L1 Cache → Main DRAM → SSD → Magnetic Tape', 'Registers → Main DRAM → L1 Cache → HDD → SSD', 'L1 Cache → Registers → SSD → Main DRAM → Optical'], answer: 1, explain: 'From apex to base of the Memory Hierarchy: Registers < L1/L2/L3 Cache < Main DRAM < SSD < HDD < Optical/Tape.', label: 'AI-generated practice' },
    { id: 'p35', type: 'mcq', difficulty: 'H', q: 'An L1 cache has access time 2 ns and main DRAM has 50 ns. With a 90% hit ratio under hierarchical (serial) lookup, the Effective Access Time (EAT) is:', options: ['6.8 ns', '7.0 ns', '12.0 ns', '26.0 ns'], answer: 1, explain: 'Under hierarchical lookup, EAT = Tc + (1 − h) × Tm = 2 + (0.10 × 50) = 2 + 5 = 7.0 ns.', label: 'AI-generated practice' },
    { id: 'p36', type: 'mcq', difficulty: 'H', q: 'A hard disk has 4 double-sided platters, 1,024 tracks per surface, 64 sectors per track, and 512 bytes per sector. Its total capacity is:', options: ['128 MiB', '256 MiB', '512 MiB', '1 GiB'], answer: 1, explain: '8 surfaces × 1024 × 64 × 512 = 2^3 × 2^10 × 2^6 × 2^9 = 2^28 bytes = 256 MiB.', label: 'AI-generated practice' },
    { id: 'p37', type: 'mcq', difficulty: 'H', q: 'What is the average rotational latency (in milliseconds) of a 7,200 RPM hard disk drive?', options: ['2.08 ms', '4.17 ms', '8.33 ms', '12.00 ms'], answer: 1, explain: '1 full rotation = 60,000 / 7,200 = 8.333 ms; average rotational latency = half rotation = 4.167 ≈ 4.17 ms.', label: 'AI-generated practice' },
    { id: 'p38', type: 'mcq', difficulty: 'E', q: 'What is the standard storage capacity of a single-layer Blu-ray Disc (BD) read with a 405 nm blue-violet laser?', options: ['700 MB', '4.7 GB', '8.5 GB', '25 GB'], answer: 3, explain: 'CD = 700 MB (780 nm IR), single-layer DVD = 4.7 GB (650 nm red), single-layer Blu-ray = 25 GB (405 nm blue-violet).', label: 'AI-generated practice' }
  ],
  flashcards: [
    { q: 'What does GIGO stand for and what does it mean?', a: 'Garbage In, Garbage Out — flawed or inaccurate input always produces flawed output regardless of hardware accuracy.' },
    { q: 'Name the core switching component of each of the 5 computer generations.', a: '1st: Vacuum Tubes · 2nd: Transistors · 3rd: Integrated Circuits (ICs) · 4th: VLSI Microprocessors · 5th: ULSI, AI & Parallel Processing.' },
    { q: 'Name India\'s first indigenous supercomputer and the organisation that built it.', a: 'PARAM 8000 (1991), developed by C-DAC Pune under Dr. Vijay Bhatkar.' },
    { q: 'What is the key difference between a Mainframe and a Supercomputer?', a: 'Mainframes optimise massive concurrent I/O transactions (TPS — banks, IRCTC); Supercomputers optimise raw parallel scientific math (FLOPS — weather, AI).' },
    { q: 'What are the three components inside a Von Neumann CPU?', a: 'ALU (arithmetic & logic), Control Unit (fetch, decode, timing signals) and Registers (PC, IR, MAR, MDR, Accumulator).' },
    { q: 'Distinguish OMR, OCR and MICR in one line each.', a: 'OMR reads darkened exam bubbles; OCR converts printed text to editable characters; MICR reads magnetic iron-oxide ink on bank cheques.' },
    { q: 'Why does an OLED monitor achieve true black compared to LCD/LED?', a: 'OLED pixels are self-emissive and switch off completely for black; LCD/LED panels rely on a continuous backlight.' },
    { q: 'Impact vs Non-Impact printers — which prints carbon copies and what are their speed units?', a: 'Impact (Dot Matrix, Daisy Wheel, Line) prints carbon copies (speed: CPS/LPM); Non-Impact (Inkjet, Laser, Thermal) cannot (speed: PPM).' },
    { q: 'Which system bus is unidirectional and what does its width k determine?', a: 'The Address Bus is unidirectional (CPU → Memory/I/O); k lines address up to 2^k distinct memory locations.' },
    { q: 'VGA vs HDMI vs DisplayPort — which is analog and which carry digital audio + video?', a: 'VGA (15-pin) is analog video only (no audio); both HDMI and DisplayPort carry digital video and audio.' },
    { q: 'List the storage unit ladder from Bit to Yottabyte.', a: 'Bit (1 b) → Nibble (4 b) → Byte (8 b) → KB → MB → GB → TB → PB → EB → ZB → YB.' },
    { q: 'Why does a 1 TB hard disk show ~931 GiB in Windows?', a: 'Manufacturers use SI decimal (10^12 B), whereas Windows divides by IEC binary 2^30 (1,073,741,824 B) → 931.32 GiB.' },
    { q: 'What is the difference between 100 Mbps and 100 MB/s?', a: 'Lowercase b = bits, uppercase B = Bytes (1 B = 8 b); 100 Mbps = 12.5 MB/s (8× smaller than 100 MB/s).' },
    { q: 'Compare SRAM and DRAM on circuit, refresh and primary use.', a: 'SRAM: 6T flip-flops, no refresh, fastest → CPU Cache. DRAM: 1T1C capacitor, needs periodic refresh, dense/cheap → Main RAM.' },
    { q: 'How are PROM, EPROM, EEPROM and Flash erased?', a: 'PROM: never (OTP). EPROM: UV light (whole chip). EEPROM: electrically, byte-by-byte. Flash: electrically, block-by-block.' },
    { q: 'State the Memory Hierarchy from fastest to slowest.', a: 'Registers → L1/L2/L3 Cache → Main Memory (DRAM) → Secondary Storage (SSD/HDD) → Tertiary/Offline (Optical, Magnetic Tape).' },
    { q: 'State the HDD Average Rotational Latency formula and its value at 7,200 RPM.', a: 'Avg Rotational Latency = 30,000 / RPM ms; at 7,200 RPM = 30,000 / 7,200 = 4.17 ms (half of an 8.33 ms rotation).' },
    { q: 'Standard single-layer capacities and laser colours of CD, DVD and Blu-ray?', a: 'CD: 700 MB (780 nm infrared) · DVD: 4.7 GB (650 nm red) · Blu-ray: 25 GB (405 nm blue-violet).' }
  ]
});
})();
