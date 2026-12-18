/* FULL CHAPTER — ALU Design and Microcontrollers (8051) (STET Paper II CS, unit "Computer Organization & Architecture").
   Fills two gaps listed on the Syllabus page: "ALU design" and "Microcontrollers (8051 overview, microprocessor vs microcontroller)".
   Written for Bihar Exam Academy 2027 (original explanations). Numerical worked examples carry an `engine` spec that
   tests/tests.html ("ALU chapter") recomputes with app/js/engines.js. Practice questions are AI-generated (labelled). */
(function () {
var S = 'font-family:var(--sans)';
function t(x, y, s, o) { o = o || {}; return '<text x="' + x + '" y="' + y + '" font-size="' + (o.size || 13) + '"' + (o.anchor ? ' text-anchor="' + o.anchor + '"' : '') + (o.bold ? ' font-weight="700"' : '') + (o.mono ? ' font-family="var(--mono)"' : '') + ' fill="' + (o.fill || 'var(--ink)') + '">' + s + '</text>'; }
var AR = '<defs><marker id="alu-ar" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="var(--ink2)"/></marker></defs>';
function arrow(d) { return '<path d="' + d + '" fill="none" stroke="var(--ink2)" stroke-width="2" marker-end="url(#alu-ar)"/>'; }

/* 1. ALU symbol with inputs and outputs */
var aluSvg = '<svg viewBox="0 0 600 300" role="img" aria-label="ALU symbol: a V-shaped block. Operands A and B enter at the top, the select lines S2 S1 S0 and carry-in enter from the left, the result F leaves at the bottom, and the status flags carry, zero, sign and overflow leave from the right." style="' + S + '">' + AR +
  '<path d="M170,70 L290,70 L300,95 L310,70 L430,70 L380,200 L220,200 Z" fill="var(--brand-soft)" stroke="var(--brand)" stroke-width="2.5"/>' + t(300, 150, 'ALU', { anchor: 'middle', bold: true, size: 22 }) +
  arrow('M230,20 L230,66') + arrow('M370,20 L370,66') + t(230, 16, 'A (n bits)', { anchor: 'middle', bold: true }) + t(370, 16, 'B (n bits)', { anchor: 'middle', bold: true }) +
  arrow('M60,120 L190,120') + t(20, 112, 'select S2 S1 S0', { size: 12, fill: 'var(--ink2)' }) + arrow('M60,160 L205,160') + t(20, 152, 'carry-in Cin', { size: 12, fill: 'var(--ink2)' }) +
  arrow('M300,200 L300,262') + t(300, 282, 'F = result (n bits)', { anchor: 'middle', bold: true }) +
  arrow('M405,135 L520,135') + t(430, 126, 'flags:', { size: 12, fill: 'var(--ink2)' }) + t(528, 126, 'C carry', { size: 12, fill: 'var(--ink2)' }) + t(528, 142, 'Z zero', { size: 12, fill: 'var(--ink2)' }) + t(528, 158, 'S sign', { size: 12, fill: 'var(--ink2)' }) + t(528, 174, 'V overflow', { size: 12, fill: 'var(--ink2)' }) +
  '</svg>';

/* 2. 4-bit adder-subtractor: XOR gates on B, M also feeds carry-in */
var addSubSvg = (function () {
  var o = '<svg viewBox="0 0 640 300" role="img" aria-label="4-bit adder-subtractor. Each bit of B passes through an XOR gate whose other input is the mode line M. M also feeds the carry-in of the lowest full adder. With M equal to 0 the circuit adds A plus B; with M equal to 1 it adds A plus the inverted B plus 1, which is A minus B. Overflow is the XOR of the last two carries." style="' + S + '">' + AR;
  var xs = [460, 340, 220, 100];
  for (var i = 0; i < 4; i++) {
    var x = xs[i];
    o += '<rect x="' + (x - 40) + '" y="150" width="80" height="60" rx="6" fill="var(--surface)" stroke="var(--brand)" stroke-width="2"/>' + t(x, 185, 'FA' + i, { anchor: 'middle', bold: true });
    o += '<circle cx="' + (x + 20) + '" cy="' + 97 + '" r="9" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="2"/>' + t(x + 20, 102, '⊕', { anchor: 'middle', size: 14, fill: 'var(--accent)' });
    o += t(x + 8, 74, 'B' + i, { anchor: 'middle', size: 12 }) + '<path d="M' + (x + 10) + ',79 L' + (x + 15) + ',89" stroke="var(--ink2)" stroke-width="1.5"/>';
    o += arrow('M' + (x + 20) + ',106 L' + (x + 20) + ',146') + t(x + 26, 130, 'XOR', { size: 10, fill: 'var(--muted)' });
    o += t(x - 20, 75, 'A' + i, { anchor: 'middle', size: 12 }) + arrow('M' + (x - 20) + ',80 L' + (x - 20) + ',146');
    o += arrow('M' + x + ',210 L' + x + ',252') + t(x, 270, 'S' + i, { anchor: 'middle', bold: true });
    if (i < 3) o += arrow('M' + (x - 40) + ',180 L' + (xs[i + 1] + 42) + ',180') + t(x - 60, 172, 'C' + (i + 1), { anchor: 'middle', size: 11, fill: 'var(--ink2)' });
  }
  o += '<path d="M600,40 L50,40" stroke="var(--accent)" stroke-width="2"/>' + t(606, 44, 'M', { bold: true, fill: 'var(--accent)' });
  xs.forEach(function (x) { o += '<path d="M' + (x + 30) + ',40 L' + (x + 30) + ',80 L' + (x + 26) + ',90" stroke="var(--accent)" stroke-width="1.5" fill="none"/>'; });
  o += '<path d="M585,40 L585,180" stroke="var(--accent)" stroke-width="2"/>' + arrow('M585,180 L502,180') + t(560, 196, 'Cin = M', { anchor: 'middle', size: 11, fill: 'var(--ink2)' });
  o += arrow('M60,180 L20,180') + t(36, 172, 'C4', { anchor: 'middle', size: 11, fill: 'var(--ink2)' });
  o += t(140, 294, 'M = 0: S = A + B', { anchor: 'middle', size: 12, bold: true }) + t(340, 294, 'M = 1: S = A + B′ + 1 = A − B', { anchor: 'middle', size: 12, bold: true }) + t(540, 294, 'V = C4 ⊕ C3', { anchor: 'middle', size: 12, bold: true });
  return o + '</svg>';
})();

/* 3. 8051 block diagram */
var mcuSvg = (function () {
  function blk(x, y, w, h, label, sub, fill) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="6" fill="' + (fill || 'var(--surface)') + '" stroke="var(--brand)" stroke-width="2"/>' + t(x + w / 2, y + h / 2 - (sub ? 2 : -5), label, { anchor: 'middle', bold: true, size: 13 }) + (sub ? t(x + w / 2, y + h / 2 + 15, sub, { anchor: 'middle', size: 11, fill: 'var(--ink2)' }) : ''); }
  var o = '<svg viewBox="0 0 680 330" role="img" aria-label="Block diagram of the 8051 microcontroller. On one chip: an 8-bit CPU, 4 KB on-chip ROM for the program, 128 bytes of on-chip RAM, two 16-bit timer/counters, a serial port, an interrupt control block, an oscillator, and four 8-bit I/O ports P0 to P3, all joined by an internal bus." style="' + S + '">';
  o += '<rect x="10" y="10" width="660" height="300" rx="10" fill="none" stroke="var(--line)" stroke-dasharray="6 4"/>' + t(20, 30, 'one chip (40-pin DIP)', { size: 11, fill: 'var(--muted)' });
  o += blk(250, 45, 180, 60, '8-bit CPU', 'ALU, A, B, PSW, PC, DPTR', 'var(--brand-soft)');
  o += blk(40, 45, 170, 60, 'On-chip ROM', '4 KB program memory') + blk(470, 45, 170, 60, 'On-chip RAM', '128 bytes data memory');
  o += '<rect x="40" y="140" width="600" height="18" rx="4" fill="var(--accent-soft)" stroke="var(--accent)"/>' + t(340, 153, 'internal 8-bit data bus', { anchor: 'middle', size: 11, fill: 'var(--ink2)' });
  o += blk(40, 185, 130, 55, 'Timer 0, Timer 1', 'two 16-bit') + blk(190, 185, 130, 55, 'Serial port', 'UART, full duplex') + blk(340, 185, 130, 55, 'Interrupt control', '5 sources') + blk(490, 185, 150, 55, 'Oscillator', 'crystal, 12 MHz');
  o += blk(40, 255, 600, 40, 'Four 8-bit I/O ports: P0 · P1 · P2 · P3  = 32 I/O lines', '', 'var(--surface2)');
  [125, 340, 555].forEach(function (x) { o += '<path d="M' + x + ',105 L' + x + ',140" stroke="var(--ink2)" stroke-width="2"/>'; });
  [105, 255, 405].forEach(function (x) { o += '<path d="M' + x + ',158 L' + x + ',185" stroke="var(--ink2)" stroke-width="2"/>'; });
  return o + '</svg>';
})();

/* 4. 8051 internal RAM map */
var ramSvg = (function () {
  var rows = [['80H–FFH', 'Special function registers (SFRs): A, B, PSW, SP, DPTR, P0–P3, TMOD …', 'var(--surface2)', 70], ['30H–7FH', 'General-purpose RAM (scratch pad), 80 bytes; stack usually here', 'var(--surface)', 70], ['20H–2FH', 'Bit-addressable RAM: 16 bytes = 128 bits (bit addresses 00H–7FH)', 'var(--accent-soft)', 50], ['00H–1FH', 'Four register banks (Bank 0–3) of R0–R7; PSW bits RS1 RS0 choose the bank', 'var(--brand-soft)', 60]];
  var o = '<svg viewBox="0 0 640 290" role="img" aria-label="8051 internal data memory map from the bottom: 00H to 1FH four register banks of eight registers R0 to R7; 20H to 2FH bit-addressable area of 16 bytes or 128 bits; 30H to 7FH general-purpose scratch-pad RAM of 80 bytes; above that, addresses 80H to FFH are the special function registers." style="' + S + '">';
  var y = 15;
  rows.forEach(function (r) { o += '<rect x="120" y="' + y + '" width="500" height="' + r[3] + '" fill="' + r[2] + '" stroke="var(--line)"/>' + t(110, y + r[3] / 2 + 5, r[0], { anchor: 'end', bold: true, size: 13 }) + t(135, y + r[3] / 2 + 5, r[1], { size: 12 }); y += r[3]; });
  o += t(370, y + 22, 'Lower 128 bytes (00H–7FH) = the 128 bytes of on-chip RAM; SFRs sit at 80H–FFH', { anchor: 'middle', size: 11, fill: 'var(--muted)' });
  return o + '</svg>';
})();

BEA.reg.lesson({
  id: 'cs-coa-alu-mcu', kind: 'full', exams: ['STET', 'TRE'], estMinutes: 300,
  title: 'ALU Design and Microcontrollers (8051)',
  sources: [
    { label: 'Standard texts this chapter is aligned with (concepts, not copied text): M. Morris Mano, Computer System Architecture, chapter on register transfer and micro-operations (arithmetic, logic and shift unit; the 4-bit ALU function table used in section 4); Mano, Digital Design, chapter on combinational logic (adders, carry look-ahead, adder-subtractor); Hamacher, Vranesic & Zaky, Computer Organization, chapter on arithmetic.' },
    { label: 'Mazidi, Mazidi & McKinlay, The 8051 Microcontroller and Embedded Systems (on-chip resources, memory map, PSW, timer and baud-rate calculations); Intel MCS-51 user documentation for the original 8051 features.' },
    { label: 'Syllabus: STET Computer Science (Paper II) unit "Computer Organization & Architecture" as reported (docs/OFFICIAL_SYLLABUS_REGISTER.md): "microprocessors and microcontrollers; gates and ALU design". This chapter fills the gaps "Microcontrollers" and "ALU design" shown on the Syllabus page.' },
    { label: 'Calculation engine: app/js/engines.js (E.cla, E.addSub, E.alu, E.flags8, E.timer51, E.baud51). Every engine-tagged example is recomputed by tests/tests.html → "ALU chapter".' }
  ],
  verifiedNote: 'Original explanations written for this platform. The ALU function table follows Mano’s Computer System Architecture design; 8051 facts follow the Intel MCS-51 family as described in Mazidi. The 8051 parity flag is set for an ODD number of 1s in A, unlike the 8085 — both conventions are stated where used. No verified previous-year question text on these topics is available in this project’s sources, so none is shown as a PYQ; all practice questions are labelled AI-generated.',
  intro: {
    about: 'The ALU (arithmetic logic unit) is the part of the CPU that actually calculates. This chapter builds one from parts you already know — full adders, XOR gates and multiplexers — and shows how select lines choose between add, subtract, increment, AND, OR and the rest, and how the status flags are set. The second half introduces the microcontroller: a complete small computer on one chip. You learn how it differs from a microprocessor, and the 8051’s architecture, memory map, registers, ports, timers and the standard timer and baud-rate calculations.',
    why: 'The STET Computer Science syllabus names “gates and ALU design” and “microprocessors and microcontrollers” in its Computer Organization unit. Questions are mostly one-liners (8051 RAM size, number of ports, Harvard vs von Neumann, carry look-ahead idea, overflow rule) plus short numericals (adder-subtractor result, flag values, timer initial value). You will also use these ideas when teaching Class 11–12 computer organisation.',
    outcomes: [
      'Describe what an ALU does, its inputs (A, B, select, carry-in) and outputs (F, flags)',
      'Build an n-bit ripple-carry adder and explain why its delay grows with n',
      'Compute generate, propagate and every carry of a carry look-ahead adder',
      'Use the XOR-based adder-subtractor to subtract with 2’s complement and detect overflow',
      'Read and use a 4-bit ALU function table (arithmetic and logic micro-operations)',
      'Find the carry, zero, sign, overflow, parity and auxiliary-carry flags after an addition',
      'Explain logical, arithmetic and circular shifts and shift-and-add multiplication',
      'Compare a microprocessor with a microcontroller, and von Neumann with Harvard architecture',
      'Describe the 8051: on-chip ROM and RAM, ports, timers, serial port, interrupts, memory map, PSW and register banks',
      'Compute 8051 machine-cycle time, timer initial values and the TH1 value for a baud rate'
    ],
    prereq: ['Half adder and full adder (chapter DL.4)', 'Multiplexers and decoders (chapter DL.4)', '2’s complement numbers (chapter DL.1)', 'CPU registers and the instruction cycle (chapter COA.1)']
  },
  topics: [
  /* ------------------------------------------------------------ 1 */
  { id: 'a1', title: '1. What the ALU does', level: 1, blocks: [
    { t: 'p', text: 'The CPU has three main parts: the **control unit** (decides what to do), the **registers** (hold data), and the **ALU** (does the arithmetic and logic). When an instruction such as ADD or AND is executed, the control unit sends the operands from registers to the ALU, sets the ALU’s **select lines** to choose the operation, and stores the result back.' },
    { t: 'svg', title: 'The ALU as a block', svg: aluSvg, caption: 'An ALU is a combinational circuit: its output depends only on its present inputs (no memory). The flags are stored afterwards in the status (flag) register.' },
    { t: 'p', text: 'The **width** of the ALU is the CPU’s word size: an 8-bit CPU (8085, 8051) has an 8-bit ALU, so it adds two 8-bit numbers in one step; a 64-bit CPU adds two 64-bit numbers in one step. Larger numbers on a small CPU are handled in pieces, using the carry flag to pass the carry from one piece to the next (this is what “add with carry” instructions are for).' },
    { t: 'p', text: 'Look at where the ALU works in the **instruction cycle**. In the fetch phase the instruction is brought from memory and decoded; in the execute phase the control unit routes the operands to the ALU, sets the select lines from the opcode, and lets the result settle. At the next clock edge the result is written into the destination register (often the **accumulator**) and the flags are latched. Because the ALU itself has no memory, it is the registers around it that hold everything between steps.' },
    { t: 'table', head: ['Kind of micro-operation', 'Examples'], rows: [['Arithmetic', 'add, subtract, increment, decrement, transfer'], ['Logic', 'AND, OR, XOR, NOT (complement)'], ['Shift', 'shift left, shift right, rotate (often a separate shifter beside the ALU)']] },
    { t: 'callout', kind: 'analogy', text: 'An ALU is like a calculator whose buttons are pressed by the control unit. The select lines are the buttons (+, −, AND …); A and B are the numbers typed in; F is the display; the flags are the little indicators such as “negative” or “error”.' },
    { t: 'hinglish', text: 'ALU = CPU ka calculator. Control unit select lines se batata hai kaunsa operation karna hai — add, subtract, AND, OR. Result F aata hai aur flags (carry, zero, sign, overflow) set hote hain.' },
    { t: 'check', id: 'a1c', q: { type: 'mcq', q: 'Which part of the CPU chooses the operation the ALU performs?', options: ['The ALU itself', 'The control unit, through the select lines', 'Main memory', 'The flag register'], answer: 1, explain: 'The control unit decodes the instruction and sets the ALU’s select lines.' } }
  ] },
  /* ------------------------------------------------------------ 2 */
  { id: 'a2', title: '2. Adders: ripple carry and carry look-ahead', level: 2, blocks: [
    { t: 'formula', html: 'S = A ⊕ B ⊕ C<sub>in</sub> &nbsp;&nbsp; C<sub>out</sub> = AB + C<sub>in</sub>(A ⊕ B)', name: 'Full adder', vars: [['A, B', 'the two bits'], ['C_in', 'carry from the bit below']] },
    { t: 'p', text: 'An n-bit **ripple-carry adder** chains n full adders: the carry-out of each stage is the carry-in of the next. It is simple, but the last sum bit cannot be correct until the carry has rippled through every stage, so the delay grows **in proportion to n**. If one carry stage takes 2 gate delays, a 16-bit ripple adder needs about 32 gate delays for its carry.' },
    { t: 'p', text: 'A **carry look-ahead (CLA) adder** computes every carry directly from the inputs. For each bit it forms a **generate** Gᵢ = AᵢBᵢ (this bit makes a carry by itself) and a **propagate** Pᵢ = Aᵢ ⊕ Bᵢ (this bit passes an incoming carry on). Then:' },
    { t: 'formula', html: 'C<sub>i+1</sub> = G<sub>i</sub> + P<sub>i</sub>C<sub>i</sub> &nbsp;⇒&nbsp; C<sub>1</sub> = G<sub>0</sub> + P<sub>0</sub>C<sub>0</sub>, &nbsp; C<sub>2</sub> = G<sub>1</sub> + P<sub>1</sub>G<sub>0</sub> + P<sub>1</sub>P<sub>0</sub>C<sub>0</sub>, &nbsp; S<sub>i</sub> = P<sub>i</sub> ⊕ C<sub>i</sub>', name: 'Carry look-ahead', vars: [['G_i', 'generate = A_i · B_i'], ['P_i', 'propagate = A_i ⊕ B_i']] },
    { t: 'p', text: 'Expanding each carry gives a two-level AND-OR expression of G, P and C₀ only, so all carries appear after a **fixed** small delay (about 3 gate levels after the inputs, plus one XOR for the sums), whatever the width. The cost is more gates and very wide gates for large n, so real CPUs use 4-bit CLA blocks joined in groups.' },
    { t: 'example', n: '2.1', level: 2, title: 'Carries of a 4-bit carry look-ahead adder',
      engine: { fn: 'cla', args: ['1011', '0110', 0], expect: { G: [0, 1, 0, 0], P: [1, 0, 1, 1], C: [0, 0, 1, 1, 1], sum: '0001', cout: 1 } },
      problem: 'Add A = 1011 and B = 0110 (C₀ = 0) with a carry look-ahead adder. Find every Gᵢ, Pᵢ and carry, and the sum.',
      recognise: 'Work from bit 0 (the rightmost bit). Write G and P for each bit first.',
      method: 'Gᵢ = AᵢBᵢ, Pᵢ = Aᵢ ⊕ Bᵢ; then C₁ … C₄ with Cᵢ₊₁ = Gᵢ + PᵢCᵢ; finally Sᵢ = Pᵢ ⊕ Cᵢ.',
      steps: ['Bits from the right: A = 1, 1, 0, 1 and B = 0, 1, 1, 0 for bits 0, 1, 2, 3.', 'G = (G₀, G₁, G₂, G₃) = (0, 1, 0, 0); P = (1, 0, 1, 1).', 'C₁ = G₀ + P₀C₀ = 0 + 1·0 = 0. C₂ = G₁ + P₁C₁ = 1. C₃ = G₂ + P₂C₂ = 0 + 1·1 = 1. C₄ = G₃ + P₃C₃ = 0 + 1·1 = 1.', 'S₀ = 1⊕0 = 1, S₁ = 0⊕0 = 0, S₂ = 1⊕1 = 0, S₃ = 1⊕1 = 0.'],
      answer: 'Sum S₃S₂S₁S₀ = 0001 with carry-out C₄ = 1, i.e. 10001₂ = 17.', verify: '1011 = 11, 0110 = 6, and 11 + 6 = 17 ✓.' },
    { t: 'table', title: 'Ripple carry vs carry look-ahead', head: ['Point', 'Ripple-carry adder', 'Carry look-ahead adder'], rows: [['Carry delay', 'grows with n (≈ 2n gate delays)', 'constant for one block (≈ 3–4 levels)'], ['Hardware', 'n full adders, least hardware', 'extra G/P logic; gates get very wide for large n'], ['Use', 'small or slow circuits', 'fast adders inside CPUs (in 4-bit groups)']] },
    { t: 'callout', kind: 'trap', text: 'Some books define propagate as Pᵢ = Aᵢ + Bᵢ (OR). That works for the carries, but the sum then needs Aᵢ ⊕ Bᵢ separately. With Pᵢ = Aᵢ ⊕ Bᵢ one signal serves both: Sᵢ = Pᵢ ⊕ Cᵢ.' },
    { t: 'check', id: 'a2c', q: { type: 'mcq', q: 'The main advantage of a carry look-ahead adder over a ripple-carry adder is:', options: ['fewer gates', 'carries are produced in constant time instead of rippling', 'it needs no full adders', 'it can only add 4 bits'], answer: 1, explain: 'All carries come from G, P and C₀ in a fixed number of gate levels.' } }
  ] },
  /* ------------------------------------------------------------ 3 */
  { id: 'a3', title: '3. Subtraction with the adder: the adder-subtractor and overflow', level: 2, blocks: [
    { t: 'p', text: 'Computers subtract by adding the **2’s complement**: A − B = A + B′ + 1, where B′ is B with every bit inverted. One extra XOR gate per bit turns an adder into an adder-subtractor: each Bᵢ goes through an XOR with a **mode line M**. An XOR with 0 passes the bit unchanged; an XOR with 1 inverts it. M also feeds the carry-in, supplying the “+1”.' },
    { t: 'svg', title: '4-bit adder-subtractor', svg: addSubSvg, caption: 'The same four full adders add or subtract. This is the arithmetic heart of most simple ALUs.' },
    { t: 'example', n: '3.1', level: 2, title: 'Subtracting with the adder-subtractor',
      engine: { fn: 'addSub', args: ['0111', '0101', 1], expect: { bIn: '1010', result: '0010', cout: 1, overflow: 0 } },
      problem: 'A 4-bit adder-subtractor has A = 0111, B = 0101 and M = 1. What are the inputs to the adder, the result and the carry-out?',
      steps: ['M = 1, so each B bit is inverted: B′ = 1010, and Cin = 1.', 'Add: 0111 + 1010 + 1 = 1 0010.', 'Keep 4 bits: result **0010**; carry-out C₄ = 1.'],
      answer: 'Result 0010 (= 2); carry-out 1.', verify: '7 − 5 = 2 ✓. For unsigned subtraction, carry-out 1 means “no borrow” (A ≥ B).' },
    { t: 'formula', html: 'V = C<sub>n</sub> ⊕ C<sub>n−1</sub>', name: 'Overflow in signed (2’s complement) addition', vars: [['C_n', 'carry out of the sign bit'], ['C_(n−1)', 'carry into the sign bit']] },
    { t: 'example', n: '3.2', level: 2, title: 'Detecting signed overflow',
      engine: { fn: 'addSub', args: ['0110', '0101', 0], expect: { result: '1011', cout: 0, overflow: 1 } },
      problem: 'In 4-bit 2’s complement, add 0110 (+6) and 0101 (+5). Is there overflow?',
      steps: ['0110 + 0101 = 1011.', 'Carry into the sign bit C₃ = 1 (from 1 + 1 in bit 2); carry out C₄ = 0.', 'V = C₄ ⊕ C₃ = 0 ⊕ 1 = **1** → overflow.'],
      answer: 'Overflow: 1011 would read as −5, but 6 + 5 = 11 does not fit in −8 … +7.', verify: 'Shortcut: two positives gave a negative → overflow ✓.' },
    { t: 'callout', kind: 'shortcut', text: 'Overflow is possible only when both operands have the same sign and the result’s sign differs. Adding a positive and a negative number can never overflow. Carry and overflow are different flags: carry is for unsigned numbers, overflow for signed numbers.' },
    { t: 'hinglish', text: 'Subtraction = 2’s complement jodna. M = 1 karo to B ke saare bits ulat jaate hain (XOR) aur Cin = 1 milta hai. Overflow tab jab do same sign wale numbers jodne par ulta sign aaye: V = Cn ⊕ Cn−1.' },
    { t: 'check', id: 'a3c', q: { type: 'mcq', q: 'In an XOR-based adder-subtractor, setting M = 1 makes the circuit compute:', options: ['A + B', 'A − B', 'B − A', 'A AND B'], answer: 1, explain: 'B is inverted and Cin = 1, so the adder gives A + B′ + 1 = A − B.' } }
  ] },
  /* ------------------------------------------------------------ 4 */
  { id: 'a4', title: '4. Designing a 4-bit ALU: arithmetic, logic and the function table', level: 2, blocks: [
    { t: 'p', text: 'A simple ALU has two parts working side by side. The **arithmetic circuit** is an n-bit adder whose B input comes from a 4-to-1 multiplexer: depending on S₁S₀ it passes **0, B, B′ or all 1s**. Together with the carry-in this gives eight arithmetic operations. The **logic circuit** produces AND, OR, XOR and NOT of each bit pair, chosen by S₁S₀ with another 4-to-1 multiplexer. A final 2-to-1 multiplexer, controlled by **S₂**, picks the arithmetic or the logic result.' },
    { t: 'flow', title: 'Data path of one ALU bit (Mano’s design)', nodes: [
      { id: 'a', text: 'Inputs Aᵢ, Bᵢ; select S₂ S₁ S₀; carry Cᵢ', kind: 'start' }, { id: 'b', text: '4:1 MUX (S₁S₀) picks Yᵢ = 0, Bᵢ, Bᵢ′ or 1' }, { id: 'c', text: 'Logic: AND, OR, XOR, NOT of Aᵢ, Bᵢ' },
      { id: 'd', text: 'Full adder: Aᵢ + Yᵢ + Cᵢ → arithmetic result, Cᵢ₊₁' }, { id: 'e', text: '4:1 MUX (S₁S₀) picks one logic result' }, { id: 'f', text: '2:1 MUX (S₂): arithmetic (0) or logic (1) → Fᵢ', kind: 'end' }],
      edges: [['a', 'b'], ['a', 'c'], ['b', 'd'], ['c', 'e'], ['d', 'f'], ['e', 'f']], caption: 'Copy this stage n times (carries chained) for an n-bit ALU.' },
    { t: 'table', title: 'Function table of the 4-bit ALU', head: ['S₂ S₁ S₀ Cin', 'Y (B side of adder)', 'Operation F', 'Name'], rows: [
      ['0 0 0 0', '0', 'A', 'transfer A'], ['0 0 0 1', '0', 'A + 1', 'increment'], ['0 0 1 0', 'B', 'A + B', 'add'], ['0 0 1 1', 'B', 'A + B + 1', 'add with carry'],
      ['0 1 0 0', 'B′', 'A + B′', 'subtract with borrow (A − B − 1)'], ['0 1 0 1', 'B′', 'A + B′ + 1 = A − B', 'subtract'], ['0 1 1 0', 'all 1s', 'A − 1', 'decrement'], ['0 1 1 1', 'all 1s', 'A', 'transfer A'],
      ['1 0 0 ×', '—', 'A AND B', 'AND'], ['1 0 1 ×', '—', 'A OR B', 'OR'], ['1 1 0 ×', '—', 'A XOR B', 'XOR'], ['1 1 1 ×', '—', 'NOT A', 'complement']],
      caption: '× = don’t care. “All 1s” is −1 in 2’s complement, so A + 1111 = A − 1, and adding the carry 1 gives back A.' },
    { t: 'example', n: '4.1', level: 2, title: 'Reading the function table',
      engine: { fn: 'alu', args: ['0101', '0110', '0011'], expect: { F: '0011', cout: 1 } },
      problem: 'A = 0110, B = 0011. What does the ALU output for S₂S₁S₀Cin = 0101?',
      steps: ['0101 → Y = B′ = 1100, Cin = 1: F = A + B′ + 1 = A − B.', '0110 + 1100 + 1 = 1 0011 → F = **0011**, carry-out 1.'],
      answer: 'F = 0011 (6 − 3 = 3).', verify: 'Carry-out 1 = no borrow, as A > B ✓.' },
    { t: 'example', n: '4.2', level: 2, title: 'Decrement and logic codes',
      engine: { fn: 'alu', args: ['0110', '0110', '0011'], expect: { F: '0101' } },
      problem: 'With A = 0110 and B = 0011, give F for (a) 0110, (b) 1000, (c) 1100.',
      steps: ['(a) 0110: Y = 1111, Cin = 0 → 0110 + 1111 = 1 0101 → F = **0101** (A − 1 = 5).', '(b) 1000: AND → 0110 AND 0011 = **0010**.', '(c) 1100: XOR → 0110 XOR 0011 = **0101**.'],
      answer: '(a) 0101, (b) 0010, (c) 0101.', verify: 'Different operations may give the same bits (here (a) and (c)); always name the operation from the select code first.' },
    { t: 'callout', kind: 'why', text: 'Why not build a separate circuit for every operation? Because one adder plus a few multiplexers covers eight arithmetic operations. Choosing what goes into the adder (0, B, B′ or 1s) is far cheaper than building a subtractor, an incrementer and a decrementer separately.' },
    { t: 'lab', lab: 'alu', name: 'ALU and 8051 calculator', text: 'Try any select code on your own A and B, see carry look-ahead carries, and work out 8051 timer and baud-rate values.' },
    { t: 'check', id: 'a4c', q: { type: 'mcq', q: 'In the ALU above, which select code gives A − 1?', options: ['0001', '0101', '0110', '0111'], answer: 2, explain: 'S₁S₀ = 11 puts all 1s (−1) on the adder’s B side; Cin = 0 gives A − 1.' } }
  ] },
  /* ------------------------------------------------------------ 5 */
  { id: 'a5', title: '5. Status flags', level: 2, blocks: [
    { t: 'table', head: ['Flag', 'Set (= 1) when', 'Used for'], rows: [
      ['C — carry', 'the addition produced a carry out of the MSB (or a borrow in subtraction)', 'unsigned overflow, multi-byte addition'],
      ['Z — zero', 'the result is 0', 'loops and equality tests (JZ, JNZ)'],
      ['S (N) — sign', 'the MSB of the result is 1', 'negative result in 2’s complement'],
      ['V (OV) — overflow', 'signed result does not fit: Cₙ ⊕ Cₙ₋₁ = 1', 'signed arithmetic'],
      ['P — parity', '8085/x86: even number of 1s in the result. 8051: ODD number of 1s in A', 'error checking'],
      ['AC — auxiliary carry', 'a carry out of bit 3 into bit 4', 'BCD (decimal adjust, DAA)']] },
    { t: 'example', n: '5.1', level: 2, title: 'Flags after 7FH + 01H',
      engine: { fn: 'flags8', args: ['7F', '01'], expect: { result: '80', C: 0, Z: 0, S: 1, V: 1, AC: 1 } },
      problem: 'An 8-bit CPU adds 7FH and 01H. Give C, Z, S, V and AC.',
      steps: ['0111 1111 + 0000 0001 = 1000 0000 = 80H.', 'No carry out of bit 7 → C = 0. Result not zero → Z = 0. Bit 7 = 1 → S = 1.', '+127 + 1 = +128 does not fit in −128 … +127 → V = 1 (two positives gave a negative).', 'Low nibbles F + 1 = 10H → carry out of bit 3 → AC = 1.'],
      answer: '80H; C = 0, Z = 0, S = 1, V = 1, AC = 1.', verify: 'C and V differ here: unsigned 127 + 1 = 128 fits (no carry), signed does not (overflow) ✓.' },
    { t: 'example', n: '5.2', level: 2, title: 'Flags after FFH + 01H',
      engine: { fn: 'flags8', args: ['FF', '01'], expect: { result: '00', C: 1, Z: 1, S: 0, V: 0 } },
      problem: 'Add FFH and 01H. Give C, Z, S and V.',
      steps: ['1111 1111 + 0000 0001 = 1 0000 0000 → kept 8 bits 00H, carry 1.', 'C = 1, Z = 1, S = 0.', 'Signed: −1 + 1 = 0 fits → V = 0.'],
      answer: '00H; C = 1, Z = 1, S = 0, V = 0.', verify: 'Unsigned 255 + 1 = 256 needs 9 bits → carry ✓.' },
    { t: 'h', text: 'How programs use the flags' },
    { t: 'p', text: 'Flags connect the ALU to decisions. A **compare** instruction (CMP in the 8085 and x86, CJNE in the 8051) is a subtraction whose result is thrown away: only the flags are kept. After comparing A with B, Z = 1 means A = B, and (for unsigned numbers) C = 1 means a borrow was needed, so A < B. A **conditional jump** (JZ, JNZ, JC, JNC) then reads one flag and either jumps or carries on. This is how every if-statement and loop in a high-level language finally runs.' },
    { t: 'table', head: ['After CMP A, B (unsigned)', 'Flags', 'Jump to use'], rows: [['A = B', 'Z = 1', 'JZ (jump if zero)'], ['A ≠ B', 'Z = 0', 'JNZ'], ['A < B', 'C = 1 (borrow)', 'JC (jump if carry)'], ['A ≥ B', 'C = 0', 'JNC']] },
    { t: 'p', text: 'For **signed** numbers the sign and overflow flags are read together: A < B exactly when S ⊕ V = 1. That is why x86 has separate signed jumps (JL, JG) and unsigned jumps (JB, JA).' },
    { t: 'callout', kind: 'trap', text: 'Parity flag conventions differ: in the 8085 (and x86) P = 1 for EVEN parity of the result; in the 8051, P = 1 when the accumulator has an ODD number of 1s. Read which processor the question is about.' },
    { t: 'check', id: 'a5c', q: { type: 'mcq', q: 'Which flag shows that a signed (2’s complement) addition gave a wrong result?', options: ['Carry', 'Zero', 'Overflow', 'Auxiliary carry'], answer: 2, explain: 'Overflow V = Cₙ ⊕ Cₙ₋₁ is the signed-error flag; carry is for unsigned numbers.' } }
  ] },
  /* ------------------------------------------------------------ 6 */
  { id: 'a6', title: '6. Shifts and shift-and-add multiplication', level: 2, blocks: [
    { t: 'table', head: ['Shift', 'What happens', 'Effect'], rows: [
      ['Logical shift left', 'all bits move left; 0 enters at the right', 'unsigned × 2'], ['Logical shift right', 'all bits move right; 0 enters at the left', 'unsigned ÷ 2 (remainder lost)'],
      ['Arithmetic shift right', 'bits move right; the sign bit is COPIED into the MSB', 'signed ÷ 2 (rounds towards −∞)'], ['Arithmetic shift left', 'like logical left; overflow if the sign bit changes', 'signed × 2'],
      ['Rotate (circular) left/right', 'the bit shifted out re-enters at the other end', 'no bits lost'], ['Rotate through carry', 'the carry flag is part of the circle', 'multi-byte shifts']] },
    { t: 'example', n: '6.1', level: 1, title: 'Shifting 1011 0100',
      problem: 'Apply to 1011 0100: (a) logical shift right, (b) arithmetic shift right, (c) rotate left.',
      steps: ['(a) 0 enters at the left: **0101 1010**.', '(b) the sign bit 1 is copied: **1101 1010** (−76 ÷ 2 = −38 ✓).', '(c) the MSB 1 moves to the right end: **0110 1001**.'],
      answer: '(a) 0101 1010, (b) 1101 1010, (c) 0110 1001.', verify: '1011 0100 = −76 in 8-bit 2’s complement, and 1101 1010 = −38 ✓.' },
    { t: 'h', text: 'Shift-and-add multiplication' },
    { t: 'p', text: 'Binary multiplication is repeated shifting and adding: for each 1 in the multiplier, add the multiplicand shifted left by that bit’s position. An n-bit × n-bit product needs up to 2n bits. (Booth’s algorithm, taught in the COA chapters, speeds this up for signed numbers by handling runs of 1s.)' },
    { t: 'example', n: '6.2', level: 2, title: '1011 × 0101 by shift and add',
      problem: 'Multiply 1011 (11) by 0101 (5).',
      steps: ['Multiplier bit 0 = 1 → add 1011.', 'Bit 1 = 0 → add nothing.', 'Bit 2 = 1 → add 1011 shifted left 2 = 101100.', 'Bit 3 = 0 → nothing. Sum: 1011 + 101100 = **110111**.'],
      answer: '110111₂ = 55.', verify: '11 × 5 = 55 ✓; the product fits in 2 × 4 = 8 bits.' },
    { t: 'p', text: 'Where do shifts happen in hardware? Many CPUs place a **shifter** at the ALU output (Mano’s design adds a third select bit S₃ for it), and fast CPUs use a **barrel shifter**, a grid of multiplexers that shifts by any number of places in one step instead of one place per clock. Shifting is much cheaper than multiplying, so compilers turn “× 8” into “shift left 3”.' },
    { t: 'callout', kind: 'mistake', text: 'A logical shift right of a negative number gives a wrong (large positive) answer: 1111 1000 (−8) shifted logically becomes 0111 1100 (+124). Use the arithmetic shift for signed numbers.' },
    { t: 'check', id: 'a6c', q: { type: 'mcq', q: 'Which shift is used to divide a signed number by 2?', options: ['Logical shift right', 'Arithmetic shift right', 'Rotate right', 'Logical shift left'], answer: 1, explain: 'It copies the sign bit, so negative numbers stay negative.' } }
  ] },
  /* ------------------------------------------------------------ 7 */
  { id: 'a7', title: '7. Microprocessor vs microcontroller', level: 1, blocks: [
    { t: 'p', text: 'A **microprocessor** is a CPU on a chip. To make a working computer it needs separate chips for memory (RAM, ROM), input/output and timers. Examples: Intel 8085, 8086, Pentium, Core. A **microcontroller** puts the CPU **and** program memory, data memory, I/O ports, timers and often a serial port and ADC **on one chip**. It is a complete small computer made to control one device — an **embedded system**.' },
    { t: 'table', head: ['Point', 'Microprocessor', 'Microcontroller'], rows: [
      ['On the chip', 'CPU only', 'CPU + RAM + ROM/flash + I/O ports + timers (+ serial, ADC …)'], ['External parts', 'memory and I/O chips needed', 'few or none'],
      ['Purpose', 'general-purpose computing (PCs, laptops)', 'one dedicated control job'], ['Cost, size, power', 'higher', 'lower'],
      ['Speed / memory', 'high clock, large memory', 'modest clock, small memory'], ['Architecture (usual)', 'von Neumann', 'often Harvard (separate program and data memory)'],
      ['Examples', '8085, 8086, Intel Core, AMD Ryzen', '8051, PIC, AVR (ATmega328P in Arduino Uno), ARM Cortex-M']] },
    { t: 'table', title: 'Von Neumann vs Harvard', head: ['Point', 'Von Neumann', 'Harvard'], rows: [['Memory for program and data', 'one shared memory and bus', 'separate memories and buses'], ['Fetch instruction and data together', 'no (one bus: the von Neumann bottleneck)', 'yes'], ['Typical use', 'general-purpose computers', 'microcontrollers, DSPs, CPU caches (modified Harvard)']] },
    { t: 'callout', kind: 'example', text: 'Microcontrollers are everywhere at home: the washing machine’s programme selector, the microwave keypad, the TV remote, a digital thermometer, a car’s engine control, an Arduino project.' },
    { t: 'p', text: 'An **embedded system** is a computer built into a product to do one job. It usually runs a single program stored in on-chip flash or ROM (called **firmware**), starts the moment power is applied, has no keyboard or screen of its own, and must respond to the outside world on time — a washing machine must close the water valve when the drum is full, not a few seconds later. Low cost and low power matter more than raw speed, which is why an 8-bit microcontroller costing a few rupees is often the right choice.' },
    { t: 'p', text: 'Microcontrollers come in families by word size. **8-bit** (8051, PIC16, AVR ATmega) for simple control; **16-bit** (MSP430, PIC24) for low-power meters and sensors; **32-bit** ARM Cortex-M (STM32, the chip in many IoT boards) when more speed, memory or networking is needed. Modern ones add an ADC, PWM outputs, I²C and SPI buses, and sometimes Wi-Fi or Bluetooth on the same chip.' },
    { t: 'hinglish', text: 'Microprocessor = sirf CPU chip, memory aur I/O bahar se lagana padta hai (computer ke liye). Microcontroller = CPU + RAM + ROM + ports + timers ek hi chip mein (washing machine, remote ke liye).' },
    { t: 'check', id: 'a7c', q: { type: 'mcq', q: 'Which of these is a microcontroller?', options: ['Intel 8085', 'Intel 8086', 'Intel 8051', 'Intel Pentium'], answer: 2, explain: '8051 has CPU, ROM, RAM, ports and timers on one chip; the others are microprocessors.' } }
  ] },
  /* ------------------------------------------------------------ 8 */
  { id: 'a8', title: '8. The 8051 microcontroller: architecture', level: 2, blocks: [
    { t: 'p', text: 'The **8051** (Intel’s MCS-51 family, introduced in 1980) is the classic 8-bit microcontroller and is still made by many companies in improved versions. Its features are asked directly:' },
    { t: 'svg', title: 'Inside the 8051', svg: mcuSvg, caption: 'Everything a small control job needs is on one chip.' },
    { t: 'table', title: '8051 at a glance', head: ['Feature', '8051'], rows: [
      ['CPU', '8-bit (8-bit ALU, accumulator A and register B)'], ['On-chip program memory (ROM)', '4 KB'], ['On-chip data memory (RAM)', '128 bytes'],
      ['External memory it can address', '64 KB program + 64 KB data (16-bit addresses)'], ['I/O ports', '4 ports (P0–P3) × 8 bits = 32 I/O lines'],
      ['Timers / counters', '2 × 16-bit (Timer 0, Timer 1)'], ['Serial port', '1 full-duplex UART'], ['Interrupt sources', '5: INT0, INT1 (external), Timer 0, Timer 1, serial (reset is sometimes counted as a sixth)'],
      ['16-bit registers', 'PC (program counter) and DPTR (data pointer)'], ['Stack pointer', '8-bit SP; 07H after reset, so the first push goes to 08H'],
      ['Package', '40-pin DIP'], ['Machine cycle', '12 oscillator periods (1 µs at 12 MHz)'], ['Architecture', 'Harvard: separate program and data memory spaces']] },
    { t: 'table', title: 'Family members', head: ['Chip', 'On-chip ROM', 'On-chip RAM', 'Timers'], rows: [['8051', '4 KB ROM', '128 bytes', '2'], ['8052', '8 KB ROM', '256 bytes', '3'], ['8031', 'none (ROM-less, uses external ROM)', '128 bytes', '2'], ['8751', '4 KB UV-EPROM', '128 bytes', '2'], ['AT89C51 (Atmel)', '4 KB flash', '128 bytes', '2']] },
    { t: 'h', text: 'Ports and special pins' },
    { t: 'list', items: ['**P0**: when external memory is used it carries the low address byte and data, time-shared (AD0–AD7); as an I/O port it needs external pull-up resistors (open-drain).', '**P1**: plain I/O port.', '**P2**: high address byte (A8–A15) when external memory is used; otherwise I/O.', '**P3**: I/O, and each pin also has a special job: RXD, TXD (serial), INT0, INT1 (interrupts), T0, T1 (counter inputs), WR, RD (external data memory).', '**ALE** latches the low address from P0; **PSEN** reads external program memory; **EA** = 0 forces program fetches from external memory; **RST** high (for 2 machine cycles) resets the chip and PC = 0000H.'] },
    { t: 'svg', title: '8051 internal data memory map', svg: ramSvg, caption: 'Register banks are chosen with PSW bits RS1 RS0 (00 = bank 0 at 00H–07H … 11 = bank 3 at 18H–1FH).' },
    { t: 'table', title: 'PSW (program status word) bits', head: ['Bit', '7', '6', '5', '4', '3', '2', '1', '0'], rows: [['Name', 'CY', 'AC', 'F0', 'RS1', 'RS0', 'OV', '—', 'P'], ['Meaning', 'carry', 'auxiliary carry', 'user flag 0', 'bank select', 'bank select', 'overflow', 'user-definable', 'parity (odd number of 1s in A)']] },
    { t: 'h', text: 'Addressing modes and a first program' },
    { t: 'table', head: ['Mode', 'Example', 'Meaning'], rows: [['Immediate', 'MOV A, #25H', 'put the number 25H into A'], ['Register', 'MOV A, R0', 'copy R0 into A'], ['Direct', 'MOV A, 40H', 'copy RAM location 40H into A'], ['Register indirect', 'MOV A, @R0', 'copy the RAM byte whose address is in R0'], ['Indexed', 'MOVC A, @A+DPTR', 'read a table byte from program memory']] },
    { t: 'code', lang: 'asm', code: '; Toggle all pins of port 1 forever\n        MOV  A, #55H      ; A = 0101 0101\nBACK:   MOV  P1, A        ; send A to port 1\n        ACALL DELAY       ; wait (a delay subroutine)\n        CPL  A            ; complement A: 1010 1010\n        SJMP BACK         ; repeat' },
    { t: 'callout', kind: 'fact', text: 'The 8051 instruction set has 111 instructions. Most take 1 or 2 machine cycles (MUL and DIV take 4).' },
    { t: 'check', id: 'a8c', q: { type: 'mcq', q: 'The on-chip RAM and ROM of the original 8051 are:', options: ['128 bytes RAM, 4 KB ROM', '256 bytes RAM, 8 KB ROM', '64 KB RAM, 64 KB ROM', '4 KB RAM, 128 bytes ROM'], answer: 0, explain: '8051: 128 bytes RAM, 4 KB ROM. The 8052 has 256 bytes and 8 KB.' } }
  ] },
  /* ------------------------------------------------------------ 9 */
  { id: 'a9', title: '9. 8051 numericals: machine cycle, timer values and baud rate', level: 3, blocks: [
    { t: 'formula', html: 'T<sub>machine cycle</sub> = 12 / f<sub>osc</sub> &nbsp;&nbsp; initial value = 65536 − (delay / T<sub>mc</sub>) &nbsp; (timer mode 1)', name: 'Machine cycle and 16-bit timer delay', vars: [['f_osc', 'crystal frequency'], ['65536', '2¹⁶: a 16-bit timer counts from the initial value up to FFFFH and overflows (sets TF) on the next count']] },
    { t: 'example', n: '9.1', level: 2, title: 'Timer value for a 1 ms delay at 12 MHz',
      engine: { fn: 'timer51', args: [12, 1000], expect: { cycleUs: 1, count: 1000, init: 64536, hex: 'FC18' } },
      problem: 'With a 12 MHz crystal, what value must be loaded into Timer 0 (mode 1) for a 1 ms delay?',
      steps: ['Machine cycle = 12 / 12 MHz = 1 µs.', 'Counts needed = 1000 µs / 1 µs = 1000.', 'Initial value = 65536 − 1000 = 64536 = **FC18H** → TH0 = FCH, TL0 = 18H.'],
      answer: 'TH0 = FCH, TL0 = 18H.', verify: 'From FC18H the timer counts 1000 times to reach 10000H (overflow) ✓. (Loading and restarting the timer adds a few cycles in a real program.)' },
    { t: 'example', n: '9.2', level: 3, title: 'Timer value for 5 ms at 11.0592 MHz',
      engine: { fn: 'timer51', args: [11.0592, 5000], expect: { count: 4608, init: 60928, hex: 'EE00' } },
      problem: 'With the common 11.0592 MHz crystal, find the Timer 1 (mode 1) value for a 5 ms delay.',
      steps: ['Machine cycle = 12 / 11.0592 MHz ≈ 1.085 µs (machine-cycle frequency 921.6 kHz).', 'Counts = 5 ms × 921 600 /s = 4608.', 'Initial value = 65536 − 4608 = 60928 = **EE00H**.'],
      answer: 'TH1 = EEH, TL1 = 00H.', verify: '4608 × 1.085 µs ≈ 5.0 ms ✓.' },
    { t: 'formula', html: 'baud = 2<sup>SMOD</sup> × f<sub>osc</sub> / (32 × 12 × (256 − TH1))', name: 'Serial mode 1 baud rate with Timer 1 in mode 2 (auto-reload)', vars: [['SMOD', 'bit 7 of PCON; 1 doubles the baud rate'], ['TH1', 'reload value']] },
    { t: 'example', n: '9.3', level: 3, title: 'TH1 for 9600 baud',
      engine: { fn: 'baud51', args: [11.0592, 9600, 0], expect: { th1: 253, hex: 'FD', exact: true } },
      problem: 'f_osc = 11.0592 MHz, SMOD = 0. What value of TH1 gives 9600 baud?',
      steps: ['f_osc / (12 × 32) = 11 059 200 / 384 = 28 800.', '256 − TH1 = 28 800 / 9600 = 3.', 'TH1 = 253 = **FDH**.'],
      answer: 'TH1 = FDH.', verify: 'This is why 11.0592 MHz is used: 28 800 divides exactly by 9600, 4800 (6 → FAH), 2400 (12 → F4H) and 1200 (24 → E8H) ✓.' },
    { t: 'callout', kind: 'shortcut', text: 'At 11.0592 MHz remember 28 800: TH1 = 256 − 28 800 / baud. With SMOD = 1 use 57 600 instead (so FDH then gives 19 200 baud).' },
    { t: 'check', id: 'a9c', q: { type: 'mcq', q: 'An 8051 runs at 12 MHz. Its machine-cycle time is:', options: ['0.083 µs', '1 µs', '12 µs', '1.085 µs'], answer: 1, explain: '12 oscillator periods: 12 / 12 MHz = 1 µs. (1.085 µs is for 11.0592 MHz.)' } }
  ] },
  /* ------------------------------------------------------------ 10 */
  { id: 'a10', title: '10. Exam facts, traps and revision', level: 1, blocks: [
    { t: 'table', title: 'One-line facts', head: ['Question', 'Answer'], rows: [
      ['ALU is which kind of circuit?', 'combinational'], ['Subtraction in an ALU uses', '2’s complement addition (A + B′ + 1)'], ['Signed overflow rule', 'V = Cₙ ⊕ Cₙ₋₁'], ['Carry look-ahead terms', 'G = AB, P = A ⊕ B; Cᵢ₊₁ = Gᵢ + PᵢCᵢ'],
      ['8051 RAM / ROM', '128 bytes / 4 KB'], ['8051 I/O lines', '32 (four 8-bit ports)'], ['8051 timers', 'two 16-bit'], ['8051 interrupt sources', '5'], ['8051 data bus / address bus', '8-bit / 16-bit'],
      ['8051 bit-addressable RAM', '20H–2FH (128 bits)'], ['8051 register banks', '4 banks × R0–R7 at 00H–1FH'], ['SP after reset', '07H'], ['PC after reset', '0000H'], ['Port needing pull-ups', 'P0'], ['8051 architecture', 'Harvard'], ['Machine cycle', '12 clock periods']] },
    { t: 'callout', kind: 'trap', text: 'Five traps: (1) 8052 (256 bytes RAM, 8 KB ROM, 3 timers) offered in place of 8051; (2) carry vs overflow; (3) 8051 parity is odd-parity of A; (4) “ALU stores the result” — no, registers do; (5) microprocessor vs microcontroller swapped in “which has on-chip memory?”.' },
    { t: 'steps', title: 'Method summary', items: ['Adder questions: write the bits from the right (bit 0) first.', 'Subtraction: invert B, set Cin = 1, add, drop the carry; carry 1 = no borrow.', 'Overflow: same-sign operands and different-sign result.', 'ALU table: decode S₂ (arithmetic or logic), then S₁S₀ (what goes to the adder / which logic op), then Cin.', '8051 timer: T = 12/f; counts = delay/T; load 65536 − counts in hex.', 'Baud: 256 − (f/384)/baud (SMOD = 0).'] },
    { t: 'hinglish', text: 'Yaad rakho: 8051 = 128 byte RAM, 4 KB ROM, 4 ports (32 lines), 2 timers, 1 serial port, 5 interrupts. 12 MHz par 1 machine cycle = 1 µs. 9600 baud ke liye TH1 = FDH (11.0592 MHz).' }
  ] }
  ],
  exam: {
    prelims: ['ALU parts and function table', 'Ripple carry vs carry look-ahead; generate and propagate', 'Adder-subtractor and overflow', 'Status flags after an operation', 'Microprocessor vs microcontroller; von Neumann vs Harvard', '8051 features, memory map, PSW, ports', '8051 machine cycle, timer value, baud rate'],
    mains: [], pyqIds: [],
    note: 'No previous-year question text on ALU design or microcontrollers is available in this project’s verified sources, so none is shown as a PYQ. Both topics are listed in the STET Computer Science syllabus unit on Computer Organization & Architecture (as reported; see the Official syllabus register).'
  },
  summary: {
    points: ['The ALU is a combinational circuit: operands A, B, select lines and carry-in give a result F and flags.', 'Ripple-carry delay grows with n; carry look-ahead uses G = AB, P = A ⊕ B and Cᵢ₊₁ = Gᵢ + PᵢCᵢ for constant delay.', 'A − B = A + B′ + 1: XOR gates on B and Cin = M make an adder-subtractor.', 'Signed overflow V = Cₙ ⊕ Cₙ₋₁; carry is for unsigned numbers.', 'A 4-bit ALU: a 4:1 MUX feeds 0, B, B′ or 1s to the adder (8 arithmetic operations); logic gives AND, OR, XOR, NOT; S₂ chooses.', 'Flags: C, Z, S, V, P, AC. 8051 parity = odd number of 1s in A.', 'Arithmetic shift right copies the sign bit; shift-and-add multiplies.', 'A microcontroller has CPU, memory, I/O and timers on one chip; usually Harvard architecture.', '8051: 8-bit, 4 KB ROM, 128 B RAM, 32 I/O lines, 2 timers, 1 UART, 5 interrupts, 64 KB + 64 KB external.', 'Machine cycle = 12/f_osc; timer value = 65536 − counts; TH1 = 256 − (f_osc/384)/baud.'],
    dates: [['1971', 'Intel 4004, the first commercial microprocessor (4-bit)'], ['1976', 'Intel 8048 (MCS-48), an early single-chip microcontroller'], ['1980', 'Intel 8051 (MCS-51) introduced']],
    terms: [['ALU', 'arithmetic logic unit'], ['Generate / propagate', 'Gᵢ = AᵢBᵢ, Pᵢ = Aᵢ ⊕ Bᵢ'], ['Overflow', 'signed result outside the range'], ['Function table', 'select code → operation list of an ALU'], ['Microcontroller', 'computer on a chip for a dedicated job'], ['Harvard architecture', 'separate program and data memories'], ['SFR', 'special function register (8051, 80H–FFH)'], ['PSW', 'program status word (flags and bank select)'], ['Machine cycle', 'basic CPU step; 12 clock periods in the 8051']],
    memory: ['ALU table: “0 B B-bar 1” on the adder’s second input for S₁S₀ = 00, 01, 10, 11.', '8051 = “128-4-4-2-1-5”: 128 B RAM, 4 KB ROM, 4 ports, 2 timers, 1 serial port, 5 interrupts.', 'Harvard has two Halls: one for programs, one for data.']
  },
  formulaSheet: [['Full adder', 'S = A⊕B⊕C, Cout = AB + C(A⊕B)'], ['CLA', 'G = AB, P = A⊕B, Cᵢ₊₁ = Gᵢ + PᵢCᵢ, Sᵢ = Pᵢ ⊕ Cᵢ'], ['Subtract', 'A − B = A + B′ + 1'], ['Overflow', 'V = Cₙ ⊕ Cₙ₋₁'], ['8051 machine cycle', '12 / f_osc'], ['8051 timer (mode 1)', '65536 − delay / T_mc'], ['8051 baud (mode 1, Timer 1 mode 2)', '2^SMOD × f_osc / (384 × (256 − TH1))']],
  practice: [
    { id: 'q1', type: 'mcq', difficulty: 'E', q: 'An ALU is a:', options: ['sequential circuit', 'combinational circuit', 'memory element', 'clock generator'], answer: 1, explain: 'Its output depends only on its present inputs.', label: 'AI-generated practice' },
    { id: 'q2', type: 'mcq', difficulty: 'E', q: 'In a carry look-ahead adder the generate term Gᵢ is:', options: ['Aᵢ + Bᵢ', 'Aᵢ · Bᵢ', 'Aᵢ ⊕ Bᵢ', 'Aᵢ′ · Bᵢ'], answer: 1, explain: 'A bit generates a carry by itself only when both bits are 1.', label: 'AI-generated practice' },
    { id: 'q3', type: 'mcq', difficulty: 'M', q: 'With Gᵢ and Pᵢ as usual, C₂ equals:', options: ['G₁ + P₁G₀ + P₁P₀C₀', 'G₀ + P₀C₀', 'P₁ + G₁C₀', 'G₁G₀ + P₁P₀'], answer: 0, explain: 'C₂ = G₁ + P₁C₁ and C₁ = G₀ + P₀C₀.', label: 'AI-generated practice' },
    { id: 'q4', type: 'mcq', difficulty: 'M', q: 'A = 1011, B = 0110, C₀ = 0. The carry C₃ of a carry look-ahead adder is:', options: ['0', '1', 'cannot be found without C₄', 'depends on the clock'], answer: 1, explain: 'C₁ = 0, C₂ = G₁ = 1, C₃ = G₂ + P₂C₂ = 0 + 1 = 1.', label: 'AI-generated practice', engine: { fn: 'cla', args: ['1011', '0110', 0], expect: { C: [0, 0, 1, 1, 1] } } },
    { id: 'q5', type: 'mcq', difficulty: 'E', q: 'The propagation delay of an n-bit ripple-carry adder is roughly proportional to:', options: ['1', 'log n', 'n', 'n²'], answer: 2, explain: 'The carry passes through every stage.', label: 'AI-generated practice' },
    { id: 'q6', type: 'mcq', difficulty: 'M', q: 'A 4-bit adder-subtractor has A = 1001, B = 0011, M = 1. The result is:', options: ['1100', '0110', '1010', '0101'], answer: 1, explain: '1001 + 1100 + 1 = 1 0110 → 0110 (9 − 3 = 6).', label: 'AI-generated practice', engine: { fn: 'addSub', args: ['1001', '0011', 1], expect: { result: '0110' } } },
    { id: 'q7', type: 'mcq', difficulty: 'M', q: 'Signed overflow in 2’s complement addition is detected by:', options: ['Cₙ AND Cₙ₋₁', 'Cₙ ⊕ Cₙ₋₁', 'the zero flag', 'the parity flag'], answer: 1, explain: 'Overflow when the carry into and out of the sign bit differ.', label: 'AI-generated practice' },
    { id: 'q8', type: 'mcq', difficulty: 'M', q: 'In 4-bit 2’s complement, 0110 + 0101 gives:', options: ['1011 with no overflow', '1011 with overflow', '0011 with carry', '1100 with overflow'], answer: 1, explain: '6 + 5 = 11 is outside −8 … +7; two positives gave a negative.', label: 'AI-generated practice', engine: { fn: 'addSub', args: ['0110', '0101', 0], expect: { result: '1011', overflow: 1 } } },
    { id: 'q9', type: 'mcq', difficulty: 'M', q: 'In the 4-bit ALU (S₂S₁S₀Cin) described in this chapter, code 0001 performs:', options: ['A + B', 'A + 1', 'A − 1', 'A AND B'], answer: 1, explain: 'Y = 0 and Cin = 1 → A + 1.', label: 'AI-generated practice' },
    { id: 'q10', type: 'mcq', difficulty: 'M', q: 'A = 0110, B = 0011. With code 0010 the ALU outputs:', options: ['1001', '0011', '0101', '0010'], answer: 0, explain: 'A + B = 6 + 3 = 9 = 1001.', label: 'AI-generated practice', engine: { fn: 'alu', args: ['0010', '0110', '0011'], expect: { F: '1001' } } },
    { id: 'q11', type: 'mcq', difficulty: 'E', q: 'Which input does the arithmetic MUX feed to the adder to make A − 1 (with Cin = 0)?', options: ['0', 'B', 'B′', 'all 1s'], answer: 3, explain: 'All 1s is −1 in 2’s complement.', label: 'AI-generated practice' },
    { id: 'q12', type: 'mcq', difficulty: 'M', q: 'After the 8-bit addition 7FH + 01H, the overflow flag is:', options: ['0', '1', 'undefined', 'equal to the carry'], answer: 1, explain: '+127 + 1 = +128 does not fit in signed 8 bits.', label: 'AI-generated practice', engine: { fn: 'flags8', args: ['7F', '01'], expect: { V: 1 } } },
    { id: 'q13', type: 'mcq', difficulty: 'M', q: 'After FFH + 01H in an 8-bit CPU:', options: ['C = 0, Z = 1', 'C = 1, Z = 1', 'C = 1, Z = 0', 'C = 0, Z = 0'], answer: 1, explain: 'Result 00H with a carry out.', label: 'AI-generated practice', engine: { fn: 'flags8', args: ['FF', '01'], expect: { C: 1, Z: 1 } } },
    { id: 'q14', type: 'mcq', difficulty: 'E', q: 'The auxiliary carry flag is used mainly for:', options: ['signed overflow', 'BCD arithmetic', 'parity checking', 'stack operations'], answer: 1, explain: 'Carry from bit 3 to bit 4 is needed by the decimal adjust instruction.', label: 'AI-generated practice' },
    { id: 'q15', type: 'mcq', difficulty: 'M', q: 'Arithmetic shift right of 1100 1000 gives:', options: ['0110 0100', '1110 0100', '1001 0000', '0110 0101'], answer: 1, explain: 'The sign bit 1 is copied in: 1110 0100 (−56 → −28).', label: 'AI-generated practice' },
    { id: 'q16', type: 'mcq', difficulty: 'E', q: 'The main difference between a microcontroller and a microprocessor is that a microcontroller:', options: ['has no ALU', 'has memory, I/O ports and timers on the same chip', 'cannot run programs', 'is always 32-bit'], answer: 1, explain: 'A microcontroller is a computer on a chip.', label: 'AI-generated practice' },
    { id: 'q17', type: 'mcq', difficulty: 'E', q: 'The 8051 has how much on-chip RAM?', options: ['64 bytes', '128 bytes', '256 bytes', '4 KB'], answer: 1, explain: '128 bytes (the 8052 has 256).', label: 'AI-generated practice' },
    { id: 'q18', type: 'mcq', difficulty: 'E', q: 'How many I/O port lines does the 8051 have?', options: ['8', '16', '24', '32'], answer: 3, explain: 'Four 8-bit ports P0–P3.', label: 'AI-generated practice' },
    { id: 'q19', type: 'mcq', difficulty: 'E', q: 'The 8051 has how many 16-bit timers/counters?', options: ['1', '2', '3', '4'], answer: 1, explain: 'Timer 0 and Timer 1 (the 8052 adds Timer 2).', label: 'AI-generated practice' },
    { id: 'q20', type: 'mcq', difficulty: 'M', q: 'The bit-addressable area of the 8051 internal RAM is:', options: ['00H–1FH', '20H–2FH', '30H–7FH', '80H–FFH'], answer: 1, explain: '16 bytes = 128 bits.', label: 'AI-generated practice' },
    { id: 'q21', type: 'mcq', difficulty: 'M', q: 'Which 8051 port needs external pull-up resistors when used as an output port?', options: ['P0', 'P1', 'P2', 'P3'], answer: 0, explain: 'P0 has open-drain outputs.', label: 'AI-generated practice' },
    { id: 'q22', type: 'mcq', difficulty: 'E', q: 'After reset, the 8051 stack pointer holds:', options: ['00H', '07H', '08H', 'FFH'], answer: 1, explain: 'SP = 07H, so the first push stores at 08H.', label: 'AI-generated practice' },
    { id: 'q23', type: 'mcq', difficulty: 'M', q: 'In the 8051 PSW, bits RS1 and RS0 select:', options: ['the timer mode', 'the register bank', 'the serial mode', 'the interrupt priority'], answer: 1, explain: 'They choose bank 0–3 for R0–R7.', label: 'AI-generated practice' },
    { id: 'q24', type: 'mcq', difficulty: 'M', q: 'An 8051 with a 12 MHz crystal needs a 1 ms delay from Timer 0 in mode 1. The value to load is:', options: ['03E8H', 'FC18H', 'FC17H', 'EE00H'], answer: 1, explain: '65536 − 1000 = 64536 = FC18H.', label: 'AI-generated practice', engine: { fn: 'timer51', args: [12, 1000], expect: { hex: 'FC18' } } },
    { id: 'q25', type: 'mcq', difficulty: 'H', q: 'f_osc = 11.0592 MHz, SMOD = 0. The TH1 value for 4800 baud is:', options: ['FDH', 'FAH', 'F4H', 'E8H'], answer: 1, explain: '28 800 / 4800 = 6 → 256 − 6 = 250 = FAH.', label: 'AI-generated practice', engine: { fn: 'baud51', args: [11.0592, 4800, 0], expect: { hex: 'FA' } } },
    { id: 'q26', type: 'mcq', difficulty: 'M', q: 'The 8051 follows which architecture?', options: ['Von Neumann', 'Harvard', 'Dataflow', 'Systolic'], answer: 1, explain: 'Program and data memory have separate address spaces.', label: 'AI-generated practice' },
    { id: 'q27', type: 'mcq', difficulty: 'M', q: 'Which pin of the 8051 is used to read external program memory?', options: ['ALE', 'PSEN', 'EA', 'RST'], answer: 1, explain: 'PSEN = program store enable.', label: 'AI-generated practice' },
    { id: 'q28', type: 'mcq', difficulty: 'H', q: 'A 16-bit 8051 timer at 12 MHz can produce at most a delay of about:', options: ['256 µs', '65.5 ms', '1 s', '12 ms'], answer: 1, explain: '65536 counts × 1 µs = 65.536 ms.', label: 'AI-generated practice', engine: { fn: 'timer51', args: [12, 1000], expect: { maxDelayUs: 65536 } } },
    { id: 'q29', type: 'mcq', difficulty: 'E', q: 'Which of these is NOT a microcontroller family?', options: ['PIC', 'AVR', '8051', '8086'], answer: 3, explain: '8086 is a 16-bit microprocessor.', label: 'AI-generated practice' },
    { id: 'q30', type: 'mcq', difficulty: 'M', q: '1011 × 0101 using shift-and-add gives:', options: ['110111', '101101', '111011', '100111'], answer: 0, explain: '1011 + 101100 = 110111 = 55.', label: 'AI-generated practice' }
  ],
  flashcards: [
    { q: 'Full-adder sum and carry?', a: 'S = A⊕B⊕Cin; Cout = AB + Cin(A⊕B).' }, { q: 'CLA generate and propagate?', a: 'G = AB, P = A⊕B; Cᵢ₊₁ = Gᵢ + PᵢCᵢ.' },
    { q: 'Why is ripple carry slow?', a: 'The carry must pass through every stage: delay grows with n.' }, { q: 'How does an ALU subtract?', a: 'A + B′ + 1 (2’s complement), via XOR gates and Cin = 1.' },
    { q: 'Signed overflow rule?', a: 'V = Cₙ ⊕ Cₙ₋₁ (same-sign inputs, different-sign result).' }, { q: 'What does S₂ do in the 4-bit ALU?', a: 'Chooses arithmetic (0) or logic (1).' },
    { q: 'Arithmetic MUX inputs for S₁S₀ = 00/01/10/11?', a: '0, B, B′, all 1s.' }, { q: 'Arithmetic shift right?', a: 'Copies the sign bit into the MSB (signed ÷ 2).' },
    { q: 'Microprocessor vs microcontroller?', a: 'μP = CPU only; μC = CPU + memory + I/O + timers on one chip.' }, { q: 'Harvard architecture?', a: 'Separate program and data memories (and buses).' },
    { q: '8051 RAM, ROM, ports, timers?', a: '128 B, 4 KB, 4 × 8-bit (32 lines), 2 × 16-bit.' }, { q: '8051 interrupt sources?', a: '5: INT0, INT1, T0, T1, serial.' },
    { q: '8051 register banks?', a: '4 banks of R0–R7 at 00H–1FH, chosen by RS1 RS0.' }, { q: '8051 SP and PC after reset?', a: 'SP = 07H, PC = 0000H.' },
    { q: '8051 machine cycle?', a: '12 oscillator periods (1 µs at 12 MHz).' }, { q: 'TH1 for 9600 baud at 11.0592 MHz?', a: 'FDH (SMOD = 0).' },
    { q: '8051 parity flag?', a: '1 when A has an odd number of 1s.' }, { q: '8052 vs 8051?', a: '8052: 8 KB ROM, 256 B RAM, 3 timers.' }
  ]
});
})();
