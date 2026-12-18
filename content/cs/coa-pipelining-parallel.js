/* FULL CHAPTER — Pipelining and parallel processing: the idea of a pipeline and the five-stage instruction pipeline;
   pipeline timing (clock cycle, k + n − 1 cycles, speed-up, efficiency, throughput); unequal stages and latch delay;
   instruction and arithmetic pipelines; structural hazards; data hazards (RAW, WAR, WAW); stalls, operand forwarding and
   instruction scheduling; control hazards, branch penalty and branch prediction; CPI with stalls and CPU time;
   superscalar, superpipelined and VLIW processors; Flynn's classification with vector and array processors;
   multiprocessors, multicore and Amdahl's law; the 8085 and 8086 microprocessors (registers, flags, segments and the
   physical address).
   Covers syllabus chapter COA.5 (STET Paper II and BPSC TRE CS units on computer organization: pipelining and
   parallelism — pipeline stages, speed-up, throughput, efficiency; hazards and their solutions; Flynn's classification
   and multicore; 8085/8086 architecture overview, registers, flags).
   Written for Bihar Exam Academy 2027 (original explanations). Worked examples with an `engine` spec are recomputed by
   tests/tests.html ("Pipelining chapter") with app/js/engines.js. Practice questions are AI-generated (labelled). */
(function () {
var S = 'font-family:var(--sans)';
function t(x, y, s, o) { o = o || {}; return '<text x="' + x + '" y="' + y + '" font-size="' + (o.size || 13) + '"' + (o.anchor ? ' text-anchor="' + o.anchor + '"' : '') + (o.bold ? ' font-weight="700"' : '') + (o.mono ? ' font-family="var(--mono)"' : '') + ' fill="' + (o.fill || 'var(--ink)') + '">' + s + '</text>'; }
function rect(x, y, w, h, fill, rx, stroke) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (rx == null ? 4 : rx) + '" fill="' + fill + '" stroke="' + (stroke || 'var(--line)') + '"/>'; }
function arrow(x1, y1, x2, y2, col, dash) { col = col || 'var(--ink2)'; var a = Math.atan2(y2 - y1, x2 - x1), h = 9;
  return '<path d="M' + x1 + ',' + y1 + ' L' + x2 + ',' + y2 + '" stroke="' + col + '" stroke-width="1.6" fill="none"' + (dash ? ' stroke-dasharray="5 4"' : '') + '/>' +
    '<path d="M' + x2 + ',' + y2 + ' L' + (x2 - h * Math.cos(a - 0.4)).toFixed(1) + ',' + (y2 - h * Math.sin(a - 0.4)).toFixed(1) + ' L' + (x2 - h * Math.cos(a + 0.4)).toFixed(1) + ',' + (y2 - h * Math.sin(a + 0.4)).toFixed(1) + ' Z" fill="' + col + '"/>'; }
var HI = 'var(--accent-soft, #fde8c8)';
var STG = ['IF', 'ID', 'EX', 'MEM', 'WB'];

/* 1. Five-stage pipeline */
var stageSvg = (function () {
  var o = '<svg viewBox="0 0 680 200" role="img" aria-label="The classic five-stage instruction pipeline: instruction fetch (IF), instruction decode and register read (ID), execute or address calculation (EX), memory access (MEM) and write back (WB). Latches (pipeline registers) between the stages hold each instruction’s partial results from one clock cycle to the next." style="' + S + '">';
  o += t(340, 22, 'A five-stage instruction pipeline', { anchor: 'middle', bold: true, size: 14 });
  var names = ['Instruction fetch', 'Decode, read regs', 'Execute (ALU)', 'Memory access', 'Write back'];
  for (var i = 0; i < 5; i++) { var x = 20 + i * 132;
    o += rect(x, 60, 100, 60, i === 2 ? HI : 'var(--surface)', 8, 'var(--ink)') + t(x + 50, 86, STG[i], { anchor: 'middle', bold: true, size: 15 }) + t(x + 50, 106, names[i], { anchor: 'middle', size: 10 });
    if (i < 4) o += rect(x + 106, 56, 10, 68, 'var(--surface2)', 2, 'var(--ink2)') + arrow(x + 100, 90, x + 106, 90, 'var(--ink)') + arrow(x + 116, 90, x + 132, 90, 'var(--ink)'); }
  o += t(165, 150, 'grey bars = latches (pipeline registers)', { anchor: 'middle', size: 12, fill: 'var(--ink2)' });
  o += t(340, 178, 'Each stage works on a different instruction in the same clock cycle.', { anchor: 'middle', size: 12 });
  o += t(340, 194, 'Clock cycle = slowest stage + latch delay', { anchor: 'middle', size: 12, bold: true });
  return o + '</svg>';
})();

/* 2. Space-time diagram */
var stSvg = (function () {
  var k = 5, n = 4, cyc = k + n - 1, x0 = 90, y0 = 50, cw = 66, ch = 26;
  var o = '<svg viewBox="0 0 680 230" role="img" aria-label="A space-time diagram for 4 instructions in a 5-stage pipeline. Rows are the stages IF, ID, EX, MEM and WB; columns are clock cycles 1 to 8. Instruction 1 finishes in cycle 5, and after that one instruction finishes every cycle, so 4 instructions need 5 + 4 − 1 = 8 cycles." style="' + S + '">';
  o += t(340, 20, 'Space-time diagram: k = 5 stages, n = 4 instructions', { anchor: 'middle', bold: true, size: 14 });
  for (var c = 1; c <= cyc; c++) o += t(x0 + (c - 1) * cw + cw / 2, y0 - 8, 'c' + c, { anchor: 'middle', size: 12, bold: true });
  for (var s = 0; s < k; s++) { o += t(x0 - 12, y0 + s * ch + 18, STG[s], { anchor: 'end', size: 12, bold: true });
    for (c = 1; c <= cyc; c++) { var i = c - s; var on = i >= 1 && i <= n; o += rect(x0 + (c - 1) * cw, y0 + s * ch, cw - 4, ch - 4, on ? (i === 1 ? HI : 'var(--surface2)') : 'var(--surface)', 3, 'var(--line)') + (on ? t(x0 + (c - 1) * cw + cw / 2 - 2, y0 + s * ch + 16, 'I' + i, { anchor: 'middle', size: 12 }) : ''); } }
  o += t(340, 200, 'I1 leaves after k = 5 cycles; then one instruction completes every cycle.', { anchor: 'middle', size: 12 });
  o += t(340, 220, 'Total = k + n − 1 = 5 + 4 − 1 = 8 cycles (without a pipeline: 5 × 4 = 20)', { anchor: 'middle', size: 12, bold: true });
  return o + '</svg>';
})();

/* 3. Unequal stages */
var uneqSvg = (function () {
  var d = [5, 8, 6, 7], o = '<svg viewBox="0 0 680 190" role="img" aria-label="Four stages taking 5, 8, 6 and 7 ns with a 1 ns latch after each. The clock must fit the slowest stage, 8 ns, plus the latch, giving a 9 ns cycle. The faster stages sit idle for part of every cycle." style="' + S + '">';
  o += t(340, 22, 'Unequal stages: the slowest one sets the clock', { anchor: 'middle', bold: true, size: 14 });
  for (var i = 0; i < 4; i++) { var x = 40 + i * 150;
    o += rect(x, 50, 9 * 12, 34, 'var(--surface)', 3, 'var(--ink2)') + rect(x, 50, d[i] * 12, 34, i === 1 ? HI : 'var(--surface2)', 3, 'var(--ink)') + t(x + d[i] * 6, 72, d[i] + ' ns', { anchor: 'middle', size: 12, bold: true });
    o += rect(x + 108, 46, 10, 42, 'var(--surface2)', 2, 'var(--ink2)') + t(x + 113, 104, '1 ns', { anchor: 'middle', size: 10 }) + t(x + 54, 120, 'stage ' + (i + 1), { anchor: 'middle', size: 12 }); }
  o += t(340, 150, 'Cycle = max(5, 8, 6, 7) + 1 = 9 ns; the unshaded part of each box is idle time.', { anchor: 'middle', size: 12 });
  o += t(340, 172, 'One instruction without a pipeline: 5 + 8 + 6 + 7 = 26 ns', { anchor: 'middle', size: 12 });
  return o + '</svg>';
})();

/* 4. Forwarding */
var fwdSvg = (function () {
  var x0 = 110, y0 = 52, cw = 80, ch = 34;
  var o = '<svg viewBox="0 0 680 210" role="img" aria-label="Operand forwarding. I1 ADD R1, R2, R3 computes R1 in its EX stage in cycle 3. I2 SUB R4, R1, R5 needs R1 in its EX stage in cycle 4. A forwarding path sends the ALU result from the latch after EX straight to the ALU input, so I2 does not wait for I1 to write back in cycle 5." style="' + S + '">';
  o += t(340, 20, 'Operand forwarding removes the wait for write back', { anchor: 'middle', bold: true, size: 14 });
  for (var c = 1; c <= 6; c++) o += t(x0 + (c - 1) * cw + cw / 2, y0 - 8, 'c' + c, { anchor: 'middle', size: 12, bold: true });
  [['ADD R1, R2, R3', 0], ['SUB R4, R1, R5', 1]].forEach(function (r, i) { o += t(x0 - 10, y0 + i * 60 + 22, 'I' + (i + 1), { anchor: 'end', bold: true });
    o += t(x0 - 10, y0 + i * 60 + 40, r[0], { anchor: 'end', size: 10, mono: true });
    for (var s = 0; s < 5; s++) o += rect(x0 + (r[1] + s) * cw, y0 + i * 60, cw - 6, ch, s === 2 ? HI : 'var(--surface)', 4, 'var(--ink2)') + t(x0 + (r[1] + s) * cw + cw / 2 - 3, y0 + i * 60 + 22, STG[s], { anchor: 'middle', size: 12, bold: true }); });
  o += arrow(x0 + 2 * cw + cw - 6, y0 + ch, x0 + 3 * cw + 4, y0 + 60 + 4, 'var(--ink)');
  o += t(x0 + 3 * cw + 50, y0 + 46, 'forward R1', { size: 12, bold: true });
  o += t(x0 + 5 * cw + 6, y0 + 15, '← R1 written', { size: 11, fill: 'var(--ink2)' }) + t(x0 + 5 * cw + 6, y0 + 29, 'only in c5', { size: 11, fill: 'var(--ink2)' });
  o += t(340, 192, 'Without forwarding, I2 would wait until I1’s write back (2 stall cycles in this textbook model).', { anchor: 'middle', size: 12 });
  return o + '</svg>';
})();

/* 5. Two-bit predictor */
var predSvg = (function () {
  var o = '<svg viewBox="0 0 680 210" role="img" aria-label="A 2-bit branch predictor with four states: strongly taken, weakly taken, weakly not taken and strongly not taken. Each taken branch moves one step toward strongly taken; each not-taken branch moves one step toward strongly not taken. The prediction changes only after two wrong guesses in a row." style="' + S + '">';
  o += t(340, 22, 'A 2-bit (saturating counter) branch predictor', { anchor: 'middle', bold: true, size: 14 });
  var st = [['11', 'strongly', 'taken'], ['10', 'weakly', 'taken'], ['01', 'weakly', 'not taken'], ['00', 'strongly', 'not taken']];
  st.forEach(function (s, i) { var x = 30 + i * 165; o += rect(x, 70, 120, 66, i < 2 ? HI : 'var(--surface)', 30, 'var(--ink)') + t(x + 60, 94, s[0], { anchor: 'middle', bold: true, mono: true }) + t(x + 60, 112, s[1], { anchor: 'middle', size: 11 }) + t(x + 60, 126, s[2], { anchor: 'middle', size: 11 });
    if (i < 3) { o += arrow(x + 120, 92, x + 165, 92, 'var(--ink2)') + t(x + 142, 86, 'N', { anchor: 'middle', size: 11 }); o += arrow(x + 165, 116, x + 120, 116, 'var(--ink)') + t(x + 142, 132, 'T', { anchor: 'middle', size: 11 }); } });
  o += t(340, 170, 'T = branch taken, N = not taken. Shaded states predict “taken”.', { anchor: 'middle', size: 12 });
  o += t(340, 190, 'One surprise (such as a loop exit) does not flip the prediction; two in a row do.', { anchor: 'middle', size: 12 });
  return o + '</svg>';
})();

/* 6. Flynn */
var flynnSvg = (function () {
  var o = '<svg viewBox="0 0 680 230" role="img" aria-label="Flynn’s classification as a 2 by 2 grid. Single instruction stream and single data stream: SISD, a classic uniprocessor. Single instruction, multiple data: SIMD, vector and array processors and GPUs. Multiple instruction, single data: MISD, rare, sometimes linked to fault-tolerant systems. Multiple instruction, multiple data: MIMD, multiprocessors, multicore CPUs and clusters." style="' + S + '">';
  o += t(340, 22, 'Flynn’s classification', { anchor: 'middle', bold: true, size: 14 });
  o += t(260, 50, 'single data stream', { anchor: 'middle', size: 12, bold: true }) + t(480, 50, 'multiple data streams', { anchor: 'middle', size: 12, bold: true });
  o += t(130, 100, 'single', { anchor: 'end', size: 12, bold: true }) + t(130, 116, 'instruction', { anchor: 'end', size: 12 }) + t(130, 170, 'multiple', { anchor: 'end', size: 12, bold: true }) + t(130, 186, 'instructions', { anchor: 'end', size: 12 });
  var cells = [['SISD', 'uniprocessor (old single-core PC)', 150, 64, 'var(--surface)'], ['SIMD', 'vector, array processors, GPU', 370, 64, HI], ['MISD', 'rare; fault-tolerant systems', 150, 136, 'var(--surface)'], ['MIMD', 'multicore, multiprocessor, cluster', 370, 136, HI]];
  cells.forEach(function (c) { o += rect(c[2], c[3], 210, 64, c[4], 8, 'var(--ink)') + t(c[2] + 105, c[3] + 28, c[0], { anchor: 'middle', bold: true, size: 15 }) + t(c[2] + 105, c[3] + 48, c[1], { anchor: 'middle', size: 11 }); });
  o += t(340, 222, 'Count the instruction streams and the data streams.', { anchor: 'middle', size: 12, fill: 'var(--ink2)' });
  return o + '</svg>';
})();

/* 7. 8086 BIU and EU */
var biuSvg = (function () {
  var o = '<svg viewBox="0 0 680 230" role="img" aria-label="The 8086 has two units. The bus interface unit (BIU) holds the segment registers CS, DS, SS and ES, the instruction pointer IP, an adder that forms the 20-bit physical address, and a 6-byte instruction queue. The execution unit (EU) holds the general registers AX, BX, CX and DX, the pointer and index registers SP, BP, SI and DI, the ALU and the flag register. The BIU fetches ahead while the EU executes." style="' + S + '">';
  o += t(340, 22, 'Intel 8086: bus interface unit and execution unit', { anchor: 'middle', bold: true, size: 14 });
  o += rect(30, 40, 290, 170, 'var(--surface)', 10, 'var(--ink)') + t(175, 60, 'Bus interface unit (BIU)', { anchor: 'middle', bold: true });
  o += t(50, 86, 'CS  DS  SS  ES   IP', { size: 13, mono: true }) + rect(50, 100, 120, 40, HI, 6, 'var(--ink2)') + t(110, 118, 'Σ adder', { anchor: 'middle', size: 12, bold: true }) + t(110, 133, 'seg × 10H + off', { anchor: 'middle', size: 10 });
  for (var i = 0; i < 6; i++) o += rect(50 + i * 40, 160, 36, 24, 'var(--surface2)', 2, 'var(--ink2)');
  o += t(175, 200, '6-byte instruction queue', { anchor: 'middle', size: 11 });
  o += arrow(170, 120, 260, 120, 'var(--ink)') + t(270, 116, '20-bit', { size: 11 }) + t(270, 130, 'address', { size: 11 });
  o += rect(360, 40, 290, 170, 'var(--surface)', 10, 'var(--ink)') + t(505, 60, 'Execution unit (EU)', { anchor: 'middle', bold: true });
  o += t(380, 86, 'AX  BX  CX  DX', { size: 13, mono: true }) + t(380, 108, 'SP  BP  SI  DI', { size: 13, mono: true });
  o += '<path d="M450,128 L530,128 L515,168 L465,168 Z" fill="' + HI + '" stroke="var(--ink)"/>' + t(490, 154, 'ALU', { anchor: 'middle', bold: true });
  o += rect(550, 130, 84, 36, 'var(--surface2)', 4, 'var(--ink2)') + t(592, 152, 'FLAGS (9)', { anchor: 'middle', size: 11, bold: true });
  o += arrow(290, 172, 360, 172, 'var(--ink)') + t(325, 192, 'bytes', { anchor: 'middle', size: 11 });
  o += t(340, 226, 'The BIU fetches the next bytes while the EU executes: an early form of pipelining.', { anchor: 'middle', size: 12 });
  return o + '</svg>';
})();

BEA.reg.lesson({
  id: 'cs-coa-pipelining-parallel', kind: 'full', exams: ['STET', 'TRE'], estMinutes: 420,
  title: 'Pipelining and Parallel Processing: Pipeline Timing, Hazards, Branch Prediction, Flynn’s Classification, Multicore, Amdahl’s Law and the 8085/8086',
  sources: [
    { label: 'Standard textbooks this chapter is aligned with (concepts, not copied text): M. Morris Mano, Computer System Architecture (pipeline and vector processing); William Stallings, Computer Organization and Architecture (instruction pipelining, parallel processing); David Patterson & John Hennessy, Computer Organization and Design (pipelining, hazards); Ramesh Gaonkar, Microprocessor Architecture, Programming and Applications with the 8085; Douglas Hall / A. K. Ray & K. M. Bhurchandi on the 8086.' },
    { label: 'Standard facts named in this chapter: the five stages IF, ID, EX, MEM, WB; RAW, WAR and WAW dependencies; operand forwarding; the load-use stall; static and dynamic (1-bit and 2-bit) branch prediction, branch target buffer and delayed branch; Flynn’s four classes (1966); Amdahl’s law (1967); 8085 (1976): 8-bit data bus, 16-bit address bus, 40 pins, +5 V, flags S, Z, AC, P, CY; 8086 (1978): 16-bit data bus, 20-bit address bus, BIU and EU, 6-byte queue, segments CS, DS, SS, ES, nine flags. The numbers are recomputed by the engine, not copied.' },
    { label: 'Syllabus: STET Computer Science (Paper II) and BPSC TRE Computer Science units on computer organization, and the project’s chapter list COA.5 “Pipelining and parallelism” (pipeline stages; speed-up, throughput, efficiency formulas; hazards: structural, data, control and their solutions; Flynn’s classification and multicore basics; 8085/8086 architecture overview, registers, flags). See docs/OFFICIAL_SYLLABUS_REGISTER.md.' },
    { label: 'Calculation engine: app/js/engines.js (E.pipePerf, E.pipeStall, E.pipeCpi, E.branchCpi, E.spaceTime, E.hazards, E.amdahl, E.amdahlFraction, E.phys8086, E.cpuPerf). Every engine-tagged example is recomputed by tests/tests.html → “Pipelining chapter”.' }
  ],
  verifiedNote: 'Original explanations written for this platform. Every clock cycle, cycle count, pipelined and non-pipelined time, speed-up, efficiency, throughput, stall count, CPI, list of hazards, Amdahl speed-up, parallel fraction, 8086 physical address and CPU time in the worked examples is recomputed by the platform’s own engines. Where textbooks differ (for example how many stall cycles a hazard costs without forwarding), the chapter states the model it uses. No verified previous-year question on this topic is available in this project’s sources, so none is shown as a PYQ; the practice set is AI-generated and labelled.',
  intro: {
    about: 'A processor goes faster in two ways: by doing each step faster, or by doing several steps at the same time. This chapter is about the second way. A pipeline overlaps the stages of consecutive instructions, the way an assembly line overlaps the work on several cars. You will learn how to time a pipeline, why it sometimes has to stop (hazards) and how designers keep it moving, and then go beyond one pipeline to processors with many cores and Flynn’s classes of parallel computers. The chapter ends with the two microprocessors the syllabus names, the Intel 8085 and 8086.',
    why: 'Pipeline numericals are among the most predictable in computer organization: the number of cycles for n instructions, the speed-up and efficiency, the clock cycle with unequal stages, the effect of stalls and branches on CPI, and Amdahl’s law for multicore. Hazard types, Flynn’s classes and the 8085/8086 facts (buses, registers, flags, physical address) are favourite one-mark questions.',
    outcomes: ['Explain pipelining and the five stages of an instruction pipeline', 'Compute pipeline cycles, time, speed-up, efficiency and throughput', 'Find the clock cycle with unequal stages and latch delay', 'Recognise structural, data (RAW, WAR, WAW) and control hazards', 'Explain stalls, forwarding, scheduling and the load-use hazard, and count cycles with stalls', 'Compute CPI and speed-up with branch and stall penalties; explain branch prediction', 'Compare superscalar, superpipelined and VLIW designs', 'Classify computers with Flynn’s scheme', 'Apply Amdahl’s law to multicore speed-up', 'State the main features of the 8085 and 8086 and compute an 8086 physical address'],
    prereq: ['CPU structure, registers and the instruction cycle (COA.1)', 'Memory organization and caches (COA.3)']
  },
  topics: [
  { id: 'p1', title: '1. What pipelining is', level: 1, blocks: [
    { t: 'p', text: 'Executing an instruction takes several steps: fetch it, decode it, execute it, access memory if needed, and write the result back. Without a pipeline the CPU finishes all the steps of one instruction before starting the next. **Pipelining** splits the work into **stages** and lets each stage work on a **different instruction at the same time**: while instruction 1 is executing, instruction 2 is being decoded and instruction 3 is being fetched.' },
    { t: 'svg', title: 'The five stages', svg: stageSvg, caption: 'IF fetches, ID decodes and reads registers, EX uses the ALU, MEM reads or writes data memory, WB writes the result to a register.' },
    { t: 'p', text: 'Between the stages are **latches** (pipeline registers) that hold each instruction’s partial results at the end of every clock cycle. A pipeline does **not** make one instruction faster; its **latency** (time from fetch to write back) stays about the same or even grows a little because of the latches. What improves is **throughput**: once the pipeline is full, one instruction finishes **every cycle**.' },
    { t: 'callout', kind: 'analogy', text: 'Think of doing laundry: washing takes 30 minutes, drying 30, folding 30. Doing four loads one by one takes 6 hours. If you start the second wash while the first load dries, and so on, the four loads finish in 3 hours. Each load still takes 90 minutes, but a load comes out every 30 minutes. That is pipelining.' },
    { t: 'table', title: 'Terms', head: ['Term', 'Meaning'], rows: [['Stage (segment)', 'one step of the work, done by its own hardware'], ['Clock cycle', 'time allowed for each stage; all stages move together'], ['Latency', 'time for one instruction to pass through all stages'], ['Throughput', 'instructions completed per unit time'], ['Pipeline fill', 'the first k − 1 cycles, before the first instruction comes out'], ['Ideal CPI', '1 cycle per instruction once the pipeline is full']] },
    { t: 'p', text: 'Pipelines are used both for **instructions** (the instruction pipeline above) and for **arithmetic**. A floating-point adder, for example, can be split into four stages: compare exponents, align mantissas, add mantissas, and normalise the result. Long streams of additions, as in vector work, then produce one result per cycle.' },
    { t: 'p', text: 'A useful way to see pipelining is to separate two measures. **Latency** is how long one instruction takes from start to finish. **Throughput** is how many instructions finish per unit of time. Pipelining does not make a single instruction faster; in fact the latches add a little delay, so latency usually grows slightly. What it improves is throughput: once the pipeline is full, one instruction leaves it every clock cycle instead of every k cycles. This is why exam questions say that pipelining improves the performance of a **stream** of instructions, not of one instruction.' },
    { t: 'callout', kind: 'warn', text: 'A pipeline needs a steady supply of independent instructions. Every hazard, branch or cache miss that stops the flow takes away part of the gain, so a real pipeline never reaches the ideal speed-up of k.' },
    { t: 'hinglish', text: 'Pipelining mein instruction ke kaam ko stages mein baant dete hain (IF, ID, EX, MEM, WB) aur har stage ek saath alag instruction par kaam karta hai. Ek instruction tez nahi hota (latency same), par har cycle ek instruction poora hota hai (throughput badhta hai). Kapde dhone ka udaharan yaad rakho.' },
    { t: 'check', id: 'p1c', q: { type: 'mcq', q: 'Pipelining mainly improves:', options: ['the latency of one instruction', 'throughput', 'memory size', 'clock power'], answer: 1, explain: 'More instructions finish per unit time.' } }
  ] },
  { id: 'p2', title: '2. Timing a pipeline', level: 1, blocks: [
    { t: 'p', text: 'Take a pipeline with **k** equal stages, each taking one clock cycle of time **tp**, running **n** instructions. The first instruction needs k cycles to come out. After that, one instruction finishes every cycle, so the other n − 1 need n − 1 more cycles.' },
    { t: 'svg', title: 'Counting the cycles', svg: stSvg, caption: 'Read down a column to see which instruction each stage is working on in that cycle.' },
    { t: 'formula', name: 'Pipeline timing', html: 'cycles = k + n − 1; &nbsp; pipelined time = (k + n − 1)·tp; &nbsp; non-pipelined time = n·k·tp; &nbsp; speed-up S = n·k ÷ (k + n − 1); &nbsp; efficiency = S ÷ k; &nbsp; throughput = n ÷ ((k + n − 1)·tp)', vars: [['k', 'number of stages'], ['n', 'number of instructions'], ['tp', 'clock cycle (stage time)']] },
    { t: 'p', text: 'As n grows very large, S = nk ÷ (k + n − 1) gets closer and closer to **k**. So the **maximum (ideal) speed-up equals the number of stages**. Efficiency tells how close the pipeline comes to that ideal; it is low for a few instructions (the fill time is wasted) and near 1 for long runs.' },
    { t: 'example', n: '2.1', level: 1, title: 'Four stages, 100 instructions',
      engine: { fn: 'pipePerf', args: [{ k: 4, n: 100, tp: 10 }], expect: { cycles: 103, pipelined: 1030, nonPipelined: 4000, speedup: 3.883495146 } },
      problem: 'A 4-stage pipeline has a 10 ns cycle. Find the time for 100 instructions with and without the pipeline, and the speed-up.',
      steps: ['Cycles = 4 + 100 − 1 = 103 → 103 × 10 = 1030 ns.', 'Without: 100 × 4 × 10 = 4000 ns.', 'S = 4000 ÷ 1030 ≈ 3.88.', 'Efficiency = 3.88 ÷ 4 ≈ 0.97 (97 percent).'],
      answer: '1030 ns and 4000 ns; S ≈ 3.88', verify: 'Close to the ideal 4, because 100 instructions keep the pipeline busy ✓.' },
    { t: 'example', n: '2.2', level: 1, title: 'Few instructions',
      engine: { fn: 'pipePerf', args: [{ k: 5, n: 10, tp: 1 }], expect: { cycles: 14, speedup: 3.571428571, efficiency: 0.714285714 } },
      problem: 'A 5-stage pipeline runs 10 instructions. How many cycles are needed, and what are the speed-up and efficiency?',
      steps: ['Cycles = 5 + 10 − 1 = 14.', 'Without a pipeline: 5 × 10 = 50 cycles.', 'S = 50 ÷ 14 ≈ 3.57; efficiency = 3.57 ÷ 5 ≈ 0.71.'],
      answer: '14 cycles; S ≈ 3.57; efficiency ≈ 71 percent', verify: 'The 4 fill cycles are a large share of only 14 ✓.' },
    { t: 'example', n: '2.3', level: 2, title: 'Throughput',
      engine: { fn: 'pipePerf', args: [{ k: 5, n: 100, tp: 2 }], expect: { cycles: 104, pipelined: 208, throughput: 0.480769231 } },
      problem: 'A 5-stage pipeline with a 2 ns cycle runs 100 instructions. Find the total time and the throughput.',
      steps: ['Cycles = 5 + 100 − 1 = 104 → 104 × 2 = 208 ns.', 'Throughput = 100 ÷ 208 ≈ 0.48 instructions per ns (480 million per second).'],
      answer: '208 ns; ≈ 0.48 per ns', verify: 'The ideal is 1 per cycle = 0.5 per ns; fill time keeps it a little below ✓.' },
    { t: 'example', n: '2.4', level: 2, title: 'Drawing the space-time diagram',
      engine: { fn: 'spaceTime', args: [5, 4], expect: { cycles: 8, firstOut: 5, completes: [5, 6, 7, 8] } },
      problem: 'For 4 instructions in a 5-stage pipeline, in which cycles do they complete?',
      steps: ['I1 enters IF in cycle 1 and leaves WB at the end of cycle 5.', 'Each later instruction is one cycle behind: I2 in cycle 6, I3 in 7, I4 in 8.'],
      answer: 'Cycles 5, 6, 7 and 8 (8 in all)', verify: 'k + n − 1 = 5 + 4 − 1 = 8 ✓.' },
    { t: 'callout', kind: 'analogy', text: 'A queue at a ticket counter with five windows in a row (pay, print, stamp, check, hand over) works the same way. The first customer takes all five steps, but after that a customer walks out at every step of the line.' },
    { t: 'callout', kind: 'warn', text: 'The answer “k + n − 1” counts cycles. Multiply by the cycle time to get time. Many wrong answers forget this last step, or use n × k for the pipelined case.' },
    { t: 'p', text: 'It helps to read the formula k + n − 1 from the space-time diagram. The first instruction needs k cycles to pass through all k stages; this is the **fill** time. After that the pipeline is full, and each of the remaining n − 1 instructions leaves one cycle after the one before it. So the total is k + (n − 1) cycles. Without a pipeline each instruction takes all k cycles by itself, so n instructions take n × k cycles. Dividing the two gives the speed-up nk ÷ (k + n − 1), which approaches k as n grows large.' },
    { t: 'callout', kind: 'tip', text: 'Before you start any timing question, write down three things: k, n and the cycle time. Most mistakes come from using the stage delay where the question wants the cycle time with the latch included, or from using n × k cycles for the pipelined time.' },
    { t: 'hinglish', text: 'Cycles = k + n − 1. Pipelined time = (k + n − 1) × tp, bina pipeline = n × k × tp. Speed-up = nk ÷ (k + n − 1), jo n bada hone par k ke paas pahunchta hai. Efficiency = S ÷ k, throughput = n ÷ kul samay.' },
    { t: 'check', id: 'p2c', q: { type: 'mcq', q: 'A 6-stage pipeline runs 20 instructions. Cycles needed:', options: ['120', '26', '25', '20'], answer: 2, explain: '6 + 20 − 1 = 25.' } }
  ] },
  { id: 'p3', title: '3. Unequal stages and latch delay', level: 2, blocks: [
    { t: 'p', text: 'Real stages rarely take the same time. Because all stages move together on one clock, the **cycle must be as long as the slowest stage**, plus the **latch (register) delay** needed to store the results at the end of the stage. The faster stages simply wait for the rest of the cycle.' },
    { t: 'formula', name: 'Clock with unequal stages', html: 'cycle = max(stage delays) + latch delay; &nbsp; non-pipelined time per instruction = sum of the stage delays; &nbsp; maximum speed-up = that sum ÷ cycle', vars: [['latch delay', 'time to store a stage’s result in the pipeline register']] },
    { t: 'svg', title: 'Idle time in fast stages', svg: uneqSvg, caption: 'Balancing the stages (splitting the slow one) is how designers raise the clock rate.' },
    { t: 'example', n: '3.1', level: 2, title: 'Four unequal stages',
      engine: { fn: 'pipePerf', args: [{ delays: [5, 8, 6, 7], latch: 1, n: 100 }], expect: { cycle: 9, pipelined: 927, nonPipelined: 2600, maxSpeedup: 2.888888889 } },
      problem: 'Stages take 5, 8, 6 and 7 ns, with a 1 ns latch. Find the clock cycle, the time for 100 instructions with and without the pipeline, and the maximum speed-up.',
      steps: ['Cycle = 8 + 1 = 9 ns.', 'Pipelined: (4 + 100 − 1) × 9 = 103 × 9 = 927 ns.', 'Without: each instruction takes 5 + 8 + 6 + 7 = 26 ns → 2600 ns.', 'Speed-up = 2600 ÷ 927 ≈ 2.80; maximum = 26 ÷ 9 ≈ 2.89.'],
      answer: '9 ns; 927 ns vs 2600 ns; max ≈ 2.89', verify: 'Much less than 4, because the stages are unequal and the latch adds time ✓.' },
    { t: 'example', n: '3.2', level: 2, title: 'Five stages with latches',
      engine: { fn: 'pipePerf', args: [{ delays: [150, 120, 160, 140, 110], latch: 10, n: 1000 }], expect: { cycle: 170, latency: 850, speedup: 3.984063745 } },
      problem: 'Stage delays are 150, 120, 160, 140 and 110 ps, with a 10 ps latch. Find the cycle, the latency of one instruction, and the speed-up for 1000 instructions over an unpipelined design taking the sum of the delays.',
      steps: ['Cycle = 160 + 10 = 170 ps; latency = 5 × 170 = 850 ps.', 'Unpipelined: 150 + 120 + 160 + 140 + 110 = 680 ps per instruction → 680,000 ps.', 'Pipelined: (5 + 999) × 170 = 170,680 ps.', 'S = 680,000 ÷ 170,680 ≈ 3.98.'],
      answer: '170 ps; latency 850 ps; S ≈ 3.98', verify: 'Latency grew from 680 to 850 ps, yet throughput rose about 4 times ✓.' },
    { t: 'p', text: 'Some books compare with an unpipelined machine that also uses the slowest stage time for every step (k × cycle). Then the speed-up for large n is exactly k. Read which comparison the question wants; this chapter uses the sum of the stage delays unless told otherwise.' },
    { t: 'callout', kind: 'analogy', text: 'A team relay where every runner must hand over the baton at the same bell: the bell interval must suit the slowest runner, and the quick runners stand waiting. Splitting the slow runner’s leg between two runners lets the bell ring faster.' },
    { t: 'p', text: 'Why does the slowest stage decide the clock? All stages move their results into the next latch at the same clock edge. A fast stage that finishes early simply waits, because the next edge has not come yet. So the clock period must be long enough for the slowest stage plus the latch delay. Designers try to **balance** the stages, splitting a slow stage in two or merging two quick ones, so that little time is wasted in waiting. The non-pipelined machine has no latches and no waiting, so its time per instruction is the plain sum of the stage delays.' },
    { t: 'callout', kind: 'warn', text: 'In unequal-stage questions the maximum speed-up is not k. It is (sum of stage delays) ÷ (cycle time). In Example 3.1 that is 26 ÷ 9 ≈ 2.89, not 4.' },
    { t: 'hinglish', text: 'Stages barabar na hon to cycle = sabse dheema stage + latch delay. Bina pipeline ek instruction = sab delays ka jod. Tez stages baaki samay khaali baithte hain; isliye stages ko balance karte hain.' },
    { t: 'check', id: 'p3c', q: { type: 'mcq', q: 'Stage delays 4, 6, 5 and 3 ns, latch 1 ns. The clock cycle is:', options: ['6 ns', '7 ns', '18 ns', '19 ns'], answer: 1, explain: '6 + 1 = 7.' } }
  ] },
  { id: 'p4', title: '4. Hazards and structural hazards', level: 2, blocks: [
    { t: 'p', text: 'The ideal of one instruction per cycle holds only if every instruction can enter the pipeline on time. A **hazard** is a situation that stops the next instruction from executing in its planned cycle. The pipeline must then **stall**: insert a **bubble** (a cycle in which a stage does no useful work). There are three kinds of hazard: **structural**, **data** and **control**.' },
    { t: 'p', text: 'A **structural hazard** is a conflict over hardware: two instructions need the **same resource in the same cycle**. The classic case is a single memory used for both instructions and data: in one cycle, the IF stage of one instruction and the MEM stage of an earlier load both want memory. Fixes: **duplicate the resource** (separate instruction and data caches, the Harvard style), add ports to the register file, or stall one instruction.' },
    { t: 'example', n: '4.1', level: 2, title: 'A memory conflict',
      engine: { fn: 'pipeStall', args: [5, 4, 1, 2], expect: { cycles: 9, time: 18 } },
      problem: 'In a 5-stage pipeline with one shared memory and a 2 ns cycle, a load (I1) is followed by three instructions. I4’s fetch in cycle 4 clashes with I1’s memory access, so I4 is delayed one cycle. How long do the four instructions take?',
      steps: ['Ideal: 5 + 4 − 1 = 8 cycles.', 'One stall → 9 cycles.', 'Time = 9 × 2 = 18 ns.'],
      answer: '9 cycles, 18 ns', verify: 'With separate instruction and data caches there is no clash: 8 cycles ✓.' },
    { t: 'callout', kind: 'analogy', text: 'Two cooks sharing one knife: when both need it at once, one has to wait. Buying a second knife (duplicating the resource) removes the wait.' },
    { t: 'callout', kind: 'tip', text: 'Remember the three hazards by what is missing: structural, a piece of hardware; data, a value; control, the address of the next instruction.' },
    { t: 'p', text: 'A **hazard** is any situation that stops the next instruction from starting in its planned cycle. There are three kinds. A **structural** hazard happens when two instructions need the same hardware at the same time, such as a single memory port wanted by IF and MEM together. A **data** hazard happens when an instruction needs a result that is not ready yet. A **control** hazard happens when the pipeline does not yet know which instruction comes next, because a branch has not been decided. Structural hazards are removed by adding hardware; the other two need the methods in the next topics.' },
    { t: 'callout', kind: 'tip', text: 'Separate instruction and data caches (the Harvard idea inside the CPU) remove the most common structural hazard: an instruction fetch and a data access no longer fight for one memory port.' },
    { t: 'hinglish', text: 'Hazard woh sthiti hai jab agla instruction apne cycle mein nahi chal pata; pipeline ruk jaati hai (bubble). Structural hazard: do instructions ko ek hi hardware ek saath chahiye, jaise ek hi memory. Hal: alag instruction aur data cache, ya stall.' },
    { t: 'check', id: 'p4c', q: { type: 'mcq', q: 'Separate instruction and data caches remove which hazard?', options: ['RAW', 'control', 'structural', 'WAW'], answer: 2, explain: 'Fetch and data access no longer share one memory.' } }
  ] },
  { id: 'p5', title: '5. Data hazards: RAW, WAR and WAW', level: 2, blocks: [
    { t: 'p', text: 'A **data hazard** occurs when instructions that are close together use the same register (or memory location), and overlapping them could change the result. Name two instructions I (earlier) and J (later).' },
    { t: 'table', title: 'Three kinds of data dependence', head: ['Hazard', 'Meaning', 'Dependence', 'Example'], rows: [['RAW (read after write)', 'J reads a value that I writes; J must wait for I', 'true (flow) dependence', 'I: ADD R1, R2, R3; J: SUB R4, R1, R5'], ['WAR (write after read)', 'J writes a register that I reads; J must not write before I reads', 'anti-dependence', 'I: SUB R4, R1, R5; J: ADD R1, R2, R3'], ['WAW (write after write)', 'both write the same register; the later value must remain', 'output dependence', 'I: ADD R1, R2, R3; J: OR R1, R8, R9']] },
    { t: 'p', text: '**RAW** is the true and common hazard. **WAR** and **WAW** are **name** dependences: they happen only because two instructions happen to use the same register name. In the simple in-order five-stage pipeline they cannot cause errors (reads happen in ID and writes in WB, always in order), but they matter in pipelines that execute out of order, where **register renaming** removes them.' },
    { t: 'steps', title: 'Method: list the hazards in a sequence', items: ['For each instruction write its destination (first register) and its sources.', 'For each later instruction: if it reads an earlier destination → RAW.', 'If it writes a register that an earlier one reads → WAR.', 'If it writes the same register as an earlier one → WAW.'] },
    { t: 'example', n: '5.1', level: 2, title: 'Find the hazards',
      engine: { fn: 'hazards', args: ['ADD R1, R2, R3; SUB R4, R1, R5; AND R6, R1, R7; OR R1, R8, R9'], expect: { raw: 2, war: 2, waw: 1 } },
      problem: 'List the data dependences: I1 ADD R1, R2, R3; I2 SUB R4, R1, R5; I3 AND R6, R1, R7; I4 OR R1, R8, R9.',
      steps: ['I2 and I3 read R1 written by I1 → RAW I1→I2 and I1→I3.', 'I4 writes R1, which I2 and I3 read → WAR I2→I4 and I3→I4.', 'I1 and I4 both write R1 → WAW I1→I4.'],
      answer: '2 RAW, 2 WAR, 1 WAW (all on R1)', verify: 'Renaming I4’s R1 to another register would remove the WAR and WAW, but not the RAW ✓.' },
    { t: 'example', n: '5.2', level: 2, title: 'A load and a store',
      engine: { fn: 'hazards', args: ['LOAD R1, 0(R2); ADD R3, R1, R4; STORE R3, 4(R2)'], expect: { raw: 2, war: 0, waw: 0 } },
      problem: 'Find the hazards in: I1 LOAD R1, 0(R2); I2 ADD R3, R1, R4; I3 STORE R3, 4(R2).',
      steps: ['I2 reads R1 loaded by I1 → RAW on R1.', 'I3 stores R3, which I2 computes → RAW on R3 (a store reads its register).', 'The store writes memory, not a register, and R2 is only read → no WAR or WAW.'],
      answer: 'Two RAW hazards (R1 and R3)', verify: 'R2 is read by all three, and reads never conflict with reads ✓.' },
    { t: 'callout', kind: 'analogy', text: 'RAW is like trying to read a notice before it has been pinned up. WAR is like replacing the notice while someone is still reading the old one. WAW is like two people pinning notices in the same place: whichever goes up last is the one that stays, so the order matters.' },
    { t: 'p', text: 'The names describe the order that must be kept. In **RAW** (read after write) the later instruction must read only after the earlier one has written; reading too early gives an old value. In **WAR** (write after read) the later instruction must write only after the earlier one has read; writing too early destroys a value still needed. In **WAW** (write after write) the writes must happen in program order, or the register ends with the wrong value. In a simple in-order five-stage pipeline only RAW causes trouble, because registers are read in ID and written in WB, always in order. WAR and WAW matter in processors that complete instructions out of order.' },
    { t: 'callout', kind: 'warn', text: 'When you list hazards, always name the register and both instructions, for example “RAW on R1 between I1 and I2”. Writing only “RAW hazard” loses marks in descriptive answers.' },
    { t: 'hinglish', text: 'RAW: baad wala instruction woh padhta hai jo pehle wala likhta hai (asli dependence). WAR: baad wala woh likhta hai jo pehle wala padhta hai. WAW: dono ek hi register likhte hain. WAR aur WAW sirf naam ki dependence hain, renaming se hat jaati hain.' },
    { t: 'check', id: 'p5c', q: { type: 'mcq', q: 'I1: ADD R1, R2, R3 then I2: MUL R5, R1, R6. The hazard is:', options: ['WAR', 'WAW', 'RAW', 'structural'], answer: 2, explain: 'I2 reads R1 that I1 writes.' } }
  ] },
  { id: 'p6', title: '6. Handling data hazards: stalls, forwarding and scheduling', level: 3, blocks: [
    { t: 'p', text: 'The simplest fix for a RAW hazard is to **stall**: hold the dependent instruction until the value is written. In the textbook five-stage model, where the register file is written in the first half of a cycle and read in the second half, an instruction that needs the result of the **immediately previous** ALU instruction must wait **2 cycles**, and one that is two instructions behind must wait 1 cycle.' },
    { t: 'p', text: '**Operand forwarding** (bypassing) is far better. The result exists at the end of the producer’s **EX** stage, so extra wires and multiplexers send it from the pipeline register straight to the ALU input of the next instruction. With forwarding, ALU-to-ALU dependences need **no** stall.' },
    { t: 'svg', title: 'A forwarding path', svg: fwdSvg, caption: 'The value is taken from the latch after EX, not from the register file.' },
    { t: 'p', text: 'One case remains: the **load-use hazard**. A load gets its data only at the end of **MEM**, one stage later than an ALU result, so an instruction that uses the loaded value right after the load must stall **1 cycle** even with forwarding. The compiler can often hide this by **instruction scheduling**: moving an independent instruction into the slot after the load.' },
    { t: 'example', n: '6.1', level: 2, title: 'Without forwarding',
      engine: { fn: 'pipeStall', args: [5, 2, 2, 1], expect: { cycles: 8, ideal: 6 } },
      problem: 'ADD R1, R2, R3 is followed at once by SUB R4, R1, R5 in a 5-stage pipeline without forwarding (write in the first half, read in the second half). How many cycles do the two take?',
      steps: ['Ideal: 5 + 2 − 1 = 6 cycles.', 'SUB must wait until ADD writes R1 in cycle 5, so its ID moves from cycle 3 to cycle 5: 2 stalls.', 'Total = 6 + 2 = 8 cycles.'],
      answer: '8 cycles (2 stalls)', verify: 'With forwarding there is no stall: 6 cycles ✓.' },
    { t: 'example', n: '6.2', level: 2, title: 'A load-use stall',
      engine: { fn: 'pipeStall', args: [5, 3, 1, 2], expect: { cycles: 8, time: 16 } },
      problem: 'LOAD R1, 0(R2); ADD R3, R1, R4; SUB R5, R6, R7 run on a 5-stage pipeline with forwarding and a 2 ns cycle. How long do they take?',
      steps: ['Ideal: 5 + 3 − 1 = 7 cycles.', 'ADD uses R1 right after the load → 1 stall even with forwarding.', 'Total 8 cycles × 2 ns = 16 ns.'],
      answer: '8 cycles, 16 ns', verify: 'Swapping ADD and SUB (scheduling) puts an independent instruction after the load: 7 cycles ✓.' },
    { t: 'example', n: '6.3', level: 3, title: 'Many stalls',
      engine: { fn: 'pipeStall', args: [5, 10, 4, 2], expect: { cycles: 18, time: 36 } },
      problem: '10 instructions run on a 5-stage pipeline with a 2 ns cycle, and their hazards cause 4 stall cycles in all. Find the total time.',
      steps: ['Cycles = 5 + 10 − 1 + 4 = 18.', 'Time = 18 × 2 = 36 ns.'],
      answer: '18 cycles, 36 ns', verify: 'Without stalls: 14 cycles, 28 ns ✓.' },
    { t: 'callout', kind: 'analogy', text: 'Forwarding is like a chef handing a freshly chopped onion straight to the next cook, instead of putting it back on the shelf and making the next cook fetch it from there.' },
    { t: 'callout', kind: 'warn', text: 'Stall counts depend on the model. Some books assume the register file cannot be written and read in the same cycle, which gives 3 stalls instead of 2. If a question states its model, follow it; otherwise say which model you use.' },
    { t: 'p', text: 'The three cures differ in cost. A **stall** (bubble) is the simplest: the hardware detects the dependence and holds the later instruction until the value is ready, wasting cycles. **Forwarding** (bypassing) adds extra paths and multiplexers so that a result can be taken from the latch after EX or MEM and fed straight to the ALU input; it removes most stalls at the cost of some wiring. **Instruction scheduling** is done by the compiler, which moves an independent instruction into the gap, so no hardware is needed. Even with forwarding, a load followed at once by an instruction that uses the loaded value still needs one stall, because the data comes out of memory only at the end of MEM.' },
    { t: 'callout', kind: 'tip', text: 'Remember the textbook counts used in this chapter: without forwarding a dependent instruction right after its producer waits 2 cycles (register written in the first half of WB, read in the second half); with forwarding the wait is 0, except a load-use, which costs 1.' },
    { t: 'hinglish', text: 'RAW ka saral hal stall hai (bina forwarding agle instruction ke liye 2 stall). Forwarding mein EX ka result seedha agle instruction ke ALU tak bhejte hain, stall nahi. Load ke turant baad use karne par forwarding ke saath bhi 1 stall (load-use). Compiler scheduling se is slot ko bhar sakte hain.' },
    { t: 'check', id: 'p6c', q: { type: 'mcq', q: 'With forwarding, which case still needs one stall?', options: ['ALU result used by the next ALU instruction', 'a load followed at once by an instruction using the loaded value', 'two independent instructions', 'a store after an ALU instruction'], answer: 1, explain: 'The loaded data is ready only after MEM.' } }
  ] },
  { id: 'p7', title: '7. Control hazards and branch prediction', level: 3, blocks: [
    { t: 'p', text: 'A **control hazard** (branch hazard) arises because the pipeline must fetch the next instruction before it knows whether a branch is **taken** and where it goes. If the branch is decided in stage EX, the two instructions fetched after it may be the wrong ones and must be **flushed**. The cycles lost are the **branch penalty**.' },
    { t: 'table', title: 'Ways to reduce the branch penalty', head: ['Method', 'Idea'], rows: [['Stall (freeze)', 'stop fetching until the branch is decided; simple but always loses the penalty'], ['Predict not taken', 'keep fetching in sequence; lose cycles only when the branch is taken'], ['Static prediction', 'fixed rule, e.g. backward branches (loops) taken, forward not taken; or a compiler hint'], ['Dynamic prediction', 'hardware remembers each branch’s history: a 1-bit or 2-bit predictor in a branch history table'], ['Branch target buffer (BTB)', 'a small cache that also remembers the target address, so the fetch can jump at once'], ['Delayed branch', 'the instruction in the slot after the branch always executes; the compiler fills it with useful work'], ['Early resolution', 'decide the branch in ID, cutting the penalty to 1 cycle']] },
    { t: 'p', text: 'A **1-bit** predictor remembers only the last outcome, so a loop branch is mispredicted twice per loop run (at the exit and at the next entry). A **2-bit** predictor changes its prediction only after **two** wrong guesses in a row, so it mispredicts a loop branch once per run.' },
    { t: 'svg', title: 'A 2-bit predictor', svg: predSvg, caption: 'Each branch has its own counter in a table indexed by the branch address.' },
    { t: 'formula', name: 'CPI with branch penalties', html: 'CPI = base CPI + (branch fraction) × (fraction that cost the penalty) × (penalty cycles)', vars: [['fraction that cost the penalty', 'taken branches with predict-not-taken, or mispredicted ones with prediction']] },
    { t: 'example', n: '7.1', level: 2, title: 'Predict not taken',
      engine: { fn: 'branchCpi', args: [0.2, 0.6, 3], expect: { cpi: 1.36, extra: 0.36 } },
      problem: '20 percent of instructions are branches and 60 percent of branches are taken. With predict-not-taken, a taken branch costs 3 cycles. Find the CPI (base CPI 1).',
      steps: ['Extra cycles per instruction = 0.2 × 0.6 × 3 = 0.36.', 'CPI = 1 + 0.36 = 1.36.'],
      answer: 'CPI 1.36', verify: 'Always stalling would cost 0.2 × 3 = 0.6, CPI 1.6 ✓.' },
    { t: 'example', n: '7.2', level: 3, title: 'With a predictor',
      engine: { fn: 'branchCpi', args: [0.2, 0.1, 3], expect: { cpi: 1.06 } },
      problem: 'The same machine adds a dynamic predictor that is right 90 percent of the time; only mispredictions cost 3 cycles. Find the CPI.',
      steps: ['Extra = 0.2 × 0.1 × 3 = 0.06.', 'CPI = 1.06.'],
      answer: 'CPI 1.06', verify: 'The predictor removed most of the branch loss: 1.36 → 1.06 ✓.' },
    { t: 'callout', kind: 'analogy', text: 'A delivery rider at a fork who does not yet know the address keeps riding straight (predict not taken). If the address turns out to be left, the ride back is the penalty. A rider who remembers that this customer usually orders from the left (dynamic prediction) guesses right more often.' },
    { t: 'p', text: 'A branch is decided late, often in EX, but the pipeline must keep fetching every cycle. Several approaches exist. **Stall** until the branch is decided; this is simple but costs the full penalty every time. **Predict not taken** and keep fetching the next instructions; if the branch is taken, flush them. **Delayed branch** lets the compiler place a useful instruction in the slot after the branch, which always runs. **Dynamic prediction** uses a table of past behaviour, such as the 2-bit counter in the diagram, and a **branch target buffer** to know the target address early.' },
    { t: 'callout', kind: 'warn', text: 'With predict not taken, cycles are lost only when the branch really is taken. So the extra CPI is branch fraction × fraction taken × penalty, not branch fraction × penalty. Read the question for the taken fraction.' },
    { t: 'hinglish', text: 'Control hazard: branch ka faisla hone tak agla sahi instruction pata nahi. Galat fetch kiye instructions flush hote hain (branch penalty). Hal: stall, predict not taken, static/dynamic prediction (1-bit, 2-bit), BTB, delayed branch. CPI = 1 + branch fraction × penalty wale ka hissa × penalty.' },
    { t: 'check', id: 'p7c', q: { type: 'mcq', q: 'Branch prediction is a solution for:', options: ['data hazards', 'control hazards', 'structural hazards', 'cache misses'], answer: 1, explain: 'It guesses the next instruction address.' } }
  ] },
  { id: 'p8', title: '8. Pipeline performance with stalls', level: 3, blocks: [
    { t: 'p', text: 'Every stall adds cycles. Averaged over a program, the **CPI** of a pipelined processor is **1 + stall cycles per instruction**. If the stages are balanced, the speed-up over an unpipelined processor with the same total work is roughly **k ÷ CPI**: the ideal k, cut down by the stalls.' },
    { t: 'formula', name: 'Performance', html: 'CPI = 1 + Σ (fraction × stall cycles); &nbsp; speed-up ≈ k ÷ CPI; &nbsp; CPU time = instructions × CPI ÷ clock rate; &nbsp; MIPS = clock rate (MHz) ÷ CPI', vars: [['k', 'pipeline depth (stages)']] },
    { t: 'example', n: '8.1', level: 2, title: 'Branch stalls in a 5-stage pipeline',
      engine: { fn: 'pipeCpi', args: [1, [[0.2, 3]], 5], expect: { cpi: 1.6, speedup: 3.125 } },
      problem: 'In a 5-stage pipeline, 20 percent of instructions are branches, and each stalls the pipeline 3 cycles. Find the CPI and the speed-up over an unpipelined machine.',
      steps: ['CPI = 1 + 0.2 × 3 = 1.6.', 'Speed-up = 5 ÷ 1.6 = 3.125.'],
      answer: 'CPI 1.6; speed-up 3.125', verify: 'Without stalls the speed-up would be 5 ✓.' },
    { t: 'example', n: '8.2', level: 3, title: 'Loads and branches together',
      engine: { fn: 'pipeCpi', args: [1, [[0.125, 1], [0.1, 2]], 5], expect: { cpi: 1.325, speedup: 3.773584906 } },
      problem: '25 percent of instructions are loads, and half of them are followed by an instruction that uses the result (1 stall each). 20 percent are branches, half taken, costing 2 cycles. Find the CPI and the speed-up of the 5-stage pipeline.',
      steps: ['Load-use: 0.25 × 0.5 = 0.125 of instructions × 1 = 0.125.', 'Branches: 0.2 × 0.5 = 0.1 × 2 = 0.2.', 'CPI = 1 + 0.125 + 0.2 = 1.325.', 'Speed-up = 5 ÷ 1.325 ≈ 3.77.'],
      answer: 'CPI 1.325; speed-up ≈ 3.77', verify: 'Each source of stalls adds to the CPI on its own ✓.' },
    { t: 'example', n: '8.3', level: 2, title: 'CPU time and MIPS',
      engine: { fn: 'cpuPerf', args: [1000000, 2, 500], expect: { ms: 4, mips: 250 } },
      problem: 'A program of 1 million instructions runs with an average CPI of 2 on a 500 MHz processor. Find the CPU time and the MIPS rating.',
      steps: ['Cycles = 1,000,000 × 2 = 2,000,000.', 'Time = 2,000,000 ÷ 500,000,000 = 0.004 s = 4 ms.', 'MIPS = 500 ÷ 2 = 250.'],
      answer: '4 ms; 250 MIPS', verify: 'Halving the CPI with a good pipeline would double the MIPS ✓.' },
    { t: 'callout', kind: 'analogy', text: 'A train that should cover a station every minute, but loses some minutes at signals, arrives later on average: its “minutes per station” rise above 1. The CPI with stalls is that average.' },
    { t: 'callout', kind: 'tip', text: 'Deeper pipelines raise k (more speed-up in theory) but usually make branch and load penalties longer, raising the CPI. That is why pipelines of 10 to 20 stages need very good branch prediction.' },
    { t: 'p', text: 'Performance questions with stalls all use one idea: count the average number of cycles each instruction really takes. The ideal pipelined CPI is 1. Every kind of stall adds (fraction of instructions that suffer it) × (cycles lost each time). So CPI = 1 + Σ fraction × penalty. The speed-up over an unpipelined machine that takes k cycles per instruction is then k ÷ CPI. If the question compares two pipelines with different clocks, compare time per instruction, which is CPI × cycle time, not CPI alone.' },
    { t: 'callout', kind: 'tip', text: 'For branch questions with prediction, the fraction that suffers the penalty is branch fraction × (1 − accuracy). Only the wrong predictions cost cycles.' },
    { t: 'hinglish', text: 'Stall ke saath CPI = 1 + har instruction par stall cycles. Speed-up lagbhag k ÷ CPI. CPU time = instructions × CPI ÷ clock rate; MIPS = MHz ÷ CPI.' },
    { t: 'check', id: 'p8c', q: { type: 'mcq', q: 'A 4-stage pipeline has CPI 1.25 because of stalls. Its speed-up is about:', options: ['4', '3.2', '5', '1.25'], answer: 1, explain: '4 ÷ 1.25 = 3.2.' } }
  ] },
  { id: 'p9', title: '9. Superscalar, superpipelined and VLIW processors', level: 2, blocks: [
    { t: 'p', text: 'A simple pipeline finishes at most one instruction per cycle (CPI ≥ 1). To go beyond, a processor must start **several** instructions per cycle. Measured as **IPC** (instructions per cycle, the inverse of CPI), such processors can exceed 1.' },
    { t: 'table', title: 'Ways to exploit instruction-level parallelism', head: ['Design', 'Idea', 'Who finds the parallelism'], rows: [['Superpipelined', 'many more, shorter stages, so the clock is faster', 'hardware'], ['Superscalar', 'several pipelines; issues 2 or more instructions per cycle', 'hardware, at run time (dynamic scheduling, out-of-order execution, register renaming)'], ['VLIW (very long instruction word)', 'one long instruction holds several operations that run together', 'the compiler, at compile time']] },
    { t: 'p', text: 'A superscalar processor fetches and decodes several instructions per cycle, checks their dependences, and sends independent ones to different functional units. Many such processors execute **out of order** and use **register renaming** to remove WAR and WAW hazards, then commit results **in order** so that the program behaves as written. **RISC** designs, with fixed-length instructions, simple addressing and load/store architecture, are especially easy to pipeline.' },
    { t: 'example', n: '9.1', level: 2, title: 'A 2-issue superscalar',
      engine: { fn: 'cpuPerf', args: [2000000, 0.5, 1000], expect: { ms: 1, mips: 2000 } },
      problem: 'A 2-way superscalar processor at 1 GHz (1000 MHz) runs 2 million instructions with an average CPI of 0.5 (IPC 2). Find the time and the MIPS.',
      steps: ['Cycles = 2,000,000 × 0.5 = 1,000,000.', 'Time = 1,000,000 ÷ 10⁹ = 1 ms.', 'MIPS = 1000 ÷ 0.5 = 2000.'],
      answer: '1 ms; 2000 MIPS', verify: 'A scalar pipeline with CPI 1 would take 2 ms ✓.' },
    { t: 'callout', kind: 'analogy', text: 'A superscalar processor is a toll plaza with several booths open: cars (instructions) that do not need to wait for each other pass side by side. A superpipelined one makes each booth faster by splitting the work into smaller steps. VLIW is like a bus company that groups passengers into full buses before they reach the plaza.' },
    { t: 'p', text: 'These designs push beyond one instruction per cycle in different ways. A **superscalar** processor has several pipelines and issues more than one instruction per cycle, with hardware checking that the instructions are independent; its ideal CPI is below 1. A **superpipelined** processor splits the stages more finely, so the clock can be faster, but hazards then cost more cycles. A **VLIW** (very long instruction word) processor leaves the checking to the compiler, which packs independent operations into one long instruction; the hardware is simpler but the code depends heavily on the compiler.' },
    { t: 'callout', kind: 'tip', text: 'A quick way to remember: superscalar = more pipelines side by side; superpipelined = longer pipeline with shorter stages; VLIW = the compiler does the parallel planning.' },
    { t: 'hinglish', text: 'Superpipelined: zyada aur chhote stages, tez clock. Superscalar: kai pipelines, ek cycle mein 2 ya zyada instructions (hardware dhoondhta hai). VLIW: compiler ek lambe instruction mein kai operations rakhta hai. IPC = 1 ÷ CPI.' },
    { t: 'check', id: 'p9c', q: { type: 'mcq', q: 'In VLIW processors the parallel operations are chosen by:', options: ['the hardware at run time', 'the compiler', 'the operating system', 'the user'], answer: 1, explain: 'The compiler packs them into one long instruction.' } }
  ] },
  { id: 'p10', title: '10. Flynn’s classification', level: 1, blocks: [
    { t: 'p', text: 'In 1966 Michael Flynn classified computers by how many **instruction streams** and **data streams** they process at the same time. It gives four classes.' },
    { t: 'svg', title: 'Four classes', svg: flynnSvg, caption: 'Most modern computers are MIMD at the top level and use SIMD units (vector instructions) inside each core.' },
    { t: 'table', title: 'Flynn’s classes', head: ['Class', 'Meaning', 'Examples'], rows: [['SISD', 'one instruction stream on one data stream', 'traditional uniprocessor; a pipelined single core is still SISD'], ['SIMD', 'one instruction acts on many data items at once', 'vector processors, array processors, GPUs, SIMD extensions (SSE, AVX)'], ['MISD', 'several instructions on the same data stream', 'rare; sometimes linked to fault-tolerant systems that run the same data through different programs'], ['MIMD', 'several processors, each with its own instructions and data', 'multicore CPUs, multiprocessors, clusters, distributed systems']] },
    { t: 'p', text: 'A **vector processor** has instructions that work on whole vectors (arrays) of numbers through deep arithmetic pipelines: one instruction such as V3 = V1 + V2 adds, say, 64 pairs. An **array processor** has many simple processing elements that perform the same operation on different data in lock step under one control unit. **GPUs** combine thousands of such lanes for graphics and machine learning.' },
    { t: 'example', n: '10.1', level: 1, title: 'Classify the systems',
      problem: 'Classify: (a) adding 1 to every pixel of an image with one GPU instruction; (b) an 8-core laptop running a browser on one core and a compiler on another; (c) an old single-core PC.',
      steps: ['(a) One instruction, many data items → SIMD.', '(b) Each core has its own instructions and data → MIMD.', '(c) One stream of each → SISD.'],
      answer: 'SIMD, MIMD, SISD', verify: 'Count the streams of each kind ✓.' },
    { t: 'callout', kind: 'analogy', text: 'SIMD is a drill instructor shouting one command to a whole squad: everyone does the same move on their own spot. MIMD is a kitchen with many cooks, each following their own recipe.' },
    { t: 'p', text: 'Flynn (1966) classified computers by counting two streams: the **instruction stream** (how many instructions are being carried out at the same time) and the **data stream** (how many pieces of data they act on). An ordinary single-core processor is **SISD**. A vector processor or a GPU core group applying one instruction to many data items is **SIMD**. A multicore processor or a cluster, where each core runs its own program on its own data, is **MIMD**. **MISD** is rare; the example usually given is a fault-tolerant system in which several units process the same data and their results are compared.' },
    { t: 'callout', kind: 'warn', text: 'A pipelined uniprocessor is still classified as SISD in most textbooks, even though several instructions are in different stages at once. Flynn’s scheme counts streams, not pipeline stages.' },
    { t: 'hinglish', text: 'Flynn: instruction streams aur data streams ginkar chaar classes. SISD: purana single-core. SIMD: ek instruction, bahut data (vector, array processor, GPU). MISD: durlabh. MIMD: multicore, multiprocessor, cluster.' },
    { t: 'check', id: 'p10c', q: { type: 'mcq', q: 'A multicore processor is an example of:', options: ['SISD', 'SIMD', 'MISD', 'MIMD'], answer: 3, explain: 'Each core runs its own instruction stream.' } }
  ] },
  { id: 'p11', title: '11. Multiprocessors, multicore and Amdahl’s law', level: 2, blocks: [
    { t: 'p', text: 'MIMD machines come in two main forms. In a **shared-memory multiprocessor** all processors use one address space. If every processor reaches every memory location in the same time it is **UMA** (uniform memory access, also called SMP, symmetric multiprocessing); if memory near a processor is faster than memory near another, it is **NUMA**. In a **distributed-memory** system (multicomputer, cluster) each processor has its own memory and they communicate by passing messages over a network.' },
    { t: 'p', text: 'A **multicore processor** puts two or more independent cores on one chip, each with its own pipeline and L1 cache, usually sharing a last-level cache and the memory interface. Raising the clock rate further would cost too much power and heat, so designers add cores instead. Caches in a multicore need a **coherence protocol** (such as MESI, from COA.3).' },
    { t: 'p', text: 'More cores do not speed up every program equally. If only a fraction **f** of a program can run in parallel, the rest (1 − f) still runs on one core. **Amdahl’s law** gives the overall speed-up with **N** processors.' },
    { t: 'formula', name: 'Amdahl’s law', html: 'speed-up = 1 ÷ ((1 − f) + f ÷ N); &nbsp; limit as N → ∞: 1 ÷ (1 − f); &nbsp; parallel efficiency = speed-up ÷ N', vars: [['f', 'fraction of the work that can be done in parallel'], ['N', 'number of processors (or the speed-up of the improved part)']] },
    { t: 'example', n: '11.1', level: 2, title: 'Ten processors',
      engine: { fn: 'amdahl', args: [0.9, 10], expect: { speedup: 5.263157895, limit: 10 } },
      problem: '90 percent of a program can run in parallel. What speed-up do 10 processors give, and what is the limit with unlimited processors?',
      steps: ['Speed-up = 1 ÷ (0.1 + 0.9 ÷ 10) = 1 ÷ 0.19 ≈ 5.26.', 'Limit = 1 ÷ 0.1 = 10.'],
      answer: '≈ 5.26; at most 10', verify: 'The 10 percent serial part caps the speed-up at 10, however many cores are added ✓.' },
    { t: 'example', n: '11.2', level: 2, title: 'Four cores',
      engine: { fn: 'amdahl', args: [0.8, 4], expect: { speedup: 2.5, efficiency: 0.625 } },
      problem: '80 percent of a task is parallel. Find the speed-up and efficiency on 4 cores.',
      steps: ['Speed-up = 1 ÷ (0.2 + 0.8 ÷ 4) = 1 ÷ 0.4 = 2.5.', 'Efficiency = 2.5 ÷ 4 = 0.625.'],
      answer: '2.5; 62.5 percent', verify: 'Each core is busy only 62.5 percent of the time on average ✓.' },
    { t: 'example', n: '11.3', level: 3, title: 'Parallel fraction needed',
      engine: { fn: 'amdahlFraction', args: [4, 8], expect: { f: 0.857142857 } },
      problem: 'What fraction of a program must be parallel to get a speed-up of 4 on 8 processors?',
      steps: ['4 = 1 ÷ ((1 − f) + f ÷ 8) → (1 − f) + f ÷ 8 = 0.25.', '1 − 7f ÷ 8 = 0.25 → 7f ÷ 8 = 0.75 → f = 6 ÷ 7 ≈ 0.857.'],
      answer: 'About 85.7 percent', verify: '1 ÷ (0.143 + 0.857 ÷ 8) = 1 ÷ 0.25 = 4 ✓.' },
    { t: 'example', n: '11.4', level: 2, title: 'Amdahl for any improvement',
      engine: { fn: 'amdahl', args: [0.5, 2], expect: { speedup: 1.333333333 } },
      problem: 'Floating-point work is 50 percent of a program’s time. A new unit makes it twice as fast. Find the overall speed-up.',
      steps: ['Speed-up = 1 ÷ (0.5 + 0.5 ÷ 2) = 1 ÷ 0.75 ≈ 1.33.'],
      answer: '≈ 1.33', verify: 'Even an infinitely fast unit gives at most 1 ÷ 0.5 = 2 ✓.' },
    { t: 'callout', kind: 'analogy', text: 'Ten friends can wash a pile of dishes much faster than one, but if one friend alone must first clear the table, that part takes as long as ever. However many friends help, the job cannot be faster than the table-clearing.' },
    { t: 'p', text: '**Gustafson’s law** gives a more hopeful view: when more processors are available, people usually run **bigger** problems, and the parallel part grows with the problem while the serial part stays small. Amdahl fixes the problem size; Gustafson fixes the time.' },
    { t: 'p', text: 'Multiprocessors are usually divided by how memory is shared. In a **shared-memory** (tightly coupled) system all processors use one address space; when the access time is the same for every processor it is called **UMA**, and when nearby memory is faster than far memory it is **NUMA**. In a **distributed-memory** (loosely coupled) system each processor has its own memory, and processors exchange data by messages. A multicore chip is a shared-memory multiprocessor on one chip, with private L1 caches and usually a shared last-level cache, which is why cache coherence protocols are needed to keep copies of the same data consistent.' },
    { t: 'callout', kind: 'tip', text: 'Amdahl’s law is the reason more cores do not always help: the serial part sets a hard limit of 1 ÷ (1 − f). If only 90 percent of a program runs in parallel, no number of cores can make it more than 10 times faster.' },
    { t: 'hinglish', text: 'Shared memory (UMA/SMP, NUMA) aur distributed memory (message passing). Multicore: ek chip par kai cores, shared last-level cache. Amdahl: speed-up = 1 ÷ ((1 − f) + f ÷ N), seema 1 ÷ (1 − f). Serial hissa speed-up ko rok deta hai.' },
    { t: 'check', id: 'p11c', q: { type: 'mcq', q: 'If 95 percent of a program is parallel, the maximum speed-up with unlimited processors is:', options: ['95', '20', '19', '100'], answer: 1, explain: '1 ÷ 0.05 = 20.' } }
  ] },
  { id: 'p12', title: '12. The Intel 8085 microprocessor', level: 1, blocks: [
    { t: 'p', text: 'The **Intel 8085** (1976) is an **8-bit** microprocessor: its data bus and ALU are 8 bits wide. It has a **16-bit address bus**, so it can address 2¹⁶ = **64 KB** of memory. It comes in a **40-pin** package and runs on a single **+5 V** supply. To save pins, the lower 8 address lines share pins with the data lines (**AD0–AD7**, multiplexed); the signal **ALE** (address latch enable) tells external hardware when these pins carry an address.' },
    { t: 'table', title: '8085 registers', head: ['Register', 'Size', 'Use'], rows: [['A (accumulator)', '8 bits', 'one operand and the result of most arithmetic and logic'], ['B, C, D, E, H, L', '8 bits each', 'general purpose; pairs BC, DE, HL hold 16-bit values (HL often holds a memory address)'], ['SP (stack pointer)', '16 bits', 'address of the top of the stack'], ['PC (program counter)', '16 bits', 'address of the next instruction'], ['Flag register', '5 flags used', 'S, Z, AC, P, CY']] },
    { t: 'table', title: 'The five 8085 flags', head: ['Flag', 'Set to 1 when'], rows: [['S (sign)', 'bit 7 of the result is 1 (negative in 2’s complement)'], ['Z (zero)', 'the result is 0'], ['AC (auxiliary carry)', 'there is a carry from bit 3 to bit 4 (used for BCD)'], ['P (parity)', 'the result has an even number of 1s'], ['CY (carry)', 'there is a carry out of bit 7 (or a borrow)']] },
    { t: 'p', text: 'The 8085 has five hardware interrupts: **TRAP** (non-maskable, highest priority), **RST 7.5**, **RST 6.5**, **RST 5.5** and **INTR**. Its instructions fall into five groups: data transfer (MOV, MVI, LDA, STA), arithmetic (ADD, SUB, INR, DCR), logical (ANA, ORA, XRA, CMP), branch (JMP, JZ, CALL, RET) and machine control (HLT, NOP, EI, DI).' },
    { t: 'example', n: '12.1', level: 1, title: 'Flags after an addition',
      problem: 'The 8085 adds 9AH and 76H. What is the result in A, and which flags are set?',
      steps: ['9A + 76 = 110H: A = 10H (0001 0000), and a carry comes out of bit 7 → CY = 1.', 'Result is not zero → Z = 0; bit 7 is 0 → S = 0.', 'Low nibbles A + 6 = 16 → carry from bit 3 → AC = 1.', '0001 0000 has one 1 (odd) → P = 0.'],
      answer: 'A = 10H; CY = 1, AC = 1, S = 0, Z = 0, P = 0', verify: '0x9A + 0x76 = 154 + 118 = 272 = 0x110 ✓.' },
    { t: 'callout', kind: 'analogy', text: 'The accumulator is the 8085’s work table: almost every calculation is laid out on it, and the flags are small signal lights that switch on to report what the last calculation looked like (zero, negative, carried over and so on).' },
    { t: 'p', text: 'Timing on the 8085 is counted in three levels. A **T-state** is one clock period. A **machine cycle** is one bus operation, such as an opcode fetch (4 T-states) or a memory read (3 T-states). An **instruction cycle** is all the machine cycles of one instruction. For example, MVI A, 32H needs an opcode fetch and one memory read, so 4 + 3 = 7 T-states; at a 3 MHz clock one T-state is about 0.333 µs, so the instruction takes about 2.33 µs. The 8085 fetches and executes one instruction at a time with no overlap, which is the point where the 8086’s instruction queue brings in an early form of pipelining.' },
    { t: 'callout', kind: 'warn', text: 'Do not confuse the 8085’s 8-bit data bus with its 16-bit address bus. Questions often ask for the addressable memory (64 KB, from the 16 address lines), not the word size (8 bits).' },
    { t: 'hinglish', text: '8085: 8-bit processor, 16-bit address bus (64 KB), 40 pins, +5 V, AD0–AD7 multiplexed (ALE). Registers: A, B, C, D, E, H, L, SP, PC. Paanch flags: S, Z, AC, P, CY. Paanch interrupts: TRAP (non-maskable), RST 7.5, 6.5, 5.5, INTR.' },
    { t: 'check', id: 'p12c', q: { type: 'mcq', q: 'How many flags does the 8085 have?', options: ['5', '6', '8', '9'], answer: 0, explain: 'S, Z, AC, P and CY.' } }
  ] },
  { id: 'p13', title: '13. The Intel 8086 and the physical address', level: 2, blocks: [
    { t: 'p', text: 'The **Intel 8086** (1978) is a **16-bit** microprocessor with a **16-bit data bus** and a **20-bit address bus**, so it can address 2²⁰ = **1 MB**. It is split into two units that work in parallel: the **bus interface unit (BIU)** fetches instruction bytes into a **6-byte queue** and handles memory, while the **execution unit (EU)** decodes and executes. This prefetching overlaps fetch with execute, an early form of pipelining.' },
    { t: 'svg', title: 'Two units', svg: biuSvg, caption: 'The BIU forms 20-bit addresses from 16-bit registers by shifting the segment left one hex digit.' },
    { t: 'p', text: 'All 8086 registers are 16 bits, but addresses need 20 bits. The solution is **segmentation**: memory is divided into segments of up to 64 KB, each starting at an address that is a multiple of 16. A **segment register** (CS for code, DS for data, SS for stack, ES for extra data) holds the segment’s start divided by 16, and an **offset** (such as IP, SP, SI, DI or BX) gives the position inside it.' },
    { t: 'formula', name: '8086 physical address', html: 'physical address = segment × 10H + offset &nbsp; (shift the segment left by one hex digit, then add)', vars: [['segment', '16-bit value in CS, DS, SS or ES'], ['offset', '16-bit effective address']] },
    { t: 'example', n: '13.1', level: 1, title: 'Code address',
      engine: { fn: 'phys8086', args: ['1000', '2345'], expect: { physical: '12345' } },
      problem: 'CS = 1000H and IP = 2345H. Find the physical address of the next instruction.',
      steps: ['1000H × 10H = 10000H.', '10000H + 2345H = 12345H.'],
      answer: '12345H', verify: 'The code segment spans 10000H to 1FFFFH, and 12345H lies inside ✓.' },
    { t: 'example', n: '13.2', level: 1, title: 'Data address',
      engine: { fn: 'phys8086', args: ['2000', '0050'], expect: { physical: '20050' } },
      problem: 'DS = 2000H and the offset is 0050H. Find the physical address.',
      steps: ['2000H × 10H = 20000H; + 0050H = 20050H.'],
      answer: '20050H', verify: 'Not 2050H: the segment is multiplied by 16, not 10 ✓.' },
    { t: 'example', n: '13.3', level: 2, title: 'Segment range',
      engine: { fn: 'phys8086', args: ['3000', 'FFFF'], expect: { physical: '3FFFF', segmentBase: '30000' } },
      problem: 'What range of physical addresses can DS = 3000H reach?',
      steps: ['Lowest: 30000H + 0000H = 30000H.', 'Highest: 30000H + FFFFH = 3FFFFH (64 KB in all).'],
      answer: '30000H to 3FFFFH', verify: '3FFFF − 30000 + 1 = 10000H = 65,536 bytes ✓.' },
    { t: 'example', n: '13.4', level: 3, title: 'Wrap-around',
      engine: { fn: 'phys8086', args: ['FFFF', '0010'], expect: { physical: '00000' } },
      problem: 'On the 8086, what physical address does FFFFH:0010H give?',
      steps: ['FFFF0H + 0010H = 100000H, which needs 21 bits.', 'The 8086 has only 20 address lines, so the carry is lost → 00000H.'],
      answer: '00000H', verify: 'Address arithmetic wraps around at 1 MB on the 8086 ✓.' },
    { t: 'table', title: '8085 and 8086 compared', head: ['', '8085', '8086'], rows: [['Year', '1976', '1978'], ['Word size', '8-bit', '16-bit'], ['Data bus', '8 bits (multiplexed AD0–AD7)', '16 bits (multiplexed AD0–AD15)'], ['Address bus', '16 bits → 64 KB', '20 bits → 1 MB'], ['Flags', '5 (S, Z, AC, P, CY)', '9: 6 status (CF, PF, AF, ZF, SF, OF) + 3 control (TF, IF, DF)'], ['Prefetch / pipelining', 'none', '6-byte queue in the BIU'], ['Memory organisation', 'flat 64 KB', 'segmented (CS, DS, SS, ES)'], ['Pins', '40', '40 (minimum and maximum modes)']] },
    { t: 'callout', kind: 'analogy', text: 'A segment and offset are like a building number and a room number. The building number (segment) tells you where the building starts; the room number (offset) counts from there. Two different building-and-room pairs can name the same room, just as different segment:offset pairs can give the same physical address.' },
    { t: 'callout', kind: 'warn', text: 'Multiply the segment by 10H (sixteen), not by 10 decimal. In hex this just means writing one 0 after the segment before adding.' },
    { t: 'p', text: 'A pair written as segment:offset, such as 1000H:2345H, is called a **logical address**. Because segments start every 16 bytes and may overlap, many different logical addresses point to the same physical byte. For example, 1000H:2345H and 1234H:0005H both give 12345H (10000H + 2345H and 12340H + 0005H). This is why a question that asks for “the” logical address of a physical address usually fixes the segment value first. Overlapping also lets a small program use one segment for code, data and stack together.' },
    { t: 'callout', kind: 'tip', text: 'To add a segment and an offset quickly, write the segment in hex and put a 0 after it, then add the offset in hex. For 1000H:2345H: 10000H + 2345H = 12345H.' },
    { t: 'hinglish', text: '8086: 16-bit, 20-bit address bus (1 MB). BIU (6-byte queue, segment registers) aur EU (general registers, ALU, flags) saath kaam karte hain. Physical address = segment × 10H + offset; jaise 1000H:2345H = 12345H. Nau flags: 6 status, 3 control (TF, IF, DF).' },
    { t: 'check', id: 'p13c', q: { type: 'mcq', q: 'SS = 4000H and SP = 0100H. The stack top is at:', options: ['4100H', '40100H', '41000H', '04100H'], answer: 1, explain: '40000H + 0100H.' } },
    { t: 'lab', lab: 'pipeline', name: 'Pipelining lab', text: 'Pipeline time, speed-up and efficiency with equal or unequal stages, the space-time diagram, stalls and CPI, hazards in a code sequence, Amdahl’s law and the 8086 physical address.' }
  ] }
  ],
  exam: {
    prelims: ['Pipeline stages; latency vs throughput', 'Cycles k + n − 1; speed-up, efficiency, throughput; maximum speed-up k', 'Unequal stages: cycle = slowest + latch', 'Structural, data and control hazards', 'RAW, WAR, WAW; renaming', 'Stalls, forwarding, load-use hazard, scheduling', 'Branch penalty; predict not taken, 1-bit and 2-bit predictors, BTB, delayed branch', 'CPI with stalls; speed-up ≈ k ÷ CPI; CPU time and MIPS', 'Superscalar, superpipelined, VLIW', 'Flynn’s classification; vector and array processors; GPUs', 'UMA, NUMA, multicore; Amdahl’s law', '8085: buses, registers, flags, interrupts', '8086: BIU, EU, queue, segments, physical address, flags'],
    mains: [], pyqIds: [],
    note: 'No previous-year question text on this topic is available in this project’s verified sources, so none is shown as a PYQ. Pipeline stages and formulas, hazards, Flynn’s classification, multicore and the 8085/8086 overview are listed under pipelining and parallelism in the STET and TRE Computer Science syllabi (as reported; see the Official syllabus register).'
  },
  summary: {
    points: ['Pipelining overlaps stages of different instructions; it raises throughput, not single-instruction speed.', 'n instructions on k stages take k + n − 1 cycles; maximum speed-up is k.', 'Speed-up = nk ÷ (k + n − 1); efficiency = speed-up ÷ k; throughput = n ÷ total time.', 'With unequal stages, cycle = slowest stage + latch delay.', 'Hazards: structural (hardware), data (values), control (branches).', 'RAW is the true dependence; WAR and WAW are name dependences removed by renaming.', 'Forwarding removes most RAW stalls; a load-use still costs one cycle.', 'Branch penalties are cut by prediction (2-bit counters, BTB), delayed branches and early resolution.', 'CPI = 1 + stall cycles per instruction; speed-up ≈ k ÷ CPI.', 'Superscalar and VLIW issue several instructions per cycle (IPC > 1).', 'Flynn: SISD, SIMD, MISD, MIMD.', 'Amdahl: speed-up = 1 ÷ ((1 − f) + f ÷ N), limited to 1 ÷ (1 − f).', '8085: 8-bit, 64 KB, 5 flags; 8086: 16-bit, 1 MB, 9 flags, physical = segment × 10H + offset.'],
    dates: [['1966', 'Flynn’s classification'], ['1967', 'Amdahl’s law presented'], ['1976', 'Intel 8085'], ['1978', 'Intel 8086']],
    terms: [['Latch', 'pipeline register between stages'], ['Bubble', 'a stall cycle with no useful work'], ['Forwarding', 'passing a result straight to a later instruction'], ['Load-use hazard', 'using a loaded value in the next instruction'], ['Branch penalty', 'cycles lost on a branch'], ['BTB', 'branch target buffer'], ['IPC', 'instructions per cycle'], ['Superscalar', 'several instructions issued per cycle'], ['VLIW', 'very long instruction word'], ['NUMA', 'non-uniform memory access'], ['BIU', 'bus interface unit of the 8086'], ['ALE', 'address latch enable of the 8085']],
    memory: ['k + n − 1 cycles; max speed-up k.', 'Slowest + latch = cycle.', 'S-D-C: structural, data, control.', 'RAW true; WAR, WAW names.', 'Load-use = 1 stall.', 'CPI = 1 + stalls.', 'Amdahl: 1 ÷ ((1 − f) + f ÷ N).', '8086: seg × 10H + off.']
  },
  formulaSheet: [['Cycles', 'k + n − 1'], ['Pipelined time', '(k + n − 1)·tp'], ['Non-pipelined time', 'n × k × tp (or n × sum of stages)'], ['Speed-up', 'nk ÷ (k + n − 1) → k'], ['Efficiency', 'speed-up ÷ k'], ['Throughput', 'n ÷ total time'], ['Unequal stages', 'cycle = max delay + latch'], ['Cycles with stalls', 'k + n − 1 + stalls'], ['CPI with stalls', '1 + Σ fraction × penalty'], ['Speed-up with stalls', 'k ÷ CPI'], ['CPU time', 'IC × CPI ÷ clock rate'], ['MIPS', 'MHz ÷ CPI'], ['Amdahl', '1 ÷ ((1 − f) + f ÷ N)'], ['8086 address', 'segment × 10H + offset']],
  practice: [
    { id: 'q1', type: 'mcq', difficulty: 'E', q: 'The maximum ideal speed-up of a k-stage pipeline is:', options: ['1', 'k', '2k', 'n'], answer: 1, explain: 'Speed-up approaches k for large n.', label: 'AI-generated practice' },
    { id: 'q2', type: 'mcq', difficulty: 'E', q: 'A 5-stage pipeline runs 10 instructions. Cycles needed:', options: ['50', '14', '15', '10'], answer: 1, explain: '5 + 10 − 1.', label: 'AI-generated practice', engine: { fn: 'pipePerf', args: [{ k: 5, n: 10, tp: 1 }], expect: { cycles: 14 } } },
    { id: 'q3', type: 'mcq', difficulty: 'M', q: 'A 4-stage pipeline with a 20 ns cycle runs 50 instructions. Total time:', options: ['1060 ns', '4000 ns', '1000 ns', '1080 ns'], answer: 0, explain: '53 × 20.', label: 'AI-generated practice', engine: { fn: 'pipePerf', args: [{ k: 4, n: 50, tp: 20 }], expect: { pipelined: 1060 } } },
    { id: 'q4', type: 'mcq', difficulty: 'M', q: 'A 6-stage pipeline runs 100 instructions. Speed-up over non-pipelined (same total time per instruction):', options: ['6', '5.71', '5.5', '6.25'], answer: 1, explain: '600 ÷ 105 ≈ 5.71.', label: 'AI-generated practice', engine: { fn: 'pipePerf', args: [{ k: 6, n: 100, tp: 1 }], expect: { speedup: 5.714285714 } } },
    { id: 'q5', type: 'mcq', difficulty: 'M', q: 'Efficiency of a 4-stage pipeline running 4 instructions:', options: ['100 percent', '57 percent', '75 percent', '25 percent'], answer: 1, explain: 'S = 16 ÷ 7 ≈ 2.29; ÷ 4 ≈ 0.57.', label: 'AI-generated practice', engine: { fn: 'pipePerf', args: [{ k: 4, n: 4, tp: 1 }], expect: { efficiency: 0.571428571 } } },
    { id: 'q6', type: 'mcq', difficulty: 'E', q: 'Stage delays 4, 6, 5 and 3 ns with no latch delay. The clock cycle is:', options: ['4 ns', '6 ns', '18 ns', '3 ns'], answer: 1, explain: 'The slowest stage.', label: 'AI-generated practice', engine: { fn: 'pipePerf', args: [{ delays: [4, 6, 5, 3], latch: 0, n: 1 }], expect: { cycle: 6 } } },
    { id: 'q7', type: 'mcq', difficulty: 'M', q: 'Stages of 10, 20, 15 and 25 ns with a 5 ns latch. The clock cycle is:', options: ['25 ns', '30 ns', '70 ns', '20 ns'], answer: 1, explain: '25 + 5.', label: 'AI-generated practice', engine: { fn: 'pipePerf', args: [{ delays: [10, 20, 15, 25], latch: 5, n: 1 }], expect: { cycle: 30 } } },
    { id: 'q8', type: 'mcq', difficulty: 'H', q: 'For the stages of q7, the maximum speed-up over an unpipelined unit taking 70 ns per instruction is about:', options: ['4', '2.33', '2.8', '3.5'], answer: 1, explain: '70 ÷ 30.', label: 'AI-generated practice', engine: { fn: 'pipePerf', args: [{ delays: [10, 20, 15, 25], latch: 5, n: 1 }], expect: { maxSpeedup: 2.333333333 } } },
    { id: 'q9', type: 'mcq', difficulty: 'E', q: 'Pipelining does NOT reduce:', options: ['total time for many instructions', 'the latency of one instruction', 'average time per instruction', 'CPI towards 1'], answer: 1, explain: 'Each instruction still passes all stages.', label: 'AI-generated practice' },
    { id: 'q10', type: 'mcq', difficulty: 'E', q: 'Two instructions needing the same memory port in one cycle cause a:', options: ['data hazard', 'structural hazard', 'control hazard', 'WAR hazard'], answer: 1, explain: 'A hardware conflict.', label: 'AI-generated practice' },
    { id: 'q11', type: 'mcq', difficulty: 'E', q: 'Reading a register before an earlier instruction has written it is a:', options: ['RAW hazard', 'WAR hazard', 'WAW hazard', 'structural hazard'], answer: 0, explain: 'Read after write.', label: 'AI-generated practice' },
    { id: 'q12', type: 'mcq', difficulty: 'M', q: 'I1: MUL R3, R1, R2; I2: ADD R1, R4, R5. The hazard is:', options: ['RAW on R1', 'WAR on R1', 'WAW on R1', 'none'], answer: 1, explain: 'I2 writes R1, which I1 reads.', label: 'AI-generated practice', engine: { fn: 'hazards', args: ['MUL R3, R1, R2; ADD R1, R4, R5'], expect: { war: 1, raw: 0, waw: 0 } } },
    { id: 'q13', type: 'mcq', difficulty: 'M', q: 'I1: ADD R2, R3, R4; I2: SUB R2, R5, R6. The hazard is:', options: ['RAW', 'WAR', 'WAW', 'none'], answer: 2, explain: 'Both write R2.', label: 'AI-generated practice', engine: { fn: 'hazards', args: ['ADD R2, R3, R4; SUB R2, R5, R6'], expect: { waw: 1, raw: 0 } } },
    { id: 'q14', type: 'mcq', difficulty: 'H', q: 'How many RAW hazards in: ADD R1, R2, R3; SUB R4, R1, R2; MUL R5, R4, R1?', options: ['1', '2', '3', '0'], answer: 2, explain: 'R1 to I2, R1 to I3, R4 to I3.', label: 'AI-generated practice', engine: { fn: 'hazards', args: ['ADD R1, R2, R3; SUB R4, R1, R2; MUL R5, R4, R1'], expect: { raw: 3 } } },
    { id: 'q15', type: 'mcq', difficulty: 'M', q: 'Register renaming removes:', options: ['RAW hazards', 'WAR and WAW hazards', 'structural hazards', 'branch penalties'], answer: 1, explain: 'They are name dependences.', label: 'AI-generated practice' },
    { id: 'q16', type: 'mcq', difficulty: 'E', q: 'Operand forwarding is used to reduce:', options: ['control hazards', 'data hazards', 'structural hazards', 'cache misses'], answer: 1, explain: 'Results go straight to the next instruction.', label: 'AI-generated practice' },
    { id: 'q17', type: 'mcq', difficulty: 'M', q: 'With forwarding, a load followed at once by a use of the loaded register needs:', options: ['0 stalls', '1 stall', '2 stalls', '3 stalls'], answer: 1, explain: 'The data is ready only after MEM.', label: 'AI-generated practice' },
    { id: 'q18', type: 'mcq', difficulty: 'M', q: '8 instructions on a 5-stage pipeline with 3 stall cycles take:', options: ['12 cycles', '15 cycles', '40 cycles', '11 cycles'], answer: 1, explain: '5 + 8 − 1 + 3.', label: 'AI-generated practice', engine: { fn: 'pipeStall', args: [5, 8, 3], expect: { cycles: 15 } } },
    { id: 'q19', type: 'mcq', difficulty: 'E', q: 'Branch prediction addresses:', options: ['data hazards', 'control hazards', 'structural hazards', 'memory leaks'], answer: 1, explain: 'It guesses the outcome of branches.', label: 'AI-generated practice' },
    { id: 'q20', type: 'mcq', difficulty: 'M', q: '25 percent of instructions are branches, all with a 2-cycle penalty. CPI (base 1):', options: ['1.25', '1.5', '2', '0.5'], answer: 1, explain: '1 + 0.25 × 2.', label: 'AI-generated practice', engine: { fn: 'branchCpi', args: [0.25, 1, 2], expect: { cpi: 1.5 } } },
    { id: 'q21', type: 'mcq', difficulty: 'H', q: 'Branches 20 percent, 40 percent taken, predict-not-taken, penalty 3. CPI:', options: ['1.24', '1.6', '1.12', '1.36'], answer: 0, explain: '1 + 0.2 × 0.4 × 3.', label: 'AI-generated practice', engine: { fn: 'branchCpi', args: [0.2, 0.4, 3], expect: { cpi: 1.24 } } },
    { id: 'q22', type: 'mcq', difficulty: 'M', q: 'A 2-bit predictor changes its prediction after:', options: ['every wrong guess', 'two wrong guesses in a row', 'four branches', 'never'], answer: 1, explain: 'It saturates at strongly taken or not taken.', label: 'AI-generated practice' },
    { id: 'q23', type: 'mcq', difficulty: 'M', q: 'In a delayed branch, the slot after the branch is:', options: ['always flushed', 'always executed', 'used for the target', 'left empty by hardware'], answer: 1, explain: 'The compiler fills it with a useful instruction.', label: 'AI-generated practice' },
    { id: 'q24', type: 'mcq', difficulty: 'H', q: 'A 5-stage pipeline has CPI 1.25. Its approximate speed-up over the unpipelined machine:', options: ['5', '4', '6.25', '3.75'], answer: 1, explain: '5 ÷ 1.25.', label: 'AI-generated practice', engine: { fn: 'pipeCpi', args: [1, [[0.25, 1]], 5], expect: { speedup: 4 } } },
    { id: 'q25', type: 'mcq', difficulty: 'M', q: '2 million instructions, CPI 1.5, 1 GHz clock. CPU time:', options: ['1.5 ms', '3 ms', '2 ms', '0.75 ms'], answer: 1, explain: '3 × 10⁶ cycles ÷ 10⁹.', label: 'AI-generated practice', engine: { fn: 'cpuPerf', args: [2000000, 1.5, 1000], expect: { ms: 3 } } },
    { id: 'q26', type: 'mcq', difficulty: 'M', q: 'A 400 MHz processor with CPI 2 has a MIPS rating of:', options: ['800', '200', '400', '100'], answer: 1, explain: '400 ÷ 2.', label: 'AI-generated practice', engine: { fn: 'cpuPerf', args: [1, 2, 400], expect: { mips: 200 } } },
    { id: 'q27', type: 'mcq', difficulty: 'E', q: 'A processor that issues several instructions per cycle using multiple pipelines is:', options: ['superpipelined', 'superscalar', 'SISD only', 'microprogrammed'], answer: 1, explain: 'IPC can exceed 1.', label: 'AI-generated practice' },
    { id: 'q28', type: 'mcq', difficulty: 'E', q: 'A GPU applying one operation to many pixels is:', options: ['SISD', 'SIMD', 'MISD', 'MIMD'], answer: 1, explain: 'Single instruction, multiple data.', label: 'AI-generated practice' },
    { id: 'q29', type: 'mcq', difficulty: 'E', q: 'Which Flynn class has the fewest real examples?', options: ['SISD', 'SIMD', 'MISD', 'MIMD'], answer: 2, explain: 'MISD is mostly theoretical.', label: 'AI-generated practice' },
    { id: 'q30', type: 'mcq', difficulty: 'M', q: 'A shared-memory system where every processor reaches all memory in equal time is:', options: ['NUMA', 'UMA', 'a cluster', 'MISD'], answer: 1, explain: 'Uniform memory access (SMP).', label: 'AI-generated practice' },
    { id: 'q31', type: 'mcq', difficulty: 'M', q: '75 percent of a program is parallel. Speed-up on 3 processors (Amdahl):', options: ['3', '2', '2.25', '1.75'], answer: 1, explain: '1 ÷ (0.25 + 0.25).', label: 'AI-generated practice', engine: { fn: 'amdahl', args: [0.75, 3], expect: { speedup: 2 } } },
    { id: 'q32', type: 'mcq', difficulty: 'M', q: '95 percent of a program is parallel. The speed-up limit with unlimited processors is:', options: ['95', '20', '19', '100'], answer: 1, explain: '1 ÷ 0.05.', label: 'AI-generated practice', engine: { fn: 'amdahl', args: [0.95, 1000000000], expect: { limit: 20 } } },
    { id: 'q33', type: 'mcq', difficulty: 'H', q: 'What parallel fraction gives a speed-up of 2 on 4 processors?', options: ['50 percent', '66.7 percent', '75 percent', '80 percent'], answer: 1, explain: '(1 − 1/2) ÷ (1 − 1/4) = 2/3.', label: 'AI-generated practice', engine: { fn: 'amdahlFraction', args: [2, 4], expect: { f: 0.666666667 } } },
    { id: 'q34', type: 'mcq', difficulty: 'E', q: 'The 8085 microprocessor has an address bus of:', options: ['8 bits', '16 bits', '20 bits', '32 bits'], answer: 1, explain: 'It addresses 64 KB.', label: 'AI-generated practice' },
    { id: 'q35', type: 'mcq', difficulty: 'M', q: 'The non-maskable interrupt of the 8085 is:', options: ['INTR', 'RST 7.5', 'TRAP', 'RST 5.5'], answer: 2, explain: 'TRAP has the highest priority and cannot be masked.', label: 'AI-generated practice' },
    { id: 'q36', type: 'mcq', difficulty: 'E', q: 'The 8086 can address up to:', options: ['64 KB', '1 MB', '16 MB', '4 GB'], answer: 1, explain: '20 address lines.', label: 'AI-generated practice' },
    { id: 'q37', type: 'mcq', difficulty: 'M', q: 'DS = 1234H and the offset is 0022H. The physical address is:', options: ['12362H', '1256H', '12340H', '3456H'], answer: 0, explain: '12340H + 0022H.', label: 'AI-generated practice', engine: { fn: 'phys8086', args: ['1234', '0022'], expect: { physical: '12362' } } },
    { id: 'q38', type: 'mcq', difficulty: 'E', q: 'The 8086 instruction queue holds:', options: ['2 bytes', '4 bytes', '6 bytes', '8 bytes'], answer: 2, explain: 'The BIU prefetches up to 6 bytes.', label: 'AI-generated practice' },
    { id: 'q39', type: 'mcq', difficulty: 'M', q: 'Which is a control flag of the 8086?', options: ['CF', 'ZF', 'DF', 'PF'], answer: 2, explain: 'TF, IF and DF are the control flags.', label: 'AI-generated practice' }
  ],
  flashcards: [
    { q: 'Five pipeline stages?', a: 'IF, ID, EX, MEM, WB.' }, { q: 'Cycles for n instructions, k stages?', a: 'k + n − 1.' },
    { q: 'Pipeline speed-up?', a: 'nk ÷ (k + n − 1); at most k.' }, { q: 'Efficiency?', a: 'Speed-up ÷ k.' },
    { q: 'Clock with unequal stages?', a: 'Slowest stage + latch delay.' }, { q: 'Three hazards?', a: 'Structural, data, control.' },
    { q: 'RAW, WAR, WAW?', a: 'True dependence; anti; output (the last two are name dependences).' }, { q: 'Forwarding?', a: 'Pass the EX result straight to the next ALU input.' },
    { q: 'Load-use stall with forwarding?', a: '1 cycle.' }, { q: 'Branch penalty fixes?', a: 'Predict not taken, 1- or 2-bit prediction, BTB, delayed branch, early resolution.' },
    { q: 'CPI with stalls?', a: '1 + Σ fraction × stall cycles.' }, { q: 'Superscalar vs VLIW?', a: 'Hardware issues several per cycle vs compiler packs operations.' },
    { q: 'Flynn’s classes?', a: 'SISD, SIMD, MISD, MIMD.' }, { q: 'Amdahl’s law?', a: '1 ÷ ((1 − f) + f ÷ N); limit 1 ÷ (1 − f).' },
    { q: '8085 basics?', a: '8-bit, 16-bit address bus (64 KB), 40 pins, 5 flags.' }, { q: '8085 flags?', a: 'S, Z, AC, P, CY.' },
    { q: '8086 basics?', a: '16-bit, 20-bit address bus (1 MB), BIU + EU, 6-byte queue, 9 flags.' }, { q: '8086 physical address?', a: 'Segment × 10H + offset.' }
  ]
});
})();
