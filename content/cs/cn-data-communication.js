/* FULL CHAPTER — Data communication fundamentals: components, data flow, protocols and standards; analog and digital
   signals (amplitude, frequency, period, phase, wavelength, composite signals and bandwidth); bit rate, baud rate and
   signal levels; transmission impairments and decibels; Nyquist and Shannon limits; performance (throughput, latency,
   bandwidth-delay product, jitter); line coding (NRZ-L, NRZ-I, RZ, Manchester, differential Manchester, AMI,
   pseudoternary); block coding and scrambling; analog-to-digital conversion (PCM, sampling, quantisation, delta
   modulation); digital-to-analog modulation (ASK, FSK, PSK, QAM); analog modulation (AM, FM, PM) and multiplexing (FDM,
   TDM, WDM, spread spectrum); transmission media and switching (circuit, packet, message). Covers syllabus chapter CN.1
   (STET Paper II and BPSC TRE CS units on data communication and the physical layer).
   Written for Bihar Exam Academy 2027 (original explanations). Worked examples with an `engine` spec are recomputed by
   tests/tests.html ("CN data communication chapter") with the data-communication engines in app/js/engines.js.
   Practice questions are AI-generated (labelled). */
(function () {
var S = 'font-family:var(--sans)';
function t(x, y, s, o) { o = o || {}; return '<text x="' + x + '" y="' + y + '" font-size="' + (o.size || 13) + '"' + (o.anchor ? ' text-anchor="' + o.anchor + '"' : '') + (o.bold ? ' font-weight="700"' : '') + (o.mono ? ' font-family="var(--mono)"' : '') + ' fill="' + (o.fill || 'var(--ink)') + '">' + s + '</text>'; }
function rect(x, y, w, h, fill, rx, stroke) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (rx == null ? 4 : rx) + '" fill="' + fill + '" stroke="' + (stroke || 'var(--line)') + '"/>'; }
function line(x1, y1, x2, y2, col, w, dash) { return '<path d="M' + x1 + ',' + y1 + ' L' + x2 + ',' + y2 + '" stroke="' + (col || 'var(--ink2)') + '" stroke-width="' + (w || 1.4) + '" fill="none"' + (dash ? ' stroke-dasharray="5 4"' : '') + '/>'; }
var HI = 'var(--accent-soft, #fde8c8)', DIM = 'var(--surface2, #eef0f3)', OK = 'var(--ok-soft, #d8f0dc)', ACC = 'var(--accent, #c2410c)';
function cell(x, y, w, h, s, fill, o) { o = o || {}; return rect(x, y, w, h, fill || 'var(--surface)', 2) + t(x + w / 2, y + h / 2 + 4, s, { anchor: 'middle', size: o.size || 12, bold: o.bold, mono: o.mono }); }
function head(x1, y1, x2, y2, col) { var a = Math.atan2(y2 - y1, x2 - x1), h = 7; return '<path d="M' + x2 + ',' + y2 + ' L' + (x2 - h * Math.cos(a - 0.4)).toFixed(1) + ',' + (y2 - h * Math.sin(a - 0.4)).toFixed(1) + ' L' + (x2 - h * Math.cos(a + 0.4)).toFixed(1) + ',' + (y2 - h * Math.sin(a + 0.4)).toFixed(1) + ' Z" fill="' + (col || 'var(--ink2)') + '"/>'; }
function arrow(x1, y1, x2, y2, col, dash) { return line(x1, y1, x2, y2, col, col ? 2 : 1.4, dash) + head(x1, y1, x2, y2, col); }
function curve(d, x1, y1, x2, y2, col, dash) { return '<path d="' + d + '" stroke="' + (col || 'var(--ink2)') + '" stroke-width="' + (col ? 2 : 1.4) + '" fill="none"' + (dash ? ' stroke-dasharray="5 4"' : '') + '/>' + head(x1, y1, x2, y2, col); }
var flowSvg = (function () {
  var o = '<svg viewBox="0 0 680 260" role="img" aria-label="Top: the five components of data communication, a sender and a receiver joined by a medium, carrying a message, both following the same protocol. Bottom: three directions of flow. Simplex has one arrow from A to B. Half duplex has arrows both ways but used one at a time. Full duplex has arrows both ways at the same time." style="' + S + ';max-width:680px;width:100%">';
  o += rect(20, 20, 120, 60, HI, 8) + t(80, 46, 'Sender', { anchor: 'middle', bold: true }) + t(80, 64, 'computer A', { anchor: 'middle', size: 11 });
  o += rect(540, 20, 120, 60, HI, 8) + t(600, 46, 'Receiver', { anchor: 'middle', bold: true }) + t(600, 64, 'computer B', { anchor: 'middle', size: 11 });
  o += arrow(140, 50, 540, 50, ACC) + t(340, 42, 'medium (cable, fibre or air)', { anchor: 'middle', size: 12 });
  o += rect(290, 58, 100, 22, OK, 4) + t(340, 73, 'message', { anchor: 'middle', size: 11, bold: true });
  o += rect(160, 92, 360, 24, DIM, 4) + t(340, 108, 'protocol: rules both sides agree on', { anchor: 'middle', size: 12 });
  var rows = [['Simplex', 'one way only (TV broadcast, keyboard)', 1], ['Half duplex', 'both ways, one at a time (walkie-talkie)', 2], ['Full duplex', 'both ways at the same time (phone call)', 3]];
  rows.forEach(function (r, i) {
    var y = 150 + i * 36;
    o += t(20, y + 5, r[0], { bold: true }) + rect(130, y - 12, 30, 24, 'var(--surface)', 4) + t(145, y + 5, 'A', { anchor: 'middle', size: 12 }) + rect(330, y - 12, 30, 24, 'var(--surface)', 4) + t(345, y + 5, 'B', { anchor: 'middle', size: 12 });
    if (r[2] === 1) o += arrow(162, y, 328, y, ACC);
    if (r[2] === 2) o += arrow(162, y - 5, 328, y - 5, ACC) + arrow(328, y + 5, 162, y + 5, 'var(--ink2)', true);
    if (r[2] === 3) o += arrow(162, y - 5, 328, y - 5, ACC) + arrow(328, y + 5, 162, y + 5, ACC);
    o += t(372, y + 5, r[1], { size: 12 });
  });
  return o + '</svg>';
})();
var sineSvg = (function () {
  var o = '<svg viewBox="0 0 680 250" role="img" aria-label="A sine wave drawn over two periods. The peak height above the axis is the amplitude. One full cycle is the period T, and frequency is 1 divided by T. A second dashed wave of the same frequency starts a quarter cycle later, showing a phase shift of 90 degrees." style="' + S + ';max-width:680px;width:100%">';
  var x0 = 60, y0 = 120, A = 70, P = 260;
  o += line(x0, y0, 640, y0, 'var(--line)') + line(x0, 30, x0, 210, 'var(--line)') + t(646, y0 + 4, 'time', { size: 11 });
  var path = function (ph) { var d = ''; for (var x = 0; x <= 2 * P; x += 4) d += (x ? ' L' : 'M') + (x0 + x) + ',' + (y0 - A * Math.sin(2 * Math.PI * x / P - ph)).toFixed(1); return d; };
  o += '<path d="' + path(0) + '" stroke="' + ACC + '" stroke-width="2.2" fill="none"/>';
  o += '<path d="' + path(Math.PI / 2) + '" stroke="var(--ink2)" stroke-width="1.4" fill="none" stroke-dasharray="5 4"/>';
  o += arrow(x0 + P / 4, y0, x0 + P / 4, y0 - A + 2) + t(x0 + P / 4 + 6, y0 - 30, 'amplitude', { size: 12, bold: true });
  o += line(x0, 222, x0 + P, 222) + line(x0, 216, x0, 228) + line(x0 + P, 216, x0 + P, 228) + t(x0 + P / 2, 240, 'one period T (frequency f = 1 / T)', { anchor: 'middle', size: 12, bold: true });
  o += t(x0 + P + 30, 18, 'dashed wave: same f, phase shifted by 90°', { size: 12 }) + t(x0 + P + 30, 33, '(it starts a quarter cycle later)', { size: 11, fill: 'var(--ink2)' });
  o += t(x0 - 10, y0 - A + 4, '+A', { anchor: 'end', size: 11 }) + t(x0 - 10, y0 + A + 4, '−A', { anchor: 'end', size: 11 });
  return o + '</svg>';
})();
var codeSvg = (function () {
  var bits = '01001110', schemes = [['NRZ-L', 'nrzl'], ['NRZ-I', 'nrzi'], ['Manchester', 'man'], ['Diff. Manchester', 'dman'], ['AMI', 'ami']];
  var inv = function (v) { return -v; };
  function levels(s) { // returns array of half-bit levels (+1, 0, −1)
    var out = [], prev = 1, last1 = -1;
    for (var i = 0; i < bits.length; i++) {
      var b = bits[i];
      if (s === 'nrzl') { var v = b === '0' ? 1 : -1; out.push(v, v); }
      else if (s === 'nrzi') { if (b === '1') prev = inv(prev); out.push(prev, prev); }
      else if (s === 'man') out.push(b === '0' ? 1 : -1, b === '0' ? -1 : 1);
      else if (s === 'dman') { var f = b === '0' ? inv(prev) : prev; out.push(f, inv(f)); prev = inv(f); }
      else { if (b === '1') { last1 = inv(last1); out.push(last1, last1); } else out.push(0, 0); }
    }
    return out;
  }
  var o = '<svg viewBox="0 0 680 400" role="img" aria-label="Line coding of the bits 0 1 0 0 1 1 1 0 in five schemes. NRZ-L: 0 is high, 1 is low. NRZ-I: a 1 inverts the level, a 0 keeps it. Manchester: 0 goes high to low in the middle of the bit, 1 goes low to high. Differential Manchester: always a transition in the middle; a 0 also has a transition at the start of the bit. AMI: 0 is zero volts, each 1 is alternately positive and negative." style="' + S + ';max-width:680px;width:100%">';
  var x0 = 150, w = 60;
  for (var i = 0; i < bits.length; i++) { o += t(x0 + i * w + w / 2, 20, bits[i], { anchor: 'middle', bold: true, mono: true }); o += line(x0 + i * w, 28, x0 + i * w, 392, 'var(--line)', 0.8, true); }
  o += line(x0 + bits.length * w, 28, x0 + bits.length * w, 392, 'var(--line)', 0.8, true);
  schemes.forEach(function (s, k) {
    var yc = 66 + k * 74, h = 20, L = levels(s[1]), d = '';
    o += t(10, yc + 4, s[0], { bold: true, size: 12 }) + line(x0, yc, x0 + bits.length * w, yc, 'var(--line)', 0.6);
    L.forEach(function (v, j) { var x = x0 + j * w / 2, y = yc - v * h; d += (j ? ' L' + x + ',' + y : 'M' + x + ',' + y) + ' L' + (x + w / 2) + ',' + y; });
    o += '<path d="' + d + '" stroke="' + ACC + '" stroke-width="2" fill="none"/>';
  });
  return o + '</svg>';
})();
var modSvg = (function () {
  var bits = '10110', o = '<svg viewBox="0 0 680 330" role="img" aria-label="Digital-to-analog conversion of the bits 1 0 1 1 0. ASK: a 1 is a full-height wave, a 0 is no wave. FSK: a 1 is a high-frequency wave, a 0 a low-frequency wave. PSK: a 1 starts at phase 0 degrees, a 0 starts at 180 degrees, so the wave flips at each change of bit." style="' + S + ';max-width:680px;width:100%">';
  var x0 = 110, w = 110, rows = [['ASK', 'a'], ['FSK', 'f'], ['PSK', 'p']];
  for (var i = 0; i < bits.length; i++) { o += t(x0 + i * w + w / 2, 22, bits[i], { anchor: 'middle', bold: true, mono: true }); o += line(x0 + i * w, 30, x0 + i * w, 320, 'var(--line)', 0.8, true); }
  o += line(x0 + bits.length * w, 30, x0 + bits.length * w, 320, 'var(--line)', 0.8, true);
  rows.forEach(function (r, k) {
    var yc = 80 + k * 100, d = '';
    o += t(14, yc + 4, r[0], { bold: true }) + line(x0, yc, x0 + bits.length * w, yc, 'var(--line)', 0.6);
    for (var i2 = 0; i2 < bits.length; i2++) {
      var b = bits[i2] === '1';
      for (var x = 0; x <= w; x += 2) {
        var cyc = r[1] === 'f' ? (b ? 4 : 2) : 3, amp = r[1] === 'a' ? (b ? 32 : 0) : 32, ph = r[1] === 'p' && !b ? Math.PI : 0;
        var y = yc - amp * Math.sin(2 * Math.PI * cyc * x / w + ph), X = x0 + i2 * w + x;
        d += (d ? ' L' : 'M') + X + ',' + y.toFixed(1);
      }
    }
    o += '<path d="' + d + '" stroke="' + ACC + '" stroke-width="1.8" fill="none"/>';
  });
  return o + '</svg>';
})();
var pcmSvg = (function () {
  var o = '<svg viewBox="0 0 680 290" role="img" aria-label="Pulse code modulation. A smooth analog wave is sampled at equal time intervals. Each sample is rounded to the nearest of 8 quantization levels numbered 0 to 7, and each level is sent as a 3-bit code. The samples here are coded 101, 111, 110, 100, 010, 000, 001, 011." style="' + S + ';max-width:680px;width:100%">';
  var x0 = 60, y0 = 220, step = 24, n = 8;
  for (var q = 0; q < n; q++) { var y = y0 - q * step; o += line(x0, y, 600, y, 'var(--line)', 0.6, true) + t(x0 - 8, y + 4, String(q), { anchor: 'end', size: 11 }); }
  o += t(x0 - 30, 30, 'level', { size: 11, fill: 'var(--ink2)' });
  var f = function (x) { return 3.5 + 3.3 * Math.sin(2 * Math.PI * (x - x0) / 500); }, d = '';
  for (var x = x0; x <= 600; x += 4) d += (x === x0 ? 'M' : ' L') + x + ',' + (y0 - f(x) * step).toFixed(1);
  o += '<path d="' + d + '" stroke="var(--ink2)" stroke-width="1.6" fill="none"/>';
  var codes = [];
  for (var k = 0; k < 8; k++) {
    var xs = x0 + 30 + k * 66, v = f(xs), lv = Math.max(0, Math.min(7, Math.round(v))), code = ('00' + lv.toString(2)).slice(-3);
    codes.push(code);
    o += line(xs, y0, xs, y0 - v * step, ACC, 1.6) + '<circle cx="' + xs + '" cy="' + (y0 - lv * step) + '" r="4.5" fill="' + ACC + '"/>';
    o += t(xs, y0 + 22, code, { anchor: 'middle', mono: true, size: 12, bold: true });
  }
  o += t(x0, y0 + 46, 'sample → nearest level (dot) → 3-bit code: ' + codes.join(' '), { size: 12 });
  return o + '</svg>';
})();
var muxSvg = (function () {
  var o = '<svg viewBox="0 0 680 300" role="img" aria-label="Left: frequency-division multiplexing. Three channels sit side by side in frequency, each with its own band, separated by guard bands, and all send at the same time. Right: synchronous time-division multiplexing. Inputs A, B and C each get one slot in turn; a frame A B C repeats, so each input uses the whole link for its slot of time." style="' + S + ';max-width:680px;width:100%">';
  o += t(160, 22, 'FDM: share frequency', { anchor: 'middle', bold: true }) + t(520, 22, 'TDM: share time', { anchor: 'middle', bold: true });
  o += line(40, 250, 300, 250) + line(40, 250, 40, 40) + t(170, 274, 'frequency →', { anchor: 'middle', size: 11 }) + t(46, 36, 'time ↑', { size: 11 });
  var cols = [HI, OK, DIM], names = ['ch 1', 'ch 2', 'ch 3'];
  for (var i = 0; i < 3; i++) { var x = 54 + i * 82; o += rect(x, 50, 66, 196, cols[i], 2) + t(x + 33, 150, names[i], { anchor: 'middle', bold: true, size: 12 }); if (i < 2) o += t(x + 74, 240, 'g', { anchor: 'middle', size: 11, fill: 'var(--ink2)' }); }
  o += t(170, 292, 'g = guard band', { anchor: 'middle', size: 11, fill: 'var(--ink2)' });
  o += line(380, 250, 660, 250) + line(380, 250, 380, 40) + t(520, 274, 'time →', { anchor: 'middle', size: 11 }) + t(376, 36, 'freq ↑', { anchor: 'end', size: 11 });
  var lab = ['A', 'B', 'C'];
  for (var j = 0; j < 9; j++) { var xx = 384 + j * 30; o += rect(xx, 60, 28, 186, cols[j % 3], 2) + t(xx + 14, 158, lab[j % 3], { anchor: 'middle', bold: true, size: 12 }); }
  for (var fr = 0; fr < 3; fr++) o += line(384 + fr * 90, 54, 472 + fr * 90, 54, ACC, 1.6) + t(428 + fr * 90, 48, 'frame ' + (fr + 1), { anchor: 'middle', size: 11 });
  o += t(520, 292, 'each frame: one slot per input', { anchor: 'middle', size: 11, fill: 'var(--ink2)' });
  return o + '</svg>';
})();
BEA.reg.lesson({
  id: 'cs-cn-data-communication', kind: 'full', exams: ['STET', 'TRE'], estMinutes: 420,
  title: 'Data Communication and the Physical Layer: Signals, Data Rate Limits, Performance, Line Coding, PCM, Modulation, Multiplexing, Media and Switching',
  sources: [{ label: 'Behrouz A. Forouzan, Data Communications and Networking (data and signals; digital and analog transmission; bandwidth utilisation; transmission media; switching)' }, { label: 'Andrew S. Tanenbaum and David J. Wetherall, Computer Networks (the physical layer)' }, { label: 'William Stallings, Data and Computer Communications (data transmission, signal encoding, multiplexing)' }, { label: 'NCERT Class 12 Computer Science (computer networks: data communication terminologies, transmission media)' }],
  verifiedNote: 'Standard textbook material. Every numerical answer marked with an engine (wave, bit and baud rate, decibels, Nyquist, Shannon, delays, line codes, 4B/5B, PCM, modulation bandwidth, FDM, TDM, switching delay) is computed by the app’s engines and recomputed by the tests. Line-coding conventions differ between books; this chapter follows Forouzan and IEEE 802.3 (NRZ-L: 0 positive; Manchester: 0 high-to-low, 1 low-to-high) and says so wherever it matters. No previous-year questions are quoted; practice questions are AI-generated and labelled.',
  intro: {
    about: 'Before computers can exchange a single web page, bits must travel as electrical, light or radio signals through a cable or the air. This chapter explains how. It starts with what data communication needs and how data can flow, then describes signals and the measures used for them (frequency, period, bandwidth, bit rate, baud rate). It shows how signals weaken and pick up noise, the two famous limits on how fast data can be sent (Nyquist and Shannon), and how network performance is measured. It then covers the four conversions every link uses: digital data to digital signals (line coding), analog data to digital (PCM), digital data to analog signals (ASK, FSK, PSK, QAM) and analog to analog (AM, FM). It ends with sharing one link among many users (multiplexing), the cables and wireless media themselves, and how data finds its way through a network by switching.',
    why: 'This chapter is one of the most numerical in the networking syllabus. Exams regularly ask for the period or wavelength of a signal, the bandwidth of a composite signal, a conversion to decibels, the maximum data rate by Nyquist or Shannon, the transmission and propagation delay of a message, the waveform of a line code, the bit rate of PCM, the bandwidth of ASK or FSK, the size of an FDM band or a TDM frame, and the time taken by circuit or packet switching. Each has a short method that this chapter drills with checked examples.',
    outcomes: ['Name the five components of data communication and the three modes of data flow.', 'Find period, frequency, phase and wavelength of a signal, and the bandwidth of a composite signal.', 'Relate bit rate, baud rate and the number of signal levels.', 'Convert power ratios to and from decibels and add gains and losses along a path.', 'Apply the Nyquist and Shannon formulas and use them together to design a link.', 'Compute transmission, propagation and total delay, throughput and the bandwidth-delay product.', 'Draw NRZ-L, NRZ-I, RZ, Manchester, differential Manchester and AMI waveforms and compare their properties.', 'Encode data with 4B/5B and explain why block coding and scrambling are used.', 'Find the sampling rate, number of levels, bit rate and SQNR of a PCM system.', 'Compute the bandwidth of ASK, FSK, PSK, QAM, AM and FM signals.', 'Find the total bandwidth of an FDM system and the frame size, frame rate and output rate of synchronous TDM.', 'Compare guided and unguided media and compute the delay of circuit, message and packet switching.'],
    prereq: ['Powers of 2 and logarithms to base 2 and base 10 (log₂ 8 = 3, log₁₀ 1000 = 3)', 'Units: kilo = 10³, mega = 10⁶, giga = 10⁹, milli = 10⁻³, micro = 10⁻⁶', 'The idea of a sine wave from school physics']
  },
  topics: [
  { id: 's1', title: '1. Data communication: components, data flow, protocols and standards', level: 1, blocks: [
    { t: 'p', text: '**Data communication** is the exchange of data between two devices through some transmission medium. A **network** is a set of devices (called **nodes**: computers, phones, printers, routers) connected by communication links. For communication to work, a system needs four qualities: **delivery** (data reaches the right destination and only that destination), **accuracy** (data arrives without errors, or errors are corrected), **timeliness** (data arrives in time to be useful; late video frames are useless), and low **jitter** (the variation in arrival time of packets should be small, or audio and video become choppy).' },
    { t: 'svg', title: 'Components and directions of data flow', svg: flowSvg, caption: 'Every link has these five parts. The direction of flow is a property of the link.' },
    { t: 'table', title: 'The five components', head: ['Component', 'Meaning', 'Example'], rows: [
      ['Message', 'the information being sent: text, numbers, pictures, audio, video', 'an exam admit card in PDF form'],
      ['Sender', 'the device that sends the message', 'the board’s web server'],
      ['Receiver', 'the device that receives it', 'your mobile phone'],
      ['Transmission medium', 'the physical path between sender and receiver', 'optical fibre, then 4G radio waves'],
      ['Protocol', 'the set of rules that governs the communication; without it, devices may be connected but cannot understand each other', 'HTTP, TCP, IP']] },
    { t: 'p', text: 'Data can flow in three ways. In **simplex** mode it flows in one direction only: a keyboard only sends to the computer, a TV station only broadcasts. In **half-duplex** mode both devices can send, but not at the same time: when one sends, the other receives (a walkie-talkie, where each speaker says “over”). In **full-duplex** (or duplex) mode both can send and receive at the same time; the link capacity is shared between the two directions, either by two separate paths or by dividing the capacity. A telephone call is the standard example.' },
    { t: 'callout', kind: 'analogy', text: 'Think of roads. Simplex is a one-way street. Half duplex is a narrow bridge with a traffic policeman: cars cross in both directions, but only one direction at a time. Full duplex is a two-lane road with traffic in both directions at once.' },
    { t: 'p', text: 'A **protocol** defines three things. **Syntax** is the structure or format of the data (for example, the first 8 bits are the sender’s address). **Semantics** is the meaning of each section of bits (does this field ask for a retransmission?). **Timing** says when data should be sent and how fast (a sender at 100 Mbps would overwhelm a receiver that handles 1 Mbps).' },
    { t: 'p', text: '**Standards** make equipment from different makers work together. They are set by bodies such as **ISO** (International Organization for Standardization, which published the OSI model), **ITU-T** (International Telecommunication Union, telephone and telecommunication standards), **IEEE** (Institute of Electrical and Electronics Engineers, LAN standards such as 802.3 Ethernet and 802.11 Wi-Fi), **ANSI** (American National Standards Institute) and the **IETF** (Internet Engineering Task Force), whose standards are published as **RFCs** (Requests for Comments). A standard that is widely used without official approval is a **de facto** standard; one passed by an official body is **de jure**.' },
    { t: 'example', n: '1.1', level: 1, title: 'Naming the mode of flow',
      problem: 'Name the mode of data flow in each case: (a) a computer sending print jobs to an old printer that cannot reply; (b) a CB radio where each person presses a button to talk; (c) a video call on WhatsApp; (d) a mouse sending movements to a computer.',
      steps: ['(a) Data goes only from computer to printer: simplex.', '(b) Both can talk, but pressing the button blocks listening: half duplex.', '(c) Both people speak and hear at once: full duplex.', '(d) Only the mouse sends: simplex.'],
      answer: '(a) Simplex, (b) half duplex, (c) full duplex, (d) simplex.', verify: 'Check each case by asking: can both send, and at the same time? ✓' },
    { t: 'example', n: '1.2', level: 1, title: 'Syntax, semantics or timing?',
      problem: 'Which element of a protocol is described? (a) An IPv4 header begins with a 4-bit version field. (b) A value of 6 in the protocol field means the data is for TCP. (c) A sender must wait for an acknowledgement before sending the next frame.',
      steps: ['(a) The layout of the fields is syntax.', '(b) What a value means is semantics.', '(c) When to send is timing.'],
      answer: '(a) Syntax, (b) semantics, (c) timing.', verify: 'Syntax = form, semantics = meaning, timing = when and how fast ✓' },
    { t: 'p', text: 'Links can also be classified by how many devices share them. A **point-to-point** connection is a dedicated link between two devices (a TV and its remote). A **multipoint** (multidrop) connection is shared by more than two devices; the sharing is spatial (several devices use the link at once) or temporal (they take turns). These ideas lead to the topologies and network types of CN.2.' },
    { t: 'hinglish', text: 'Data communication ke paanch hisse: message, sender, receiver, medium, protocol. Flow ke teen tarike: simplex (ek taraf, jaise TV), half duplex (dono taraf par ek waqt ek, jaise walkie-talkie), full duplex (dono taraf ek saath, jaise phone call). Protocol = syntax (format), semantics (matlab), timing (kab aur kitni tezi se).' },
    { t: 'check', id: 's1c', q: { type: 'mcq', q: 'Which element of a protocol defines when data should be sent and how fast?', options: ['Syntax', 'Semantics', 'Timing', 'Medium'], answer: 2, explain: 'Timing covers when and at what speed data is sent.' } }
  ] },
  { id: 's2', title: '2. Signals: analog and digital, periodic signals, phase, wavelength and bandwidth', level: 1, blocks: [
    { t: 'p', text: 'Data must be turned into **signals** (electromagnetic energy) to travel. Both data and signals can be **analog** or **digital**. Analog data takes continuous values (the sound of a voice); digital data takes discrete values (the bits in a file). An **analog signal** can have infinitely many values in a range and changes smoothly; a **digital signal** has a limited number of defined values, often just two (0 and 1). A signal is **periodic** if it repeats a pattern over and over; otherwise it is **aperiodic**. In data communication we usually use **periodic analog** signals (sine waves) and **aperiodic digital** signals.' },
    { t: 'svg', title: 'A sine wave: amplitude, period and phase', svg: sineSvg, caption: 'Peak amplitude is the height of the wave; the period is one full cycle; a phase shift moves the wave along the time axis.' },
    { t: 'p', text: 'A sine wave is described by three numbers. **Peak amplitude** is its highest value, proportional to the energy it carries (volts for electrical signals). **Frequency** f is the number of cycles per second, measured in hertz (Hz). **Period** T is the time for one cycle, in seconds. They are inverses: **f = 1 / T** and **T = 1 / f**. **Phase** describes where the wave is at time 0, measured in degrees or radians: a full cycle is 360°, so a shift of 1/4 cycle is 90°, 1/2 cycle is 180°.' },
    { t: 'formula', name: 'Period, frequency and wavelength', html: 'f = 1 / T &nbsp;&nbsp; T = 1 / f<br>wavelength λ = propagation speed × period = c / f<br>phase shift = (fraction of a cycle) × 360°', vars: [['f', 'frequency in Hz'], ['T', 'period in seconds'], ['λ', 'wavelength in metres'], ['c', 'propagation speed: 3 × 10⁸ m/s for light in vacuum (slower in cable and fibre)']] },
    { t: 'table', title: 'Units of period and frequency', head: ['Period', 'Equivalent', 'Frequency', 'Equivalent'], rows: [['second (s)', '1 s', 'hertz (Hz)', '1 Hz'], ['millisecond (ms)', '10⁻³ s', 'kilohertz (kHz)', '10³ Hz'], ['microsecond (μs)', '10⁻⁶ s', 'megahertz (MHz)', '10⁶ Hz'], ['nanosecond (ns)', '10⁻⁹ s', 'gigahertz (GHz)', '10⁹ Hz']] },
    { t: 'example', n: '2.1', level: 1, title: 'The mains supply',
      engine: { fn: 'wave', args: [50], expect: { period: 0.02 } },
      problem: 'Electric power in India has a frequency of 50 Hz. What is its period?',
      steps: ['T = 1 / f = 1 / 50 s.', '= 0.02 s = 20 ms.'],
      answer: 'T = 0.02 s (20 ms).', verify: '50 cycles × 0.02 s = 1 s ✓' },
    { t: 'example', n: '2.2', level: 1, title: 'Wavelength of an FM station',
      engine: { fn: 'wave', args: [100000000], expect: { wavelength: 3, period: 1e-8 } },
      problem: 'An FM radio station broadcasts at 100 MHz. Find its period and its wavelength in air (take c = 3 × 10⁸ m/s).',
      steps: ['T = 1 / (100 × 10⁶) = 10⁻⁸ s = 10 ns.', 'λ = c / f = 3 × 10⁸ / 10⁸ = 3 m.'],
      answer: 'T = 10 ns, λ = 3 m.', verify: 'λ = c × T = 3 × 10⁸ × 10⁻⁸ = 3 m ✓' },
    { t: 'example', n: '2.3', level: 2, title: 'Wi-Fi at 2.4 GHz',
      engine: { fn: 'wave', args: [2400000000], expect: { wavelength: 0.125 } },
      problem: 'Wi-Fi uses a 2.4 GHz band. What is the wavelength? Why are Wi-Fi antennas so short?',
      steps: ['λ = 3 × 10⁸ / 2.4 × 10⁹ = 0.125 m = 12.5 cm.', 'Antennas are typically a fraction of a wavelength (a quarter wave is about 3 cm), so they fit inside a router or phone.'],
      answer: 'λ = 12.5 cm.', verify: 'Higher frequency means shorter wavelength ✓' },
    { t: 'p', text: '**Time domain and frequency domain.** A time-domain plot shows amplitude against time. A frequency-domain plot shows, for each frequency present in a signal, its peak amplitude as a vertical bar. A single sine wave is one bar. By **Fourier analysis**, any composite periodic signal is a sum of sine waves whose frequencies are multiples of a fundamental frequency (harmonics). A square wave, for example, is the sum of odd harmonics f, 3f, 5f, … with falling amplitudes.' },
    { t: 'p', text: 'The **bandwidth** of a composite signal is the range of frequencies it contains: **B = f_high − f_low**. (Later the same word is used for a channel’s range of frequencies and, loosely, for data rate in bits per second. Read the unit: Hz means range of frequencies; bps means data rate.)' },
    { t: 'example', n: '2.4', level: 1, title: 'Bandwidth of a composite signal',
      problem: 'A periodic signal is made of five sine waves with frequencies 100, 300, 500, 700 and 900 Hz. Find its bandwidth. Another signal has bandwidth 20 Hz and highest frequency 60 Hz; find its lowest frequency.',
      steps: ['B = f_high − f_low = 900 − 100 = 800 Hz.', 'For the second: 20 = 60 − f_low, so f_low = 40 Hz.'],
      answer: 'B = 800 Hz; lowest frequency 40 Hz.', verify: 'The spectrum lies between f_low and f_high ✓' },
    { t: 'example', n: '2.5', level: 1, title: 'Phase shift',
      problem: 'A sine wave is shifted by one-sixth of a cycle from time 0. What is its phase in degrees and in radians?',
      steps: ['One cycle = 360°.', 'Phase = (1/6) × 360° = 60°.', 'In radians: 60 × (2π / 360) = π/3 ≈ 1.047 rad.'],
      answer: '60° = π/3 rad.', verify: '1/4 cycle = 90°, 1/2 cycle = 180° fit the same rule ✓' },
    { t: 'hinglish', text: 'Analog signal lagatar badalta hai, digital signal ke kuch fixed level hote hain. Sine wave: amplitude (unchai), frequency f (ek second mein kitne cycle, Hz), period T = 1/f, phase (shuruaat kahan se, degree mein). Wavelength λ = c / f. Composite signal ki bandwidth = sabse badi frequency − sabse chhoti frequency.' },
    { t: 'check', id: 's2c', q: { type: 'mcq', q: 'A signal has a period of 1 ms. Its frequency is:', options: ['1 Hz', '100 Hz', '1 kHz', '1 MHz'], answer: 2, explain: 'f = 1 / 10⁻³ = 1000 Hz = 1 kHz.' } }
  ] },
  { id: 's3', title: '3. Digital signals: bit rate, bit length, baud rate and signal levels', level: 1, blocks: [
    { t: 'p', text: 'A digital signal can have more than two levels. If a signal has **L** levels, each level (a **signal element** or **symbol**) can carry **log₂ L** bits. With 2 levels each element carries 1 bit; with 4 levels, 2 bits (00, 01, 10, 11); with 8 levels, 3 bits.' },
    { t: 'p', text: 'Two rates describe a digital signal. The **bit rate** (data rate) N is the number of bits sent per second, in bps. The **baud rate** (signal rate, modulation rate) S is the number of signal elements per second, in baud. Since each element carries r = log₂ L bits, **N = S × r**, or **S = N / log₂ L**. Bandwidth depends on the baud rate, not the bit rate, so packing more bits into each element lets us send faster without needing more bandwidth.' },
    { t: 'formula', name: 'Bits, levels and rates', html: 'bits per element r = log<sub>2</sub> L<br>bit rate N = S × log<sub>2</sub> L &nbsp;&nbsp; baud S = N / log<sub>2</sub> L<br>bit duration (bit interval) = 1 / N', vars: [['L', 'number of signal levels'], ['N', 'bit rate in bps'], ['S', 'signal (baud) rate in baud']] },
    { t: 'example', n: '3.1', level: 1, title: 'From bit rate to baud',
      engine: { fn: 'bitBaud', args: [8000, 4], expect: { bitsPerSymbol: 2, baud: 4000 } },
      problem: 'A signal uses 4 levels and carries 8000 bps. How many bits does each level carry, and what is the baud rate?',
      steps: ['r = log₂ 4 = 2 bits per element.', 'S = N / r = 8000 / 2 = 4000 baud.'],
      answer: '2 bits per element; 4000 baud.', verify: '4000 elements × 2 bits = 8000 bps ✓' },
    { t: 'example', n: '3.2', level: 1, title: 'From baud to bit rate',
      engine: { fn: 'bitBaud', args: [4000, 16], expect: { baud: 1000 } },
      problem: 'A modem sends 1000 signal elements per second, each carrying 4 bits. Find the bit rate and the number of levels.',
      steps: ['N = S × r = 1000 × 4 = 4000 bps.', 'L = 2⁴ = 16 levels.'],
      answer: '4000 bps with 16 levels.', verify: 'S = 4000 / log₂ 16 = 1000 baud ✓' },
    { t: 'example', n: '3.3', level: 2, title: 'Bit duration',
      engine: { fn: 'bitBaud', args: [12000000, 4], expect: { baud: 6000000, bitDuration: 8.3333e-8 } },
      problem: 'A link sends 12 Mbps using 4-level signalling. Find the baud rate and the duration of one bit.',
      steps: ['S = 12 × 10⁶ / 2 = 6 × 10⁶ baud.', 'Bit duration = 1 / N = 1 / (12 × 10⁶) ≈ 83.33 ns.'],
      answer: '6 Mbaud; one bit lasts about 83.3 ns.', verify: 'Each 4-level element lasts 166.7 ns and carries two bits ✓' },
    { t: 'example', n: '3.4', level: 2, title: 'How fast must a link be?',
      problem: 'Find the bit rate needed (a) to download text at 100 pages per minute, each page 24 lines of 80 characters at 8 bits per character; (b) for uncompressed HDTV with 1920 × 1080 pixels, 30 frames per second and 24 bits per pixel.',
      steps: ['(a) Bits per page = 24 × 80 × 8 = 15,360. Per second: 100 / 60 pages. N = 100 × 15,360 / 60 = 25,600 bps.', '(b) N = 1920 × 1080 × 30 × 24 = 1,492,992,000 bps ≈ 1.5 Gbps.'],
      answer: '(a) 25.6 kbps; (b) about 1.5 Gbps, which is why video is compressed.', verify: '1920 × 1080 = 2,073,600 pixels; × 720 bits per pixel-second = 1,492,992,000 ✓' },
    { t: 'p', text: 'A digital signal is an aperiodic composite signal with, in theory, infinite bandwidth (a perfect square edge needs every harmonic). In practice we send it in one of two ways. **Baseband transmission** puts the digital signal on the channel as it is, which needs a **low-pass** channel (one whose bandwidth starts at 0 Hz), such as a LAN cable. **Broadband (passband) transmission** first modulates the digital signal onto an analog carrier, so it can use a **band-pass** channel (one whose bandwidth does not start at 0), such as a telephone line or a radio band. Sections 7 and 10 describe the two methods.' },
    { t: 'callout', kind: 'analogy', text: 'Bit rate and baud are like passengers and buses. Baud is the number of buses leaving per minute; the bit rate is the number of passengers. A bigger bus (more levels) carries more passengers without sending more buses, but each passenger must be squeezed in more precisely, so noise causes more mistakes.' },
    { t: 'p', text: 'There is a catch: more levels mean the levels are closer together, so a little noise can push the signal from one level to the next and cause errors. Section 5 shows that noise sets a hard upper limit (Shannon) on how many useful levels a channel can support.' },
    { t: 'hinglish', text: 'L level wala signal har element mein log₂ L bit bhejta hai. Bit rate N = baud S × log₂ L. Baud = ek second mein kitne signal element; bandwidth baud par depend karti hai. Zyada level se speed badhti hai bina bandwidth badhaye, par noise se galti ka khatra badhta hai.' },
    { t: 'check', id: 's3c', q: { type: 'mcq', q: 'A signal with 8 levels is sent at 1000 baud. Its bit rate is:', options: ['1000 bps', '3000 bps', '8000 bps', '125 bps'], answer: 1, explain: 'N = 1000 × log₂ 8 = 3000 bps.' } }
  ] },
  { id: 's4', title: '4. Transmission impairments, decibels and the signal-to-noise ratio', level: 2, blocks: [
    { t: 'p', text: 'Signals do not arrive exactly as they were sent. Three **impairments** spoil them:' },
    { t: 'list', items: ['**Attenuation:** loss of energy as the signal travels, because the medium resists it (a cable heats up slightly). Amplifiers or repeaters restore the strength.', '**Distortion:** the shape of the signal changes. A composite signal’s components travel at slightly different speeds, so they arrive out of step (delay distortion).', '**Noise:** unwanted energy added to the signal. Thermal noise comes from the random motion of electrons; induced noise from motors and appliances; crosstalk from a neighbouring wire; impulse noise is a short spike from lightning or a power line.'] },
    { t: 'p', text: 'Losses and gains are measured in **decibels** (dB), a logarithmic unit that turns multiplication into addition. If power goes from P₁ to P₂, the change is **dB = 10 log₁₀(P₂ / P₁)**. A loss gives a negative value and a gain a positive one. Halving the power is −3 dB; multiplying it by 10 is +10 dB; by 100, +20 dB; by 1000, +30 dB. Along a path, the gains and losses of each part are simply **added**. For voltages the formula is 20 log₁₀(V₂ / V₁), because power is proportional to voltage squared.' },
    { t: 'formula', name: 'Decibels and SNR', html: 'dB = 10 log<sub>10</sub>(P<sub>2</sub> / P<sub>1</sub>) &nbsp;&nbsp; power ratio = 10<sup>dB/10</sup><br>SNR = average signal power / average noise power<br>SNR<sub>dB</sub> = 10 log<sub>10</sub> SNR &nbsp;&nbsp; dBm = 10 log<sub>10</sub>(P / 1 mW)', vars: [['P<sub>1</sub>, P<sub>2</sub>', 'power before and after'], ['SNR', 'a plain ratio, not in dB, when used in Shannon’s formula']] },
    { t: 'example', n: '4.1', level: 1, title: 'Half the power',
      engine: { fn: 'decibel', args: [10, 5], expect: -3.0103 },
      problem: 'A signal travels through a cable and its power drops from 10 mW to 5 mW. What is the attenuation in dB?',
      steps: ['dB = 10 log₁₀(5 / 10) = 10 log₁₀(0.5).', '= 10 × (−0.30103) = −3.01 dB.'],
      answer: '−3 dB (a loss of 3 dB).', verify: 'Halving the power is always −3 dB ✓' },
    { t: 'example', n: '4.2', level: 2, title: 'Adding along a path',
      engine: { fn: 'dbChain', args: [[-3, 7, -3]], expect: { total: 1 } },
      problem: 'A signal passes through cable 1 (−3 dB), an amplifier (+7 dB) and cable 2 (−3 dB). What is the overall change, and what is the output power for an input of 10 mW?',
      steps: ['Total = −3 + 7 − 3 = +1 dB.', 'Power ratio = 10^(1/10) ≈ 1.259.', 'Output ≈ 10 × 1.259 = 12.59 mW.'],
      answer: '+1 dB overall; output about 12.6 mW.', verify: 'With ratios: −3 dB is 0.501 and +7 dB is 5.012, and 0.501 × 5.012 × 0.501 ≈ 1.259 ✓' },
    { t: 'example', n: '4.3', level: 1, title: 'SNR from powers',
      engine: { fn: 'decibel', args: [1, 10000], expect: 40 },
      problem: 'The signal power is 10 mW and the noise power is 1 μW. Find SNR and SNR in dB.',
      steps: ['SNR = 10 × 10⁻³ / 1 × 10⁻⁶ = 10,000.', 'SNR_dB = 10 log₁₀ 10,000 = 10 × 4 = 40 dB.'],
      answer: 'SNR = 10,000 = 40 dB.', verify: 'Each factor of 10 adds 10 dB: four factors = 40 dB ✓' },
    { t: 'example', n: '4.4', level: 2, title: 'From dB back to a ratio',
      engine: { fn: 'fromDb', args: [36], expect: 3981.071706 },
      problem: 'A channel has SNR_dB = 36. What is the SNR as a power ratio?',
      steps: ['SNR = 10^(36/10) = 10^3.6.', '10^3.6 = 10³ × 10^0.6 ≈ 1000 × 3.981 = 3981.'],
      answer: 'SNR ≈ 3981.', verify: '10 log₁₀ 3981 ≈ 36 ✓' },
    { t: 'callout', kind: 'analogy', text: 'Decibels work like the Richter scale for earthquakes or the marks on a volume knob: each step is a multiplication, not an addition. That is why a 30 dB loss is not “a bit worse” than a 20 dB loss but ten times worse.' },
    { t: 'p', text: '**dBm** measures power against 1 mW: 0 dBm = 1 mW, 10 dBm = 10 mW, 30 dBm = 1 W, and −30 dBm = 1 μW. Mobile phone signal strength is shown in dBm, typically −50 dBm (excellent) to −110 dBm (very weak). Because dBm is absolute, you can add dB gains and losses to it: a 20 dBm transmitter feeding a 30 dB loss gives −10 dBm at the receiver.' },
    { t: 'p', text: 'A **high SNR** means the signal is much stronger than the noise, so it is less corrupted; a low SNR means the noise is comparable to the signal. SNR is the key quantity in Shannon’s formula in the next section. Always convert SNR from dB to a plain ratio before using it there.' },
    { t: 'hinglish', text: 'Signal raste mein kamzor hota hai (attenuation), shape badalta hai (distortion) aur noise judta hai. dB = 10 log₁₀(P₂/P₁): aadhi power = −3 dB, 10 guna = +10 dB. Raste ke saare dB jod do. SNR = signal power / noise power; SNR_dB = 10 log₁₀ SNR. Shannon mein SNR ko dB se ratio mein badal kar daalo.' },
    { t: 'check', id: 's4c', q: { type: 'mcq', q: 'An amplifier increases power 100 times. Its gain in dB is:', options: ['2 dB', '10 dB', '20 dB', '100 dB'], answer: 2, explain: '10 log₁₀ 100 = 20 dB.', engine: { fn: 'decibel', args: [1, 100], expect: 20 } } }
  ] },
  { id: 's5', title: '5. Data rate limits: the Nyquist and Shannon formulas', level: 2, blocks: [
    { t: 'p', text: 'How fast can we send data over a channel? Three things decide it: the **bandwidth** of the channel, the **number of signal levels** we use, and the **quality** of the channel (its noise). Two formulas answer the question, one for an ideal noiseless channel and one for a real noisy channel.' },
    { t: 'p', text: '**Nyquist bit rate (noiseless channel).** Harry Nyquist showed that a channel of bandwidth B hertz can carry at most 2B signal elements per second. With L levels, each carrying log₂ L bits, the maximum bit rate is **BitRate = 2 × B × log₂ L**. Doubling the levels does not double the rate; it adds only one bit per element. And in practice more levels make the receiver’s job harder, because levels closer together are confused by noise.' },
    { t: 'p', text: '**Shannon capacity (noisy channel).** Claude Shannon showed in 1948 that no matter how many levels we use, a channel of bandwidth B with signal-to-noise ratio SNR cannot carry more than **C = B × log₂(1 + SNR)** bits per second. This is a property of the channel, not of the signalling method. Note that SNR here is a plain ratio, not decibels. If SNR = 0 (noise as strong as nothing can be told apart, or no signal), C = 0.' },
    { t: 'formula', name: 'Nyquist and Shannon', html: 'Nyquist (noiseless): BitRate = 2 × B × log<sub>2</sub> L<br>Shannon (noisy): C = B × log<sub>2</sub>(1 + SNR)<br>levels for a target rate: L = 2<sup>BitRate / (2B)</sup>', vars: [['B', 'bandwidth in Hz'], ['L', 'number of signal levels'], ['SNR', 'signal-to-noise power ratio (not dB)'], ['C', 'capacity in bps']] },
    { t: 'example', n: '5.1', level: 1, title: 'Nyquist with two levels',
      engine: { fn: 'nyquist', args: [3000, 2], expect: { maxRate: 6000 } },
      problem: 'A noiseless channel of bandwidth 3000 Hz sends a signal with two levels. Find the maximum bit rate.',
      steps: ['BitRate = 2 × 3000 × log₂ 2 = 2 × 3000 × 1.', '= 6000 bps.'],
      answer: '6000 bps.', verify: 'Two levels carry one bit per element; 6000 elements per second ✓' },
    { t: 'example', n: '5.2', level: 1, title: 'Nyquist with four levels',
      engine: { fn: 'nyquist', args: [20000, 4], expect: { maxRate: 80000 } },
      problem: 'A noiseless channel of 20 kHz uses four signal levels. Find the maximum bit rate.',
      steps: ['BitRate = 2 × 20,000 × log₂ 4 = 2 × 20,000 × 2.', '= 80,000 bps.'],
      answer: '80 kbps.', verify: 'Four levels double the rate of two levels ✓' },
    { t: 'example', n: '5.3', level: 2, title: 'How many levels for a target rate?',
      engine: { fn: 'nyquistLevels', args: [20000, 265000], expect: { levels: 98.701493, wholeLevels: 128 } },
      problem: 'We must send 265 kbps over a noiseless channel of 20 kHz. How many signal levels are needed?',
      steps: ['265,000 = 2 × 20,000 × log₂ L, so log₂ L = 265,000 / 40,000 = 6.625.', 'L = 2^6.625 ≈ 98.7.', 'Levels should be a power of 2, so use 128 levels (7 bits per element).', 'With 128 levels the rate would be 2 × 20,000 × 7 = 280 kbps; alternatively use 64 levels and accept 240 kbps.'],
      answer: 'About 98.7 levels in theory; in practice 128 levels.', verify: '2^6.625 = 2⁶ × 2^0.625 ≈ 64 × 1.542 ≈ 98.7 ✓' },
    { t: 'example', n: '5.4', level: 2, title: 'Shannon capacity of a telephone line',
      engine: { fn: 'shannon', args: [3000, 3162], expect: { capacity: 34881.234 } },
      problem: 'A telephone line has bandwidth 3000 Hz (300 to 3300 Hz) and SNR 3162 (about 35 dB). Find its capacity.',
      steps: ['C = 3000 × log₂(1 + 3162) = 3000 × log₂ 3163.', 'log₂ 3163 = ln 3163 / ln 2 ≈ 8.0592 / 0.6931 ≈ 11.627.', 'C ≈ 3000 × 11.627 ≈ 34,881 bps.'],
      answer: 'About 34.9 kbps (textbooks that round log₂ 3163 to 11.62 give 34,860 bps).', verify: 'This is why dial-up modems on voice lines stopped near 33.6 kbps ✓' },
    { t: 'example', n: '5.5', level: 3, title: 'Using both formulas together',
      engine: { fn: 'shannon', args: [1000000, 63], expect: { capacity: 6000000 } },
      problem: 'A channel has bandwidth 1 MHz and SNR 63. What is a sensible bit rate, and how many signal levels does it need?',
      steps: ['Shannon gives the upper limit: C = 10⁶ × log₂(1 + 63) = 10⁶ × 6 = 6 Mbps.', 'Real systems stay below the limit; choose 4 Mbps.', 'Nyquist gives the levels: 4 × 10⁶ = 2 × 10⁶ × log₂ L, so log₂ L = 2 and L = 4.'],
      answer: 'Use about 4 Mbps with 4 signal levels.', verify: 'Check with the engine: 2 × 1 MHz × log₂ 4 = 4 Mbps ✓' },
    { t: 'example', n: '5.6', level: 2, title: 'SNR given in decibels',
      engine: { fn: 'shannon', args: [2000000, 36, true], expect: { capacity: 23918606.969 } },
      problem: 'A channel of bandwidth 2 MHz has SNR_dB = 36. Find its capacity.',
      steps: ['Convert: SNR = 10^3.6 ≈ 3981.', 'C = 2 × 10⁶ × log₂(3982) ≈ 2 × 10⁶ × 11.959.', '≈ 23.92 Mbps.'],
      answer: 'About 24 Mbps.', verify: 'Shortcut for large SNR: log₂(1 + SNR) ≈ SNR_dB / 3.01 = 11.96 ✓' },
    { t: 'callout', kind: 'analogy', text: 'Bandwidth is the width of a pipe and SNR is how clean the water is. Nyquist says how fast you could pour if the water were perfectly clean; Shannon says that with dirty water there is a top speed you can never beat, however clever your pouring.' },
    { t: 'p', text: 'Two useful shortcuts. For large SNR, log₂(1 + SNR) ≈ SNR_dB / 3, so C ≈ B × SNR_dB / 3. And doubling the bandwidth doubles the capacity, while doubling the SNR adds only about B bits per second, which is why engineers prefer more bandwidth to more power.' },
    { t: 'lab', lab: 'datacomm', name: 'Data communication lab', text: 'Enter a bandwidth, a number of levels and an SNR in dB. The lab gives the Nyquist rate, the baud rate, the SNR as a ratio, the Shannon capacity and the levels needed to reach it, so you can check examples 5.1 to 5.6 and make up your own.' },
    { t: 'hinglish', text: 'Nyquist (bina noise): BitRate = 2B log₂ L. Shannon (noise ke saath): C = B log₂(1 + SNR), SNR ratio mein, dB mein nahi. Shannon upper limit batata hai, Nyquist batata hai kitne level chahiye. Pehle Shannon se limit, phir thoda kam rate chuno, phir Nyquist se level nikaalo.' },
    { t: 'check', id: 's5c', q: { type: 'mcq', q: 'A channel has B = 1 MHz and SNR = 15. Its Shannon capacity is:', options: ['1 Mbps', '4 Mbps', '15 Mbps', '16 Mbps'], answer: 1, explain: 'C = 10⁶ × log₂ 16 = 4 Mbps.', engine: { fn: 'shannon', args: [1000000, 15], expect: { capacity: 4000000 } } } }
  ] },
  { id: 's6', title: '6. Performance: bandwidth, throughput, latency, bandwidth-delay product and jitter', level: 2, blocks: [
    { t: 'p', text: 'A network’s performance is described by a few measures. **Bandwidth** has two meanings: in hertz, the range of frequencies a channel passes; in bits per second, the number of bits a link can send per second (its capacity). **Throughput** is how many bits actually get through per second; it is never more than the bandwidth, and on a multi-link path it equals the bandwidth of the slowest (bottleneck) link.' },
    { t: 'p', text: '**Latency (delay)** is the time from the first bit leaving the source to the whole message arriving. It has four parts:' },
    { t: 'table', title: 'The four delays', head: ['Delay', 'Formula', 'Depends on'], rows: [
      ['Transmission delay', 'message size ÷ bandwidth = L / R', 'how many bits and how fast the link pushes them out'],
      ['Propagation delay', 'distance ÷ propagation speed = d / s', 'length of the link and the medium (about 2 × 10⁸ m/s in copper and fibre)'],
      ['Queuing delay', 'time waiting in a router’s queue', 'traffic load; changes from moment to moment'],
      ['Processing delay', 'time for a router to check the header and choose the output', 'router speed; usually tiny']] },
    { t: 'formula', name: 'Delays and the bandwidth-delay product', html: 'latency = propagation + transmission + queuing + processing<br>transmission = L / R &nbsp;&nbsp; propagation = d / s<br>bandwidth-delay product = R × propagation delay (bits that fill the link)', vars: [['L', 'message size in bits'], ['R', 'bandwidth in bps'], ['d', 'distance in m'], ['s', 'propagation speed in m/s']] },
    { t: 'example', n: '6.1', level: 2, title: 'A short email over a long link',
      engine: { fn: 'delays', args: [{ L: 20000, R: 1000000000, d: 12000000, s: 240000000 }], expect: { transmission: 0.00002, propagation: 0.05 } },
      problem: 'A 2.5 KB email (20,000 bits) is sent over 12,000 km of cable with bandwidth 1 Gbps and propagation speed 2.4 × 10⁸ m/s. Find the propagation and transmission times.',
      steps: ['Propagation = 12 × 10⁶ / 2.4 × 10⁸ = 0.05 s = 50 ms.', 'Transmission = 20,000 / 10⁹ = 0.00002 s = 0.02 ms.', 'Propagation is 2500 times larger: for small messages on fast links, distance dominates.'],
      answer: 'Propagation 50 ms, transmission 0.02 ms.', verify: 'Latency ≈ 50.02 ms plus queuing and processing ✓' },
    { t: 'example', n: '6.2', level: 2, title: 'A big image over a slow link',
      engine: { fn: 'delays', args: [{ L: 40000000, R: 1000000, d: 12000000, s: 240000000 }], expect: { transmission: 40, propagation: 0.05 } },
      problem: 'A 5 MB image (40 × 10⁶ bits) is sent over the same 12,000 km cable but at 1 Mbps. Find both delays.',
      steps: ['Propagation is unchanged: 50 ms.', 'Transmission = 40 × 10⁶ / 10⁶ = 40 s.', 'Now transmission dominates: for big messages, bandwidth matters most.'],
      answer: 'Propagation 50 ms, transmission 40 s.', verify: 'Distance does not change with message size; transmission does ✓' },
    { t: 'example', n: '6.3', level: 2, title: 'Bandwidth-delay product',
      engine: { fn: 'bdp', args: [1000000, 0.002], expect: { bits: 2000 } },
      problem: 'A link has bandwidth 1 Mbps and a one-way propagation delay of 2 ms. How many bits can be “in flight” on the link at once?',
      steps: ['Bandwidth-delay product = 10⁶ × 0.002 = 2000 bits.', 'Think of the link as a pipe: its length is the delay and its width is the bandwidth; the product is its volume.', 'To keep the link busy, a sender must be allowed to send at least this many bits (twice this if it waits for an acknowledgement) before stopping.'],
      answer: '2000 bits.', verify: 'This is the idea behind sliding windows in CN.3 and TCP windows in CN.5 ✓' },
    { t: 'example', n: '6.4', level: 1, title: 'Throughput',
      problem: 'A 10 Mbps network can pass on average only 12,000 frames per minute, each of 10,000 bits. What is its throughput?',
      steps: ['Throughput = 12,000 × 10,000 / 60 = 2,000,000 bps.', '= 2 Mbps, one-fifth of the bandwidth.'],
      answer: '2 Mbps.', verify: 'Throughput ≤ bandwidth ✓' },
    { t: 'callout', kind: 'analogy', text: 'Picture a highway. Bandwidth is the number of lanes, throughput is how many cars actually pass a toll booth per hour, propagation delay is the time to drive the length of the road, and transmission delay is the time for a long convoy to pass a point. Jitter is when some cars of the same convoy arrive late because of traffic.' },
    { t: 'p', text: '**Jitter** is the variation in delay between packets of the same stream. If the first packet of a video takes 20 ms and the next 45 ms, playback stutters. Real-time audio and video use a playback buffer that delays the start slightly to absorb jitter. **Round-trip time (RTT)** is the time for a bit to go and its reply to come back, about twice the one-way propagation delay plus processing.' },
    { t: 'hinglish', text: 'Bandwidth = link ki kshamata, throughput = asal mein kitne bit nikle. Latency = propagation (doori / speed) + transmission (bits / bandwidth) + queuing + processing. Chhote message aur lambi doori mein propagation zyada; bade message mein transmission. Bandwidth × delay = link mein ek saath kitne bit. Jitter = delay ka upar-neeche hona.' },
    { t: 'check', id: 's6c', q: { type: 'mcq', q: 'Transmission delay of a 1000-bit frame on a 1 Mbps link is:', options: ['1 μs', '1 ms', '1 s', '10 ms'], answer: 1, explain: '1000 / 10⁶ = 10⁻³ s = 1 ms.', engine: { fn: 'delays', args: [{ L: 1000, R: 1000000, d: 0, s: 200000000 }], expect: { transmission: 0.001 } } } }
  ] },
  { id: 's7', title: '7. Line coding: turning bits into a digital signal', level: 2, blocks: [
    { t: 'p', text: '**Line coding** converts a sequence of bits into a digital signal for baseband transmission. A good line code tries to achieve four things:' },
    { t: 'list', items: ['**Low signal rate (bandwidth):** fewer level changes per bit need less bandwidth.', '**No DC component:** a long-term average of zero volts, because some links (transformers, telephone lines) cannot pass DC.', '**No baseline wandering:** the receiver judges levels against a running average; a long run of the same level shifts that average and causes errors.', '**Self-synchronisation:** enough transitions in the signal for the receiver’s clock to stay in step with the sender’s; otherwise a long run of identical bits makes the receiver lose count.'] },
    { t: 'svg', title: 'Five line codes for the bits 01001110', svg: codeSvg, caption: 'Dashed lines mark bit boundaries. Conventions differ between books; these follow Forouzan and IEEE 802.3.' },
    { t: 'table', title: 'The main line codes', head: ['Scheme', 'Rule (this chapter’s convention)', 'Strengths and weaknesses'], rows: [
      ['**Unipolar NRZ**', '1 = positive voltage, 0 = zero', 'simple but has a DC component; rarely used'],
      ['**NRZ-L** (polar)', 'level shows the bit: 0 = positive, 1 = negative', 'baseline wandering and no sync on long runs of 0s or 1s'],
      ['**NRZ-I** (polar)', '1 = invert the level, 0 = no change', 'long runs of 1s now have transitions, but runs of 0s still do not'],
      ['**RZ**', '1 = positive then zero, 0 = negative then zero, in each half bit', 'self-synchronising but uses three levels and twice the bandwidth'],
      ['**Manchester** (biphase)', 'transition in the middle of every bit: 0 = high-to-low, 1 = low-to-high', 'self-synchronising, no DC; needs double the signal rate; used in 10 Mbps Ethernet'],
      ['**Differential Manchester**', 'always a transition in the middle; 0 = extra transition at the start, 1 = none', 'as Manchester, and immune to polarity reversal; used in Token Ring'],
      ['**AMI** (bipolar)', '0 = zero volts; 1 = alternately positive and negative', 'no DC; but a long run of 0s loses sync'],
      ['**Pseudoternary**', '1 = zero volts; 0 = alternately positive and negative', 'mirror image of AMI']] },
    { t: 'example', n: '7.1', level: 2, title: 'NRZ-L and NRZ-I',
      engine: { fn: 'lineCode', args: ['01001110', 'nrz-i'], expect: { text: '+ - - - + - + +' } },
      problem: 'Encode 01001110 in NRZ-L and in NRZ-I. For NRZ-I assume the line was positive before the first bit.',
      steps: ['NRZ-L: each 0 is +, each 1 is −: + − + + − − − +.', 'NRZ-I: start at +. Bit 0 (no change) +; 1 (invert) −; 0 −; 0 −; 1 +; 1 −; 1 +; 0 +.', 'NRZ-I: + − − − + − + +.'],
      answer: 'NRZ-L: + − + + − − − +. NRZ-I: + − − − + − + +.', verify: 'In NRZ-I the number of level changes equals the number of 1s (4) ✓' },
    { t: 'example', n: '7.2', level: 2, title: 'Manchester',
      engine: { fn: 'lineCode', args: ['10110001', 'manchester'], expect: { text: '-+ +- -+ -+ +- +- +- -+' } },
      problem: 'Encode 10110001 in Manchester (IEEE 802.3 convention). Write each bit as its two half-bit levels.',
      steps: ['1 is low-to-high: −+. 0 is high-to-low: +−.', 'Bits 1 0 1 1 0 0 0 1 give −+ +− −+ −+ +− +− +− −+.'],
      answer: '−+ +− −+ −+ +− +− +− −+.', verify: 'Every bit has a middle transition, so the receiver can recover the clock ✓' },
    { t: 'example', n: '7.3', level: 3, title: 'Differential Manchester',
      engine: { fn: 'lineCode', args: ['0101', 'diff-manchester'], expect: { text: '-+ +- +- -+' } },
      problem: 'Encode 0101 in differential Manchester. The line is positive just before the first bit.',
      steps: ['Bit 0: transition at the start (from + to −), then the middle transition: −+. Line now +.', 'Bit 1: no transition at the start, stay +, then middle: +−. Line now −.', 'Bit 0: transition at the start (− to +): +−. Line now −.', 'Bit 1: no start transition, stay −: −+.'],
      answer: '−+ +− +− −+.', verify: 'Only the presence or absence of a start transition matters, so swapping the wires does not change the decoded bits ✓' },
    { t: 'example', n: '7.4', level: 2, title: 'AMI',
      engine: { fn: 'lineCode', args: ['10110001', 'ami'], expect: { text: '+ 0 - + 0 0 0 -' } },
      problem: 'Encode 10110001 in AMI (bipolar). The first 1 is positive.',
      steps: ['0 is always 0 V. The 1s alternate: +, −, +, −.', 'Bits 1 0 1 1 0 0 0 1 → + 0 − + 0 0 0 −.'],
      answer: '+ 0 − + 0 0 0 −.', verify: 'Positive and negative 1s cancel, so the average is 0: no DC component ✓' },
    { t: 'p', text: '**Signal rate of each scheme.** For NRZ schemes the worst case is one change per bit and the average about N/2 baud, so the bandwidth needed is about N/2. Manchester and differential Manchester always have one or two changes per bit: the signal rate is N baud, twice that of NRZ, which is the price of self-synchronisation. For example, a 10 Mbps Ethernet using Manchester runs at 10 Mbaud on average and needs 20 million level changes per second in the worst case.' },
    { t: 'callout', kind: 'analogy', text: 'Self-synchronisation is like a drummer in a band. With NRZ, a long run of 0s is a long silence, and the dancers may lose the beat. Manchester beats the drum in the middle of every bit, so nobody loses count, but the drummer has to play twice as fast.' },
    { t: 'p', text: '**Multilevel schemes** pack more bits into each element to save bandwidth. In **2B1Q** (used in ISDN) each pair of bits becomes one of four levels, halving the signal rate. In **8B6T**, 8 bits become 6 three-level (ternary) elements. **PAM-5** (Gigabit Ethernet on copper) uses five levels. These are named mBnL: m binary bits become n elements with L levels.' },
    { t: 'lab', lab: 'datacomm', name: 'Data communication lab', text: 'Type any bit string. The lab writes it in NRZ-L, NRZ-I, RZ, Manchester, differential Manchester, AMI and pseudoternary, counts the level changes of each, and gives its 4B/5B code. Predict each line before you run it.' },
    { t: 'hinglish', text: 'Line coding = bits ko digital signal banana. NRZ-L: level hi bit (0 = +, 1 = −). NRZ-I: 1 aaye to palto, 0 aaye to wahi. Manchester: har bit ke beech transition, 0 = upar se neeche, 1 = neeche se upar; clock milta hai par bandwidth double. Differential Manchester: beech mein hamesha transition, 0 par shuru mein bhi. AMI: 0 = zero, 1 baari-baari + aur −.' },
    { t: 'check', id: 's7c', q: { type: 'mcq', q: 'Which line code has a transition in the middle of every bit?', options: ['NRZ-L', 'NRZ-I', 'Manchester', 'AMI'], answer: 2, explain: 'Manchester (and differential Manchester) always change level in the middle of a bit.' } }
  ] },
  { id: 's8', title: '8. Block coding and scrambling', level: 2, blocks: [
    { t: 'p', text: 'NRZ-I is efficient but loses synchronisation on long runs of 0s, and AMI does the same. Two techniques fix this without doubling the bandwidth as Manchester does.' },
    { t: 'p', text: '**Block coding (mB/nB)** replaces each group of m bits with a group of n bits (n > m) chosen from a table so that the output never has long runs of 0s. The extra codes can also detect errors (an unused code arriving means an error) and carry control signals. The result is then sent with a simple line code such as NRZ-I. The best-known is **4B/5B**: every 4 data bits become a 5-bit code, adding 25 % to the bit rate. No 5-bit data code has more than one leading 0 or more than two trailing 0s, so the output never has more than three 0s in a row.' },
    { t: 'table', title: '4B/5B data codes', head: ['Data', 'Code', 'Data', 'Code'], rows: [['0000', '11110', '1000', '10010'], ['0001', '01001', '1001', '10011'], ['0010', '10100', '1010', '10110'], ['0011', '10101', '1011', '10111'], ['0100', '01010', '1100', '11010'], ['0101', '01011', '1101', '11011'], ['0110', '01110', '1110', '11100'], ['0111', '01111', '1111', '11101']] },
    { t: 'example', n: '8.1', level: 2, title: 'Encoding with 4B/5B',
      engine: { fn: 'block4b5b', args: ['10100011'], expect: { text: '10110 10101', outBits: 10 } },
      problem: 'Encode the byte 10100011 with 4B/5B.',
      steps: ['Split into 4-bit groups: 1010 and 0011.', 'Look up: 1010 → 10110, 0011 → 10101.', 'Output: 10110 10101 (10 bits for 8 data bits).'],
      answer: '10110 10101.', verify: '8 bits become 10: 25 % overhead ✓' },
    { t: 'example', n: '8.2', level: 2, title: 'All zeros and all ones',
      engine: { fn: 'block4b5b', args: ['00001111'], expect: { text: '11110 11101' } },
      problem: 'Encode 0000 1111 with 4B/5B. Why is this useful for NRZ-I?',
      steps: ['0000 → 11110, 1111 → 11101.', 'The four 0s became mostly 1s. In NRZ-I each 1 is a transition, so the receiver keeps its clock.'],
      answer: '11110 11101.', verify: 'Without 4B/5B, 0000 in NRZ-I would be four bit times with no transition ✓' },
    { t: 'example', n: '8.3', level: 1, title: 'The cost of 4B/5B',
      problem: 'Fast Ethernet (100BASE-TX/FX) sends 100 Mbps of data using 4B/5B. What bit rate goes on the line? Compare with Manchester.',
      steps: ['Line rate = 100 × 5 / 4 = 125 Mbps.', 'With NRZ-I that needs a signal rate of about 125 Mbaud in the worst case.', 'Manchester would need 200 Mbaud for 100 Mbps.'],
      answer: '125 Mbps on the line, much less than the 200 Mbaud Manchester would need.', verify: '25 % overhead versus 100 % ✓' },
    { t: 'p', text: '**8B/10B** works the same way with 8-bit groups and 10-bit codes (also 25 % overhead) and is used in Gigabit Ethernet over fibre. It also keeps the number of 1s and 0s balanced (DC balance).' },
    { t: 'p', text: '**Scrambling** keeps the bit rate unchanged. It is used with bipolar AMI on long-distance lines. Whenever a long run of 0s appears, it is replaced by a special pattern containing deliberate **violations** (two pulses of the same polarity in a row, which AMI never normally produces). The receiver recognises the violation and puts the 0s back.' },
    { t: 'list', items: ['**B8ZS** (bipolar with 8-zero substitution), used in North America: eight consecutive 0s are replaced by 000VB0VB, where V is a violation (same polarity as the previous non-zero pulse) and B is a normal bipolar pulse.', '**HDB3** (high-density bipolar 3-zero), used in Europe and India: four consecutive 0s are replaced by 000V or B00V, chosen so that the number of non-zero pulses since the last substitution makes successive violations alternate in polarity, which keeps the DC component at zero.'] },
    { t: 'callout', kind: 'analogy', text: 'Block coding is like writing a phone number as words (“nine eight seven…”): it takes more letters, but nobody misreads a run of zeros. Scrambling is like a secret mark in the margin that says “these four blanks are really zeros”, which costs no extra space.' },
    { t: 'example', n: '8.4', level: 1, title: 'Choosing the technique',
      problem: 'Which technique would you choose: (a) a fibre link where bandwidth is plentiful but you want error detection and DC balance; (b) a long copper telephone trunk already using AMI where the bit rate must not grow?',
      steps: ['(a) Block coding such as 8B/10B adds redundancy for checking and balances 1s and 0s; the 25 % increase is affordable.', '(b) Scrambling (B8ZS or HDB3) keeps the rate the same and only replaces long zero runs.'],
      answer: '(a) Block coding (8B/10B); (b) scrambling (HDB3 or B8ZS).', verify: 'Block coding grows the bit rate; scrambling does not ✓' },
    { t: 'hinglish', text: 'Lambi 0 ki line se clock kho jata hai. Block coding (4B/5B): har 4 bit ki jagah 5 bit ka code, 25% zyada bits, par lagatar teen se zyada 0 nahi. 8B/10B gigabit mein. Scrambling (B8ZS, HDB3): AMI mein lambe zero ko violation wale pattern se badalna, bit rate nahi badhta. India aur Europe mein HDB3.' },
    { t: 'check', id: 's8c', q: { type: 'mcq', q: 'In 4B/5B, the code for 0000 is:', options: ['00000', '11110', '01001', '11111'], answer: 1, explain: '0000 → 11110 from the 4B/5B table.', engine: { fn: 'block4b5b', args: ['0000'], expect: { text: '11110' } } } }
  ] },
  { id: 's9', title: '9. Analog to digital: PCM, the sampling theorem, quantisation and delta modulation', level: 2, blocks: [
    { t: 'p', text: 'Voice and music are analog, but most networks carry digital data. **Pulse code modulation (PCM)** converts an analog signal to digital in three steps: **sampling**, **quantising** and **encoding**. The digital data can then be line-coded (section 7) or compressed.' },
    { t: 'svg', title: 'PCM: sample, quantise, encode', svg: pcmSvg, caption: 'Each sample is rounded to the nearest of 8 levels and sent as a 3-bit code.' },
    { t: 'p', text: '**Sampling.** The analog signal is measured at equal intervals Ts; the sampling rate is fs = 1 / Ts samples per second. The **Nyquist sampling theorem** says that a signal can be rebuilt exactly from its samples if fs is **at least twice the highest frequency** in the signal: **fs ≥ 2 f_max**. Sampling slower causes **aliasing**: high frequencies masquerade as lower ones (the wagon wheel that seems to spin backwards in films). For a band-pass signal the rule uses the bandwidth instead, but exam questions usually give a low-pass signal.' },
    { t: 'p', text: '**Quantising.** Each sample is rounded to one of **L** levels. If the signal ranges from V_min to V_max, the step size is **Δ = (V_max − V_min) / L**. Rounding introduces **quantisation error** of at most Δ/2, which behaves like noise. Its signal-to-quantisation-noise ratio is approximately **SQNR_dB = 6.02 n + 1.76**, where n = log₂ L is the bits per sample: each extra bit adds about 6 dB.' },
    { t: 'p', text: '**Encoding.** Each level is sent as an n-bit code. The bit rate is **N = fs × n**. Because the levels are uniform, quiet sounds get proportionally more error, so telephone systems use **non-uniform quantisation (companding)**: μ-law in North America and Japan, A-law in Europe and India, giving finer steps to small amplitudes.' },
    { t: 'formula', name: 'PCM', html: 'f<sub>s</sub> ≥ 2 f<sub>max</sub> &nbsp;&nbsp; L = 2<sup>n</sup> &nbsp;&nbsp; Δ = (V<sub>max</sub> − V<sub>min</sub>) / L<br>bit rate N = f<sub>s</sub> × n &nbsp;&nbsp; SQNR<sub>dB</sub> ≈ 6.02 n + 1.76<br>minimum bandwidth of the digital signal ≈ N / 2 = n × B<sub>analog</sub>', vars: [['f<sub>max</sub>', 'highest frequency of the analog signal'], ['n', 'bits per sample'], ['L', 'number of levels']] },
    { t: 'example', n: '9.1', level: 1, title: 'Digitising telephone voice',
      engine: { fn: 'pcm', args: [4000, 8], expect: { samplingRate: 8000, bitRate: 64000, levels: 256 } },
      problem: 'Telephone voice is limited to 4 kHz and is digitised with 8 bits per sample. Find the sampling rate, the number of levels and the bit rate.',
      steps: ['fs = 2 × 4000 = 8000 samples per second.', 'L = 2⁸ = 256 levels.', 'N = 8000 × 8 = 64,000 bps = 64 kbps.'],
      answer: '8000 samples/s, 256 levels, 64 kbps (one telephone channel, called DS0).', verify: 'This 64 kbps figure is the basis of the T-1 and E-1 hierarchies in section 11 ✓' },
    { t: 'example', n: '9.2', level: 2, title: 'Bits needed for a quality target',
      engine: { fn: 'pcmBits', args: [40], expect: { bits: 7, levels: 128 } },
      problem: 'A system needs an SQNR of at least 40 dB. How many bits per sample are needed?',
      steps: ['6.02 n + 1.76 ≥ 40, so n ≥ (40 − 1.76) / 6.02 = 6.35.', 'n must be a whole number: n = 7, giving 128 levels.', 'Check: 6.02 × 7 + 1.76 = 43.9 dB ≥ 40 ✓.'],
      answer: '7 bits per sample (128 levels).', verify: '6 bits would give only 37.9 dB ✓' },
    { t: 'example', n: '9.3', level: 2, title: 'Stereo audio',
      engine: { fn: 'pcm', args: [5000, 8, 2], expect: { bitRate: 160000 } },
      problem: 'A two-channel (stereo) signal has a highest frequency of 5 kHz and is sampled at the Nyquist rate with 8 bits per sample. What is the bit rate?',
      steps: ['fs = 2 × 5000 = 10,000 samples per second per channel.', 'N = 10,000 × 8 × 2 channels = 160,000 bps.'],
      answer: '160 kbps.', verify: 'Each channel is digitised separately and the bits are combined ✓' },
    { t: 'example', n: '9.4', level: 1, title: 'Step size and maximum error',
      problem: 'A signal varies from −20 V to +20 V and is quantised into 8 levels. Find the step size and the largest quantisation error.',
      steps: ['Δ = (20 − (−20)) / 8 = 40 / 8 = 5 V.', 'Largest error = Δ / 2 = 2.5 V.'],
      answer: 'Δ = 5 V; error at most 2.5 V.', verify: 'Doubling the levels to 16 would halve both ✓' },
    { t: 'p', text: '**Delta modulation (DM)** is a simpler alternative. Instead of the full value, it sends **one bit per sample** saying whether the signal went up (1) or down (0) by a fixed step δ compared with the previous approximation. It is cheap but suffers **slope overload** (the step is too small to follow a fast-rising signal) and **granular noise** (a flat signal makes the output zig-zag). **Adaptive DM** changes δ to follow the signal.' },
    { t: 'callout', kind: 'analogy', text: 'Sampling is like a flip-book: if you draw enough pages per second, the motion looks smooth; too few and a spinning wheel seems to go backwards (aliasing). Quantising is like rounding marks to the nearest whole number: the more decimal places you keep (bits), the smaller the rounding error.' },
    { t: 'hinglish', text: 'PCM ke teen kadam: sampling, quantising, encoding. Nyquist: sampling rate kam se kam 2 × sabse oonchi frequency, warna aliasing. L = 2ⁿ level, step Δ = range / L, error ≤ Δ/2. Bit rate = fs × n. SQNR ≈ 6.02n + 1.76 dB: har extra bit se ~6 dB. Phone voice: 8000 × 8 = 64 kbps. Delta modulation har sample ka sirf ek bit (upar ya neeche).' },
    { t: 'check', id: 's9c', q: { type: 'mcq', q: 'A signal’s highest frequency is 20 kHz. The minimum sampling rate is:', options: ['10 kHz', '20 kHz', '40 kHz', '80 kHz'], answer: 2, explain: 'fs ≥ 2 × 20 kHz = 40 kHz (audio CDs use 44.1 kHz for this reason).' } }
  ] },
  { id: 's10', title: '10. Digital to analog: ASK, FSK, PSK and QAM', level: 2, blocks: [
    { t: 'p', text: 'To send digital data over a band-pass channel (a phone line or a radio band), we change one property of a **carrier** sine wave according to the bits. This is **modulation**; the device that does it in both directions is a **modem** (modulator–demodulator). A sine wave has three properties, so there are three basic methods, plus a combination.' },
    { t: 'svg', title: 'ASK, FSK and PSK for the bits 10110', svg: modSvg, caption: 'ASK changes the amplitude, FSK the frequency, PSK the phase.' },
    { t: 'table', title: 'The four digital-to-analog methods', head: ['Method', 'What changes', 'Bandwidth (d = shaping factor 0 to 1)', 'Notes'], rows: [
      ['**ASK** (amplitude shift keying)', 'amplitude; binary ASK (on–off keying) uses no carrier for 0', 'B = (1 + d) × S', 'simple but very sensitive to noise'],
      ['**FSK** (frequency shift keying)', 'frequency; binary FSK uses two carriers f₁ and f₂', 'B = (1 + d) × S + 2Δf, where 2Δf = f₂ − f₁', 'robust against noise but needs more bandwidth'],
      ['**PSK** (phase shift keying)', 'phase; BPSK uses 0° and 180°, QPSK four phases (2 bits)', 'B = (1 + d) × S', 'less noise-sensitive than ASK, same bandwidth'],
      ['**QAM** (quadrature amplitude modulation)', 'amplitude and phase together; 16-QAM carries 4 bits per element', 'B = (1 + d) × S with S = N / log₂ L', 'most bits per baud; used in cable modems, Wi-Fi, DSL']] },
    { t: 'p', text: 'A **constellation diagram** plots each signal element as a point: its distance from the centre is the amplitude and its angle is the phase. BPSK has two points on opposite sides, QPSK four points at 45°, 135°, 225° and 315°, and 16-QAM a 4 × 4 grid. The more points, the more bits per element, but the closer the points, the easier noise confuses them, which is the Shannon limit again.' },
    { t: 'example', n: '10.1', level: 2, title: 'Fitting ASK into a band',
      engine: { fn: 'modBandwidth', args: ['ask', { S: 50000, d: 1 }], expect: { bandwidth: 100000 } },
      problem: 'A band of 100 kHz from 200 kHz to 300 kHz is available. Using binary ASK with d = 1, what carrier frequency and bit rate should be used?',
      steps: ['Carrier at the middle of the band: fc = 250 kHz.', 'B = (1 + d) × S, so 100 kHz = 2 × S and S = 50 kbaud.', 'Binary ASK carries 1 bit per element: N = 50 kbps.'],
      answer: 'fc = 250 kHz and 50 kbps.', verify: 'Engine: (1 + 1) × 50,000 = 100 kHz ✓' },
    { t: 'example', n: '10.2', level: 3, title: 'Fitting FSK into the same band',
      engine: { fn: 'modBandwidth', args: ['bfsk', { S: 25000, d: 1, df: 25000 }], expect: { bandwidth: 100000 } },
      problem: 'In the same 200–300 kHz band, use binary FSK with d = 1 and carriers 50 kHz apart (2Δf = 50 kHz). Find the carriers and the bit rate.',
      steps: ['Centre 250 kHz; carriers at 250 − 25 = 225 kHz and 250 + 25 = 275 kHz.', 'B = (1 + d) S + 2Δf: 100 kHz = 2S + 50 kHz, so S = 25 kbaud.', 'N = 25 kbps.'],
      answer: 'Carriers 225 and 275 kHz; 25 kbps.', verify: 'FSK gets half the rate of ASK in the same band, the price of its noise immunity ✓' },
    { t: 'example', n: '10.3', level: 2, title: 'QPSK',
      engine: { fn: 'bitBaud', args: [12000000, 4], expect: { baud: 6000000 } },
      problem: 'A QPSK signal carries 12 Mbps. What is its baud rate and its bandwidth if d = 0?',
      steps: ['QPSK has 4 phases: log₂ 4 = 2 bits per element.', 'S = 12 / 2 = 6 Mbaud.', 'B = (1 + 0) × 6 MHz = 6 MHz.'],
      answer: '6 Mbaud and 6 MHz.', verify: 'QPSK doubles the bit rate of BPSK in the same bandwidth ✓' },
    { t: 'example', n: '10.4', level: 3, title: '16-QAM',
      engine: { fn: 'modBandwidth', args: ['qam', { N: 24000000, L: 16, d: 0 }], expect: { bitsPerSymbol: 4, baud: 6000000, bandwidth: 6000000 } },
      problem: 'A 24 Mbps stream uses 16-QAM with d = 0. Find bits per element, baud rate and bandwidth.',
      steps: ['log₂ 16 = 4 bits per element.', 'S = 24 / 4 = 6 Mbaud.', 'B = 6 MHz.'],
      answer: '4 bits per element, 6 Mbaud, 6 MHz.', verify: 'The same 6 MHz carries 24 Mbps with 16-QAM against 12 Mbps with QPSK ✓' },
    { t: 'callout', kind: 'analogy', text: 'Imagine signalling with a torch. ASK: bright for 1, dim for 0. FSK: blink fast for 1, slow for 0. PSK: start each blink on the beat for 1, half a beat late for 0. QAM combines brightness and timing, so one blink can say four things at once.' },
    { t: 'hinglish', text: 'Digital data ko analog carrier par bhejna: ASK (amplitude badlo), FSK (frequency badlo), PSK (phase badlo), QAM (amplitude + phase). Bandwidth B = (1 + d) S; FSK mein + 2Δf. QPSK = 2 bit/element, 16-QAM = 4 bit/element. Modem dono kaam karta hai: modulate aur demodulate.' },
    { t: 'check', id: 's10c', q: { type: 'mcq', q: 'Which method changes both amplitude and phase?', options: ['ASK', 'FSK', 'BPSK', 'QAM'], answer: 3, explain: 'QAM combines amplitude and phase changes.' } }
  ] },
  { id: 's11', title: '11. Analog modulation and multiplexing: AM, FM, PM, FDM, TDM, WDM and spread spectrum', level: 2, blocks: [
    { t: 'p', text: '**Analog-to-analog conversion** puts an analog signal (voice, music) onto a higher-frequency carrier so that many stations can share the air. **AM** (amplitude modulation) varies the carrier’s amplitude with the signal; its bandwidth is **2B**, twice the audio bandwidth (AM stations are given 10 kHz for 5 kHz audio, in the 530–1700 kHz band). **FM** (frequency modulation) varies the frequency; its bandwidth is **2(1 + β)B** (Carson’s rule), where β is about 4, so 15 kHz stereo audio needs about 150 kHz and stations are spaced 200 kHz apart in the 88–108 MHz band. **PM** (phase modulation) varies the phase and is used in some systems because its hardware is simpler. FM and PM resist noise better than AM, because noise mostly changes amplitude.' },
    { t: 'example', n: '11.1', level: 1, title: 'AM and FM bandwidth',
      engine: { fn: 'modBandwidth', args: ['fm', { B: 15000, beta: 4 }], expect: { bandwidth: 150000 } },
      problem: 'Find the bandwidth of (a) an AM station sending 5 kHz audio; (b) an FM station sending 15 kHz audio with β = 4.',
      steps: ['(a) AM: B_AM = 2 × 5 kHz = 10 kHz.', '(b) FM: B_FM = 2 × (1 + 4) × 15 kHz = 150 kHz.'],
      answer: '(a) 10 kHz; (b) 150 kHz.', verify: 'FM uses 15 times the bandwidth of AM here, which buys its better sound quality ✓' },
    { t: 'p', text: '**Multiplexing** lets several signals share one link whose capacity is larger than any one signal needs. A **multiplexer (MUX)** combines n input lines into one link; a **demultiplexer (DEMUX)** at the other end separates them.' },
    { t: 'svg', title: 'FDM and TDM', svg: muxSvg, caption: 'FDM gives each channel its own band all the time; TDM gives each channel the whole band for its own slot of time.' },
    { t: 'list', items: ['**FDM** (frequency-division multiplexing), for analog signals: each signal is modulated onto its own carrier frequency, and the bands are separated by unused **guard bands**. Total bandwidth = n × channel bandwidth + (n − 1) × guard band. Radio, TV and the old telephone carrier systems use FDM.', '**WDM** (wavelength-division multiplexing): FDM for light. Several colours (wavelengths) of light share one fibre, combined and separated by prisms or gratings. Dense WDM carries dozens of wavelengths.', '**Synchronous TDM** (time-division multiplexing), for digital signals: each input gets a fixed **slot** in each **frame**, whether or not it has data. If each input has rate R and each slot carries k bits, the frame rate is R / k frames per second and the output rate is n × R (plus framing bits).', '**Statistical TDM**: slots are given only to inputs that have data, so each slot must carry the address of its input. Output capacity can be less than the sum of input rates.'] },
    { t: 'formula', name: 'FDM and TDM', html: 'FDM total bandwidth = n × B<sub>channel</sub> + (n − 1) × guard<br>TDM: frame rate = R / k &nbsp;&nbsp; frame size = n × k + framing bits<br>output rate = frame rate × frame size &nbsp;&nbsp; frame duration = k / R', vars: [['n', 'number of inputs'], ['R', 'rate of each input in bps'], ['k', 'bits per slot']] },
    { t: 'example', n: '11.2', level: 2, title: 'FDM with guard bands',
      engine: { fn: 'fdm', args: [5, 100000, 10000], expect: { bandwidth: 540000 } },
      problem: 'Five channels, each of 100 kHz, are multiplexed with FDM and a guard band of 10 kHz between neighbours. What minimum link bandwidth is needed?',
      steps: ['Channels: 5 × 100 = 500 kHz.', 'Guard bands: there are 5 − 1 = 4 gaps, 4 × 10 = 40 kHz.', 'Total = 540 kHz.'],
      answer: '540 kHz.', verify: 'Without guard bands, 500 kHz ✓' },
    { t: 'example', n: '11.3', level: 2, title: 'Synchronous TDM, one bit per slot',
      engine: { fn: 'tdm', args: [4, 1000, 1, 0], expect: { frameRate: 1000, outputRate: 4000, frameDuration: 0.001, bitDuration: 0.00025 } },
      problem: 'Four 1 kbps connections are multiplexed with TDM, one bit per slot. Find the input bit duration, the output rate, the output bit duration, the frame rate and the frame duration.',
      steps: ['Input bit duration = 1 / 1000 s = 1 ms.', 'Output rate = 4 × 1 kbps = 4 kbps, so an output bit lasts 1 / 4000 s = 0.25 ms.', 'Each frame carries one bit from each input; frame rate = 1000 frames/s.', 'Frame duration = 1 ms, equal to one input bit duration.'],
      answer: 'Input bit 1 ms; output 4 kbps with 0.25 ms bits; 1000 frames/s; each frame 1 ms.', verify: 'Frame duration always equals the duration of one input slot’s worth of data ✓' },
    { t: 'example', n: '11.4', level: 2, title: 'Synchronous TDM, one byte per slot',
      engine: { fn: 'tdm', args: [4, 800, 8, 0], expect: { frameRate: 100, frameBits: 32, outputRate: 3200, frameDuration: 0.01 } },
      problem: 'Four channels each send 100 bytes per second and are multiplexed one byte per slot. Find the frame size, frame rate, frame duration and output bit rate.',
      steps: ['Each input sends 800 bps; each slot holds 8 bits.', 'Frame size = 4 × 8 = 32 bits.', 'Frame rate = 100 frames per second (one byte from each input per frame); frame duration = 10 ms.', 'Output rate = 100 × 32 = 3200 bps.'],
      answer: '32-bit frames, 100 frames/s, 10 ms each, 3200 bps.', verify: 'Output rate = sum of inputs = 4 × 800 = 3200 bps (no framing bits) ✓' },
    { t: 'p', text: 'The telephone network builds a **digital hierarchy** from 64 kbps DS0 channels. In North America, **T-1** carries 24 channels: 24 × 8 + 1 framing bit = 193 bits per frame, 8000 frames per second, 1.544 Mbps. In Europe and India, **E-1** carries 32 slots of 8 bits (30 for voice, 2 for signalling and framing), 8000 frames per second, 2.048 Mbps.' },
    { t: 'example', n: '11.5', level: 3, title: 'The T-1 line',
      engine: { fn: 'tdm', args: [24, 64000, 8, 1], expect: { frameBits: 193, frameRate: 8000, outputRate: 1544000 } },
      problem: 'A T-1 line multiplexes 24 voice channels of 64 kbps, 8 bits per slot, with 1 framing bit per frame. Find the frame size, frame rate and line rate.',
      steps: ['Frame size = 24 × 8 + 1 = 193 bits.', 'Frame rate = 64,000 / 8 = 8000 frames per second (one per voice sample).', 'Line rate = 8000 × 193 = 1,544,000 bps = 1.544 Mbps.'],
      answer: '193 bits per frame, 8000 frames/s, 1.544 Mbps.', verify: 'The framing bits add 8 kbps to 24 × 64 = 1.536 Mbps ✓' },
    { t: 'p', text: '**Spread spectrum** does the opposite of multiplexing: it deliberately spreads one signal over a much wider band to resist jamming and eavesdropping, as in military and wireless LANs. **FHSS** (frequency-hopping spread spectrum) hops between carrier frequencies in a pseudo-random pattern known only to sender and receiver (Bluetooth hops 1600 times per second over 79 channels). **DSSS** (direct-sequence spread spectrum) replaces each bit with a code of n chips (the Barker sequence of 11 chips in early Wi-Fi). **CDMA** lets many users share the whole band at once, each with its own code.' },
    { t: 'callout', kind: 'analogy', text: 'FDM is like FM radio: every station has its own frequency and all broadcast at once. TDM is like a rota of speakers at a meeting: each gets the microphone for a fixed turn. Statistical TDM gives the microphone only to those who raise a hand.' },
    { t: 'hinglish', text: 'AM bandwidth = 2B, FM = 2(1 + β)B. Multiplexing: ek link par kai signal. FDM: har signal ki alag frequency band, beech mein guard band; total = nB + (n−1)g. TDM: har input ko frame mein slot; output rate = n × input rate (+ framing). WDM = fibre mein alag rang ki roshni. T-1 = 24 × 8 + 1 = 193 bit, 1.544 Mbps; E-1 = 2.048 Mbps.' },
    { t: 'check', id: 's11c', q: { type: 'mcq', q: 'Which multiplexing is used to combine light signals on optical fibre?', options: ['FDM', 'Synchronous TDM', 'WDM', 'Statistical TDM'], answer: 2, explain: 'WDM sends different wavelengths of light on one fibre.' } }
  ] },
  { id: 's12', title: '12. Transmission media and switching', level: 1, blocks: [
    { t: 'p', text: '**Transmission media** are the physical paths that carry signals. **Guided (wired)** media steer the signal along a physical conductor; **unguided (wireless)** media send it through air, water or vacuum.' },
    { t: 'table', title: 'Guided media', head: ['Medium', 'Construction', 'Typical use and limits'], rows: [
      ['**Twisted pair**', 'two insulated copper wires twisted together, so noise affects both equally and cancels; UTP (unshielded) or STP (shielded with foil)', 'telephone lines; Ethernet LANs with RJ-45 connectors; Cat 5e (1 Gbps), Cat 6 (up to 10 Gbps over short runs); about 100 m per segment'],
      ['**Coaxial cable**', 'central copper core, insulation, braided metal shield, outer jacket', 'cable TV and older Ethernet; BNC connectors; higher bandwidth than twisted pair, more attenuation than fibre'],
      ['**Optical fibre**', 'glass or plastic core surrounded by cladding of lower refractive index; light stays in the core by total internal reflection', 'backbones, undersea cables; huge bandwidth, very low attenuation, immune to electromagnetic interference and hard to tap; costly and fragile']] },
    { t: 'p', text: 'Fibre comes in two kinds. **Multimode** fibre has a thicker core in which many rays bounce at different angles; in **step-index** fibre they arrive at slightly different times (modal dispersion), while **graded-index** fibre bends them smoothly to reduce this. **Single-mode** fibre has a very thin core that carries essentially one ray, so it goes the farthest and fastest, used in long-distance links.' },
    { t: 'table', title: 'Unguided media', head: ['Waves', 'Frequency', 'Behaviour and uses'], rows: [
      ['Radio waves', '3 kHz to 1 GHz', 'omnidirectional, pass through walls; AM/FM radio, TV, paging'],
      ['Microwaves', '1 GHz to 300 GHz', 'unidirectional, need line of sight between antennas; cellular, satellite, Wi-Fi (2.4 and 5 GHz), point-to-point links'],
      ['Infrared', '300 GHz to 400 THz', 'short range, cannot pass walls; TV remotes, short links between devices']] },
    { t: 'example', n: '12.1', level: 1, title: 'Choosing a medium',
      problem: 'Choose the medium: (a) connecting computers in one school lab; (b) a link between two cities 300 km apart carrying 100 Gbps; (c) a remote control for a projector; (d) connecting villages across a river where laying cable is impossible.',
      steps: ['(a) Twisted pair (UTP Cat 6) is cheap and fast enough for distances under 100 m.', '(b) Single-mode optical fibre: very high bandwidth and low loss over long distances.', '(c) Infrared: short range, line of sight, cannot leak through walls.', '(d) Microwave link with towers in line of sight.'],
      answer: '(a) UTP, (b) single-mode fibre, (c) infrared, (d) terrestrial microwave.', verify: 'Each choice matches the distance, rate and line-of-sight needs ✓' },
    { t: 'p', text: '**Switching** decides how data crosses a network of many links. There are three methods:' },
    { t: 'table', title: 'Switching methods', head: ['Method', 'How it works', 'Pros and cons'], rows: [
      ['**Circuit switching**', 'a dedicated path is set up first (setup phase), used for the whole conversation (data transfer), then released (teardown)', 'fixed bandwidth, no delay once set up, in-order delivery; wasteful when idle; the old telephone network'],
      ['**Message switching**', 'the whole message is stored at each node and then forwarded (store and forward)', 'no setup; large buffers needed and long delays; old telegraph networks'],
      ['**Packet switching**', 'the message is split into packets, each stored and forwarded independently; a node can forward one packet while receiving the next (pipelining)', 'efficient use of links, no setup in the datagram form; variable delay and possible reordering; the internet']] },
    { t: 'p', text: 'Packet switching has two forms. In the **datagram** approach (the internet’s IP) each packet carries the full destination address and may take a different route, so packets can arrive out of order. In the **virtual-circuit** approach (ATM, Frame Relay, and MPLS in modern networks) a route is set up first and every packet follows it carrying a short circuit identifier, but links are still shared rather than reserved.' },
    { t: 'formula', name: 'Switching delay (ignoring queuing and processing)', html: 'circuit: setup + L / R + h × t<sub>prop</sub><br>message: h × (L / R) + h × t<sub>prop</sub><br>packet: (h + p − 1) × (packet size / R) + h × t<sub>prop</sub>', vars: [['L', 'message size'], ['R', 'link rate'], ['h', 'number of links (hops)'], ['p', 'number of packets']] },
    { t: 'example', n: '12.2', level: 2, title: 'Message versus packet switching',
      engine: { fn: 'switchDelay', args: [{ mode: 'message', L: 8000, R: 1000000, hops: 3 }], expect: { total: 0.024 } },
      problem: 'An 8000-bit message crosses 3 links of 1 Mbps with negligible propagation delay. How long does it take with message switching, and with packet switching using 1000-bit packets?',
      steps: ['Message switching: each link must receive the whole message before forwarding: 3 × 8000 / 10⁶ = 3 × 8 ms = 24 ms.', 'Packet switching: 8 packets of 1 ms each. The first packet needs 3 ms to cross 3 links; the other 7 follow one per millisecond.', 'Total = (3 + 8 − 1) × 1 ms = 10 ms.'],
      answer: 'Message switching 24 ms; packet switching 10 ms.', verify: 'Pipelining lets all three links work at once ✓' },
    { t: 'example', n: '12.3', level: 3, title: 'Packet size matters',
      engine: { fn: 'switchDelay', args: [{ mode: 'packet', L: 8000, P: 1000, H: 100, R: 1000000, hops: 3, prop: 0.002 }], expect: { packets: 8, packetTime: 0.0011, total: 0.017 } },
      problem: 'The same 8000-bit message is sent as 1000-bit packets with 100-bit headers over 3 links of 1 Mbps, each with 2 ms propagation delay. Find the total time.',
      steps: ['Each packet is 1100 bits: 1.1 ms to transmit.', 'Packets = 8000 / 1000 = 8.', 'Total = (3 + 8 − 1) × 1.1 ms + 3 × 2 ms = 11 + 6 = 17 ms.'],
      answer: '17 ms.', verify: 'Headers cost 10 % extra transmission; propagation adds once per link ✓' },
    { t: 'example', n: '12.4', level: 2, title: 'Circuit switching',
      engine: { fn: 'switchDelay', args: [{ mode: 'circuit', L: 8000, R: 1000000, hops: 3, prop: 0.001, setup: 0.5 }], expect: { total: 0.511 } },
      problem: 'A circuit needs 0.5 s to set up across 3 links, each with 1 ms propagation delay, at 1 Mbps. How long does an 8000-bit message take, including setup?',
      steps: ['Setup = 0.5 s.', 'Once the circuit exists the bits stream straight through: transmission 8000 / 10⁶ = 8 ms, propagation 3 × 1 = 3 ms.', 'Total = 500 + 8 + 3 = 511 ms.'],
      answer: '0.511 s.', verify: 'For a short message, setup dominates; for a long call it does not matter ✓' },
    { t: 'callout', kind: 'analogy', text: 'Circuit switching is like booking a whole train for a wedding party: the track is yours even when the train is empty. Packet switching is like sending the guests by many buses on whatever roads are free; they may arrive in a different order, but the roads are never wasted.' },
    { t: 'lab', lab: 'datacomm', name: 'Data communication lab', text: 'Enter a message size, link rate, number of links, propagation delay, setup time and packet size. The lab compares circuit, message and packet switching side by side, and also sizes PCM streams, modulated signals and FDM and TDM links from the earlier sections.' },
    { t: 'hinglish', text: 'Guided media: twisted pair (LAN, RJ-45), coaxial (cable TV), optical fibre (total internal reflection, sabse zyada bandwidth, EMI se bachav). Unguided: radio (deewar paar), microwave (line of sight), infrared (remote). Switching: circuit (pehle raasta book), message (poora message store and forward), packet (tukde, pipelining, internet). Packet delay = (h + p − 1) × packet time + h × propagation.' },
    { t: 'check', id: 's12c', q: { type: 'mcq', q: 'Optical fibre carries light by:', options: ['refraction out of the core', 'total internal reflection', 'magnetic induction', 'diffraction'], answer: 1, explain: 'Light hitting the core–cladding boundary beyond the critical angle is totally reflected.' } }
  ] }
  ],
  exam: {
    prelims: ['Components of data communication; simplex, half-duplex and full-duplex', 'Analog versus digital signals; periodic signals: amplitude, frequency, period, phase, wavelength', 'Bandwidth, bit rate, baud rate; bit interval', 'Attenuation, distortion, noise; decibel calculations', 'Nyquist bit rate and Shannon capacity', 'Throughput, latency (transmission, propagation, queuing, processing), bandwidth-delay product, jitter', 'Line coding: NRZ-L, NRZ-I, RZ, Manchester, differential Manchester, AMI, pseudoternary', 'Block coding 4B/5B, 8B/10B; scrambling B8ZS, HDB3', 'PCM: sampling theorem, quantisation, bit rate, SQNR; delta modulation', 'ASK, FSK, PSK, QAM and their bandwidth; constellation diagram', 'AM, FM, PM bandwidth', 'FDM, WDM, synchronous and statistical TDM; T-1 and E-1', 'Spread spectrum: FHSS, DSSS', 'Guided media: twisted pair, coaxial, optical fibre; unguided media: radio, microwave, infrared', 'Circuit, message and packet switching; datagram and virtual circuit'],
    mains: [], pyqIds: [],
    note: 'No previous-year question text on data communication is available in this project’s verified sources, so none is shown as a PYQ. Data communication, transmission media, multiplexing and switching are listed under Computer Networks in the STET and TRE Computer Science syllabi (as reported; see the Official syllabus register). The practice questions below are AI-generated and labelled, and every numerical answer is checked by the data communication engines.'
  },
  summary: {
    points: ['Data communication has five components: message, sender, receiver, medium and protocol. Flow can be simplex, half-duplex or full-duplex.', 'A periodic signal has amplitude, frequency f = 1/T, phase and wavelength λ = c/f.', 'Bandwidth is the range of frequencies a channel passes; bit rate is bits per second; baud rate is signal elements per second: S = N / log₂ L.', 'Impairments: attenuation (measured in dB = 10 log₁₀ P₂/P₁), distortion and noise. Gains and losses in dB simply add.', 'Nyquist (noiseless): C = 2B log₂ L. Shannon (noisy): C = B log₂(1 + SNR). Shannon is the upper limit; Nyquist tells you the levels to use.', 'Delay = transmission (L/R) + propagation (d/s) + queuing + processing. Bandwidth-delay product = bits in flight.', 'Line codes: NRZ-L, NRZ-I, RZ, Manchester (always a mid-bit transition, self-clocking, 2× bandwidth), differential Manchester, AMI and pseudoternary (bipolar, no DC).', '4B/5B adds 25 % overhead so that no code has more than three 0s in a row; B8ZS and HDB3 replace long runs of zeros with violations.', 'PCM: fs ≥ 2 f_max; L = 2ⁿ; Δ = range / L; error ≤ Δ/2; N = fs × n; SQNR ≈ 6.02n + 1.76 dB. Voice: 64 kbps.', 'ASK, FSK, PSK, QAM: B = (1 + d)S, plus 2Δf for FSK. QPSK 2 bits, 16-QAM 4 bits per element.', 'AM 2B, FM 2(1 + β)B. FDM total = nB + (n − 1)g; TDM output = n × input rate + framing. T-1 1.544 Mbps, E-1 2.048 Mbps.', 'Guided media: twisted pair, coaxial, fibre (total internal reflection). Unguided: radio, microwave (line of sight), infrared.', 'Circuit switching reserves a path; message switching stores whole messages; packet switching pipelines packets: (h + p − 1) × packet time + h × propagation.'],
    dates: [['1924', 'Harry Nyquist publishes on telegraph speed; his 1928 paper gives the sampling result'], ['1937', 'Alec Reeves invents pulse code modulation'], ['1948', 'Claude Shannon publishes A Mathematical Theory of Communication'], ['1962', 'Bell System puts the first T-1 carrier into service'], ['1970', 'Corning makes the first low-loss optical fibre']],
    terms: [['Bandwidth', 'range of frequencies a channel passes, in Hz; also used for capacity in bps'], ['Baud rate', 'signal elements per second'], ['Attenuation', 'loss of signal power with distance'], ['SNR', 'signal power ÷ noise power'], ['Line coding', 'turning bits into a digital signal'], ['Aliasing', 'false low frequencies caused by sampling too slowly'], ['Modem', 'modulator–demodulator'], ['Guard band', 'unused gap between FDM channels'], ['Store and forward', 'receive the whole unit before sending it on']],
    memory: ['Nyquist = noiseless, levels; Shannon = noisy, SNR.', 'dB: × 2 power = +3 dB, × 10 = +10 dB, ÷ 2 = −3 dB.', 'Sampling: at least twice the top frequency.', 'Each PCM bit adds about 6 dB.', 'Manchester always changes in the middle of the bit.', 'NRZ-I: 1 = invert, 0 = stay.', 'AMI: 0 = zero, 1 = alternate + and −.', 'ASK amplitude, FSK frequency, PSK phase, QAM both.', 'Packet switching total = (hops + packets − 1) packet times.']
  },
  formulaSheet: [
    ['Frequency and wavelength', 'f = 1 / T, λ = c / f (c = 3 × 10⁸ m/s)'],
    ['Bit rate and baud', 'S = N / log₂ L, bit interval = 1 / N'],
    ['Decibel', 'dB = 10 log₁₀ (P₂ / P₁); SNR_dB = 10 log₁₀ SNR'],
    ['Nyquist', 'C = 2 B log₂ L'],
    ['Shannon', 'C = B log₂ (1 + SNR)'],
    ['Delays', 'transmission = L / R, propagation = d / s'],
    ['Bandwidth-delay product', 'bits = R × delay'],
    ['PCM', 'fs ≥ 2 f_max, L = 2ⁿ, N = fs × n, SQNR ≈ 6.02 n + 1.76 dB'],
    ['Step size', 'Δ = (V_max − V_min) / L, error ≤ Δ / 2'],
    ['ASK and PSK', 'B = (1 + d) S'],
    ['Binary FSK', 'B = (1 + d) S + 2Δf'],
    ['AM and FM', 'B_AM = 2B, B_FM = 2 (1 + β) B'],
    ['FDM', 'total = n × B + (n − 1) × guard'],
    ['TDM', 'frame rate = R / k, output = frame rate × (n × k + framing)'],
    ['Packet switching', '(h + p − 1) × packet time + h × propagation']
  ],
  practice: [
    { id: 'p1', type: 'mcq', difficulty: 'E', q: 'Which mode lets both stations send at the same time?', options: ['Simplex', 'Half-duplex', 'Full-duplex', 'Multiplex'], answer: 2, explain: 'Full-duplex carries both directions at once, like a telephone call.', label: 'AI-generated practice' },
    { id: 'p2', type: 'mcq', difficulty: 'E', q: 'A walkie-talkie works in:', options: ['simplex', 'half-duplex', 'full-duplex', 'broadcast only'], answer: 1, explain: 'Both sides can talk, but only one at a time.', label: 'AI-generated practice' },
    { id: 'p3', type: 'mcq', difficulty: 'E', q: 'The period of a 50 Hz signal is:', options: ['50 s', '0.2 s', '0.02 s', '0.002 s'], answer: 2, explain: 'T = 1 / 50 = 0.02 s = 20 ms.', engine: { fn: 'wave', args: [50], expect: { period: 0.02 } }, label: 'AI-generated practice' },
    { id: 'p4', type: 'mcq', difficulty: 'M', q: 'The wavelength of a 100 MHz radio wave in air is:', options: ['0.3 m', '3 m', '30 m', '300 m'], answer: 1, explain: 'λ = 3 × 10⁸ / 10⁸ = 3 m.', engine: { fn: 'wave', args: [100000000], expect: { wavelength: 3 } }, label: 'AI-generated practice' },
    { id: 'p5', type: 'mcq', difficulty: 'E', q: 'A signal carries 8000 bps with 4 signal levels. Its baud rate is:', options: ['2000', '4000', '8000', '16000'], answer: 1, explain: '4 levels carry 2 bits per element: 8000 / 2 = 4000 baud.', engine: { fn: 'bitBaud', args: [8000, 4], expect: { baud: 4000 } }, label: 'AI-generated practice' },
    { id: 'p6', type: 'mcq', difficulty: 'M', q: 'A 4000 bps signal uses 16 levels. The baud rate is:', options: ['250', '1000', '4000', '64000'], answer: 1, explain: 'log₂ 16 = 4 bits per element; 4000 / 4 = 1000 baud.', engine: { fn: 'bitBaud', args: [4000, 16], expect: { baud: 1000 } }, label: 'AI-generated practice' },
    { id: 'p7', type: 'mcq', difficulty: 'M', q: 'A signal passes a −3 dB cable, a +7 dB amplifier and another −3 dB cable. The overall gain is:', options: ['−13 dB', '+1 dB', '+7 dB', '+13 dB'], answer: 1, explain: 'Decibels add: −3 + 7 − 3 = +1 dB.', engine: { fn: 'dbChain', args: [[-3, 7, -3]], expect: { total: 1 } }, label: 'AI-generated practice' },
    { id: 'p8', type: 'mcq', difficulty: 'E', q: 'Halving the power of a signal is a change of about:', options: ['−1 dB', '−2 dB', '−3 dB', '−10 dB'], answer: 2, explain: '10 log₁₀ 0.5 ≈ −3.01 dB.', label: 'AI-generated practice' },
    { id: 'p9', type: 'mcq', difficulty: 'M', q: 'A noiseless 3000 Hz channel sends a 2-level signal. The maximum bit rate is:', options: ['3000 bps', '6000 bps', '12000 bps', '30000 bps'], answer: 1, explain: 'Nyquist: 2 × 3000 × log₂ 2 = 6000 bps.', engine: { fn: 'nyquist', args: [3000, 2], expect: { maxRate: 6000 } }, label: 'AI-generated practice' },
    { id: 'p10', type: 'mcq', difficulty: 'M', q: 'A noiseless 20 kHz channel uses 4 levels. The maximum bit rate is:', options: ['40 kbps', '80 kbps', '160 kbps', '20 kbps'], answer: 1, explain: '2 × 20,000 × log₂ 4 = 80,000 bps.', engine: { fn: 'nyquist', args: [20000, 4], expect: { maxRate: 80000 } }, label: 'AI-generated practice' },
    { id: 'p11', type: 'mcq', difficulty: 'H', q: 'How many signal levels does a noiseless 1 MHz channel need to carry 4 Mbps?', options: ['2', '4', '8', '16'], answer: 1, explain: '4 × 10⁶ = 2 × 10⁶ × log₂ L, so log₂ L = 2 and L = 4.', engine: { fn: 'nyquistLevels', args: [1000000, 4000000], expect: { levels: 4 } }, label: 'AI-generated practice' },
    { id: 'p12', type: 'mcq', difficulty: 'M', q: 'A 1 MHz channel has SNR = 63. Its Shannon capacity is:', options: ['1 Mbps', '4 Mbps', '6 Mbps', '63 Mbps'], answer: 2, explain: '10⁶ × log₂ 64 = 6 Mbps.', engine: { fn: 'shannon', args: [1000000, 63], expect: { capacity: 6000000 } }, label: 'AI-generated practice' },
    { id: 'p13', type: 'mcq', difficulty: 'H', q: 'A 1 MHz channel has SNR = 15. Its Shannon capacity is C. Using Nyquist at a safe rate of C, how many levels are needed?', options: ['2', '4', '8', '16'], answer: 1, explain: 'C = 10⁶ × log₂ 16 = 4 Mbps; then 4 Mbps = 2 × 1 MHz × log₂ L gives L = 4.', engine: { fn: 'shannon', args: [1000000, 15], expect: { capacity: 4000000 } }, label: 'AI-generated practice' },
    { id: 'p14', type: 'mcq', difficulty: 'E', q: 'Shannon’s formula applies to a channel that:', options: ['has no noise', 'has noise', 'has no bandwidth', 'is digital only'], answer: 1, explain: 'Shannon gives the capacity of a noisy channel; Nyquist covers the noiseless case.', label: 'AI-generated practice' },
    { id: 'p15', type: 'mcq', difficulty: 'M', q: 'A 1 Mbps link has a round-trip delay of 2 ms. How many bits fill the link?', options: ['500', '2000', '20,000', '2,000,000'], answer: 1, explain: 'Bandwidth-delay product = 10⁶ × 0.002 = 2000 bits.', engine: { fn: 'bdp', args: [1000000, 0.002], expect: { bits: 2000 } }, label: 'AI-generated practice' },
    { id: 'p16', type: 'mcq', difficulty: 'M', q: 'A 20,000-bit packet on a 1 Gbps link 12,000 km long (signal speed 2.4 × 10⁸ m/s). Which delay is larger?', options: ['Transmission, 20 μs', 'Propagation, 50 ms', 'They are equal', 'Queuing'], answer: 1, explain: 'Transmission = 20,000 / 10⁹ = 20 μs; propagation = 1.2 × 10⁷ / 2.4 × 10⁸ = 0.05 s.', engine: { fn: 'delays', args: [{ L: 20000, R: 1000000000, d: 12000000, s: 240000000 }], expect: { transmission: 0.00002, propagation: 0.05 } }, label: 'AI-generated practice' },
    { id: 'p17', type: 'mcq', difficulty: 'E', q: 'In Manchester encoding there is always a transition:', options: ['at the start of each bit', 'in the middle of each bit', 'only for 1s', 'only for 0s'], answer: 1, explain: 'The mid-bit transition carries the bit and the clock.', label: 'AI-generated practice' },
    { id: 'p18', type: 'mcq', difficulty: 'M', q: 'Using NRZ-I starting at +, the bits 01001110 give:', options: ['+ − + + − − − +', '+ − − − + − + +', '− + + + − + − −', '+ + − − + − + +'], answer: 1, explain: 'Each 1 inverts the level; each 0 keeps it.', engine: { fn: 'lineCode', args: ['01001110', 'nrz-i'], expect: { text: '+ - - - + - + +' } }, label: 'AI-generated practice' },
    { id: 'p19', type: 'mcq', difficulty: 'M', q: 'Using AMI (first 1 positive), the bits 10110001 give:', options: ['+ 0 − + 0 0 0 −', '+ 0 + − 0 0 0 +', '0 + 0 0 + + + 0', '+ − + + − − − +'], answer: 0, explain: '0s are zero; 1s alternate +, −, +, −.', engine: { fn: 'lineCode', args: ['10110001', 'ami'], expect: { text: '+ 0 - + 0 0 0 -' } }, label: 'AI-generated practice' },
    { id: 'p20', type: 'mcq', difficulty: 'E', q: 'Which code needs about twice the bandwidth of NRZ?', options: ['NRZ-I', 'AMI', 'Manchester', 'Pseudoternary'], answer: 2, explain: 'Manchester splits every bit into two half-bits.', label: 'AI-generated practice' },
    { id: 'p21', type: 'mcq', difficulty: 'M', q: 'In 4B/5B, the data 1010 0011 is coded as:', options: ['10110 10101', '10101 10110', '11110 11101', '01010 00111'], answer: 0, explain: '1010 → 10110 and 0011 → 10101 from the 4B/5B table.', engine: { fn: 'block4b5b', args: ['10100011'], expect: { text: '10110 10101' } }, label: 'AI-generated practice' },
    { id: 'p22', type: 'mcq', difficulty: 'E', q: 'The overhead of 4B/5B coding is:', options: ['5 %', '20 %', '25 %', '50 %'], answer: 2, explain: '1 extra bit for every 4 data bits = 25 %.', label: 'AI-generated practice' },
    { id: 'p23', type: 'mcq', difficulty: 'E', q: 'A signal’s highest frequency is 4 kHz. The Nyquist sampling rate is:', options: ['2 kHz', '4 kHz', '8 kHz', '16 kHz'], answer: 2, explain: 'fs = 2 × 4 kHz = 8000 samples per second.', engine: { fn: 'pcm', args: [4000, 8], expect: { samplingRate: 8000 } }, label: 'AI-generated practice' },
    { id: 'p24', type: 'mcq', difficulty: 'M', q: 'Telephone voice (4 kHz) digitised with 8 bits per sample needs:', options: ['32 kbps', '64 kbps', '128 kbps', '8 kbps'], answer: 1, explain: '8000 × 8 = 64,000 bps.', engine: { fn: 'pcm', args: [4000, 8], expect: { bitRate: 64000 } }, label: 'AI-generated practice' },
    { id: 'p25', type: 'mcq', difficulty: 'H', q: 'The minimum bits per sample for an SQNR of at least 30 dB is:', options: ['4', '5', '6', '8'], answer: 1, explain: '6.02n + 1.76 ≥ 30 gives n ≥ 4.69, so n = 5 (31.86 dB).', engine: { fn: 'pcmBits', args: [30], expect: { bits: 5 } }, label: 'AI-generated practice' },
    { id: 'p26', type: 'mcq', difficulty: 'H', q: 'Stereo audio limited to 5 kHz, sampled at the Nyquist rate with 8 bits per sample, needs:', options: ['80 kbps', '160 kbps', '40 kbps', '320 kbps'], answer: 1, explain: '2 channels × 10,000 samples/s × 8 bits = 160 kbps.', engine: { fn: 'pcm', args: [5000, 8, 2], expect: { bitRate: 160000 } }, label: 'AI-generated practice' },
    { id: 'p27', type: 'mcq', difficulty: 'M', q: 'Delta modulation sends how many bits per sample?', options: ['1', '2', '4', '8'], answer: 0, explain: 'One bit: up or down by one step.', label: 'AI-generated practice' },
    { id: 'p28', type: 'mcq', difficulty: 'M', q: 'Binary ASK with d = 1 at 100 kbaud needs a bandwidth of:', options: ['50 kHz', '100 kHz', '200 kHz', '400 kHz'], answer: 2, explain: 'B = (1 + 1) × 100 k = 200 kHz.', engine: { fn: 'modBandwidth', args: ['ask', { S: 100000, d: 1 }], expect: { bandwidth: 200000 } }, label: 'AI-generated practice' },
    { id: 'p29', type: 'mcq', difficulty: 'H', q: 'Binary FSK at 100 kbaud with d = 1 has carriers 200 kHz apart (2Δf = 200 kHz). The bandwidth is:', options: ['200 kHz', '300 kHz', '400 kHz', '500 kHz'], answer: 2, explain: 'B = (1 + 1) × 100 kHz + 200 kHz = 400 kHz.', engine: { fn: 'modBandwidth', args: ['bfsk', { S: 100000, d: 1, df: 100000 }], expect: { bandwidth: 400000 } }, label: 'AI-generated practice' },
    { id: 'p30', type: 'mcq', difficulty: 'M', q: 'How many bits does each 16-QAM signal element carry?', options: ['2', '4', '8', '16'], answer: 1, explain: 'log₂ 16 = 4.', engine: { fn: 'modBandwidth', args: ['qam', { N: 24000000, L: 16 }], expect: { baud: 6000000 } }, label: 'AI-generated practice' },
    { id: 'p31', type: 'mcq', difficulty: 'E', q: 'Which modulation changes the phase of the carrier?', options: ['ASK', 'FSK', 'PSK', 'AM'], answer: 2, explain: 'Phase shift keying.', label: 'AI-generated practice' },
    { id: 'p32', type: 'mcq', difficulty: 'M', q: 'An FM station sends 15 kHz audio with β = 4. Its bandwidth is:', options: ['30 kHz', '75 kHz', '150 kHz', '200 kHz'], answer: 2, explain: '2 × (1 + 4) × 15 kHz = 150 kHz.', engine: { fn: 'modBandwidth', args: ['fm', { B: 15000, beta: 4 }], expect: { bandwidth: 150000 } }, label: 'AI-generated practice' },
    { id: 'p33', type: 'mcq', difficulty: 'E', q: 'An AM station sending 5 kHz audio needs:', options: ['5 kHz', '10 kHz', '20 kHz', '50 kHz'], answer: 1, explain: 'B_AM = 2 × 5 kHz.', engine: { fn: 'modBandwidth', args: ['am', { B: 5000 }], expect: { bandwidth: 10000 } }, label: 'AI-generated practice' },
    { id: 'p34', type: 'mcq', difficulty: 'M', q: 'Five 100 kHz channels are combined by FDM with 10 kHz guard bands. Minimum bandwidth:', options: ['500 kHz', '540 kHz', '550 kHz', '600 kHz'], answer: 1, explain: '5 × 100 + 4 × 10 = 540 kHz.', engine: { fn: 'fdm', args: [5, 100000, 10000], expect: { bandwidth: 540000 } }, label: 'AI-generated practice' },
    { id: 'p35', type: 'mcq', difficulty: 'M', q: 'Four 1 kbps lines are combined by synchronous TDM, 1 bit per slot. The output rate is:', options: ['1 kbps', '2 kbps', '4 kbps', '8 kbps'], answer: 2, explain: '4 × 1 kbps = 4 kbps (1000 frames of 4 bits).', engine: { fn: 'tdm', args: [4, 1000, 1, 0], expect: { outputRate: 4000, frameRate: 1000 } }, label: 'AI-generated practice' },
    { id: 'p36', type: 'mcq', difficulty: 'H', q: 'A T-1 frame has 24 slots of 8 bits and 1 framing bit, sent 8000 times a second. The line rate is:', options: ['1.536 Mbps', '1.544 Mbps', '2.048 Mbps', '64 kbps'], answer: 1, explain: '193 × 8000 = 1,544,000 bps.', engine: { fn: 'tdm', args: [24, 64000, 8, 1], expect: { outputRate: 1544000 } }, label: 'AI-generated practice' },
    { id: 'p37', type: 'mcq', difficulty: 'E', q: 'Which multiplexing is used on optical fibre to send several colours of light?', options: ['FDM', 'TDM', 'WDM', 'CDMA'], answer: 2, explain: 'Wavelength-division multiplexing.', label: 'AI-generated practice' },
    { id: 'p38', type: 'mcq', difficulty: 'E', q: 'Which medium is immune to electromagnetic interference?', options: ['UTP', 'STP', 'Coaxial cable', 'Optical fibre'], answer: 3, explain: 'Fibre carries light, not electric current.', label: 'AI-generated practice' },
    { id: 'p39', type: 'mcq', difficulty: 'E', q: 'Microwave links need:', options: ['line of sight', 'a copper cable', 'a satellite always', 'infrared'], answer: 0, explain: 'Microwaves travel in straight lines, so towers must see each other.', label: 'AI-generated practice' },
    { id: 'p40', type: 'mcq', difficulty: 'H', q: 'An 8000-bit message crosses 3 links of 1 Mbps as 1000-bit packets, no header, no propagation delay. Total time:', options: ['8 ms', '10 ms', '24 ms', '3 ms'], answer: 1, explain: '(3 + 8 − 1) × 1 ms = 10 ms.', engine: { fn: 'switchDelay', args: [{ mode: 'packet', L: 8000, P: 1000, H: 0, R: 1000000, hops: 3 }], expect: { total: 0.01 } }, label: 'AI-generated practice' },
    { id: 'p41', type: 'mcq', difficulty: 'H', q: 'The same message as 2000-bit packets takes:', options: ['8 ms', '10 ms', '12 ms', '24 ms'], answer: 2, explain: '4 packets of 2 ms: (3 + 4 − 1) × 2 ms = 12 ms. Smaller packets pipeline better.', engine: { fn: 'switchDelay', args: [{ mode: 'packet', L: 8000, P: 2000, H: 0, R: 1000000, hops: 3 }], expect: { total: 0.012 } }, label: 'AI-generated practice' },
    { id: 'p42', type: 'mcq', difficulty: 'M', q: 'With message switching, an 8000-bit message over 3 links of 1 Mbps takes:', options: ['8 ms', '10 ms', '16 ms', '24 ms'], answer: 3, explain: '3 × 8 ms, because each node waits for the whole message.', engine: { fn: 'switchDelay', args: [{ mode: 'message', L: 8000, R: 1000000, hops: 3 }], expect: { total: 0.024 } }, label: 'AI-generated practice' },
    { id: 'p43', type: 'mcq', difficulty: 'E', q: 'The internet’s IP uses:', options: ['circuit switching', 'message switching', 'datagram packet switching', 'virtual circuits only'], answer: 2, explain: 'Each IP packet is routed independently.', label: 'AI-generated practice' }
  ],
  flashcards: [
    { q: 'Five components of data communication?', a: 'Message, sender, receiver, transmission medium, protocol.' },
    { q: 'Relation between frequency and period?', a: 'f = 1 / T.' },
    { q: 'Bit rate versus baud rate?', a: 'Bits per second versus signal elements per second; S = N / log₂ L.' },
    { q: 'What does +3 dB mean?', a: 'About double the power.' },
    { q: 'Nyquist bit rate?', a: 'C = 2B log₂ L for a noiseless channel.' },
    { q: 'Shannon capacity?', a: 'C = B log₂(1 + SNR) for a noisy channel.' },
    { q: 'Transmission versus propagation delay?', a: 'L / R (pushing the bits out) versus d / s (travel time).' },
    { q: 'NRZ-I rule?', a: '1 inverts the level; 0 keeps it.' },
    { q: 'Why is Manchester self-clocking?', a: 'Every bit has a transition in the middle.' },
    { q: 'AMI rule?', a: '0 is zero voltage; 1s alternate between + and −.' },
    { q: 'Purpose of 4B/5B?', a: 'Avoid long runs of 0s for synchronisation, at 25 % overhead.' },
    { q: 'Sampling theorem?', a: 'Sample at least twice the highest frequency.' },
    { q: 'PCM bit rate?', a: 'Sampling rate × bits per sample.' },
    { q: 'SQNR per bit?', a: 'About 6 dB per bit: 6.02n + 1.76.' },
    { q: 'QAM changes what?', a: 'Amplitude and phase together.' },
    { q: 'FDM total bandwidth?', a: 'n × channel bandwidth + (n − 1) × guard band.' },
    { q: 'T-1 and E-1 rates?', a: '1.544 Mbps (24 channels) and 2.048 Mbps (32 slots).' },
    { q: 'How does fibre guide light?', a: 'Total internal reflection at the core–cladding boundary.' },
    { q: 'Packet switching delay?', a: '(hops + packets − 1) × packet time + hops × propagation.' }
  ]
});
})();
