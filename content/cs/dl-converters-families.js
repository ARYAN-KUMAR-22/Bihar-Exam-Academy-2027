/* FULL CHAPTER — Data Converters (D/A and A/D) and Logic Families (STET Paper II CS, unit "Digital Logic").
   Fills two gaps listed on the Syllabus page: "A/D and D/A conversion" and "Logic families".
   Written for Bihar Exam Academy 2027 (original explanations). Every numerical worked example carries an `engine`
   spec; tests/tests.html ("Converters chapter") recomputes each one with app/js/engines.js, so a printed answer
   cannot silently disagree with the method. Practice questions are AI-generated (labelled). */
(function () {
var S = 'font-family:var(--sans)';
function t(x, y, s, o) { o = o || {}; return '<text x="' + x + '" y="' + y + '" font-size="' + (o.size || 13) + '"' + (o.anchor ? ' text-anchor="' + o.anchor + '"' : '') + (o.bold ? ' font-weight="700"' : '') + ' fill="' + (o.fill || 'var(--ink)') + '">' + s + '</text>'; }

/* 1. Staircase output of a 3-bit DAC */
var stair = (function () {
  var out = '<svg viewBox="0 0 560 300" role="img" aria-label="Staircase output of a 3-bit D/A converter. As the digital input counts from 000 to 111 the output rises in eight equal steps from 0 to 7 steps. One step is one LSB; the top step is the full-scale output, one step below the reference." style="' + S + '">';
  out += '<path d="M60,250 L540,250" stroke="var(--ink2)" stroke-width="1.5"/><path d="M60,250 L60,20" stroke="var(--ink2)" stroke-width="1.5"/>';
  var y = 250;
  for (var i = 0; i < 8; i++) {
    var x0 = 60 + i * 58, h = 250 - i * 27;
    out += '<path d="M' + x0 + ',' + y + ' L' + x0 + ',' + h + ' L' + (x0 + 58) + ',' + h + '" fill="none" stroke="var(--brand)" stroke-width="3"/>';
    out += t(x0 + 29, 270, i.toString(2).padStart(3, '0'), { anchor: 'middle', size: 12, fill: 'var(--ink2)' });
    y = h;
  }
  out += t(50, 254, '0', { anchor: 'end', size: 12, fill: 'var(--ink2)' }) + t(50, 66, '7 steps', { anchor: 'end', size: 12, fill: 'var(--ink2)' });
  out += '<path d="M512,62 L512,35" stroke="var(--ink2)" stroke-dasharray="4 3"/><path d="M60,35 L530,35" stroke="var(--muted)" stroke-dasharray="4 3"/>';
  out += t(300, 30, 'V_ref = 8 steps (never reached)', { anchor: 'middle', size: 12, fill: 'var(--muted)' });
  out += '<path d="M150,223 L150,196" stroke="var(--accent)" stroke-width="2"/>' + t(158, 214, '1 step = 1 LSB', { size: 12, fill: 'var(--ink2)' });
  out += t(458, 56, 'full scale = 7 × step →', { anchor: 'end', size: 12, fill: 'var(--ink2)' });
  out += t(300, 292, 'digital input (3 bits)', { anchor: 'middle', size: 12, fill: 'var(--muted)' });
  out += t(16, 140, 'V_out', { size: 12, fill: 'var(--muted)' });
  return out + '</svg>';
})();

/* 2. 4-bit R-2R ladder (current-steering form) */
var r2r = (function () {
  var o = '<svg viewBox="0 0 720 345" role="img" aria-label="4-bit R-2R ladder DAC. V_ref feeds a chain of four nodes joined by resistors R. From each node a 2R resistor goes down to a switch controlled by bits b3 (MSB) to b0 (LSB). A switch set to 1 sends its current to the summing line of the op-amp; set to 0 it sends it to ground. The last node also has a 2R resistor to ground. The op-amp with feedback resistor R turns the total current into V_out." style="' + S + '">';
  var nodes = [130, 260, 390, 520], bits = ['b3 (MSB)', 'b2', 'b1', 'b0 (LSB)'], cur = ['I/2', 'I/4', 'I/8', 'I/16'];
  o += t(20, 64, 'V_ref', { bold: true }) + '<path d="M65,60 L' + nodes[0] + ',60" stroke="var(--ink2)" stroke-width="2"/>';
  for (var i = 0; i < 4; i++) {
    var x = nodes[i];
    o += '<circle cx="' + x + '" cy="60" r="4" fill="var(--ink2)"/>';
    if (i < 3) o += '<path d="M' + x + ',60 L' + (x + 40) + ',60 M' + (x + 90) + ',60 L' + nodes[i + 1] + ',60" stroke="var(--ink2)" stroke-width="2"/><rect x="' + (x + 40) + '" y="50" width="50" height="20" fill="var(--surface)" stroke="var(--brand)" stroke-width="2"/>' + t(x + 65, 65, 'R', { anchor: 'middle', bold: true });
    o += '<path d="M' + x + ',60 L' + x + ',85 M' + x + ',135 L' + x + ',165" stroke="var(--ink2)" stroke-width="2"/><rect x="' + (x - 11) + '" y="85" width="22" height="50" fill="var(--surface)" stroke="var(--brand)" stroke-width="2"/>' + t(x + 16, 115, '2R', { bold: true });
    o += t(x - 16, 155, cur[i], { anchor: 'end', size: 12, fill: 'var(--ink2)' });
    // switch: pivot at (x,165), contacts at (x-22,195)=1 and (x+22,195)=0
    o += '<circle cx="' + x + '" cy="165" r="3" fill="var(--ink2)"/><path d="M' + x + ',165 L' + (x - 20) + ',192" stroke="var(--ink2)" stroke-width="2"/>';
    o += '<path d="M' + (x - 22) + ',195 L' + (x - 22) + ',230" stroke="var(--ink2)" stroke-width="1.6"/><path d="M' + (x + 22) + ',195 L' + (x + 22) + ',262" stroke="var(--ink2)" stroke-width="1.6"/>';
    o += t(x - 30, 205, '1', { anchor: 'end', size: 11, fill: 'var(--ink2)' }) + t(x + 30, 205, '0', { size: 11, fill: 'var(--ink2)' });
    o += t(x, 308, bits[i], { anchor: 'middle', size: 12, bold: true, fill: 'var(--ink2)' });
  }
  // termination 2R from last node to ground
  o += '<path d="M520,60 L640,60 L640,85 M640,135 L640,262" fill="none" stroke="var(--ink2)" stroke-width="2"/><rect x="629" y="85" width="22" height="50" fill="var(--surface)" stroke="var(--brand)" stroke-width="2"/>' + t(656, 115, '2R', { bold: true }) + t(656, 132, '(end)', { size: 11, fill: 'var(--muted)' });
  // summing line and ground line
  o += '<path d="M40,230 L' + (nodes[3] - 22) + ',230" stroke="var(--accent)" stroke-width="2.5"/>' + t(40, 284, 'orange line = summing line to the op-amp’s (−) input (a virtual ground)', { size: 11, fill: 'var(--ink2)' });
  o += '<path d="M152,262 L660,262" stroke="var(--ink2)" stroke-width="2"/>' + t(670, 266, 'ground', { size: 11, fill: 'var(--ink2)' });
  o += t(20, 222, 'to op-amp', { size: 11, fill: 'var(--ink2)' }) + t(20, 336, 'V_out = −V_ref × D / 16  (op-amp feedback resistor R_f = R)', { size: 12, bold: true, fill: 'var(--ink)' });
  return o + '</svg>';
})();

/* 3. Noise margin bands (standard TTL values) */
var nmSvg = (function () {
  function Y(v) { return 290 - v * 52; }
  var o = '<svg viewBox="0 0 600 320" role="img" aria-label="Noise margins of standard TTL. The driving gate guarantees a HIGH output of at least 2.4 volts and a LOW output of at most 0.4 volts. The receiving gate accepts at least 2.0 volts as HIGH and at most 0.8 volts as LOW. The gap from 2.4 down to 2.0 is the high-state noise margin, 0.4 volts. The gap from 0.4 up to 0.8 is the low-state noise margin, 0.4 volts. Between 0.8 and 2.0 volts the input is not guaranteed." style="' + S + '">';
  o += t(140, 22, 'Driving gate: OUTPUT', { anchor: 'middle', bold: true }) + t(430, 22, 'Receiving gate: INPUT', { anchor: 'middle', bold: true });
  // output column
  o += '<rect x="90" y="' + Y(5) + '" width="100" height="' + (Y(2.4) - Y(5)) + '" fill="var(--brand-soft)" stroke="var(--line)"/>' + t(140, Y(3.7), 'HIGH', { anchor: 'middle', bold: true });
  o += '<rect x="90" y="' + Y(2.4) + '" width="100" height="' + (Y(0.4) - Y(2.4)) + '" fill="var(--surface2)" stroke="var(--line)"/>' + t(140, Y(1.4), 'never', { anchor: 'middle', size: 12, fill: 'var(--muted)' }) + t(140, Y(1.4) + 15, '(in spec)', { anchor: 'middle', size: 12, fill: 'var(--muted)' });
  o += '<rect x="90" y="' + Y(0.4) + '" width="100" height="' + (Y(0) - Y(0.4)) + '" fill="var(--accent-soft)" stroke="var(--line)"/>' + t(140, Y(0.2) + 5, 'LOW', { anchor: 'middle', bold: true, size: 12 });
  // input column
  o += '<rect x="380" y="' + Y(5) + '" width="100" height="' + (Y(2.0) - Y(5)) + '" fill="var(--brand-soft)" stroke="var(--line)"/>' + t(430, Y(3.5), 'HIGH', { anchor: 'middle', bold: true });
  o += '<rect x="380" y="' + Y(2.0) + '" width="100" height="' + (Y(0.8) - Y(2.0)) + '" fill="var(--surface2)" stroke="var(--line)" stroke-dasharray="4 3"/>' + t(430, Y(1.4) + 5, 'not sure', { anchor: 'middle', size: 12, fill: 'var(--muted)' });
  o += '<rect x="380" y="' + Y(0.8) + '" width="100" height="' + (Y(0) - Y(0.8)) + '" fill="var(--accent-soft)" stroke="var(--line)"/>' + t(430, Y(0.4) + 5, 'LOW', { anchor: 'middle', bold: true });
  // levels
  [[2.4, 'V_OH(min) = 2.4 V', 90, 'end'], [0.4, 'V_OL(max) = 0.4 V', 90, 'end']].forEach(function (a) { o += t(a[2] - 6, Y(a[0]) + 4, a[1], { anchor: a[3], size: 12, fill: 'var(--ink2)' }); });
  [[2.0, 'V_IH(min) = 2.0 V'], [0.8, 'V_IL(max) = 0.8 V']].forEach(function (a) { o += t(486, Y(a[0]) + 4, a[1], { size: 12, fill: 'var(--ink2)' }); });
  o += '<path d="M190,' + Y(2.4) + ' L380,' + Y(2.0) + '" stroke="var(--muted)" stroke-dasharray="3 3"/><path d="M190,' + Y(0.4) + ' L380,' + Y(0.8) + '" stroke="var(--muted)" stroke-dasharray="3 3"/>';
  o += '<path d="M285,' + Y(2.4) + ' L285,' + Y(2.0) + '" stroke="var(--accent)" stroke-width="4"/>' + t(285, Y(2.4) - 10, 'NM_H = 2.4 − 2.0 = 0.4 V', { anchor: 'middle', size: 12, bold: true });
  o += '<path d="M285,' + Y(0.4) + ' L285,' + Y(0.8) + '" stroke="var(--accent)" stroke-width="4"/>' + t(285, Y(0.8) - 10, 'NM_L = 0.8 − 0.4 = 0.4 V', { anchor: 'middle', size: 12, bold: true });
  o += t(300, 312, 'Standard TTL (74 series) guaranteed levels, V_CC = 5 V', { anchor: 'middle', size: 11, fill: 'var(--muted)' });
  return o + '</svg>';
})();

/* 4. Propagation delay of an inverter */
var tpdSvg = (function () {
  var o = '<svg viewBox="0 0 600 250" role="img" aria-label="Propagation delay of an inverter. The input rises at time A; the output falls a little later; the gap measured at the 50 percent points is t PHL. The input falls at time B; the output rises later; that gap is t PLH. The propagation delay is the average of the two." style="' + S + '">';
  o += t(20, 60, 'Input', { bold: true }) + t(20, 170, 'Output', { bold: true });
  o += '<path d="M90,90 L190,90 L200,40 L380,40 L390,90 L580,90" fill="none" stroke="var(--brand)" stroke-width="3"/>';
  o += '<path d="M90,150 L230,150 L240,200 L440,200 L450,150 L580,150" fill="none" stroke="var(--accent)" stroke-width="3"/>';
  o += '<path d="M195,30 L195,215 M235,30 L235,215 M385,30 L385,215 M445,30 L445,215" stroke="var(--muted)" stroke-dasharray="3 3"/>';
  o += '<path d="M197,228 L233,228" stroke="var(--ink2)" stroke-width="2"/>' + t(215, 244, 't_PHL', { anchor: 'middle', size: 12, bold: true });
  o += '<path d="M387,228 L443,228" stroke="var(--ink2)" stroke-width="2"/>' + t(415, 244, 't_PLH', { anchor: 'middle', size: 12, bold: true });
  o += t(470, 30, 'measured at the 50% points', { size: 11, fill: 'var(--muted)' });
  o += t(240, 130, 'output goes High → Low', { size: 11, fill: 'var(--ink2)' }) + t(452, 130, 'Low → High', { size: 11, fill: 'var(--ink2)' });
  return o + '</svg>';
})();

/* 5. Sampling and quantisation of a slow signal */
var sampSvg = (function () {
  var o = '<svg viewBox="0 0 600 270" role="img" aria-label="Sampling and quantisation. A smooth analog curve is measured at equal time intervals. Each sample is rounded down to the nearest of eight allowed levels, shown as a staircase. The small difference between the curve and the staircase is quantisation error." style="' + S + '">';
  o += '<path d="M50,230 L580,230 M50,230 L50,20" stroke="var(--ink2)" stroke-width="1.5"/>';
  for (var k = 0; k < 8; k++) { var yy = 230 - k * 26; o += '<path d="M50,' + yy + ' L580,' + yy + '" stroke="var(--line)" stroke-dasharray="2 4"/>' + t(44, yy + 4, String(k), { anchor: 'end', size: 11, fill: 'var(--muted)' }); }
  var pts = [], d = '';
  for (var x = 0; x <= 520; x += 4) { var v = 3.5 + 3.2 * Math.sin(x / 520 * 2 * Math.PI * 1.1 - 0.6); d += (x ? ' L' : 'M') + (60 + x) + ',' + (230 - v * 26).toFixed(1); }
  o += '<path d="' + d + '" fill="none" stroke="var(--brand)" stroke-width="2.5"/>';
  var st = '';
  for (var s = 0; s < 13; s++) {
    var xs = 60 + s * 40, vs = 3.5 + 3.2 * Math.sin(s * 40 / 520 * 2 * Math.PI * 1.1 - 0.6), q = Math.floor(vs), yq = 230 - q * 26;
    o += '<circle cx="' + xs + '" cy="' + (230 - vs * 26).toFixed(1) + '" r="4" fill="var(--brand)"/>';
    st += (s ? ' L' + xs + ',' + yq : 'M' + xs + ',' + yq) + ' L' + (xs + 40) + ',' + yq;
  }
  o += '<path d="' + st + '" fill="none" stroke="var(--accent)" stroke-width="2.5"/>';
  o += t(320, 256, 'time → (dots = samples taken every T_s seconds)', { anchor: 'middle', size: 12, fill: 'var(--ink2)' });
  o += t(60, 14, 'level (3-bit code 0–7)', { size: 12, fill: 'var(--ink2)' });
  o += '<rect x="420" y="12" width="14" height="4" fill="var(--brand)"/>' + t(440, 18, 'analog signal', { size: 11, fill: 'var(--ink2)' });
  o += '<rect x="420" y="28" width="14" height="4" fill="var(--accent)"/>' + t(440, 34, 'quantised (rounded down)', { size: 11, fill: 'var(--ink2)' });
  return o + '</svg>';
})();

BEA.reg.lesson({
  id: 'cs-dl-converters', kind: 'full', exams: ['STET', 'TRE'], estMinutes: 300,
  title: 'Data Converters (D/A, A/D) and Logic Families',
  sources: [
    { label: 'Standard texts this chapter is aligned with (concepts, not copied text): Tocci, Widmer & Moss, Digital Systems: Principles and Applications, chapters on interfacing with the analog world and on IC logic families; Morris Mano, Digital Logic and Computer Design / Digital Design, chapter on digital integrated circuits; Malvino & Leach, Digital Principles and Applications, chapters on D/A and A/D conversion and logic families.' },
    { label: 'Typical TTL and CMOS figures (voltage levels, currents, delays, power) are the commonly quoted data-sheet values for the 74, 74LS and 74HC series. Real data sheets differ slightly by maker and temperature; exam questions use these textbook values.' },
    { label: 'Syllabus: STET Computer Science (Paper II) unit "Digital Logic" as reported, listed in docs/OFFICIAL_SYLLABUS_REGISTER.md; this chapter fills the gaps "A/D and D/A conversion" and "Logic families" shown on the Syllabus page.' },
    { label: 'Calculation engine: app/js/engines.js (E.dac, E.adc, E.sar, E.adcTimes, E.noiseMargin, E.fanOut, E.cmosPower). Every numerical example is recomputed by tests/tests.html → "Converters chapter".' }
  ],
  verifiedNote: 'Original explanations written for this platform. Formulas follow Tocci and Mano. Two step-size conventions exist for D/A converters (V_ref / 2ⁿ and V_FS / (2ⁿ − 1)); this chapter teaches both and says which one each question uses. No verified previous-year question text on these topics is available in this project’s sources, so none is shown as a PYQ; all practice questions are labelled AI-generated.',
  intro: {
    about: 'Computers work with numbers, but the world gives us smooth (analog) quantities such as temperature, sound and voltage. This chapter teaches the two bridges between them: the D/A converter (digital number → voltage) and the A/D converter (voltage → digital number), with every numerical type asked in exams. The second half teaches logic families: the electronic “recipes” (TTL, CMOS, ECL and others) used to build gates, and the parameters that compare them: noise margin, fan-out, propagation delay, power and speed-power product.',
    why: 'Both topics are named in the STET Computer Science syllabus unit on Digital Logic, and both produce short numericals (step size, output voltage, conversion time, noise margin, fan-out) that are quick marks once you know the formula. The fact questions (“fastest family?”, “basic gate of TTL?”, “ADC used in digital multimeters?”) are asked as one-liners.',
    outcomes: [
      'Explain analog vs digital signals and why D/A and A/D conversion is needed',
      'Compute step size (resolution), full-scale output, percentage resolution and output voltage of any n-bit DAC, using either convention',
      'Explain the weighted-resistor and R-2R ladder DACs and say why R-2R is preferred',
      'Explain sampling, the Nyquist rate, quantisation and quantisation error, and compute an ADC’s digital output',
      'Trace a successive-approximation conversion bit by bit',
      'Compare flash, counter (ramp), successive-approximation, dual-slope and sigma-delta ADCs, and compute their conversion times',
      'Define V_IH, V_IL, V_OH, V_OL and compute noise margins, fan-out, propagation delay and speed-power product',
      'Describe TTL (totem-pole, open-collector, tri-state, Schottky), ECL and CMOS, and compare all families',
      'Compute CMOS dynamic power and explain why CMOS power rises with frequency',
      'Answer the common one-line fact questions and avoid the usual traps'
    ],
    prereq: ['Binary numbers and binary-to-decimal conversion (chapter DL.1)', 'Logic gates and their truth tables (chapter DL.3)', 'Basic electricity: voltage, current, Ohm’s law V = IR']
  },
  topics: [
  /* ------------------------------------------------------------ 1 */
  { id: 'c1', title: '1. Analog and digital: why we need converters', level: 1, blocks: [
    { t: 'p', text: 'An **analog** quantity can take any value in a range: the temperature of a room can be 31.2 °C or 31.27 °C. A **digital** quantity takes only a fixed set of values, written as binary numbers. A computer can only store and process digital values.' },
    { t: 'p', text: 'So whenever a computer works with the real world, two converters are needed: an **A/D converter (ADC)** turns a sensor’s voltage into a binary number, and a **D/A converter (DAC)** turns a binary number back into a voltage that can drive a speaker, a motor or a display.' },
    { t: 'flow', title: 'A typical measurement-and-control chain', nodes: [
      { id: 'a', text: 'Physical quantity (temperature, sound)', kind: 'start' }, { id: 'b', text: 'Transducer / sensor → small analog voltage' }, { id: 'c', text: 'Sample-and-hold + ADC → binary number' },
      { id: 'd', text: 'Computer / microcontroller processes the number' }, { id: 'e', text: 'DAC → analog voltage' }, { id: 'f', text: 'Actuator (speaker, motor, heater)', kind: 'end' }],
      edges: [['a', 'b'], ['b', 'c'], ['c', 'd'], ['d', 'e'], ['e', 'f']], caption: 'Mobile phones do this for your voice every second: microphone → ADC → processor → DAC → speaker.' },
    { t: 'callout', kind: 'analogy', text: 'An analog value is like a ramp; a digital value is like a staircase. A DAC builds a staircase that imitates the ramp, and an ADC tells you which stair the ramp is standing on. More bits = smaller stairs = a closer copy.' },
    { t: 'table', head: ['Term', 'Meaning'], rows: [
      ['n', 'number of bits of the converter'], ['2ⁿ', 'number of different codes (levels): 8 for 3 bits, 256 for 8 bits, 1024 for 10 bits'],
      ['LSB', 'least significant bit; also the size of one step (the smallest change)'], ['MSB', 'most significant bit; worth half the reference'],
      ['Full scale (FS)', 'the largest output or input, reached when all bits are 1']] },
    { t: 'hinglish', text: 'Computer sirf 0 aur 1 samajhta hai. Bahar ki duniya analog hai. Isliye ADC analog ko number banata hai aur DAC number ko wapas voltage banata hai. Jitne zyada bits, utni chhoti step, utna accurate.' },
    { t: 'check', id: 'c1c', q: { type: 'mcq', q: 'A temperature sensor’s voltage must be read by a microcontroller. Which converter is needed?', options: ['D/A converter', 'A/D converter', 'Multiplexer only', 'Encoder only'], answer: 1, explain: 'Analog voltage → digital number is A/D conversion.' } }
  ] },
  /* ------------------------------------------------------------ 2 */
  { id: 'c2', title: '2. D/A converter: resolution, step size and output voltage', level: 1, blocks: [
    { t: 'p', text: 'A DAC takes an n-bit binary number D and gives an output voltage **proportional to D**. Each increase of 1 in D raises the output by the same amount, called the **step size**, **resolution** or **1 LSB**. As D counts up, the output climbs a staircase.' },
    { t: 'svg', title: 'Staircase output of a 3-bit DAC', svg: stair, caption: 'Eight codes give eight levels (0 to 7 steps). The highest output (full scale) is one step below V_ref, because the code 1000 would need a fourth bit.' },
    { t: 'formula', html: 'V<sub>out</sub> = (step size) × D', name: 'DAC output (D = decimal value of the input)', vars: [['D', 'decimal value of the binary input'], ['step size', 'output change for one count (1 LSB)']] },
    { t: 'h', text: 'Two conventions for the step size — read the question' },
    { t: 'table', head: ['Question gives', 'Step size', 'Full-scale output', 'Typical wording'], rows: [
      ['Reference voltage V_ref (ladder or weighted DAC)', 'V_ref / 2ⁿ', '(2ⁿ − 1) × step = V_ref (1 − 2⁻ⁿ)', '“4-bit R-2R DAC with V_ref = 10 V”'],
      ['Full-scale output V_FS (output for all 1s)', 'V_FS / (2ⁿ − 1)', 'V_FS (given)', '“8-bit DAC has a full-scale output of 10.2 V”']] },
    { t: 'formula', html: '% resolution = step / V<sub>FS</sub> × 100 = 100 / (2<sup>n</sup> − 1) %', name: 'Percentage resolution', vars: [['n', 'number of bits']] },
    { t: 'callout', kind: 'shortcut', text: '% resolution depends ONLY on the number of bits: 4-bit 6.67 %, 8-bit 0.392 %, 10-bit 0.0978 %, 12-bit 0.0244 %. Some books use 100/2ⁿ instead; if the options do not contain 100/(2ⁿ − 1), check 100/2ⁿ (8-bit: 0.391 %).' },
    { t: 'example', n: '2.1', level: 1, title: 'Output of a 4-bit DAC from V_ref',
      engine: { fn: 'dac', args: [4, 10, '1010'], expect: { step: 0.625, out: 6.25, fullScale: 9.375 } },
      problem: 'A 4-bit DAC uses V_ref = 10 V (step = V_ref / 2ⁿ). Find the step size, the output for input 1010, and the full-scale output.',
      recognise: 'V_ref is given → use step = V_ref / 2ⁿ.', method: 'Find the step, convert the input to decimal, multiply.',
      steps: ['n = 4, so 2ⁿ = 16 levels.', 'Step = 10 / 16 = 0.625 V.', '1010₂ = 8 + 2 = 10.', 'V_out = 0.625 × 10 = **6.25 V**.', 'Full scale (1111 = 15): 0.625 × 15 = **9.375 V**.'],
      answer: 'Step 0.625 V; V_out(1010) = 6.25 V; full scale 9.375 V.', verify: 'Quick check: 1010 is 10/16 of the way to V_ref: 10 × 10/16 = 6.25 ✓.' },
    { t: 'example', n: '2.2', level: 1, title: 'Output of an 8-bit DAC from its full-scale value',
      engine: { fn: 'dac', args: [8, 10.2, '10000000', 'fs'], expect: { step: 0.04, out: 5.12 } },
      problem: 'An 8-bit DAC has a full-scale output of 10.2 V. Find the step size, the percentage resolution and the output for input 10000000.',
      recognise: 'Full-scale output is given → step = V_FS / (2ⁿ − 1).',
      steps: ['2⁸ − 1 = 255.', 'Step = 10.2 / 255 = **0.04 V** (40 mV).', '% resolution = 100 / 255 = **0.392 %**.', '10000000₂ = 128 → V_out = 0.04 × 128 = **5.12 V**.'],
      answer: 'Step 40 mV, resolution 0.392 %, V_out = 5.12 V.', verify: 'MSB alone gives about half of full scale: 10.2 / 2 = 5.1 ≈ 5.12 ✓.' },
    { t: 'example', n: '2.3', level: 2, title: 'How many bits are needed?',
      problem: 'A DAC must have a full-scale output of 10 V and a step size of at most 10 mV. What is the minimum number of bits?',
      recognise: 'Unknown n with a limit on the step → write the inequality and try powers of 2.',
      steps: ['Step = 10 / (2ⁿ − 1) ≤ 0.010 ⇒ 2ⁿ − 1 ≥ 1000.', 'n = 9: 2⁹ − 1 = 511 (too small).', 'n = 10: 2¹⁰ − 1 = 1023 ≥ 1000 ✓.'],
      answer: '10 bits (step = 10 / 1023 ≈ 9.78 mV).', verify: 'Always check the number just below: 9 bits gives a 19.6 mV step, which fails.' },
    { t: 'callout', kind: 'trap', text: 'Resolution can be quoted three ways: as a **voltage** (step size, e.g. 40 mV), as a **percentage** (0.392 %) or as a **number of bits** (“8-bit resolution”). An option list may mix them; match the unit asked.' },
    { t: 'hinglish', text: 'Step size = ek count badhne par output kitna badhta hai. V_ref diya ho to V_ref ÷ 2ⁿ; full-scale diya ho to V_FS ÷ (2ⁿ − 1). Output = step × decimal value.' },
    { t: 'lab', lab: 'converter', name: 'D/A and A/D calculator', text: 'Enter any number of bits, voltage and input code to see the step size, output and every working line.' },
    { t: 'check', id: 'c2c', q: { type: 'mcq', q: 'A 4-bit DAC with V_ref = 8 V (step = V_ref / 16) receives 1100. Its output is:', options: ['6 V', '6.4 V', '4.8 V', '7.5 V'], answer: 0, explain: 'Step = 8/16 = 0.5 V; 1100 = 12; 12 × 0.5 = 6 V.' } }
  ] },
  /* ------------------------------------------------------------ 3 */
  { id: 'c3', title: '3. DAC circuits: weighted-resistor and R-2R ladder', level: 2, blocks: [
    { t: 'p', text: 'Both circuits use an **op-amp summing amplifier**. Each bit switches a current into the op-amp’s inverting input (a virtual ground). The op-amp adds the currents and converts the total into a voltage through its feedback resistor R_f. Because the input is inverting, the output is negative; exam questions usually ask only for its magnitude.' },
    { t: 'h', text: 'Binary-weighted resistor DAC' },
    { t: 'p', text: 'Each bit has its own resistor. The MSB gets the smallest resistor R (largest current); every lower bit gets double: 2R, 4R, 8R … up to 2ⁿ⁻¹R for the LSB. So each bit’s current is half of the bit above it, exactly matching binary place value.' },
    { t: 'formula', html: 'V<sub>out</sub> = −R<sub>f</sub> V<sub>ref</sub> ( b<sub>3</sub>/R + b<sub>2</sub>/2R + b<sub>1</sub>/4R + b<sub>0</sub>/8R )', name: '4-bit weighted-resistor DAC', vars: [['b₃ … b₀', 'input bits (1 or 0)'], ['R_f', 'feedback resistor of the op-amp']] },
    { t: 'example', n: '3.1', level: 2, title: 'Weighted-resistor DAC output',
      problem: 'A 4-bit weighted-resistor DAC has R = 10 kΩ (MSB), 20 kΩ, 40 kΩ, 80 kΩ (LSB), R_f = 10 kΩ and V_ref = 5 V. Find |V_out| for input 1010.',
      steps: ['Bits: b₃ = 1, b₂ = 0, b₁ = 1, b₀ = 0.', 'Currents: b₃ → 5 V / 10 kΩ = 0.5 mA; b₁ → 5 V / 40 kΩ = 0.125 mA. Total I = 0.625 mA.', '|V_out| = I × R_f = 0.625 mA × 10 kΩ = **6.25 V**.'],
      answer: '|V_out| = 6.25 V (the output is −6.25 V for this inverting circuit).', verify: 'With R_f = R the LSB weight is 5/8 = 0.625 V, and 1010 = 10 steps → 6.25 V ✓.' },
    { t: 'callout', kind: 'limit', title: 'Why the weighted-resistor DAC is rarely used beyond 4–6 bits', text: 'An 8-bit version needs resistors from R to 128R, and a 12-bit one from R to 2048R. Such a wide range of very precise values is hard to make on a chip, and the MSB resistor must be far more accurate than the LSB one.' },
    { t: 'h', text: 'R-2R ladder DAC' },
    { t: 'p', text: 'The R-2R ladder uses **only two resistor values**, R and 2R, whatever the number of bits. At every node the current splits into two equal halves (one half down the 2R leg, one half onward along the ladder, which also looks like 2R). So the bit currents are I/2, I/4, I/8 … where I = V_ref / R is the total current taken from V_ref.' },
    { t: 'svg', title: '4-bit R-2R ladder (current-steering form)', svg: r2r, caption: 'Each switch sends its 2R-leg current either to the op-amp (bit = 1) or to ground (bit = 0). Both are at 0 V, so the ladder currents never change; only their destination does.' },
    { t: 'formula', html: '|V<sub>out</sub>| = V<sub>ref</sub> × D / 2<sup>n</sup> &nbsp; (with R<sub>f</sub> = R)', name: 'R-2R ladder DAC', vars: [['D', 'decimal value of the input'], ['n', 'number of bits']] },
    { t: 'example', n: '3.2', level: 2, title: 'R-2R ladder output',
      engine: { fn: 'dac', args: [8, 5, '11001000'], expect: { step: 0.01953125, out: 3.90625 } },
      problem: 'An 8-bit R-2R ladder DAC has V_ref = 5 V and R_f = R. Find |V_out| for input 11001000.',
      steps: ['11001000₂ = 128 + 64 + 8 = 200.', 'Step = 5 / 2⁸ = 5 / 256 = 0.01953125 V (about 19.5 mV).', '|V_out| = 0.01953125 × 200 = **3.90625 V** (≈ 3.91 V).'],
      answer: '|V_out| ≈ 3.91 V.', verify: '200/256 = 0.78125 of V_ref: 0.78125 × 5 = 3.90625 ✓.' },
    { t: 'table', title: 'Weighted resistor vs R-2R ladder', head: ['Point', 'Weighted resistor', 'R-2R ladder'], rows: [
      ['Resistor values', 'n different values: R, 2R … 2ⁿ⁻¹R', 'Only two: R and 2R'], ['Resistors used (n bits)', 'n', 'about 2n'],
      ['Precision problem', 'Very wide range, hard for large n', 'Easy: matched pairs are simple to make on a chip'], ['Use', 'Teaching, small n', 'Most practical DACs']] },
    { t: 'h', text: 'DAC specifications' },
    { t: 'terms', items: [['Resolution', 'smallest output change (1 LSB), as volts, % or bits'], ['Accuracy', 'how close the actual output is to the ideal output, e.g. ±0.1 % of full scale'],
      ['Settling time', 'time for the output to settle within ±½ LSB after the input changes'], ['Offset error', 'output that is not zero when the input is all 0s'],
      ['Linearity error', 'steps that are not all equal'], ['Monotonicity', 'the output never goes down when the input goes up']] },
    { t: 'callout', kind: 'mistake', text: 'Resolution and accuracy are different. A 12-bit DAC has very fine steps (resolution), but if its resistors are poor its output can still be wrong by many steps (accuracy).' },
    { t: 'check', id: 'c3c', q: { type: 'mcq', q: 'The main advantage of the R-2R ladder over the binary-weighted DAC is that it:', options: ['needs no op-amp', 'uses only two resistor values', 'needs fewer resistors', 'has no output step'], answer: 1, explain: 'It uses about twice as many resistors, but only two values, which are easy to make precisely.' } }
  ] },
  /* ------------------------------------------------------------ 4 */
  { id: 'c4', title: '4. A/D conversion: sampling, quantisation and the digital output', level: 1, blocks: [
    { t: 'p', text: 'An ADC does three jobs: **sampling** (measure the signal at regular instants), **quantisation** (round each sample to one of 2ⁿ levels) and **encoding** (write the level as an n-bit binary code). A **sample-and-hold** circuit keeps the voltage steady while the ADC works on it.' },
    { t: 'svg', title: 'Sampling and quantisation', svg: sampSvg, caption: 'The staircase can only take whole levels, so it misses the curve by up to one step. That gap is the quantisation error; more bits make it smaller.' },
    { t: 'formula', html: 'f<sub>s</sub> ≥ 2 f<sub>max</sub>', name: 'Nyquist sampling theorem', vars: [['f_s', 'sampling frequency'], ['f_max', 'highest frequency in the signal; 2 f_max is the Nyquist rate']] },
    { t: 'callout', kind: 'why', text: 'If samples are taken too slowly, a fast signal looks like a slower one — this false slow signal is called **aliasing**. A low-pass (anti-aliasing) filter before the ADC removes frequencies above f_s / 2.' },
    { t: 'formula', html: 'D = ⌊ V<sub>in</sub> / step ⌋, &nbsp; step = V<sub>ref</sub> / 2<sup>n</sup>', name: 'Digital output of an ADC (input range 0 to V_ref, rounding down)', vars: [['⌊ ⌋', 'take the whole-number part'], ['V_in', 'analog input']] },
    { t: 'example', n: '4.1', level: 1, title: 'Digital output of an 8-bit ADC',
      engine: { fn: 'adc', args: [8, 5.12, 3.463], expect: { step: 0.02, code: 173, binary: '10101101', quantError: 0.003 } },
      problem: 'An 8-bit ADC has an input range 0–5.12 V. What is its output for V_in = 3.463 V, and what is the quantisation error?',
      steps: ['Step = 5.12 / 256 = 0.02 V (20 mV).', 'V_in / step = 3.463 / 0.02 = 173.15 → whole part 173.', '173 = 128 + 32 + 8 + 4 + 1 = **10101101₂**.', 'The code stands for 173 × 0.02 = 3.460 V, so the error is 3.463 − 3.460 = **0.003 V** (3 mV).'],
      answer: 'Output 10101101 (173); quantisation error 3 mV.', verify: 'Error must be less than one step (20 mV) for a rounding-down ADC ✓.' },
    { t: 'callout', kind: 'exception', text: 'A **rounding** ADC picks the nearest level, so its maximum quantisation error is **±½ LSB**. A **truncating** (rounding-down) ADC, such as a basic successive-approximation ADC, can be off by up to 1 LSB. Most textbook definitions quote ±½ LSB.' },
    { t: 'example', n: '4.2', level: 1, title: 'Nyquist rate and bit rate of telephone speech',
      problem: 'Telephone speech is limited to about 4 kHz. Find the minimum sampling rate, and the bit rate if each sample is coded with 8 bits.',
      steps: ['Nyquist rate = 2 × 4 kHz = **8 kHz** (8000 samples per second).', 'Bit rate = 8000 samples/s × 8 bits = **64 000 bit/s = 64 kbps**.'],
      answer: '8 kHz; 64 kbps.', verify: 'This is the standard digital telephone channel (PCM), 64 kbps ✓.' },
    { t: 'example', n: '4.3', level: 2, title: 'Audio CD bit rate',
      problem: 'A CD samples sound at 44.1 kHz with 16 bits per sample in 2 channels (stereo). What is the bit rate?',
      steps: ['Bit rate = samples per second × bits per sample × channels.', '= 44 100 × 16 × 2 = **1 411 200 bit/s ≈ 1411 kbps**.'],
      answer: '1 411 200 bit/s (≈ 1.41 Mbps).', verify: '44.1 kHz > 2 × 20 kHz, the upper limit of hearing, so the Nyquist condition holds ✓.' },
    { t: 'formula', html: 'SNR ≈ 6.02 n + 1.76 dB', name: 'Signal-to-quantisation-noise ratio of an ideal n-bit ADC (full-scale sine input)', vars: [['n', 'bits; every extra bit adds about 6 dB']] },
    { t: 'callout', kind: 'shortcut', text: 'Each extra bit doubles the number of levels, halves the step and adds about 6 dB of SNR. An 8-bit ADC: about 49.9 dB; a 16-bit ADC: about 98 dB.' },
    { t: 'hinglish', text: 'ADC ke teen kaam: sampling (samay par naap), quantisation (sabse paas wale level par round), encoding (binary code). Sampling frequency kam se kam signal ki highest frequency ka do guna honi chahiye — yahi Nyquist hai.' },
    { t: 'check', id: 'c4c', q: { type: 'mcq', q: 'A signal contains frequencies up to 15 kHz. The minimum sampling frequency is:', options: ['7.5 kHz', '15 kHz', '30 kHz', '45 kHz'], answer: 2, explain: 'Nyquist rate = 2 × 15 = 30 kHz.' } }
  ] },
  /* ------------------------------------------------------------ 5 */
  { id: 'c5', title: '5. Types of ADC and conversion time', level: 2, blocks: [
    { t: 'h', text: 'Flash (parallel) ADC' },
    { t: 'p', text: 'Uses **2ⁿ − 1 comparators**, each comparing V_in with one level from a resistor divider, and a priority encoder that turns the comparator outputs into binary. All comparators work at once, so conversion takes one step: it is the **fastest** ADC. The cost grows very fast with n (8 bits → 255 comparators), so flash ADCs are used for video and radar at low resolution.' },
    { t: 'h', text: 'Counter (ramp / digital-ramp) ADC' },
    { t: 'p', text: 'A counter starts from 0 and feeds a DAC; each clock the DAC output rises one step. When it passes V_in, a comparator stops the counter, and the count is the answer. Simple but slow: in the worst case it needs **2ⁿ − 1 clock pulses**, and the time depends on V_in. The **tracking (servo)** ADC uses an up/down counter so it follows a slowly changing input.' },
    { t: 'h', text: 'Successive-approximation (SAR) ADC' },
    { t: 'p', text: 'Finds the answer one bit at a time, from the MSB down, like a binary search. Each bit is set to 1; if the DAC output is now more than V_in, the bit is cleared to 0; otherwise it stays 1. An n-bit SAR always needs **n clock cycles** (some books count one or two more for start and end). It is the most common general-purpose ADC.' },
    { t: 'flow', title: 'Successive-approximation algorithm (one bit per clock)', nodes: [
      { id: 'a', text: 'Clear the register; start at the MSB', kind: 'start' }, { id: 'b', text: 'Set this bit to 1' }, { id: 'c', text: 'DAC output ≤ V_in?', kind: 'decision' },
      { id: 'd', text: 'Keep the bit = 1' }, { id: 'e', text: 'Clear the bit to 0' }, { id: 'f', text: 'Move to the next lower bit; repeat until the LSB is done' }, { id: 'g', text: 'Register holds the result', kind: 'end' }],
      edges: [['a', 'b'], ['b', 'c'], ['c', 'd', 'yes'], ['c', 'e', 'no'], ['d', 'f'], ['e', 'f'], ['f', 'g']], caption: 'Each test halves the range that can still contain V_in, which is why n tests are enough for n bits.' },
    { t: 'example', n: '5.1', level: 2, title: 'Tracing a 4-bit SAR conversion',
      engine: { fn: 'sar', args: [4, 1, 10.4], expect: { binary: '1010', vout: 10 } },
      problem: 'A 4-bit SAR ADC has a DAC step of 1 V. Trace the conversion of V_in = 10.4 V.',
      recognise: 'Test bits from the MSB (weight 8 V) down; keep a bit when DAC output ≤ V_in.',
      steps: ['Clock 1: try **1**000 → 8 V ≤ 10.4 → keep. Register 1000.', 'Clock 2: try 1**1**00 → 12 V > 10.4 → clear. Register 1000.', 'Clock 3: try 10**1**0 → 10 V ≤ 10.4 → keep. Register 1010.', 'Clock 4: try 101**1** → 11 V > 10.4 → clear. Register 1010.'],
      answer: 'Output 1010 (10 V) after 4 clocks.', verify: '10.4 / 1 V = 10.4 → whole part 10 = 1010 ✓.' },
    { t: 'example', n: '5.2', level: 2, title: 'Conversion times compared',
      engine: { fn: 'adcTimes', args: [8, 1000000], expect: { flashComparators: 255, sarTime: 0.000008, counterWorstTime: 0.000255 } },
      problem: 'For an 8-bit converter with a 1 MHz clock, find (a) the number of comparators in a flash ADC, (b) the conversion time of a SAR ADC, (c) the worst-case conversion time of a counter ADC.',
      steps: ['Clock period = 1 / 1 MHz = 1 µs.', '(a) Flash: 2⁸ − 1 = **255 comparators**.', '(b) SAR: n = 8 clocks → 8 × 1 µs = **8 µs** (always).', '(c) Counter: up to 2⁸ − 1 = 255 clocks → **255 µs** (worst case).'],
      answer: '255 comparators; 8 µs; 255 µs.', verify: 'SAR is about 32 times faster than the counter ADC at 8 bits, and the gap grows with n ✓.' },
    { t: 'example', n: '5.3', level: 2, title: 'Clock needed for a given SAR conversion time',
      problem: 'A 10-bit SAR ADC must convert in 20 µs. What clock frequency is needed (one clock per bit)?',
      steps: ['10 clocks must fit in 20 µs → one clock = 2 µs.', 'f = 1 / 2 µs = **500 kHz**.'],
      answer: '500 kHz.', verify: '10 × (1 / 500 000) s = 20 µs ✓.' },
    { t: 'h', text: 'Dual-slope (integrating) ADC' },
    { t: 'p', text: 'An integrator charges with V_in for a **fixed** time T₁ (a fixed count N₁), then discharges with a known reference of opposite sign until it reaches zero; the counter measures that time T₂ (count N₂). Because the slopes are proportional to the voltages:' },
    { t: 'formula', html: 'V<sub>in</sub> = V<sub>ref</sub> × T<sub>2</sub> / T<sub>1</sub> = V<sub>ref</sub> × N<sub>2</sub> / N<sub>1</sub>', name: 'Dual-slope ADC', vars: [['N₁', 'fixed count during charging'], ['N₂', 'count during discharging']] },
    { t: 'example', n: '5.4', level: 2, title: 'Dual-slope reading',
      problem: 'A dual-slope ADC integrates V_in for N₁ = 1000 counts. With V_ref = 2 V the discharge takes N₂ = 600 counts. Find V_in.',
      steps: ['V_in = V_ref × N₂ / N₁ = 2 × 600 / 1000 = **1.2 V**.'], answer: '1.2 V.', verify: 'V_in is less than V_ref, so N₂ < N₁ ✓.' },
    { t: 'callout', kind: 'fact', text: 'Dual-slope ADCs are slow but very accurate and reject noise: if T₁ is a whole number of mains cycles (20 ms for 50 Hz in India), mains hum averages to zero. That is why **digital multimeters** use them.' },
    { t: 'p', text: '**Sigma-delta (Σ-Δ)** ADCs sample very fast with a 1-bit converter and use digital filtering to produce high resolution (16–24 bits). They are used in audio and precision measurement.' },
    { t: 'table', title: 'ADC types at a glance', head: ['Type', 'Speed', 'Conversion time (n bits)', 'Hardware / note', 'Typical use'], rows: [
      ['Flash (parallel)', 'Fastest', '1 step', '2ⁿ − 1 comparators', 'Video, radar, oscilloscopes'],
      ['Counter / ramp', 'Slow', 'up to 2ⁿ − 1 clocks (depends on V_in)', 'DAC + counter + 1 comparator', 'Simple, teaching'],
      ['Successive approximation', 'Medium-fast', 'n clocks (fixed)', 'DAC + SAR register + 1 comparator', 'Microcontrollers, data acquisition'],
      ['Dual-slope', 'Slowest', 'long, ~ ms', 'integrator + counter; very accurate, noise-rejecting', 'Digital multimeters'],
      ['Sigma-delta', 'Medium', 'oversampling + filter', '1-bit converter, high resolution', 'Audio, precision sensors']] },
    { t: 'callout', kind: 'trap', text: '“Which ADC needs the most comparators?” → flash. “Which ADC’s conversion time does not depend on the input?” → SAR (and flash). “Which ADC is used in digital voltmeters/multimeters?” → dual-slope (integrating). Do not mix up flash (fastest) with SAR (most common).' },
    { t: 'check', id: 'c5c', q: { type: 'mcq', q: 'A 12-bit SAR ADC uses a 2 MHz clock (one clock per bit). Its conversion time is:', options: ['6 µs', '12 µs', '24 µs', '2.05 ms'], answer: 0, explain: '12 clocks × 0.5 µs = 6 µs.' } }
  ] },
  /* ------------------------------------------------------------ 6 */
  { id: 'c6', title: '6. What a logic family is, and the families you must know', level: 1, blocks: [
    { t: 'p', text: 'A **logic family** is a group of ICs built with the same circuit technology, so they share the same supply voltage, voltage levels, speed and power. Gates from one family can be connected to each other directly. The family is chosen by what matters most: speed, low power, noise immunity or cost.' },
    { t: 'tree', title: 'Classification of logic families', root: { text: 'Digital logic families', children: [
      { text: 'Bipolar (BJT transistors)', children: [
        { text: 'Saturated', note: 'transistors switch fully on (saturation)', children: [{ text: 'RTL', note: 'resistor-transistor; basic gate NOR' }, { text: 'DTL', note: 'diode-transistor; basic gate NAND' }, { text: 'TTL', note: 'transistor-transistor; basic gate NAND' }, { text: 'I²L', note: 'integrated injection logic; very dense' }, { text: 'HTL', note: 'high-threshold logic; very high noise immunity' }] },
        { text: 'Non-saturated', children: [{ text: 'Schottky TTL', note: 'Schottky clamp keeps transistors just out of saturation' }, { text: 'ECL', note: 'emitter-coupled; basic gate OR/NOR; fastest' }] }] },
      { text: 'Unipolar (MOSFET)', children: [{ text: 'PMOS' }, { text: 'NMOS' }, { text: 'CMOS', note: 'p- and n-channel pairs; lowest static power' }] },
      { text: 'Mixed', children: [{ text: 'BiCMOS', note: 'CMOS logic with bipolar output drivers' }] }] },
      caption: 'Saturated circuits are slower because a saturated transistor takes time (storage time) to switch off.' },
    { t: 'callout', kind: 'analogy', text: 'Think of logic families as different engines for the same car body. A gate is still an AND or a NAND; the family decides how fast it runs (speed), how much fuel it burns (power) and how well it ignores bumps on the road (noise).' },
    { t: 'hinglish', text: 'Logic family = gates banane ki ek technology. TTL ka basic gate NAND, ECL ka OR/NOR, RTL ka NOR. ECL sabse fast, CMOS sabse kam power.' },
    { t: 'check', id: 'c6c', q: { type: 'mcq', q: 'The basic gate of standard TTL is:', options: ['NOR', 'NAND', 'OR', 'AND'], answer: 1, explain: 'The multi-emitter input transistor gives a NAND function.' } }
  ] },
  /* ------------------------------------------------------------ 7 */
  { id: 'c7', title: '7. Parameters: levels, noise margin, fan-out, delay and power', level: 2, blocks: [
    { t: 'table', title: 'The four voltage levels (standard TTL, V_CC = 5 V)', head: ['Symbol', 'Meaning', 'Standard TTL'], rows: [
      ['V_IH(min)', 'lowest input voltage accepted as HIGH', '2.0 V'], ['V_IL(max)', 'highest input voltage accepted as LOW', '0.8 V'],
      ['V_OH(min)', 'lowest HIGH voltage the output guarantees', '2.4 V'], ['V_OL(max)', 'highest LOW voltage the output guarantees', '0.4 V']] },
    { t: 'formula', html: 'NM<sub>H</sub> = V<sub>OH(min)</sub> − V<sub>IH(min)</sub> &nbsp;&nbsp; NM<sub>L</sub> = V<sub>IL(max)</sub> − V<sub>OL(max)</sub>', name: 'Noise margins (the family’s noise margin is the smaller of the two)', vars: [['NM_H', 'high-state noise margin'], ['NM_L', 'low-state noise margin']] },
    { t: 'svg', title: 'Where noise margin comes from', svg: nmSvg, caption: 'Noise can add or remove up to the noise margin on the wire between two gates and the receiving gate still reads the correct logic level.' },
    { t: 'example', n: '7.1', level: 1, title: 'Noise margin of 74LS TTL',
      engine: { fn: 'noiseMargin', args: [2.7, 0.5, 2.0, 0.8], expect: { nmh: 0.7, nml: 0.3, nm: 0.3 } },
      problem: '74LS gates have V_OH(min) = 2.7 V, V_OL(max) = 0.5 V, V_IH(min) = 2.0 V, V_IL(max) = 0.8 V. Find NM_H, NM_L and the noise margin of the family.',
      steps: ['NM_H = 2.7 − 2.0 = **0.7 V**.', 'NM_L = 0.8 − 0.5 = **0.3 V**.', 'Noise margin = smaller = **0.3 V**.'], answer: 'NM_H 0.7 V, NM_L 0.3 V, overall 0.3 V.',
      verify: 'Always “output minus input” for HIGH and “input minus output” for LOW, so both come out positive ✓.' },
    { t: 'h', text: 'Fan-in and fan-out' },
    { t: 'p', text: '**Fan-in** is the number of inputs a gate has. **Fan-out** is the number of inputs of the same family that one output can drive without its levels going out of specification. Find it separately for the LOW and the HIGH state, and take the smaller:' },
    { t: 'formula', html: 'fan-out = min( I<sub>OL</sub> / I<sub>IL</sub> , I<sub>OH</sub> / I<sub>IH</sub> ) &nbsp; (whole number, round down)', name: 'Fan-out', vars: [['I_OL, I_OH', 'current the output can sink (LOW) / source (HIGH)'], ['I_IL, I_IH', 'current one input needs in the LOW / HIGH state']] },
    { t: 'example', n: '7.2', level: 2, title: 'Fan-out of standard TTL',
      engine: { fn: 'fanOut', args: [16, 1.6, 0.4, 0.04], expect: { low: 10, high: 10, fanout: 10 } },
      problem: 'Standard TTL: I_OL = 16 mA, I_IL = 1.6 mA, I_OH = 0.4 mA, I_IH = 40 µA. Find the fan-out.',
      steps: ['LOW state: 16 / 1.6 = 10.', 'HIGH state: 0.4 mA / 0.04 mA = 10.', 'Fan-out = min(10, 10) = **10**.'], answer: '10.', verify: 'Convert µA to mA first (40 µA = 0.04 mA) ✓.' },
    { t: 'example', n: '7.3', level: 3, title: 'Mixed loads: 74LS output driving standard TTL inputs',
      engine: { fn: 'fanOut', args: [8, 1.6, 0.4, 0.04], expect: { low: 5, high: 10, fanout: 5 } },
      problem: 'A 74LS output (I_OL = 8 mA, I_OH = 0.4 mA) drives standard TTL inputs (I_IL = 1.6 mA, I_IH = 40 µA). How many inputs can it drive?',
      steps: ['LOW: 8 / 1.6 = 5.', 'HIGH: 0.4 / 0.04 = 10.', 'Fan-out = min = **5** (the LOW state limits it).'], answer: '5 inputs.', verify: 'Driving its own family (I_IL = 0.4 mA, I_IH = 20 µA) a 74LS output gives min(20, 20) = 20 ✓.' },
    { t: 'h', text: 'Propagation delay, power and speed-power product' },
    { t: 'svg', title: 'Propagation delay of an inverter', svg: tpdSvg, caption: 't_PHL: output going HIGH → LOW; t_PLH: output going LOW → HIGH. Both are measured between the 50 % points of input and output.' },
    { t: 'formula', html: 't<sub>pd</sub> = (t<sub>PHL</sub> + t<sub>PLH</sub>) / 2 &nbsp;&nbsp; SPP = t<sub>pd</sub> × P<sub>D</sub>', name: 'Average propagation delay and speed-power product (figure of merit, in picojoules)', vars: [['P_D', 'average power dissipated per gate'], ['SPP', 'lower is better']] },
    { t: 'example', n: '7.4', level: 1, title: 'Delay and speed-power product',
      problem: 'A gate has t_PHL = 7 ns, t_PLH = 11 ns and dissipates 2 mW. Find t_pd and the speed-power product.',
      steps: ['t_pd = (7 + 11) / 2 = **9 ns**.', 'SPP = 9 ns × 2 mW = 18 × 10⁻¹² J = **18 pJ**.'], answer: '9 ns; 18 pJ.', verify: 'ns × mW = 10⁻⁹ × 10⁻³ = 10⁻¹² J = pJ ✓.' },
    { t: 'callout', kind: 'shortcut', text: 'Units trick: (ns) × (mW) = pJ directly. 10 ns × 10 mW = 100 pJ (standard TTL); 9.5 ns × 2 mW = 19 pJ (74LS).' },
    { t: 'callout', kind: 'trap', text: 'Fan-out uses CURRENTS; noise margin uses VOLTAGES. Fan-in is just the number of inputs — no calculation. Exams swap these definitions in the options.' },
    { t: 'check', id: 'c7c', q: { type: 'mcq', q: 'V_OH(min) = 2.4 V, V_OL(max) = 0.4 V, V_IH(min) = 2.0 V, V_IL(max) = 0.8 V. The noise margin is:', options: ['0.4 V', '1.2 V', '1.6 V', '2.0 V'], answer: 0, explain: 'NM_H = 0.4, NM_L = 0.4; smaller = 0.4 V.' } }
  ] },
  /* ------------------------------------------------------------ 8 */
  { id: 'c8', title: '8. TTL in detail', level: 2, blocks: [
    { t: 'p', text: 'TTL runs from **V_CC = 5 V ± 5 %**. Its input stage is a **multi-emitter transistor** (one emitter per input), which performs the AND; the following stages invert it, so the basic TTL gate is a **NAND**. The 74 series is for commercial use (0 to 70 °C); the 54 series is the military version (−55 to 125 °C).' },
    { t: 'table', title: 'TTL output types', head: ['Output type', 'How it works', 'Use and rule'], rows: [
      ['Totem-pole', 'two transistors stacked; one pulls up, one pulls down', 'fast switching, low output resistance; NEVER connect two totem-pole outputs together (a HIGH and a LOW would short V_CC to ground)'],
      ['Open-collector', 'no pull-up transistor; an external pull-up resistor is required', 'outputs may be tied together → **wired-AND**; drives LEDs, relays, shared lines'],
      ['Tri-state (three-state)', 'HIGH, LOW, or **high-impedance** (disconnected) when the enable input is off', 'lets many devices share one bus; only one is enabled at a time']] },
    { t: 'table', title: 'TTL sub-families (typical values per gate)', head: ['Series', 'Name', 't_pd', 'Power', 'Speed-power'], rows: [
      ['74', 'standard', '≈ 10 ns', '10 mW', '≈ 100 pJ'], ['74L', 'low-power', '≈ 33 ns', '1 mW', '≈ 33 pJ'], ['74H', 'high-speed', '≈ 6 ns', '22 mW', '≈ 132 pJ'],
      ['74S', 'Schottky', '≈ 3 ns', '≈ 20 mW', '≈ 60 pJ'], ['74LS', 'low-power Schottky', '≈ 9.5 ns', '2 mW', '≈ 19 pJ'],
      ['74AS', 'advanced Schottky', '≈ 1.7 ns', '8 mW', '≈ 14 pJ'], ['74ALS', 'advanced low-power Schottky', '≈ 4 ns', '1.2 mW', '≈ 5 pJ'], ['74F', 'fast', '≈ 3 ns', '≈ 4–6 mW', '≈ 12–18 pJ']],
      caption: 'Typical textbook values; data sheets vary a little. What matters for exams is the ranking: S/AS fastest TTL, LS/ALS low power, ALS best speed-power product.' },
    { t: 'callout', kind: 'why', text: 'A **Schottky diode** connected across the base-collector junction diverts extra base current, so the transistor never goes into deep saturation. Without stored charge to remove, it switches off much faster. That is why 74S and 74LS are faster than standard 74 at the same or lower power.' },
    { t: 'callout', kind: 'fact', text: 'An unconnected (floating) TTL input behaves as **HIGH**, because no current flows out of the emitter. Good practice is still to tie unused inputs to V_CC through a resistor (or to a used input), because a floating input picks up noise.' },
    { t: 'check', id: 'c8c', q: { type: 'mcq', q: 'Wired-AND connection of gate outputs is possible with:', options: ['Totem-pole outputs', 'Open-collector outputs', 'Tri-state outputs only when all are enabled', 'Any TTL output'], answer: 1, explain: 'Open-collector outputs with a common pull-up resistor give wired-AND.' } }
  ] },
  /* ------------------------------------------------------------ 9 */
  { id: 'c9', title: '9. ECL, CMOS and the other families', level: 2, blocks: [
    { t: 'h', text: 'ECL (emitter-coupled logic)' },
    { t: 'p', text: 'ECL is built from a **differential amplifier** whose transistors are never allowed to saturate (current-mode logic). With no storage time it is the **fastest** bipolar family (delays around 1 ns or less). The price is **high power**, a negative supply (typically V_EE = −5.2 V, V_CC = 0), small voltage swing (about −0.9 V for HIGH and −1.75 V for LOW in the 10K series) and therefore a **small noise margin**.' },
    { t: 'list', items: ['Basic gate: **OR/NOR** — both outputs are available at once (complementary outputs).', 'Outputs can be tied together to give **wired-OR**.', 'Used in very-high-speed circuits: fast counters, communication equipment, older supercomputers.'] },
    { t: 'h', text: 'CMOS (complementary MOS)' },
    { t: 'p', text: 'A CMOS gate pairs p-channel and n-channel MOSFETs so that, in either steady state, one of them is off and almost **no current flows from supply to ground**. Static power is nearly zero; power is used mainly when the outputs switch, charging and discharging the load capacitance:' },
    { t: 'formula', html: 'P<sub>D</sub> = C<sub>L</sub> V<sub>DD</sub><sup>2</sup> f', name: 'CMOS dynamic power', vars: [['C_L', 'load capacitance'], ['V_DD', 'supply voltage'], ['f', 'switching frequency']] },
    { t: 'example', n: '9.1', level: 2, title: 'CMOS power at 1 MHz',
      engine: { fn: 'cmosPower', args: [50e-12, 5, 1000000], expect: 0.00125 },
      problem: 'A CMOS gate drives 50 pF at V_DD = 5 V and switches at 1 MHz. Find its dynamic power.',
      steps: ['P = C V² f = 50 × 10⁻¹² × 5² × 10⁶.', '= 50 × 10⁻¹² × 25 × 10⁶ = 1250 × 10⁻⁶ W = **1.25 mW**.'], answer: '1.25 mW.',
      verify: 'Power is proportional to f: at 10 MHz it would be 12.5 mW, more than a 74LS gate. So CMOS saves power mainly at low and medium frequencies ✓.' },
    { t: 'list', items: ['**Wide supply range**: 3–15 V for the 4000B series; 2–6 V for 74HC.', '**High noise margin**: roughly 30 % or more of V_DD.', '**Very high fan-out** at low frequency (inputs draw almost no DC current); at high frequency the input capacitance limits it.', '**Inputs must never float**: tie unused inputs to V_DD or ground. A floating CMOS input can drift into the middle and make both transistors conduct.', 'MOS inputs are damaged by **static electricity**; handle with care.', '**74HC** is high-speed CMOS with 74-series pin-outs; **74HCT** has TTL-compatible input levels.'] },
    { t: 'h', text: 'The others in one line each' },
    { t: 'table', head: ['Family', 'Remember it for'], rows: [
      ['RTL (resistor-transistor)', 'the earliest IC family; basic gate NOR; poor fan-out and noise margin'],
      ['DTL (diode-transistor)', 'diodes for the AND, transistor for inversion; basic gate NAND; slow'],
      ['HTL (high-threshold)', 'high supply (about 15 V) for very high noise immunity; industrial control'],
      ['I²L (integrated injection)', 'very small cells, high packing density; used inside LSI chips'],
      ['NMOS / PMOS', 'single-type MOS; NMOS was used for early microprocessors and memories; denser than CMOS but uses more static power'],
      ['BiCMOS', 'CMOS logic inside, bipolar drivers at the outputs: low power plus strong drive']] },
    { t: 'callout', kind: 'trap', title: 'Highest noise immunity: HTL or CMOS?', text: 'Among the families listed in an option set, pick **HTL** if it is offered (it was designed for noise immunity). If HTL is not offered, **CMOS** has the highest noise margin of the common families. ECL has the lowest.' },
    { t: 'hinglish', text: 'ECL: transistor saturate nahi hota, isliye sabse fast, par power zyada aur noise margin kam. CMOS: static power almost zero, power frequency ke saath badhti hai (P = CV²f). CMOS ka input kabhi khula mat chhodo.' },
    { t: 'check', id: 'c9c', q: { type: 'mcq', q: 'In ECL, the transistors:', options: ['always operate in saturation', 'never saturate', 'are MOSFETs', 'need a +15 V supply'], answer: 1, explain: 'ECL keeps transistors in the active region, which is why it is so fast.' } }
  ] },
  /* ------------------------------------------------------------ 10 */
  { id: 'c10', title: '10. Comparing families, interfacing and wired logic', level: 2, blocks: [
    { t: 'table', title: 'Family comparison (typical; ranks matter more than exact numbers)', head: ['Parameter', 'Standard TTL (74)', '74LS', 'ECL (10K)', 'CMOS (74HC)', 'CMOS (4000B)'], rows: [
      ['Basic gate', 'NAND', 'NAND', 'OR/NOR', 'NAND/NOR', 'NAND/NOR'], ['Supply', '+5 V', '+5 V', '−5.2 V', '2–6 V', '3–15 V'],
      ['Propagation delay', '≈ 10 ns', '≈ 9.5 ns', '≈ 2 ns or less', '≈ 8–10 ns', 'tens of ns'], ['Power per gate (static)', '10 mW', '2 mW', '≈ 25 mW', 'microwatts', 'nanowatts–microwatts'],
      ['Noise margin', '0.4 V', '0.3 V', 'small (≈ 0.15–0.3 V)', 'about 1–1.4 V at 5 V', 'about 1.5 V at 5 V'], ['Fan-out (own family)', '10', '20', '≈ 25', '≫ 10 at low f', '≫ 10 at low f']] },
    { t: 'bars', title: 'Typical propagation delay per gate (ns, lower is faster)', unit: 'ns', items: [
      { label: 'ECL', parts: [['delay', 1]] }, { label: '74AS', parts: [['delay', 1.7]] }, { label: '74S', parts: [['delay', 3]] }, { label: '74F', parts: [['delay', 3]] },
      { label: '74ALS', parts: [['delay', 4]] }, { label: '74HC', parts: [['delay', 9]] }, { label: '74LS', parts: [['delay', 9.5]] }, { label: '74 (standard)', parts: [['delay', 10]] }],
      caption: 'Typical textbook figures. CMOS 4000B (not shown) is slower still, about 50 ns or more at 5 V.' },
    { t: 'h', text: 'Connecting one family to another (interfacing)' },
    { t: 'list', items: ['**TTL output → CMOS (74HC) input**: TTL’s HIGH (2.4–3.4 V) may be below the HC input’s V_IH (3.5 V at 5 V). Use a **pull-up resistor** on the TTL output, or use **74HCT**, whose inputs accept TTL levels.', '**CMOS (5 V) output → TTL input**: levels are fine; check that the CMOS output can sink the TTL input’s I_IL.', 'Different supplies (e.g. 4000B at 12 V → TTL at 5 V) need a **level shifter / buffer**.'] },
    { t: 'h', text: 'Wired logic' },
    { t: 'table', head: ['Outputs tied together', 'Result'], rows: [['Open-collector TTL (with pull-up)', 'Wired-AND'], ['ECL (emitter-follower outputs)', 'Wired-OR'], ['Totem-pole TTL', 'Not allowed — can damage the gates'], ['Tri-state', 'Allowed on a bus if only one output is enabled at a time']] },
    { t: 'callout', kind: 'mistake', text: 'Do not say “CMOS uses no power”. Its static power is tiny, but its dynamic power (C V² f) can exceed TTL at very high frequencies.' },
    { t: 'check', id: 'c10c', q: { type: 'mcq', q: 'A TTL output must drive a 74HC CMOS input at 5 V. The simplest fix is to:', options: ['add a pull-up resistor on the TTL output', 'add a series capacitor', 'remove the CMOS supply', 'use an ECL gate between them'], answer: 0, explain: 'The pull-up raises the TTL HIGH level above the HC input’s V_IH (or use 74HCT).' } }
  ] },
  /* ------------------------------------------------------------ 11 */
  { id: 'c11', title: '11. Exam facts, traps and revision', level: 1, blocks: [
    { t: 'table', title: 'One-line facts asked as MCQs', head: ['Question', 'Answer'], rows: [
      ['Fastest ADC', 'Flash (parallel)'], ['Comparators in an n-bit flash ADC', '2ⁿ − 1'], ['ADC in digital multimeters', 'Dual-slope (integrating)'], ['Most common general-purpose ADC', 'Successive approximation'],
      ['Clock cycles for an n-bit SAR', 'n'], ['Worst-case clocks, counter ADC', '2ⁿ − 1'], ['DAC with only two resistor values', 'R-2R ladder'], ['% resolution of n-bit DAC', '100 / (2ⁿ − 1)'],
      ['Minimum sampling rate', '2 × highest frequency (Nyquist rate)'], ['Fastest logic family', 'ECL'], ['Lowest power family', 'CMOS'], ['Basic gate of TTL / ECL / RTL / DTL', 'NAND / OR-NOR / NOR / NAND'],
      ['Wired-AND', 'Open-collector'], ['Wired-OR', 'ECL'], ['Third state of a tri-state output', 'High impedance'], ['Floating TTL input acts as', 'HIGH'], ['TTL supply', '5 V ± 5 %'], ['Highest packing density (bipolar)', 'I²L']] },
    { t: 'h', text: 'Method summary for numericals' },
    { t: 'steps', title: 'Converter numericals', items: ['Write n and 2ⁿ first.', 'Decide the step: V_ref / 2ⁿ (reference given) or V_FS / (2ⁿ − 1) (full scale given).', 'DAC output = step × D. ADC code = whole part of V_in / step.', 'SAR: n clocks; counter: up to 2ⁿ − 1 clocks; flash: 2ⁿ − 1 comparators.', 'Check units (µs, mV) and that the answer is below full scale.'] },
    { t: 'steps', title: 'Logic-family numericals', items: ['Noise margin: NM_H = V_OH − V_IH, NM_L = V_IL − V_OL; answer = smaller.', 'Fan-out: I_OL / I_IL and I_OH / I_IH (same units!), round down, take the smaller.', 't_pd = average of t_PHL and t_PLH.', 'Speed-power product: ns × mW = pJ.', 'CMOS power: C V² f.'] },
    { t: 'callout', kind: 'trap', text: 'Five traps: (1) using 2ⁿ when the question gives full scale; (2) forgetting to convert µA to mA in fan-out; (3) taking the larger noise margin instead of the smaller; (4) saying SAR needs 2ⁿ clocks (that is the counter ADC); (5) calling ECL “low power”.' },
    { t: 'hinglish', text: 'Revision mantra: Flash = fastest, SAR = n clocks, Dual-slope = multimeter. ECL = fastest family, CMOS = lowest power, TTL = NAND. Noise margin aur fan-out mein hamesha chhota value lo.' }
  ] }
  ],
  exam: {
    prelims: ['DAC step size, % resolution and output voltage', 'ADC output code and quantisation error', 'Nyquist rate', 'Comparators in a flash ADC; SAR and counter conversion times', 'Noise margin, fan-out, propagation delay, speed-power product', 'Fastest / lowest-power family; basic gate of each family; wired-AND / wired-OR'],
    mains: [], pyqIds: [],
    note: 'No previous-year question text on converters or logic families is available in this project’s verified sources, so none is shown as a PYQ. The topics are listed in the STET Computer Science syllabus unit on Digital Logic (as reported; see the Official syllabus register).'
  },
  summary: {
    points: ['A DAC gives V_out = step × D; an ADC gives D = whole part of V_in / step.', 'Step = V_ref / 2ⁿ (reference given) or V_FS / (2ⁿ − 1) (full scale given); % resolution = 100 / (2ⁿ − 1).', 'Weighted-resistor DACs need n resistor values; R-2R ladders need only R and 2R.', 'Sample at least twice the highest signal frequency (Nyquist); slower sampling causes aliasing.', 'Quantisation error is at most ½ LSB for a rounding ADC; each extra bit adds about 6 dB of SNR.', 'Flash: 2ⁿ − 1 comparators, fastest. SAR: n clocks, most common. Counter: up to 2ⁿ − 1 clocks. Dual-slope: slow, accurate, used in multimeters.', 'Noise margin: NM_H = V_OH − V_IH, NM_L = V_IL − V_OL; take the smaller. Standard TTL: 0.4 V.', 'Fan-out = min(I_OL / I_IL, I_OH / I_IH). Standard TTL 10, 74LS 20.', 't_pd = (t_PHL + t_PLH) / 2; speed-power product = t_pd × P (pJ).', 'TTL: NAND, 5 V, totem-pole / open-collector (wired-AND) / tri-state. ECL: fastest, non-saturating, OR/NOR, high power. CMOS: lowest static power, P = C V² f, inputs must not float.'],
    dates: [['1928', 'Harry Nyquist’s paper on telegraph transmission states the sampling-rate condition'], ['1956', 'Emitter-coupled logic (current-switch logic) developed at IBM'], ['1961', 'TTL invented by James L. Buie at TRW'], ['1963', 'CMOS invented by Frank Wanlass at Fairchild Semiconductor']],
    terms: [['LSB / step size', 'smallest change of a converter'], ['Full scale', 'largest output (all 1s)'], ['Quantisation error', 'difference between the true input and the level its code represents'], ['Nyquist rate', 'twice the highest signal frequency'], ['Aliasing', 'false low frequency caused by sampling too slowly'], ['Noise margin', 'noise a connection can tolerate without a wrong logic level'], ['Fan-out', 'loads one output can drive'], ['Propagation delay', 'time from input change to output change'], ['Speed-power product', 't_pd × power; figure of merit']],
    memory: ['“Flash fires all at once; SAR searches; the counter climbs; the dual-slope waits.”', 'Noise margin: “output beats input” for HIGH (V_OH − V_IH), “input beats output” for LOW (V_IL − V_OL).', 'ECL Eats power, CMOS Conserves it.']
  },
  formulaSheet: [['DAC step (reference)', 'V_ref / 2ⁿ'], ['DAC step (full scale)', 'V_FS / (2ⁿ − 1)'], ['DAC output', 'step × D'], ['% resolution', '100 / (2ⁿ − 1)'], ['ADC code', '⌊V_in / step⌋'], ['Nyquist', 'f_s ≥ 2 f_max'], ['Ideal ADC SNR', '6.02 n + 1.76 dB'], ['Flash comparators', '2ⁿ − 1'], ['SAR time', 'n × T_clk'], ['Counter worst time', '(2ⁿ − 1) × T_clk'], ['Dual-slope', 'V_in = V_ref × N₂ / N₁'], ['Noise margins', 'V_OH − V_IH, V_IL − V_OL'], ['Fan-out', 'min(I_OL/I_IL, I_OH/I_IH)'], ['t_pd', '(t_PHL + t_PLH) / 2'], ['Speed-power product', 't_pd × P'], ['CMOS power', 'C V² f']],
  practice: [
    { id: 'q1', type: 'mcq', difficulty: 'E', q: 'The percentage resolution of an 8-bit DAC (full-scale convention) is about:', options: ['0.39 %', '0.78 %', '1.0 %', '0.20 %'], answer: 0, explain: '100 / (2⁸ − 1) = 100 / 255 ≈ 0.392 %.', label: 'AI-generated practice' },
    { id: 'q2', type: 'mcq', difficulty: 'E', q: 'How many comparators does a 4-bit flash ADC need?', options: ['4', '8', '15', '16'], answer: 2, explain: '2⁴ − 1 = 15.', label: 'AI-generated practice' },
    { id: 'q3', type: 'mcq', difficulty: 'E', q: 'The fastest type of A/D converter is:', options: ['Counter (ramp) type', 'Successive approximation', 'Dual-slope', 'Flash (parallel)'], answer: 3, explain: 'All comparators work at once, so conversion takes a single step.', label: 'AI-generated practice' },
    { id: 'q4', type: 'mcq', difficulty: 'E', q: 'Digital multimeters usually use which ADC?', options: ['Flash', 'Dual-slope (integrating)', 'Successive approximation', 'Sigma-delta only'], answer: 1, explain: 'Dual-slope is slow but accurate and rejects mains noise.', label: 'AI-generated practice' },
    { id: 'q5', type: 'mcq', difficulty: 'M', q: 'A 4-bit DAC has V_ref = 8 V and step = V_ref / 2ⁿ. The output for input 1100 is:', options: ['6 V', '6.4 V', '4.8 V', '7.5 V'], answer: 0, explain: 'Step 0.5 V × 12 = 6 V.', label: 'AI-generated practice', engine: { fn: 'dac', args: [4, 8, '1100'], expect: { out: 6 } } },
    { id: 'q6', type: 'mcq', difficulty: 'M', q: 'A 10-bit DAC has a full-scale output of 10.23 V. Its step size is:', options: ['10 mV', '9.99 mV', '1 mV', '20 mV'], answer: 0, explain: '10.23 / (2¹⁰ − 1) = 10.23 / 1023 = 0.01 V.', label: 'AI-generated practice', engine: { fn: 'dac', args: [10, 10.23, 0, 'fs'], expect: { step: 0.01 } } },
    { id: 'q7', type: 'mcq', difficulty: 'M', q: 'A 12-bit SAR ADC uses a 2 MHz clock (one clock per bit). Conversion time:', options: ['6 µs', '12 µs', '24 µs', '2.05 ms'], answer: 0, explain: '12 × 0.5 µs = 6 µs.', label: 'AI-generated practice', engine: { fn: 'adcTimes', args: [12, 2000000], expect: { sarTime: 0.000006 } } },
    { id: 'q8', type: 'mcq', difficulty: 'M', q: 'The worst-case conversion time of an 8-bit counter-type ADC with a 1 MHz clock is:', options: ['8 µs', '128 µs', '255 µs', '256 ms'], answer: 2, explain: 'Up to 2⁸ − 1 = 255 clocks of 1 µs.', label: 'AI-generated practice', engine: { fn: 'adcTimes', args: [8, 1000000], expect: { counterWorstTime: 0.000255 } } },
    { id: 'q9', type: 'mcq', difficulty: 'E', q: 'A signal’s highest frequency is 15 kHz. The minimum sampling rate to avoid aliasing is:', options: ['7.5 kHz', '15 kHz', '30 kHz', '60 kHz'], answer: 2, explain: 'Nyquist rate = 2 × 15 kHz.', label: 'AI-generated practice' },
    { id: 'q10', type: 'mcq', difficulty: 'M', q: 'An 8-bit ADC has range 0–2.56 V. Its output for 1.28 V is:', options: ['10000000', '01111111', '11000000', '01000000'], answer: 0, explain: 'Step 10 mV; 1.28 / 0.01 = 128 = 10000000.', label: 'AI-generated practice', engine: { fn: 'adc', args: [8, 2.56, 1.28], expect: { binary: '10000000' } } },
    { id: 'q11', type: 'mcq', difficulty: 'E', q: 'A DAC that needs only two resistor values, whatever the number of bits, is the:', options: ['binary-weighted resistor DAC', 'R-2R ladder DAC', 'flash DAC', 'dual-slope DAC'], answer: 1, explain: 'R and 2R only.', label: 'AI-generated practice' },
    { id: 'q12', type: 'mcq', difficulty: 'M', q: 'In an 8-bit binary-weighted resistor DAC the MSB resistor is 1 kΩ. The LSB resistor is:', options: ['8 kΩ', '64 kΩ', '128 kΩ', '256 kΩ'], answer: 2, explain: 'LSB resistor = 2ⁿ⁻¹ × R = 2⁷ × 1 kΩ = 128 kΩ.', label: 'AI-generated practice' },
    { id: 'q13', type: 'mcq', difficulty: 'E', q: 'The basic gate of standard TTL is:', options: ['NOR', 'NAND', 'OR', 'XOR'], answer: 1, explain: 'Multi-emitter input transistor + inverting stages = NAND.', label: 'AI-generated practice' },
    { id: 'q14', type: 'mcq', difficulty: 'E', q: 'The fastest logic family is:', options: ['TTL', 'CMOS', 'ECL', 'RTL'], answer: 2, explain: 'ECL transistors never saturate, so there is no storage delay.', label: 'AI-generated practice' },
    { id: 'q15', type: 'mcq', difficulty: 'E', q: 'The logic family with the lowest static power dissipation is:', options: ['ECL', 'TTL', 'CMOS', 'DTL'], answer: 2, explain: 'In steady state one transistor of each CMOS pair is off.', label: 'AI-generated practice' },
    { id: 'q16', type: 'mcq', difficulty: 'M', q: 'V_OH(min) = 2.4 V, V_OL(max) = 0.4 V, V_IH(min) = 2.0 V, V_IL(max) = 0.8 V. The noise margin is:', options: ['0.4 V', '0.8 V', '1.6 V', '2.0 V'], answer: 0, explain: 'NM_H = NM_L = 0.4 V.', label: 'AI-generated practice', engine: { fn: 'noiseMargin', args: [2.4, 0.4, 2.0, 0.8], expect: { nm: 0.4 } } },
    { id: 'q17', type: 'mcq', difficulty: 'M', q: 'I_OL = 16 mA, I_IL = 1.6 mA, I_OH = 400 µA, I_IH = 40 µA. Fan-out =', options: ['4', '10', '16', '40'], answer: 1, explain: 'min(16/1.6, 400/40) = 10.', label: 'AI-generated practice', engine: { fn: 'fanOut', args: [16, 1.6, 0.4, 0.04], expect: { fanout: 10 } } },
    { id: 'q18', type: 'mcq', difficulty: 'M', q: 't_PHL = 6 ns and t_PLH = 10 ns. The average propagation delay is:', options: ['4 ns', '8 ns', '16 ns', '60 ns'], answer: 1, explain: '(6 + 10) / 2 = 8 ns.', label: 'AI-generated practice' },
    { id: 'q19', type: 'mcq', difficulty: 'M', q: 'A gate has t_pd = 5 ns and P_D = 4 mW. Its speed-power product is:', options: ['1.25 pJ', '9 pJ', '20 pJ', '20 nJ'], answer: 2, explain: '5 ns × 4 mW = 20 pJ.', label: 'AI-generated practice' },
    { id: 'q20', type: 'mcq', difficulty: 'E', q: 'Wired-AND is possible with which TTL output?', options: ['Totem-pole', 'Open-collector', 'Schottky totem-pole', 'None'], answer: 1, explain: 'Open-collector outputs share one pull-up resistor.', label: 'AI-generated practice' },
    { id: 'q21', type: 'mcq', difficulty: 'E', q: 'ECL transistors operate in the:', options: ['saturation region', 'cut-off and saturation regions', 'active (non-saturated) region', 'breakdown region'], answer: 2, explain: 'ECL is non-saturating current-mode logic.', label: 'AI-generated practice' },
    { id: 'q22', type: 'mcq', difficulty: 'M', q: 'A CMOS gate drives 20 pF at 5 V and switches at 10 MHz. Dynamic power ≈', options: ['0.5 mW', '1 mW', '5 mW', '50 mW'], answer: 2, explain: '20 × 10⁻¹² × 25 × 10⁷ = 5 × 10⁻³ W.', label: 'AI-generated practice', engine: { fn: 'cmosPower', args: [20e-12, 5, 10000000], expect: 0.005 } },
    { id: 'q23', type: 'mcq', difficulty: 'E', q: 'Unused inputs of a CMOS gate should be:', options: ['left open', 'tied to V_DD or ground as the logic needs', 'connected to the output', 'connected to a capacitor only'], answer: 1, explain: 'A floating CMOS input can drift and make both transistors conduct.', label: 'AI-generated practice' },
    { id: 'q24', type: 'mcq', difficulty: 'M', q: 'Schottky TTL is faster than standard TTL because:', options: ['it uses MOSFETs', 'a Schottky diode keeps transistors out of deep saturation', 'it uses a higher supply voltage', 'it has fewer transistors'], answer: 1, explain: 'No stored charge → shorter switch-off time.', label: 'AI-generated practice' },
    { id: 'q25', type: 'mcq', difficulty: 'H', q: 'A 74LS output (I_OL = 8 mA, I_OH = 0.4 mA) drives standard TTL inputs (I_IL = 1.6 mA, I_IH = 40 µA). Fan-out =', options: ['5', '10', '20', '50'], answer: 0, explain: 'LOW state: 8 / 1.6 = 5; HIGH state: 10; smaller = 5.', label: 'AI-generated practice', engine: { fn: 'fanOut', args: [8, 1.6, 0.4, 0.04], expect: { fanout: 5 } } },
    { id: 'q26', type: 'mcq', difficulty: 'M', q: 'A dual-slope ADC integrates for N₁ = 2000 counts; with V_ref = 1 V the discharge count is N₂ = 500. V_in =', options: ['0.25 V', '0.5 V', '2 V', '4 V'], answer: 0, explain: '1 × 500 / 2000 = 0.25 V.', label: 'AI-generated practice' },
    { id: 'q27', type: 'mcq', difficulty: 'E', q: 'The third state of a tri-state output is:', options: ['a voltage halfway between HIGH and LOW', 'high impedance', 'a short circuit to ground', 'a pulse'], answer: 1, explain: 'The output is effectively disconnected so others can drive the bus.', label: 'AI-generated practice' },
    { id: 'q28', type: 'mcq', difficulty: 'H', q: 'The minimum number of bits for a DAC whose resolution must be 0.1 % of full scale or better is:', options: ['8', '9', '10', '12'], answer: 2, explain: '100 / (2ⁿ − 1) ≤ 0.1 ⇒ 2ⁿ ≥ 1001 ⇒ n = 10.', label: 'AI-generated practice' },
    { id: 'q29', type: 'mcq', difficulty: 'M', q: 'The maximum quantisation error of an ideal rounding ADC is:', options: ['±1 LSB', '±½ LSB', '±2 LSB', 'zero'], answer: 1, explain: 'It picks the nearest level, so it is at most half a step away.', label: 'AI-generated practice' },
    { id: 'q30', type: 'mcq', difficulty: 'H', q: 'A 4-bit SAR ADC has a DAC step of 0.5 V. For V_in = 5.3 V the output is:', options: ['1010', '1011', '1100', '0101'], answer: 0, explain: 'Trials: 1000 (4 V) keep, 1100 (6 V) clear, 1010 (5 V) keep, 1011 (5.5 V) clear → 1010.', label: 'AI-generated practice', engine: { fn: 'sar', args: [4, 0.5, 5.3], expect: { binary: '1010' } } }
  ],
  flashcards: [
    { q: 'DAC step size when V_ref is given?', a: 'V_ref / 2ⁿ.' }, { q: 'DAC step size when the full-scale output is given?', a: 'V_FS / (2ⁿ − 1).' },
    { q: '% resolution of an n-bit DAC?', a: '100 / (2ⁿ − 1) %.' }, { q: 'Why is the R-2R ladder preferred?', a: 'Only two resistor values, easy to make precisely.' },
    { q: 'Nyquist rate?', a: 'Twice the highest frequency in the signal.' }, { q: 'What is aliasing?', a: 'A false lower frequency caused by sampling below the Nyquist rate.' },
    { q: 'Comparators in an n-bit flash ADC?', a: '2ⁿ − 1.' }, { q: 'Clock cycles for an n-bit SAR ADC?', a: 'n (fixed).' },
    { q: 'Worst-case clocks for a counter ADC?', a: '2ⁿ − 1.' }, { q: 'ADC used in digital multimeters?', a: 'Dual-slope (integrating).' },
    { q: 'Noise margins?', a: 'NM_H = V_OH − V_IH, NM_L = V_IL − V_OL; take the smaller.' }, { q: 'Fan-out formula?', a: 'min(I_OL / I_IL, I_OH / I_IH), rounded down.' },
    { q: 'Speed-power product units?', a: 'ns × mW = pJ.' }, { q: 'Fastest family? Lowest-power family?', a: 'ECL; CMOS.' },
    { q: 'Basic gates of TTL, ECL, RTL, DTL?', a: 'NAND, OR/NOR, NOR, NAND.' }, { q: 'Wired-AND and wired-OR come from?', a: 'Open-collector TTL; ECL.' },
    { q: 'CMOS dynamic power?', a: 'P = C V² f.' }, { q: 'A floating TTL input reads as?', a: 'HIGH (but tie it anyway).' }
  ]
});
})();
