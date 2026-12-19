/* FULL CHAPTER — CPU Architecture, Instruction Formats, Addressing Modes and I/O Organization:
   Von Neumann vs Harvard architecture (stored-program concept, Von Neumann bottleneck, Modified Harvard);
   CPU registers (PC, IR, MAR, MDR/MBR, AC, GPRs, SP, Status/Flag register: C, Z, S, V, P);
   Instruction cycle (Fetch micro-operations, Decode, Indirect, Execute, Interrupt cycle);
   Control unit design (Hardwired vs Microprogrammed; horizontal vs vertical microprogramming);
   RISC vs CISC architectures and Iron Law performance comparison;
   Instruction formats (0-, 1-, 2-, and 3-address expression evaluation, bit-field sizing, expanding opcodes);
   Addressing modes (Immediate, Direct, Indirect, Register, Register Indirect, Indexed, Base-Register, PC-Relative,
   Autoincrement, Autodecrement) with EA formulas and worked lookups;
   Instruction types and Stack organization (register stack vs memory stack, PUSH/POP micro-operations, CALL/RET);
   I/O transfer modes (Programmed I/O, Interrupt-Driven I/O, DMA burst vs cycle-stealing vs transparent, CPU overhead);
   Interrupts (hardware/software, maskable/NMI, vectored/non-vectored, daisy-chaining & priority), I/O processors,
   System bus (data, address, control) and Bus arbitration (centralized daisy-chain, polling, independent requesting;
   distributed arbitration); exam facts, classic COA traps and revision strategy.
   Covers syllabus chapters COA.1 (Basic structure and CPU), COA.2 (Instructions and addressing) and COA.4
   (Input/output organization) for STET Paper II and BPSC TRE Computer Science.
   Written for Bihar Exam Academy 2027 (original explanations). Practice questions are AI-generated (labelled). */
(function () {
var S = 'font-family:var(--sans)';
function t(x, y, s, o) { o = o || {}; return '<text x="' + x + '" y="' + y + '" font-size="' + (o.size || 13) + '"' + (o.anchor ? ' text-anchor="' + o.anchor + '"' : '') + (o.bold ? ' font-weight="700"' : '') + (o.mono ? ' font-family="var(--mono)"' : '') + ' fill="' + (o.fill || 'var(--ink)') + '">' + s + '</text>'; }
function rect(x, y, w, h, fill, rx, stroke) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (rx == null ? 4 : rx) + '" fill="' + fill + '" stroke="' + (stroke || 'var(--line)') + '"/>'; }
function line(x1, y1, x2, y2, col, w, dash) { return '<path d="M' + x1 + ',' + y1 + ' L' + x2 + ',' + y2 + '" stroke="' + (col || 'var(--ink2)') + '" stroke-width="' + (w || 1.4) + '" fill="none"' + (dash ? ' stroke-dasharray="5 4"' : '') + '/>'; }
function circ(cx, cy, r, fill, stroke) { return '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="' + (fill || 'var(--surface)') + '" stroke="' + (stroke || 'var(--ink2)') + '" stroke-width="1.6"/>'; }
function head(x1, y1, x2, y2, col) { var a = Math.atan2(y2 - y1, x2 - x1), h = 7; return '<path d="M' + x2 + ',' + y2 + ' L' + (x2 - h * Math.cos(a - 0.4)).toFixed(1) + ',' + (y2 - h * Math.sin(a - 0.4)).toFixed(1) + ' L' + (x2 - h * Math.cos(a + 0.4)).toFixed(1) + ',' + (y2 - h * Math.sin(a + 0.4)).toFixed(1) + ' Z" fill="' + (col || 'var(--ink2)') + '"/>'; }
function arrow(x1, y1, x2, y2, col, dash) { return line(x1, y1, x2, y2, col, col ? 2 : 1.4, dash) + head(x1, y1, x2, y2, col); }
var HI = 'var(--accent-soft, #fde8c8)', DIM = 'var(--surface2, #eef0f3)', OK = 'var(--ok-soft, #d8f0dc)', ACC = 'var(--accent, #c2410c)';

var archSvg = (function () {
  var o = '<svg viewBox="0 0 680 265" role="img" aria-label="Side-by-side comparison of Von Neumann architecture with a single shared memory and bus creating the Von Neumann bottleneck, versus Harvard architecture with separate instruction and data memories and buses enabling parallel access." style="' + S + ';max-width:680px;width:100%">';
  // Left panel: Von Neumann
  o += rect(10, 12, 320, 240, 'var(--surface)', 8);
  o += t(170, 34, 'Von Neumann Architecture', { anchor: 'middle', size: 14, bold: true });
  o += rect(34, 52, 114, 130, DIM, 6, ACC);
  o += t(91, 74, 'CPU', { anchor: 'middle', size: 13, bold: true });
  o += rect(46, 86, 90, 34, 'var(--surface)', 4) + t(91, 107, 'Control Unit', { anchor: 'middle', size: 11 });
  o += rect(46, 130, 90, 36, 'var(--surface)', 4) + t(91, 152, 'ALU + Regs', { anchor: 'middle', size: 11 });
  o += rect(206, 52, 108, 130, HI, 6);
  o += t(260, 88, 'Unified', { anchor: 'middle', size: 12, bold: true });
  o += t(260, 106, 'Memory', { anchor: 'middle', size: 12, bold: true });
  o += rect(218, 118, 84, 24, 'var(--surface)', 3) + t(260, 134, 'Instructions', { anchor: 'middle', size: 10 });
  o += rect(218, 148, 84, 24, 'var(--surface)', 3) + t(260, 164, 'Data', { anchor: 'middle', size: 10 });
  o += arrow(148, 106, 206, 106, ACC) + arrow(206, 132, 148, 132, ACC);
  o += t(177, 98, 'Shared', { anchor: 'middle', size: 10, bold: true, fill: ACC });
  o += t(177, 148, 'Bus', { anchor: 'middle', size: 10, bold: true, fill: ACC });
  o += rect(34, 198, 280, 40, HI, 6, ACC);
  o += t(174, 215, 'Von Neumann Bottleneck:', { anchor: 'middle', size: 11, bold: true, fill: ACC });
  o += t(174, 231, 'Cannot fetch instruction & data simultaneously', { anchor: 'middle', size: 10 });
  // Right panel: Harvard
  o += rect(350, 12, 320, 240, 'var(--surface)', 8);
  o += t(510, 34, 'Harvard Architecture', { anchor: 'middle', size: 14, bold: true });
  o += rect(460, 56, 100, 122, DIM, 6, ACC);
  o += t(510, 78, 'CPU', { anchor: 'middle', size: 13, bold: true });
  o += rect(470, 90, 80, 34, 'var(--surface)', 4) + t(510, 111, 'CU', { anchor: 'middle', size: 11 });
  o += rect(470, 132, 80, 34, 'var(--surface)', 4) + t(510, 153, 'ALU + Regs', { anchor: 'middle', size: 10 });
  o += rect(362, 66, 62, 102, OK, 6);
  o += t(393, 108, 'Code', { anchor: 'middle', size: 11, bold: true });
  o += t(393, 124, 'Mem', { anchor: 'middle', size: 11, bold: true });
  o += rect(596, 66, 62, 102, OK, 6);
  o += t(627, 108, 'Data', { anchor: 'middle', size: 11, bold: true });
  o += t(627, 124, 'Mem', { anchor: 'middle', size: 11, bold: true });
  o += arrow(424, 117, 460, 117, ACC) + t(442, 106, 'I-Bus', { anchor: 'middle', size: 9, bold: true, fill: ACC });
  o += arrow(560, 106, 596, 106, ACC) + arrow(596, 128, 560, 128, ACC) + t(578, 96, 'D-Bus', { anchor: 'middle', size: 9, bold: true, fill: ACC });
  o += rect(366, 198, 288, 40, OK, 6);
  o += t(510, 215, 'Parallel Fetch + Data Access:', { anchor: 'middle', size: 11, bold: true });
  o += t(510, 231, 'Separate buses allow 2× peak memory throughput', { anchor: 'middle', size: 10 });
  return o + '</svg>';
})();

var cycleSvg = (function () {
  var o = '<svg viewBox="0 0 680 245" role="img" aria-label="Instruction cycle state flow showing Fetch, Decode, optional Indirect cycle, Execute, and optional Interrupt cycle looping back to Fetch." style="' + S + ';max-width:680px;width:100%">';
  o += t(340, 22, 'Complete Instruction Cycle State Flow', { anchor: 'middle', size: 14, bold: true });
  // Fetch
  o += rect(20, 48, 152, 78, HI, 8, ACC);
  o += t(96, 68, '1. FETCH', { anchor: 'middle', size: 12, bold: true, fill: ACC });
  o += t(96, 86, 'MAR ← PC', { anchor: 'middle', size: 10, mono: true });
  o += t(96, 101, 'MDR ← M[MAR]; PC++', { anchor: 'middle', size: 10, mono: true });
  o += t(96, 116, 'IR ← MDR', { anchor: 'middle', size: 10, mono: true });
  // Decode
  o += arrow(172, 87, 206, 87, ACC);
  o += rect(206, 54, 116, 66, DIM, 8);
  o += t(264, 78, '2. DECODE', { anchor: 'middle', size: 12, bold: true });
  o += t(264, 96, 'Parse Opcode', { anchor: 'middle', size: 10, fill: 'var(--ink2)' });
  o += t(264, 110, '& Mode bits', { anchor: 'middle', size: 10, fill: 'var(--ink2)' });
  // Indirect (branch down)
  o += arrow(264, 120, 264, 152, ACC);
  o += t(272, 140, 'I = 1', { size: 10, bold: true, fill: ACC });
  o += rect(190, 152, 148, 62, OK, 8);
  o += t(264, 172, '3. INDIRECT', { anchor: 'middle', size: 12, bold: true });
  o += t(264, 190, 'MAR ← IR[addr]', { anchor: 'middle', size: 10, mono: true });
  o += t(264, 204, 'EA ← M[MAR]', { anchor: 'middle', size: 10, mono: true });
  // Direct to Execute
  o += arrow(322, 87, 376, 87, ACC);
  o += t(349, 79, 'I = 0', { anchor: 'middle', size: 10, bold: true });
  // Indirect to Execute
  o += line(338, 183, 434, 183, ACC, 1.8) + arrow(434, 183, 434, 120, ACC);
  // Execute
  o += rect(376, 54, 116, 66, HI, 8, ACC);
  o += t(434, 78, '4. EXECUTE', { anchor: 'middle', size: 12, bold: true, fill: ACC });
  o += t(434, 96, 'ALU / Mem /', { anchor: 'middle', size: 10 });
  o += t(434, 110, 'Branch op', { anchor: 'middle', size: 10 });
  // Interrupt check -> Interrupt Cycle
  o += arrow(492, 87, 536, 87, ACC);
  o += t(514, 78, 'INT?', { anchor: 'middle', size: 10, bold: true, fill: ACC });
  o += rect(536, 48, 128, 78, DIM, 8, ACC);
  o += t(600, 68, '5. INTERRUPT', { anchor: 'middle', size: 11, bold: true, fill: ACC });
  o += t(600, 86, 'Push PC to Stack', { anchor: 'middle', size: 10 });
  o += t(600, 101, 'PC ← ISR Vector', { anchor: 'middle', size: 10, mono: true });
  o += t(600, 116, 'Disable IE', { anchor: 'middle', size: 10, fill: 'var(--ink2)' });
  // Loop back from Interrupt & Execute to Fetch
  o += line(600, 126, 600, 232, 'var(--ink2)', 1.5) + line(600, 232, 96, 232, 'var(--ink2)', 1.5) + arrow(96, 232, 96, 126, 'var(--ink2)');
  o += t(490, 226, 'Next Instruction (Loop back to Fetch)', { anchor: 'middle', size: 10, fill: 'var(--ink2)' });
  return o + '</svg>';
})();

var fmtSvg = (function () {
  var o = '<svg viewBox="0 0 680 250" role="img" aria-label="Comparison of 3-address, 2-address, 1-address, and 0-address instruction formats showing opcode and operand fields, plus an expanding opcode layout." style="' + S + ';max-width:680px;width:100%">';
  o += t(340, 22, 'Instruction Formats by Number of Explicit Address Fields', { anchor: 'middle', size: 14, bold: true });
  var rows = [
    ['3-Address', 'ADD R1, A, B', [['Opcode', 110, HI], ['Dest (R1)', 110, OK], ['Src 1 (A)', 110, DIM], ['Src 2 (B)', 110, DIM]]],
    ['2-Address', 'ADD R1, B', [['Opcode', 130, HI], ['Dest/Src1 (R1)', 155, OK], ['Src 2 (B)', 155, DIM]]],
    ['1-Address', 'ADD B (AC implicit)', [['Opcode', 160, HI], ['Operand Address (B)', 280, DIM]]],
    ['0-Address', 'ADD (Stack implicit)', [['Opcode Only (operates on Top of Stack)', 440, HI]]]
  ];
  rows.forEach(function (r, i) {
    var y = 38 + i * 44;
    o += t(14, y + 20, r[0], { size: 12, bold: true });
    var x = 104;
    r[2].forEach(function (f) {
      o += rect(x, y, f[1], 30, f[2], 4, 'var(--ink2)');
      o += t(x + f[1] / 2, y + 19, f[0], { anchor: 'middle', size: 10, bold: f[2] === HI });
      x += f[1];
    });
    o += t(556, y + 19, r[1], { size: 10, mono: true, fill: 'var(--ink2)' });
  });
  // Expanding opcode note bar
  o += rect(14, 214, 652, 28, OK, 6);
  o += t(340, 232, 'Expanding Opcode Rule: Unused prefixes at n-address level expand by × 2^(addr bits) into (n − 1)-address slots', { anchor: 'middle', size: 11, bold: true });
  return o + '</svg>';
})();

var addrSvg = (function () {
  var o = '<svg viewBox="0 0 680 260" role="img" aria-label="Effective address lookup paths for Direct, Indirect, Register Indirect, Indexed, and PC-Relative addressing modes." style="' + S + ';max-width:680px;width:100%">';
  o += t(340, 22, 'How Addressing Modes Compute the Effective Address (EA)', { anchor: 'middle', size: 14, bold: true });
  var modes = [
    ['Direct', 'IR[A]', '→', 'M[A] = Operand', 'EA = A (1 mem ref)', HI],
    ['Indirect', 'IR[A]', '→ M[A] = EA →', 'M[EA] = Operand', 'EA = M[A] (2 mem refs)', DIM],
    ['Reg Indirect', 'IR[R] → Reg[R]', '→', 'M[Reg[R]] = Operand', 'EA = Reg[R] (1 mem ref)', OK],
    ['Indexed', 'IR[A] + Reg[IX]', '→', 'M[A + IX] = Operand', 'EA = A + IX (arrays)', HI],
    ['PC-Relative', 'PC_next + Offset', '→', 'M[PC_next + D]', 'EA = PC_next + D (PIC)', OK]
  ];
  modes.forEach(function (m, i) {
    var y = 38 + i * 42;
    o += rect(14, y, 102, 30, m[5], 5) + t(65, y + 19, m[0], { anchor: 'middle', size: 11, bold: true });
    o += rect(126, y, 132, 30, 'var(--surface)', 5) + t(192, y + 19, m[1], { anchor: 'middle', size: 10, mono: true });
    o += arrow(258, y + 15, 344, y + 15, ACC);
    o += t(301, y + 10, m[2], { anchor: 'middle', size: 9, fill: ACC, bold: true });
    o += rect(344, y, 160, 30, DIM, 5) + t(424, y + 19, m[3], { anchor: 'middle', size: 10, mono: true });
    o += t(516, y + 19, m[4], { size: 10, fill: 'var(--ink2)' });
  });
  return o + '</svg>';
})();

var dmaSvg = (function () {
  var o = '<svg viewBox="0 0 680 245" role="img" aria-label="Direct Memory Access architecture showing CPU, DMA Controller with Address, Word Count, and Control registers, Main Memory, and I/O device connected to the shared system bus, with HOLD/HLDA handshake between CPU and DMAC." style="' + S + ';max-width:680px;width:100%">';
  o += t(340, 22, 'DMA Controller (DMAC) Bus Takeover Architecture', { anchor: 'middle', size: 14, bold: true });
  // CPU
  o += rect(20, 42, 130, 86, DIM, 8, ACC);
  o += t(85, 68, 'CPU', { anchor: 'middle', size: 13, bold: true });
  o += t(85, 88, 'Tristates bus', { anchor: 'middle', size: 10, fill: 'var(--ink2)' });
  o += t(85, 104, 'when HLDA = 1', { anchor: 'middle', size: 10, fill: 'var(--ink2)' });
  // DMAC
  o += rect(238, 36, 178, 98, HI, 8, ACC);
  o += t(327, 56, 'DMA Controller', { anchor: 'middle', size: 12, bold: true, fill: ACC });
  o += rect(250, 64, 154, 18, 'var(--surface)', 3) + t(327, 77, 'Address Register (AR)', { anchor: 'middle', size: 10 });
  o += rect(250, 86, 154, 18, 'var(--surface)', 3) + t(327, 99, 'Word Count Register (WC)', { anchor: 'middle', size: 10 });
  o += rect(250, 108, 154, 18, 'var(--surface)', 3) + t(327, 121, 'Control / Status Reg', { anchor: 'middle', size: 10 });
  // Handshake CPU <-> DMAC
  o += arrow(238, 66, 150, 66, ACC) + t(194, 59, 'HOLD (BR)', { anchor: 'middle', size: 10, bold: true, fill: ACC });
  o += arrow(150, 94, 238, 94, 'var(--ink2)') + t(194, 87, 'HLDA (BG)', { anchor: 'middle', size: 10, bold: true });
  o += arrow(238, 118, 150, 118, 'var(--ink2)', true) + t(194, 112, 'INTR (Done)', { anchor: 'middle', size: 9, fill: 'var(--ink2)' });
  // I/O Device
  o += rect(510, 42, 148, 86, OK, 8);
  o += t(584, 70, 'I/O Device', { anchor: 'middle', size: 12, bold: true });
  o += t(584, 88, '(Disk / NIC)', { anchor: 'middle', size: 10, fill: 'var(--ink2)' });
  o += arrow(510, 72, 416, 72, ACC) + t(463, 64, 'DREQ', { anchor: 'middle', size: 10, bold: true, fill: ACC });
  o += arrow(416, 100, 510, 100, 'var(--ink2)') + t(463, 93, 'DACK', { anchor: 'middle', size: 10, bold: true });
  // System Bus bar
  o += rect(20, 162, 638, 26, DIM, 4, ACC);
  o += t(339, 179, 'System Bus (Address Bus + Data Bus + Control Bus)', { anchor: 'middle', size: 11, bold: true });
  // Vertical bus drops
  o += line(85, 128, 85, 162, 'var(--ink2)', 1.8) + line(327, 134, 327, 162, ACC, 2.2) + line(584, 128, 584, 162, 'var(--ink2)', 1.8);
  // Main Memory below bus
  o += rect(218, 204, 244, 32, OK, 6, ACC);
  o += t(340, 224, 'Main Memory (RAM) — Direct Block Transfer', { anchor: 'middle', size: 11, bold: true });
  o += arrow(340, 188, 340, 204, ACC);
  return o + '</svg>';
})();

BEA.reg.lesson({
  id: 'cs-coa-cpu-io',
  title: 'CPU Architecture, Instruction Formats, Addressing Modes and I/O Organization',
  kind: 'full',
  verifiedNote: 'Every numerical example (register sizing, flag evaluation, microinstruction widths, Iron Law speedup, expanding opcodes, effective address calculations, and DMA cycle-stealing overhead) has been independently checked step by step. Concepts follow M. Morris Mano (Computer System Architecture, 3rd ed.), William Stallings (Computer Organization and Architecture, 10th ed.), Carl Hamacher et al. (Computer Organization, 5th ed.), and Patterson & Hennessy. Practice questions are AI-generated (labelled).',
  intro: {
    about: 'This chapter builds the complete blueprint of how a modern central processing unit fetches, decodes and executes machine instructions, and how it coordinates data movement with external I/O peripherals. You will master Von Neumann and Harvard architectures, internal CPU registers and status flags, the full instruction cycle with micro-operations, hardwired versus microprogrammed control units, RISC versus CISC trade-offs, zero- to three-address instruction formats including expanding opcodes, all ten addressing modes with effective address calculations, stack organization, and I/O mechanisms from programmed polling and interrupts to DMA and bus arbitration.',
    why: 'Together, syllabus units COA.1, COA.2 and COA.4 supply the highest concentration of both direct conceptual questions and fast numerical traps in STET Paper II and BPSC TRE Computer Science exams. A candidate who can trace an expanding opcode in thirty seconds, compute a PC-relative effective address without forgetting the incremented PC, and calculate DMA cycle-stealing slowdown turns traditionally intimidating architecture questions into guaranteed marks.',
    outcomes: [
      'Contrast Von Neumann and Harvard architectures, explain the stored-program concept, and quantify the Von Neumann bottleneck.',
      'Identify the exact role and bit-width rules of PC, IR, MAR, MDR, AC, GPRs, SP, and every bit of the Status/Flag register (C, Z, S, V, P).',
      'Trace Fetch, Decode, Indirect, Execute and Interrupt cycles using exact Register Transfer Language (RTL) micro-operations.',
      'Compare Hardwired vs Microprogrammed control units (including horizontal vs vertical microprogramming) and RISC vs CISC design philosophies.',
      'Write 0-, 1-, 2- and 3-address instruction sequences for arithmetic expressions, size fixed instruction bit fields, and solve expanding-opcode problems.',
      'Compute Effective Addresses (EA) and loaded operand values across all ten addressing modes, including PC-relative and autoincrement/autodecrement.',
      'Explain register vs memory stack micro-operations, compare Programmed I/O, Interrupt-Driven I/O and DMA (burst vs cycle stealing), and differentiate interrupt types and bus arbitration schemes.'
    ],
    prereq: [
      'Binary and hexadecimal number systems, including 2\'s complement signed arithmetic (DL.1)',
      'Basic combinational and sequential logic: decoders, multiplexers, registers and clock cycles (DL.2–DL.3)',
      'Elementary idea of main memory addressing (bytes vs words and powers of 2)'
    ]
  },
  topics: [
    {
      id: 't1',
      title: '1. Von Neumann vs Harvard Architecture',
      level: 1,
      blocks: [
        { t: 'p', text: 'Every general-purpose digital computer is built around five classic functional units: **Input**, **Output**, **Memory**, the **Arithmetic Logic Unit (ALU)**, and the **Control Unit (CU)**. The ALU and Control Unit together—supported by a small bank of ultra-fast internal storage cells called **registers**—form the **Central Processing Unit (CPU)**. Early calculating machines such as ENIAC had to be physically rewired with patch cords and switches whenever the operator wanted to solve a different problem. The breakthrough that launched modern computing was the **stored-program concept**, formalised in John von Neumann\'s 1945 *First Draft of a Report on the EDVAC*: both program instructions and the data they operate on are encoded in binary and stored together in the same read/write main memory.' },
        { t: 'p', text: 'Because instructions live in memory just like numbers, a computer can load a new program in milliseconds without touching a single wire, branch conditionally by changing a memory pointer, and even run compilers or assemblers that treat another program\'s machine code as ordinary data. To execute a stored program, the CPU repeatedly fetches the next instruction from memory, decodes what operation is requested, fetches any required operands, performs the computation in the ALU, and writes back the result. All movement of addresses, data, and timing signals between the CPU, memory, and I/O modules travels over a shared collection of parallel wires called the **system bus**.' },
        { t: 'svg', svg: archSvg, title: 'Von Neumann vs Harvard memory and bus organization', caption: 'Von Neumann shares one memory and one bus for instructions and data; Harvard separates them so instruction fetch and data access overlap in the same clock cycle.' },
        { t: 'h', text: 'The Von Neumann Bottleneck' },
        { t: 'p', text: 'Storing instructions and data in a single unified memory with a single shared bus simplifies hardware and makes memory allocation completely flexible—you can fill 90% of RAM with code or 90% with data depending on the workload. However, it introduces a fundamental performance ceiling coined by John Backus in 1977 as the **Von Neumann bottleneck**. Because there is only one path between the CPU and main memory, the CPU cannot fetch the next instruction and read or write a data operand at the exact same instant. As CPU clock speeds grew exponentially faster than main memory latency, processors increasingly spent cycles stalled waiting for the single memory bus to deliver either code or data.' },
        { t: 'h', text: 'Harvard and Modified Harvard Architectures' },
        { t: 'p', text: 'The **Harvard architecture**—named after the Harvard Mark I relay computer—eliminates this single-bus contention by physically separating **Instruction Memory** and **Data Memory**, each connected to the CPU through its own dedicated address and data buses. With two independent pathways, the CPU can fetch instruction `i + 1` from Instruction Memory at the exact same clock cycle that it loads or stores a data word for instruction `i` in Data Memory. The two memories can even have different word widths and technologies (for example, 14-bit Flash ROM for instructions and 8-bit SRAM for data in PIC microcontrollers). Pure Harvard designs dominate digital signal processors (DSPs) and embedded microcontrollers where predictable, high-throughput streaming matters more than dynamic code loading.' },
        { t: 'p', text: 'Modern desktop, server and smartphone processors (such as Intel Core, AMD Ryzen, and ARM Cortex-A) use a **Modified Harvard architecture**. Outside the CPU, main RAM is unified just like a Von Neumann machine so the operating system can freely load programs and allocate data anywhere. Inside the CPU, however, the Level-1 (L1) cache is split into two separate caches—an **L1 Instruction Cache (L1 I-Cache)** and an **L1 Data Cache (L1 D-Cache)**—with independent buses into the execution pipeline. This hybrid gives software the simplicity of Von Neumann memory while giving the pipeline the parallel bandwidth of Harvard.' },
        { t: 'table', title: 'Von Neumann vs Harvard Architecture — Side-by-Side Comparison', head: ['Feature', 'Von Neumann (Princeton)', 'Harvard Architecture'], rows: [
          ['Memory organization', 'Single unified memory for both code and data', 'Physically separate Instruction Memory and Data Memory'],
          ['Bus structure', 'One shared Address/Data bus', 'Separate Instruction bus and Data bus'],
          ['Simultaneous fetch + data access', 'Not possible (Von Neumann bottleneck)', 'Possible in the same clock cycle'],
          ['Word width flexibility', 'Instructions and data share the same memory word size', 'Instruction and data memories can have different bit widths'],
          ['Memory utilization', 'Flexible (free space usable for either code or data)', 'Fixed partition (unused code space cannot store data)'],
          ['Hardware cost & complexity', 'Lower (fewer pins and buses)', 'Higher (extra bus lines and control logic)'],
          ['Typical examples', 'General-purpose PCs (main RAM view), IAS, EDVAC, x86 ISA model', 'DSPs, AVR/PIC microcontrollers, L1 split cache (Modified Harvard)']
        ] },
        { t: 'callout', kind: 'analogy', title: 'Single-lane bridge vs twin bridges', text: 'Think of Von Neumann as a town connected to its warehouse by one single-lane bridge: a truck carrying a recipe (instruction) and a truck carrying ingredients (data) must take turns crossing. Harvard builds two separate bridges—one strictly for recipes and one strictly for ingredients—so both arrive at the kitchen simultaneously.' },
        { t: 'example', n: '1.1', level: 1, title: 'Quantifying the Von Neumann bottleneck on a 32-bit bus', problem: 'A 32-bit processor runs with a 100 MHz memory bus (1 word = 4 bytes transferred per bus cycle). Executing a `LOAD` instruction requires fetching one 32-bit instruction and reading one 32-bit data word from memory. Compare the minimum memory time per `LOAD` instruction and peak memory bandwidth on a pure Von Neumann system versus a pure Harvard system.', recognise: 'Shared bus vs dual bus → count sequential vs parallel memory cycles and multiply by cycle time.', method: 'Compute bus cycle time `T = 1 / f`, then compare cycles needed when code and data share one bus versus use two independent buses.', steps: [
          'Bus cycle time: `T = 1 / (100 × 10^{6} Hz) = 10 ns` per 4-byte word transfer.',
          'Single-bus peak bandwidth: `4 bytes / 10 ns = 400 MB/s`.',
          'Von Neumann (shared bus): Instruction fetch (10 ns) and Data read (10 ns) must happen sequentially → `2 cycles = 20 ns` per `LOAD`; effective peak bandwidth remains `400 MB/s`.',
          'Harvard (separate I-bus and D-bus): Instruction fetch and Data read occur in parallel in the same cycle → `1 cycle = 10 ns` per `LOAD`; combined peak bandwidth = `400 + 400 = 800 MB/s` (2× speedup).'
        ], answer: 'Von Neumann: 20 ns (400 MB/s peak). Harvard: 10 ns (800 MB/s peak, 2× throughput).', verify: 'At 10 ns per 8 total bytes transferred across both Harvard buses, `8 B / 10 ns = 0.8 B/ns = 800 MB/s`.' },
        { t: 'callout', kind: 'exam', title: 'High-frequency STET / BPSC TRE trigger', text: 'When an MCQ asks *which architecture suffers from the shared-bus bottleneck* or *which concept stores program and data in the same memory*, the answer is **Von Neumann (stored-program) architecture**. When it asks why modern CPUs have separate L1 I-cache and L1 D-cache, the answer is **Modified Harvard architecture**.' },
        { t: 'hinglish', text: '**Hinglish recap:** **Von Neumann** mein code aur data ek hi memory aur ek hi bus share karte hain—design sasta aur flexible hai, lekin ek time par dono saath fetch nahi ho sakte (isi ko **Von Neumann bottleneck** kehte hain). **Harvard** mein instruction aur data ke liye alag memory aur alag bus hoti hai, isliye dono ek hi cycle mein parallel fetch ho sakte hain. Aajkal ke CPUs **Modified Harvard** use karte hain: RAM ek hi hoti hai, par L1 cache I-cache aur D-cache mein bata hota hai.' }
      ]
    },
    {
      id: 't2',
      title: '2. CPU Registers and the Status/Flag Register',
      level: 1,
      blocks: [
        { t: 'p', text: 'Main memory (DRAM) holds billions of bytes, yet reading a single word from it takes tens to hundreds of CPU clock cycles. To keep the ALU busy on every tick of the clock, the CPU places a small set of ultra-fast flip-flop storage units directly on the processor die called **registers**. Accessing a register takes a fraction of a nanosecond (usually one clock cycle or less). CPU registers fall into two broad categories: **user-visible registers** (such as general-purpose registers, data/address registers, and condition codes that assembly programmers can reference) and **control/status registers** (internal registers such as MAR, MDR, and IR managed automatically by the Control Unit during instruction execution).' },
        { t: 'h', text: 'Core Control and Data Registers' },
        { t: 'list', items: [
          '**Program Counter (PC)** (also called **Instruction Pointer, IP** in x86): Holds the memory address of the **next instruction** to be fetched. Immediately after an instruction is fetched, the CPU increments `PC` to point to the following instruction (by `1` in a word-addressable machine, or by instruction length `k` bytes in a byte-addressable machine). Branch, jump, call, and interrupt instructions overwrite `PC` to redirect control flow.',
          '**Instruction Register (IR)**: Holds the **binary machine code of the instruction currently being decoded and executed**. Its opcode bits feed directly into the Control Unit decoder while its operand fields supply register IDs or memory addresses. Its width matches the instruction length (or maximum instruction word).',
          '**Memory Address Register (MAR)**: Holds the **memory address** of the location the CPU wants to read from or write to. Its output drives the **Address Bus**. For a memory containing `N` addressable units (bytes or words), `MAR width = ⌈log_{2}(N)⌉` bits.',
          '**Memory Data Register (MDR)** (also called **Memory Buffer Register, MBR**): Acts as the two-way buffer between the CPU and the **Data Bus**. During a memory read, data fetched from `M[MAR]` arrives in `MDR`; during a memory write, the CPU places the word to be stored into `MDR` before asserting `MEMW`. Its width equals the memory word size (or data bus width).',
          '**Accumulator (AC)**: A dedicated working register in single-accumulator architectures (like 8085 and Mano\'s Basic Computer). One operand of every ALU instruction is implicitly taken from `AC`, and the ALU result is written back into `AC`, keeping instruction formats short.',
          '**General-Purpose Registers (GPRs)**: A bank of interchangeable registers (e.g., `R0–R7`, `R0–R15`, or `R0–R31` in MIPS/RISC-V) that can hold intermediate operands, loop counters, or memory pointers. Having `k` GPRs requires `⌈log_{2}(k)⌉` bits to specify a register inside an instruction.',
          '**Stack Pointer (SP)**: Holds the address of the **top of the stack** (either the last occupied slot or the next free slot, depending on convention). `PUSH`, `POP`, `CALL`, `RET`, and hardware interrupts automatically update `SP`.'
        ] },
        { t: 'table', title: 'Summary of Essential CPU Registers', head: ['Register', 'Role', 'Bit-Width Rule', 'Visibility'], rows: [
          ['PC (Program Counter)', 'Address of next instruction to fetch', 'Address bus width (`⌈log_{2}(N)⌉`)', 'Control / indirect'],
          ['IR (Instruction Register)', 'Holds currently executing instruction', 'Instruction word length', 'Internal (CU only)'],
          ['MAR (Memory Address Reg)', 'Address sent onto Address Bus', 'Address bus width (`⌈log_{2}(N)⌉`)', 'Internal (CU only)'],
          ['MDR / MBR (Data Reg)', 'Data received from / sent to Data Bus', 'Data bus / word width', 'Internal (CU only)'],
          ['AC (Accumulator)', 'Implicit ALU source and destination', 'CPU word size', 'User-visible'],
          ['GPRs (`R0..Rn`)', 'Scratchpad operands, counters, pointers', 'CPU word size', 'User-visible'],
          ['SP (Stack Pointer)', 'Points to current top of stack', 'Address bus width', 'User-visible'],
          ['PSW / Flag Register', 'Condition codes + interrupt/mode bits', 'Typically 8, 16, or 32 bits', 'Partially visible']
        ] },
        { t: 'h', text: 'The Status / Flag Register (Program Status Word)' },
        { t: 'p', text: 'After an arithmetic or logical operation, the ALU updates individual 1-bit flip-flops collected inside the **Status Register** (also called the **Flag Register** or **Program Status Word, PSW**). Conditional branch instructions such as `JZ` (jump if zero) or `JC` (jump if carry) test these flags to decide whether to alter `PC`. The five examination-critical condition flags are:' },
        { t: 'list', items: [
          '**Carry Flag (`C` or `CY`)**: Set to `1` if an addition produces a carry-out from the most significant bit (MSB), or if a subtraction requires a borrow into the MSB. It detects **unsigned overflow**.',
          '**Zero Flag (`Z`)**: Set to `1` if every bit of the ALU result is `0`; cleared to `0` if the result is non-zero. Note the counter-intuitive naming: `Z = 1` means the result **is** zero.',
          '**Sign Flag (`S` or `N`)**: Simply copies the **MSB (sign bit)** of the result. In 2\'s complement, `S = 1` indicates a negative result and `S = 0` indicates a non-negative result.',
          '**Overflow Flag (`V` or `OF`)**: Set to `1` when a **signed 2\'s complement** result falls outside the representable range (`−2^{n−1}` to `+2^{n−1} − 1`). Hardware computes it cleanly as `V = C_{in} XOR C_{out}` of the MSB (carry *into* the sign bit XOR carry *out of* the sign bit). Equivalently, adding two positives gives a negative, or adding two negatives gives a positive.',
          '**Parity Flag (`P` or `PF`)**: Set to `1` when the result (or its least significant byte in x86/8085) contains an **even number of `1` bits** (even parity), and `0` if it contains an odd number of `1` bits.'
        ] },
        { t: 'callout', kind: 'trap', title: 'Carry (C) vs Overflow (V) — the #1 flag exam trap', text: 'Never confuse `C` and `V`. **Carry (`C`)** signals **unsigned** overflow (`C_{out}` of MSB). **Overflow (`V`)** signals **signed 2\'s complement** overflow (`C_{in} XOR C_{out}` at MSB). An addition can easily set `V = 1` with `C = 0` (e.g., `+104 + +84` in 8-bit) or set `C = 1` with `V = 0` (e.g., `−1 + −1 = −2`, which is `11111111 + 11111111 = (1)11111110`).' },
        { t: 'example', n: '2.1', level: 1, title: 'Minimum bit widths of MAR, MDR, PC and IR', problem: 'A byte-addressable computer has 64 MB (`64 MiB`) of main memory, a 32-bit word size (4-byte data bus), and fixed 32-bit instructions. Find the minimum bit widths of MAR, MDR, PC, and IR.', recognise: 'Memory size gives MAR and PC widths; word/data-bus size gives MDR; instruction length gives IR.', method: 'Express memory capacity as `2^{k}` addressable units to get address width `k`, then match data and instruction widths.', steps: [
          'Total addressable bytes = `64 MiB = 64 × 2^{20} = 2^{6} × 2^{20} = 2^{26}` bytes.',
          'Therefore, address bus width = `26 bits`, so `MAR = 26 bits`.',
          'Because `PC` holds the byte address of the next instruction in the same memory space, `PC = 26 bits`.',
          'Data bus / word size = `32 bits`, so `MDR = 32 bits`.',
          'Instruction length = `32 bits`, so `IR = 32 bits`.'
        ], answer: 'MAR = 26 bits, PC = 26 bits, MDR = 32 bits, IR = 32 bits.', verify: '`2^{26} = 67,108,864` bytes = `64 MiB`; each 32-bit instruction fits in one 32-bit IR and one 32-bit MDR.' },
        { t: 'example', n: '2.2', level: 2, title: 'Evaluating all five status flags (C, Z, S, V, P)', problem: 'An 8-bit CPU adds two 2\'s complement numbers: `A = 0110 1000` (+104) and `B = 0101 0100` (+84). Compute the 8-bit binary result and the values of the Carry (`C`), Zero (`Z`), Sign (`S`), Overflow (`V`), and even-Parity (`P`) flags.', recognise: '8-bit signed addition → track carry into MSB (`C_{in}`) and carry out of MSB (`C_{out}`) separately.', method: 'Perform bit-by-bit binary addition from bit 0 to bit 7, then evaluate each flag from its exact definition.', steps: [
          'Add bit by bit: `0110 1000 + 0101 0100`. Lower nibble: `1000 + 0100 = 1100` (carry into bit 4 is `0`).',
          'Bit 4: `0 + 1 + 0 = 1` (carry `0`). Bit 5: `1 + 0 + 0 = 1` (carry `0`). Bit 6: `1 + 1 + 0 = 10_{2}` → sum bit `0`, carry into bit 7 (`C_{in}`) = `1`.',
          'Bit 7 (MSB): `0 + 0 + C_{in}(1) = 1` → sum bit `1`, carry out (`C_{out}`) = `0`.',
          '8-bit Result = `1011 1100` (which is `188` unsigned, or `−68` in 8-bit signed 2\'s complement).',
          'Flags: `C = C_{out} = 0`; `Z = 0` (result ≠ 0); `S = MSB = 1`; `V = C_{in} XOR C_{out} = 1 XOR 0 = 1` (signed overflow!); count of `1`s in `1011 1100` is `5` (odd) → even-parity flag `P = 0`.'
        ], answer: 'Result = `1011 1100`; `C = 0, Z = 0, S = 1, V = 1, P = 0`.', verify: 'Unsigned sum `104 + 84 = 188 ≤ 255` confirms `C = 0`; signed sum `+188 > +127` (max 8-bit signed) confirms `V = 1`.' },
        { t: 'hinglish', text: '**Hinglish recap:** **PC** agle instruction ka address rakhta hai, **IR** current instruction ka code rakhta hai, **MAR** address bus par address bhejta hai, aur **MDR** data bus se data laata/le jaata hai. Flags mein yaad rakho: **Carry (`C`)** unsigned overflow ke liye hai, aur **Overflow (`V = C_{in} XOR C_{out}`)** signed 2\'s complement overflow ke liye!' }
      ]
    },
    {
      id: 't3',
      title: '3. The Instruction Cycle and Micro-Operations',
      level: 1,
      blocks: [
        { t: 'p', text: 'From the moment power is switched on until a `HLT` (halt) instruction executes, the CPU runs an endless loop known as the **Instruction Cycle** (or **Fetch–Decode–Execute cycle**). Each high-level machine instruction is broken down into a sequence of elementary, single-clock-tick register transfers called **micro-operations**, written compactly in **Register Transfer Language (RTL)**. For example, `MAR ← PC` means "copy the contents of the Program Counter into the Memory Address Register", and `MDR ← M[MAR]` means "read the memory word at the address held in MAR and latch it into MDR".' },
        { t: 'p', text: 'A complete instruction cycle consists of up to **five sub-cycles**: **Fetch**, **Decode**, **Indirect** (optional, entered only when the instruction uses memory-indirect addressing), **Execute**, and **Interrupt** (optional, entered only if an enabled interrupt request is pending when execution finishes). Notice that Fetch, Decode, and Execute occur for every instruction, whereas Indirect and Interrupt are conditional.' },
        { t: 'svg', svg: cycleSvg, title: 'Complete instruction cycle state machine', caption: 'Every instruction passes through Fetch, Decode, and Execute; Indirect runs only when indirect bit I = 1, and Interrupt runs only at the end of Execute if an enabled interrupt is pending.' },
        { t: 'h', text: 'Step-by-Step RTL Micro-Operations of Each Sub-Cycle' },
        { t: 'steps', title: '1. Fetch Cycle (identical for every instruction)', items: [
          '`T_{0}`: `MAR ← PC` — Place the address of the next instruction onto the address bus via MAR.',
          '`T_{1}`: `MDR ← M[MAR]`, `PC ← PC + 1` (or `PC ← PC + k` for a `k`-byte instruction) — Read the instruction from memory into MDR while simultaneously incrementing PC so it points to the next sequential instruction.',
          '`T_{2}`: `IR ← MDR` — Move the fetched instruction into the Instruction Register so the Control Unit can inspect its opcode.'
        ] },
        { t: 'steps', title: '2. Decode, 3. Indirect, 4. Execute, and 5. Interrupt Cycles', items: [
          '**Decode (`T_{3}`)**: The Control Unit decodes the opcode bits of `IR` and inspects the addressing-mode bit `I`. If the instruction is a register-reference or immediate operation, no further memory read is needed; if `I = 1` (indirect addressing), the CPU enters the Indirect cycle.',
          '**Indirect Cycle (when `I = 1`)**: `MAR ← IR[addr]` → `MDR ← M[MAR]` → `MAR ← MDR` (or `IR[addr] ← MDR`). The address inside the instruction is only a *pointer* to the real effective address, so one extra memory read fetches the true Effective Address.',
          '**Execute Cycle**: Depends entirely on the opcode. For a memory-reference `ADD X` on an accumulator CPU: `MAR ← EA`, `MDR ← M[MAR]`, `AC ← AC + MDR`. For a `STORE X`: `MAR ← EA`, `MDR ← AC`, `M[MAR] ← MDR`. For an unconditional `JMP X`: `PC ← EA`.',
          '**Interrupt Cycle (if `IE = 1` and `INTR` pending)**: The CPU finishes the current Execute cycle first, then saves the return address (`PC`) onto the stack (or memory location `0` in simple machines), loads the Interrupt Service Routine (ISR) starting address into `PC`, and clears the Interrupt Enable (`IE`) flag: `SP ← SP − 1`, `MAR ← SP`, `MDR ← PC`, `M[MAR] ← MDR`, `PC ← ISR_vector`, `IE ← 0`.'
        ] },
        { t: 'callout', kind: 'mistake', title: 'Forgetting that PC increments during FETCH, not Execute', text: 'A classic error is assuming `PC` still holds the current instruction\'s address during Execute. Because `PC ← PC + k` happens in `T_{1}` of **Fetch**, by the time Decode and Execute begin, `PC` already points to the **next** instruction. This is why `CALL` saves the right return address automatically and why PC-relative addressing adds its offset to the *incremented* PC.' },
        { t: 'example', n: '3.1', level: 2, title: 'Tracing MAR, MDR, PC, IR and R1 through an Instruction Cycle', problem: 'A byte-addressable 32-bit CPU stores a 4-byte instruction `ADD R1, [2000]` at memory address `1000` (occupying bytes `1000–1003`). Initially `PC = 1000`, `R1 = 15`, and the 32-bit word at memory address `2000` holds `45`. Trace the exact contents of `MAR`, `MDR`, `PC`, `IR`, and `R1` through Fetch, Decode, and Execute.', recognise: 'Direct memory-reference `ADD` → Fetch (1 memory read + PC increment by 4), Decode, Execute (1 memory read + ALU add).', method: 'Apply the RTL micro-operations in order, updating `PC` by instruction length `4` bytes during Fetch.', steps: [
          '**Fetch `T_{0}`**: `MAR ← PC` → `MAR = 1000`.',
          '**Fetch `T_{1}`**: `MDR ← M[1000..1003]` → `MDR = ADD R1, [2000]`; simultaneously `PC ← 1000 + 4 = 1004`.',
          '**Fetch `T_{2}`**: `IR ← MDR` → `IR = ADD R1, [2000]`.',
          '**Decode `T_{3}`**: CU decodes opcode `ADD`, destination register `R1`, direct memory address `EA = 2000` (`I = 0`, so Indirect cycle is skipped).',
          '**Execute**: `MAR ← 2000`; `MDR ← M[2000]` → `MDR = 45`; ALU computes `R1 ← R1 + MDR = 15 + 45 = 60`.'
        ], answer: 'Final state: `PC = 1004`, `MAR = 2000`, `MDR = 45`, `IR = ADD R1, [2000]`, `R1 = 60`.', verify: 'Total memory accesses = 2 (1 for instruction fetch at 1000, 1 for operand read at 2000); `PC` advanced cleanly by 4 bytes.' },
        { t: 'callout', kind: 'exam', title: 'Two-cycle minimum in RTL questions', text: 'In exams, if you are asked *which micro-operation CANNOT happen in the same clock cycle as `MAR ← PC`*, look for `MDR ← M[MAR]` (it depends on `MAR` already being loaded) or `IR ← MDR` (it depends on `MDR` already holding the fetched word). By contrast, `PC ← PC + 1` **can** run in parallel with `MDR ← M[MAR]` because `PC` is no longer needed once `MAR` has copied it.' },
        { t: 'hinglish', text: '**Hinglish recap:** Instruction cycle ke 3 mandatory steps hain: **Fetch** (`MAR ← PC`, `MDR ← M[MAR]` aur `PC++`, `IR ← MDR`), **Decode**, aur **Execute**. Agar indirect addressing ho (`I = 1`) toh Decode aur Execute ke beech **Indirect cycle** aata hai; aur agar execute ke baad interrupt aaya ho toh **Interrupt cycle** `PC` save karke ISR par jump karta hai.' }
      ]
    },
    {
      id: 't4',
      title: '4. Control Unit Design — Hardwired vs Microprogrammed',
      level: 2,
      blocks: [
        { t: 'p', text: 'The **Control Unit (CU)** is the conductor of the CPU orchestra. It does not perform arithmetic itself; instead, at every clock pulse it asserts the exact pattern of 1-bit **control signals** (such as `PC_{out}`, `MAR_{in}`, `MEM_READ`, `ALU_ADD`, `R1_{in}`) that open tri-state gates, steer multiplexers, select ALU operations, and latch registers along the datapath. Two fundamentally different engineering philosophies exist for generating these control signals: **Hardwired Control** and **Microprogrammed Control**.' },
        { t: 'h', text: 'Hardwired Control Unit' },
        { t: 'p', text: 'A **hardwired control unit** implements the control logic directly as a fixed **finite state machine (FSM)** built from combinational logic gates (AND/OR/NOT arrays or PLAs), an instruction decoder, a ring/step counter (`T_{0}, T_{1}, ...`), and flip-flops. Its inputs are the decoded opcode from `IR`, the current timing state `T_{i}`, the ALU status flags (`C, Z, S, V`), and external signals (`INTR`, `MFC`). Because signals propagate directly through hardware gates at picosecond speeds, hardwired control is **extremely fast**. Its downside is rigidity: adding a new instruction or fixing a design bug requires redesigning and re-fabricating the physical logic circuit. Consequently, hardwired control is the standard choice for **RISC** processors whose instruction sets are small, regular, and fixed-length.' },
        { t: 'h', text: 'Microprogrammed Control Unit' },
        { t: 'p', text: 'Proposed by Maurice Wilkes in 1951 to tame complex instruction sets, a **microprogrammed control unit** treats control generation like a miniature stored-program computer *inside* the CPU. Each machine instruction maps to a small sequence of **microinstructions** (called a **microroutine**) stored in a special fast on-chip ROM/SRAM called the **Control Memory (CM)** or **Control Store**. A **Control Address Register (CAR)** holds the address of the next microinstruction, a **Control Buffer Register (CBR / CMDR)** holds the fetched microinstruction word whose bits directly or indirectly drive the datapath control lines, and a **Microprogram Sequencer** computes the next CAR address (incrementing by 1, branching on status flags, or mapping a new opcode from `IR`). Microprogrammed control is slower than hardwired control because every clock cycle requires a Control Memory read, but it makes implementing complex CISC instructions, debugging, and even patching microcode updates in the field dramatically easier.' },
        { t: 'table', title: 'Hardwired vs Microprogrammed Control Unit', head: ['Dimension', 'Hardwired Control', 'Microprogrammed Control'], rows: [
          ['Implementation', 'Fixed combinational gates, decoders & FSM flip-flops', 'Microinstructions stored in on-chip Control Memory (ROM/RAM)'],
          ['Execution speed', 'Very fast (pure gate propagation delay)', 'Slower (requires Control Memory read every micro-cycle)'],
          ['Design flexibility', 'Rigid; changes require hardware redesign', 'Flexible; instructions added/fixed by editing microcode'],
          ['Complex instruction sets', 'Hard to design and verify (gates explode)', 'Easy to handle complex multi-cycle instructions'],
          ['Chip area / cost', 'Compact for small ISAs; large & messy for huge ISAs', 'Structured, regular ROM array; economical for CISC'],
          ['Typical architecture', 'RISC (MIPS, ARM, RISC-V)', 'Classic CISC (VAX, IBM 360, complex x86 ops)']
        ] },
        { t: 'h', text: 'Horizontal vs Vertical Microprogramming' },
        { t: 'p', text: 'Inside a microprogrammed CU, designers face a classic trade-off between **control-word width** (how many bits wide each microinstruction is) and **decoding hardware**:' },
        { t: 'list', items: [
          '**Horizontal Microprogramming**: Assigns **one dedicated bit per control signal** (unencoded or minimally encoded). A single wide microinstruction (e.g., 60–120 bits) can assert many independent control lines simultaneously, yielding **high parallelism** and **no external decoder delay**, at the cost of a large Control Memory.',
          '**Vertical Microprogramming**: Groups **mutually exclusive** control signals (signals that can never be active at the same time, such as the 8 operations of an ALU) and encodes each group of `k` signals into `⌈log_{2}(k)⌉` bits (or `⌈log_{2}(k + 1)⌉` bits if a "none active / NOP" state is required). External decoders expand these short fields back into individual control lines. Vertical microinstructions are **narrow** (e.g., 16–32 bits) and save Control Memory, but offer **lower parallelism** and incur **extra decoder delay**.'
        ] },
        { t: 'table', title: 'Horizontal vs Vertical Microprogramming', head: ['Property', 'Horizontal Microprogramming', 'Vertical Microprogramming'], rows: [
          ['Control word length', 'Long (wide, 1 bit per control signal)', 'Short (narrow, encoded fields)'],
          ['Control Memory size', 'Large (many bits per word)', 'Small (compact storage)'],
          ['External decoders', 'None (or minimal)', 'Required for each encoded field'],
          ['Parallelism per cycle', 'High (many micro-ops in parallel)', 'Low (typically 1 micro-op per group)'],
          ['Execution speed', 'Faster (no decoder propagation delay)', 'Slower (decoder delay + more micro-steps)']
        ] },
        { t: 'callout', kind: 'analogy', title: 'Dedicated light switches vs numbered keypad', text: 'Horizontal microprogramming is a wall with 40 individual light switches—you can flip any combination of lights at the exact same instant, but the panel is huge. Vertical microprogramming is a tiny 6-button keypad where you type a room code and a decoder flips that single light—compact panel, but slower and one light per group at a time.' },
        { t: 'callout', kind: 'shortcut', title: 'Vertical encoding bit-count shortcut', text: 'For `m` mutually exclusive groups of sizes `n_{1}, n_{2}, ..., n_{m}`: if each group requires a **no-operation (idle)** state, group `i` takes `⌈log_{2}(n_{i} + 1)⌉` bits; if one signal in the group is *always* active (no NOP needed), it takes `⌈log_{2}(n_{i})⌉` bits. Always read the question carefully to check whether "no signal active" is required!' },
        { t: 'example', n: '4.1', level: 2, title: 'Horizontal vs Vertical microinstruction width and Control Memory size', problem: 'A CPU has 40 control signals partitioned into 5 mutually exclusive groups containing 8, 8, 12, 6, and 6 signals respectively. Each group must also allow a "no-operation" (all signals inactive) state. Ignore next-address bits. (a) Compare the control-field width in horizontal vs vertical microprogramming. (b) Compute the Control Memory size in bytes if the control store holds 256 microinstructions.', recognise: 'Mutually exclusive groups + NOP state → vertical bits = sum of `⌈log_{2}(n_{i} + 1)⌉`; horizontal bits = sum of `n_{i}`.', method: 'Compute horizontal width directly, encode each vertical group with `+1` for NOP, then multiply by 256 words and divide by 8 bits/byte.', steps: [
          '**Horizontal width**: `8 + 8 + 12 + 6 + 6 = 40 bits` per microinstruction.',
          '**Horizontal Control Memory**: `256 × 40 bits = 10,240 bits = 10,240 / 8 = 1,280 bytes`.',
          '**Vertical width** (adding 1 NOP state to each group):',
          'Group 1 (`8 + 1 = 9` states) → `⌈log_{2}(9)⌉ = 4 bits`; Group 2 (`8 + 1 = 9` states) → `4 bits`.',
          'Group 3 (`12 + 1 = 13` states) → `⌈log_{2}(13)⌉ = 4 bits`; Group 4 (`6 + 1 = 7` states) → `3 bits`; Group 5 (`6 + 1 = 7` states) → `3 bits`.',
          'Total vertical width = `4 + 4 + 4 + 3 + 3 = 18 bits` per microinstruction.',
          '**Vertical Control Memory**: `256 × 18 bits = 4,608 bits = 4,608 / 8 = 576 bytes` (a 55% reduction in Control Memory).'
        ], answer: 'Horizontal: 40 bits/word (1,280 bytes). Vertical: 18 bits/word (576 bytes).', verify: 'Savings = `(1280 − 576) / 1280 = 704 / 1280 = 0.55 = 55%`; every encoded width satisfies `2^{b} ≥ n_{i} + 1`.' },
        { t: 'hinglish', text: '**Hinglish recap:** **Hardwired CU** gates se bana hota hai—tez par rigid (RISC mein best). **Microprogrammed CU** Control Memory mein microcode store karta hai—thoda slow par flexible (CISC mein best). **Horizontal** microprogramming mein har signal ka apna bit hota hai (lamba word, tez, high parallelism); **Vertical** mein signals encode karke chhota word banate hain (kam memory, decoder delay).' }
      ]
    },
    {
      id: 't5',
      title: '5. RISC vs CISC Architectures',
      level: 2,
      blocks: [
        { t: 'p', text: 'During the 1960s and 1970s, main memory was tiny and slow, and compilers were primitive. Computer architects responded by packing rich, multi-step operations directly into hardware instructions—such as string copy, polynomial evaluation, or memory-to-memory arithmetic—so a single instruction could do the work of several lines of high-level code. This philosophy became known as **CISC (Complex Instruction Set Computer)**, exemplified by DEC\'s VAX, Motorola 68000, and Intel\'s x86 family. By the early 1980s, empirical studies by David Patterson (Berkeley) and John Hennessy (Stanford) revealed a striking surprise: compiled programs spent over 80% of their execution time running the simplest 20% of instructions (loads, stores, adds, branches), while complex instructions actually slowed down the clock and complicated pipelining.' },
        { t: 'p', text: 'This insight launched **RISC (Reduced Instruction Set Computer)**—used in MIPS, SPARC, ARM, PowerPC, and RISC-V. Rather than reducing raw instruction *count* in memory, RISC simplifies each instruction so that **nearly every instruction executes in a single clock cycle** inside a smooth instruction pipeline. The cornerstone of RISC is the **Load–Store architecture**: **only** explicit `LOAD` and `STORE` instructions are permitted to access main memory. All arithmetic and logical operations (`ADD`, `SUB`, `AND`, `SLT`) operate exclusively on operands already sitting in CPU registers. Because register-to-register instructions are fast and uniform in length (typically 32 bits), the CPU can overlap Fetch, Decode, Execute, Memory, and Writeback across five consecutive instructions simultaneously.' },
        { t: 'h', text: 'The CPU Performance Equation (Iron Law) Behind RISC vs CISC' },
        { t: 'p', text: 'To understand why a RISC machine can beat a CISC machine even when it executes *more* total instructions for the same C program, look at the **Iron Law of Processor Performance**:' },
        { t: 'formula', name: 'CPU Execution Time (Iron Law)', html: 'T_exec = (IC × CPI) / f = IC × CPI × T_clk', vars: [
          ['IC', 'Instruction Count (total dynamic instructions executed by the program)'],
          ['CPI', 'Average Cycles Per Instruction'],
          ['f', 'Clock frequency (Hz); T_clk = 1 / f is the clock cycle time']
        ] },
        { t: 'p', text: 'CISC tries to shrink **IC** by providing powerful multi-step instructions, which raises **CPI** (often 3–10 cycles) and lowers maximum clock rate. RISC accepts a slightly higher **IC** (perhaps 20–50% more instructions) in exchange for pushing **CPI** close to `1.0` via pipelining and enabling a higher clock frequency `f` with a simpler hardwired control unit. Modern x86 CPUs (Intel Core / AMD Ryzen) blur the boundary internally: they expose a CISC ISA to software for backward compatibility, but their front-end decoders translate complex x86 instructions on the fly into fixed-length, RISC-like **micro-operations (µops)** executed by a super-pipelined, out-of-order core.' },
        { t: 'table', title: 'RISC vs CISC — Complete Architectural Comparison', head: ['Characteristic', 'RISC (Reduced Instruction Set)', 'CISC (Complex Instruction Set)'], rows: [
          ['Instruction length', 'Fixed-length (e.g., all 32-bit) → easy decode', 'Variable-length (e.g., 1 to 15 bytes in x86)'],
          ['Instruction count in ISA', 'Small (~30–100 simple instructions)', 'Large (hundreds of complex instructions)'],
          ['Memory access model', 'Strict Load–Store (only LOAD/STORE touch RAM)', 'Memory-to-memory & reg-to-memory ALU ops allowed'],
          ['Addressing modes', 'Few (typically 3–5 simple modes)', 'Many (often 10–24 complex modes)'],
          ['General-purpose registers', 'Many (32 or more GPRs; register windows)', 'Few (historically 8–16 GPRs)'],
          ['Control Unit type', 'Hardwired (fast, compact FSM)', 'Microprogrammed (Control Memory / ROM)'],
          ['Cycles per instruction (CPI)', 'Low, close to 1.0 (pipelining-friendly)', 'High & variable (2 to 20+ cycles)'],
          ['Code density (program size)', 'Larger binary (more instructions per task)', 'Higher code density (compact binaries)'],
          ['Optimization burden', 'Heavy on compiler (scheduling, register alloc)', 'Heavy on hardware (complex decoding & microcode)'],
          ['Canonical examples', 'ARM, MIPS, RISC-V, SPARC, PowerPC', 'Intel x86 / x86-64, DEC VAX, IBM 360, Motorola 68k']
        ] },
        { t: 'callout', kind: 'exam', title: 'The Load–Store rule is a favourite MCQ', text: 'If a question asks *"Which architecture restricts memory access solely to LOAD and STORE instructions?"* or *"Which architecture uses fixed-length instructions and a large register file to favour pipelining?"*, select **RISC** immediately. Conversely, *variable-length instructions*, *high code density*, and *microprogrammed control* always point to **CISC**.' },
        { t: 'example', n: '5.1', level: 2, title: 'Comparing RISC and CISC execution time using the Iron Law', problem: 'A benchmark compiles to `400` instructions on a CISC processor (`CPI = 4.0`, clock frequency `f = 1.0 GHz`) and `600` instructions on a RISC processor (`CPI = 1.5`, clock frequency `f = 1.5 GHz`). Compute the execution time on each processor and find the speedup of RISC over CISC.', recognise: 'IC, CPI, and clock rate given for two CPUs → apply `T_exec = (IC × CPI) / f` and `Speedup = T_CISC / T_RISC`.', method: 'Calculate total clock cycles (`IC × CPI`) for each machine, divide by clock frequency in Hz, then take the ratio.', steps: [
          'CISC total cycles = `400 × 4.0 = 1,600 cycles`.',
          'CISC execution time: `T_{CISC} = 1,600 / (1.0 × 10^{9} Hz) = 1,600 ns = 1.60 µs`.',
          'RISC total cycles = `600 × 1.5 = 900 cycles`.',
          'RISC execution time: `T_{RISC} = 900 / (1.5 × 10^{9} Hz) = 600 ns = 0.60 µs`.',
          'Speedup = `T_{CISC} / T_{RISC} = 1,600 ns / 600 ns = 8 / 3 ≈ 2.67×`.'
        ], answer: 'CISC = `1.60 µs`, RISC = `0.60 µs`; RISC is `2.67×` faster.', verify: 'Even though RISC executes `1.5×` more instructions, its CPI is `2.67×` lower and its clock is `1.5×` faster: `(2.67 × 1.5) / 1.5 = 2.67×`.' },
        { t: 'hinglish', text: '**Hinglish recap:** **RISC** ka mantra hai *simple, fixed-length instructions + large register file + Load–Store rule + Hardwired CU*, jisse pipelining smooth chalti hai aur CPI ~1 rehta hai (jaise ARM, MIPS, RISC-V). **CISC** mein variable-length, complex instructions aur Microprogrammed CU hota hai (jaise x86, VAX). Kam instruction count ka matlab hamesha tez execution nahi hota—asli speed `IC × CPI / f` se nikalti hai!' }
      ]
    },
    {
      id: 't6',
      title: '6. Instruction Formats and Expanding Opcodes',
      level: 2,
      blocks: [
        { t: 'p', text: 'A machine instruction is a binary string partitioned into **fields**: an **Opcode field** (specifying *what* operation to perform, such as `ADD`, `LOAD`, or `JMP`), optional **Mode bits** (specifying the addressing mode), and zero to three **Operand Address fields** (identifying CPU registers or memory addresses). One of the most fundamental ISA design decisions is **how many explicit addresses** an instruction carries. Fewer explicit addresses make each instruction shorter in bits, but force the program to use more instructions (and rely on implicit locations like an Accumulator or a Stack) to evaluate the same expression.' },
        { t: 'svg', svg: fmtSvg, title: '3-address, 2-address, 1-address, and 0-address instruction formats', caption: 'As explicit address fields decrease from 3 to 0, each instruction shrinks in bit length while relying on implicit operands (destination overwrite, Accumulator AC, or Top of Stack).' },
        { t: 'h', text: 'The Four Instruction Formats' },
        { t: 'list', items: [
          '**Three-Address Instructions (`OP Dest, Src1, Src2`)**: Explicitly name two source operands and a separate destination (`ADD R1, A, B` means `R1 ← M[A] + M[B]`). Neither source is overwritten, producing the **shortest program** (fewest instructions), but each instruction is very wide in bits because it carries three full addresses.',
          '**Two-Address Instructions (`OP Dest, Src`)**: Name two operands where the first operand acts as both a source and the destination (`ADD R1, B` means `R1 ← R1 + M[B]`). Because the first operand is **overwritten**, a `MOV` instruction is often needed beforehand to preserve original variables. Very common in commercial ISAs (e.g., x86).',
          '**One-Address Instructions (`OP Addr`)**: Name a single explicit memory operand while implicitly using the **Accumulator (`AC`)** as the other source and the destination (`LOAD A` does `AC ← M[A]`; `ADD B` does `AC ← AC + M[B]`; `STORE T` does `M[T] ← AC`). Compact instructions, but intermediate sub-expressions must be spilled to temporary memory locations `T`.',
          '**Zero-Address Instructions (`OP`)**: Used in **stack-organized CPUs** (and virtual machines like JVM/WebAssembly). Arithmetic instructions (`ADD`, `SUB`, `MUL`) carry **no explicit address field at all**—they implicitly pop the top two values from the stack, compute the result, and push it back onto the stack. Only `PUSH X` and `POP X` carry a single memory address. Expressions are evaluated directly in **Reverse Polish Notation (Postfix)**.'
        ] },
        { t: 'example', n: '6.1', level: 2, title: 'Evaluating X = (A + B) * (C + D) in 3-, 2-, 1-, and 0-Address Formats', problem: 'Write assembly programs to evaluate `X = (A + B) * (C + D)` (without modifying memory locations `A, B, C, D`) using 3-address, 2-address, 1-address (Accumulator), and 0-address (Stack) instruction formats, and compare the instruction counts.', recognise: 'Expression evaluation across all four ISA formats → track implicit registers (`AC` or Stack) and avoid overwriting `A, B, C, D`.', method: 'Compute `(A + B)` and `(C + D)` in temporary registers/memory/stack, multiply the two partial sums, and store into `X`.', steps: [
          '**3-Address (3 instructions)**: `ADD R1, A, B` (`R1 ← M[A] + M[B]`); `ADD R2, C, D` (`R2 ← M[C] + M[D]`); `MUL X, R1, R2` (`M[X] ← R1 × R2`).',
          '**2-Address (6 instructions with registers)**: `MOV R1, A`; `ADD R1, B` (`R1 = A+B`); `MOV R2, C`; `ADD R2, D` (`R2 = C+D`); `MUL R1, R2` (`R1 = (A+B)(C+D)`); `MOV X, R1`. *(Note: if memory destination is permitted for `ADD`/`MUL`, `MOV X, C; ADD X, D; MUL X, R1` trims it to 5 instructions.)*',
          '**1-Address / Accumulator (7 instructions)**: `LOAD A`; `ADD B`; `STORE T` (`M[T] = A+B`); `LOAD C`; `ADD D`; `MUL T` (`AC = (C+D)×T`); `STORE X`.',
          '**0-Address / Stack (8 instructions; postfix `A B + C D + *`)**: `PUSH A`; `PUSH B`; `ADD` (`TOS = A+B`); `PUSH C`; `PUSH D`; `ADD` (`TOS = C+D`); `MUL` (`TOS = (A+B)(C+D)`); `POP X`.'
        ], answer: 'Instruction counts: 3-address = `3`, 2-address = `6` (or `5` with memory destination), 1-address = `7`, 0-address = `8`.', verify: 'Notice the textbook trend: as explicit addresses decrease (`3 → 2 → 1 → 0`), program length increases (`3 → 6 → 7 → 8`), while individual instruction bit-width shrinks.' },
        { t: 'h', text: 'Opcode/Operand Bit-Field Sizing and Expanding Opcodes' },
        { t: 'p', text: 'In a fixed-length instruction of `L` bits, every field consumes bits from the same budget: `Opcode bits + Mode bits + Register bits + Address bits ≤ L`. To support `N` distinct opcodes you need `⌈log_{2}(N)⌉` opcode bits; to select among `R` registers you need `⌈log_{2}(R)⌉` register bits. What if a 16-bit instruction needs 2-address, 1-address, and 0-address instructions all within the same 16-bit word? If you reserve a fixed 4-bit opcode for everything, you are capped at 16 total instructions—wasting the unused operand bits on 1-address and 0-address instructions!' },
        { t: 'p', text: 'The solution is the **Expanding Opcode** technique. We use a **short opcode** for instructions with many address fields (e.g., 2-address), and reserve one or more unused bit patterns at that level as **escape prefixes**. Whenever the opcode field matches an escape prefix, the Control Unit borrows the next address field (say `a` bits) to **extend the opcode**, multiplying the remaining patterns by `2^{a}` for 1-address instructions. Any unused 1-address patterns can again borrow the final `a`-bit address field (multiplying by another `2^{a}`) to create 0-address instructions! Total encoding space conservation gives the exact feasibility equation:' },
        { t: 'formula', name: 'Expanding Opcode Conservation Equation', html: 'n₂ × 2^(2a) + n₁ × 2^(a) + n₀ × 1 ≤ 2^L', vars: [
          ['L', 'total fixed instruction length in bits'],
          ['a', 'bit width of one operand address field'],
          ['n₂, n₁, n₀', 'counts of 2-address, 1-address, and 0-address instructions']
        ] },
        { t: 'callout', kind: 'recognise', title: 'Spotting an Expanding Opcode problem instantly', text: 'Whenever a question gives a **fixed instruction size `L`**, an **address field size `a`**, and asks for the **maximum number of 1-address or 0-address instructions** given a fixed number of 2-address instructions, it is always an Expanding Opcode problem. Either step down level by level (`remaining × 2^{a}`) or plug directly into the conservation inequality.' },
        { t: 'callout', kind: 'trap', title: 'Subtract BEFORE multiplying by 2^{a}!', text: 'The most frequent numerical mistake is forgetting to reserve at least one opcode pattern as the escape code—or multiplying *all* codes instead of only the *unused* codes. If 4 opcode bits give `2^{4} = 16` patterns and you use `14` for 2-address instructions, only `16 − 14 = 2` escape prefixes remain to expand into 1-address instructions (`2 × 2^{a}`).' },
        { t: 'example', n: '6.2', level: 2, title: 'Fixed-length instruction bit-field sizing', problem: 'A computer uses fixed 32-bit instructions. It supports 64 distinct opcodes, has 32 general-purpose registers, and every instruction specifies 1 register operand and 1 direct memory address. How many bits remain for the memory address, and what is the maximum directly addressable memory (in words)?', recognise: 'Fixed 32-bit word split into Opcode + Register + Memory Address → subtract `⌈log_{2}(64)⌉` and `⌈log_{2}(32)⌉` from 32.', method: 'Compute minimum bits for opcode and register fields, then assign the remaining bits to the memory address.', steps: [
          'Opcode field width = `⌈log_{2}(64)⌉ = 6 bits`.',
          'Register field width = `⌈log_{2}(32)⌉ = 5 bits`.',
          'Remaining memory address bits = `32 − 6 − 5 = 21 bits`.',
          'Maximum directly addressable memory = `2^{21}` words = `2 × 2^{20}` words = `2 M words` (`2,097,152` words).'
        ], answer: '`21` address bits; maximum directly addressable memory = `2 M words` (`2^{21}` words).', verify: '`6 + 5 + 21 = 32 bits` exactly.' },
        { t: 'example', n: '6.3', level: 3, title: 'Maximum zero-address instructions using Expanding Opcodes', problem: 'A processor has 16-bit fixed-length instructions and 6-bit operand addresses. It must support 14 two-address instructions and 100 one-address instructions. What is the maximum number of zero-address instructions it can support?', recognise: 'Expanding opcode with `L = 16`, `a = 6`, `n_{2} = 14`, `n_{1} = 100` → cascade unused prefixes downward.', method: 'Find free 4-bit prefixes after 2-address, expand by `2^{6}`, subtract 100 one-address instructions, then expand by `2^{6}` again.', steps: [
          '2-address instructions use `2 × 6 = 12` address bits, leaving `16 − 12 = 4` opcode bits (`2^{4} = 16` total 2-address slots).',
          'After allocating `14` two-address instructions, free 4-bit prefixes = `16 − 14 = 2`.',
          'Expand those 2 prefixes across the freed 6-bit address field: available 1-address slots = `2 × 2^{6} = 2 × 64 = 128`.',
          'After allocating `100` one-address instructions, free 10-bit prefixes = `128 − 100 = 28`.',
          'Expand those 28 prefixes across the final 6-bit address field: maximum 0-address instructions = `28 × 2^{6} = 28 × 64 = 1,792`.'
        ], answer: 'Maximum `1,792` zero-address instructions.', verify: 'Conservation check: `14 × 2^{12} + 100 × 2^{6} + 1792 × 1 = 57,344 + 6,400 + 1,792 = 65,536 = 2^{16}` (exact!).' },
        { t: 'example', n: '6.4', level: 3, title: 'Feasibility check for an Expanding Opcode ISA', problem: 'Is it possible to design an expanding opcode for a 12-bit instruction with 4-bit addresses that supports 15 two-address instructions, 14 one-address instructions, and 32 zero-address instructions?', recognise: 'Feasibility question → check whether `n_{2}·2^{2a} + n_{1}·2^{a} + n_{0} ≤ 2^{L}`.', method: 'Substitute `L = 12`, `a = 4`, `n_{2} = 15`, `n_{1} = 14`, `n_{0} = 32` into the conservation inequality and verify level-by-level.', steps: [
          'Total available 12-bit bit-patterns = `2^{12} = 4,096`.',
          'Patterns consumed by 15 two-address instructions = `15 × 2^{8} = 15 × 256 = 3,840`.',
          'Patterns consumed by 14 one-address instructions = `14 × 2^{4} = 14 × 16 = 224`.',
          'Patterns consumed by 32 zero-address instructions = `32 × 1 = 32`.',
          'Sum = `3,840 + 224 + 32 = 4,096 ≤ 4,096`. Level-by-level check: `16 − 15 = 1` escape → `1 × 16 = 16` one-address slots → `16 − 14 = 2` escapes → `2 × 16 = 32` zero-address slots.'
        ], answer: 'Yes, it is feasible—it fills all `4,096` bit-patterns with zero codes left over.', verify: 'If even 1 more zero-address instruction (`33`) were requested, the sum would be `4,097 > 4,096`, making it impossible.' },
        { t: 'hinglish', text: '**Hinglish recap:** Address fields kam hone par instruction chhoti hoti hai par program lamba hota hai (`3-addr < 2-addr < 1-addr < 0-addr` instruction count). **Expanding Opcode** mein bache hue opcode codes ko agle `a`-bit address field se `× 2^{a}` multiply karke chhote-address wale instructions banate hain—hamesha pehle used codes minus karo, phir `2^{a}` se multiply karo!' }
      ]
    },
    {
      id: 't7',
      title: '7. Addressing Modes and Effective Address (EA) Calculations',
      level: 3,
      blocks: [
        { t: 'p', text: 'An **addressing mode** defines the exact rule by which the CPU interprets the address/operand field inside an instruction to locate the actual operand. The final memory address produced by that rule is called the **Effective Address (EA)**. Why do processors support eight or ten addressing modes instead of just one? Because software needs compact ways to express **constants** (Immediate), **global variables** (Direct), **pointers** (Indirect / Register Indirect), **arrays and loops** (Indexed / Autoincrement), **relocatable code and stack frames** (Base-Register), and **position-independent branches** (PC-Relative)—all without bloating every instruction to 64 bits.' },
        { t: 'svg', svg: addrSvg, title: 'Effective Address (EA) lookup across key addressing modes', caption: 'Direct reads memory once; Indirect dereferences a memory pointer (2 memory reads); Register Indirect uses a register as pointer; Indexed adds an index register; PC-Relative adds a signed offset to the incremented PC.' },
        { t: 'h', text: 'Complete Catalogue of All Ten Addressing Modes' },
        { t: 'table', title: 'The Ten Addressing Modes — EA Formulas, Memory Accesses & Uses', head: ['Addressing Mode', 'Effective Address / Operand Rule', 'Mem Refs (after fetch)', 'Primary Programming Use'], rows: [
          ['1. Immediate', 'Operand = `A` (value is inside instruction)', '0', 'Constants (`ADD R1, #5`), loop bounds'],
          ['2. Direct (Absolute)', '`EA = A`; Operand = `M[A]`', '1', 'Static / global variables'],
          ['3. Indirect (Mem Indirect)', '`EA = M[A]`; Operand = `M[M[A]]`', '2', 'Pointers (`*p`), passing by reference'],
          ['4. Register', 'Operand = `Reg[R]` (no memory EA)', '0', 'Fast local variables & loop counters'],
          ['5. Register Indirect', '`EA = Reg[R]`; Operand = `M[Reg[R]]`', '1', 'Pointers in registers, fast array scans'],
          ['6. Indexed', '`EA = A + Reg[IX]`', '1', 'Arrays (`arr[i]`: `A` = base, `IX` = index)'],
          ['7. Base-Register', '`EA = Reg[BR] + D` (displacement `D`)', '1', 'Dynamic program relocation & struct fields'],
          ['8. PC-Relative', '`EA = PC_{next} + Offset` (signed)', '1 (or 0 for branch)', 'Local branches & Position-Independent Code (PIC)'],
          ['9. Autoincrement', '`EA = Reg[R]`, then `Reg[R] ← Reg[R] + d`', '1', 'Forward array traversal & Stack `POP`'],
          ['10. Autodecrement', '`Reg[R] ← Reg[R] − d`, then `EA = Reg[R]`', '1', 'Reverse array traversal & Stack `PUSH`']
        ] },
        { t: 'p', text: 'Two subtle distinctions appear repeatedly in competitive exams. First, compare **Indexed** vs **Base-Register** addressing: both add a register to a field in the instruction (`EA = Reg + Constant`), so mathematically they look identical! The difference is *intent and bit-width*: in **Indexed** addressing, the instruction holds the full base address `A` of an array and the index register `IX` changes (`0, 1, 2...`) on each loop iteration; in **Base-Register** addressing, the base register `BR` holds the full starting address of a program segment or struct (set by the OS loader during relocation) and the instruction holds a small fixed displacement `D`.' },
        { t: 'p', text: 'Second, compare **Autoincrement** and **Autodecrement**: in Autoincrement `(R)+`, the CPU uses `Reg[R]` as the EA **first** and increments `R` by operand size `d` **afterward** (**post-increment**). In Autodecrement `-(R)`, the CPU decrements `R` by `d` **first** and uses the updated `Reg[R]` as the EA (**pre-decrement**). This asymmetric pairing is deliberate: if a memory stack grows downward, `PUSH` uses **autodecrement** (move `SP` to the new free slot, then write) while `POP` uses **autoincrement** (read the current top item, then move `SP` back up)!' },
        { t: 'callout', kind: 'trap', title: 'PC-Relative EA ALWAYS uses the INCREMENTED PC!', text: 'When an instruction sits at address `X` and has length `L` bytes (or words), by the time Execute computes `EA = PC + Offset`, the Fetch cycle has **already incremented `PC` to `X + L`**. Always compute `PC_{next} = X + L` first, then add the signed offset: `EA = (X + L) + Offset`. Using `X + Offset` is the single most common wrong distractor in BPSC TRE and GATE papers.' },
        { t: 'callout', kind: 'mistake', title: 'Mixing up Autoincrement vs Autodecrement order', text: 'Remember the mnemonic **Auto-IN = Post-IN** (use address first, increment after) and **Auto-DE = Pre-DE** (decrement first, use new address). Also check the step size `d`: in a word-addressable machine `d = 1`; in a byte-addressable machine handling 32-bit (4-byte) words, `d = 4`.' },
        { t: 'example', n: '7.1', level: 2, title: 'Master multi-mode Effective Address & Operand value lookup', problem: 'A 2-word `LOAD` instruction is stored at memory addresses `200` and `201` (word-addressable memory), with address/offset field `A = 500`. Registers hold `R1 = 400` and `IX = 100`. Memory contents are: `M[202] = 700`, `M[399] = 450`, `M[400] = 800`, `M[500] = 600`, `M[600] = 900`, `M[702] = 350`. Find the Effective Address (EA) and the value loaded into `AC` for each of the 9 modes: Immediate, Direct, Indirect, Register (`R1`), Register Indirect (`(R1)`), Indexed (`500(IX)`), PC-Relative, Autoincrement (`(R1)+`), and Autodecrement (`-(R1)`).', recognise: 'Classic Mano/GATE multi-mode table → first compute `PC_{next} = 200 + 2 = 202`, then evaluate each mode independently.', method: 'Apply the exact EA formula for each mode and read `M[EA]` from the given memory table.', steps: [
          'After fetching the 2-word instruction at `200–201`, `PC_{next} = 202`.',
          '**Immediate**: No memory EA; Operand = `A = 500`.',
          '**Direct**: `EA = 500`; Value = `M[500] = 600`.',
          '**Indirect**: `EA = M[500] = 600`; Value = `M[600] = 900`.',
          '**Register (`R1`)**: No memory EA; Value = `Reg[R1] = 400`.',
          '**Register Indirect (`(R1)`)**: `EA = Reg[R1] = 400`; Value = `M[400] = 800`.',
          '**Indexed (`500(IX)`)**: `EA = A + IX = 500 + 100 = 600`; Value = `M[600] = 900`.',
          '**PC-Relative**: `EA = PC_{next} + A = 202 + 500 = 702`; Value = `M[702] = 350`.',
          '**Autoincrement (`(R1)+`)**: Use `R1` first → `EA = 400`, Value = `M[400] = 800`, then `R1 ← 401`.',
          '**Autodecrement (`-(R1)`)**: Decrement `R1` first → `R1 ← 399`, `EA = 399`, Value = `M[399] = 450`.'
        ], answer: 'Loaded values: Immediate=`500`, Direct=`600`, Indirect=`900`, Register=`400`, Reg-Indirect=`800`, Indexed=`900`, PC-Relative=`350`, Autoincrement=`800` (`R1→401`), Autodecrement=`450` (`R1→399`).', verify: 'Notice Indirect and Indexed both land on `EA = 600` (`900`), while PC-Relative lands on `702` (not `700`) because `PC` was already incremented to `202`.' },
        { t: 'example', n: '7.2', level: 3, title: 'PC-Relative backward branch target with signed offset', problem: 'A 3-byte conditional branch instruction `JNZ` is stored starting at byte address `1050` in a byte-addressable CPU. Its signed 8-bit PC-relative displacement field holds `−25`. What is the branch target address if the branch is taken?', recognise: 'Byte-addressable 3-byte branch + signed offset → `PC_{next} = 1050 + 3`, then add `−25`.', method: 'Increment PC by instruction length (3 bytes), then add the signed offset.', steps: [
          'Instruction occupies bytes `1050, 1051, 1052`.',
          'At the end of Fetch, `PC_{next} = 1050 + 3 = 1053`.',
          'Target address `EA = PC_{next} + Offset = 1053 + (−25) = 1028`.'
        ], answer: 'Target address = `1028`.', verify: 'The distractor `1050 − 25 = 1025` is off by exactly 3 bytes (the instruction length).' },
        { t: 'hinglish', text: '**Hinglish recap:** **Immediate** mein value khud instruction mein hoti hai (0 mem ref); **Direct** mein `EA = A` (1 mem ref); **Indirect** mein `EA = M[A]` (2 mem refs); **Indexed** arrays ke liye (`A + IX`); **Base-Register** relocation ke liye (`BR + D`); **PC-Relative** hamesha **incremented `PC_{next}`** mein signed offset jodta hai! **Autoincrement** post-increment aur **Autodecrement** pre-decrement hota hai.' }
      ]
    },
    {
      id: 't8',
      title: '8. Instruction Types and Stack Organization',
      level: 2,
      blocks: [
        { t: 'p', text: 'Every processor\'s instruction set—whether tiny 8-bit microcontroller or 64-bit server chip—organizes its operations into **four functional instruction types**:' },
        { t: 'list', items: [
          '**Data Transfer Instructions**: Move binary data from one location to another without modifying its numeric value (`LOAD`, `STORE`, `MOV`, `XCHG`, `PUSH`, `POP`, `IN`, `OUT`). Importantly, data transfer instructions generally **do not alter ALU status flags** (`C, Z, S, V, P`).',
          '**Arithmetic Instructions**: Perform numerical computations in the ALU (`ADD`, `ADC`, `SUB`, `SBB`, `MUL`, `DIV`, `INC`, `DEC`, `NEG`, `CMP`). Note that `CMP A, B` performs `A − B` solely to update the status flags (`Z, C, S, V`) without storing the difference anywhere.',
          '**Logical, Bit-Manipulation & Shift/Rotate Instructions**: Perform bit-by-bit Boolean operations (`AND` to mask/clear bits, `OR` to set bits, `XOR` to toggle bits or zero a register via `XOR R1, R1`, `NOT` for 1\'s complement) and bit shifts: **Logical Shift** (`SHL`/`SHR`, fills vacated bit with `0`), **Arithmetic Shift** (`ASL`/`ASR` — `ASR` preserves the sign bit for signed division by 2), and **Rotate** (`ROL`/`ROR` — wraps bits around circularly, with or without Carry).',
          '**Program Control / Branch Instructions**: Alter the normal sequential flow of execution by modifying `PC`: unconditional jump (`JMP`), conditional branches (`JZ`, `JNZ`, `JC`, `JNC`, `JS`, `JO`), subroutine call and return (`CALL`, `RET`), software interrupts (`INT`, `IRET`), and processor control (`NOP`, `HLT`, `EI`, `DI`).'
        ] },
        { t: 'h', text: 'Stack Organization: Register Stack vs Memory Stack' },
        { t: 'p', text: 'A **hardware stack** is a Last-In, First-Out (**LIFO**) storage structure managed by a dedicated **Stack Pointer (`SP`)** register. Stacks are indispensable in computer architecture for three reasons: (1) evaluating arithmetic expressions in 0-address CPUs, (2) saving return addresses and local variables during nested and recursive subroutine `CALL`/`RET` sequences, and (3) preserving CPU context (`PC` and `PSW`) when hardware interrupts arrive. Hardware stacks are implemented in two ways:' },
        { t: 'p', text: '1. **Register Stack** (e.g., a small 64-word register array inside the CPU): Uses a 6-bit `SP` (`0..63`) and two 1-bit status flip-flops: `FULL` (initially `0`) and `EMTY` (initially `1`). In Mano\'s classic register stack (growing upward from `1` to `63`, wrapping to `0` when full): `PUSH` executes `SP ← SP + 1; M[SP] ← DR; if (SP == 0) FULL ← 1; EMTY ← 0`. `POP` executes `DR ← M[SP]; SP ← SP − 1; if (SP == 0) EMTY ← 1; FULL ← 0`. It is blazing fast but strictly bounded in depth.' },
        { t: 'p', text: '2. **Memory Stack**: Allocates a dedicated region of **Main RAM** (for example, addresses `3000` to `4000`, while program code sits at low addresses `0..1999` and data sits at `2000..2999`). By universal convention in x86, ARM, and Mano\'s architecture, a **memory stack grows downward** from high addresses toward low addresses so it expands away from the upward-growing heap/data segment. Assuming `SP` points to the current top occupied item:' },
        { t: 'formula', name: 'Downward-Growing Memory Stack Micro-Operations', html: 'PUSH: SP ← SP − d ;  M[SP] ← DR      |      POP: DR ← M[SP] ;  SP ← SP + d', vars: [
          ['SP', 'Stack Pointer holding address of current Top of Stack'],
          ['d', 'word size in addressable units (1 for word-addressable; 4 for 32-bit byte-addressable)'],
          ['DR', 'Data Register holding the item being pushed or popped']
        ] },
        { t: 'p', text: 'When the CPU executes `CALL SubAddr`, it automatically performs a `PUSH PC` (saving the **incremented** return address onto the stack) followed by `PC ← SubAddr`. When the subroutine finishes and executes `RET`, the CPU performs `POP PC` (restoring the saved return address from the stack into `PC`). Because each nested or recursive `CALL` pushes its own return address onto the LIFO stack, arbitrarily deep recursion unwinds cleanly in exact reverse order.' },
        { t: 'callout', kind: 'analogy', title: 'Cafeteria tray dispenser & bookmark stack', text: 'Think of `CALL`/`RET` with a stack like reading a textbook where you jump to an appendix (subroutine), and inside that appendix you jump to a glossary (nested call): you drop a bookmark onto a pile each time you jump (`PUSH PC`), and every time you finish a section you pick up the topmost bookmark (`POP PC`) to return to the exact line you left.' },
        { t: 'callout', kind: 'exam', title: 'PUSH decrements SP; POP increments SP!', text: 'In standard memory-stack questions, remember that the stack grows **downward** (from higher addresses to lower addresses): `PUSH` **decrements** `SP` first (`SP ← SP − d`), then writes `M[SP] ← DR`; `POP` reads `DR ← M[SP]` first, then **increments** `SP` (`SP ← SP + d`). Checking the final `SP` after balanced `PUSH`/`POP` and `CALL`/`RET` pairs must always return `SP` to its exact starting value.' },
        { t: 'example', n: '8.1', level: 2, title: 'Tracing SP and stack contents across PUSH, CALL, RET and POP', problem: 'A 32-bit byte-addressable CPU (each stack entry = 4 bytes) starts with `SP = 4000` (downward-growing memory stack). At byte address `1000`, it executes a 4-byte `PUSH R1`, followed at `1004` by a 4-byte `CALL SubA`. Inside `SubA`, it executes `PUSH R2`, `POP R2`, and `RET`. Back in main, it executes `POP R1`. Trace `SP` and the stack top at every step.', recognise: 'Downward memory stack with 4-byte entries (`d = 4`) → `PUSH`/`CALL` subtract 4 from `SP`; `POP`/`RET` add 4 to `SP`.', method: 'Track `SP` and the value stored at `M[SP]` after each instruction, noting that `CALL` at `1004` has `PC_{next} = 1004 + 4 = 1008`.', steps: [
          'Initial state: `SP = 4000`.',
          '`PUSH R1` (at `1000`): `SP ← 4000 − 4 = 3996`; `M[3996] ← R1`.',
          '`CALL SubA` (4-byte instruction at `1004`, so `PC_{next} = 1008`): `SP ← 3996 − 4 = 3992`; `M[3992] ← 1008` (return address); `PC ← SubA`.',
          '`PUSH R2` (inside `SubA`): `SP ← 3992 − 4 = 3988`; `M[3988] ← R2`.',
          '`POP R2`: `R2 ← M[3988]`; `SP ← 3988 + 4 = 3992`.',
          '`RET`: `PC ← M[3992] = 1008`; `SP ← 3992 + 4 = 3996`.',
          '`POP R1` (at `1008`): `R1 ← M[3996]`; `SP ← 3996 + 4 = 4000`.'
        ], answer: 'Minimum `SP` reached = `3988` (3 items = 12 bytes on stack); return address saved = `1008`; final `SP = 4000`.', verify: 'Three pushes (`PUSH R1`, `CALL`, `PUSH R2`) subtract `3 × 4 = 12` (`4000 → 3988`); three pops (`POP R2`, `RET`, `POP R1`) add `12` (`3988 → 4000`).' },
        { t: 'hinglish', text: '**Hinglish recap:** Instructions 4 types ke hote hain: **Data Transfer** (flags nahi badalte), **Arithmetic** (flags update karte hain; `CMP` sirf flags set karta hai), **Logical/Shift** (`AND` clear, `OR` set, `XOR` toggle, `ASR` sign bit bachata hai), aur **Control** (`JMP, CALL, RET`). **Memory Stack** neeche ki taraf badhta hai—`PUSH` pehle `SP` ghatata hai phir likhta hai; `POP` pehle padhta hai phir `SP` badhata hai!' }
      ]
    },
    {
      id: 't9',
      title: '9. I/O Transfer Modes — Programmed I/O, Interrupt-Driven I/O and DMA',
      level: 2,
      blocks: [
        { t: 'p', text: 'External peripherals—keyboards, printers, network cards, and hard disks—differ drastically from the CPU in **speed** (milliseconds vs nanoseconds), **data format** (serial vs parallel), and **electromechanical nature**. Therefore, peripherals never connect directly to the CPU\'s internal buses; each connects through an **I/O Interface (Controller)** containing a **Data Register**, a **Status Register** (with a `Ready`/`Busy` flag), and a **Control Register**. Before transferring data, the CPU addresses I/O registers using either **Memory-Mapped I/O** (I/O ports share the same address space as RAM, accessed with ordinary `LOAD`/`STORE` instructions, reducing usable RAM address range slightly) or **Isolated / I/O-Mapped I/O** (separate address space and dedicated `IN`/`OUT` instructions plus separate `IOR`/`IOW` control lines, keeping the full RAM address space intact).' },
        { t: 'table', title: 'Memory-Mapped I/O vs Isolated (I/O-Mapped) I/O', head: ['Feature', 'Memory-Mapped I/O', 'Isolated (I/O-Mapped) I/O'], rows: [
          ['Address space', 'Shared with main memory (RAM)', 'Separate dedicated I/O address space'],
          ['Instructions used', 'All memory instructions (`LOAD`, `STORE`, `ADD`)', 'Dedicated `IN` and `OUT` instructions only'],
          ['Control lines', 'Same `MEMR` / `MEMW` lines', 'Extra `IOR` / `IOW` (or `IO/M` pin) required'],
          ['Address decoding', 'Full address width decoded (more logic)', 'Shorter I/O port address (simpler decoding)'],
          ['Typical systems', 'ARM, MIPS, RISC-V, modern PCIe devices', 'Intel x86 port-mapped legacy I/O, 8085']
        ] },
        { t: 'h', text: '1. Programmed I/O (Polling) and 2. Interrupt-Driven I/O' },
        { t: 'p', text: 'In **Programmed I/O**, the CPU remains completely in charge of every step: it issues a command to the I/O module, then enters a tight **polling (busy-wait) loop**, repeatedly reading the device\'s Status Register until the `Ready` bit becomes `1`. Only then does the CPU read or write one word through its own registers. Programmed I/O needs the simplest hardware, but wastes huge fractions of CPU time spinning on slow peripherals.' },
        { t: 'p', text: 'In **Interrupt-Driven I/O**, the CPU issues the I/O command and immediately switches to useful computation. When the peripheral finally becomes ready, its interface asserts the **Interrupt Request (`INTR`)** line. At the end of the current instruction, the CPU pauses, saves its context (`PC` and `PSW`), jumps to the **Interrupt Service Routine (ISR)**, transfers the word between the I/O port and memory via CPU registers, and resumes the interrupted program. Busy-waiting disappears, **but** every single word still passes through the CPU and triggers interrupt save/restore overhead—which becomes prohibitive for high-speed block devices like disks or Gigabit Ethernet.' },
        { t: 'h', text: '3. Direct Memory Access (DMA)' },
        { t: 'p', text: '**Direct Memory Access (DMA)** solves the high-speed block transfer bottleneck by delegating bus control to a dedicated hardware unit called the **DMA Controller (DMAC)**. The CPU initializes just three DMAC registers: the **Address Register (AR)** (starting RAM address of the buffer), the **Word Count Register (WC)** (number of words/bytes to transfer), and the **Control/Status Register** (read vs write direction, mode, start bit). Once started, the CPU goes back to its own work while the DMAC transfers the entire block **directly between the I/O device and Main Memory** without passing a single data word through the CPU! Only when `WC` reaches `0` does the DMAC send **one** completion interrupt to the CPU.' },
        { t: 'svg', svg: dmaSvg, title: 'DMA Controller (DMAC) bus takeover handshake', caption: 'When the I/O device asserts DREQ, the DMAC requests the system bus via HOLD (BR); the CPU tristates its bus lines and replies HLDA (BG), allowing the DMAC to assert DACK and transfer words directly with RAM.' },
        { t: 'h', text: 'DMA Transfer Modes: Burst vs Cycle Stealing vs Transparent' },
        { t: 'list', items: [
          '**Burst Mode (Block Transfer Mode)**: Once the CPU grants `HLDA` (`BG`), the DMAC keeps control of the system bus uninterrupted until the **entire block** (`WC = 0`) finishes transferring. Yields the **fastest I/O transfer rate**, but **blocks the CPU** from accessing memory for the entire burst (dangerous for hard real-time interrupts).',
          '**Cycle Stealing Mode**: The DMAC acquires the bus, transfers **exactly one word** (stealing a single memory bus cycle), and immediately releases the bus back to the CPU. The CPU is never locked out for long—it simply runs slightly slower by the exact percentage of bus cycles stolen by DMA. This is the most widely used general-purpose DMA mode.',
          '**Transparent (Hidden) Mode**: The DMAC transfers data **only** during clock cycles when the CPU is performing internal ALU/register work and does not need the system bus. Causes **0% CPU slowdown**, but requires complex timing logic and yields the slowest I/O throughput.'
        ] },
        { t: 'table', title: 'Comparison of the Three I/O Transfer Modes', head: ['Property', 'Programmed I/O', 'Interrupt-Driven I/O', 'Direct Memory Access (DMA)'], rows: [
          ['Data path', 'I/O ↔ CPU ↔ RAM', 'I/O ↔ CPU ↔ RAM', 'I/O ↔ RAM directly (bypasses CPU)'],
          ['CPU busy-waiting?', 'Yes (continuous polling)', 'No', 'No'],
          ['CPU involvement', 'Every poll & every word', 'Every word (via ISR)', 'Setup at start + 1 interrupt at end'],
          ['Hardware cost', 'Lowest', 'Moderate (interrupt logic)', 'Highest (dedicated DMAC)'],
          ['Best suited for', 'Tiny embedded polling loops', 'Low/medium speed (keyboard, UART)', 'High-speed blocks (disk, NIC, GPU)']
        ] },
        { t: 'formula', name: 'DMA Cycle-Stealing CPU Bus Slowdown', html: 'Bus fraction stolen = (Data Rate ÷ Bytes per transfer) × Bus Cycle Time', vars: [
          ['Data Rate', 'I/O device transfer rate (bytes/second)'],
          ['Bytes per transfer', 'width of one DMA bus transfer (e.g., 4 bytes for 32-bit bus)'],
          ['Bus Cycle Time', 'duration of one memory bus cycle (seconds)']
        ] },
        { t: 'callout', kind: 'shortcut', title: 'Fastest way to compute DMA cycle-stealing overhead', text: 'Step 1: Find **transfers per second** = `Device Data Rate / Transfer Width`. Step 2: Multiply by **1 memory cycle time** to get seconds of bus time used per second. Step 3: Multiply by `100%`. Alternatively, `Slowdown % = (Device Data Rate / Peak Bus Bandwidth) × 100%`!' },
        { t: 'callout', kind: 'trap', title: 'Cycle stealing steals BUS cycles, not whole CPU instructions', text: 'Read units carefully: if a device transfers `4 MB/s` over a `4-byte` bus (`10^{6}` transfers/s) and a memory cycle is `50 ns`, the bus time stolen per second is `10^{6} × 50 ns = 0.05 s = 5%`—even if the CPU clock is 2 GHz. Never mix up CPU clock cycle time with memory bus cycle time unless the question explicitly equates them.' },
        { t: 'example', n: '9.1', level: 2, title: 'Programmed Polling vs Interrupt-Driven I/O CPU overhead', problem: 'A `100 MHz` CPU services a serial I/O device producing data at `10,000 bytes/s`. Servicing one interrupt takes `500` clock cycles. Alternatively, periodic polling takes `400` clock cycles per poll and must poll `20,000` times/s to avoid dropping bytes. Compare the percentage of CPU time spent under interrupt-driven I/O, periodic polling, and continuous busy-wait polling.', recognise: 'CPU clock rate + cycles per event × events/sec → fraction of CPU cycles consumed.', method: 'Compute cycles/second consumed in each scheme and divide by `100 × 10^{6}` cycles/second.', steps: [
          '**Interrupt-Driven I/O**: `10,000 B/s × 500 cycles/B = 5 × 10^{6} cycles/s`. CPU fraction = `(5 × 10^{6}) / (100 × 10^{6}) = 5%`.',
          '**Periodic Polling**: `20,000 polls/s × 400 cycles/poll = 8 × 10^{6} cycles/s`. CPU fraction = `(8 × 10^{6}) / (100 × 10^{6}) = 8%`.',
          '**Continuous Busy-Wait Polling**: CPU loops non-stop checking status between bytes → `100%` of CPU time is consumed.'
        ], answer: 'Interrupt-driven: `5%`; Periodic polling: `8%`; Continuous busy-wait: `100%`.', verify: 'At `100 MHz`, `1%` of CPU = `10^{6}` cycles/s; `5 × 10^{6}` is `5%` and `8 × 10^{6}` is `8%`.' },
        { t: 'example', n: '9.2', level: 3, title: 'DMA Cycle-Stealing CPU slowdown percentage', problem: 'A hard disk transfers data into main memory at `4 MB/s` (`4 × 10^{6}` bytes/s) using a 32-bit (`4-byte`) DMA controller in cycle-stealing mode. Each memory bus cycle takes `50 ns`. What percentage of the CPU\'s memory bus time is stolen by DMA?', recognise: 'DMA cycle stealing → compute transfers/sec × bus cycle time, or ratio of device rate to peak bus bandwidth.', method: 'Divide `4 MB/s` by `4 bytes/transfer`, multiply by `50 ns`, and convert to a percentage.', steps: [
          'DMA bus transfers per second = `(4 × 10^{6} B/s) / (4 B/transfer) = 1 × 10^{6} transfers/s`.',
          'Total memory bus time stolen per second = `10^{6} × 50 × 10^{−9} s = 0.05 s` (`50 ms` out of every `1,000 ms`).',
          'Percentage of bus time stolen = `0.05 × 100% = 5%`.'
        ], answer: '`5%` of the CPU\'s memory bus time is stolen by DMA.', verify: 'Shortcut check: Peak bus bandwidth = `4 B / 50 ns = 80 MB/s`; `4 MB/s ÷ 80 MB/s = 0.05 = 5%`.' },
        { t: 'example', n: '9.3', level: 3, title: 'DMA Burst Mode block duration and active CPU fraction', problem: 'A `16,000-byte` block is transferred from a high-speed device to RAM at `8 MB/s` (`8 × 10^{6}` bytes/s) using Burst Mode DMA. Programming the DMAC registers takes the CPU `2 µs`, and handling the completion ISR takes `1 µs`. (a) For how long is the CPU blocked from the system bus during the burst? (b) What percentage of the total transfer time does the CPU actively spend managing the transfer?', recognise: 'Burst DMA → CPU is blocked for the entire data-transfer duration `Size / Rate`, but only actively executes setup + ISR.', method: 'Compute burst time `T_{burst} = Size / Rate`, total time `T_{total} = Setup + T_{burst} + ISR`, and active CPU fraction.', steps: [
          'Burst transfer duration (CPU blocked from bus): `T_{burst} = 16,000 B / (8 × 10^{6} B/s) = 0.002 s = 2 ms = 2,000 µs`.',
          'Total elapsed time = `2 µs (setup) + 2,000 µs (burst) + 1 µs (ISR) = 2,003 µs`.',
          'Active CPU execution time = `2 µs + 1 µs = 3 µs`.',
          'Active CPU percentage = `(3 / 2,003) × 100% ≈ 0.15%`.'
        ], answer: 'CPU blocked from bus for `2 ms` (`2,000 µs`); active CPU work is only `3 µs` (`≈ 0.15%` of total time).', verify: 'Even though the CPU barely executes any instructions (`3 µs`), Burst Mode locks the bus for `2,000 µs`—which is why Cycle Stealing is preferred when real-time responsiveness matters.' },
        { t: 'hinglish', text: '**Hinglish recap:** **Programmed I/O** mein CPU baar-baar status check (polling) karta hai aur time waste hota hai. **Interrupt-Driven I/O** mein device ready hone par `INTR` bhejta hai, par har word CPU ke through hi jaata hai. **DMA** mein **DMAC** (`HOLD`/`HLDA` handshake se) bus lekar seedha I/O ↔ RAM block transfer karta hai—**Burst mode** poora block ek saath bhejta hai (CPU blocked), jabki **Cycle Stealing** ek-ek word chura kar bus wapas karta hai (CPU bas thoda slow hota hai).' }
      ]
    },
    {
      id: 't10',
      title: '10. Interrupts, I/O Processors, System Bus and Bus Arbitration',
      level: 3,
      blocks: [
        { t: 'p', text: 'In a real computer, dozens of peripherals—disk controllers, timers, USB hubs, network interfaces—compete simultaneously for both **CPU attention (interrupts)** and **access to the shared System Bus (bus arbitration)**. Mastering the taxonomy of interrupts, the role of dedicated I/O Processors, and the four classic bus arbitration schemes completes COA.4.' },
        { t: 'h', text: 'Interrupt Classification and Priority Resolution' },
        { t: 'list', items: [
          '**Hardware vs Software Interrupts**: **Hardware interrupts** are triggered asynchronously by external electrical signals on CPU pins (`INTR`, `NMI`) from devices like keyboards, timers, or disks. **Software interrupts** (and **traps/exceptions**) are triggered synchronously by executing an instruction—either intentionally (`INT 21h`, `SYSCALL` to request OS kernel services) or due to an error condition (divide-by-zero, invalid opcode, page fault).',
          '**Maskable vs Non-Maskable Interrupts (NMI)**: A **maskable interrupt** (`INTR`) can be temporarily disabled or ignored by the CPU by clearing the Interrupt Enable (`IE`) flag in the PSW (for example, while inside a critical kernel section). A **Non-Maskable Interrupt (`NMI`)** **cannot** be disabled by software—it is reserved for urgent catastrophic events such as imminent power failure, hardware memory parity errors, or watchdog timers, and carries the highest hardware priority.',
          '**Vectored vs Non-Vectored Interrupts**: In a **vectored interrupt**, the interrupting device (or hardware priority logic) supplies an explicit **interrupt vector** (an index into the **Interrupt Vector Table, IVT** in memory) that directly points to its exact ISR address—fast identification with zero polling. In a **non-vectored interrupt**, all devices jump to a single fixed common handler address, which must then poll each device\'s status register in software to discover who caused the interrupt.'
        ] },
        { t: 'p', text: 'When multiple devices assert `INTR` at the same instant, **priority interrupt hardware** decides who gets serviced first. **Software polling** is cheap but slow. **Hardware Daisy-Chaining** connects all devices in series through Priority-In (`PI`) and Priority-Out (`PO`) pins: the CPU sends Interrupt Acknowledge (`INTA`) to Device 1; if Device 1 requested the interrupt it blocks `PO` and places its vector on the data bus; otherwise it passes `PO = 1` down the chain to Device 2. The device **physically closest to the CPU has the highest priority**, which is cheap (one wire) but causes **propagation delay** and can **starve** low-priority devices at the tail. **Parallel Priority Interrupt** eliminates daisy delay by feeding all request lines into a **Priority Encoder** gated by a software-configurable **Mask Register**.' },
        { t: 'h', text: 'I/O Processors (IOP / Channels)' },
        { t: 'p', text: 'A DMA controller handles simple fixed-block transfers, but mainframe and high-end server systems go one step further with an **I/O Processor (IOP)** (called a **Channel** in IBM architecture). An IOP is a specialized processor with its own instruction set capable of fetching and executing **channel programs** stored in main memory—handling code conversion, error recovery, scatter-gather transfers, and multiple peripherals completely autonomously. The main CPU simply prepares a command block in RAM and signals the IOP once.' },
        { t: 'h', text: 'The System Bus and Bus Arbitration Schemes' },
        { t: 'p', text: 'The **System Bus** interconnects the CPU, Main Memory, and I/O modules through three functional line groups: (1) the **Address Bus** (**unidirectional** from the current bus master to memory/I/O; `k` lines address `2^{k}` locations), (2) the **Data Bus** (**bidirectional**, carrying data and instructions; its width determines bytes transferred per bus cycle), and (3) the **Control Bus** (timing and command lines such as `MEMR`, `MEMW`, `IOR`, `IOW`, `CLK`, `RESET`, `INTR`, `INTA`, `BR/HOLD`, `BG/HLDA`).' },
        { t: 'p', text: 'Because only **one bus master** (either the CPU, a DMAC, or an IOP) can drive the Address and Control buses at any instant without electrical short-circuits, **Bus Arbitration** resolves simultaneous bus requests. Arbitration is either **Centralized** (a single hardware Bus Arbiter grants access) or **Distributed** (all masters cooperate without a central arbiter):' },
        { t: 'table', title: 'Comparison of the Four Bus Arbitration Schemes', head: ['Arbitration Scheme', 'Type', 'Control Lines Needed', 'Priority & Speed', 'Main Drawback'], rows: [
          ['Daisy-Chaining', 'Centralized', '3 shared lines (`BR`, `BG` chain, `BBSY`)', 'Fixed (closest to arbiter = highest); slow propagation', 'Starvation of distant devices; single device failure breaks chain'],
          ['Polling', 'Centralized', '`BR`, `BBSY` + `⌈log_{2}(n)⌉` poll ID lines', 'Programmable/rotating priority; moderate speed', 'Poll count grows with `n`; bus idle during polling'],
          ['Independent Requesting', 'Centralized', '`n` separate `BR_{i}` + `n` separate `BG_{i}` pairs', 'Fastest (1 step); fully flexible priority', 'Highest hardware/pin cost (`2n` wires to arbiter)'],
          ['Distributed (Self-Selection)', 'Distributed', 'Shared wired-OR ID lines + `BBSY`', 'Highest ID wins in parallel; no central SPOF', 'More complex arbitration logic inside every master']
        ] },
        { t: 'callout', kind: 'trap', title: 'Address Bus is UNIDIRECTIONAL; Data Bus is BIDIRECTIONAL', text: 'A perennial one-mark exam question asks about bus directionality: the **Address Bus** is **unidirectional** (always flows *out* of the active bus master—CPU or DMAC—toward memory/I/O), whereas the **Data Bus** is **bidirectional** (reads flow into CPU, writes flow out of CPU). The **Control Bus** as a group contains both outgoing command lines (`MEMR`, `MEMW`) and incoming status lines (`INTR`, `READY`).' },
        { t: 'example', n: '10.1', level: 2, title: 'Bus Arbitration poll lines, Address Bus capacity and Data Bus throughput', problem: 'A byte-addressable computer system has `16` DMA/IOP bus masters managed by **centralized polling arbitration**, a `28-bit` address bus, and a `64-bit` data bus. Determine: (a) the minimum number of poll-count lines required by the arbiter, (b) the maximum directly addressable RAM in MiB, and (c) how many bytes move in one bus cycle.', recognise: 'Polling lines = `⌈log_{2}(n)⌉`; Addressable RAM = `2^{k}` bytes; Bytes/cycle = `Data width / 8`.', method: 'Evaluate each of the three bus formulas independently.', steps: [
          '(a) For `n = 16` bus masters, centralized polling needs `⌈log_{2}(16)⌉ = 4` poll-count lines (encoding IDs `0000` through `1111`).',
          '(b) A `28-bit` address bus addresses `2^{28}` bytes = `2^{8} × 2^{20}` bytes = `256 MiB` of RAM.',
          '(c) A `64-bit` data bus transfers `64 / 8 = 8 bytes` per bus cycle.'
        ], answer: '(a) `4` poll lines; (b) `256 MiB` max RAM; (c) `8 bytes` per bus cycle.', verify: 'By contrast, independent requesting for 16 masters would require `2 × 16 = 32` dedicated `BR_{i}/BG_{i}` wires, whereas daisy-chaining uses just 3 shared lines (`BR, BG, BBSY`).' },
        { t: 'hinglish', text: '**Hinglish recap:** **NMI** disable nahi ho sakta (sabse high priority); **Vectored interrupt** seedha IVT se ISR address deta hai (tez). **System Bus** ke 3 hisse: Address Bus (unidirectional), Data Bus (bidirectional), Control Bus. **Bus Arbitration** mein **Daisy-Chaining** sabse sasta par fixed-priority/starvation wala hai, **Polling** mein `⌈log_{2}(n)⌉` lines lagti hain, **Independent Requesting** sabse tez par sabse mehenga (`2n` lines), aur **Distributed** mein koi central arbiter nahi hota!' }
      ]
    },
    {
      id: 't11',
      title: '11. Exam Facts, Classic COA Traps and Revision Strategy',
      level: 3,
      blocks: [
        { t: 'p', text: 'Questions from **COA.1, COA.2, and COA.4** in STET Paper II and BPSC TRE Computer Science follow remarkably consistent patterns. Half of the marks come from sharp architectural distinctions (Von Neumann vs Harvard, Hardwired vs Microprogrammed, RISC vs CISC, Memory-Mapped vs Isolated I/O, Vectored vs Non-Vectored interrupts, Daisy-Chain vs Independent bus arbitration), and the other half come from short, high-scoring numericals (register sizing, status flags, expanding opcodes, effective addresses, and DMA cycle stealing). Below is your consolidated exam-day checklist.' },
        { t: 'table', title: 'High-Yield COA.1 + COA.2 + COA.4 Exam Facts at a Glance', head: ['Topic Area', 'Exact Fact Tested in Exams'], rows: [
          ['Von Neumann vs Harvard', 'Stored-program concept (EDVAC); Von Neumann bottleneck = shared code/data bus; L1 split I/D-cache = Modified Harvard'],
          ['CPU Registers', '`MAR` = `⌈log_{2}(N)⌉` bits; `MDR` = word size; `PC` = next instruction; `IR` = current instruction; `V = C_{in} XOR C_{out}` at MSB'],
          ['Instruction Cycle', 'Fetch: `MAR ← PC`, then `MDR ← M[MAR]` & `PC ← PC + k` in parallel, then `IR ← MDR`; Interrupt checked AFTER Execute'],
          ['Control Unit & ISA', 'Hardwired = fast FSM (RISC); Microprogrammed = Control Memory ROM (CISC); Horizontal = wide/parallel; Vertical = narrow/decoded'],
          ['Instruction Formats', '3-addr (shortest code, widest bit-word); 1-addr (implicit AC); 0-addr (implicit Stack / Postfix); Expanding opcode = `remaining × 2^{a}`'],
          ['Addressing Modes', 'Immediate (0 mem refs, constants); Direct (1); Indirect (2, pointers); Indexed (arrays); Base-Reg (relocation); PC-Rel (`PC_{next} + D`, PIC)'],
          ['Stack & I/O', 'Memory stack grows downward (`PUSH`: `SP--` then write; `POP`: read then `SP++`); DMA bypasses CPU via `HOLD`/`HLDA`'],
          ['Interrupts & Bus', 'NMI cannot be masked; Daisy-chain gives highest priority to device closest to CPU; Address bus unidirectional, Data bus bidirectional']
        ] },
        { t: 'h', text: 'The Seven Classic COA Exam Traps (And How to Beat Them)' },
        { t: 'list', items: [
          '**Trap 1 — Expanding Opcode Multiplication**: Never multiply the *total* opcode slots by `2^{a}`; always **subtract** the opcodes already assigned at the current level first (`free = total − used`), then multiply `free × 2^{a}`.',
          '**Trap 2 — PC-Relative Effective Address**: Always add the instruction\'s own length `L` to its starting address *first* (`PC_{next} = X + L`), then add the signed displacement (`EA = PC_{next} + D`). Forgetting `+ L` is the #1 distractor.',
          '**Trap 3 — Carry (`C`) vs Overflow (`V`)**: `C` checks **unsigned** overflow (`C_{out}` of MSB); `V` checks **signed 2\'s complement** overflow (`C_{in} XOR C_{out}` of MSB). They are independent bits.',
          '**Trap 4 — Autoincrement vs Autodecrement**: Autoincrement `(R)+` is **post-increment** (use `Reg[R]`, then add `d`); Autodecrement `-(R)` is **pre-decrement** (subtract `d`, then use new `Reg[R]`).',
          '**Trap 5 — Cycle Stealing vs Burst DMA**: Burst mode gives maximum I/O speed but **blocks the CPU** for the whole block; Cycle Stealing gives only a small percentage CPU slowdown (`(Data Rate / Transfer Width) × T_{bus}`).',
          '**Trap 6 — Memory-Mapped vs Isolated I/O**: Memory-Mapped I/O uses ordinary `LOAD`/`STORE` instructions and reduces usable RAM space; Isolated I/O requires dedicated `IN`/`OUT` instructions and keeps full RAM space.',
          '**Trap 7 — Daisy-Chain Priority Order**: Both in Interrupt Daisy-Chaining and Bus Arbitration Daisy-Chaining, the device **electrically closest to the CPU/arbiter** has the **highest priority**, and distant devices can suffer **starvation**.'
        ] },
        { t: 'callout', kind: 'recognise', title: '3-second question-to-formula matcher', text: 'See **"expanding opcode / max 0-address instructions"** → use `n_{2}·2^{2a} + n_{1}·2^{a} + n_{0} ≤ 2^{L}`. See **"branch at X, length L, offset D"** → `EA = (X + L) + D`. See **"DMA steals cycles / slowdown %"** → `(Rate / Width) × T_{bus} × 100%`. See **"control signals in mutually exclusive groups"** → sum of `⌈log_{2}(n_{i} + 1)⌉` (with NOP).' },
        { t: 'example', n: '11.1', level: 3, title: 'Integrated exam problem: PC-Relative Branch + Interrupt Return Address', problem: 'A 16-bit byte-addressable CPU executes a 2-byte conditional branch instruction `BEQ` located at hex address `0x0400` (`1024` decimal) with a signed PC-relative offset of `+14` (`+0x0E`). Halfway through the Execute phase of `BEQ`, a maskable hardware interrupt (`INTR`) arrives while `IE = 1`, and the branch condition evaluates to TRUE (branch taken). (a) What is the branch target address? (b) What exact return address is pushed onto the stack when the CPU enters the Interrupt cycle?', recognise: 'Combines Fetch PC-increment, PC-Relative EA, and Interrupt-cycle timing (interrupt serviced AFTER Execute finishes).', method: 'Compute `PC_{next} = 0x0400 + 2`, add `+14` for the taken branch target (which overwrites `PC`), then note that the Interrupt cycle saves the updated `PC`.', steps: [
          'During Fetch of the 2-byte `BEQ` at `0x0400`: `PC_{next} = 0x0400 + 2 = 0x0402` (`1026` decimal).',
          '(a) Since the branch is taken, Execute computes `EA = PC_{next} + Offset = 0x0402 + 0x000E = 0x0410` (`1026 + 14 = 1040` decimal) and loads `PC ← 0x0410`.',
          '(b) The CPU **never** aborts an instruction mid-execution for a normal `INTR`. It finishes `BEQ` (so `PC` is now `0x0410`), then enters the Interrupt cycle and pushes the current `PC` = `0x0410` onto the stack before jumping to the ISR.'
        ], answer: '(a) Branch target = `0x0410` (`1040` decimal); (b) Return address pushed = `0x0410`.', verify: 'When `IRET` pops `0x0410` back into `PC`, execution resumes seamlessly at the taken branch target without re-executing `BEQ` or losing the branch!' },
        { t: 'steps', title: '15-Minute Final Revision Strategy Before Exam Day', items: [
          '**Minutes 1–5 (Comparison Tables)**: Scan the four comparison tables in this chapter—Von Neumann vs Harvard, Hardwired vs Microprogrammed (plus Horizontal vs Vertical), RISC vs CISC, and Programmed vs Interrupt vs DMA (plus Bus Arbitration).',
          '**Minutes 6–10 (Four Must-Practice Numericals)**: Re-solve one Expanding Opcode (`Example 6.3`), one Multi-Mode EA lookup (`Example 7.1`), one Signed Flag check (`Example 2.2`), and one DMA Cycle-Stealing slowdown (`Example 9.2`) without peeking.',
          '**Minutes 11–15 (Flashcards & Trap Audit)**: Run through all 18 flashcards at the end of this chapter, pausing on any card that takes more than 5 seconds to recall.'
        ] },
        { t: 'hinglish', text: '**Hinglish recap:** Exam mein full marks laane ka formula simple hai: 4 comparison tables rat lo, 4 numerical patterns (Expanding Opcode, PC-Relative EA with `PC_{next}`, `C` vs `V` flag, aur DMA Cycle-Stealing `%`) haath se solve karke dekho, aur 7 classic traps ko bilkul mat bhoolna!' }
      ]
    }
  ],
  summary: {
    points: [
      'Von Neumann architecture stores instructions and data in one unified memory over a single shared bus (causing the Von Neumann bottleneck); Harvard separates instruction and data memories and buses for parallel access, and modern CPUs use Modified Harvard (split L1 I-cache/D-cache, unified RAM).',
      'Essential CPU registers: PC (next instruction address), IR (current instruction), MAR (address bus width `⌈log_{2}(N)⌉`), MDR/MBR (data bus / word width), AC (implicit ALU register), GPRs, SP (stack top), and the Status/Flag register (`C` unsigned overflow, `Z` zero, `S` sign, `V = C_{in} XOR C_{out}` signed overflow, `P` even parity).',
      'The Instruction Cycle consists of Fetch (`MAR ← PC`; `MDR ← M[MAR]` & `PC ← PC + k`; `IR ← MDR`), Decode, optional Indirect (`I = 1`), Execute, and optional Interrupt (only after Execute finishes when `IE = 1` and `INTR` is pending).',
      'Hardwired Control Units use fixed FSM logic (fastest, rigid, ideal for RISC); Microprogrammed Control Units store microroutines in Control Memory (flexible, slower, ideal for CISC), with Horizontal microinstructions being wide/parallel and Vertical microinstructions being narrow/encoded.',
      'RISC emphasizes fixed-length instructions, strict Load–Store memory access, many GPRs, few addressing modes, and CPI ≈ 1 via pipelining; CISC emphasizes variable-length complex instructions, memory-to-memory ops, high code density, and microcoded control.',
      'Instruction formats trade bit-width against program length: 3-address (fewest instructions, widest word) → 2-address → 1-address (implicit AC) → 0-address (implicit Stack / Postfix). Expanding opcodes multiply *unused* prefixes at each level by `2^{a}`.',
      'Ten core addressing modes map instruction fields to Effective Addresses: Immediate (0 mem refs), Direct (`A`), Indirect (`M[A]`, 2 mem refs), Register (0), Register Indirect (`Reg[R]`), Indexed (`A + IX`), Base-Register (`BR + D`), PC-Relative (`PC_{next} + Offset`), Autoincrement (post-inc), and Autodecrement (pre-dec).',
      'Downward-growing memory stacks decrement `SP` before writing on `PUSH`/`CALL` and read before incrementing `SP` on `POP`/`RET`.',
      'I/O transfer evolves from Programmed I/O (CPU polling) to Interrupt-Driven I/O (no busy-wait, CPU moves each word) to DMA (DMAC takes bus via `HOLD`/`HLDA` for direct I/O ↔ RAM block transfer in Burst, Cycle-Stealing, or Transparent mode).',
      'Interrupts are classified as Hardware vs Software, Maskable (`INTR`) vs Non-Maskable (`NMI`), and Vectored vs Non-Vectored; System Bus arbitration uses Centralized Daisy-Chaining, Polling (`⌈log_{2}(n)⌉` lines), Independent Requesting (`2n` lines), or Distributed self-selection.'
    ],
    terms: [
      ['Stored-Program Concept', 'Principle (EDVAC / Von Neumann) of storing binary instructions and data together in the same read/write main memory.'],
      ['Von Neumann Bottleneck', 'Throughput limit caused by instructions and data sharing a single memory bus, preventing simultaneous fetch and data access.'],
      ['Program Counter (PC)', 'CPU register holding the memory address of the next instruction to be fetched; incremented during the Fetch cycle.'],
      ['MAR / MDR', 'Memory Address Register (drives the address bus) and Memory Data/Buffer Register (buffers words to/from the data bus).'],
      ['Overflow Flag (V)', 'Status flag set (`V = C_{in} XOR C_{out}` of MSB) when a signed 2\'s complement result exceeds the representable range.'],
      ['Micro-operation (RTL)', 'Elementary single-clock-cycle transfer between registers, such as `MAR ← PC` or `IR ← MDR`.'],
      ['Horizontal vs Vertical Microcode', 'Horizontal uses 1 unencoded bit per control signal (wide, parallel, fast); Vertical encodes mutually exclusive groups (narrow, needs decoders).'],
      ['Load–Store Architecture', 'RISC design rule under which only `LOAD` and `STORE` instructions access main memory; all ALU ops use registers only.'],
      ['Expanding Opcode', 'Encoding scheme that borrows unused opcode prefixes and operand address bits to support variable-length opcodes inside fixed-length instructions.'],
      ['Effective Address (EA)', 'Final memory address of an operand computed from an instruction\'s address field according to its addressing mode.'],
      ['Direct Memory Access (DMA)', 'I/O technique in which a DMA Controller transfers data blocks directly between a peripheral and RAM by taking bus control via `HOLD`/`HLDA`.'],
      ['Cycle Stealing', 'DMA transfer mode that steals one memory bus cycle per word and immediately returns the bus to the CPU, causing a small CPU slowdown.'],
      ['Non-Maskable Interrupt (NMI)', 'Highest-priority hardware interrupt (e.g., power failure) that cannot be disabled by clearing the Interrupt Enable (`IE`) flag.'],
      ['Bus Arbitration', 'Hardware mechanism (centralized daisy-chain, polling, independent requesting, or distributed) that selects one bus master at a time.']
    ],
    mistakes: [
      'Computing PC-Relative Effective Address as `Current_Address + Offset` instead of `(Current_Address + Instruction_Length) + Offset`.',
      'Multiplying *all* opcode slots by `2^{a}` in expanding-opcode problems instead of subtracting used opcodes *first* (`(total − used) × 2^{a}`).',
      'Confusing Carry Flag `C` (unsigned overflow) with Overflow Flag `V` (signed 2\'s complement overflow, `C_{in} XOR C_{out}`).',
      'Reversing Autoincrement (post-increment: use `R`, then `R ← R + d`) and Autodecrement (pre-decrement: `R ← R − d`, then use `R`).',
      'Assuming a downward-growing memory stack increments `SP` on `PUSH` (in reality `PUSH` decrements `SP`, and `POP` increments `SP`).',
      'Claiming the Address Bus is bidirectional (it is unidirectional from the active bus master; only the Data Bus is bidirectional).'
    ]
  },
  formulaSheet: [
    ['MAR / PC minimum width', 'bits = ⌈log₂(Number of addressable memory units)⌉'],
    ['Signed Overflow Flag (V)', 'V = C_in(MSB) XOR C_out(MSB)'],
    ['Vertical microcode field width (with NOP)', 'Bits = Σ ⌈log₂(n_i + 1)⌉ across mutually exclusive groups'],
    ['CPU Execution Time (Iron Law)', 'T_exec = (IC × CPI) / f = IC × CPI × T_clk'],
    ['Expanding Opcode conservation', 'n₂ · 2^(2a) + n₁ · 2^(a) + n₀ ≤ 2^L'],
    ['Indexed / Base-Register EA', 'EA = A + Reg[IX]   |   EA = Reg[BR] + D'],
    ['PC-Relative Effective Address', 'EA = PC_next + Signed_Offset = (X + L) + Offset'],
    ['Memory Stack PUSH / POP (downward)', 'PUSH: SP ← SP − d, M[SP] ← DR  |  POP: DR ← M[SP], SP ← SP + d'],
    ['DMA Cycle-Stealing bus slowdown', 'Slowdown = (Data Rate ÷ Transfer Width) × T_bus = Data Rate ÷ Peak Bus BW'],
    ['Centralized Polling arbitration lines', 'Poll lines = ⌈log₂(n)⌉  (Independent Requesting = 2n lines)']
  ],
  exam: {
    focus: [
      'Direct conceptual MCQs on Von Neumann vs Harvard, Hardwired vs Microprogrammed (Horizontal vs Vertical), RISC vs CISC, and Memory-Mapped vs Isolated I/O.',
      'Register sizing (`MAR`, `MDR`, `PC`, `IR`) and 8-bit 2\'s complement flag evaluation (`C`, `Z`, `S`, `V`, `P`).',
      'Instruction Cycle RTL micro-operations (especially which micro-ops can run in parallel and when `PC` increments).',
      '0-, 1-, 2-, and 3-address expression evaluation (`X = (A + B) * (C + D)`) and Expanding Opcode numericals.',
      'Effective Address (EA) lookups across all 10 addressing modes—especially Indirect (2 memory refs), Indexed vs Base-Register, PC-Relative (incremented `PC`), and Autoincrement/Autodecrement.',
      'DMA modes (Burst vs Cycle Stealing vs Transparent), DMA cycle-stealing CPU slowdown `%`, Interrupt taxonomy (NMI, Vectored, Daisy-Chaining), and Bus Arbitration schemes.'
    ],
    note: 'No official STET/TRE PYQ texts are included because verified papers with official keys are not in the repository; all practice items below are AI-generated (labelled).'
  },
  sources: [
    { label: 'M. Morris Mano, Computer System Architecture, 3rd ed. (Chapters 5, 7, 8, 11)' },
    { label: 'William Stallings, Computer Organization and Architecture, 10th ed. (Chapters 3, 7, 12, 13, 15, 17)' },
    { label: 'Carl Hamacher, Zvonko Vranesic & Safwat Zaky, Computer Organization, 5th ed. (Chapters 1, 2, 4, 7)' },
    { label: 'David A. Patterson & John L. Hennessy, Computer Organization and Design (Chapters 1, 2)' }
  ],
  practice: [
    { id: 'p1', type: 'mcq', difficulty: 'E', q: 'The architectural limitation caused by instructions and data sharing a single memory bus is known as the:', options: ['Harvard bottleneck', 'Von Neumann bottleneck', 'Amdahl bottleneck', 'Flynn bottleneck'], answer: 1, explain: 'In Von Neumann architecture, a single shared bus forces instruction fetches and data accesses to take turns—creating the Von Neumann bottleneck.', label: 'AI-generated practice' },
    { id: 'p2', type: 'mcq', difficulty: 'E', q: 'Which architecture uses physically separate memories and separate buses for instructions and data?', options: ['Von Neumann architecture', 'Harvard architecture', 'Stack architecture', 'Accumulator architecture'], answer: 1, explain: 'Harvard architecture separates Instruction Memory and Data Memory with independent buses, allowing parallel instruction fetch and data access.', label: 'AI-generated practice' },
    { id: 'p3', type: 'mcq', difficulty: 'M', q: 'Modern general-purpose CPUs have a unified main RAM outside the chip but split L1 Instruction and L1 Data caches inside. This design is called:', options: ['Pure Von Neumann', 'Pure Harvard', 'Modified Harvard', 'SIMD Array'], answer: 2, explain: 'Modified Harvard combines Von Neumann unified main memory with Harvard split L1 I-cache and D-cache.', label: 'AI-generated practice' },
    { id: 'p4', type: 'mcq', difficulty: 'M', q: 'A byte-addressable computer has 128 MiB of main memory and a 32-bit word size. What is the minimum bit width of the Memory Address Register (MAR)?', options: ['24 bits', '26 bits', '27 bits', '32 bits'], answer: 2, explain: '128 MiB = 2^{7} × 2^{20} = 2^{27} bytes, so MAR requires 27 address bits.', label: 'AI-generated practice' },
    { id: 'p5', type: 'mcq', difficulty: 'E', q: 'Which CPU register holds the binary code of the instruction currently being decoded and executed?', options: ['Program Counter (PC)', 'Instruction Register (IR)', 'Memory Address Register (MAR)', 'Stack Pointer (SP)'], answer: 1, explain: 'PC holds the address of the next instruction; IR holds the actual currently executing instruction.', label: 'AI-generated practice' },
    { id: 'p6', type: 'mcq', difficulty: 'H', q: 'An 8-bit CPU adds two signed 2\'s complement numbers `0111 0000` (+112) and `0011 0000` (+48). Which pair of Carry (`C`) and Overflow (`V`) flags is produced?', options: ['C = 0, V = 0', 'C = 1, V = 0', 'C = 0, V = 1', 'C = 1, V = 1'], answer: 2, explain: 'Sum = `1010 0000` (160 unsigned, −96 signed). Carry out `C_{out} = 0`, carry into MSB `C_{in} = 1`, so `C = 0` and `V = 1 XOR 0 = 1`.', label: 'AI-generated practice' },
    { id: 'p7', type: 'mcq', difficulty: 'E', q: 'In a status/flag register, the Zero flag (`Z`) is set to `1` when:', options: ['The ALU result is non-zero', 'The ALU result is exactly zero', 'A carry out of MSB occurs', 'The MSB of the result is 1'], answer: 1, explain: 'Z = 1 indicates that every bit of the ALU result is zero.', label: 'AI-generated practice' },
    { id: 'p8', type: 'mcq', difficulty: 'E', q: 'What is the correct sequence of micro-operations during the Fetch cycle?', options: ['IR ← MDR; MAR ← PC; MDR ← M[MAR]', 'MAR ← PC; MDR ← M[MAR] & PC ← PC+1; IR ← MDR', 'PC ← PC+1; MAR ← IR; MDR ← M[MAR]', 'MDR ← PC; MAR ← MDR; IR ← M[MAR]'], answer: 1, explain: 'First load MAR from PC, then read M[MAR] into MDR while incrementing PC, and finally transfer MDR to IR.', label: 'AI-generated practice' },
    { id: 'p9', type: 'mcq', difficulty: 'M', q: 'During the Instruction Cycle, when does the CPU normally check and enter the Interrupt cycle?', options: ['Before Fetch begins', 'Between Fetch and Decode', 'Immediately after Execute completes', 'Only during an Indirect cycle'], answer: 2, explain: 'The CPU finishes executing the current instruction before checking whether an enabled interrupt is pending.', label: 'AI-generated practice' },
    { id: 'p10', type: 'mcq', difficulty: 'E', q: 'An Indirect sub-cycle is entered between Decode and Execute when:', options: ['The instruction uses immediate addressing', 'The indirect addressing bit `I = 1`', 'An NMI interrupt arrives', 'The Zero flag is set'], answer: 1, explain: 'When I = 1, the instruction\'s address field is a pointer in memory, requiring an Indirect cycle to fetch the true Effective Address.', label: 'AI-generated practice' },
    { id: 'p11', type: 'mcq', difficulty: 'E', q: 'Which statement accurately compares Hardwired and Microprogrammed Control Units?', options: ['Microprogrammed CU is faster than Hardwired CU', 'Hardwired CU stores microinstructions in Control Memory ROM', 'Hardwired CU is faster but less flexible; Microprogrammed CU is slower but easier to modify', 'Hardwired CU is preferred for complex CISC instruction sets'], answer: 2, explain: 'Hardwired CU uses fixed FSM gates (fast, rigid, suited to RISC); Microprogrammed CU reads Control Memory (slower, flexible, suited to CISC).', label: 'AI-generated practice' },
    { id: 'p12', type: 'mcq', difficulty: 'H', q: 'A CPU has 5 mutually exclusive control-signal groups containing 7, 15, 3, 15, and 7 signals. Each group also requires a "no-operation" state. What is the minimum control-field width in vertical microprogramming?', options: ['14 bits', '16 bits', '20 bits', '47 bits'], answer: 1, explain: 'Adding 1 NOP state per group gives 8, 16, 4, 16, 8 states → `3 + 4 + 2 + 4 + 3 = 16 bits`.', label: 'AI-generated practice' },
    { id: 'p13', type: 'mcq', difficulty: 'M', q: 'Compared to Vertical microprogramming, Horizontal microprogramming offers:', options: ['Shorter control words and more external decoders', 'Wider control words, higher parallelism, and no external decoder delay', 'Smaller Control Memory and slower execution', 'Only one control signal active per clock cycle'], answer: 1, explain: 'Horizontal microinstructions assign 1 unencoded bit per control signal, giving wide words, high parallelism, and faster execution without decoder delay.', label: 'AI-generated practice' },
    { id: 'p14', type: 'mcq', difficulty: 'E', q: 'Which of the following is a defining characteristic of a RISC (Load–Store) architecture?', options: ['Variable-length instructions from 1 to 15 bytes', 'Memory-to-memory arithmetic instructions', 'Only LOAD and STORE instructions access main memory', 'Very small number of general-purpose registers (2–4)'], answer: 2, explain: 'RISC enforces a Load–Store model where only LOAD and STORE touch RAM and all ALU operations use registers.', label: 'AI-generated practice' },
    { id: 'p15', type: 'mcq', difficulty: 'M', q: 'A program executes 500 instructions with an average CPI of 2.0 on a 1 GHz processor. What is its CPU execution time?', options: ['0.25 µs', '0.50 µs', '1.00 µs', '2.00 µs'], answer: 2, explain: 'T = (IC × CPI) / f = (500 × 2.0) / (1 × 10^{9}) = 1000 ns = 1.00 µs.', label: 'AI-generated practice' },
    { id: 'p16', type: 'mcq', difficulty: 'E', q: 'Which instruction format uses an implicit Stack and Reverse Polish Notation (Postfix) for arithmetic operations?', options: ['Three-address format', 'Two-address format', 'One-address format', 'Zero-address format'], answer: 3, explain: 'Zero-address instructions (`ADD`, `MUL`) implicitly pop operands from the top of the stack and push the result back.', label: 'AI-generated practice' },
    { id: 'p17', type: 'mcq', difficulty: 'M', q: 'In a one-address (accumulator-based) CPU, how many instructions are typically required to evaluate `X = (A + B) * (C + D)` without altering A, B, C, or D?', options: ['3 instructions', '5 instructions', '7 instructions', '10 instructions'], answer: 2, explain: 'LOAD A; ADD B; STORE T; LOAD C; ADD D; MUL T; STORE X → 7 instructions.', label: 'AI-generated practice' },
    { id: 'p18', type: 'mcq', difficulty: 'M', q: 'A 16-bit fixed-length instruction supports 32 opcodes, 1 register operand (out of 16 registers), and 1 direct memory address. What is the maximum directly addressable memory (in words)?', options: ['64 words', '128 words', '256 words', '512 words'], answer: 1, explain: 'Opcode = 5 bits (`log_{2} 32`), Register = 4 bits (`log_{2} 16`), Address = `16 − 5 − 4 = 7 bits` → `2^{7} = 128` words.', label: 'AI-generated practice' },
    { id: 'p19', type: 'mcq', difficulty: 'H', q: 'A 12-bit instruction format uses 4-bit operand addresses and expanding opcodes. If it has 14 two-address instructions and 20 one-address instructions, what is the maximum number of zero-address instructions possible?', options: ['12', '128', '192', '256'], answer: 2, explain: '4-bit opcode has 16 slots; `16 − 14 = 2` escapes → `2 × 16 = 32` one-address slots; `32 − 20 = 12` escapes → `12 × 16 = 192` zero-address slots.', label: 'AI-generated practice' },
    { id: 'p20', type: 'mcq', difficulty: 'H', q: 'A 16-bit instruction uses 6-bit addresses and expanding opcodes. If it supports 15 two-address instructions and zero 0-address instructions, what is the maximum number of 1-address instructions?', options: ['16', '32', '64', '128'], answer: 2, explain: '2-address uses 12 address bits → 4 opcode bits (`16` slots). `16 − 15 = 1` escape prefix → `1 × 2^{6} = 64` one-address instructions.', label: 'AI-generated practice' },
    { id: 'p21', type: 'mcq', difficulty: 'E', q: 'Which addressing mode requires ZERO memory accesses after the instruction has been fetched?', options: ['Direct addressing', 'Indirect addressing', 'Immediate addressing', 'Indexed addressing'], answer: 2, explain: 'In Immediate addressing (and Register addressing), the operand is already inside the instruction (or register), needing 0 additional memory reads.', label: 'AI-generated practice' },
    { id: 'p22', type: 'mcq', difficulty: 'E', q: 'Which addressing mode is best suited for writing Position-Independent Code (PIC) and local loop branches?', options: ['Direct addressing', 'PC-Relative addressing', 'Immediate addressing', 'Memory Indirect addressing'], answer: 1, explain: 'PC-Relative addressing computes `EA = PC_{next} + Offset`, so code runs correctly regardless of where it is loaded in memory.', label: 'AI-generated practice' },
    { id: 'p23', type: 'mcq', difficulty: 'H', q: 'In a byte-addressable CPU, a 4-byte branch instruction at address `2000` has a signed PC-relative offset of `−40`. What is the branch target address?', options: ['1960', '1964', '2040', '2044'], answer: 1, explain: 'After fetching the 4-byte instruction, `PC_{next} = 2000 + 4 = 2004`. Target `EA = 2004 + (−40) = 1964`.', label: 'AI-generated practice' },
    { id: 'p24', type: 'mcq', difficulty: 'M', q: 'An instruction `LOAD 300` uses Memory Indirect addressing. If `M[300] = 500` and `M[500] = 850`, what value is loaded into the Accumulator?', options: ['300', '500', '800', '850'], answer: 3, explain: 'In Indirect addressing, `EA = M[300] = 500`, and the operand is `M[EA] = M[500] = 850`.', label: 'AI-generated practice' },
    { id: 'p25', type: 'mcq', difficulty: 'M', q: 'A 32-bit byte-addressable CPU executes `LOAD R2, -(R1)` (Autodecrement mode, 4-byte word) with `R1 = 1000`, `M[996] = 77`, and `M[1000] = 88`. What value is loaded into `R2` and what is the new `R1`?', options: ['R2 = 88, R1 = 996', 'R2 = 77, R1 = 996', 'R2 = 88, R1 = 1004', 'R2 = 77, R1 = 1000'], answer: 1, explain: 'Autodecrement is pre-decrement: first `R1 ← 1000 − 4 = 996`, then read `M[996] = 77` into `R2`.', label: 'AI-generated practice' },
    { id: 'p26', type: 'mcq', difficulty: 'E', q: 'Which addressing mode is most naturally used for accessing elements of an array `arr[i]`?', options: ['Immediate addressing', 'Indexed addressing', 'Register addressing', 'Implied addressing'], answer: 1, explain: 'Indexed addressing adds the array\'s base address `A` in the instruction to the changing index register `IX` (`EA = A + IX`).', label: 'AI-generated practice' },
    { id: 'p27', type: 'mcq', difficulty: 'M', q: 'Which shift operation preserves the sign bit (MSB) when shifting right, enabling signed division by 2?', options: ['Logical Shift Right (SHR)', 'Arithmetic Shift Right (ASR)', 'Rotate Right (ROR)', 'Logical Shift Left (SHL)'], answer: 1, explain: 'Arithmetic Shift Right replicates the sign bit (MSB) into the vacated leftmost position while shifting right.', label: 'AI-generated practice' },
    { id: 'p28', type: 'mcq', difficulty: 'E', q: 'Which instruction performs `A − B` solely to update the CPU status flags without storing the result?', options: ['SUB', 'MOV', 'CMP', 'XOR'], answer: 2, explain: 'Compare (`CMP`) subtracts the second operand from the first and discards the numeric result, keeping only the updated flags (`Z, C, S, V`).', label: 'AI-generated practice' },
    { id: 'p29', type: 'mcq', difficulty: 'M', q: 'A 32-bit byte-addressable CPU uses a downward-growing memory stack (4 bytes per entry) starting at `SP = 5000`. After two `PUSH` instructions followed by one `POP` instruction, what is `SP`?', options: ['4992', '4996', '5004', '5008'], answer: 1, explain: 'Two PUSHes subtract `2 × 4 = 8` (`5000 → 4992`); one POP adds `4` (`4992 → 4996`).', label: 'AI-generated practice' },
    { id: 'p30', type: 'mcq', difficulty: 'E', q: 'Which I/O transfer mode wastes the most CPU cycles in a continuous busy-wait loop?', options: ['Programmed I/O (Polling)', 'Interrupt-Driven I/O', 'Burst Mode DMA', 'Cycle-Stealing DMA'], answer: 0, explain: 'In Programmed I/O, the CPU repeatedly polls the device status register until ready, wasting cycles busy-waiting.', label: 'AI-generated practice' },
    { id: 'p31', type: 'mcq', difficulty: 'E', q: 'Which signal pair is used between the DMA Controller and the CPU to request and grant control of the system bus?', options: ['DREQ and DACK', 'HOLD (BR) and HLDA (BG)', 'MEMR and MEMW', 'INTR and NMI'], answer: 1, explain: 'DMAC asserts HOLD (Bus Request) to the CPU, and the CPU tristates its buses and responds with HLDA (Bus Grant). DREQ/DACK is between I/O device and DMAC.', label: 'AI-generated practice' },
    { id: 'p32', type: 'mcq', difficulty: 'H', q: 'A disk transfers data at `8 MB/s` (`8 × 10^{6}` B/s) into RAM using 32-bit (`4-byte`) Cycle-Stealing DMA. If one memory bus cycle takes `25 ns`, what percentage of memory bus time is stolen from the CPU?', options: ['2%', '5%', '10%', '20%'], answer: 1, explain: 'Transfers/s = `8×10^{6} / 4 = 2×10^{6}`; bus time/s = `2×10^{6} × 25×10^{−9} = 0.05 s` = `5%`.', label: 'AI-generated practice' },
    { id: 'p33', type: 'mcq', difficulty: 'H', q: 'A high-speed peripheral transfers `10 MB/s` (`10 × 10^{6}` B/s) using a 16-bit (`2-byte`) Cycle-Stealing DMA controller on a memory bus with a `40 ns` cycle time. What is the CPU bus slowdown percentage?', options: ['5%', '10%', '20%', '40%'], answer: 2, explain: 'Transfers/s = `10×10^{6} / 2 = 5×10^{6}`; bus time/s = `5×10^{6} × 40×10^{−9} = 0.20 s` = `20%`.', label: 'AI-generated practice' },
    { id: 'p34', type: 'mcq', difficulty: 'M', q: 'In which DMA mode does the DMA controller hold the system bus continuously until the entire data block has been transferred?', options: ['Cycle-stealing mode', 'Transparent mode', 'Burst (Block) mode', 'Programmed mode'], answer: 2, explain: 'Burst mode locks the system bus until Word Count reaches 0—fastest for I/O, but blocks the CPU during the burst.', label: 'AI-generated practice' },
    { id: 'p35', type: 'mcq', difficulty: 'E', q: 'Which type of interrupt CANNOT be disabled by clearing the CPU\'s Interrupt Enable (`IE`) flag?', options: ['Maskable hardware interrupt (INTR)', 'Non-Maskable Interrupt (NMI)', 'Software system call', 'Polling status interrupt'], answer: 1, explain: 'NMI bypasses the IE flag and is reserved for critical emergencies like power failure or hardware parity errors.', label: 'AI-generated practice' },
    { id: 'p36', type: 'mcq', difficulty: 'M', q: 'In hardware Daisy-Chaining (for either interrupts or bus arbitration), which device receives the highest priority?', options: ['The device farthest from the CPU / arbiter', 'The device physically closest to the CPU / arbiter', 'The device with the largest memory buffer', 'All devices share equal round-robin priority'], answer: 1, explain: 'The grant/acknowledge signal passes serially down the chain, so the device closest to the CPU/arbiter intercepts it first and has highest priority.', label: 'AI-generated practice' },
    { id: 'p37', type: 'mcq', difficulty: 'M', q: 'How many poll-count lines are required by a centralized Polling bus arbiter serving 32 bus masters?', options: ['4 lines', '5 lines', '32 lines', '64 lines'], answer: 1, explain: 'Centralized polling encodes `n = 32` device IDs on `⌈log_{2}(32)⌉ = 5` poll lines.', label: 'AI-generated practice' },
    { id: 'p38', type: 'mcq', difficulty: 'E', q: 'Which statement correctly describes the directionality of the three System Bus line groups?', options: ['Address bus is bidirectional; Data bus is unidirectional', 'Both Address bus and Data bus are unidirectional', 'Address bus is unidirectional (from bus master); Data bus is bidirectional', 'Control bus is strictly unidirectional into the CPU'], answer: 2, explain: 'The Address bus flows unidirectionally from the active bus master (CPU/DMAC) to memory/I/O, while the Data bus is bidirectional for reads and writes.', label: 'AI-generated practice' }
  ],
  flashcards: [
    { q: 'Core difference between Von Neumann and Harvard architectures?', a: 'Von Neumann shares one memory and one bus for code and data (bottleneck); Harvard separates instruction and data memories/buses for parallel access.' },
    { q: 'Why are modern CPUs called Modified Harvard?', a: 'Main RAM is unified (Von Neumann), but on-chip L1 cache is split into separate L1 I-Cache and L1 D-Cache (Harvard).' },
    { q: 'Bit-width rules for MAR and MDR?', a: 'MAR = ⌈log₂(addressable memory units)⌉ bits; MDR = memory word size / data bus width.' },
    { q: 'Exact difference between Carry flag (C) and Overflow flag (V)?', a: 'C detects unsigned overflow (C_out of MSB); V detects signed 2\'s complement overflow (V = C_in XOR C_out of MSB).' },
    { q: 'Three RTL micro-operations of the Fetch cycle?', a: 'T0: MAR ← PC; T1: MDR ← M[MAR] and PC ← PC + k; T2: IR ← MDR.' },
    { q: 'When are Indirect and Interrupt sub-cycles entered?', a: 'Indirect runs between Decode and Execute when I = 1; Interrupt runs after Execute finishes when IE = 1 and INTR is pending.' },
    { q: 'Hardwired vs Microprogrammed Control Unit?', a: 'Hardwired = fixed FSM gates (fast, rigid, RISC); Microprogrammed = Control Memory ROM (slower, flexible, CISC).' },
    { q: 'Horizontal vs Vertical microprogramming?', a: 'Horizontal = 1 bit per control line (wide word, high parallelism, no decoder delay); Vertical = encoded groups (narrow word, needs external decoders).' },
    { q: 'Defining rule of a RISC Load–Store architecture?', a: 'Only LOAD and STORE access main memory; all ALU operations use CPU registers, with fixed-length instructions and CPI ≈ 1.' },
    { q: 'Program length trend for 3-, 2-, 1-, and 0-address formats?', a: 'Fewer explicit addresses mean shorter instructions in bits, but MORE instructions in the program (3-addr shortest code; 0-addr longest code using Stack/Postfix).' },
    { q: 'Expanding Opcode conservation inequality?', a: 'n₂·2^(2a) + n₁·2^(a) + n₀ ≤ 2^L (always subtract used opcodes BEFORE multiplying remaining escapes by 2^a).' },
    { q: 'Memory references (after fetch) for Immediate, Direct, and Indirect modes?', a: 'Immediate = 0; Direct = 1 (EA = A); Indirect = 2 (EA = M[A], then read M[EA]).' },
    { q: 'PC-Relative Effective Address formula and #1 exam trap?', a: 'EA = PC_next + Signed_Offset = (Current_Addr + Instruction_Length) + Offset — always use the INCREMENTED PC!' },
    { q: 'Autoincrement vs Autodecrement order?', a: 'Autoincrement (R)+ is post-increment (use R, then R ← R + d); Autodecrement −(R) is pre-decrement (R ← R − d, then use R).' },
    { q: 'Downward-growing Memory Stack PUSH and POP micro-ops?', a: 'PUSH: SP ← SP − d, then M[SP] ← DR; POP: DR ← M[SP], then SP ← SP + d.' },
    { q: 'Memory-Mapped I/O vs Isolated (I/O-Mapped) I/O?', a: 'Memory-Mapped shares RAM address space and uses LOAD/STORE; Isolated has a separate I/O space with dedicated IN/OUT instructions.' },
    { q: 'Burst Mode vs Cycle Stealing DMA?', a: 'Burst locks the bus for the whole block (fastest I/O, blocks CPU); Cycle Stealing steals 1 bus cycle per word (small CPU slowdown = Rate ÷ Peak Bus BW).' },
    { q: 'Bus arbitration line counts: Daisy-Chain, Polling, Independent Requesting?', a: 'Daisy-Chain = 3 shared lines (BR, BG, BBSY; fixed priority); Polling = ⌈log₂(n)⌉ poll lines; Independent Requesting = 2n lines (fastest).' }
  ]
});
})();
