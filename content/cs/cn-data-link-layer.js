/* FULL CHAPTER — The data link layer: services, sublayers and MAC addresses; framing with character count, byte
   stuffing and bit stuffing; single-bit and burst errors, redundancy and Hamming distance; parity (single and
   two-dimensional); the checksum; the cyclic redundancy check (CRC); Hamming code for single-error correction; flow
   control and link efficiency; stop-and-wait ARQ; Go-Back-N and selective repeat with window sizes; ALOHA; CSMA,
   CSMA/CD, binary exponential back-off and the Ethernet frame; CSMA/CA, Wi-Fi, controlled access, channelization and
   link-layer devices.
   Covers syllabus chapter CN.3 (STET Paper II and BPSC TRE CS units on computer networks: data link layer — framing,
   error detection and correction, flow control, MAC protocols, Ethernet and Wi-Fi).
   Written for Bihar Exam Academy 2027 (original explanations). Worked examples with an `engine` spec are recomputed by
   tests/tests.html ("Data link layer chapter") with app/js/engines.js. Practice questions are AI-generated
   (labelled). */
(function () {
var S = 'font-family:var(--sans)';
function t(x, y, s, o) { o = o || {}; return '<text x="' + x + '" y="' + y + '" font-size="' + (o.size || 13) + '"' + (o.anchor ? ' text-anchor="' + o.anchor + '"' : '') + (o.bold ? ' font-weight="700"' : '') + (o.mono ? ' font-family="var(--mono)"' : '') + ' fill="' + (o.fill || 'var(--ink)') + '">' + s + '</text>'; }
function rect(x, y, w, h, fill, rx, stroke) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (rx == null ? 4 : rx) + '" fill="' + fill + '" stroke="' + (stroke || 'var(--line)') + '"/>'; }
function arrow(x1, y1, x2, y2, col, dash) { col = col || 'var(--ink2)'; var a = Math.atan2(y2 - y1, x2 - x1), h = 9;
  return '<path d="M' + x1 + ',' + y1 + ' L' + x2 + ',' + y2 + '" stroke="' + col + '" stroke-width="1.6" fill="none"' + (dash ? ' stroke-dasharray="5 4"' : '') + '/>' +
    '<path d="M' + x2 + ',' + y2 + ' L' + (x2 - h * Math.cos(a - 0.4)).toFixed(1) + ',' + (y2 - h * Math.sin(a - 0.4)).toFixed(1) + ' L' + (x2 - h * Math.cos(a + 0.4)).toFixed(1) + ',' + (y2 - h * Math.sin(a + 0.4)).toFixed(1) + ' Z" fill="' + col + '"/>'; }
var HI = 'var(--accent-soft, #fde8c8)';
function bits(x, y, s, mark, w) { w = w || 18; var o = ''; for (var i = 0; i < s.length; i++) o += rect(x + i * w, y, w, 24, mark && mark.indexOf(i) >= 0 ? HI : 'var(--surface)', 0, 'var(--ink2)') + t(x + i * w + w / 2, y + 17, s[i], { anchor: 'middle', mono: true, size: 12 }); return o; }

/* 1. Bit stuffing */
var stuffSvg = (function () {
  var o = '<svg viewBox="0 0 680 230" role="img" aria-label="Bit stuffing. The data 011011111111111111110010 contains long runs of 1s. After every five consecutive 1s the sender inserts a 0, giving 011011111011111011111010010 with three stuffed zeros highlighted. The frame is then placed between two flags 01111110. The receiver removes every 0 that follows five 1s." style="' + S + '">';
  o += t(340, 22, 'Bit stuffing: a 0 after every five 1s, so the data never looks like the flag 01111110', { anchor: 'middle', bold: true, size: 13 });
  o += t(20, 56, 'data', { size: 12, fill: 'var(--ink2)' }) + bits(90, 40, '011011111111111111110010', [], 22);
  o += t(20, 106, 'sent', { size: 12, fill: 'var(--ink2)' }) + bits(90, 90, '011011111011111011111010010', [9, 15, 21], 21);
  o += t(340, 140, 'highlighted 0s are stuffed bits (three of them)', { anchor: 'middle', size: 12, fill: 'var(--ink2)' });
  o += rect(40, 160, 110, 30, HI, 4, 'var(--ink)') + t(95, 180, '01111110', { anchor: 'middle', mono: true, size: 12 });
  o += rect(150, 160, 380, 30, 'var(--surface2)', 4, 'var(--ink)') + t(340, 180, 'stuffed data (may now hold any pattern)', { anchor: 'middle', size: 12 });
  o += rect(530, 160, 110, 30, HI, 4, 'var(--ink)') + t(585, 180, '01111110', { anchor: 'middle', mono: true, size: 12 });
  o += t(95, 210, 'flag', { anchor: 'middle', size: 11, fill: 'var(--ink2)' }) + t(585, 210, 'flag', { anchor: 'middle', size: 11, fill: 'var(--ink2)' });
  return o + '</svg>';
})();

/* 2. Two-dimensional parity */
var par2Svg = (function () {
  var o = '<svg viewBox="0 0 680 250" role="img" aria-label="Two-dimensional even parity. Four 7-bit data rows each get a row parity bit, and a parity row is added at the bottom with one bit for each column. If one bit flips, exactly one row check and one column check fail, and their crossing point is the wrong bit." style="' + S + '">';
  o += t(340, 22, 'Two-dimensional (even) parity', { anchor: 'middle', bold: true, size: 14 });
  var rows = ['1100111', '1011101', '0111001', '0101001'], rp = ['1', '1', '0', '1'], pr = '01010101';
  rows.forEach(function (r, i) { o += bits(60, 40 + i * 30, r, [], 24) + rect(60 + 7 * 24 + 6, 40 + i * 30, 24, 24, HI, 0, 'var(--ink)') + t(60 + 7 * 24 + 18, 57 + i * 30, rp[i], { anchor: 'middle', mono: true, size: 12, bold: true }); });
  for (var c = 0; c < 8; c++) o += rect(60 + c * 24 + (c === 7 ? 6 : 0), 170, 24, 24, HI, 0, 'var(--ink)') + t(72 + c * 24 + (c === 7 ? 6 : 0), 187, pr[c], { anchor: 'middle', mono: true, size: 12, bold: true });
  o += t(60, 215, 'row parity on the right, parity row at the bottom', { size: 11, fill: 'var(--ink2)' });
  o += t(330, 60, 'Sent row by row:', { size: 12, bold: true });
  o += t(330, 80, '11001111 10111011 01110010', { size: 12, mono: true }) + t(330, 98, '01010011 01010101', { size: 12, mono: true });
  o += t(330, 130, 'One bit flips → one row and one column', { size: 12 }) + t(330, 148, 'fail; they cross at the bad bit, so it', { size: 12 }) + t(330, 166, 'can be corrected.', { size: 12 });
  o += t(330, 196, 'Two flips in one row → only columns fail:', { size: 12 }) + t(330, 214, 'detected, but not located.', { size: 12 });
  return o + '</svg>';
})();

/* 3. CRC at sender and receiver */
var crcSvg = (function () {
  var o = '<svg viewBox="0 0 680 240" role="img" aria-label="CRC. The sender appends r zeros to the data, where r is the degree of the generator, divides by the generator using modulo-2 (XOR) division, and replaces the zeros with the r-bit remainder. The receiver divides the whole received codeword by the same generator: remainder zero means accept, non-zero means an error was detected." style="' + S + '">';
  o += t(340, 22, 'CRC: data 1101011011, generator 10011 (x⁴ + x + 1, r = 4)', { anchor: 'middle', bold: true, size: 14 });
  o += rect(20, 50, 300, 170, 'var(--surface)', 8, 'var(--ink)') + t(170, 72, 'Sender', { anchor: 'middle', bold: true });
  o += t(35, 100, '1. append 4 zeros:', { size: 12 }) + t(35, 118, '11010110110000', { size: 12, mono: true });
  o += t(35, 144, '2. divide by 10011 with XOR:', { size: 12 }) + t(35, 162, 'remainder 1110', { size: 12, mono: true, bold: true });
  o += t(35, 188, '3. send data + remainder:', { size: 12 }) + t(35, 206, '1101011011 1110', { size: 12, mono: true });
  o += arrow(320, 135, 360, 135, 'var(--ink)') + t(340, 125, 'link', { anchor: 'middle', size: 11, fill: 'var(--ink2)' });
  o += rect(360, 50, 300, 170, 'var(--surface)', 8, 'var(--ink)') + t(510, 72, 'Receiver', { anchor: 'middle', bold: true });
  o += t(375, 100, '1. divide all 14 bits by 10011', { size: 12 });
  o += rect(375, 115, 130, 40, 'var(--surface2)', 4) + t(440, 132, 'remainder 0000', { anchor: 'middle', size: 12 }) + t(440, 148, 'accept', { anchor: 'middle', size: 12, bold: true });
  o += rect(515, 115, 130, 40, HI, 4) + t(580, 132, 'remainder ≠ 0', { anchor: 'middle', size: 12 }) + t(580, 148, 'error: discard', { anchor: 'middle', size: 12, bold: true });
  o += t(375, 185, 'Modulo-2: subtract = add = XOR,', { size: 12 }) + t(375, 203, 'no carries and no borrows.', { size: 12 });
  return o + '</svg>';
})();

/* 4. Stop-and-wait timeline */
var swSvg = (function () {
  var o = '<svg viewBox="0 0 680 290" role="img" aria-label="Stop-and-wait ARQ timeline. The sender sends frame 0 and waits; the receiver returns ACK 1. Frame 1 is lost, so the sender timer runs out and it sends frame 1 again, which is acknowledged with ACK 0. One frame occupies the link for the transmission time Tt, and the sender then waits about two propagation times for the acknowledgement." style="' + S + '">';
  o += t(340, 22, 'Stop-and-wait ARQ: send one frame, wait for its ACK', { anchor: 'middle', bold: true, size: 14 });
  o += t(140, 46, 'Sender', { anchor: 'middle', bold: true }) + t(520, 46, 'Receiver', { anchor: 'middle', bold: true });
  o += '<path d="M140,55 V280 M520,55 V280" stroke="var(--ink)" stroke-width="2"/>';
  o += arrow(140, 65, 520, 95, 'var(--ink)') + t(330, 70, 'frame 0', { anchor: 'middle', size: 12 });
  o += arrow(520, 100, 140, 130, 'var(--ink2)') + t(330, 128, 'ACK 1', { anchor: 'middle', size: 12 });
  o += '<path d="M140,140 L330,155" stroke="var(--ink)" stroke-width="1.6"/>' + t(338, 162, '✗ lost', { size: 12, bold: true }) + t(220, 134, 'frame 1', { anchor: 'middle', size: 12 });
  o += '<path d="M140,140 V215" stroke="var(--ink2)" stroke-width="6" opacity="0.35"/>' + t(130, 180, 'timer', { anchor: 'end', size: 11, fill: 'var(--ink2)' }) + t(130, 194, 'runs out', { anchor: 'end', size: 11, fill: 'var(--ink2)' });
  o += arrow(140, 215, 520, 245, 'var(--ink)') + t(330, 222, 'frame 1 again', { anchor: 'middle', size: 12 });
  o += arrow(520, 250, 140, 278, 'var(--ink2)') + t(330, 278, 'ACK 0', { anchor: 'middle', size: 12 });
  o += t(560, 80, 'one cycle =', { size: 11, fill: 'var(--ink2)' }) + t(560, 96, 'Tt + 2Tp', { size: 12, mono: true }) + t(560, 112, '(ACK time ≈ 0)', { size: 11, fill: 'var(--ink2)' });
  o += t(560, 200, 'sequence numbers', { size: 11, fill: 'var(--ink2)' }) + t(560, 216, '0 and 1 stop', { size: 11, fill: 'var(--ink2)' }) + t(560, 232, 'duplicates', { size: 11, fill: 'var(--ink2)' });
  return o + '</svg>';
})();

/* 5. Go-Back-N and selective repeat */
var gbnSvg = (function () {
  var o = '<svg viewBox="0 0 680 230" role="img" aria-label="Go-Back-N and selective repeat when frame 2 is lost with a window of 5. In Go-Back-N the receiver discards frames 3 to 6, so the sender resends 2, 3, 4, 5 and 6. In selective repeat the receiver buffers 3 to 6 and only frame 2 is resent." style="' + S + '">';
  o += t(340, 22, 'Frame 2 lost, window 5: what is sent again?', { anchor: 'middle', bold: true, size: 14 });
  function row(y, label, sent, lost, again, note) {
    var q = t(20, y + 17, label, { size: 12, bold: true });
    for (var i = 0; i < sent.length; i++) q += rect(140 + i * 40, y, 36, 24, sent[i] === lost ? HI : 'var(--surface)', 3, 'var(--ink2)') + t(158 + i * 40, y + 17, sent[i] === lost ? '✗' + sent[i] : String(sent[i]), { anchor: 'middle', mono: true, size: 12 });
    q += t(140, y + 46, 'resend:', { size: 12 });
    for (var j = 0; j < again.length; j++) q += rect(200 + j * 40, y + 32, 36, 24, 'var(--surface2)', 3, 'var(--ink)') + t(218 + j * 40, y + 49, String(again[j]), { anchor: 'middle', mono: true, size: 12, bold: true });
    q += t(430, y + 17, note[0], { size: 12 }) + t(430, y + 35, note[1], { size: 12 });
    return q;
  }
  o += row(45, 'Go-Back-N', [0, 1, 2, 3, 4, 5, 6], 2, [2, 3, 4, 5, 6], ['receiver window 1: frames 3–6', 'arrive out of order and are discarded']);
  o += row(135, 'Selective repeat', [0, 1, 2, 3, 4, 5, 6], 2, [2], ['receiver buffers 3–6 and', 'asks only for frame 2']);
  return o + '</svg>';
})();

/* 6. ALOHA throughput curves */
var alohaSvg = (function () {
  var o = '<svg viewBox="0 0 620 285" role="img" aria-label="Throughput S against offered load G. Pure ALOHA follows S = G e to the power minus 2G, peaking at 0.184 when G is 0.5. Slotted ALOHA follows S = G e to the power minus G, peaking at 0.368 when G is 1." style="' + S + '">';
  o += t(310, 22, 'ALOHA throughput S against load G', { anchor: 'middle', bold: true, size: 14 });
  var X0 = 70, Y0 = 230, sx = 150, sy = 450;
  o += arrow(X0, Y0, X0, 40, 'var(--ink)') + arrow(X0, Y0, 560, Y0, 'var(--ink)');
  o += t(560, Y0 + 38, 'G (frames per frame time)', { anchor: 'end', size: 12 }) + t(X0 - 8, 50, 'S', { anchor: 'end', size: 13, bold: true });
  [0.5, 1, 2, 3].forEach(function (g) { o += t(X0 + g * sx, Y0 + 16, String(g), { anchor: 'middle', size: 11, fill: 'var(--ink2)' }); });
  [0.184, 0.368].forEach(function (s) { o += t(X0 - 6, Y0 - s * sy + 4, s.toFixed(3), { anchor: 'end', size: 11, fill: 'var(--ink2)' }) + '<path d="M' + X0 + ',' + (Y0 - s * sy).toFixed(1) + ' H' + (X0 + (s > 0.3 ? 1 : 0.5) * sx) + '" stroke="var(--ink2)" stroke-dasharray="4 4"/>'; });
  function curve(f) { var d = ''; for (var g = 0; g <= 3.2001; g += 0.05) d += (g ? ' L' : 'M') + (X0 + g * sx).toFixed(1) + ',' + (Y0 - f(g) * sy).toFixed(1); return d; }
  o += '<path d="' + curve(function (g) { return g * Math.exp(-g); }) + '" stroke="var(--ink)" stroke-width="2.5" fill="none"/>';
  o += '<path d="' + curve(function (g) { return g * Math.exp(-2 * g); }) + '" stroke="var(--ink2)" stroke-width="2.5" fill="none" stroke-dasharray="7 4"/>';
  o += t(X0 + 1.6 * sx, Y0 - 0.33 * sy, 'slotted: S = G·e^(−G)', { size: 12, bold: true }) + t(X0 + 1.2 * sx, Y0 - 0.17 * sy, 'pure: S = G·e^(−2G)', { size: 12 });
  return o + '</svg>';
})();

/* 7. Ethernet frame and CSMA/CD */
var ethSvg = (function () {
  var o = '<svg viewBox="0 0 680 230" role="img" aria-label="The Ethernet (IEEE 802.3) frame: preamble 7 bytes, start frame delimiter 1 byte, destination address 6 bytes, source address 6 bytes, type or length 2 bytes, data and padding 46 to 1500 bytes, and CRC 4 bytes. Without the preamble and delimiter the frame is 64 to 1518 bytes. The minimum of 64 bytes, 512 bits, lasts 51.2 microseconds at 10 Mbps, one round trip of the largest classic network, so a sender is still sending when it hears a collision." style="' + S + '">';
  o += t(340, 22, 'Ethernet (IEEE 802.3) frame', { anchor: 'middle', bold: true, size: 14 });
  var f = [['Preamble', '7', 80], ['SFD', '1', 44], ['Destination', '6', 92], ['Source', '6', 82], ['Type', '2', 52], ['Data + pad', '46–1500', 180], ['CRC', '4', 60]], x = 30;
  f.forEach(function (p, i) { o += rect(x, 45, p[2], 44, i < 2 ? 'var(--surface2)' : i === 5 ? 'var(--surface)' : HI, 0, 'var(--ink)') + t(x + p[2] / 2, 64, p[0], { anchor: 'middle', size: 11, bold: true }) + t(x + p[2] / 2, 81, p[1] + ' B', { anchor: 'middle', size: 11 }); x += p[2]; });
  o += '<path d="M154,100 H620" stroke="var(--ink2)"/><path d="M154,95 V105 M620,95 V105" stroke="var(--ink2)"/>' + t(387, 118, 'frame: 64 to 1518 bytes (the CRC covers addresses, type and data)', { anchor: 'middle', size: 12 });
  o += t(30, 152, 'Minimum 64 B = 512 bits = 51.2 μs at 10 Mbps = one slot time (a round trip on the largest classic LAN).', { size: 12 });
  o += t(30, 176, 'CSMA/CD rule: Tt ≥ 2 × Tp, so minimum frame = 2 × Tp × bandwidth.', { size: 12, bold: true });
  o += t(30, 200, 'After the n-th collision, wait k slot times, k chosen at random from 0 … 2ⁿ − 1 (n up to 10; give up after 16 tries).', { size: 12 });
  return o + '</svg>';
})();

BEA.reg.lesson({
  id: 'cs-cn-data-link-layer', kind: 'full', exams: ['STET', 'TRE'], estMinutes: 450,
  title: 'The Data Link Layer: Framing, Error Detection and Correction, Flow Control, ARQ and Medium Access (ALOHA, CSMA/CD, Ethernet, Wi-Fi)',
  sources: [
    { label: 'Standard textbooks this chapter is aligned with (concepts, not copied text): Behrouz A. Forouzan, Data Communications and Networking (data link layer: error detection and correction, data link control, media access control, wired and wireless LANs); Andrew S. Tanenbaum & David J. Wetherall, Computer Networks (the data link layer; the medium access control sublayer); William Stallings, Data and Computer Communications.' },
    { label: 'Standard facts named in this chapter: HDLC flag 01111110 and bit stuffing; the IEEE 802 family (802.3 Ethernet, 802.11 wireless LAN, 802.15.1 Bluetooth, 802.16 WiMAX); the classic Ethernet frame (preamble, start frame delimiter, 6-byte addresses, 46–1500 data bytes, 4-byte CRC; 64-byte minimum) and binary exponential back-off; ALOHA (University of Hawaii, 1971) with maximum throughputs 1/(2e) and 1/e. The numbers are recomputed by the engine, not copied.' },
    { label: 'Syllabus: STET Computer Science (Paper II) and BPSC TRE Computer Science units on computer networks, and the project’s chapter list CN.3 “Data link layer” (framing; error detection with parity, checksum and CRC, and correction; flow control with stop-and-wait, sliding window, Go-Back-N and selective repeat; MAC protocols ALOHA, CSMA/CD and CSMA/CA; Ethernet and Wi-Fi). See docs/OFFICIAL_SYLLABUS_REGISTER.md.' },
    { label: 'Calculation engine: app/js/engines.js (E.bitStuff, E.bitUnstuff, E.byteStuff, E.hammingDistance, E.parity, E.parity2D, E.parity2DCheck, E.checksum, E.checksumCheck, E.polyBits, E.crc, E.crcCheck, E.hammingEncode, E.hammingDecode, E.linkEfficiency, E.windowSizes, E.seqBits, E.arqResend, E.aloha, E.alohaFrames, E.slottedSuccess, E.csmacdFrame, E.backoff). Every engine-tagged example is recomputed by tests/tests.html → “Data link layer chapter”.' }
  ],
  verifiedNote: 'Original explanations written for this platform. Every stuffed frame, Hamming distance, parity bit, checksum, CRC remainder, Hamming codeword, delay, efficiency, window size, retransmission list, ALOHA throughput, minimum frame size and back-off range in the worked examples is recomputed by the platform’s own engines. No verified previous-year question on this topic is available in this project’s sources, so none is shown as a PYQ; the practice set is AI-generated and labelled.',
  intro: {
    about: 'The physical layer only moves raw bits, and bits can arrive damaged. The data link layer turns that unreliable bit pipe into a link between two neighbouring machines that carries whole frames, notices (and sometimes fixes) errors, stops a fast sender from flooding a slow receiver, and decides who may use a shared cable or radio channel. This chapter covers each of those jobs: framing, error detection (parity, checksum, CRC) and correction (Hamming code), flow and error control (stop-and-wait, Go-Back-N, selective repeat), and medium access (ALOHA, CSMA/CD with Ethernet, CSMA/CA with Wi-Fi).',
    why: 'Data link questions are among the most predictable numericals in networking: the CRC remainder and transmitted frame, the bit-stuffed output, the checksum of some words, the parity bit, how many errors a code can detect or correct, the stop-and-wait efficiency, Go-Back-N and selective-repeat window sizes, ALOHA throughput and the CSMA/CD minimum frame size. Each has a short, fixed method, shown here step by step.',
    outcomes: ['List the services of the data link layer and its LLC and MAC sublayers', 'Frame data with character count, byte stuffing and bit stuffing', 'Use Hamming distance to say how many errors a code detects or corrects', 'Compute single and two-dimensional parity, a checksum and a CRC', 'Encode and correct with a Hamming code', 'Find transmission and propagation delay and link efficiency', 'Explain stop-and-wait, Go-Back-N and selective repeat, with window sizes', 'Compute pure and slotted ALOHA throughput', 'Find the CSMA/CD minimum frame size and back-off range; read an Ethernet frame', 'Explain CSMA/CA, controlled access and channelization'],
    prereq: ['Network models and devices (CN.1, CN.2)', 'Binary numbers and XOR (DL.1, DL.3)']
  },
  topics: [
  { id: 'c1', title: '1. What the data link layer does', level: 1, blocks: [
    { t: 'p', text: 'The data link layer (layer 2 of the OSI model) gives **node-to-node** (hop-to-hop) delivery: it moves a frame from one machine to the **next** machine on the same link, such as from your laptop to the Wi-Fi access point, or from one router to the next. The network layer above it handles the end-to-end journey across many links; the physical layer below it only sends bits.' },
    { t: 'table', title: 'Services of the data link layer', head: ['Service', 'What it means'], rows: [['Framing', 'divide the bit stream into frames with a clear start and end'], ['Physical (MAC) addressing', 'put the sender’s and next receiver’s hardware addresses in a header'], ['Error control', 'detect damaged or lost frames, and retransmit or correct them'], ['Flow control', 'stop a fast sender from overrunning a slow receiver'], ['Access control', 'decide which device may use a shared medium at a given moment']] },
    { t: 'p', text: 'IEEE splits the layer into two **sublayers**. The **logical link control (LLC)** sublayer (IEEE 802.2) talks to the network layer and handles flow and error control. The **medium access control (MAC)** sublayer talks to the physical medium, handles addressing and decides who may transmit; each LAN type (802.3 Ethernet, 802.11 Wi-Fi) has its own MAC.' },
    { t: 'p', text: 'A **MAC address** (also called a physical, hardware or Ethernet address) is **48 bits**, written as six pairs of hexadecimal digits such as 4A:30:10:21:10:1A. The first 24 bits identify the manufacturer (the OUI); the rest are set by that manufacturer. The least significant bit of the **first byte** shows the kind of address: 0 for **unicast** (one device), 1 for **multicast** (a group). The address FF:FF:FF:FF:FF:FF (all 1s) is the **broadcast** address.' },
    { t: 'example', n: '1.1', level: 1, title: 'Unicast, multicast or broadcast?',
      problem: 'Classify 4A:30:10:21:10:1A, 47:20:1B:2E:08:EE and FF:FF:FF:FF:FF:FF.',
      steps: ['Look at the second hex digit of the first byte; it holds the last bit.', '4A: A = 1010 → last bit 0 → unicast.', '47: 7 = 0111 → last bit 1 → multicast.', 'All Fs → broadcast (a special multicast to everyone).'],
      answer: 'Unicast, multicast, broadcast', verify: 'An even first byte means unicast; an odd one means multicast ✓.' },
    { t: 'example', n: '1.2', level: 1, title: 'How many MAC addresses?',
      problem: 'How many different MAC addresses exist, and how many can one manufacturer (one OUI) assign?',
      steps: ['48 bits → 2⁴⁸ ≈ 2.8 × 10¹⁴ addresses.', 'An OUI fixes 24 bits, leaving 24 → 2²⁴ = 16,777,216 addresses per OUI.'],
      answer: '2⁴⁸ in all; 2²⁴ per manufacturer block', verify: '24 + 24 = 48 ✓.' },
    { t: 'hinglish', text: 'Data link layer ek link ke do padosi machines ke beech frame pahunchata hai (hop-to-hop). Iske kaam: framing, MAC addressing, error control, flow control aur access control. Do sublayer: LLC (upar wala) aur MAC (neeche wala). MAC address 48-bit hota hai; pehle byte ka aakhri bit 0 = unicast, 1 = multicast; FF:FF:FF:FF:FF:FF = broadcast.' },
    { t: 'check', id: 'c1c', q: { type: 'mcq', q: 'The data unit of the data link layer is the:', options: ['bit', 'frame', 'packet', 'segment'], answer: 1, explain: 'Layer 2 sends frames.' } }
  ] },
  { id: 'c2', title: '2. Framing: character count, byte stuffing and bit stuffing', level: 2, blocks: [
    { t: 'p', text: 'The receiver must know where each frame starts and ends. Frames can be **fixed size** (as in ATM cells, where the size itself is the boundary) or **variable size**, which needs a marker. There are three classic methods for variable-size frames.' },
    { t: 'table', title: 'Framing methods', head: ['Method', 'How it marks the frame', 'Weakness or fix'], rows: [['Character (byte) count', 'a header field gives the number of bytes in the frame', 'if the count is damaged, the receiver loses track of every later frame'], ['Byte stuffing (character-oriented)', 'a special FLAG byte at each end; an ESC byte is stuffed before any FLAG or ESC inside the data', 'adds bytes; tied to 8-bit characters (used by PPP)'], ['Bit stuffing (bit-oriented)', 'the flag 01111110 at each end; a 0 is stuffed after every five consecutive 1s of data', 'adds bits only; used by HDLC']] },
    { t: 'svg', title: 'Bit stuffing', svg: stuffSvg, caption: 'Six 1s in a row can then appear only in a flag. The receiver deletes the 0 that follows any five 1s.' },
    { t: 'steps', title: 'Method: bit stuffing and unstuffing', items: ['Scan the data from left to right, counting consecutive 1s.', 'When the count reaches five, write a 0 after them and restart the count (any 0 also resets the count).', 'Add the flag 01111110 at both ends.', 'Receiver: after five 1s, if the next bit is 0, delete it; if it is 1, that is a flag (or an error).'] },
    { t: 'example', n: '2.1', level: 2, title: 'Stuff a bit stream',
      engine: { fn: 'bitStuff', args: ['011011111111111111110010'], expect: { stuffed: '011011111011111011111010010', inserted: 3 } },
      problem: 'Apply bit stuffing to 011011111111111111110010.',
      steps: ['011 then 0 then five 1s (11111) → write 11111 then stuff 0.', 'The next five 1s → stuff another 0; the next five → another 0.', 'The remaining 1 then 0010 follow unchanged.', 'Result: 011011111 0 11111 0 11111 0 10010 = 011011111011111011111010010.'],
      answer: '011011111011111011111010010 (3 stuffed bits)', verify: '24 bits in, 27 bits out ✓.' },
    { t: 'example', n: '2.2', level: 2, title: 'Unstuff at the receiver',
      engine: { fn: 'bitUnstuff', args: ['011011111011111011111010010'], expect: { data: '011011111111111111110010', removed: 3 } },
      problem: 'The receiver gets 011011111011111011111010010 between two flags. Recover the data.',
      steps: ['Delete each 0 that comes right after five 1s.', 'Three such 0s are removed.'],
      answer: '011011111111111111110010', verify: 'Matches the original of Example 2.1 ✓.' },
    { t: 'example', n: '2.3', level: 1, title: 'Stuff a flag-like pattern',
      engine: { fn: 'bitStuff', args: ['01111110'], expect: { stuffed: '011111010' } },
      problem: 'The data itself is 01111110, the same as the flag. What is sent inside the frame?',
      steps: ['0, then five 1s → stuff a 0 after them.', 'Then the sixth 1 and the final 0.', 'Result: 011111 0 10 = 011111010.'],
      answer: '011111010', verify: 'It no longer contains six 1s in a row, so it cannot be mistaken for a flag ✓.' },
    { t: 'example', n: '2.4', level: 1, title: 'Byte stuffing',
      engine: { fn: 'byteStuff', args: ['A FLAG B ESC C'], expect: { stuffed: 'A ESC FLAG B ESC ESC C', framed: 'FLAG A ESC FLAG B ESC ESC C FLAG' } },
      problem: 'The data bytes are A, FLAG, B, ESC, C. Show the frame after byte stuffing.',
      steps: ['Put ESC before the FLAG inside the data.', 'Put ESC before the ESC inside the data.', 'Add a FLAG at each end.'],
      answer: 'FLAG A ESC FLAG B ESC ESC C FLAG', verify: 'The receiver drops each ESC and keeps the byte after it ✓.' },
    { t: 'hinglish', text: 'Framing batata hai frame kahan shuru aur kahan khatam. Byte stuffing mein data ke andar ke har FLAG ya ESC se pehle ESC lagate hain. Bit stuffing mein flag 01111110 hai; data mein lagataar paanch 1 ke baad ek 0 ghusa do. Receiver paanch 1 ke baad wala 0 hata deta hai.' },
    { t: 'check', id: 'c2c', q: { type: 'mcq', q: 'In bit stuffing, a 0 is inserted after:', options: ['four 1s', 'five consecutive 1s', 'six 1s', 'every flag'], answer: 1, explain: 'Then six 1s never appear in the data.' } }
  ] },
  { id: 'c3', title: '3. Errors, redundancy and Hamming distance', level: 2, blocks: [
    { t: 'p', text: 'Noise can flip bits in transit. A **single-bit error** changes one bit of a data unit. A **burst error** changes two or more bits; the **length of the burst** is counted from the first wrong bit to the last wrong bit, even if some bits in between are correct. Burst errors are far more common, because noise usually lasts longer than one bit time.' },
    { t: 'formula', name: 'Bits hit by noise', html: 'bits affected = noise duration × data rate', vars: [['data rate', 'bits per second']] },
    { t: 'example', n: '3.1', level: 1, title: 'How long is a burst?',
      problem: 'Noise lasts 1/100 second. How many bits can it damage at 1 kbps and at 1 Mbps?',
      steps: ['1 kbps: 0.01 × 1000 = 10 bits.', '1 Mbps: 0.01 × 1,000,000 = 10,000 bits.'],
      answer: '10 bits; 10,000 bits', verify: 'Faster links suffer longer bursts from the same noise ✓.' },
    { t: 'p', text: 'To find errors we add **redundant bits**. **Detection** only says “something is wrong” (then the frame is resent); **correction** also finds which bits are wrong and fixes them, which needs many more redundant bits. Correction is used where resending is costly, such as on long satellite links or in memory chips.' },
    { t: 'p', text: 'The **Hamming distance** d(x, y) between two codewords of the same length is the number of positions in which they differ (the number of 1s in x XOR y). The **minimum Hamming distance** dmin of a code is the smallest distance between any two of its codewords, and it decides how strong the code is.' },
    { t: 'formula', name: 'Detection and correction power', html: 'detect up to s errors needs d<sub>min</sub> ≥ s + 1; &nbsp; correct up to t errors needs d<sub>min</sub> ≥ 2t + 1', vars: [['so', 'a code detects d<sub>min</sub> − 1 errors and corrects ⌊(d<sub>min</sub> − 1)/2⌋']] },
    { t: 'example', n: '3.2', level: 1, title: 'Distance of two words',
      engine: { fn: 'hammingDistance', args: ['10101 11110'], expect: { distance: 3 } },
      problem: 'Find the Hamming distance between 10101 and 11110.',
      steps: ['XOR: 10101 ⊕ 11110 = 01011.', 'Count the 1s: 3.'],
      answer: '3', verify: 'They differ at positions 2, 4 and 5 ✓.' },
    { t: 'example', n: '3.3', level: 2, title: 'Power of a code',
      engine: { fn: 'hammingDistance', args: ['00000 01011 10101 11110'], expect: { dmin: 3, detect: 2, correct: 1 } },
      problem: 'A code has the codewords 00000, 01011, 10101 and 11110. Find dmin and how many errors it can detect and correct.',
      steps: ['The six pair distances are 3, 3, 4, 4, 3 and 3.', 'dmin = 3.', 'Detect up to 3 − 1 = 2 errors; correct up to ⌊2 ÷ 2⌋ = 1 error.'],
      answer: 'dmin = 3: detects 2, corrects 1', verify: 'This is exactly the power of the (7, 4) Hamming code in topic 7 ✓.' },
    { t: 'example', n: '3.4', level: 2, title: 'What dmin is needed?',
      engine: { fn: 'hammingDistance', args: ['0000 1111'], expect: { dmin: 4, detect: 3, correct: 1 } },
      problem: 'A code is needed that corrects 1 error and at the same time detects 3. Is dmin = 4 enough? Check with the code {0000, 1111}.',
      steps: ['To detect s = 3 errors, dmin ≥ 4.', 'To correct t = 1 error, dmin ≥ 3.', 'The repetition code 0000/1111 has dmin = 4: detects 3, corrects 1.'],
      answer: 'Yes, dmin = 4', verify: 'Simple parity has dmin = 2: it detects 1 error and corrects none ✓.' },
    { t: 'hinglish', text: 'Single-bit error mein ek bit badalta hai, burst error mein kai; burst ki lambai pehle galat bit se aakhri galat bit tak. Hamming distance = do codewords mein kitni jagah bit alag hain (XOR ke 1s). dmin se: detect = dmin − 1, correct = (dmin − 1)/2 neeche round karke.' },
    { t: 'check', id: 'c3c', q: { type: 'mcq', q: 'To correct 2 errors, the minimum Hamming distance must be at least:', options: ['2', '3', '4', '5'], answer: 3, explain: '2t + 1 = 5.' } }
  ] },
  { id: 'c4', title: '4. Parity: single and two-dimensional', level: 1, blocks: [
    { t: 'p', text: 'A **parity bit** is one extra bit that makes the total number of 1s **even** (even parity) or **odd** (odd parity). The receiver counts the 1s; a wrong count means an error. Simple parity detects **any odd number** of flipped bits, including every single-bit error, but misses any **even** number of flips, because two flips leave the count’s evenness unchanged. Its dmin is 2.' },
    { t: 'example', n: '4.1', level: 1, title: 'Even parity bit',
      engine: { fn: 'parity', args: ['1011001', 'even'], expect: { ones: 4, parityBit: 0, sent: '10110010' } },
      problem: 'Find the even parity bit for 1011001.',
      steps: ['Count the 1s: 1 + 0 + 1 + 1 + 0 + 0 + 1 = 4.', '4 is already even, so the parity bit is 0.', 'Sent: 10110010.'],
      answer: 'Parity bit 0', verify: 'Total 1s in 10110010 = 4 (even) ✓.' },
    { t: 'example', n: '4.2', level: 1, title: 'Odd parity bit',
      engine: { fn: 'parity', args: ['1100101', 'odd'], expect: { parityBit: 1 } },
      problem: 'Find the odd parity bit for 1100101.',
      steps: ['There are four 1s.', 'For an odd total the parity bit must be 1.'],
      answer: '1 (sent 11001011)', verify: 'Five 1s, an odd number ✓.' },
    { t: 'example', n: '4.3', level: 2, title: 'A two-bit error slips through',
      engine: { fn: 'parityCheck', args: ['11100010', 'even'], expect: { error: 0 } },
      problem: 'The even-parity word 10110010 is sent, but bits 2 and 3 flip, so 11100010 arrives. Does the receiver notice?',
      steps: ['Count the 1s in 11100010: 4, which is even.', 'The check passes, so the two errors go undetected.'],
      answer: 'No: parity misses an even number of errors', verify: 'A single flip would have given an odd count and been caught ✓.' },
    { t: 'p', text: '**Two-dimensional parity** arranges the data as a table of rows. Each row gets its own parity bit, and an extra **parity row** gives the parity of each column (including the column of row parities). A single error makes exactly one row and one column fail, and the bit where they cross is the wrong one, so it can even be **corrected**. Most burst errors are detected too, but some patterns of four errors (at the corners of a rectangle) are missed.' },
    { t: 'svg', title: 'Row and column parity', svg: par2Svg, caption: 'The same data as Example 4.4. Each row and each column of the full block has an even number of 1s.' },
    { t: 'example', n: '4.4', level: 2, title: 'Build a 2D parity block',
      engine: { fn: 'parity2D', args: ['1100111 1011101 0111001 0101001'], expect: { rowParity: [1, 1, 0, 1], parityRow: '01010101' } },
      problem: 'Add two-dimensional even parity to the rows 1100111, 1011101, 0111001 and 0101001.',
      steps: ['Row parities: 1100111 has five 1s → 1; 1011101 has five → 1; 0111001 has four → 0; 0101001 has three → 1.', 'Column parities, column by column over the four rows: 0, 1, 0, 1, 0, 1, 0.', 'The last column (the row parities 1, 1, 0, 1) has three 1s → 1.', 'Parity row: 01010101.'],
      answer: 'Rows 11001111, 10111011, 01110010, 01010011 and parity row 01010101', verify: 'Every row and column of the block has an even number of 1s ✓.' },
    { t: 'example', n: '4.5', level: 3, title: 'Locate a single error',
      engine: { fn: 'parity2DCheck', args: ['11001111 10101011 01110010 01010011 01010101'], expect: { errorAt: [2, 4] } },
      problem: 'The block of Example 4.4 arrives as 11001111, 10101011, 01110010, 01010011, 01010101. Find and fix the error.',
      steps: ['Row 2 (10101011) has five 1s: fails.', 'Column 4 has an odd count: fails; every other row and column passes.', 'The error is at row 2, column 4: flip it back to get 10111011.'],
      answer: 'Row 2, column 4', verify: 'After the fix every check passes ✓.' },
    { t: 'hinglish', text: 'Parity bit 1s ki ginti ko even (ya odd) banata hai. Yeh har single-bit error pakad leta hai par do (ya koi bhi even sankhya) errors nahi. 2D parity mein har row ka parity bit aur neeche ek parity row; ek error ho to ek row aur ek column fail hote hain aur unke milan par galat bit hota hai, jise theek kiya ja sakta hai.' },
    { t: 'check', id: 'c4c', q: { type: 'mcq', q: 'Simple parity cannot detect:', options: ['any single-bit error', 'an error in three bits', 'an error in two bits', 'an error in the parity bit'], answer: 2, explain: 'Two flips keep the count even.' } }
  ] },
  { id: 'c5', title: '5. The checksum', level: 2, blocks: [
    { t: 'p', text: 'A **checksum** is used mainly by upper layers (IP, TCP and UDP use the 16-bit **Internet checksum**), but it is taught with error detection. The sender splits the data into k-bit words and adds them in **one’s-complement arithmetic**: whenever the sum produces a carry out of the top bit, that carry is **wrapped round** and added to the bottom. The **checksum** is the complement (flip every bit) of the final sum, and it is sent with the data.' },
    { t: 'steps', title: 'Method: one’s-complement checksum', items: ['Write the words with the same number of bits k.', 'Add them one at a time; if a sum needs k + 1 bits, drop the extra 1 and add 1 to the result (wrap-around).', 'Complement the final sum: that is the checksum.', 'Receiver: add all words and the checksum the same way. A sum of all 1s means no error detected; then complementing it gives all 0s.'] },
    { t: 'example', n: '5.1', level: 2, title: 'An 8-bit checksum',
      engine: { fn: 'checksum', args: ['10110011 10101011 01011010 11010101'], expect: { sum: '10001111', checksum: '01110000' } },
      problem: 'Find the checksum of the 8-bit words 10110011, 10101011, 01011010 and 11010101.',
      steps: ['10110011 + 10101011 = 1 01011110 → wrap the carry: 01011110 + 1 = 01011111.', '01011111 + 01011010 = 10111001 (no carry).', '10111001 + 11010101 = 1 10001110 → wrap: 10001111.', 'Checksum = complement of 10001111 = 01110000.'],
      answer: 'Checksum 01110000', verify: 'In decimal: 179 + 171 = 350 → 350 − 256 + 1 = 95; + 90 = 185; + 213 = 398 → 143 = 10001111 ✓.' },
    { t: 'example', n: '5.2', level: 2, title: 'Receiver accepts',
      engine: { fn: 'checksumCheck', args: ['10110011 10101011 01011010 11010101 01110000'], expect: { sum: '11111111', ok: true } },
      problem: 'The receiver gets the four words of Example 5.1 and the checksum 01110000. Check them.',
      steps: ['The four words add to 10001111 (as before).', '10001111 + 01110000 = 11111111.', 'All 1s, so no error is detected.'],
      answer: 'Sum 11111111: accept', verify: 'Complement of the sum = 00000000 ✓.' },
    { t: 'example', n: '5.3', level: 2, title: 'Receiver rejects',
      engine: { fn: 'checksumCheck', args: ['10110011 10101011 01011010 11010111 01110000'], expect: { ok: false } },
      problem: 'One bit of the last data word flips, so 11010111 arrives instead of 11010101. What does the receiver find?',
      steps: ['The data now adds to 10010001 instead of 10001111.', 'Adding the checksum 01110000 gives 1 00000001 → wrap → 00000010.', 'The sum is not all 1s.'],
      answer: 'Error detected', verify: 'The word grew by 2, so the sum is 2 more than all 1s, after wrap-around ✓.' },
    { t: 'example', n: '5.4', level: 3, title: 'A 16-bit Internet checksum',
      engine: { fn: 'checksum', args: ['0110011001100000 0101010101010101 1000111100001100'], expect: { sum: '0100101011000010', checksum: '1011010100111101' } },
      problem: 'Find the 16-bit checksum of 0110011001100000, 0101010101010101 and 1000111100001100.',
      steps: ['First two words: 1011101110110101 (no carry).', 'Add the third: 1 0100101011000001 → wrap → 0100101011000010.', 'Complement: 1011010100111101.'],
      answer: '1011010100111101', verify: 'Sum + checksum = 1111111111111111 ✓.' },
    { t: 'callout', kind: 'warn', text: 'The checksum is weak against some errors: if one word increases by some amount and another decreases by the same amount, or if two words swap places, the sum does not change and the error is missed. CRC is much stronger, which is why the data link layer uses CRC.' },
    { t: 'hinglish', text: 'Checksum mein data ko k-bit words mein todkar one’s complement mein jodte hain: carry aaye to use neeche jod do (wrap-around). Sum ko ulta (complement) karo, wahi checksum. Receiver sab jodta hai; sab 1 aaye to sahi. Words aage-peeche ho jaayein to checksum pakad nahi paata.' },
    { t: 'check', id: 'c5c', q: { type: 'mcq', q: 'At the receiver, an error-free checksum calculation gives a sum of:', options: ['all 0s', 'all 1s', 'the checksum', '1'], answer: 1, explain: 'Data + complement of data = all 1s.' } }
  ] },
  { id: 'c6', title: '6. Cyclic redundancy check (CRC)', level: 2, blocks: [
    { t: 'p', text: 'The **cyclic redundancy check** is the error-detecting code used in Ethernet, Wi-Fi, HDLC and most other links. The bits are treated as the coefficients of a **polynomial** (1011 is x³ + x + 1). Sender and receiver agree on a **generator** polynomial G(x) of degree r (so r + 1 bits). The arithmetic is **modulo 2**: addition and subtraction are both XOR, with no carries or borrows.' },
    { t: 'steps', title: 'Method: CRC at the sender', items: ['Find r = degree of the generator = number of generator bits − 1.', 'Append r zeros to the data.', 'Divide by the generator: under each step, if the leading bit is 1, XOR with the generator; if it is 0, XOR with zeros (just bring the next bit down).', 'The last r bits left are the remainder (the CRC). Replace the appended zeros with it and send.', 'Receiver: divide the whole received word by the same generator; remainder 0 → accept, otherwise → error.'] },
    { t: 'svg', title: 'CRC at both ends', svg: crcSvg, caption: 'The codeword is exactly divisible by the generator, so any non-zero remainder at the receiver shows that bits changed.' },
    { t: 'example', n: '6.1', level: 1, title: 'A short CRC',
      engine: { fn: 'crc', args: ['1101', '1011'], expect: { remainder: '001', codeword: '1101001' } },
      problem: 'Data 1101, generator 1011 (x³ + x + 1). Find the CRC and the frame sent.',
      steps: ['r = 3; dividend 1101000.', '1101 ⊕ 1011 = 0110 → bring down 0 → 1100.', '1100 ⊕ 1011 = 0111 → bring down 0 → 1110.', '1110 ⊕ 1011 = 0101 → bring down 0 → 1010.', '1010 ⊕ 1011 = 0001 → remainder 001.'],
      answer: 'CRC 001; send 1101001', verify: 'Dividing 1101001 by 1011 leaves 000 ✓.' },
    { t: 'example', n: '6.2', level: 2, title: 'The standard textbook CRC',
      engine: { fn: 'crc', args: ['1101011011', '10011'], expect: { remainder: '1110', codeword: '11010110111110' } },
      problem: 'Data 1101011011, generator 10011 (x⁴ + x + 1). Find the transmitted frame.',
      steps: ['r = 4; dividend 11010110110000.', 'XOR the generator under every leading 1: 11010 → 01001; 10011 → 00000; then bring bits down until the next leading 1.', 'Continue to the end; the last four bits are 1110.', 'Frame = 1101011011 followed by 1110.'],
      answer: '11010110111110', verify: 'The CRC lab shows every XOR line ✓.' },
    { t: 'example', n: '6.3', level: 2, title: 'Receiver check',
      engine: { fn: 'crcCheck', args: ['11010110111110', '10011'], expect: { remainder: '0000', ok: true } },
      problem: 'The frame of Example 6.2 arrives unchanged. Check it.',
      steps: ['Divide 11010110111110 by 10011.', 'Remainder 0000.'],
      answer: 'Remainder 0: accept', verify: '✓' },
    { t: 'example', n: '6.4', level: 2, title: 'Receiver finds an error',
      engine: { fn: 'crcCheck', args: ['11010110101110', '10011'], expect: { remainder: '0011', ok: false } },
      problem: 'Bit 10 of the frame flips, so 11010110101110 arrives. What does the receiver find?',
      steps: ['Divide by 10011.', 'Remainder 0011, which is not zero.'],
      answer: 'Error detected; the frame is discarded', verify: 'The remainder is the remainder of the error pattern alone ✓.' },
    { t: 'example', n: '6.5', level: 1, title: 'Polynomial to bits',
      engine: { fn: 'polyBits', args: ['x^5+x^4+x^2+1'], expect: { bits: '110101', degree: 5 } },
      problem: 'Write the generator x⁵ + x⁴ + x² + 1 as bits. How many zeros are appended?',
      steps: ['Write one bit per power from x⁵ down to x⁰: 1 1 0 1 0 1.', 'Degree 5 → append 5 zeros (the CRC is 5 bits).'],
      answer: '110101; append 5 zeros', verify: 'Six bits = degree + 1 ✓.' },
    { t: 'example', n: '6.6', level: 2, title: 'Another CRC',
      engine: { fn: 'crc', args: ['100100', '1101'], expect: { remainder: '001', codeword: '100100001' } },
      problem: 'Data 100100, generator 1101. Find the CRC.',
      steps: ['r = 3; dividend 100100000.', 'Divide with XOR: 1001 ⊕ 1101 = 0100 … continue down to the last 3 bits.', 'Remainder 001.'],
      answer: 'CRC 001; send 100100001', verify: '100100001 ÷ 1101 leaves 000 ✓.' },
    { t: 'table', title: 'What a CRC detects (generator of degree r)', head: ['Error type', 'Detected when'], rows: [['All single-bit errors', 'the generator has at least two terms (x^r and 1)'], ['All double-bit errors', 'the generator does not divide x^k + 1 for any k up to the frame length'], ['All odd numbers of errors', '(x + 1) is a factor of the generator'], ['All bursts of length ≤ r', 'always (with a term 1)'], ['Longer bursts', 'all but a fraction of about 1/2^r']] },
    { t: 'p', text: 'Widely used generators include **CRC-8** (ATM header), **CRC-16** and **CRC-CCITT** (HDLC), and **CRC-32** (Ethernet and Wi-Fi): x³² + x²⁶ + x²³ + x²² + x¹⁶ + x¹² + x¹¹ + x¹⁰ + x⁸ + x⁷ + x⁵ + x⁴ + x² + x + 1. In hardware a CRC is computed by a simple shift register with XOR gates, which is why it is so fast.' },
    { t: 'hinglish', text: 'CRC mein generator ki degree r jitne zero data ke peeche lagao, phir XOR se bhaag do (modulo-2: na carry na borrow). Bacha hua r-bit remainder zero ki jagah lagakar bhejo. Receiver poore frame ko bhaag deta hai: remainder 0 = sahi, warna error. CRC burst errors pakadne mein sabse achha hai.' },
    { t: 'check', id: 'c6c', q: { type: 'mcq', q: 'For generator 10011, the number of zeros appended to the data is:', options: ['5', '4', '3', '2'], answer: 1, explain: 'Degree 4.' } }
  ] },
  { id: 'c7', title: '7. Error correction with Hamming code', level: 3, blocks: [
    { t: 'p', text: 'A **Hamming code** adds r parity bits to m data bits so that the receiver can find and correct any **single-bit error**. Number the bit positions 1, 2, 3, … from the left. The parity bits sit at the positions that are powers of two (1, 2, 4, 8, …); data bits fill the rest. Parity bit p checks every position whose binary number has the p-bit set: P1 checks 1, 3, 5, 7, …; P2 checks 2, 3, 6, 7, …; P4 checks 4, 5, 6, 7, 12, …' },
    { t: 'formula', name: 'Number of parity bits', html: '2<sup>r</sup> ≥ m + r + 1', vars: [['m', 'data bits'], ['r', 'parity bits (smallest r that works)']] },
    { t: 'table', title: 'Parity bits needed', head: ['Data bits m', 'Parity bits r', 'Codeword'], rows: [['4', '3', '(7, 4)'], ['7', '4', '(11, 7)'], ['11', '4', '(15, 11)'], ['16', '5', '(21, 16)']] },
    { t: 'steps', title: 'Method: encode and correct (even parity)', items: ['Find r and place data bits in the positions that are not powers of two.', 'Set each parity bit so that the positions it checks hold an even number of 1s.', 'Receiver: recompute each check. Write 1 for a failing check and 0 for a passing one, P8 P4 P2 P1 from left to right.', 'That binary number (the syndrome) is the position of the wrong bit; 0 means no error. Flip that bit.'] },
    { t: 'example', n: '7.1', level: 2, title: 'Encode 1011',
      engine: { fn: 'hammingEncode', args: ['1011'], expect: { code: '0110011', r: 3 } },
      problem: 'Encode the data 1011 with an even-parity Hamming code.',
      steps: ['m = 4 → r = 3 (2³ = 8 ≥ 4 + 3 + 1). Positions: P1 P2 D3 P4 D5 D6 D7 with D3 D5 D6 D7 = 1 0 1 1.', 'P1 checks 3, 5, 7: 1, 0, 1 → two 1s → P1 = 0.', 'P2 checks 3, 6, 7: 1, 1, 1 → three → P2 = 1.', 'P4 checks 5, 6, 7: 0, 1, 1 → two → P4 = 0.', 'Codeword: 0 1 1 0 0 1 1.'],
      answer: '0110011', verify: 'Every check group now has an even number of 1s ✓.' },
    { t: 'example', n: '7.2', level: 3, title: 'Find and fix an error',
      engine: { fn: 'hammingDecode', args: ['0110111'], expect: { errorAt: 5, corrected: '0110011', data: '1011' } },
      problem: 'The codeword 0110011 is sent and 0110111 arrives. Find and correct the error.',
      steps: ['P1 over 1, 3, 5, 7: 0, 1, 1, 1 → three → fails (1).', 'P2 over 2, 3, 6, 7: 1, 1, 1, 1 → four → passes (0).', 'P4 over 4, 5, 6, 7: 0, 1, 1, 1 → three → fails (1).', 'Syndrome P4 P2 P1 = 101 = 5: flip bit 5 → 0110011.'],
      answer: 'Bit 5 was wrong; data 1011', verify: 'The corrected word matches what was sent ✓.' },
    { t: 'example', n: '7.3', level: 2, title: 'Parity bits for 7 data bits',
      engine: { fn: 'hammingEncode', args: ['1001101'], expect: { r: 4, code: '01110010101' } },
      problem: 'How many parity bits does 7-bit data need? Encode 1001101 (positions counted from the left).',
      steps: ['r = 3: 8 ≥ 11? no. r = 4: 16 ≥ 12, yes → 4 parity bits, 11-bit codeword.', 'Data goes into positions 3, 5, 6, 7, 9, 10, 11.', 'P1 = 0, P2 = 1, P4 = 1, P8 = 0 (each makes its group even).', 'Codeword 01110010101.'],
      answer: '4 parity bits; 01110010101', verify: 'The Hamming lab rebuilds this word step by step ✓.' },
    { t: 'callout', kind: 'tip', text: 'Some books number positions from the right instead of the left. The parity groups are the same, but the written codeword appears reversed. Read which way the question numbers the bits before you start.' },
    { t: 'hinglish', text: 'Hamming code ek galat bit ko dhoondhkar theek karta hai. Parity bits 1, 2, 4, 8 positions par; 2^r ≥ m + r + 1 se r nikaalo (4 data bit → 3 parity). Receiver har check dobara karta hai; fail = 1, pass = 0; P4 P2 P1 ko binary mein padho, wahi galat bit ki position hai.' },
    { t: 'check', id: 'c7c', q: { type: 'mcq', q: 'For 11 data bits, a Hamming code needs how many parity bits?', options: ['3', '4', '5', '6'], answer: 1, explain: '2⁴ = 16 ≥ 11 + 4 + 1 = 16.' } }
  ] },
  { id: 'c8', title: '8. Delays and link efficiency', level: 2, blocks: [
    { t: 'p', text: '**Flow control** stops a fast sender from overrunning a slow receiver; **error control** makes sure lost or damaged frames are resent. Both are done with acknowledgements (ACKs) and timers, in protocols called **ARQ** (automatic repeat request). Before comparing ARQ protocols we need two delays.' },
    { t: 'table', title: 'Two delays', head: ['Delay', 'Formula', 'Depends on'], rows: [['Transmission delay Tt', 'frame length L ÷ bandwidth B', 'how fast bits are pushed onto the link'], ['Propagation delay Tp', 'distance d ÷ signal speed v', 'how far the bits travel (v ≈ 2 × 10⁸ m/s in cable, 3 × 10⁸ m/s in air)']] },
    { t: 'formula', name: 'Link efficiency (utilization)', html: 'a = Tp ÷ Tt; &nbsp; stop-and-wait: η = 1 ÷ (1 + 2a); &nbsp; window of W frames: η = min(1, W ÷ (1 + 2a)); &nbsp; throughput = η × B', vars: [['1 + 2a', 'frame times in one cycle (send, then wait a round trip for the ACK)']] },
    { t: 'example', n: '8.1', level: 1, title: 'Stop-and-wait on a short link',
      engine: { fn: 'linkEfficiency', args: [{ L: 1000, R: 1000000, d: 200000, s: 200000000 }], expect: { tt: 0.001, tp: 0.001, a: 1, percent: 33.333333333 } },
      problem: '1000-bit frames, 1 Mbps link, 200 km of cable (2 × 10⁸ m/s). Find the stop-and-wait efficiency.',
      steps: ['Tt = 1000 ÷ 10⁶ = 1 ms.', 'Tp = 200,000 ÷ (2 × 10⁸) = 1 ms; a = 1.', 'η = 1 ÷ (1 + 2) = 1/3 ≈ 33.3 percent; throughput ≈ 333 kbps.'],
      answer: '≈ 33.3 percent', verify: 'The link is busy 1 ms out of every 3 ms ✓.' },
    { t: 'example', n: '8.2', level: 1, title: 'From Tt and Tp',
      engine: { fn: 'linkEfficiency', args: [{ tt: 1, tp: 2 }], expect: { a: 2, efficiency: 0.2 } },
      problem: 'Tt = 1 ms and Tp = 2 ms. Find the stop-and-wait efficiency.',
      steps: ['a = 2 ÷ 1 = 2.', 'η = 1 ÷ (1 + 4) = 0.2 = 20 percent.'],
      answer: '20 percent', verify: 'Cycle 1 + 2 × 2 = 5 ms, of which 1 ms is sending ✓.' },
    { t: 'example', n: '8.3', level: 3, title: 'A satellite link',
      engine: { fn: 'linkEfficiency', args: [{ L: 8000, R: 1000000, d: 36000000, s: 300000000 }], expect: { tp: 0.12, a: 15, windowFor100: 31 } },
      problem: 'A geostationary satellite hop is 36,000 km (signal speed 3 × 10⁸ m/s). Frames are 1000 bytes at 1 Mbps. Find a, the stop-and-wait efficiency and the window needed for full use.',
      steps: ['Tt = 8000 ÷ 10⁶ = 8 ms; Tp = 36 × 10⁶ ÷ (3 × 10⁸) = 120 ms; a = 15.', 'η = 1 ÷ 31 ≈ 3.2 percent: the link is idle almost all the time.', 'Window for 100 percent: W ≥ 1 + 2a = 31 frames.'],
      answer: 'a = 15; η ≈ 3.2 percent; W = 31', verify: 'This is why long links use sliding windows ✓.' },
    { t: 'hinglish', text: 'Transmission delay Tt = frame size ÷ bandwidth; propagation delay Tp = doori ÷ signal speed. a = Tp/Tt. Stop-and-wait efficiency = 1/(1 + 2a); W frames ki window ho to W/(1 + 2a), zyada se zyada 1. Poora link use karne ke liye W ≥ 1 + 2a.' },
    { t: 'check', id: 'c8c', q: { type: 'mcq', q: 'If a = 0.5, stop-and-wait efficiency is:', options: ['25 percent', '33 percent', '50 percent', '100 percent'], answer: 2, explain: '1 ÷ (1 + 1).' } }
  ] },
  { id: 'c9', title: '9. Stop-and-wait ARQ', level: 1, blocks: [
    { t: 'p', text: 'In **stop-and-wait ARQ** the sender sends **one frame**, keeps a copy, starts a **timer** and waits. When the ACK comes, it sends the next frame. If the timer runs out first, it resends the copy. This handles all three problems on a noisy link.' },
    { t: 'table', title: 'What can go wrong', head: ['Problem', 'What happens'], rows: [['Frame damaged', 'the receiver detects the error (CRC) and stays silent; the timer expires and the frame is resent'], ['Frame lost', 'no ACK comes; the timer expires and the frame is resent'], ['ACK lost', 'the timer expires and the frame is resent, so the receiver gets a duplicate; the sequence number lets it recognise and discard the copy (it still sends an ACK)'], ['ACK delayed', 'an ACK number shows which frame it confirms, so a late ACK is not mistaken for a new one']] },
    { t: 'svg', title: 'Stop-and-wait with a lost frame', svg: swSvg, caption: 'Frames are numbered 0 and 1 alternately (a 1-bit sequence number is enough). The ACK carries the number of the frame expected next.' },
    { t: 'p', text: 'The timeout must be a little longer than one round trip (2Tp plus processing). Stop-and-wait is simple but wastes the link when a is large (topic 8), because the sender is idle for 2Tp after each frame. **Piggybacking** improves two-way links: instead of a separate ACK frame, the acknowledgement rides in the header of a data frame going the other way.' },
    { t: 'example', n: '9.1', level: 2, title: 'Throughput of stop-and-wait',
      engine: { fn: 'linkEfficiency', args: [{ L: 8000, R: 1000000, tp: 0.0135 }], expect: { cycle: 0.035, throughput: 228571.428571429 } },
      problem: '1000-byte frames on a 1 Mbps link with a one-way propagation delay of 13.5 ms. Ignoring ACK time, how many bits per second get through with stop-and-wait?',
      steps: ['Tt = 8000 ÷ 10⁶ = 8 ms.', 'One cycle = Tt + 2Tp = 8 + 27 = 35 ms.', 'Throughput = 8000 bits ÷ 0.035 s ≈ 228,571 bps (about 22.9 percent of the link).'],
      answer: '≈ 228.6 kbps', verify: 'η = 8 ÷ 35 ≈ 0.229 ✓.' },
    { t: 'hinglish', text: 'Stop-and-wait: ek frame bhejo, copy rakho, timer chalu karo, ACK ka intezaar karo. Frame kharab ya kho jaaye, ya ACK kho jaaye, to timer khatam hone par dobara bhejo. Duplicate pehchaanne ke liye 0 aur 1 sequence number. Piggybacking mein ACK ulti disha ke data frame ke saath jaata hai.' },
    { t: 'check', id: 'c9c', q: { type: 'mcq', q: 'In stop-and-wait ARQ, sequence numbers are needed to:', options: ['speed up the link', 'detect duplicate frames after a lost ACK', 'compute the CRC', 'choose the window'], answer: 1, explain: 'A resent frame must not be accepted twice.' } }
  ] },
  { id: 'c10', title: '10. Sliding window: Go-Back-N and selective repeat', level: 3, blocks: [
    { t: 'p', text: 'A **sliding window** protocol lets the sender send up to W frames before it must stop for an ACK, which keeps the link busy (η = W ÷ (1 + 2a)). Frames carry **sequence numbers** of m bits, numbered modulo 2^m. The sender’s window holds frames sent but not yet acknowledged; as ACKs arrive, the window slides forward. Stop-and-wait is the special case W = 1.' },
    { t: 'table', title: 'Go-Back-N and selective repeat', head: ['', 'Go-Back-N ARQ', 'Selective repeat ARQ'], rows: [['Sender window', 'up to 2^m − 1', 'up to 2^(m − 1)'], ['Receiver window', '1 (accepts frames only in order)', 'same as the sender, 2^(m − 1)'], ['A frame is lost', 'that frame and every frame sent after it are resent', 'only the lost frame is resent'], ['Receiver buffer', 'none needed for out-of-order frames', 'must buffer out-of-order frames'], ['ACKs', 'cumulative (ACK n means all before n arrived)', 'individual; NAKs may ask for one frame'], ['Best for', 'low error rates, simple receivers', 'high error rates or long links']] },
    { t: 'svg', title: 'Which frames are resent?', svg: gbnSvg, caption: 'Go-Back-N wastes bandwidth resending good frames; selective repeat saves it at the cost of buffering and more complex receivers.' },
    { t: 'p', text: '**Why the window limits?** With m-bit numbers there are 2^m labels. If a Go-Back-N sender used all 2^m and every ACK were lost, the receiver could not tell a resent old frame from a new one with the same number, so one label is kept free. Selective repeat needs the sender and receiver windows to not overlap in numbering, so each can be at most half of 2^m.' },
    { t: 'example', n: '10.1', level: 1, title: 'Window sizes for 3-bit numbers',
      engine: { fn: 'windowSizes', args: [3], expect: { sequenceNumbers: 8, gbnSender: 7, srSender: 4, srReceiver: 4 } },
      problem: 'Sequence numbers use 3 bits. Find the range and the largest windows for Go-Back-N and selective repeat.',
      steps: ['2³ = 8 numbers: 0 to 7.', 'Go-Back-N sender window ≤ 2³ − 1 = 7; receiver window 1.', 'Selective repeat windows ≤ 2² = 4 each.'],
      answer: '0–7; GBN 7; SR 4', verify: '7 + 1 = 8 and 4 + 4 = 8 ✓.' },
    { t: 'example', n: '10.2', level: 2, title: 'Bits needed for a window',
      engine: { fn: 'seqBits', args: [7, 'SR'], expect: { bits: 4 } },
      problem: 'A window of 7 frames is wanted. How many sequence-number bits are needed with Go-Back-N and with selective repeat?',
      steps: ['Go-Back-N: need 2^m − 1 ≥ 7 → 2^m ≥ 8 → m = 3.', 'Selective repeat: need 2^(m − 1) ≥ 7 → 2^m ≥ 14 → m = 4.'],
      answer: 'GBN 3 bits; SR 4 bits', verify: 'Selective repeat always needs one more bit for the same window ✓.' },
    { t: 'example', n: '10.3', level: 2, title: 'Frames resent',
      engine: { fn: 'arqResend', args: [5, 2, 'GBN'], expect: { resend: [2, 3, 4, 5, 6], count: 5 } },
      problem: 'A Go-Back-N sender with window 5 has sent frames 2 to 6 when it learns that frame 2 was lost. Which frames are resent? What if it used selective repeat?',
      steps: ['Go-Back-N resends from the lost frame to the end of the window: 2, 3, 4, 5, 6 (5 frames).', 'Selective repeat resends only frame 2.'],
      answer: 'GBN: 2, 3, 4, 5, 6; SR: 2 only', verify: 'Matches the diagram ✓.' },
    { t: 'example', n: '10.4', level: 2, title: 'Efficiency with a window',
      engine: { fn: 'linkEfficiency', args: [{ tt: 1, tp: 2, W: 4 }], expect: { efficiency: 0.8 } },
      problem: 'Tt = 1 ms, Tp = 2 ms (as in Example 8.2). What is the efficiency with a window of 4? How large must the window be for full use?',
      steps: ['η = W ÷ (1 + 2a) = 4 ÷ 5 = 80 percent.', 'Full use needs W ≥ 1 + 2a = 5.'],
      answer: '80 percent; W = 5', verify: 'Stop-and-wait gave only 20 percent ✓.' },
    { t: 'hinglish', text: 'Sliding window mein W frames bina ACK ke bhej sakte hain. m-bit sequence number ho to Go-Back-N sender window 2^m − 1 aur receiver window 1; selective repeat mein dono 2^(m−1). Frame khoye to GBN us frame se aage sab dobara bhejta hai, SR sirf khoya frame. Efficiency = W/(1 + 2a).' },
    { t: 'check', id: 'c10c', q: { type: 'mcq', q: 'With 4-bit sequence numbers, the maximum Go-Back-N sender window is:', options: ['16', '15', '8', '7'], answer: 1, explain: '2⁴ − 1 = 15.' } }
  ] },
  { id: 'c11', title: '11. Random access: pure and slotted ALOHA', level: 2, blocks: [
    { t: 'p', text: 'When many stations share one channel (a bus cable, a radio frequency), a **multiple-access protocol** decides who sends. There are three families: **random access** (no station is in charge; collisions can happen), **controlled access** (stations take turns) and **channelization** (the channel is divided into frequencies, time slots or codes). ALOHA, developed at the University of Hawaii around 1971, was the first random-access protocol.' },
    { t: 'p', text: 'In **pure ALOHA** a station sends a frame whenever it has one. If no ACK arrives, it assumes a collision and resends after a **random** back-off time. A frame collides with any frame that starts up to one frame time before or after it, so the **vulnerable time is 2 × Tfr**. In **slotted ALOHA** time is divided into slots of one frame time, and a station may start sending only at the beginning of a slot, which cuts the vulnerable time to **Tfr**.' },
    { t: 'formula', name: 'ALOHA throughput', html: 'pure: S = G·e<sup>−2G</sup> (max 1/(2e) ≈ 0.184 at G = 0.5); &nbsp; slotted: S = G·e<sup>−G</sup> (max 1/e ≈ 0.368 at G = 1)', vars: [['G', 'average frames offered per frame time (load, including retransmissions)'], ['S', 'average successful frames per frame time (throughput)']] },
    { t: 'svg', title: 'Throughput curves', svg: alohaSvg, caption: 'Slotted ALOHA doubles the peak throughput. Beyond the peak, more load means more collisions and less useful traffic.' },
    { t: 'example', n: '11.1', level: 1, title: 'Maximum throughput',
      engine: { fn: 'aloha', args: [0.5, 'pure'], expect: { S: 0.1839 } },
      problem: 'What is the throughput of pure ALOHA at G = 0.5, and of slotted ALOHA at G = 1?',
      steps: ['Pure: S = 0.5 × e⁻¹ = 0.5 × 0.3679 = 0.184 (18.4 percent).', 'Slotted: S = 1 × e⁻¹ = 0.368 (36.8 percent).', 'These are the maximum values of each.'],
      answer: '18.4 percent and 36.8 percent', verify: 'Slotted ALOHA’s maximum is exactly twice pure ALOHA’s ✓.' },
    { t: 'example', n: '11.2', level: 2, title: 'Frames per second through pure ALOHA',
      engine: { fn: 'alohaFrames', args: [200000, 200, 1000, 'pure'], expect: { G: 1, S: 0.1353, perSecond: 135 } },
      problem: 'A pure ALOHA channel runs at 200 kbps with 200-bit frames. All stations together produce 1000 frames per second. How many frames per second get through?',
      steps: ['Frame time = 200 ÷ 200,000 = 1 ms.', 'G = 1000 frames/s × 1 ms = 1 frame per frame time.', 'S = 1 × e⁻² = 0.135.', 'Successful frames = 0.135 × 1000 ≈ 135 per second.'],
      answer: 'About 135 frames per second', verify: 'At G = 0.5 (500 frames/s) about 184 frames/s get through, the maximum ✓.' },
    { t: 'example', n: '11.3', level: 2, title: 'Same load on slotted ALOHA',
      engine: { fn: 'alohaFrames', args: [200000, 200, 1000, 'slotted'], expect: { S: 0.3679, perSecond: 368 } },
      problem: 'Repeat Example 11.2 with slotted ALOHA.',
      steps: ['G = 1 as before.', 'S = 1 × e⁻¹ = 0.368.', '0.368 × 1000 ≈ 368 frames per second.'],
      answer: 'About 368 frames per second', verify: 'G = 1 is the best load for slotted ALOHA ✓.' },
    { t: 'example', n: '11.4', level: 3, title: 'Probability of success in a slot',
      engine: { fn: 'slottedSuccess', args: [4, 0.25], expect: { P: 0.4219 } },
      problem: 'Four stations each send in a slot with probability p = 0.25. What is the probability that a slot carries exactly one frame (a success)?',
      steps: ['Success = exactly one station sends: N × p × (1 − p)^(N − 1).', '= 4 × 0.25 × 0.75³ = 1 × 0.4219.', 'p = 1/N = 0.25 is the best choice for 4 stations.'],
      answer: '≈ 0.422', verify: 'As N grows, the best value falls towards 1/e ≈ 0.368 ✓.' },
    { t: 'hinglish', text: 'Pure ALOHA: jab chaaho bhejo; collision par random der baad dobara. Vulnerable time 2 frame time, S = G·e^(−2G), max 18.4 percent (G = 0.5). Slotted ALOHA: sirf slot ki shuruaat par bhejo; vulnerable time 1 frame time, S = G·e^(−G), max 36.8 percent (G = 1).' },
    { t: 'check', id: 'c11c', q: { type: 'mcq', q: 'The vulnerable time of pure ALOHA is:', options: ['Tfr', '2 × Tfr', 'Tfr ÷ 2', '4 × Tfr'], answer: 1, explain: 'A frame overlaps any frame starting within one frame time either side.' } }
  ] },
  { id: 'c12', title: '12. CSMA, CSMA/CD and Ethernet', level: 2, blocks: [
    { t: 'p', text: '**CSMA** (carrier sense multiple access) adds “listen before you talk”: a station senses the channel and sends only if it is idle. Collisions still happen, because a signal takes time Tp to reach other stations; two stations may both hear silence and start. The **persistence** method says what to do when the channel is busy.' },
    { t: 'table', title: 'Persistence methods', head: ['Method', 'If the channel is busy', 'Trade-off'], rows: [['1-persistent', 'keep sensing and send at once when it becomes idle', 'fast, but many collisions when several are waiting (classic Ethernet)'], ['Non-persistent', 'wait a random time, then sense again', 'fewer collisions, but the channel may sit idle'], ['p-persistent (slotted)', 'when idle, send with probability p, otherwise wait one slot and repeat', 'a balance between the two']] },
    { t: 'p', text: '**CSMA/CD** (collision detection), used by classic wired Ethernet, also **listens while sending**. On detecting a collision a station stops at once, sends a short **jam signal** so everyone knows, and backs off. For a sender to notice a collision, it must still be sending when the collision news comes back, which takes up to one round trip. Hence the key rule: **Tt ≥ 2 × Tp**.' },
    { t: 'formula', name: 'CSMA/CD minimum frame size', html: 'L<sub>min</sub> = 2 × Tp × B; &nbsp; maximum distance d = L × v ÷ (2B)', vars: [['B', 'bandwidth'], ['v', 'signal speed']] },
    { t: 'example', n: '12.1', level: 1, title: 'Minimum frame size',
      engine: { fn: 'csmacdFrame', args: [{ R: 10000000, tp: 0.000025 }], expect: { minBits: 500 } },
      problem: 'A 10 Mbps CSMA/CD network has a maximum propagation delay of 25 μs. Find the minimum frame size.',
      steps: ['Round trip = 2 × 25 = 50 μs.', 'L = 10 × 10⁶ × 50 × 10⁻⁶ = 500 bits.'],
      answer: '500 bits (62.5 bytes)', verify: 'Classic Ethernet rounds this up to 512 bits = 64 bytes ✓.' },
    { t: 'example', n: '12.2', level: 3, title: 'Gigabit over 1 km',
      engine: { fn: 'csmacdFrame', args: [{ R: 1000000000, d: 1000, s: 200000000 }], expect: { tp: 0.000005, minBits: 10000, minBytes: 1250 } },
      problem: 'A 1 km CSMA/CD cable runs at 1 Gbps with signal speed 2 × 10⁸ m/s. What is the minimum frame size?',
      steps: ['Tp = 1000 ÷ (2 × 10⁸) = 5 μs.', 'L = 2 × 5 μs × 10⁹ bps = 10,000 bits = 1250 bytes.'],
      answer: '10,000 bits', verify: 'At higher speeds either frames must be longer or cables shorter, which is why gigabit Ethernet uses switches, not shared cables ✓.' },
    { t: 'example', n: '12.3', level: 2, title: 'Maximum length of the cable',
      engine: { fn: 'csmacdFrame', args: [{ R: 10000000, d: 2500, s: 200000000, L: 512 }], expect: { maxDistance: 5120 } },
      problem: 'Frames are at least 512 bits on a 10 Mbps network with signal speed 2 × 10⁸ m/s. What is the largest distance between two stations?',
      steps: ['Tt = 512 ÷ 10⁷ = 51.2 μs ≥ 2Tp → Tp ≤ 25.6 μs.', 'd ≤ 25.6 μs × 2 × 10⁸ = 5120 m.'],
      answer: '5120 m', verify: 'Real classic Ethernet allowed 2500 m, leaving room for repeater delays ✓.' },
    { t: 'p', text: '**Binary exponential back-off.** After its n-th collision on a frame, a station picks a random integer k from 0 to 2ⁿ − 1 (n stops growing at 10) and waits k slot times (51.2 μs on 10 Mbps Ethernet). Each extra collision doubles the range, which spreads the stations out quickly under heavy load. After 16 failed attempts the frame is dropped and an error reported.' },
    { t: 'example', n: '12.4', level: 2, title: 'Back-off range',
      engine: { fn: 'backoff', args: [3], expect: { choices: 8, range: [0, 7], maxWait: 358.4, sameChoice: 0.125 } },
      problem: 'A station on 10 Mbps Ethernet has just had its third collision. From what range is k chosen, what is the longest wait, and if one other station is in the same position, what is the chance they collide again?',
      steps: ['n = 3: k is chosen from 0 to 2³ − 1 = 7 (8 choices).', 'Longest wait = 7 × 51.2 μs = 358.4 μs.', 'They collide again if they pick the same k: probability 1/8.'],
      answer: 'k from 0 to 7; up to 358.4 μs; 1/8', verify: 'After the first collision the range is just 0 or 1 ✓.' },
    { t: 'svg', title: 'The Ethernet frame', svg: ethSvg, caption: 'Data shorter than 46 bytes is padded, so every frame lasts at least one slot time.' },
    { t: 'p', text: 'Ethernet versions: **10BASE5** (thick coax), **10BASE2** (thin coax), **10BASE-T** (twisted pair to a hub), **100BASE-TX** (Fast Ethernet), **1000BASE-T** (Gigabit) and **10GBASE** (10 Gigabit). The name gives the speed in Mbps, BASE for baseband signalling, and the medium. Modern Ethernet uses **switches** with full-duplex links, where each station has its own collision-free link, so CSMA/CD is no longer needed in practice but the frame format stays.' },
    { t: 'hinglish', text: 'CSMA: bhejne se pehle suno. CSMA/CD (wired Ethernet): bhejte samay bhi suno; collision par ruko, jam signal bhejo, back-off karo. Shart: Tt ≥ 2Tp, yaani minimum frame = 2 × Tp × bandwidth (10 Mbps Ethernet mein 64 byte). n-th collision ke baad 0 se 2ⁿ − 1 tak ka k chuno aur k slot ruko.' },
    { t: 'check', id: 'c12c', q: { type: 'mcq', q: 'The minimum Ethernet frame (without preamble) is:', options: ['46 bytes', '64 bytes', '512 bytes', '1518 bytes'], answer: 1, explain: '64 bytes = 512 bits.' } }
  ] },
  { id: 'c13', title: '13. CSMA/CA, Wi-Fi, controlled access and channelization', level: 2, blocks: [
    { t: 'p', text: 'A wireless station cannot reliably detect collisions: its own signal drowns out others, and some stations cannot hear each other at all (the **hidden terminal problem**: A and C both reach B but not each other). So IEEE 802.11 Wi-Fi uses **CSMA/CA** (collision avoidance), which tries to stop collisions before they happen.' },
    { t: 'steps', title: 'CSMA/CA in 802.11', items: ['Sense the channel; when it is idle, wait a fixed gap (DIFS).', 'Then count down a random back-off (contention window), pausing the count while the channel is busy.', 'Optionally send a short **RTS** (request to send); the receiver answers **CTS** (clear to send), which every station near the receiver hears, so hidden stations stay quiet for the stated time (the NAV).', 'Send the frame; the receiver checks it and returns an ACK after a short gap (SIFS). No ACK means retry with a larger back-off.'] },
    { t: 'table', title: 'CSMA/CD and CSMA/CA', head: ['', 'CSMA/CD', 'CSMA/CA'], rows: [['Used in', 'classic wired Ethernet (802.3)', 'wireless LANs (802.11 Wi-Fi)'], ['Idea', 'detect collisions and recover', 'avoid collisions before sending'], ['Collision found by', 'listening while sending', 'missing ACK'], ['Extras', 'jam signal, binary exponential back-off', 'IFS gaps, contention window, RTS/CTS, ACK']] },
    { t: 'p', text: '**Controlled access** gives each station a turn, so there are no collisions. In **reservation**, stations book slots in a reservation frame before sending. In **polling**, a primary station asks each secondary in turn whether it has data (poll) or tells it to receive (select). In **token passing**, a special frame (the token) circulates in a logical ring; only the holder may send (Token Ring, IEEE 802.5; FDDI). A lost token must be regenerated, and a station holds it only for a limited time.' },
    { t: 'p', text: '**Channelization** splits the channel itself. **FDMA** gives each station its own frequency band; **TDMA** gives each its own time slots on a shared frequency; **CDMA** lets all stations send at the same time on the same frequency, each multiplying its bits by its own orthogonal **chip code**, so a receiver can pull out one station’s signal by multiplying with that station’s code (the codes of two stations multiply to zero).' },
    { t: 'table', title: 'IEEE 802 standards', head: ['Standard', 'Technology'], rows: [['802.2', 'logical link control'], ['802.3', 'Ethernet (CSMA/CD)'], ['802.5', 'Token Ring'], ['802.11', 'wireless LAN (Wi-Fi), CSMA/CA'], ['802.15.1', 'Bluetooth (wireless PAN)'], ['802.16', 'WiMAX (wireless MAN)'], ['802.1Q', 'VLAN tagging']] },
    { t: 'p', text: '**Link-layer devices.** A **bridge** or **switch** works at layer 2: it reads the destination MAC address of each frame and forwards it only to the right port. It learns addresses by watching the **source** address of incoming frames and building a table (port ↔ MAC). Frames for unknown addresses, and broadcasts, are flooded to all other ports. A switch separates **collision domains** (each port is its own), but all ports stay in one **broadcast domain** unless VLANs are used. Loops between bridges are prevented by the **spanning tree protocol** (802.1D).' },
    { t: 'example', n: '13.1', level: 2, title: 'Collision and broadcast domains',
      problem: 'A 24-port switch connects 24 computers, one per port. How many collision domains and broadcast domains are there? What if a 24-port hub were used instead?',
      steps: ['Switch: each port is its own collision domain → 24; one broadcast domain.', 'Hub: it repeats every signal to every port → 1 collision domain and 1 broadcast domain.'],
      answer: 'Switch 24 and 1; hub 1 and 1', verify: 'Only a router (layer 3) or VLAN splits broadcast domains ✓.' },
    { t: 'example', n: '13.2', level: 3, title: 'CDMA with chip codes',
      problem: 'Station 1 has chip code (+1, +1, +1, +1) and station 2 has (+1, −1, +1, −1). Station 1 sends bit 1 (sent as +1 × its code) and station 2 sends bit 0 (sent as −1 × its code) at the same time. Recover station 1’s bit.',
      steps: ['Station 1 sends (+1, +1, +1, +1); station 2 sends (−1, +1, −1, +1).', 'The channel adds them: (0, 2, 0, 2).', 'Multiply by station 1’s code and add: 0 + 2 + 0 + 2 = 4; divide by 4 chips → +1 → bit 1.', 'Station 2’s code gives 0 − 2 + 0 − 2 = −4 → −1 → bit 0.'],
      answer: 'Station 1 sent 1 (station 2 sent 0)', verify: 'The two codes are orthogonal: 1 − 1 + 1 − 1 = 0 ✓.' },
    { t: 'hinglish', text: 'Wireless mein collision pakadna mushkil hai (hidden terminal), isliye Wi-Fi CSMA/CA use karta hai: IFS gap, random back-off, RTS/CTS aur har frame ka ACK. Controlled access: reservation, polling, token passing. Channelization: FDMA (frequency), TDMA (time), CDMA (code). Switch har port ka alag collision domain banata hai, broadcast domain ek hi rehta hai.' },
    { t: 'check', id: 'c13c', q: { type: 'mcq', q: 'The RTS/CTS exchange in Wi-Fi mainly solves the:', options: ['exposed terminal problem only', 'hidden terminal problem', 'count-to-infinity problem', 'framing problem'], answer: 1, explain: 'The CTS warns stations near the receiver that cannot hear the sender.' } },
    { t: 'lab', lab: 'datalink', name: 'Data link layer lab', text: 'Stuff bits and bytes, find Hamming distance, build and check 2D parity and checksums, convert CRC polynomials, compute link efficiency and window sizes, ALOHA throughput, CSMA/CD frame size and back-off.' },
    { t: 'lab', lab: 'crc', name: 'CRC calculator', text: 'See every XOR line of the modulo-2 division and check a received frame.' },
    { t: 'lab', lab: 'hamming', name: 'Hamming code tool', text: 'Encode data and locate and correct a single-bit error.' }
  ] }
  ],
  exam: {
    prelims: ['Services, LLC and MAC sublayers; MAC address types', 'Framing: character count, byte stuffing, bit stuffing (flag 01111110)', 'Single-bit and burst errors; Hamming distance and dmin rules', 'Single and two-dimensional parity', 'One’s-complement checksum', 'CRC: polynomials, modulo-2 division, what it detects', 'Hamming code: number of parity bits, encoding, syndrome', 'Transmission and propagation delay; stop-and-wait efficiency', 'Stop-and-wait ARQ; piggybacking', 'Go-Back-N and selective repeat window sizes and retransmissions', 'Pure and slotted ALOHA throughput and vulnerable time', 'CSMA persistence, CSMA/CD minimum frame, back-off, Ethernet frame', 'CSMA/CA, RTS/CTS, controlled access, channelization, IEEE 802 standards, switches'],
    mains: [], pyqIds: [],
    note: 'No previous-year question text on this topic is available in this project’s verified sources, so none is shown as a PYQ. Framing, error detection and correction, flow control and MAC protocols (ALOHA, CSMA/CD, CSMA/CA, Ethernet, Wi-Fi) are listed under the data link layer in the STET and TRE Computer Science syllabi (as reported; see the Official syllabus register).'
  },
  summary: {
    points: ['The data link layer gives hop-to-hop delivery of frames: framing, MAC addressing, error, flow and access control.', 'MAC addresses are 48 bits; an odd first byte means multicast; all Fs means broadcast.', 'Bit stuffing puts a 0 after five 1s; the flag is 01111110. Byte stuffing puts ESC before FLAG or ESC.', 'Hamming distance = differing bits; a code detects dmin − 1 errors and corrects ⌊(dmin − 1)/2⌋.', 'Parity detects odd numbers of errors; 2D parity can locate and fix one error.', 'Checksum: add k-bit words with wrap-around carry, send the complement; the receiver must get all 1s.', 'CRC: append r zeros, divide by the generator with XOR, send the remainder; the receiver must get remainder 0.', 'Hamming code: parity bits at 1, 2, 4, 8; 2^r ≥ m + r + 1; the syndrome gives the bad bit’s position.', 'a = Tp/Tt; stop-and-wait η = 1/(1 + 2a); a window of W gives W/(1 + 2a).', 'GBN sender window 2^m − 1 and resends from the lost frame; SR windows 2^(m−1) and resends only the lost frame.', 'Pure ALOHA S = G·e^(−2G), max 18.4 percent; slotted S = G·e^(−G), max 36.8 percent.', 'CSMA/CD needs Tt ≥ 2Tp; Ethernet’s minimum frame is 64 bytes; back-off doubles after each collision.', 'Wi-Fi uses CSMA/CA with RTS/CTS and ACKs; switches separate collision domains.'],
    dates: [['1971', 'ALOHAnet at the University of Hawaii']],
    terms: [['Frame', 'the data unit of the data link layer'], ['Flag', '01111110, marks frame boundaries in HDLC'], ['Burst error', 'two or more bits wrong between the first and last wrong bit'], ['Hamming distance', 'number of positions where two words differ'], ['Checksum', 'complement of the one’s-complement sum'], ['CRC', 'remainder of modulo-2 division by a generator'], ['Syndrome', 'pattern of failed checks giving the error position'], ['ARQ', 'automatic repeat request'], ['Piggybacking', 'ACK carried in a data frame'], ['Vulnerable time', 'period in which another frame would collide'], ['Jam signal', 'short signal telling all stations a collision happened'], ['RTS/CTS', 'request to send / clear to send in Wi-Fi']],
    memory: ['Stuff after FIVE 1s; flag has SIX.', 'Detect s needs s + 1; correct t needs 2t + 1.', 'Checksum: wrap the carry, flip the sum.', 'CRC: r zeros in, r bits out.', 'GBN: 2^m − 1 · SR: half of 2^m.', 'ALOHA: 18.4 pure, 36.8 slotted.', 'CD = wired, detect; CA = wireless, avoid.']
  },
  formulaSheet: [['Detect / correct', 'dmin ≥ s + 1; dmin ≥ 2t + 1'], ['Hamming parity bits', '2^r ≥ m + r + 1'], ['Transmission delay', 'Tt = L ÷ B'], ['Propagation delay', 'Tp = d ÷ v'], ['Stop-and-wait efficiency', '1 ÷ (1 + 2a), a = Tp ÷ Tt'], ['Window efficiency', 'min(1, W ÷ (1 + 2a))'], ['GBN window', '2^m − 1 (receiver 1)'], ['SR window', '2^(m − 1) each side'], ['Pure ALOHA', 'S = G·e^(−2G), max 0.184'], ['Slotted ALOHA', 'S = G·e^(−G), max 0.368'], ['CSMA/CD frame', 'L ≥ 2 × Tp × B'], ['Back-off', 'k ∈ 0 … 2^min(n, 10) − 1, wait k slots']],
  practice: [
    { id: 'q1', type: 'mcq', difficulty: 'E', q: 'Node-to-node delivery of frames is the job of the:', options: ['physical layer', 'data link layer', 'network layer', 'transport layer'], answer: 1, explain: 'Layer 2 works hop by hop.', label: 'AI-generated practice' },
    { id: 'q2', type: 'mcq', difficulty: 'E', q: 'The two sublayers of the IEEE data link layer are:', options: ['TCP and IP', 'LLC and MAC', 'PPP and HDLC', 'ARP and RARP'], answer: 1, explain: 'Logical link control and medium access control.', label: 'AI-generated practice' },
    { id: 'q3', type: 'mcq', difficulty: 'E', q: 'A MAC address is how many bits long?', options: ['32', '48', '64', '128'], answer: 1, explain: 'Six bytes.', label: 'AI-generated practice' },
    { id: 'q4', type: 'mcq', difficulty: 'M', q: 'The MAC address 47:20:1B:2E:08:EE is a:', options: ['unicast address', 'multicast address', 'broadcast address', 'invalid address'], answer: 1, explain: '0x47 is odd: the last bit of the first byte is 1.', label: 'AI-generated practice' },
    { id: 'q5', type: 'mcq', difficulty: 'M', q: 'After bit stuffing, the data 0111111111 becomes:', options: ['01111101111', '0111111111', '011111011110', '01111011111'], answer: 0, explain: 'A 0 goes after the first five 1s; four 1s remain.', label: 'AI-generated practice', engine: { fn: 'bitStuff', args: ['0111111111'], expect: { stuffed: '01111101111' } } },
    { id: 'q6', type: 'mcq', difficulty: 'M', q: 'The receiver gets 0111110111110 (stuffed). The original data is:', options: ['01111111111', '011111111110', '0111110111110', '01111111110'], answer: 0, explain: 'Remove the 0 after each run of five 1s: two 0s go, leaving 0 and ten 1s.', label: 'AI-generated practice', engine: { fn: 'bitUnstuff', args: ['0111110111110'], expect: { data: '01111111111', removed: 2 } } },
    { id: 'q7', type: 'mcq', difficulty: 'E', q: 'In HDLC the frame flag is:', options: ['11111111', '01111110', '10000001', '01010101'], answer: 1, explain: 'Six 1s between two 0s.', label: 'AI-generated practice' },
    { id: 'q8', type: 'mcq', difficulty: 'M', q: 'Byte stuffing A ESC FLAG gives the data part:', options: ['A ESC FLAG', 'A ESC ESC ESC FLAG', 'A FLAG ESC', 'ESC A ESC FLAG'], answer: 1, explain: 'An ESC goes before the ESC and before the FLAG.', label: 'AI-generated practice', engine: { fn: 'byteStuff', args: ['A ESC FLAG'], expect: { stuffed: 'A ESC ESC ESC FLAG' } } },
    { id: 'q9', type: 'mcq', difficulty: 'E', q: 'The Hamming distance between 10110 and 11011 is:', options: ['1', '2', '3', '4'], answer: 2, explain: 'XOR = 01101, three 1s.', label: 'AI-generated practice', engine: { fn: 'hammingDistance', args: ['10110 11011'], expect: { distance: 3 } } },
    { id: 'q10', type: 'mcq', difficulty: 'M', q: 'A code with dmin = 5 can correct up to:', options: ['1 error', '2 errors', '4 errors', '5 errors'], answer: 1, explain: '⌊(5 − 1)/2⌋ = 2.', label: 'AI-generated practice' },
    { id: 'q11', type: 'mcq', difficulty: 'M', q: 'The code {000, 111} can detect up to:', options: ['1 error', '2 errors', '3 errors', '0 errors'], answer: 1, explain: 'dmin = 3, detect 2.', label: 'AI-generated practice', engine: { fn: 'hammingDistance', args: ['000 111'], expect: { detect: 2 } } },
    { id: 'q12', type: 'mcq', difficulty: 'E', q: 'For data 1100101 with even parity, the parity bit is:', options: ['0', '1', '2', 'not needed'], answer: 0, explain: 'Four 1s, already even.', label: 'AI-generated practice', engine: { fn: 'parity', args: ['1100101', 'even'], expect: { parityBit: 0 } } },
    { id: 'q13', type: 'mcq', difficulty: 'M', q: 'An even-parity word 10011010 is received. The receiver:', options: ['detects an error', 'detects no error', 'corrects bit 1', 'drops the frame always'], answer: 1, explain: 'Four 1s: even.', label: 'AI-generated practice', engine: { fn: 'parityCheck', args: ['10011010', 'even'], expect: { error: 0 } } },
    { id: 'q14', type: 'mcq', difficulty: 'M', q: 'Two-dimensional parity can correct:', options: ['no errors', 'any single-bit error', 'any two-bit error', 'any burst'], answer: 1, explain: 'The failing row and column locate it.', label: 'AI-generated practice' },
    { id: 'q15', type: 'mcq', difficulty: 'M', q: 'The 2D even-parity row for data rows 1011 and 0110 (with row parity bits added) is:', options: ['11010', '11011', '00101', '11101'], answer: 1, explain: 'Rows become 10111 and 01100; the five column parities are 1, 1, 0, 1, 1.', label: 'AI-generated practice', engine: { fn: 'parity2D', args: ['1011 0110'], expect: { parityRow: '11011' } } },
    { id: 'q16', type: 'mcq', difficulty: 'M', q: 'The 4-bit one’s-complement checksum of 1001 and 1100 is:', options: ['0101', '1010', '0110', '1001'], answer: 3, explain: '1001 + 1100 = 1 0101 → wrap the carry → 0110; the checksum is its complement, 1001.', label: 'AI-generated practice', engine: { fn: 'checksum', args: ['1001 1100'], expect: { sum: '0110', checksum: '1001' } } },
    { id: 'q17', type: 'mcq', difficulty: 'M', q: 'At the receiver, the checksum test passes when the sum of all words and the checksum is:', options: ['all 0s', 'all 1s', 'equal to the checksum', 'odd'], answer: 1, explain: 'Then its complement is zero.', label: 'AI-generated practice' },
    { id: 'q18', type: 'mcq', difficulty: 'E', q: 'The generator x³ + x + 1 in bits is:', options: ['111', '1011', '1101', '1001'], answer: 1, explain: 'x³, no x², x, 1.', label: 'AI-generated practice', engine: { fn: 'polyBits', args: ['x^3+x+1'], expect: { bits: '1011' } } },
    { id: 'q19', type: 'mcq', difficulty: 'M', q: 'Data 1101, generator 1011. The CRC is:', options: ['001', '010', '100', '111'], answer: 0, explain: 'Remainder of 1101000 ÷ 1011.', label: 'AI-generated practice', engine: { fn: 'crc', args: ['1101', '1011'], expect: { remainder: '001' } } },
    { id: 'q20', type: 'mcq', difficulty: 'H', q: 'Data 1101011011, generator 10011. The transmitted frame is:', options: ['11010110110000', '11010110111110', '11010110110011', '1101011011'], answer: 1, explain: 'Remainder 1110 is appended.', label: 'AI-generated practice', engine: { fn: 'crc', args: ['1101011011', '10011'], expect: { codeword: '11010110111110' } } },
    { id: 'q21', type: 'mcq', difficulty: 'M', q: 'The frame 1101001 arrives with generator 1011. The receiver finds:', options: ['remainder 000: accept', 'remainder 001: error', 'remainder 011: error', 'it cannot tell'], answer: 0, explain: 'It is the codeword of Example 6.1.', label: 'AI-generated practice', engine: { fn: 'crcCheck', args: ['1101001', '1011'], expect: { ok: true } } },
    { id: 'q22', type: 'mcq', difficulty: 'M', q: 'A CRC with a generator of degree r always detects bursts of length up to:', options: ['r − 1', 'r', '2r', 'any length'], answer: 1, explain: 'All bursts of length ≤ r.', label: 'AI-generated practice' },
    { id: 'q23', type: 'mcq', difficulty: 'M', q: 'For 4 data bits, the even-parity Hamming codeword of 1010 is:', options: ['1011010', '0110010', '1010101', '0101101'], answer: 0, explain: 'D3 D5 D6 D7 = 1 0 1 0 → P1 = 1, P2 = 0, P4 = 1.', label: 'AI-generated practice', engine: { fn: 'hammingEncode', args: ['1010'], expect: { code: '1011010' } } },
    { id: 'q24', type: 'mcq', difficulty: 'H', q: 'The 7-bit Hamming word 1011110 is received (even parity). The wrong bit is at position:', options: ['3', '5', '6', '7'], answer: 1, explain: 'Checks P1 and P4 fail: 1 + 4 = 5.', label: 'AI-generated practice', engine: { fn: 'hammingDecode', args: ['1011110'], expect: { errorAt: 5 } } },
    { id: 'q25', type: 'mcq', difficulty: 'M', q: 'How many parity bits does a Hamming code need for 16 data bits?', options: ['4', '5', '6', '8'], answer: 1, explain: '2⁵ = 32 ≥ 16 + 5 + 1 = 22.', label: 'AI-generated practice', engine: { fn: 'hammingEncode', args: ['1010101010101010'], expect: { r: 5 } } },
    { id: 'q26', type: 'mcq', difficulty: 'M', q: 'Frames of 2000 bits on a 1 Mbps link that is 400 km long (2 × 10⁸ m/s). The stop-and-wait efficiency is:', options: ['50 percent', '33.3 percent', '25 percent', '20 percent'], answer: 1, explain: 'Tt = 2 ms, Tp = 2 ms, a = 1: 1/3.', label: 'AI-generated practice', engine: { fn: 'linkEfficiency', args: [{ L: 2000, R: 1000000, d: 400000, s: 200000000 }], expect: { a: 1 } } },
    { id: 'q27', type: 'mcq', difficulty: 'M', q: 'If a = 2, what window gives 100 percent utilization?', options: ['2', '4', '5', '8'], answer: 2, explain: 'W ≥ 1 + 2a = 5.', label: 'AI-generated practice', engine: { fn: 'linkEfficiency', args: [{ tt: 1, tp: 2 }], expect: { windowFor100: 5 } } },
    { id: 'q28', type: 'mcq', difficulty: 'E', q: 'In stop-and-wait ARQ, the sender window size is:', options: ['0', '1', '2', '2^m − 1'], answer: 1, explain: 'One frame at a time.', label: 'AI-generated practice' },
    { id: 'q29', type: 'mcq', difficulty: 'E', q: 'Sending an ACK inside a data frame going the other way is called:', options: ['pipelining', 'piggybacking', 'bit stuffing', 'polling'], answer: 1, explain: 'It saves separate ACK frames.', label: 'AI-generated practice' },
    { id: 'q30', type: 'mcq', difficulty: 'M', q: 'With 4-bit sequence numbers, the maximum selective-repeat window is:', options: ['16', '15', '8', '4'], answer: 2, explain: '2³ = 8.', label: 'AI-generated practice', engine: { fn: 'windowSizes', args: [4], expect: { srSender: 8 } } },
    { id: 'q31', type: 'mcq', difficulty: 'M', q: 'A Go-Back-N window of 15 needs at least how many sequence-number bits?', options: ['3', '4', '5', '15'], answer: 1, explain: '2⁴ − 1 = 15.', label: 'AI-generated practice', engine: { fn: 'seqBits', args: [15, 'GBN'], expect: { bits: 4 } } },
    { id: 'q32', type: 'mcq', difficulty: 'M', q: 'Go-Back-N with window 4. Frame 6 is lost, and when the timer runs out frames 6 to 9 are outstanding. Frames resent:', options: ['6', '6, 7, 8, 9', '5, 6, 7, 8', '7, 8, 9'], answer: 1, explain: 'Go-Back-N resends the lost frame and every frame sent after it.', label: 'AI-generated practice', engine: { fn: 'arqResend', args: [4, 6, 'GBN'], expect: { resend: [6, 7, 8, 9] } } },
    { id: 'q33', type: 'mcq', difficulty: 'M', q: 'The maximum throughput of slotted ALOHA is about:', options: ['18.4 percent', '36.8 percent', '50 percent', '100 percent'], answer: 1, explain: '1/e at G = 1.', label: 'AI-generated practice', engine: { fn: 'aloha', args: [1, 'slotted'], expect: { S: 0.3679 } } },
    { id: 'q34', type: 'mcq', difficulty: 'H', q: 'Pure ALOHA, 200 kbps, 200-bit frames, 500 frames per second offered. Frames per second that succeed:', options: ['about 92', 'about 135', 'about 184', 'about 368'], answer: 2, explain: 'G = 0.5 → S = 0.184 → 0.184 × 1000 ≈ 184.', label: 'AI-generated practice', engine: { fn: 'alohaFrames', args: [200000, 200, 500, 'pure'], expect: { perSecond: 184 } } },
    { id: 'q35', type: 'mcq', difficulty: 'M', q: 'CSMA/CD on 10 Mbps with Tp = 20 μs needs frames of at least:', options: ['200 bits', '400 bits', '512 bits', '1000 bits'], answer: 1, explain: '2 × 20 μs × 10⁷ = 400 bits.', label: 'AI-generated practice', engine: { fn: 'csmacdFrame', args: [{ R: 10000000, tp: 0.00002 }], expect: { minBits: 400 } } },
    { id: 'q36', type: 'mcq', difficulty: 'M', q: 'After its 4th collision, an Ethernet station chooses k from:', options: ['0 to 3', '0 to 7', '0 to 15', '0 to 1023'], answer: 2, explain: '2⁴ − 1 = 15.', label: 'AI-generated practice', engine: { fn: 'backoff', args: [4], expect: { range: [0, 15] } } },
    { id: 'q37', type: 'mcq', difficulty: 'E', q: 'Wi-Fi (802.11) uses:', options: ['CSMA/CD', 'CSMA/CA', 'pure ALOHA', 'token passing'], answer: 1, explain: 'Collision avoidance.', label: 'AI-generated practice' },
    { id: 'q38', type: 'mcq', difficulty: 'M', q: 'A 16-port switch has how many collision domains?', options: ['1', '2', '16', '32'], answer: 2, explain: 'One per port.', label: 'AI-generated practice' },
    { id: 'q39', type: 'mcq', difficulty: 'E', q: 'In token passing, a station may send only when it:', options: ['senses an idle channel', 'holds the token', 'is polled', 'has a free slot'], answer: 1, explain: 'The token gives the right to send.', label: 'AI-generated practice' }
  ],
  flashcards: [
    { q: 'Data link layer services?', a: 'Framing, MAC addressing, error, flow and access control.' }, { q: 'LLC and MAC?', a: 'Upper sublayer (flow and error control) and lower sublayer (access, addressing).' },
    { q: 'Multicast MAC address?', a: 'Last bit of the first byte is 1; broadcast is all Fs.' }, { q: 'Bit stuffing?', a: 'Insert 0 after five 1s; flag 01111110.' },
    { q: 'Byte stuffing?', a: 'ESC before any FLAG or ESC in the data.' }, { q: 'Detect and correct with dmin?', a: 'Detect dmin − 1; correct ⌊(dmin − 1)/2⌋.' },
    { q: 'Simple parity misses?', a: 'Any even number of bit errors.' }, { q: 'Checksum?', a: 'One’s-complement sum with wrap-around, then complement.' },
    { q: 'CRC sender?', a: 'Append r zeros, XOR-divide by the generator, send the remainder.' }, { q: 'Hamming parity bits?', a: '2^r ≥ m + r + 1; positions 1, 2, 4, 8.' },
    { q: 'Stop-and-wait efficiency?', a: '1 ÷ (1 + 2a), a = Tp ÷ Tt.' }, { q: 'GBN windows?', a: 'Sender 2^m − 1, receiver 1.' },
    { q: 'SR windows?', a: 'Both 2^(m − 1).' }, { q: 'Pure ALOHA?', a: 'S = G·e^(−2G), max 18.4 percent at G = 0.5.' },
    { q: 'Slotted ALOHA?', a: 'S = G·e^(−G), max 36.8 percent at G = 1.' }, { q: 'CSMA/CD rule?', a: 'Tt ≥ 2Tp → L ≥ 2 × Tp × B; Ethernet 64 bytes.' },
    { q: 'Binary exponential back-off?', a: 'After n collisions, k from 0 to 2ⁿ − 1 slot times.' }, { q: 'CSMA/CA?', a: 'Wi-Fi: IFS, random back-off, RTS/CTS, ACK.' }
  ]
});
})();
