/* FULL CHAPTER — Transport and Application Layers (CN.5): transport layer role, process-to-process delivery,
   16-bit port numbers (well-known, registered, ephemeral), multiplexing and demultiplexing; UDP header, checksum
   and use cases; TCP 20-byte header, flags, byte-stream reliability; TCP 3-way handshake, 4-way teardown and
   TIME_WAIT; TCP flow control (sliding window, rwnd) and congestion control (cwnd, Slow Start, AIMD, ssthresh,
   Fast Retransmit and Fast Recovery); Client-Server vs P2P models and socket programming API; HTTP/HTTPS and FTP;
   SMTP, POP3, IMAP, MIME and DNS; Telnet, SSH, SNMP, DHCP (DORA) and master port table; Bluetooth, Wi-Fi, 1G–5G
   cellular evolution and VPN; exam facts, traps and revision strategy. Covers syllabus chapter CN.5 (STET Paper II
   and BPSC TRE Computer Science).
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

/* SVG 1: Multiplexing, Demultiplexing & 16-bit Port Ranges */
var muxSvg = (function () {
  var o = '<svg viewBox="0 0 680 265" role="img" aria-label="Transport layer multiplexing at the sender combines streams from multiple application sockets into one IP channel; demultiplexing at the receiver routes segments to the right process using 16-bit port numbers, divided into Well-Known (0 to 1023), Registered (1024 to 49151), and Ephemeral (49152 to 65535)." style="' + S + ';max-width:680px;width:100%">';
  // Sender side
  o += rect(14, 16, 198, 152, 'var(--surface)', 8) + t(113, 36, 'Sender Host (Multiplexing)', { anchor: 'middle', size: 12, bold: true });
  o += rect(26, 48, 52, 28, HI, 4) + t(52, 66, 'Browser', { anchor: 'middle', size: 10, bold: true });
  o += rect(87, 48, 52, 28, HI, 4) + t(113, 66, 'Mail App', { anchor: 'middle', size: 10, bold: true });
  o += rect(148, 48, 52, 28, HI, 4) + t(174, 66, 'DNS App', { anchor: 'middle', size: 10, bold: true });
  o += rect(34, 114, 158, 40, OK, 6, ACC) + t(113, 132, 'Transport Layer (TCP / UDP)', { anchor: 'middle', size: 11, bold: true }) + t(113, 147, 'Adds Src & Dst Port (16-bit)', { anchor: 'middle', size: 10, fill: 'var(--ink2)' });
  o += arrow(52, 76, 86, 114, ACC) + arrow(113, 76, 113, 114, ACC) + arrow(174, 76, 140, 114, ACC);
  // Network cloud
  o += rect(252, 102, 176, 62, DIM, 10) + t(340, 126, 'IP Network (Layer 3)', { anchor: 'middle', size: 12, bold: true }) + t(340, 144, 'Host-to-Host Delivery', { anchor: 'middle', size: 11, fill: 'var(--ink2)' });
  o += arrow(212, 134, 252, 134, ACC) + arrow(428, 134, 468, 134, ACC);
  // Receiver side
  o += rect(468, 16, 198, 152, 'var(--surface)', 8) + t(567, 36, 'Receiver Host (Demux)', { anchor: 'middle', size: 12, bold: true });
  o += rect(480, 48, 52, 28, HI, 4) + t(506, 66, 'Port 443', { anchor: 'middle', size: 10, bold: true });
  o += rect(541, 48, 52, 28, HI, 4) + t(567, 66, 'Port 25', { anchor: 'middle', size: 10, bold: true });
  o += rect(602, 48, 52, 28, HI, 4) + t(628, 66, 'Port 53', { anchor: 'middle', size: 10, bold: true });
  o += rect(488, 114, 158, 40, OK, 6, ACC) + t(567, 132, 'Transport Layer (TCP / UDP)', { anchor: 'middle', size: 11, bold: true }) + t(567, 147, 'Reads Dst Port → Socket', { anchor: 'middle', size: 10, fill: 'var(--ink2)' });
  o += arrow(540, 114, 506, 76, ACC) + arrow(567, 114, 567, 76, ACC) + arrow(594, 114, 628, 76, ACC);
  // Bottom bar: IANA 16-bit port ranges
  o += t(340, 194, '16-Bit IANA Port Number Space (2^16 = 65,536 ports: 0 to 65,535)', { anchor: 'middle', size: 12, bold: true });
  o += rect(14, 204, 180, 46, HI, 6, ACC) + t(104, 223, 'Well-Known: 0 – 1023', { anchor: 'middle', size: 11, bold: true }) + t(104, 240, '1,024 ports (HTTP, DNS, SSH)', { anchor: 'middle', size: 10, fill: 'var(--ink2)' });
  o += rect(206, 204, 232, 46, OK, 6) + t(322, 223, 'Registered: 1024 – 49,151', { anchor: 'middle', size: 11, bold: true }) + t(322, 240, '48,128 ports (MySQL 3306, RDP 3389)', { anchor: 'middle', size: 10, fill: 'var(--ink2)' });
  o += rect(450, 204, 216, 46, DIM, 6) + t(558, 223, 'Dynamic / Ephemeral: 49,152 – 65,535', { anchor: 'middle', size: 11, bold: true }) + t(558, 240, '16,384 ports (Temporary client ports)', { anchor: 'middle', size: 10, fill: 'var(--ink2)' });
  return o + '</svg>';
})();

/* SVG 2: UDP 8-byte Header vs TCP 20-byte Minimum Header */
var udpTcpHeaderSvg = (function () {
  var o = '<svg viewBox="0 0 680 300" role="img" aria-label="Comparison of the 8-byte UDP header and the 20-byte minimum TCP header arranged in 32-bit rows. UDP has only Source Port, Destination Port, Length, and Checksum. TCP adds Sequence Number, Acknowledgment Number, Header Length, 6 control flags, Window Size, Checksum, Urgent Pointer, and optional fields." style="' + S + ';max-width:680px;width:100%">';
  // Left: UDP Header
  o += t(128, 22, 'UDP Header (Fixed 8 Bytes)', { anchor: 'middle', size: 13, bold: true });
  o += t(44, 38, '0', { size: 10, fill: 'var(--ink2)' }) + t(128, 38, '15 | 16', { anchor: 'middle', size: 10, fill: 'var(--ink2)' }) + t(212, 38, '31', { anchor: 'end', size: 10, fill: 'var(--ink2)' });
  o += rect(28, 44, 100, 38, HI, 3) + t(78, 67, 'Source Port (16)', { anchor: 'middle', size: 11, bold: true });
  o += rect(128, 44, 100, 38, HI, 3) + t(178, 67, 'Dest Port (16)', { anchor: 'middle', size: 11, bold: true });
  o += rect(28, 82, 100, 38, OK, 3) + t(78, 105, 'Length (16)', { anchor: 'middle', size: 11, bold: true });
  o += rect(128, 82, 100, 38, OK, 3) + t(178, 105, 'Checksum (16)', { anchor: 'middle', size: 11, bold: true });
  o += rect(28, 120, 200, 52, DIM, 3) + t(128, 150, 'Application Data (Payload)', { anchor: 'middle', size: 11, fill: 'var(--ink2)' });
  o += rect(28, 190, 200, 88, 'var(--surface)', 6) + t(128, 210, 'UDP Quick Facts', { anchor: 'middle', size: 11, bold: true, fill: ACC });
  o += t(38, 228, '• Always 8 bytes (no options)', { size: 10 });
  o += t(38, 245, '• Length = 8 + payload bytes', { size: 10 });
  o += t(38, 262, '• No seq/ack, no window, fast', { size: 10 });

  // Right: TCP Header
  o += t(466, 22, 'TCP Header (20 Bytes Min, up to 60 Bytes)', { anchor: 'middle', size: 13, bold: true });
  o += t(282, 38, '0', { size: 10, fill: 'var(--ink2)' }) + t(466, 38, '15 | 16', { anchor: 'middle', size: 10, fill: 'var(--ink2)' }) + t(650, 38, '31', { anchor: 'end', size: 10, fill: 'var(--ink2)' });
  o += rect(278, 44, 188, 34, HI, 3) + t(372, 65, 'Source Port (16 bits)', { anchor: 'middle', size: 11, bold: true });
  o += rect(466, 44, 188, 34, HI, 3) + t(560, 65, 'Destination Port (16 bits)', { anchor: 'middle', size: 11, bold: true });
  o += rect(278, 78, 376, 34, OK, 3) + t(466, 99, 'Sequence Number (32 bits)', { anchor: 'middle', size: 11, bold: true });
  o += rect(278, 112, 376, 34, OK, 3) + t(466, 133, 'Acknowledgment Number (32 bits)', { anchor: 'middle', size: 11, bold: true });
  o += rect(278, 146, 54, 38, DIM, 3) + t(305, 163, 'HLEN', { anchor: 'middle', size: 10, bold: true }) + t(305, 177, '(4b)', { anchor: 'middle', size: 9, fill: 'var(--ink2)' });
  o += rect(332, 146, 46, 38, DIM, 3) + t(355, 163, 'Res', { anchor: 'middle', size: 10 }) + t(355, 177, '(6b)', { anchor: 'middle', size: 9, fill: 'var(--ink2)' });
  o += rect(378, 146, 128, 38, HI, 3, ACC) + t(442, 162, 'Flags (6 bits)', { anchor: 'middle', size: 10, bold: true, fill: ACC }) + t(442, 177, 'U A P R S F', { anchor: 'middle', size: 10, mono: true, bold: true });
  o += rect(506, 146, 148, 38, DIM, 3) + t(580, 163, 'Window Size rwnd', { anchor: 'middle', size: 10, bold: true }) + t(580, 177, '(16 bits)', { anchor: 'middle', size: 9, fill: 'var(--ink2)' });
  o += rect(278, 184, 188, 34, DIM, 3) + t(372, 205, 'Checksum (16 bits)', { anchor: 'middle', size: 11, bold: true });
  o += rect(466, 184, 188, 34, DIM, 3) + t(560, 205, 'Urgent Pointer (16 bits)', { anchor: 'middle', size: 11, bold: true });
  o += rect(278, 218, 376, 32, 'var(--surface)', 3) + t(466, 238, 'Options + Padding (0 to 40 bytes, multiple of 4 B)', { anchor: 'middle', size: 10, fill: 'var(--ink2)' });
  o += rect(278, 250, 376, 32, DIM, 3) + t(466, 270, 'Application Byte Stream (TCP Payload)', { anchor: 'middle', size: 11, fill: 'var(--ink2)' });
  return o + '</svg>';
})();

/* SVG 3: TCP 3-Way Handshake and 4-Way Teardown */
var handshakeSvg = (function () {
  var o = '<svg viewBox="0 0 680 285" role="img" aria-label="Left: TCP 3-way handshake exchanging SYN (seq x), SYN-ACK (seq y, ack x+1), and ACK (seq x+1, ack y+1) to reach ESTABLISHED. Right: TCP 4-way teardown exchanging FIN, ACK, FIN, and ACK with TIME_WAIT lasting 2 MSL on the active closer." style="' + S + ';max-width:680px;width:100%">';
  // Left Panel: 3-Way Handshake
  o += rect(10, 10, 322, 264, 'var(--surface)', 8) + t(171, 30, 'TCP 3-Way Handshake (Connection Setup)', { anchor: 'middle', size: 12, bold: true, fill: ACC });
  o += rect(34, 42, 74, 26, HI, 4) + t(71, 59, 'Client', { anchor: 'middle', size: 11, bold: true });
  o += rect(234, 42, 74, 26, OK, 4) + t(271, 59, 'Server', { anchor: 'middle', size: 11, bold: true });
  o += line(71, 68, 71, 256, 'var(--ink2)', 1.8) + line(271, 68, 271, 256, 'var(--ink2)', 1.8);
  o += t(28, 92, 'SYN_SENT', { size: 9, fill: 'var(--ink2)' }) + t(276, 92, 'LISTEN', { size: 9, fill: 'var(--ink2)' });
  o += arrow(71, 90, 271, 126, ACC) + t(171, 96, '1. SYN, Seq = 1000', { anchor: 'middle', size: 10, bold: true });
  o += t(276, 134, 'SYN_RCVD', { size: 9, fill: 'var(--ink2)' });
  o += arrow(271, 140, 71, 178, ACC) + t(171, 150, '2. SYN+ACK, Seq = 5000, Ack = 1001', { anchor: 'middle', size: 10, bold: true });
  o += t(18, 192, 'ESTABLISHED', { size: 9, bold: true, fill: ACC });
  o += arrow(71, 196, 271, 232, ACC) + t(171, 206, '3. ACK, Seq = 1001, Ack = 5001', { anchor: 'middle', size: 10, bold: true });
  o += t(252, 248, 'ESTABLISHED', { size: 9, bold: true, fill: ACC });

  // Right Panel: 4-Way Teardown
  o += rect(348, 10, 322, 264, 'var(--surface)', 8) + t(509, 30, 'TCP 4-Way Teardown (Graceful Close)', { anchor: 'middle', size: 12, bold: true, fill: ACC });
  o += rect(372, 42, 74, 26, HI, 4) + t(409, 59, 'Client', { anchor: 'middle', size: 11, bold: true });
  o += rect(572, 42, 74, 26, OK, 4) + t(609, 59, 'Server', { anchor: 'middle', size: 11, bold: true });
  o += line(409, 68, 409, 256, 'var(--ink2)', 1.8) + line(609, 68, 609, 256, 'var(--ink2)', 1.8);
  o += arrow(409, 86, 609, 114, ACC) + t(509, 92, '1. FIN, Seq = u', { anchor: 'middle', size: 10, bold: true });
  o += arrow(609, 124, 409, 152, 'var(--ink2)') + t(509, 130, '2. ACK, Ack = u + 1 (Half-close)', { anchor: 'middle', size: 10 });
  o += arrow(609, 168, 409, 196, ACC) + t(509, 174, '3. FIN, Seq = v', { anchor: 'middle', size: 10, bold: true });
  o += arrow(409, 206, 609, 234, 'var(--ink2)') + t(509, 212, '4. ACK, Ack = v + 1', { anchor: 'middle', size: 10 });
  o += rect(354, 224, 108, 32, HI, 4, ACC) + t(408, 238, 'TIME_WAIT', { anchor: 'middle', size: 9, bold: true, fill: ACC }) + t(408, 250, 'Waits 2 × MSL', { anchor: 'middle', size: 9 });
  o += t(614, 246, 'CLOSED', { size: 9, bold: true });
  return o + '</svg>';
})();

/* SVG 4: TCP Congestion Control (Slow Start, AIMD, 3-Dup-ACK vs Timeout) */
var congestionSvg = (function () {
  var o = '<svg viewBox="0 0 680 260" role="img" aria-label="Graph of TCP congestion window cwnd in MSS versus transmission rounds. Slow Start grows exponentially from 1 to 8 MSS, reaches ssthresh, enters Congestion Avoidance with linear growth (+1 MSS per RTT) to 12 MSS, drops to 6 MSS on 3 duplicate ACKs (TCP Reno Fast Recovery), grows linearly to 10 MSS, and drops to 1 MSS on Timeout with ssthresh set to 5 MSS." style="' + S + ';max-width:680px;width:100%">';
  o += t(340, 20, 'TCP Reno Congestion Window (cwnd) Evolution Across RTT Rounds', { anchor: 'middle', size: 13, bold: true });
  // Axes
  o += arrow(56, 220, 646, 220, 'var(--ink2)') + arrow(56, 220, 56, 36, 'var(--ink2)');
  o += t(340, 250, 'Transmission Round (RTT)', { anchor: 'middle', size: 11, bold: true });
  o += t(26, 130, 'cwnd', { anchor: 'middle', size: 11, bold: true }) + t(26, 144, '(MSS)', { anchor: 'middle', size: 10, fill: 'var(--ink2)' });
  // Grid & Y labels (0 to 12 MSS; y = 220 - mss * 14)
  [0, 2, 4, 6, 8, 10, 12].forEach(function (m) {
    var y = 220 - m * 14;
    o += line(56, y, 636, y, 'var(--line)', 0.7, m > 0);
    o += t(48, y + 4, String(m), { anchor: 'end', size: 10, fill: 'var(--ink2)' });
  });
  // ssthresh dashed line at 8 MSS (rounds 1-8)
  o += line(90, 220 - 8 * 14, 340, 220 - 8 * 14, ACC, 1.4, true);
  o += t(145, 220 - 8 * 14 - 6, 'Initial ssthresh = 8', { size: 10, bold: true, fill: ACC });
  // Points: (round, cwnd) -> x = 56 + round * 34, y = 220 - cwnd * 14
  var pts = [
    [1, 1], [2, 2], [3, 4], [4, 8], // Slow start
    [5, 9], [6, 10], [7, 11], [8, 12], // AIMD linear
    [9, 6], [10, 7], [11, 8], [12, 9], [13, 10], // 3-Dup-ACK -> Reno halves to 6, linear
    [14, 1], [15, 2], [16, 4], [17, 5] // Timeout -> cwnd=1, ssthresh=5
  ];
  for (var i = 0; i < pts.length - 1; i++) {
    var x1 = 56 + pts[i][0] * 34, y1 = 220 - pts[i][1] * 14;
    var x2 = 56 + pts[i + 1][0] * 34, y2 = 220 - pts[i + 1][1] * 14;
    var drop = pts[i + 1][1] < pts[i][1];
    o += line(x1, y1, x2, y2, ACC, drop ? 1.8 : 2.4, drop);
  }
  pts.forEach(function (p) {
    var x = 56 + p[0] * 34, y = 220 - p[1] * 14;
    o += circ(x, y, 4, p[1] === 12 || p[1] === 10 && p[0] === 13 ? HI : OK, ACC);
    o += t(x, 234, String(p[0]), { anchor: 'middle', size: 9, fill: 'var(--ink2)' });
  });
  // Annotations
  o += rect(84, 168, 92, 30, OK, 4) + t(130, 181, 'Slow Start', { anchor: 'middle', size: 10, bold: true }) + t(130, 193, 'Exp (×2/RTT)', { anchor: 'middle', size: 9 });
  o += rect(206, 42, 112, 30, HI, 4) + t(262, 55, 'Congestion Avoid.', { anchor: 'middle', size: 10, bold: true }) + t(262, 67, 'Linear (+1/RTT)', { anchor: 'middle', size: 9 });
  o += t(354, 48, '3 Dup ACKs →', { size: 10, bold: true, fill: ACC }) + t(354, 61, 'ssthresh = 6, cwnd = 6', { size: 9 });
  o += t(512, 74, 'Timeout →', { size: 10, bold: true, fill: ACC }) + t(512, 87, 'ssthresh = 5, cwnd = 1', { size: 9 });
  return o + '</svg>';
})();

/* SVG 5: TCP Socket Programming Lifecycle */
var socketFlowSvg = (function () {
  var o = '<svg viewBox="0 0 680 280" role="img" aria-label="TCP socket programming API call sequence. Server calls socket(), bind(), listen(), and blocks in accept(). Client calls socket() and connect(), completing the 3-way handshake. Both exchange data via send()/recv() and finish with close()." style="' + S + ';max-width:680px;width:100%">';
  o += t(175, 22, 'TCP Server (Passive Open)', { anchor: 'middle', size: 13, bold: true, fill: ACC });
  o += t(505, 22, 'TCP Client (Active Open)', { anchor: 'middle', size: 13, bold: true, fill: ACC });
  var sSteps = [
    [34, '1. socket()', 'Create TCP socket (SOCK_STREAM)', DIM],
    [76, '2. bind()', 'Attach local IP + well-known Port', DIM],
    [118, '3. listen()', 'Mark socket passive; set backlog queue', DIM],
    [160, '4. accept()', 'Blocks until client connects → new connfd', HI],
    [206, '5. recv() / send()', 'Read request & write response bytes', OK],
    [244, '6. close()', 'Send FIN & release socket descriptor', DIM]
  ];
  sSteps.forEach(function (s, i) {
    o += rect(40, s[0], 270, 30, s[3], 5) + t(52, s[0] + 19, s[1], { size: 11, bold: true, mono: true }) + t(175, s[0] + 19, s[2], { size: 9, fill: 'var(--ink2)' });
    if (i < sSteps.length - 1) o += arrow(175, s[0] + 30, 175, sSteps[i + 1][0], 'var(--ink2)');
  });
  var cSteps = [
    [118, '1. socket()', 'Create TCP socket (OS assigns ephemeral port)', DIM],
    [160, '2. connect()', 'Initiate 3-way handshake to server IP:Port', HI],
    [206, '3. send() / recv()', 'Send request & read server response', OK],
    [244, '4. close()', 'Close connection (4-way teardown)', DIM]
  ];
  cSteps.forEach(function (c, i) {
    o += rect(370, c[0], 274, 30, c[3], 5) + t(380, c[0] + 19, c[1], { size: 11, bold: true, mono: true }) + t(488, c[0] + 19, c[2], { size: 9, fill: 'var(--ink2)' });
    if (i < cSteps.length - 1) o += arrow(505, c[0] + 30, 505, cSteps[i + 1][0], 'var(--ink2)');
  });
  // Cross arrows
  o += arrow(370, 175, 310, 175, ACC) + t(340, 169, '3-Way', { anchor: 'middle', size: 9, bold: true, fill: ACC });
  o += arrow(370, 217, 310, 217, ACC) + arrow(310, 227, 370, 227, ACC);
  o += arrow(370, 259, 310, 259, 'var(--ink2)', true) + t(340, 253, 'FIN', { anchor: 'middle', size: 9, fill: 'var(--ink2)' });
  return o + '</svg>';
})();

/* SVG 6: DNS Hierarchy Resolution & DHCP DORA Exchange */
var dnsDoraSvg = (function () {
  var o = '<svg viewBox="0 0 680 265" role="img" aria-label="Left: DNS iterative resolution where the local resolver queries Root, then TLD (.in), then Authoritative DNS server on UDP port 53. Right: DHCP DORA 4-step exchange (Discover, Offer, Request, Acknowledge) between client on UDP port 68 and server on UDP port 67." style="' + S + ';max-width:680px;width:100%">';
  // Left: DNS
  o += rect(10, 10, 326, 245, 'var(--surface)', 8) + t(173, 30, 'DNS Resolution (UDP/TCP Port 53)', { anchor: 'middle', size: 12, bold: true, fill: ACC });
  o += rect(24, 108, 86, 48, HI, 5) + t(67, 128, 'Local DNS', { anchor: 'middle', size: 10, bold: true }) + t(67, 143, 'Resolver', { anchor: 'middle', size: 10 });
  o += rect(206, 44, 116, 38, OK, 5) + t(264, 60, '1. Root Server (.)', { anchor: 'middle', size: 10, bold: true }) + t(264, 74, 'Refers to .in TLD', { anchor: 'middle', size: 9, fill: 'var(--ink2)' });
  o += rect(206, 112, 116, 38, OK, 5) + t(264, 128, '2. TLD Server (.in)', { anchor: 'middle', size: 10, bold: true }) + t(264, 142, 'Refers to bpsc.bih', { anchor: 'middle', size: 9, fill: 'var(--ink2)' });
  o += rect(206, 180, 116, 38, HI, 5, ACC) + t(264, 196, '3. Authoritative NS', { anchor: 'middle', size: 10, bold: true }) + t(264, 210, 'Returns A record IP', { anchor: 'middle', size: 9, fill: 'var(--ink2)' });
  o += arrow(110, 118, 206, 63, ACC) + arrow(110, 132, 206, 132, ACC) + arrow(110, 146, 206, 198, ACC);
  o += t(173, 240, 'Client → Local = Recursive; Local → Hierarchy = Iterative', { anchor: 'middle', size: 9.5, fill: 'var(--ink2)' });

  // Right: DHCP DORA
  o += rect(348, 10, 322, 245, 'var(--surface)', 8) + t(509, 30, 'DHCP DORA Process (UDP Ports 68 ↔ 67)', { anchor: 'middle', size: 12, bold: true, fill: ACC });
  o += rect(366, 44, 86, 26, HI, 4) + t(409, 61, 'Client (68)', { anchor: 'middle', size: 10, bold: true });
  o += rect(566, 44, 86, 26, OK, 4) + t(609, 61, 'Server (67)', { anchor: 'middle', size: 10, bold: true });
  o += line(409, 70, 409, 232, 'var(--ink2)', 1.8) + line(609, 70, 609, 232, 'var(--ink2)', 1.8);
  o += arrow(409, 90, 609, 106, ACC) + t(509, 89, 'D — DHCP Discover (Broadcast)', { anchor: 'middle', size: 10, bold: true });
  o += arrow(609, 126, 409, 142, 'var(--ink2)') + t(509, 125, 'O — DHCP Offer (IP + Subnet + GW)', { anchor: 'middle', size: 10, bold: true });
  o += arrow(409, 162, 609, 178, ACC) + t(509, 161, 'R — DHCP Request (Broadcast)', { anchor: 'middle', size: 10, bold: true });
  o += arrow(609, 198, 409, 214, 'var(--ink2)') + t(509, 197, 'A — DHCP Acknowledge (Lease Active)', { anchor: 'middle', size: 10, bold: true });
  o += t(509, 240, 'Assigns IP, Subnet Mask, Default Gateway & DNS Server', { anchor: 'middle', size: 9.5, fill: 'var(--ink2)' });
  return o + '</svg>';
})();

BEA.reg.lesson({
  id: 'cs-cn-transport-application',
  title: 'Transport and Application Layers: TCP, UDP, Ports, Protocols, Sockets and Wireless',
  kind: 'full',
  verifiedNote: 'All protocol header fields, port numbers, state transitions, congestion-control formulas and worked numericals are verified against Behrouz A. Forouzan (Data Communications and Networking, 5th ed.), Kurose & Ross (Computer Networking: A Top-Down Approach, 8th ed.), Tanenbaum & Wetherall (5th ed.), IETF RFCs (RFC 768, 793, 9293, 2131, 9110, 5321, 1035), and NCERT Class 12 Computer Science. Practice questions are AI-generated (labelled).',
  intro: {
    about: 'A complete, textbook-standard chapter covering OSI Layer 4 (Transport) and Layer 7 (Application), plus modern wireless, cellular and VPN technologies. You will master process-to-process delivery with 16-bit ports, UDP vs TCP headers and reliability, the TCP 3-way handshake and 4-way teardown, sliding-window flow control and AIMD congestion control, Client-Server vs P2P models and socket APIs, Web/File/Email/Naming/Management protocols (HTTP, HTTPS, FTP, SMTP, POP3, IMAP, MIME, DNS, Telnet, SSH, SNMP, DHCP), and Bluetooth, Wi-Fi, 1G–5G cellular and VPNs.',
    why: 'Transport and Application layers account for the largest share of conceptual and numerical Computer Networks questions in Bihar STET Paper II (Computer Science) and BPSC TRE Higher Secondary Computer Science. Examiners repeatedly test well-known port numbers, UDP vs TCP header sizes, 3-way handshake sequence numbers, Slow Start and congestion avoidance calculations, HTTP status codes, FTP dual ports, DNS record types, DHCP DORA, and Bluetooth/Wi-Fi/5G fundamentals.',
    outcomes: [
      'Explain process-to-process delivery, classify any 16-bit port number into Well-Known, Registered or Ephemeral ranges, and contrast UDP 2-tuple vs TCP 4-tuple demultiplexing.',
      'Compare UDP (8-byte header, connectionless) and TCP (20-byte minimum header, byte-stream reliable) and compute UDP checksums, TCP HLEN, and sequence/acknowledgment numbers.',
      'Trace the TCP 3-way handshake (SYN, SYN-ACK, ACK) and 4-way teardown (FIN/ACK, TIME_WAIT = 2 × MSL) with exact sequence and acknowledgment numbers.',
      'Solve numerical problems on TCP sliding-window flow control (rwnd) and congestion control (cwnd, Slow Start, Congestion Avoidance AIMD, ssthresh, Fast Retransmit and Fast Recovery).',
      'Distinguish Client-Server and P2P architectures, compute file distribution times, and trace the TCP/UDP socket programming lifecycle.',
      'Identify the exact ports, transport protocols, commands, status codes and workflows of HTTP/HTTPS, FTP, SMTP, POP3, IMAP, MIME, DNS, Telnet, SSH, SNMP and DHCP.',
      'Explain Bluetooth piconets/scatternets, Wi-Fi 802.11 bands, 1G to 5G cellular evolution, and VPN encrypted tunnelling.'
    ],
    prereq: [
      'CN.2 OSI and TCP/IP layered models, encapsulation/decapsulation, and PDU names (Segment, Packet, Frame)',
      'CN.4 IPv4 addressing, subnetting, and Network-layer host-to-host delivery',
      'Basic binary addition, powers of 2 (2^{16} = 65,536), and simple algebra'
    ]
  },
  topics: [
    {
      id: 't1',
      title: '1. Transport Layer Role, Process-to-Process Delivery, 16-Bit Ports and Multiplexing',
      level: 1,
      blocks: [
        { t: 'p', text: 'The Network layer (IP) solves **host-to-host** delivery: it routes a packet from a source computer in Patna to a destination server in Mumbai. Yet a modern computer runs dozens of networked programs simultaneously — a web browser with ten tabs, an email client, a video call, and a background file download. All of them share the same IP address. The **Transport layer (Layer 4)** extends host-to-host delivery to **process-to-process** delivery, ensuring that each incoming message lands inside the exact running application (**process**) meant to receive it.' },
        { t: 'p', text: 'Transport-layer protocols run strictly on the **end hosts** (client and server), never on intermediate routers. Routers inspect only up to Layer 3 (IP) and forward packets without opening the Layer-4 header (except specialised firewalls or NAT boxes). Because of this end-to-end architecture, the Transport layer can provide reliable delivery, ordering, flow control and congestion control even over an unreliable, best-effort IP network.' },
        { t: 'callout', kind: 'analogy', title: 'Host IP vs Port Number: The Apartment Building Analogy', text: 'Think of an **IP address** as the street address of a 20-flat apartment building in Kankarbagh, Patna. The postal service (Network layer) delivers every letter to the building gate. Inside the building, the caretaker (Transport layer) reads the **flat number** (**port number**) on each envelope and drops it into the exact family mailbox (**socket**). Without the flat number, letters for Flat 101 and Flat 405 would pile up mixed together at the gate.' },
        { t: 'h', text: '16-Bit Port Numbers and IANA Ranges' },
        { t: 'p', text: 'To identify sending and receiving processes unambiguously, TCP and UDP stamp every segment with a **16-bit Source Port** and a **16-bit Destination Port**. Because each port field is 16 bits wide, there are exactly `2^{16} = 65,536` possible port numbers, ranging from **0 to 65,535**. The Internet Assigned Numbers Authority (**IANA**) divides this space into three official ranges:' },
        { t: 'table', title: 'IANA 16-Bit Port Number Ranges', head: ['Range Name', 'Port Numbers', 'Count', 'Who Uses Them', 'Examples'], rows: [
          ['Well-Known (System) Ports', '0 – 1,023', '1,024', 'Assigned by IANA to core standard services; require OS admin/root privilege to bind', 'FTP (20/21), SSH (22), Telnet (23), SMTP (25), DNS (53), HTTP (80), HTTPS (443)'],
          ['Registered (User) Ports', '1,024 – 49,151', '48,128', 'Registered by vendors/organisations with IANA for specific software; no root required', 'MS SQL (1433), Oracle (1521), MySQL (3306), RDP (3389), PostgreSQL (5432), HTTP-alt (8080)'],
          ['Dynamic / Private / Ephemeral Ports', '49,152 – 65,535', '16,384', 'Temporarily assigned by the client OS for outgoing connections; never permanently reserved', 'Browser tab source port (e.g., 51422), temporary FTP passive data ports']
        ] },
        { t: 'h', text: 'Multiplexing and Demultiplexing' },
        { t: 'p', text: 'Every network process communicates through a software door called a **socket**, uniquely tied to a port number. **Multiplexing** happens at the **sender**: the Transport layer gathers application data chunks from multiple sockets, attaches a Transport header (including source and destination port numbers) to each chunk to form a **segment** (TCP) or **datagram** (UDP), and passes all of them down to the single Network layer (IP).' },
        { t: 'p', text: '**Demultiplexing** happens at the **receiver**: the Transport layer inspects the port fields in each arriving segment and delivers its payload upward to the exact matching socket. Crucially, UDP and TCP identify sockets differently:' },
        { t: 'list', items: [
          '**Connectionless (UDP) Demultiplexing — 2-Tuple:** A UDP socket is identified only by **(Destination IP, Destination Port)**. If two different clients send UDP datagrams to the same server IP and port 53, both datagrams enter the **same** UDP server socket. The server reads the source IP and source port from each datagram to know where to send its reply.',
          '**Connection-Oriented (TCP) Demultiplexing — 4-Tuple:** A TCP connection socket is uniquely identified by **(Source IP, Source Port, Destination IP, Destination Port)**. If two clients — or even two browser tabs on the same laptop — connect to the same web server on port 80, the server creates two **separate** TCP sockets because their Source IP or Source Port differs.'
        ] },
        { t: 'svg', svg: muxSvg, title: 'Transport-Layer Multiplexing, Demultiplexing and 16-Bit Port Space', caption: 'Multiple processes share one IP link via multiplexing at the sender and port-based demultiplexing at the receiver.' },
        { t: 'callout', kind: 'trap', title: 'Exam Trap: Port Size and Highest Port Number', text: 'Students frequently write `65,536` as the highest valid port number. Because counting starts at **0**, the valid port range is **0 to 65,535** (`2^{16} − 1`). Also remember that **socket address** means **IP address + Port number** (e.g., `192.168.1.10:443`), not just the port alone.' },
        { t: 'example', n: '1.1', level: 1, title: 'Classifying Port Numbers and Verifying IANA Range Sizes', problem: 'Classify the port numbers `22`, `3306`, `52410`, and `1024` into IANA ranges, and verify that the three ranges sum to `2^{16}` total ports.', recognise: 'Check boundaries: Well-Known = 0–1023, Registered = 1024–49151, Ephemeral = 49152–65535.', method: 'Compare each port against the boundary values and compute `(high − low + 1)` for each range.', steps: [
          'Port `22` (SSH) lies in `0 – 1,023` → **Well-Known** port.',
          'Port `1024` is the exact lower boundary of `1,024 – 49,151` → **Registered** port (not well-known!).',
          'Port `3306` (MySQL) lies in `1,024 – 49,151` → **Registered** port.',
          'Port `52410` lies in `49,152 – 65,535` → **Dynamic / Ephemeral** port.',
          'Range counts: Well-Known = `1023 − 0 + 1 = 1,024`; Registered = `49151 − 1024 + 1 = 48,128`; Ephemeral = `65535 − 49152 + 1 = 16,384`.',
          'Total = `1,024 + 48,128 + 16,384 = 65,536 = 2^{16}`.'
        ], answer: '22 = Well-Known; 1024 & 3306 = Registered; 52410 = Ephemeral; total = 65,536 ports.', verify: '1024 = 2^{10}, 16384 = 2^{14}, and 1024 + 48128 + 16384 = 65536.' },
        { t: 'example', n: '1.2', level: 2, title: 'TCP 4-Tuple vs UDP 2-Tuple Demultiplexing on a Busy Server', problem: 'A web server at IP `203.0.113.5` runs HTTPS on TCP port `443` and DNS on UDP port `53`. Host A (`198.51.100.10`) opens two HTTPS tabs using client ports `50101` and `50102`, and Host B (`198.51.100.20`) opens one HTTPS tab using client port `50101`. Meanwhile, both Host A and Host B send DNS queries to port `53`. How many distinct server sockets handle the HTTPS connections vs the DNS queries?', recognise: 'TCP demultiplexes by 4-tuple `(Src IP, Src Port, Dst IP, Dst Port)`; UDP demultiplexes by 2-tuple `(Dst IP, Dst Port)`.', method: 'List the identifying tuple for every flow and count unique tuples.', steps: [
          'HTTPS flow 1 (Host A tab 1): `(198.51.100.10, 50101, 203.0.113.5, 443)`.',
          'HTTPS flow 2 (Host A tab 2): `(198.51.100.10, 50102, 203.0.113.5, 443)` — differs in Source Port.',
          'HTTPS flow 3 (Host B tab 1): `(198.51.100.20, 50101, 203.0.113.5, 443)` — differs in Source IP (same source port `50101` is completely valid because Source IP differs!).',
          'All 3 HTTPS 4-tuples are distinct → **3 active TCP connection sockets** (plus 1 listening socket).',
          'DNS queries from both Host A and Host B share destination 2-tuple `(203.0.113.5, 53)` → **1 shared UDP socket** handles both.'
        ], answer: '3 separate TCP connection sockets for HTTPS; 1 shared UDP socket for DNS.', verify: 'Even though Host A and Host B both chose ephemeral port 50101, their Source IPs differ, so their TCP 4-tuples never collide.' },
        { t: 'hinglish', text: '**Hinglish recap:** IP address computer (host) tak packet pahunchata hai, lekin **Transport layer** 16-bit **port number** ki madad se sahi app (process) tak data pahunchata hai — isi ko **process-to-process delivery** kehte hain. Total `65,536` ports (`0–65535`) teen hisson mein bate hain: **Well-Known (0–1023)**, **Registered (1024–49151)**, aur **Ephemeral (49152–65535)**. Sender par sab apps ka data jodna **multiplexing** hai aur receiver par sahi socket ko baantna **demultiplexing**.' }
      ]
    },
    {
      id: 't2',
      title: '2. UDP (User Datagram Protocol): 8-Byte Header, Checksum and Real-Time Use Cases',
      level: 1,
      blocks: [
        { t: 'p', text: '**UDP (User Datagram Protocol, RFC 768)** is the minimalist, no-frills transport protocol of the TCP/IP suite. It does only the bare minimum required of a Transport layer: **multiplexing/demultiplexing** via port numbers and lightweight **error detection** via a 16-bit checksum. UDP is **connectionless** (no handshake before sending), **unreliable** (no acknowledgments, no retransmissions, no guaranteed order), and provides **no flow control** and **no congestion control**.' },
        { t: 'p', text: 'Each write by an application to a UDP socket produces one discrete **UDP datagram** that preserves **message boundaries** — if a sender calls `sendto()` twice with 100 bytes each, the receiver reads two distinct 100-byte messages (unlike TCP, which merges writes into a continuous byte stream). Because UDP never holds data waiting for retransmissions or handshake round-trips, it delivers the lowest possible latency and header overhead.' },
        { t: 'h', text: 'The Fixed 8-Byte UDP Header' },
        { t: 'p', text: 'Every UDP header has a **fixed length of exactly 8 bytes** (64 bits), divided into four 16-bit (2-byte) fields. There are no options, no flags, and no sequence numbers:' },
        { t: 'table', title: 'Fields of the 8-Byte UDP Header', head: ['Field', 'Size', 'Range / Value', 'Exact Purpose'], rows: [
          ['Source Port', '16 bits (2 B)', '0 – 65,535', 'Port of the sending process; set to `0` if no reply is expected'],
          ['Destination Port', '16 bits (2 B)', '0 – 65,535', 'Port of the receiving process on the destination host'],
          ['Length', '16 bits (2 B)', '8 – 65,535 bytes', 'Total length of **UDP header (8 B) + UDP payload** in bytes; minimum value is `8`'],
          ['Checksum', '16 bits (2 B)', 'Ones-complement sum', 'Detects bit errors over pseudo-header + UDP header + data; optional in IPv4 (`0` = unused), **mandatory in IPv6**']
        ] },
        { t: 'formula', name: 'UDP Total Length and Max Payload (over IPv4)', html: 'UDP Length = 8 + Payload &nbsp;&nbsp;&nbsp; Max Payload (IPv4) = 65,535 &minus; 20 (IPv4) &minus; 8 (UDP) = 65,507 bytes', vars: [['8', 'fixed UDP header size in bytes'], ['20', 'minimum IPv4 header size in bytes'], ['65,507', 'maximum user data in a single IPv4 UDP datagram']] },
        { t: 'h', text: 'UDP Checksum and the Pseudo-Header' },
        { t: 'p', text: 'To compute the UDP checksum, the sender divides the data into 16-bit words, adds them using **ones-complement arithmetic** (wrapping any carry out of the 16th bit back into the least significant bit), and takes the bitwise ones-complement (flips all 0s and 1s) of the final sum. Crucially, UDP prepends a temporary 12-byte **pseudo-header** (not actually transmitted on the wire) containing the Source IP (4 B), Destination IP (4 B), Zero byte (1 B), Protocol number (`17` for UDP, 1 B), and UDP Length (2 B). Including the IP addresses catches packets misdelivered by a corrupted IP header. If the payload has an odd number of bytes, a temporary `0x00` padding byte is appended for checksum calculation only. At the receiver, summing all 16-bit words plus the received checksum must yield **all 1s** (`0xFFFF`); otherwise an error occurred and the datagram is silently dropped.' },
        { t: 'h', text: 'When UDP Beats TCP: Classic Exam Use Cases' },
        { t: 'list', items: [
          '**DNS (Port 53):** A single short query and a single short reply. Running a TCP 3-way handshake would triple the delay for a 40-byte lookup. (DNS falls back to TCP only for zone transfers or responses larger than 512 bytes without EDNS.)',
          '**VoIP and Video Conferencing (Zoom, WhatsApp calls, RTP):** Live voice and video are **delay-sensitive** but **loss-tolerant**. A packet arriving 400 ms late after a TCP retransmission is useless — it is far better to drop a tiny audio glitch and keep playing live.',
          '**Online Multiplayer Gaming:** Player coordinates update 30–60 times per second; if position packet #14 is lost, packet #15 already supersedes it.',
          '**Live Streaming & Broadcast/Multicast (IPTV, RIP, DHCP):** TCP is strictly unicast (one-to-one), whereas UDP natively supports **broadcast** (e.g., DHCP Discover) and **multicast** (sending one video stream to thousands of viewers).',
          '**Lightweight Network Services:** **DHCP** (ports 67/68), **SNMP** (ports 161/162), **TFTP** (port 69), and **QUIC / HTTP/3** (which builds its own fast reliability and encryption on top of UDP port 443).'
        ] },
        { t: 'callout', kind: 'analogy', title: 'UDP Is a Postcard; TCP Is Registered Mail', text: 'Sending a **UDP datagram** is like dropping a postcard into a postbox: cheap, instant, zero paperwork, no signature on delivery — and if two postcards are mailed, the second might arrive before the first, or one might vanish. **TCP** is registered speed-post with a signed receipt, tracking number, and automatic resending if lost.' },
        { t: 'callout', kind: 'exam', title: 'STET & TRE High-Frequency UDP Facts', text: 'Memorise four numbers for UDP: (1) Header size = **8 bytes** (fixed); (2) IP Protocol field number for UDP = **17** (TCP is **6**); (3) Checksum is **optional in IPv4** (`0x0000` means disabled) but **mandatory in IPv6**; (4) UDP provides **error detection** (checksum) but **no error correction or retransmission**.' },
        { t: 'example', n: '2.1', level: 1, title: 'Decoding a UDP Header in Hexadecimal', problem: 'A captured UDP header in hexadecimal is `0x04D2 0x0035 0x0028 0xA1B2`. Find (a) the source port, (b) the destination port and likely application protocol, (c) the payload length in bytes, and (d) the UDP header overhead percentage.', recognise: 'The 8-byte UDP header consists of four 2-byte (4-hex-digit) fields: Src Port, Dst Port, Total Length, Checksum.', method: 'Convert each 16-bit hex group to decimal; subtract 8 bytes from Total Length for payload.', steps: [
          'Source Port = `0x04D2` = `4 × 256 + 13 × 16 + 2 = 1024 + 208 + 2 = 1234` (a Registered port).',
          'Destination Port = `0x0035` = `3 × 16 + 5 = 53` → **DNS** (Domain Name System).',
          'Total UDP Length = `0x0028` = `2 × 16 + 8 = 40` bytes.',
          'Payload length = `Total Length − 8 = 40 − 8 = 32` bytes.',
          'UDP header overhead = `(8 / 40) × 100% = 20%`.'
        ], answer: 'Src Port = 1234; Dst Port = 53 (DNS); Payload = 32 bytes; UDP overhead = 20%.', verify: '8 B header + 32 B payload = 40 B = 0x0028.' },
        { t: 'example', n: '2.2', level: 2, title: 'Computing a 16-Bit Ones-Complement UDP Checksum', problem: 'Compute the 16-bit ones-complement checksum for three 16-bit words: `0x6660`, `0x5555`, and `0x8F0C`. Then verify how the receiver checks the result.', recognise: 'UDP checksum = bitwise complement of the ones-complement sum (with end-around carry).', method: 'Add words in binary/hex; if sum exceeds `0xFFFF`, add the carry back to the LSB; invert all bits.', steps: [
          'Add word 1 and word 2: `0x6660 + 0x5555 = 0xBBB5` (no carry out of bit 16).',
          'Add word 3: `0xBBB5 + 0x8F0C = 0x14AC1`. The leading `1` is a carry out of the 16-bit field.',
          'Wrap the carry back (end-around carry): `0x4AC1 + 0x0001 = 0x4AC2`.',
          'Take the ones-complement (subtract from `0xFFFF`): `0xFFFF − 0x4AC2 = 0xB53D`. This is the transmitted **Checksum**.',
          'Receiver check: adds all three words + checksum = `0x4AC2 + 0xB53D = 0xFFFF` (all 1s) → no error detected!'
        ], answer: 'Checksum = `0xB53D`; receiver sum = `0xFFFF` (valid).', verify: '0x4 + 0xB = F, 0xA + 0x5 = F, 0xC + 0x3 = F, 0x2 + 0xD = F → 0xFFFF.' },
        { t: 'hinglish', text: '**Hinglish recap:** **UDP** ek tez, halka aur **connectionless** protocol hai jiska header sirf **8 bytes** ka hota hai (Src Port, Dst Port, Length, Checksum). Ismein na handshake hai, na ACK, na retransmission — isliye **DNS, VoIP, live streaming, online gaming aur DHCP** mein UDP TCP se behtar kaam karta hai.' }
      ]
    },
    {
      id: 't3',
      title: '3. TCP (Transmission Control Protocol): 20-Byte Header, Flags and Byte-Stream Reliability',
      level: 2,
      blocks: [
        { t: 'p', text: '**TCP (Transmission Control Protocol, RFC 793 / RFC 9293)** is the workhorse reliable transport protocol of the Internet. Unlike UDP, TCP is **connection-oriented** (requires a 3-way handshake before data transfer), **full-duplex** (both ends can send and receive simultaneously over one connection), **point-to-point** (strictly one sender and one receiver — no broadcast or multicast), and **stream-oriented**.' },
        { t: 'p', text: 'Being **stream-oriented** means TCP treats application data as an unstructured sequence of numbered bytes rather than separate messages. TCP slices the byte stream into chunks up to the **Maximum Segment Size (MSS)** — typically `1,460 bytes` on standard 1,500-byte Ethernet (1,500 MTU − 20 B IPv4 − 20 B TCP = 1,460 B) — wraps each chunk with a TCP header, and numbers every byte so lost, duplicated, or out-of-order segments can be reassembled in exact order.' },
        { t: 'svg', svg: udpTcpHeaderSvg, title: 'UDP 8-Byte Header vs TCP 20-Byte Minimum Header', caption: 'TCP trades 12 extra minimum header bytes for sequence/acknowledgment numbers, control flags, and flow-control windowing.' },
        { t: 'h', text: 'Every Field of the TCP Header (20 to 60 Bytes)' },
        { t: 'table', title: 'TCP Header Fields and Exam Values', head: ['Field', 'Size', 'Details & Exam Notes'], rows: [
          ['Source & Destination Port', '16 + 16 bits', 'Identifies sending and receiving processes (0–65,535)'],
          ['Sequence Number', '32 bits', 'Byte number of the **first data byte** in this segment (or the ISN when `SYN = 1`)'],
          ['Acknowledgment Number', '32 bits', '**Next sequence number expected** by the receiver (valid only when `ACK = 1`); cumulative!'],
          ['Header Length (HLEN / Data Offset)', '4 bits', 'Header size in **32-bit (4-byte) words**. Minimum `5` (`5 × 4 = 20 B`); maximum `15` (`15 × 4 = 60 B`)'],
          ['Reserved', '6 bits (or 4 + ECN)', 'Reserved for future use (set to 0 in classic RFC 793; modern TCP uses CWR/ECE for ECN)'],
          ['Control Flags', '6 bits', '**URG, ACK, PSH, RST, SYN, FIN** — control connection state and special delivery'],
          ['Window Size (`rwnd`)', '16 bits', 'Number of bytes the receiver buffer can currently accept (max `65,535 B`, expandable via Window Scale option)'],
          ['Checksum', '16 bits', '**Mandatory** in both IPv4 and IPv6; covers 12-byte pseudo-header (Protocol = 6) + TCP header + data'],
          ['Urgent Pointer', '16 bits', 'Offset from Sequence Number pointing to the end of urgent data (valid only when `URG = 1`)'],
          ['Options & Padding', '0 – 40 bytes', 'Optional extensions: MSS, Window Scale, SACK, Timestamps; padded to a multiple of 4 bytes']
        ] },
        { t: 'h', text: 'The Six Classic TCP Control Flags (U-A-P-R-S-F)' },
        { t: 'list', items: [
          '**URG (Urgent):** Signals that the Urgent Pointer field is valid and urgent bytes (e.g., Ctrl+C interrupt in Telnet) should be delivered immediately.',
          '**ACK (Acknowledgment):** Signals that the Acknowledgment Number field is valid. Set to `1` on **every** TCP segment after the very first `SYN`.',
          '**PSH (Push):** Instructs the sender and receiver TCP stacks to flush buffered bytes immediately to the application without waiting to fill an MSS buffer (used in interactive typing).',
          '**RST (Reset):** Abruptly aborts a connection due to a fatal error, crashed host, or attempt to connect to a closed port — no 4-way teardown needed.',
          '**SYN (Synchronise):** Synchronises Initial Sequence Numbers (ISN) to initiate a new connection during the 3-way handshake.',
          '**FIN (Finish):** Gracefully signals that the sender has **no more data to send** (begins half-close / 4-way teardown).'
        ] },
        { t: 'callout', kind: 'shortcut', title: 'Mnemonic for TCP Flag Order (MSB to LSB)', text: 'Remember **"Unskilled Attackers Pester Real Security Folks"** → **U-A-P-R-S-F** (**URG, ACK, PSH, RST, SYN, FIN**).' },
        { t: 'h', text: 'How TCP Achieves Byte-Stream Reliability' },
        { t: 'p', text: 'TCP combines five mechanisms to guarantee exact, in-order delivery: (1) **Byte-level Sequence Numbers** to detect gaps and duplicates; (2) **Cumulative Acknowledgments** — sending `Ack = 5001` confirms that every byte up through `5000` has been received intact and the receiver now expects byte `5001`; (3) **Piggybacking** — carrying an ACK inside an outgoing data segment heading back to the peer to save packets; (4) **Adaptive Retransmission Timeout (RTO)** calculated from smoothed RTT (`EstimatedRTT` and `DevRTT`); and (5) **Fast Retransmit** triggered by 3 duplicate ACKs before the timer even expires.' },
        { t: 'callout', kind: 'mistake', title: 'Common Mistake: Counting Segments Instead of Bytes', text: 'TCP sequence numbers count **bytes**, NOT segments! If a segment starts at `Seq = 2001` and carries `500 bytes` of data, those bytes are numbered `2001` through `2500`, so the receiver replies with `Ack = 2501` (not `2002`). Only `SYN` and `FIN` consume 1 phantom sequence number even when carrying zero data bytes.' },
        { t: 'example', n: '3.1', level: 1, title: 'Calculating TCP Header Size and Options Length from HLEN', problem: 'A TCP segment arrives with its 4-bit Header Length (HLEN) field set to binary `1001` and total IP payload length (TCP segment size) of `536 bytes`. Find (a) the TCP header size in bytes, (b) the size of the TCP Options field, and (c) the application payload size.', recognise: 'HLEN stores the header length in 4-byte (32-bit) words; minimum base header is 20 bytes.', method: 'Convert binary HLEN to decimal, multiply by 4, subtract 20 for options, and subtract header from total segment size.', steps: [
          'Convert binary `1001_2` to decimal: `8 + 0 + 0 + 1 = 9` words.',
          'TCP Header Size = `9 × 4 = 36 bytes`.',
          'Options + Padding = `36 − 20 = 16 bytes`.',
          'Application Payload = `536 − 36 = 500 bytes`.'
        ], answer: 'Header = 36 B; Options = 16 B; Payload = 500 B.', verify: '36 B is between 20 B (min) and 60 B (max) and is a multiple of 4; 36 + 500 = 536 B.' },
        { t: 'example', n: '3.2', level: 2, title: 'Tracing TCP Sequence and Cumulative Acknowledgment Numbers', problem: 'Host A sends three consecutive TCP segments to Host B. Segment 1 has `Seq = 4001` and carries `400 bytes`; Segment 2 carries `600 bytes`; Segment 3 carries `500 bytes`. Suppose Segment 1 and Segment 3 arrive safely at Host B, but Segment 2 is lost in the network. Find (a) the Sequence Number of Segments 2 and 3, (b) the Ack sent by Host B after Segment 1 arrives, and (c) the Ack sent by Host B after Segment 3 arrives.', recognise: 'Each segment starts at `prev_seq + prev_bytes`; TCP ACKs are cumulative (they name the next contiguous byte needed).', method: 'Compute byte ranges for each segment, then find the first missing byte after Segment 3 arrives.', steps: [
          'Segment 1 covers bytes `4001` to `4400` (`4001 + 400 − 1 = 4400`). Next expected byte = `4401`.',
          'Segment 2 starts at `Seq = 4401` and covers `4401` to `5000` (600 bytes).',
          'Segment 3 starts at `Seq = 5001` and covers `5001` to `5500` (500 bytes).',
          'After Segment 1 arrives, Host B sends `Ack = 4401`.',
          'Segment 2 is lost, so when Segment 3 (`5001–5500`) arrives out of order, Host B buffers Segment 3 but still cannot acknowledge past the gap at `4401`. Thus Host B sends a **duplicate ACK**: `Ack = 4401`.',
          'Once Host A retransmits Segment 2 (`4401–5000`) and it arrives, Host B fills the gap and cumulatively acknowledges everything at once with `Ack = 5501`!'
        ], answer: 'Seg 2 Seq = 4401, Seg 3 Seq = 5001; Ack after Seg 1 = 4401; Ack after Seg 3 = 4401 (duplicate ACK); Ack after Seg 2 retransmit = 5501.', verify: 'Total bytes sent = 400 + 600 + 500 = 1500; 4001 + 1500 = 5501.' },
        { t: 'hinglish', text: '**Hinglish recap:** **TCP** reliable, connection-oriented aur full-duplex protocol hai. Iska header minimum **20 bytes** aur maximum **60 bytes** ka hota hai (kyunki 4-bit HLEN `5` se `15` words tak jaata hai). Yaad rakho: TCP mein Sequence Number **bytes** ginta hai, segments nahi — aur ACK hamesha **agla expected byte** batata hai (cumulative ACK).' }
      ]
    },
    {
      id: 't4',
      title: '4. TCP Connection Management: 3-Way Handshake, 4-Way Teardown and TIME_WAIT',
      level: 2,
      blocks: [
        { t: 'p', text: 'Before a single byte of application data can cross a TCP connection, both hosts must agree on initial sequence numbers, buffer sizes (`rwnd`), and options such as MSS. TCP achieves this through a **3-way handshake** (connection establishment) and ends the session cleanly through a **4-way teardown** (connection termination). Because each direction of a full-duplex TCP stream can be closed independently, teardown requires four steps instead of three.' },
        { t: 'svg', svg: handshakeSvg, title: 'TCP 3-Way Handshake and 4-Way Graceful Teardown', caption: 'SYN and FIN each consume 1 sequence number; TIME_WAIT on the active closer protects the network against delayed duplicate segments.' },
        { t: 'h', text: 'Step-by-Step: The TCP 3-Way Handshake' },
        { t: 'list', items: [
          '**Step 1 — SYN (Client → Server):** The server sits in the `LISTEN` state (passive open). The client chooses a random 32-bit **Initial Sequence Number (ISN)**, say `x`, sends a segment with `SYN = 1, ACK = 0, Seq = x`, and moves to `SYN_SENT`. Randomising the ISN prevents old segments from a previous connection on the same ports from being misread as new data and defends against spoofing. Although this segment carries 0 data bytes, the **SYN flag consumes 1 sequence number**.',
          '**Step 2 — SYN-ACK (Server → Client):** The server allocates TCP buffers/variables, picks its own random ISN `y`, sends `SYN = 1, ACK = 1, Seq = y, Ack = x + 1`, and enters `SYN_RCVD`. Notice it acknowledges the client’s SYN (`x + 1`) and synchronises its own sequence number (`y`) in a single segment.',
          '**Step 3 — ACK (Client → Server):** The client allocates its buffers, sends `SYN = 0, ACK = 1, Seq = x + 1, Ack = y + 1`, and enters `ESTABLISHED`. When the server receives this ACK, it also enters `ESTABLISHED`. Notably, this **third segment (ACK) MAY already carry application data** (such as an HTTP GET request); if it carries no data, it consumes **0 sequence numbers**, so the first real data segment also starts at `Seq = x + 1`.'
        ] },
        { t: 'callout', kind: 'exam', title: 'Why 3-Way and Not 2-Way Handshake?', text: 'A 2-way handshake fails if a delayed duplicate `SYN` from an earlier connection reaches the server: the server would open a half-open connection and waste memory waiting forever. In a 3-way handshake, the client sees an unexpected `SYN-ACK` and sends `RST` to reject it. (Also note: a **SYN Flood** DoS attack exploits Step 2 by sending thousands of spoofed `SYN` packets and never returning Step 3 `ACK`, exhausting the server’s `SYN_RCVD` backlog queue; **SYN Cookies** mitigate this.)' },
        { t: 'h', text: 'Step-by-Step: The TCP 4-Way Teardown and Half-Close' },
        { t: 'list', items: [
          '**Step 1 — FIN (Active Closer → Peer):** When the client finishes sending data, its application calls `close()`. TCP sends `FIN = 1, Seq = u` (where `u` is the next sequence number) and moves from `ESTABLISHED` to `FIN_WAIT_1`. Like `SYN`, a **`FIN` flag consumes 1 sequence number**.',
          '**Step 2 — ACK (Peer → Active Closer):** The server replies `ACK = 1, Ack = u + 1` and moves to `CLOSE_WAIT`. Upon receiving this ACK, the client enters `FIN_WAIT_2`. At this stage, the connection is **half-closed**: the client cannot send more data, but the server can still finish sending any remaining data!',
          '**Step 3 — FIN (Peer → Active Closer):** Once the server finishes its own data and calls `close()`, it sends `FIN = 1, Seq = v` (with `ACK = 1, Ack = u + 1`) and moves to `LAST_ACK`.',
          '**Step 4 — ACK (Active Closer → Peer):** The client sends the final `ACK = 1, Ack = v + 1`, enters **`TIME_WAIT`**, and waits for **`2 × MSL`** before moving to `CLOSED`. When the server receives this ACK, it immediately enters `CLOSED`.'
        ] },
        { t: 'h', text: 'Why Does TIME_WAIT Last 2 × MSL?' },
        { t: 'p', text: '**MSL** stands for **Maximum Segment Lifetime** — the longest time any TCP segment is allowed to survive inside the IP network before being discarded (RFC 793 specifies `2 minutes`, while modern OSes often use `30 seconds` or `60 seconds`). The host that sent the final ACK stays in `TIME_WAIT` for **2 × MSL** for two textbook reasons:' },
        { t: 'list', items: [
          '**Reliable final teardown:** If the client’s final `ACK` (Step 4) is lost, the server will time out and retransmit its `FIN` (Step 3). Staying alive for `2 × MSL` guarantees the client is still around to resend the `ACK` instead of replying with a `RST` error.',
          '**Draining wandering duplicate segments:** Waiting `2 × MSL` ensures that every delayed duplicate segment from the old connection has completely died out of the network before the same 4-tuple `(Src IP, Src Port, Dst IP, Dst Port)` can be reused by a new connection.'
        ] },
        { t: 'callout', kind: 'trap', title: 'Exam Trap: Pure ACK Consumes Zero Sequence Numbers', text: 'Remember this golden rule: **`SYN` consumes 1 sequence number, `FIN` consumes 1 sequence number, each data byte consumes 1 sequence number, and a pure `ACK` (with 0 data bytes) consumes 0 sequence numbers.** Do not increment `Seq` after a pure ACK!' },
        { t: 'example', n: '4.1', level: 2, title: 'Complete 3-Way Handshake and First Data Exchange Trace', problem: 'Client chooses `ISN = 8000` and Server chooses `ISN = 15000`. Trace the exact flags, `Seq`, and `Ack` numbers for all 3 handshake segments, plus a subsequent `300-byte` HTTP GET request from Client to Server and the Server’s pure ACK.', recognise: 'SYN consumes 1 seq; pure ACK consumes 0 seq; 300-byte data segment consumes 300 seq.', method: 'Write each segment in order, updating `Seq` and `Ack` strictly by consumed numbers.', steps: [
          'Segment 1 (Client → Server): `SYN = 1`, `Seq = 8000` (consumes 1 → next client byte is `8001`).',
          'Segment 2 (Server → Client): `SYN = 1, ACK = 1`, `Seq = 15000`, `Ack = 8001` (consumes 1 → next server byte is `15001`).',
          'Segment 3 (Client → Server, pure ACK): `ACK = 1`, `Seq = 8001`, `Ack = 15001` (0 data bytes → consumes 0!).',
          'Segment 4 (Client → Server, 300-byte GET): `ACK = 1, PSH = 1`, `Seq = 8001`, `Ack = 15001` (carries bytes `8001–8300`).',
          'Segment 5 (Server → Client, pure ACK): `ACK = 1`, `Seq = 15001`, `Ack = 8301`.'
        ], answer: 'Seg 1: SYN 8000; Seg 2: SYN-ACK 15000/8001; Seg 3: ACK 8001/15001; Seg 4: Data 8001/15001 (300 B); Seg 5: ACK 15001/8301.', verify: '8000 + 1 (SYN) + 0 (ACK) + 300 (data) = 8301.' },
        { t: 'example', n: '4.2', level: 2, title: '4-Way Teardown Sequence Numbers and TIME_WAIT Duration', problem: 'At the end of a TCP session, the Client’s next sequence number is `u = 12450` and the Server’s next sequence number is `v = 30900`. The Client initiates close; during half-close the Server sends `200 bytes` of final data before sending its `FIN`. Trace the teardown sequence/ack numbers, and compute the `TIME_WAIT` duration if `MSL = 60 seconds`.', recognise: 'FIN consumes 1 seq; half-close allows Server to send 200 B before its FIN; `TIME_WAIT = 2 × MSL`.', method: 'Track client and server sequence numbers through all segments including the half-close data.', steps: [
          'Client → Server: `FIN = 1, ACK = 1`, `Seq = 12450`, `Ack = 30900` (FIN consumes 1 → client next = `12451`).',
          'Server → Client: `ACK = 1`, `Seq = 30900`, `Ack = 12451` (connection is now half-closed).',
          'Server → Client (200 B final data): `ACK = 1`, `Seq = 30900`, `Ack = 12451` (bytes `30900–31099`; server next = `31100`).',
          'Server → Client: `FIN = 1, ACK = 1`, `Seq = 31100`, `Ack = 12451` (FIN consumes 1 → server next = `31101`).',
          'Client → Server (final ACK): `ACK = 1`, `Seq = 12451`, `Ack = 31101`. Client enters `TIME_WAIT`.',
          '`TIME_WAIT` duration = `2 × MSL = 2 × 60 s = 120 seconds` (2 minutes).'
        ], answer: 'Client final ACK has Seq = 12451, Ack = 31101; TIME_WAIT = 120 seconds.', verify: 'Server seq moved 30900 + 200 (data) + 1 (FIN) = 31101.' },
        { t: 'hinglish', text: '**Hinglish recap:** TCP connection shuru karne ke liye **3-Way Handshake** (**SYN → SYN-ACK → ACK**) hota hai, aur band karne ke liye **4-Way Teardown** (**FIN → ACK → FIN → ACK**). Yaad rakho: `SYN` aur `FIN` dono **1 sequence number** khate hain, jabki khali `ACK` **0** khata hai. Aakhiri ACK bhejne wala host **`TIME_WAIT`** mein **`2 × MSL`** tak rukta hai taaki khoya hua ACK dobara bheja ja sake.' }
      ]
    },
    {
      id: 't5',
      title: '5. TCP Flow Control (Sliding Window) and Congestion Control (Slow Start, AIMD, Fast Recovery)',
      level: 3,
      blocks: [
        { t: 'p', text: 'A fast server connected to a 10 Gbps link could easily overwhelm either (1) a slow smartphone receiver whose RAM buffer is full, or (2) an intermediate router whose queue is overflowing. TCP solves these two distinct problems with two separate windows: **Flow Control** (using the receiver’s advertised window **`rwnd`**) protects the **receiver**, whereas **Congestion Control** (using the sender’s congestion window **`cwnd`**) protects the **network**.' },
        { t: 'formula', name: 'Effective TCP Sending Window', html: 'Effective Window (W) = min(cwnd, rwnd) &nbsp;&nbsp;&nbsp; Bytes in Flight = LastByteSent &minus; LastByteAcked &le; W', vars: [['cwnd', 'congestion window maintained by sender based on network conditions'], ['rwnd', 'receive window advertised by receiver in every TCP header'], ['W', 'maximum unacknowledged bytes allowed in flight at once']] },
        { t: 'h', text: 'TCP Flow Control: Sliding Window and rwnd' },
        { t: 'p', text: 'Every TCP receiver maintains a receive buffer of size `RcvBuffer`. As bytes arrive from the network and are read by the local application, the free space left in the buffer is `rwnd = RcvBuffer − (LastByteRcvd − LastByteRead)`. The receiver stamps this current `rwnd` into the 16-bit **Window Size** field of every outgoing ACK. The sender slides its window forward as cumulative ACKs arrive and guarantees `LastByteSent − LastByteAcked ≤ rwnd`. If the receiver’s buffer fills completely, it advertises `rwnd = 0`, pausing the sender. To avoid deadlock if a later non-zero window update is lost, the sender periodically sends a 1-byte **Zero-Window Probe** (using a persist timer). Another subtle issue is **Silly Window Syndrome** (sending tiny 1-byte segments when the buffer frees 1 byte at a time), fixed by **Nagle’s algorithm** on the sender and **Clark’s solution** on the receiver.' },
        { t: 'h', text: 'TCP Congestion Control: Slow Start, Congestion Avoidance (AIMD) and Fast Recovery' },
        { t: 'p', text: 'Because IP routers do not normally send explicit rate commands, TCP infers network congestion from **packet loss** and adjusts **`cwnd`** (measured in units of **MSS**, Maximum Segment Size) across three phases governed by a threshold called **`ssthresh`** (Slow Start Threshold):' },
        { t: 'list', items: [
          '**Phase 1 — Slow Start (Exponential Growth):** A new connection begins conservatively at `cwnd = 1 MSS` (modern stacks may start at 10 MSS, but exam numericals almost always start at `1 MSS`). For **every ACK received**, `cwnd` increases by `1 MSS`. Because all segments in a window are acknowledged within one RTT, **`cwnd` doubles every RTT** (`1 → 2 → 4 → 8 → 16 ...`). Despite the name "Slow Start", growth is **exponential** until `cwnd ≥ ssthresh`.',
          '**Phase 2 — Congestion Avoidance (AIMD — Linear Growth):** Once `cwnd` reaches `ssthresh`, TCP switches to cautious **Additive Increase**: `cwnd` increases by roughly `1 MSS × (MSS / cwnd)` per ACK, which equals **`+1 MSS` per full RTT** (`8 → 9 → 10 → 11 ...`). Combined with halving on loss, this produces the classic **AIMD (Additive Increase, Multiplicative Decrease)** sawtooth curve.',
          '**Phase 3 — Congestion Detection (Timeout vs 3 Duplicate ACKs):** TCP treats two loss signals differently: (a) **3 Duplicate ACKs** (mild congestion — later segments are still getting through!) triggers **Fast Retransmit** (resend the missing segment immediately without waiting for timeout) and in **TCP Reno**, **Fast Recovery**: set `ssthresh = floor(cwnd / 2)` and `cwnd = ssthresh` (or `ssthresh + 3 MSS` during recovery), then resume **linear** growth. (b) **Timeout** (severe congestion — nothing is getting through!) triggers a hard reset in both **TCP Tahoe** and **TCP Reno**: set `ssthresh = floor(cwnd / 2)` and reset **`cwnd = 1 MSS`**, restarting Slow Start from the bottom.'
        ] },
        { t: 'svg', svg: congestionSvg, title: 'TCP Reno Congestion Window (cwnd) Evolution: Slow Start, AIMD, 3 Dup ACKs and Timeout', caption: 'Slow Start doubles cwnd per RTT up to ssthresh; Congestion Avoidance adds 1 MSS per RTT; 3 duplicate ACKs halve cwnd while Timeout resets cwnd to 1 MSS.' },
        { t: 'table', title: 'TCP Tahoe vs TCP Reno Reaction to Congestion Events', head: ['Event', 'TCP Tahoe Action', 'TCP Reno Action', 'Next Phase'], rows: [
          ['Normal ACK while `cwnd < ssthresh`', '`cwnd` doubles every RTT', '`cwnd` doubles every RTT', 'Slow Start'],
          ['Normal ACK while `cwnd ≥ ssthresh`', '`cwnd = cwnd + 1 MSS` per RTT', '`cwnd = cwnd + 1 MSS` per RTT', 'Congestion Avoidance (AIMD)'],
          ['3 Duplicate ACKs (Fast Retransmit)', '`ssthresh = cwnd / 2`; **`cwnd = 1 MSS`**', '`ssthresh = cwnd / 2`; **`cwnd = ssthresh`**', 'Tahoe → Slow Start; Reno → Fast Recovery → AIMD'],
          ['Retransmission Timeout (RTO)', '`ssthresh = cwnd / 2`; **`cwnd = 1 MSS`**', '`ssthresh = cwnd / 2`; **`cwnd = 1 MSS`**', 'Slow Start (both)']
        ] },
        { t: 'callout', kind: 'analogy', title: 'Flow Control vs Congestion Control: The Highway Analogy', text: '**Flow control (`rwnd`)** is slowing down because your friend’s garage at the destination can only park 4 cars at a time. **Congestion control (`cwnd`)** is slowing down because the highway between Patna and Gaya has a traffic jam. Your actual safe speed is the smaller of both limits: `min(cwnd, rwnd)`.' },
        { t: 'example', n: '5.1', level: 1, title: 'Sliding-Window Flow Control and Effective Window', problem: 'A TCP receiver has a buffer size of `32 KB` (`32,768 bytes`). Currently `12,768 bytes` sit unread in the buffer. Meanwhile, the sender’s congestion window is `cwnd = 24,000 bytes`, and the sender has sent up to byte `50,000` with `LastByteAcked = 36,000`. Find (a) `rwnd`, (b) effective window `W`, (c) bytes currently in flight, and (d) how many more bytes the sender may transmit immediately.', recognise: '`rwnd = RcvBuffer − unread`; `W = min(cwnd, rwnd)`; `usable = W − in_flight`.', method: 'Compute each quantity step-by-step in bytes.', steps: [
          'Free receiver buffer: `rwnd = 32,768 − 12,768 = 20,000 bytes`.',
          'Effective window: `W = min(cwnd, rwnd) = min(24,000, 20,000) = 20,000 bytes` (receiver-limited).',
          'Bytes currently in flight (sent but unacknowledged): `50,000 − 36,000 = 14,000 bytes`.',
          'Remaining usable window: `20,000 − 14,000 = 6,000 bytes` can be transmitted immediately.'
        ], answer: 'rwnd = 20,000 B; W = 20,000 B; in flight = 14,000 B; usable now = 6,000 B.', verify: '14,000 + 6,000 = 20,000 = min(24,000, 20,000).' },
        { t: 'example', n: '5.2', level: 2, title: 'TCP Slow Start and Congestion Avoidance Round-by-Round', problem: 'A TCP connection starts with `MSS = 1 KB`, `cwnd = 1 MSS`, and initial `ssthresh = 16 MSS` (assume `rwnd` is very large). A **timeout** occurs right after transmission round 7 (at the end of round 7). Trace `cwnd` and `ssthresh` from round 1 through round 11.', recognise: 'Double `cwnd` while `< ssthresh`; add `+1` once `≥ ssthresh`; on timeout set `ssthresh = floor(cwnd / 2)` and `cwnd = 1`.', method: 'Build the round-by-round table carefully.', steps: [
          'Round 1: `cwnd = 1` (Slow Start, `< 16`).',
          'Round 2: `cwnd = 2`; Round 3: `cwnd = 4`; Round 4: `cwnd = 8`; Round 5: `cwnd = 16` (hits `ssthresh = 16` → enters Congestion Avoidance!).',
          'Round 6: `cwnd = 17` (+1); Round 7: `cwnd = 18` (+1).',
          'Timeout occurs at `cwnd = 18` → new `ssthresh = floor(18 / 2) = 9 MSS`, and `cwnd` resets to `1 MSS`.',
          'Round 8: `cwnd = 1`; Round 9: `cwnd = 2`; Round 10: `cwnd = 4`; Round 11: `cwnd = 8` (still in Slow Start since `8 < 9`; Round 12 will cap at `9` or enter AIMD).'
        ], answer: 'Rounds 1–7: 1, 2, 4, 8, 16, 17, 18 MSS; after timeout ssthresh = 9 MSS; Rounds 8–11: 1, 2, 4, 8 MSS.', verify: 'At Round 5, 2^4 = 16 = ssthresh; two linear steps give 18; half of 18 is 9.' },
        { t: 'example', n: '5.3', level: 3, title: 'TCP Reno (3 Duplicate ACKs) vs TCP Tahoe Comparison', problem: 'Suppose `cwnd = 24 MSS` (`MSS = 1,000 bytes`) when the sender receives **3 duplicate ACKs**. What are the new `ssthresh` and `cwnd` immediately after recovery, and what is `cwnd` after 3 more successful RTTs under (a) **TCP Reno** and (b) **TCP Tahoe**?', recognise: '3 Dup ACKs: Reno halves `cwnd` to `ssthresh` and grows linearly; Tahoe resets `cwnd = 1` and runs Slow Start.', method: 'Set `ssthresh = 24 / 2 = 12 MSS` for both, then advance 3 RTTs.', steps: [
          'New threshold for both: `ssthresh = 24 / 2 = 12 MSS` (`12,000 bytes`).',
          '(a) **TCP Reno:** Sets `cwnd = ssthresh = 12 MSS` and enters Congestion Avoidance (+1 MSS per RTT). After 3 RTTs: `12 → 13 → 14 → 15 MSS` (`15,000 bytes`).',
          '(b) **TCP Tahoe:** Resets `cwnd = 1 MSS` and enters Slow Start (×2 per RTT). After 3 RTTs: `1 → 2 → 4 → 8 MSS` (`8,000 bytes`).',
          'Reno maintains nearly double the throughput (`15 MSS` vs `8 MSS`) because 3 duplicate ACKs prove the network is still delivering segments.'
        ], answer: 'Reno: ssthresh = 12, cwnd = 12 → 15 MSS after 3 RTTs. Tahoe: ssthresh = 12, cwnd = 1 → 8 MSS after 3 RTTs.', verify: '12 + 3 = 15 (linear); 1 × 2^3 = 8 < 12 (exponential).' },
        { t: 'hinglish', text: '**Hinglish recap:** **Flow control (`rwnd`)** receiver ke buffer ko overflow hone se bachata hai, aur **Congestion control (`cwnd`)** network/routers ko jam hone se bachata hai. Asli window `min(cwnd, rwnd)` hoti hai. **Slow Start** mein `cwnd` har RTT par **double** hota hai jab tak `ssthresh` na aa jaaye; uske baad **AIMD** mein `+1 MSS` per RTT badhta hai. **3 Duplicate ACKs** par TCP Reno `cwnd` ko **aadha** karta hai, par **Timeout** par seedha **1 MSS** par gira deta hai.' }
      ]
    },
    {
      id: 't6',
      title: '6. Application Layer Models (Client-Server vs P2P) and Socket Programming Basics',
      level: 2,
      blocks: [
        { t: 'p', text: 'The **Application layer** (Layer 7 in OSI; Layer 4 in TCP/IP) is where network applications actually live — web browsers, email clients, file-transfer tools, video streamers, and messaging apps. Unlike lower layers implemented inside the operating system kernel or NIC hardware, application-layer protocols are written in user-space software and communicate over Transport-layer sockets.' },
        { t: 'h', text: 'Application Architectures: Client-Server vs Peer-to-Peer (P2P)' },
        { t: 'p', text: 'Before writing a network application, a designer chooses how processes are organised across end systems. The two foundational architectures (plus their hybrid) differ sharply in scalability, cost, and fault tolerance:' },
        { t: 'table', title: 'Client-Server vs Peer-to-Peer (P2P) Architecture', head: ['Feature', 'Client-Server Model', 'Peer-to-Peer (P2P) Model'], rows: [
          ['Always-on host?', 'Yes — dedicated **server** has a permanent, well-known IP address', 'No — **peers** are ordinary user laptops/phones that join and leave intermittently'],
          ['Direct peer communication?', 'No — clients talk only to the server, never directly to each other', 'Yes — every peer acts as **both client and server** simultaneously'],
          ['Scalability', 'Server upload bandwidth bottlenecks as clients `N` grow (needs data centres/CDNs)', '**Self-scalable:** every new peer adds download demand AND upload capacity!'],
          ['Management & Security', 'Centralised authentication, backups, and access control (easier to secure)', 'Decentralised; harder to secure, police, or guarantee availability'],
          ['Single Point of Failure?', 'Yes (unless replicated in a server farm / cluster)', 'No — resilient even if many individual peers disconnect'],
          ['Classic Examples', 'Web (HTTP/HTTPS), Email (SMTP/IMAP), FTP, DNS, Banking portals', 'BitTorrent, Bitcoin/blockchain networks, IPFS (Hybrid: early Skype, WhatsApp/gaming matchmaking)']
        ] },
        { t: 'formula', name: 'Minimum File Distribution Time (Kurose & Ross)', html: 'D_{CS} = max( N &middot; F / u_s , F / d_{min} ) &nbsp;&nbsp;&nbsp; D_{P2P} = max( F / u_s , F / d_{min} , N &middot; F / (u_s + &Sigma; u_i) )', vars: [['F', 'file size in bits'], ['N', 'number of peers downloading the file'], ['u_s', 'server upload rate (bps)'], ['u_i', 'upload rate of peer i'], ['d_{min}', 'slowest peer download rate']] },
        { t: 'h', text: 'Socket Programming Basics (`IP:Port` and the POSIX Socket API)' },
        { t: 'p', text: 'A **socket** is the software interface (API) between an application process and the OS Transport layer. Think of it as the door of a house: the application pushes bytes out through the door and trusts the Transport layer (TCP or UDP) on the other side to carry them to the destination door. Every socket endpoint is addressed by a **socket address** = `(IP Address, Port Number)`. The standard Berkeley/POSIX socket calls for a **TCP** (`SOCK_STREAM`) server and client follow a strict sequence:' },
        { t: 'list', items: [
          '**`socket(AF_INET, SOCK_STREAM, 0)`:** Creates a new socket descriptor in the OS kernel (`AF_INET` = IPv4, `SOCK_STREAM` = TCP; use `SOCK_DGRAM` for UDP).',
          '**`bind(sockfd, addr)`:** (Server) Assigns a specific local IP address and well-known port number (e.g., `0.0.0.0:8080`) to the socket.',
          '**`listen(sockfd, backlog)`:** (TCP Server only) Marks the socket as a passive **welcoming socket** ready to accept incoming connections, with a queue of size `backlog`.',
          '**`accept(sockfd)`:** (TCP Server only) Blocks until a client completes the 3-way handshake, then returns a **brand-new connected socket** (`connfd`) dedicated to that client while the original `sockfd` keeps listening for more clients!',
          '**`connect(sockfd, server_addr)`:** (TCP Client) Triggers the TCP 3-way handshake to the server’s IP and port; the OS automatically picks an ephemeral source port for the client.',
          '**`send()` / `recv()` (or `write()` / `read()`):** Exchanges byte-stream data over a connected TCP socket. (For connectionless UDP, applications skip `listen()`/`accept()`/`connect()` and call **`sendto()`** and **`recvfrom()`**, passing the destination address with every datagram.)',
          '**`close(sockfd)`:** Releases the socket and initiates the TCP 4-way FIN teardown.'
        ] },
        { t: 'svg', svg: socketFlowSvg, title: 'TCP Client-Server Socket API Lifecycle', caption: 'Server calls socket → bind → listen → accept; Client calls socket → connect; UDP omits listen, accept and connect.' },
        { t: 'callout', kind: 'trap', title: 'Exam Trap: Which Calls Are TCP-Only?', text: 'In MCQs asking which socket system calls are NOT used by a connectionless **UDP** server, the answer is **`listen()`** and **`accept()`** (and a UDP client does not need `connect()`). A UDP server simply calls `socket()` → `bind()` → `recvfrom()` / `sendto()` → `close()`.' },
        { t: 'example', n: '6.1', level: 2, title: 'Comparing Client-Server vs P2P File Distribution Time', problem: 'A server has a file of size `F = 100 Mbits` and upload rate `u_s = 20 Mbps`. There are `N = 10` peers, each with download rate `d_i = 10 Mbps` and upload rate `u_i = 2 Mbps`. Calculate the minimum distribution time under (a) **Client-Server** and (b) **Peer-to-Peer (P2P)**.', recognise: 'Apply `D_{CS} = max(NF/u_s, F/d_{min})` and `D_{P2P} = max(F/u_s, F/d_{min}, NF/(u_s + N u_i))`.', method: 'Keep all units consistent in Megabits (Mb) and Mbps so results come out directly in seconds.', steps: [
          'Compute shared terms: `F / u_s = 100 / 20 = 5 s`; `F / d_{min} = 100 / 10 = 10 s`.',
          '(a) **Client-Server:** Server must upload `N = 10` full copies: `N · F / u_s = (10 × 100) / 20 = 50 s`. Therefore `D_{CS} = max(50, 10) = 50 seconds`.',
          '(b) **P2P:** Combined upload capacity of server + 10 peers = `u_s + 10 × u_i = 20 + 20 = 40 Mbps`.',
          'Total bits to distribute = `10 × 100 = 1,000 Mb` → aggregate upload time = `1,000 / 40 = 25 s`.',
          'Therefore `D_{P2P} = max(5, 10, 25) = 25 seconds` — twice as fast as Client-Server!'
        ], answer: 'Client-Server = 50 seconds; P2P = 25 seconds.', verify: 'As N grows to 1,000, Client-Server scales linearly to 5,000 s, whereas P2P approaches F / u_i = 100 / 2 = 50 s!' },
        { t: 'hinglish', text: '**Hinglish recap:** **Client-Server** mein ek always-on server sab clients ko data deta hai (manage karna aasan, par load badhne par bottleneck). **P2P** mein har peer client bhi hai aur server bhi — jitne zyada users, utni zyada upload capacity (**self-scalable**). **Socket** = `IP:Port`. TCP server ka exact order yaad rakho: **`socket → bind → listen → accept → recv/send → close`**.' }
      ]
    },
    {
      id: 't7',
      title: '7. Web and File Transfer Protocols: HTTP, HTTPS and FTP',
      level: 1,
      blocks: [
        { t: 'h', text: 'HTTP and HTTPS (Ports 80 and 443)' },
        { t: 'p', text: '**HTTP (Hypertext Transfer Protocol, RFC 9110)** is the foundation of the World Wide Web. It runs over **TCP port 80** (and **HTTPS** wraps HTTP inside **TLS/SSL encryption** over **TCP port 443**). HTTP is a **client-server, request-response, stateless protocol**: the web server keeps **no memory** of past client requests. To track logged-in users, shopping carts, or preferences across pages, websites use **HTTP Cookies** (a small token sent via `Set-Cookie` by the server and returned in the `Cookie` header by the browser on later requests).' },
        { t: 'p', text: 'HTTP supports two connection modes that frequently appear in numerical RTT questions:' },
        { t: 'list', items: [
          '**Non-Persistent HTTP (default in HTTP/1.0):** Opens a **brand-new TCP connection** for every single object (HTML file, each image, each CSS file). Fetching 1 HTML page + `M` embedded images sequentially takes `2(1 + M)` RTTs (1 RTT for TCP handshake + 1 RTT for HTTP request/response per object).',
          '**Persistent HTTP (default in HTTP/1.1):** Keeps the **same TCP connection open** to fetch multiple objects back-to-back. Without pipelining, 1 HTML + `M` images takes `1` (TCP handshake) + `1` (HTML) + `M` (images) = `(2 + M)` RTTs. With **pipelining** (sending all `M` requests together), it drops to just `3 RTTs` (1 TCP + 1 HTML + 1 for all images). **HTTP/2** adds binary framing and stream multiplexing over one TCP connection, and **HTTP/3** runs over **QUIC (UDP port 443)**.'
        ] },
        { t: 'table', title: 'Core HTTP Request Methods and Status Code Classes', head: ['Method / Code', 'Meaning', 'Exam Details & Examples'], rows: [
          ['`GET`', 'Retrieve a resource', 'Read-only, **idempotent**, parameters in URL; cacheable'],
          ['`POST`', 'Submit data to process/create', 'Data sent in **message body** (forms, login); **not idempotent**'],
          ['`PUT`', 'Upload / replace a resource at a URI', '**Idempotent** — repeating the exact PUT gives the same state'],
          ['`DELETE`', 'Remove the specified resource', '**Idempotent** — deletes resource at target URI'],
          ['`HEAD`', 'Same as GET, headers only', 'Returns status & headers with **no response body** (used to check caching/size)'],
          ['`200 OK`', 'Success (2xx class)', 'Request succeeded; requested webpage/data is in the body'],
          ['`301 Moved Permanently`', 'Redirection (3xx class)', 'Resource permanently moved to new URL in `Location` header (`304` = Not Modified)'],
          ['`400 Bad Request`', 'Client Error (4xx class)', 'Server could not understand malformed request syntax'],
          ['`401 Unauthorized`', 'Client Error (4xx class)', 'Authentication required (missing or invalid login credentials)'],
          ['`403 Forbidden`', 'Client Error (4xx class)', 'Server understands identity, but client **lacks permission** to access resource'],
          ['`404 Not Found`', 'Client Error (4xx class)', 'Requested URL/file does not exist on the server'],
          ['`500 Internal Server Error`', 'Server Error (5xx class)', 'Unexpected crash or bug on the server side (`503` = Service Unavailable)']
        ] },
        { t: 'h', text: 'FTP (File Transfer Protocol): Dual Ports 21 and 20' },
        { t: 'p', text: '**FTP (RFC 959)** transfers files between a local host and a remote host over **TCP**. Unlike HTTP, which sends commands and data over the same TCP connection (**in-band**), FTP uses **two parallel TCP connections** — an architecture called **out-of-band control**:' },
        { t: 'list', items: [
          '**Control Connection (TCP Port 21):** Stays open for the entire FTP session, carrying user commands (`USER`, `PASS`, `LIST`, `RETR`, `STOR`) and server status codes. Because the server remembers the user’s current working directory and login state across commands, **FTP is stateful** (unlike stateless HTTP).',
          '**Data Connection (TCP Port 20):** Opened fresh for each file transfer or directory listing and closed immediately after that file finishes. In **Active FTP**, the server initiates the data connection **from port 20** to the client’s ephemeral port (often blocked by client firewalls). In **Passive FTP (`PASV`)**, the server opens a high ephemeral port and the **client initiates** both control and data connections, passing smoothly through firewalls.',
          '**Secure Alternatives:** Plain FTP sends passwords and files in cleartext. **FTPS** adds TLS/SSL encryption to FTP, whereas **SFTP (SSH File Transfer Protocol)** runs securely over a single **SSH (TCP port 22)** connection. **TFTP (Trivial FTP)** is a simplified, unauthenticated file transfer protocol over **UDP port 69** (used for booting diskless routers/PCs).'
        ] },
        { t: 'callout', kind: 'trap', title: 'Exam Trap: 401 Unauthorized vs 403 Forbidden & FTP Ports 20 vs 21', text: 'Two favourites in STET/TRE papers: (1) **`401`** means *"Who are you? Log in first"* (authentication), whereas **`403`** means *"I know who you are, and you are NOT allowed"* (authorisation). (2) In FTP, **Port 21 = Control** (commands), **Port 20 = Data** (actual file bytes). Never swap them!' },
        { t: 'example', n: '7.1', level: 2, title: 'Non-Persistent vs Persistent HTTP Page Load Time', problem: 'A webpage consists of 1 base HTML file plus `6` small embedded JPEG images, all hosted on the same server. The round-trip time is `RTT = 40 ms` and file transmission time is negligible. Compute the total time to fetch the entire page using (a) **Non-persistent HTTP** (1 connection at a time, no parallel connections), (b) **Persistent HTTP without pipelining**, and (c) **Persistent HTTP with pipelining**.', recognise: 'Total objects = 1 HTML + 6 images = 7 objects. Count TCP handshakes (1 RTT each) + request/response RTTs.', method: 'Apply the exact RTT formulas for each HTTP mode and multiply by `40 ms`.', steps: [
          '(a) **Non-persistent (serial):** Each of the 7 objects needs 1 RTT (TCP handshake) + 1 RTT (GET + reply) = `2 RTTs`. Total = `7 × 2 = 14 RTTs = 14 × 40 ms = 560 ms`.',
          '(b) **Persistent (no pipelining):** 1 RTT (single TCP handshake) + 1 RTT (HTML) + 6 RTTs (one per image sequentially) = `8 RTTs = 8 × 40 ms = 320 ms`.',
          '(c) **Persistent (with pipelining):** 1 RTT (TCP handshake) + 1 RTT (HTML) + 1 RTT (all 6 images requested back-to-back in one burst) = `3 RTTs = 3 × 40 ms = 120 ms`.'
        ], answer: 'Non-persistent = 560 ms (14 RTT); Persistent non-pipelined = 320 ms (8 RTT); Persistent pipelined = 120 ms (3 RTT).', verify: 'Persistent HTTP avoids 6 redundant TCP handshakes, immediately saving 6 × 40 = 240 ms.' },
        { t: 'hinglish', text: '**Hinglish recap:** **HTTP (TCP 80)** aur **HTTPS (TCP 443)** **stateless** web protocols hain; state bachane ke liye **Cookies** use hoti hain. Status codes ke families yaad rakho: `2xx` Success (`200 OK`), `3xx` Redirect (`301`), `4xx` Client error (`400, 401, 403, 404`), `5xx` Server error (`500`). **FTP** **stateful** hai aur **do TCP ports** use karta hai: **21 Control** ke liye aur **20 Data** ke liye (out-of-band).' }
      ]
    },
    {
      id: 't8',
      title: '8. Email Protocols (SMTP, POP3, IMAP, MIME) and DNS (Hierarchy, Resolution and Records)',
      level: 2,
      blocks: [
        { t: 'h', text: 'Electronic Mail: SMTP, POP3, IMAP and MIME' },
        { t: 'p', text: 'Internet email uses **separate protocols for sending and receiving**. When Alice in Patna emails Bob in Delhi, Alice’s mail client pushes the message to Alice’s mail server, which pushes it to Bob’s mail server — both hops use **SMTP**. Later, when Bob opens his phone or laptop to read his inbox, his mail client **pulls** the message from Bob’s mail server using **POP3** or **IMAP** (or HTTP via webmail).' },
        { t: 'table', title: 'Email Protocols Compared: SMTP vs POP3 vs IMAP vs MIME', head: ['Protocol', 'Port & Transport', 'Direction / Role', 'Key Technical Behaviour'], rows: [
          ['**SMTP** (Simple Mail Transfer Protocol)', 'TCP **25** (587 submission, 465 SMTPS)', '**Push** (Client → Server and Server → Server)', 'Transfers outgoing mail using ASCII commands (`HELO`, `MAIL FROM`, `RCPT TO`, `DATA`, `QUIT`); natively supports only **7-bit ASCII**'],
          ['**POP3** (Post Office Protocol v3)', 'TCP **110** (995 POP3S)', '**Pull** (Server → Client)', 'Simple download-and-delete (default) or download-and-keep; **no server-side folders**; poor for multi-device sync'],
          ['**IMAP** (Internet Message Access Protocol)', 'TCP **143** (993 IMAPS)', '**Pull** & Sync (Server ↔ Client)', 'Keeps mail on the server, supports **server-side folders**, partial header download, and **multi-device synchronisation**'],
          ['**MIME** (Multipurpose Internet Mail Extensions)', 'Extension (not a separate port)', 'Encoding layer over SMTP', 'Converts non-ASCII text (Hindi/UTF-8), PDFs, images, audio/video into 7-bit ASCII (via **Base64** or Quoted-Printable) so SMTP can carry them']
        ] },
        { t: 'callout', kind: 'recognise', title: 'How to Pick POP3 vs IMAP vs SMTP in MCQs', text: 'If the question mentions **sending/pushing** mail between mail servers → **SMTP (25)**. If it mentions **attaching images, audio, or non-ASCII text** → **MIME**. If it mentions **downloading mail to one device and deleting from server** → **POP3 (110)**. If it mentions **syncing folders across phone and laptop while keeping mail on server** → **IMAP (143)**.' },
        { t: 'h', text: 'DNS (Domain Name System): The Internet’s Distributed Directory' },
        { t: 'p', text: 'Humans remember `bpsc.bih.nic.in`, while routers forward packets using 32-bit IPv4 or 128-bit IPv6 addresses. **DNS (RFC 1035)** translates human-readable domain names into IP addresses. It is implemented as a **distributed, hierarchical database** running primarily over **UDP port 53** (for fast single-packet queries) and **TCP port 53** (for DNS zone transfers between primary/secondary servers or responses exceeding 512 bytes).' },
        { t: 'p', text: 'The DNS namespace is an inverted tree read from **right to left** (most general to most specific). A Fully Qualified Domain Name (**FQDN**) ends with an invisible dot representing the root (e.g., `www.bihar.gov.in.`). The hierarchy has three server tiers:' },
        { t: 'list', items: [
          '**Root DNS Servers (`.`):** 13 logical root server clusters (`A` through `M`, replicated worldwide via anycast). They know the addresses of every TLD server.',
          '**Top-Level Domain (TLD) Servers:** Manage generic TLDs (`.com`, `.org`, `.edu`, `.gov`, `.net`) and country-code TLDs (`.in`, `.uk`, `.jp`). They point to the authoritative server for each domain.',
          '**Authoritative DNS Servers:** Owned by the organisation (or its hosting/DNS provider); they hold the official, final DNS records mapping `www.example.in` to its IP address.'
        ] },
        { t: 'h', text: 'Recursive vs Iterative DNS Resolution and Resource Records' },
        { t: 'p', text: 'When your laptop asks its **Local DNS Resolver** (ISP or `8.8.8.8`) for an uncached domain, two resolution styles work together: in **Recursive resolution**, the queried server takes full responsibility for chasing down the final IP address and returning the complete answer (used between **Host → Local DNS Resolver**). In **Iterative resolution**, each contacted server replies with the best referral it knows (*"I don’t know the IP, go ask the `.in` TLD server"*), so the Local DNS Resolver queries Root, then TLD, then Authoritative one by one. Every resolved record is cached for its **TTL (Time to Live)** seconds to avoid repeating the whole hierarchy on future visits.' },
        { t: 'table', title: 'Essential DNS Resource Record (RR) Types', head: ['Record Type', 'Full Name', 'Maps What → What', 'Example'], rows: [
          ['**A**', 'Address (IPv4)', 'Hostname → **32-bit IPv4** address', '`example.com` → `93.184.216.34`'],
          ['**AAAA**', 'Quad-A (IPv6)', 'Hostname → **128-bit IPv6** address', '`example.com` → `2606:2800:220:1:...`'],
          ['**CNAME**', 'Canonical Name', 'Alias hostname → Canonical (real) hostname', '`www.site.in` → `site.in`'],
          ['**MX**', 'Mail Exchange', 'Domain name → Hostname of its **mail server**', '`bihar.gov.in` → `mail.bihar.gov.in`'],
          ['**NS**', 'Name Server', 'Domain name → Hostname of its **authoritative DNS server**', '`nic.in` → `ns1.nic.in`'],
          ['**PTR**', 'Pointer (Reverse DNS)', 'IP address → Hostname (reverse lookup)', '`34.216.184.93.in-addr.arpa` → `example.com`']
        ] },
        { t: 'svg', svg: dnsDoraSvg, title: 'DNS Iterative Resolution Hierarchy and DHCP DORA Process', caption: 'Left: Local resolver steps through Root, TLD and Authoritative servers on port 53. Right: DHCP DORA leases an IP on UDP ports 68 and 67.' },
        { t: 'example', n: '8.1', level: 2, title: 'Calculating Total DNS Lookup + Web Fetch Delay', problem: 'A user types `http://portal.edu.in` into a browser. The domain is NOT in the local DNS cache. RTT between the host and Local DNS is `10 ms`; RTT from Local DNS to Root, `.in` TLD, and Authoritative DNS servers are `40 ms`, `50 ms`, and `30 ms` respectively. RTT from the host to the web server is `45 ms`. Find the total time until the base HTML page arrives (using one TCP handshake + one HTTP GET).', recognise: 'Total time = DNS resolution time (host↔local + 3 iterative hops) + TCP handshake (1 RTT) + HTTP GET (1 RTT).', method: 'Sum every sequential round-trip time cleanly.', steps: [
          'Host sends recursive query to Local DNS and waits for final reply: `10 ms` (host ↔ local round trip).',
          'Inside that wait, Local DNS performs 3 iterative queries: Root (`40 ms`) + TLD (`50 ms`) + Authoritative (`30 ms`) = `120 ms`.',
          'Total DNS resolution time = `10 + 120 = 130 ms`.',
          'Once the IP is returned, host opens TCP connection (`45 ms`) and fetches HTML (`45 ms`) = `2 × 45 = 90 ms`.',
          'Grand total time = `130 + 90 = 220 ms`.'
        ], answer: '220 ms total (130 ms DNS + 90 ms TCP/HTTP).', verify: 'If the DNS entry were already cached at Local DNS, time would drop to 10 + 90 = 100 ms — saving 120 ms!' },
        { t: 'hinglish', text: '**Hinglish recap:** Email bhejne ke liye **SMTP (25)** (push), attachments/images ke liye **MIME**, aur inbox padhne ke liye **POP3 (110)** ya **IMAP (143)** (IMAP mein server par folders sync rehte hain). **DNS (UDP/TCP 53)** domain name ko IP mein badalta hai: **A** = IPv4, **AAAA** = IPv6, **MX** = Mail server, **CNAME** = Alias, **NS** = Name server, **PTR** = Reverse lookup (IP se name).' }
      ]
    },
    {
      id: 't9',
      title: '9. Remote Access, Network Management (Telnet, SSH, SNMP, DHCP) and Master Port Table',
      level: 1,
      blocks: [
        { t: 'h', text: 'Remote Login: Telnet (Port 23) vs SSH (Port 22)' },
        { t: 'p', text: 'Network administrators often manage routers and Linux servers located miles away via a remote command-line terminal. The two classic protocols for this job show the stark difference between legacy plaintext networking and modern cryptographic security:' },
        { t: 'list', items: [
          '**Telnet (TCP Port 23):** One of the oldest Internet protocols. It creates a virtual terminal (**NVT — Network Virtual Terminal**) so heterogeneous machines can exchange text commands. Its fatal flaw: **everything — including usernames and root passwords — travels in unencrypted plaintext**, making it trivial to steal with a packet sniffer like Wireshark. Never used over untrusted networks today.',
          '**SSH — Secure Shell (TCP Port 22):** The modern, encrypted replacement for Telnet. SSH uses **asymmetric (public-key) cryptography** for server authentication and key exchange, then switches to fast **symmetric encryption** (e.g., AES) and message authentication codes (MACs) to protect confidentiality and integrity. SSH also underpins **SCP** (Secure Copy), **SFTP**, and encrypted port forwarding.'
        ] },
        { t: 'h', text: 'Network Management: SNMP (UDP Ports 161 and 162)' },
        { t: 'p', text: '**SNMP (Simple Network Management Protocol)** lets a central **SNMP Manager** (Network Management Station) monitor and configure dozens of routers, switches, printers, and servers running **SNMP Agents**. Each managed device stores its counters and settings (interface uptime, CPU load, dropped packets) inside a structured database called the **MIB (Management Information Base)**, defined using **SMI (Structure of Management Information)**.' },
        { t: 'p', text: 'Memorise SNMP’s two distinct **UDP** ports: **UDP Port 161** is used for **Manager → Agent** polling commands (`GetRequest`, `GetNextRequest`, `SetRequest`, and `GetResponse`), whereas **UDP Port 162** is used for unsolicited **Agent → Manager** alerts called **Traps** (for example, a router immediately notifying the admin that a fibre link just went down). **SNMPv3** adds encryption and authentication that SNMPv1 and SNMPv2c lacked.' },
        { t: 'h', text: 'Dynamic IP Assignment: DHCP (UDP Ports 67/68) and the DORA Process' },
        { t: 'p', text: 'Manually typing an IP address, subnet mask, default gateway, and DNS server on every smartphone joining a college Wi-Fi network would be impossible. **DHCP (Dynamic Host Configuration Protocol, RFC 2131)** automates this using **UDP Port 67 (Server)** and **UDP Port 68 (Client)**. Because a brand-new host has no IP address yet, it uses `0.0.0.0` as its source IP and broadcasts to `255.255.255.255`. The 4-step handshake is famously remembered by the acronym **DORA**:' },
        { t: 'list', items: [
          '**D — Discover (Client → Broadcast):** The new client broadcasts a `DHCPDISCOVER` message from port 68 to port 67 asking *"Is there any DHCP server on this LAN?"*',
          '**O — Offer (Server → Client):** One or more DHCP servers reply with a `DHCPOFFER` proposing an available IP address, subnet mask, default gateway, DNS server IP, and **lease duration**.',
          '**R — Request (Client → Broadcast):** The client chooses one offer and broadcasts a `DHCPREQUEST` naming the selected server (broadcasting also politely informs any other DHCP servers to return their unchosen offers to the pool).',
          '**A — Acknowledge (Server → Client):** The chosen server replies with `DHCPACK`, confirming the IP lease. The client configures its interface and renews the lease automatically at **50% (T1 timer)** of the lease time.'
        ] },
        { t: 'h', text: 'Master Well-Known Port Number Table (Exam Goldmine)' },
        { t: 'table', title: 'Complete Exam-Critical Port Numbers and Transport Protocols', head: ['Port', 'Transport', 'Protocol', 'Primary Function'], rows: [
          ['**20**', 'TCP', 'FTP-Data', 'Actual file data transfer in Active FTP'],
          ['**21**', 'TCP', 'FTP-Control', 'FTP login, commands and control session'],
          ['**22**', 'TCP', 'SSH / SFTP / SCP', 'Encrypted remote login and secure file transfer'],
          ['**23**', 'TCP', 'Telnet', 'Unencrypted (plaintext) remote terminal login'],
          ['**25**', 'TCP', 'SMTP', 'Sending / pushing email between mail servers'],
          ['**53**', 'UDP & TCP', 'DNS', 'Domain name ↔ IP resolution (UDP queries; TCP zone transfer)'],
          ['**67 / 68**', 'UDP', 'DHCP', 'Dynamic IP assignment via DORA (67 Server, 68 Client)'],
          ['**69**', 'UDP', 'TFTP', 'Trivial File Transfer Protocol (lightweight, no auth)'],
          ['**80**', 'TCP', 'HTTP', 'Unencrypted World Wide Web pages'],
          ['**110**', 'TCP', 'POP3', 'Pulling email from server (download-and-delete)'],
          ['**123**', 'UDP', 'NTP', 'Network Time Protocol (clock synchronisation)'],
          ['**143**', 'TCP', 'IMAP', 'Reading & syncing email folders on server'],
          ['**161 / 162**', 'UDP', 'SNMP', 'Network monitoring (161 Manager→Agent; 162 Agent Trap)'],
          ['**443**', 'TCP (QUIC: UDP)', 'HTTPS', 'HTTP encrypted over TLS/SSL (HTTP/3 uses UDP 443)'],
          ['**3389**', 'TCP / UDP', 'RDP', 'Windows Remote Desktop Protocol (Registered port)']
        ] },
        { t: 'callout', kind: 'shortcut', title: 'Quick Memory Hook: UDP vs TCP Ports', text: 'In exams, almost every protocol above uses **TCP** except five famous **UDP** ones — remember **"D-D-T-N-S"**: **DNS** (53, also TCP), **DHCP** (67/68), **TFTP** (69), **NTP** (123), and **SNMP** (161/162).' },
        { t: 'hinglish', text: '**Hinglish recap:** **Telnet (23)** bina encryption ke password bhejta hai, isliye aaj **SSH (22)** use hota hai. **SNMP** network devices monitor karta hai: **161** par Manager sawal poochta hai aur **162** par Agent emergency **Trap** bhejta hai. **DHCP (UDP 67/68)** **DORA** (Discover, Offer, Request, Acknowledge) se automatically IP, Subnet Mask, Gateway aur DNS assign karta hai. Upar wali master port table roz ek baar revise kar lo — 2–3 direct MCQ pakke hain!' }
      ]
    },
    {
      id: 't10',
      title: '10. Wireless Networks (Bluetooth, Wi-Fi), Cellular Evolution (1G to 5G) and VPN',
      level: 2,
      blocks: [
        { t: 'h', text: 'Bluetooth (IEEE 802.15.1): Piconets and Scatternets' },
        { t: 'p', text: '**Bluetooth** is a short-range Wireless Personal Area Network (**WPAN**) standard originally defined under **IEEE 802.15.1**. It operates in the unlicensed **2.4 GHz ISM band** (2.400–2.4835 GHz) with a typical range of **~10 metres** (Class 2 devices, up to 100 m for Class 1). To avoid interference with nearby Wi-Fi routers and microwaves, Classic Bluetooth uses **FHSS (Frequency-Hopping Spread Spectrum)**, jumping across 79 channels at **1,600 hops per second**.' },
        { t: 'p', text: 'Bluetooth organises devices into two topologies that are favourite STET/TRE questions:' },
        { t: 'list', items: [
          '**Piconet:** The basic Bluetooth network consisting of **1 Master** (called the Primary) and up to **7 active Slaves** (Secondaries), giving a maximum of **8 active devices** in one piconet (addressed by a 3-bit Active Member Address, `2^3 − 1 = 7` slaves since `000` is broadcast). Up to **255 additional parked slaves** can remain synchronised in low-power sleep mode and swap in when an active slave parks. All communication goes strictly through the Master — slaves never talk directly to each other.',
          '**Scatternet:** Two or more overlapping piconets linked together by a **bridge node** that participates in both (for example, a device acting as a slave in Piconet 1 and a master or slave in Piconet 2).'
        ] },
        { t: 'h', text: 'Wi-Fi (IEEE 802.11): Bands, Architecture and CSMA/CA' },
        { t: 'p', text: '**Wi-Fi** is the commercial name for Wireless LAN (**WLAN**) standards in the **IEEE 802.11** family. Devices connect through a central **Access Point (AP)** to form a **BSS (Basic Service Set)**; multiple BSSs connected via a distribution system (Ethernet backbone) form an **ESS (Extended Service Set)** sharing one network name (**SSID**). Because wireless radios cannot listen while transmitting (making collision detection impossible), Wi-Fi uses **CSMA/CA (Carrier Sense Multiple Access with Collision Avoidance)** — with optional RTS/CTS handshakes to solve the **hidden terminal problem** — rather than wired Ethernet’s CSMA/CD.' },
        { t: 'table', title: 'Major IEEE 802.11 (Wi-Fi) Standards and Frequency Bands', head: ['Standard', 'Wi-Fi Gen', 'Frequency Band', 'Max Theoretical Rate', 'Key Notes'], rows: [
          ['802.11b', 'Wi-Fi 1', '2.4 GHz', '11 Mbps', 'Older, long range, crowded 2.4 GHz band'],
          ['802.11a', 'Wi-Fi 2', '5 GHz', '54 Mbps', 'Less interference, shorter range through walls'],
          ['802.11g', 'Wi-Fi 3', '2.4 GHz', '54 Mbps', 'Backward compatible with 802.11b'],
          ['802.11n', 'Wi-Fi 4', '2.4 & 5 GHz', '600 Mbps', 'Introduced **MIMO** (multiple antennas) and dual-band'],
          ['802.11ac', 'Wi-Fi 5', '5 GHz only', 'Up to 6.9 Gbps', 'Wider channels (80/160 MHz) & MU-MIMO'],
          ['802.11ax', 'Wi-Fi 6 / 6E', '2.4, 5 & 6 GHz', 'Up to 9.6 Gbps', 'Uses **OFDMA** for high-density stadiums/campuses']
        ] },
        { t: 'h', text: 'Mobile Cellular Evolution: 1G → 2G → 3G → 4G LTE → 5G' },
        { t: 'table', title: 'Generations of Mobile Cellular Networks (1G to 5G)', head: ['Gen', 'Era', 'Core Technology', 'Switching', 'Typical Speed & Signature Services'], rows: [
          ['**1G**', '1980s', 'AMPS, NMT (Analogue, FDMA)', 'Circuit-switched', '~2.4 kbps; **analogue voice only**, no encryption, no SMS'],
          ['**2G**', '1990s', 'GSM (TDMA), CDMA; 2.5G GPRS/EDGE', 'Circuit (voice) + Packet (2.5G)', '9.6–384 kbps; **digital voice**, encrypted, **SMS** & MMS'],
          ['**3G**', '2000s', 'UMTS / WCDMA, CDMA2000, HSPA', 'Circuit + Packet', '2 Mbps – 42 Mbps; mobile web browsing, **video calling**, GPS apps'],
          ['**4G LTE**', '2010s', 'LTE / LTE-Advanced (**OFDMA**, MIMO)', '**All-IP Packet-Switched**', '100 Mbps – 1 Gbps; HD streaming, **VoLTE** (voice over IP)'],
          ['**5G NR**', '2020s', 'New Radio (Sub-6 GHz + **mmWave**)', '**All-IP** + Network Slicing', 'Up to 10–20 Gbps, **< 1 ms latency**; **eMBB, URLLC** (autonomous cars/surgery), **mMTC** (massive IoT)']
        ] },
        { t: 'h', text: 'VPN (Virtual Private Network): Encrypted Tunnelling' },
        { t: 'p', text: 'A **VPN (Virtual Private Network)** extends a private corporate or personal network securely across a **public, untrusted network** such as the Internet. It achieves this through **tunnelling** (encapsulating each original private packet inside a new outer IP packet) combined with **strong encryption** and **authentication**. Even if an attacker on public airport Wi-Fi intercepts the packets, they see only encrypted ciphertext addressed to the VPN gateway.' },
        { t: 'list', items: [
          '**Remote-Access VPN:** Connects an individual remote employee’s laptop or smartphone to the company headquarters LAN.',
          '**Site-to-Site VPN:** Permanently links two branch office networks (e.g., Patna branch router to Mumbai HQ router) over the Internet, replacing expensive leased lines.',
          '**Key VPN Protocols:** **IPSec** (operates at Layer 3 in Transport or Tunnel mode), **SSL/TLS VPN** (e.g., OpenVPN, runs over TCP/UDP 443 and easily passes firewalls), and **WireGuard** (modern, ultra-fast kernel-level UDP VPN).'
        ] },
        { t: 'example', n: '10.1', level: 1, title: 'Bluetooth Piconet Active Capacity and Scatternet Reasoning', problem: 'A smart home hub acts as the Bluetooth Master in a piconet with 11 Bluetooth sensors in the same room. (a) How many sensors can actively exchange data with the Master at the same time? (b) What state must the remaining sensors be in? (c) How can two such piconets communicate?', recognise: 'Bluetooth piconet = 1 Master + max 7 active Slaves (3-bit active address, `000` reserved for broadcast).', method: 'Subtract 7 from 11 for parked devices; explain bridge node for scatternet.', steps: [
          'A single Bluetooth piconet supports at most **7 active slaves** alongside 1 Master (8 active devices total).',
          'Out of 11 sensors, **7 sensors** can be active simultaneously.',
          'The remaining `11 − 7 = 4` sensors must stay in **parked** mode (up to 255 parked slaves are allowed) and wait for the Master to swap them into active slots.',
          'To link two piconets, at least one device acts as a shared bridge node (e.g., slave in Piconet A and master/slave in Piconet B), forming a **scatternet**.'
        ], answer: '7 active sensors, 4 parked sensors; linked via a bridge node to form a scatternet.', verify: '3-bit Active Member Address gives 2^3 = 8 codes: 000 = broadcast, 001–111 = 7 active slaves.' },
        { t: 'hinglish', text: '**Hinglish recap:** **Bluetooth (802.15.1)** 2.4 GHz par chalta hai; ek **piconet** mein **1 Master + max 7 active Slaves** (= 8 active devices) aur 255 parked devices hote hain; do piconets milkar **scatternet** banate hain. **Wi-Fi (802.11)** mein **CSMA/CA** use hota hai. Mobile mein **1G analogue** tha, **2G digital + SMS**, **3G video call**, **4G All-IP (LTE/VoLTE)**, aur **5G** mein ultra-low latency (`< 1 ms`) aur IoT hai. **VPN** public Internet par **encrypted tunnel** banakar data surakshit rakhta hai.' }
      ]
    },
    {
      id: 't11',
      title: '11. Exam Facts, Common Traps and Rapid Revision Strategy (CN.5)',
      level: 3,
      blocks: [
        { t: 'p', text: 'Chapter CN.5 is one of the highest-yield chapters in Bihar STET Paper II and BPSC TRE Computer Science because examiners can test both **instant-recall facts** (port numbers, header sizes, protocol roles, cellular generations) and **clean 2-minute numericals** (TCP sequence/ack numbers, Slow Start/AIMD congestion windows, HTTP RTTs, and UDP header decoding). Mastering the distinction between closely paired concepts eliminates nearly every negative-marking trap.' },
        { t: 'h', text: 'High-Yield Side-by-Side Comparison Matrix' },
        { t: 'table', title: 'Top 8 Confused Pairs in Transport & Application Layers', head: ['Pair', 'First Concept', 'Second Concept', 'Instant Exam Decider'], rows: [
          ['TCP vs UDP', 'Connection-oriented, reliable, 20–60 B header, byte-stream', 'Connectionless, unreliable, fixed 8 B header, message boundaries', 'Need reliability → TCP; need speed/broadcast → UDP'],
          ['Flow vs Congestion Control', 'Uses `rwnd`; protects **receiver** buffer', 'Uses `cwnd`; protects **network** routers', 'Effective window = `min(cwnd, rwnd)`'],
          ['3 Dup ACKs vs Timeout (Reno)', 'Mild loss → `cwnd = ssthresh = cwnd/2` (Fast Recovery)', 'Severe loss → `ssthresh = cwnd/2`, **`cwnd = 1 MSS`**', '3 Dup ACKs halves; Timeout resets to 1'],
          ['HTTP vs FTP', 'Stateless, in-band, single port (**80/443**)', 'Stateful, out-of-band, dual ports (**21 control, 20 data**)', 'Web pages → HTTP; dual-port file transfer → FTP'],
          ['POP3 vs IMAP', 'Port **110**, download-and-delete, single device', 'Port **143**, stays on server, folders synced across devices', 'Multi-device sync → IMAP'],
          ['Telnet vs SSH', 'Port **23**, plaintext (insecure)', 'Port **22**, encrypted (public + symmetric key)', 'Secure remote login → SSH'],
          ['SNMP 161 vs 162', 'Port **161**: Manager → Agent (Get/Set polling)', 'Port **162**: Agent → Manager (unsolicited Trap alert)', 'Trap = 162'],
          ['CSMA/CD vs CSMA/CA', 'Wired Ethernet (**802.3**), Collision Detection', 'Wireless Wi-Fi (**802.11**), Collision Avoidance', 'Wi-Fi = CA; Ethernet = CD']
        ] },
        { t: 'h', text: 'Top 10 Exam Traps and How to Beat Them' },
        { t: 'list', items: [
          '**Trap 1:** Picking `65,536` as the maximum port number. **Fix:** Valid ports are `0` to `65,535` (total count is `65,536`).',
          '**Trap 2:** Putting port `1024` in Well-Known ports. **Fix:** Well-Known ends at `1023`; `1024` is the first Registered port.',
          '**Trap 3:** Thinking UDP has no error detection at all. **Fix:** UDP has a 16-bit checksum for **error detection** (mandatory in IPv6), just no error *recovery/retransmission*.',
          '**Trap 4:** Incrementing TCP sequence number on a pure ACK. **Fix:** Only data bytes, `SYN` (1), and `FIN` (1) consume sequence numbers; a pure `ACK` consumes `0`.',
          '**Trap 5:** Forgetting `HLEN` is in 4-byte words. **Fix:** Multiply TCP `HLEN` by `4` to get header bytes (`HLEN = 5 → 20 B`, `HLEN = 15 → 60 B`).',
          '**Trap 6:** Calling Slow Start "linear growth". **Fix:** Slow Start is **exponential** (`×2` per RTT); **Congestion Avoidance (AIMD)** is linear (`+1 MSS` per RTT).',
          '**Trap 7:** Confusing `401` and `403`. **Fix:** `401 Unauthorized` = not authenticated (login needed); `403 Forbidden` = authenticated but permission denied.',
          '**Trap 8:** Saying SMTP retrieves email. **Fix:** SMTP is **push-only** (sending); POP3/IMAP pull email from the receiver’s mail server.',
          '**Trap 9:** Saying DNS uses ONLY UDP. **Fix:** DNS uses **UDP 53** for standard queries and **TCP 53** for zone transfers and large responses (> 512 B).',
          '**Trap 10:** Counting 7 total devices in a Bluetooth piconet. **Fix:** A piconet has **1 Master + 7 active Slaves = 8 active devices** total.'
        ] },
        { t: 'callout', kind: 'shortcut', title: '5-Minute Pre-Exam Revision Routine for CN.5', text: '1. Chant the **UDP-only/dual** port hook (**D-D-T-N-S**: DNS 53, DHCP 67/68, TFTP 69, NTP 123, SNMP 161/162) and the **TCP ports** (20/21 FTP, 22 SSH, 23 Telnet, 25 SMTP, 80 HTTP, 110 POP3, 143 IMAP, 443 HTTPS). 2. Sketch **U-A-P-R-S-F** flags and the **3-way / 4-way** arrows. 3. Draw the **cwnd sawtooth** (Slow Start ×2, AIMD +1, 3-Dup halves, Timeout → 1). 4. Recite **DORA**, **A/AAAA/MX/CNAME/NS/PTR**, and **1G→5G** keywords.' },
        { t: 'example', n: '11.1', level: 3, title: 'Combined Exam Scenario: Tracing One Web Click Across All CN.5 Protocols', problem: 'A student connects a new laptop to college Wi-Fi, gets an IP automatically, opens `https://exam.bihar.gov.in`, and downloads a syllabus PDF. Identify the exact protocol, transport layer (TCP/UDP), and destination port used at each of the three stages: (1) obtaining an IP address, (2) resolving `exam.bihar.gov.in` to an IPv4 address, and (3) securely fetching the webpage.', recognise: 'Match each stage to its Application protocol, Transport protocol, and well-known destination port.', method: 'Walk chronologically from Layer-2 Wi-Fi join through DHCP, DNS, and HTTPS.', steps: [
          'Stage 1 (Auto IP): **DHCP** runs the **DORA** exchange over **UDP** from client port `68` to server port **`67`** (obtaining IP, subnet mask, gateway, and DNS server).',
          'Stage 2 (Name resolution): **DNS** sends an **`A` record** query over **UDP** to destination port **`53`** (Host → Local DNS recursive; Local → Root → `.in` TLD → Authoritative iterative).',
          'Stage 3 (Secure web fetch): Browser runs a TCP **3-way handshake** (`SYN`, `SYN-ACK`, `ACK`) followed by TLS handshake and **HTTPS** `GET` request over **TCP** destination port **`443`** (or QUIC over UDP 443 for HTTP/3).'
        ], answer: '(1) DHCP / UDP 67; (2) DNS (A record) / UDP 53; (3) HTTPS / TCP 443.', verify: 'Every single step uses a distinct well-known port in the 0–1023 IANA range.' },
        { t: 'hinglish', text: '**Hinglish recap:** Exam hall mein CN.5 ke sawal sabse zyada scoring hote hain kyunki inmein confusion sirf 8 jodon (pairs) mein hota hai — TCP/UDP, rwnd/cwnd, Reno/Tahoe, HTTP/FTP, POP3/IMAP, Telnet/SSH, SNMP 161/162, aur CSMA/CD vs CA. Upar wali table aur 10 traps pakke kar lo, phir neeche ke 34 practice MCQs aur 18 flashcards solve karo!' }
      ]
    }
  ],
  summary: {
    points: [
      'The Transport layer provides process-to-process delivery using 16-bit port numbers (0–65,535): Well-Known (0–1023), Registered (1024–49151), and Dynamic/Ephemeral (49152–65535).',
      'UDP demultiplexes by a 2-tuple (Dst IP, Dst Port); TCP demultiplexes by a 4-tuple (Src IP, Src Port, Dst IP, Dst Port).',
      'UDP has a fixed 8-byte header (Src Port, Dst Port, Length, Checksum), is connectionless/unreliable, and excels in DNS, VoIP, gaming, live streaming, DHCP and SNMP.',
      'TCP has a 20–60 byte header (HLEN × 4), 6 control flags (URG, ACK, PSH, RST, SYN, FIN), byte-level sequence numbers, and cumulative acknowledgments.',
      'TCP opens connections via a 3-way handshake (SYN, SYN-ACK, ACK) and closes via a 4-way teardown (FIN, ACK, FIN, ACK) with TIME_WAIT = 2 × MSL on the active closer.',
      'Flow control (rwnd) protects the receiver; congestion control (cwnd) protects the network; Effective Window = min(cwnd, rwnd). Slow Start doubles cwnd per RTT; AIMD adds +1 MSS per RTT; 3 Dup ACKs halve cwnd in TCP Reno while Timeout resets cwnd to 1 MSS.',
      'Client-Server relies on an always-on server, whereas P2P is self-scalable. TCP servers call socket() → bind() → listen() → accept() → recv()/send() → close(); UDP omits listen() and accept().',
      'HTTP (TCP 80) / HTTPS (TCP 443) are stateless (cookies add state); FTP is stateful with dual TCP ports (21 control, 20 data).',
      'Email uses SMTP (TCP 25, push), MIME (attachments/non-ASCII), and POP3 (110) or IMAP (143, server-side sync). DNS (UDP/TCP 53) resolves names via Root → TLD → Authoritative servers using A, AAAA, MX, CNAME, NS and PTR records.',
      'SSH (TCP 22) replaces plaintext Telnet (TCP 23); SNMP uses UDP 161 (Get/Set) and 162 (Trap); DHCP uses UDP 67/68 with the DORA process.',
      'Bluetooth (802.15.1) forms piconets (1 master + up to 7 active slaves) and scatternets; Wi-Fi (802.11) uses CSMA/CA; cellular evolved from 1G analogue to 4G all-IP LTE and 5G (< 1 ms latency); VPNs provide encrypted tunnelling over public networks.'
    ],
    terms: [
      ['Socket Address', 'Combination of an IP address and a 16-bit port number (IP:Port) uniquely identifying a network process endpoint.'],
      ['Multiplexing / Demultiplexing', 'Combining data from multiple sockets into IP at the sender, and routing arriving segments to the right socket at the receiver.'],
      ['Pseudo-Header', 'Temporary 12-byte IP-derived header prepended during UDP/TCP checksum calculation to catch misrouted packets.'],
      ['Cumulative ACK', 'TCP acknowledgment confirming receipt of all contiguous bytes up to (Ack − 1) and requesting byte Ack next.'],
      ['TIME_WAIT (2 × MSL)', 'State entered by the active TCP closer after sending the final ACK to handle lost ACKs and drain delayed duplicates.'],
      ['AIMD', 'Additive Increase (+1 MSS/RTT), Multiplicative Decrease (halving on loss) — the core algorithm of TCP Congestion Avoidance.'],
      ['Out-of-Band Control', 'Sending control commands on a separate TCP connection (FTP port 21) from file data (FTP port 20).'],
      ['DORA', 'DHCP 4-step IP lease exchange: Discover, Offer, Request, Acknowledge over UDP ports 68 and 67.'],
      ['Piconet / Scatternet', 'Bluetooth WPAN with 1 Master + up to 7 active Slaves; multiple linked piconets form a scatternet.'],
      ['VPN Tunnelling', 'Encapsulating and encrypting private packets inside outer IP packets to travel securely over the public Internet.']
    ],
    mistakes: [
      'Writing 65,536 as the maximum port number instead of 65,535 (ports are numbered 0 to 65,535).',
      'Incrementing TCP sequence numbers on a pure ACK segment (only data bytes, SYN, and FIN consume sequence numbers).',
      'Forgetting to multiply TCP HLEN by 4 to obtain header size in bytes (HLEN = 5 means 20 bytes, max 15 means 60 bytes).',
      'Confusing Slow Start (exponential growth) with Congestion Avoidance (linear +1 MSS/RTT growth).',
      'Swapping FTP Control (21) and Data (20) ports, or SNMP Manager polling (161) and Agent Trap (162) ports.',
      'Confusing HTTP 401 Unauthorized (authentication needed) with 403 Forbidden (authenticated but access denied).',
      'Claiming a Bluetooth piconet holds 7 total devices instead of 8 active devices (1 master + 7 active slaves).'
    ]
  },
  formulaSheet: [
    ['16-bit port space', '2^{16} = 65,536 ports (0 to 65,535)'],
    ['UDP total length', 'Length = 8 + Payload bytes (max IPv4 payload = 65,507 B)'],
    ['TCP header size from HLEN', 'Header bytes = HLEN × 4 (min 20 B, max 60 B)'],
    ['Standard Ethernet TCP MSS', 'MTU (1500) − IPv4 (20) − TCP (20) = 1,460 bytes'],
    ['TCP next sequence / ACK', 'Ack = Seq + DataBytes (+1 for SYN or FIN; +0 for pure ACK)'],
    ['TCP TIME_WAIT duration', '2 × MSL (Maximum Segment Lifetime)'],
    ['Effective TCP window', 'W = min(cwnd, rwnd); Bytes in flight ≤ W'],
    ['Slow Start vs Congestion Avoidance', 'Slow Start: cwnd × 2 per RTT; AIMD: cwnd + 1 MSS per RTT'],
    ['TCP Reno vs Tahoe on loss', 'ssthresh = floor(cwnd / 2); Reno 3-Dup: cwnd = ssthresh; Timeout: cwnd = 1 MSS'],
    ['Client-Server vs P2P time', 'D_{CS} = max(NF/u_s, F/d_{min}); D_{P2P} = max(F/u_s, F/d_{min}, NF/(u_s + Σu_i))'],
    ['HTTP RTT (1 HTML + M objects)', 'Non-persistent: 2(1 + M) RTT; Persistent non-pipelined: (2 + M) RTT; Pipelined: 3 RTT'],
    ['Bluetooth piconet active capacity', '1 Master + 7 active Slaves = 8 active devices (+ up to 255 parked)']
  ],
  exam: {
    focus: [
      'Direct MCQs on well-known port numbers (FTP 20/21, SSH 22, Telnet 23, SMTP 25, DNS 53, DHCP 67/68, HTTP 80, POP3 110, IMAP 143, SNMP 161/162, HTTPS 443).',
      'UDP 8-byte header vs TCP 20–60 byte header, HLEN calculation, and TCP flags (SYN, ACK, FIN, RST, PSH, URG).',
      'TCP 3-way handshake and 4-way teardown sequence/ack numericals and TIME_WAIT (2 × MSL).',
      'TCP sliding window (rwnd) and congestion control (Slow Start exponential, AIMD linear, 3-Dup-ACK vs Timeout).',
      'HTTP methods & status codes (200, 301, 400, 401, 403, 404, 500), persistent vs non-persistent RTTs, and FTP active vs passive.',
      'SMTP vs POP3 vs IMAP vs MIME, DNS resource records (A, AAAA, MX, CNAME, NS, PTR) and recursive vs iterative lookup.',
      'Bluetooth piconet/scatternet, Wi-Fi 802.11 CSMA/CA, 1G–5G cellular generations, and VPN tunnelling.'
    ],
    note: 'No official STET/TRE PYQ texts are included because verified papers with official keys are not in the repository; all practice items below are AI-generated (labelled).'
  },
  sources: [
    { label: 'Behrouz A. Forouzan, Data Communications and Networking, 5th ed. (Chapters 23, 24, 25, 26, 15, 16)' },
    { label: 'James F. Kurose & Keith W. Ross, Computer Networking: A Top-Down Approach, 8th ed. (Chapters 2, 3, 7)' },
    { label: 'Andrew S. Tanenbaum & David J. Wetherall, Computer Networks, 5th ed. (Chapters 4, 6, 7)' },
    { label: 'IETF RFCs: RFC 768 (UDP), RFC 793 / 9293 (TCP), RFC 9110 (HTTP), RFC 1035 (DNS), RFC 2131 (DHCP), RFC 5321 (SMTP)' },
    { label: 'NCERT Class 12 Computer Science — Chapter 10: Computer Networks' }
  ],
  practice: [
    { id: 'p1', type: 'mcq', difficulty: 'E', q: 'Which OSI layer is responsible for process-to-process delivery using 16-bit port numbers?', options: ['Data Link layer', 'Network layer', 'Transport layer', 'Session layer'], answer: 2, explain: 'Layer 4 (Transport) extends IP host-to-host delivery to process-to-process delivery using 16-bit port numbers.', label: 'AI-generated practice' },
    { id: 'p2', type: 'mcq', difficulty: 'E', q: 'What is the exact range of IANA Well-Known (System) port numbers?', options: ['1 to 1024', '0 to 1023', '1024 to 49151', '49152 to 65535'], answer: 1, explain: 'Well-Known ports span 0 to 1023 (1,024 ports total); port 1024 starts the Registered range.', label: 'AI-generated practice' },
    { id: 'p3', type: 'mcq', difficulty: 'E', q: 'Port numbers from 49,152 to 65,535 are classified by IANA as:', options: ['Well-Known ports', 'Registered ports', 'Dynamic / Ephemeral ports', 'Reserved kernel ports'], answer: 2, explain: 'Ports 49,152–65,535 are Dynamic/Private/Ephemeral ports assigned temporarily by client OSes.', label: 'AI-generated practice' },
    { id: 'p4', type: 'mcq', difficulty: 'M', q: 'A TCP connection socket at a server is uniquely demultiplexed using which tuple?', options: ['(Destination Port) only', '(Destination IP, Destination Port)', '(Source IP, Source Port, Destination IP, Destination Port)', '(Source MAC, Destination MAC, Port)'], answer: 2, explain: 'TCP uses a 4-tuple (Src IP, Src Port, Dst IP, Dst Port), whereas UDP uses only the 2-tuple (Dst IP, Dst Port).', label: 'AI-generated practice' },
    { id: 'p5', type: 'mcq', difficulty: 'E', q: 'What is the fixed size of a UDP header?', options: ['4 bytes', '8 bytes', '16 bytes', '20 bytes'], answer: 1, explain: 'A UDP header is always 8 bytes: Source Port (2 B), Destination Port (2 B), Length (2 B), Checksum (2 B).', label: 'AI-generated practice' },
    { id: 'p6', type: 'mcq', difficulty: 'M', q: 'A UDP datagram has a Length field value of 52 bytes. How many bytes of application payload does it carry?', options: ['32 bytes', '44 bytes', '52 bytes', '60 bytes'], answer: 1, explain: 'UDP Length includes the 8-byte header plus payload, so Payload = 52 − 8 = 44 bytes.', label: 'AI-generated practice' },
    { id: 'p7', type: 'mcq', difficulty: 'M', q: 'Which statement about the UDP checksum is TRUE?', options: ['UDP has no checksum field at all', 'It is mandatory in IPv4 and optional in IPv6', 'It is optional in IPv4 and mandatory in IPv6', 'It corrects single-bit errors automatically'], answer: 2, explain: 'In IPv4 a UDP checksum of 0x0000 disables checking; in IPv6 the UDP checksum is mandatory. It only detects errors.', label: 'AI-generated practice' },
    { id: 'p8', type: 'mcq', difficulty: 'E', q: 'Which application is BEST served by UDP rather than TCP?', options: ['Downloading a banking PDF', 'Sending an email via SMTP', 'Real-time VoIP audio call', 'Remote terminal login via SSH'], answer: 2, explain: 'VoIP is delay-sensitive and loss-tolerant; TCP retransmissions would introduce unacceptable audio lag.', label: 'AI-generated practice' },
    { id: 'p9', type: 'mcq', difficulty: 'E', q: 'What are the minimum and maximum lengths of a TCP header?', options: ['8 bytes and 20 bytes', '16 bytes and 32 bytes', '20 bytes and 60 bytes', '20 bytes and 40 bytes'], answer: 2, explain: 'The 4-bit HLEN field ranges from 5 (5 × 4 = 20 B) to 15 (15 × 4 = 60 B, including up to 40 B of options).', label: 'AI-generated practice' },
    { id: 'p10', type: 'mcq', difficulty: 'M', q: 'If the 4-bit Header Length (HLEN) field in a TCP segment is binary `1100`, how many bytes of Options are present?', options: ['12 bytes', '20 bytes', '28 bytes', '48 bytes'], answer: 2, explain: '1100_2 = 12 words → 12 × 4 = 48 B total header. Subtracting the 20 B base header leaves 28 B of options.', label: 'AI-generated practice' },
    { id: 'p11', type: 'mcq', difficulty: 'E', q: 'Which TCP flag is used to abruptly abort a connection due to a fatal error or closed port?', options: ['FIN', 'SYN', 'RST', 'PSH'], answer: 2, explain: 'RST (Reset) immediately tears down a connection without a graceful 4-way handshake.', label: 'AI-generated practice' },
    { id: 'p12', type: 'mcq', difficulty: 'M', q: 'Host A sends a TCP segment with `Seq = 3001` carrying `250 bytes` of data. If received intact, what `Ack` number does Host B return?', options: ['3002', '3250', '3251', '3252'], answer: 2, explain: 'Bytes 3001 through 3250 are received; cumulative ACK names the next expected byte: 3001 + 250 = 3251.', label: 'AI-generated practice' },
    { id: 'p13', type: 'mcq', difficulty: 'M', q: 'In a TCP 3-way handshake, the client sends `SYN` with `Seq = 500`, and the server picks `ISN = 900`. What are `Seq` and `Ack` in the server’s `SYN-ACK` segment?', options: ['Seq = 900, Ack = 500', 'Seq = 900, Ack = 501', 'Seq = 901, Ack = 501', 'Seq = 501, Ack = 901'], answer: 1, explain: 'The server sends its own ISN (Seq = 900) and acknowledges the client’s SYN (which consumes 1 seq) with Ack = 501.', label: 'AI-generated practice' },
    { id: 'p14', type: 'mcq', difficulty: 'H', q: 'Which TCP segments consume 1 sequence number even when carrying zero bytes of application data?', options: ['ACK and PSH', 'SYN and FIN', 'SYN and ACK', 'FIN and RST'], answer: 1, explain: 'Only SYN and FIN consume 1 phantom sequence number; a pure ACK consumes 0 sequence numbers.', label: 'AI-generated practice' },
    { id: 'p15', type: 'mcq', difficulty: 'M', q: 'Why does the active closer in a TCP 4-way teardown stay in `TIME_WAIT` for `2 × MSL`?', options: ['To allow the server to send more data', 'To retransmit the final ACK if lost and let delayed duplicates drain from the network', 'To compute the UDP checksum', 'To negotiate a new MSS'], answer: 1, explain: 'Waiting 2 × MSL guarantees a retransmitted FIN can be re-ACKed and old wandering segments expire before port reuse.', label: 'AI-generated practice' },
    { id: 'p16', type: 'mcq', difficulty: 'M', q: 'In TCP, if `cwnd = 18 KB` and the receiver advertises `rwnd = 12 KB`, what is the maximum amount of unacknowledged data allowed in flight?', options: ['6 KB', '12 KB', '18 KB', '30 KB'], answer: 1, explain: 'Effective sending window W = min(cwnd, rwnd) = min(18 KB, 12 KB) = 12 KB.', label: 'AI-generated practice' },
    { id: 'p17', type: 'mcq', difficulty: 'M', q: 'During the TCP Slow Start phase (while `cwnd < ssthresh`), how does `cwnd` grow every RTT assuming all segments are acknowledged?', options: ['Linearly (+1 MSS per RTT)', 'Exponentially (doubles every RTT)', 'Stays constant', 'Halves every RTT'], answer: 1, explain: 'In Slow Start, cwnd increases by 1 MSS per ACK, causing cwnd to double every RTT (1, 2, 4, 8, ...).', label: 'AI-generated practice' },
    { id: 'p18', type: 'mcq', difficulty: 'H', q: 'A TCP Reno sender has `cwnd = 32 MSS` when it receives **3 duplicate ACKs**. What are the new `ssthresh` and `cwnd` upon entering Congestion Avoidance?', options: ['ssthresh = 16 MSS, cwnd = 1 MSS', 'ssthresh = 16 MSS, cwnd = 16 MSS', 'ssthresh = 32 MSS, cwnd = 16 MSS', 'ssthresh = 16 MSS, cwnd = 32 MSS'], answer: 1, explain: 'On 3 duplicate ACKs, TCP Reno sets ssthresh = cwnd/2 = 16 MSS and halves cwnd to 16 MSS (Fast Recovery).', label: 'AI-generated practice' },
    { id: 'p19', type: 'mcq', difficulty: 'H', q: 'If the same TCP Reno sender at `cwnd = 32 MSS` instead experiences a **retransmission timeout**, what are the new `ssthresh` and `cwnd`?', options: ['ssthresh = 16 MSS, cwnd = 16 MSS', 'ssthresh = 16 MSS, cwnd = 1 MSS', 'ssthresh = 1 MSS, cwnd = 1 MSS', 'ssthresh = 32 MSS, cwnd = 1 MSS'], answer: 1, explain: 'On timeout, both Tahoe and Reno set ssthresh = cwnd/2 = 16 MSS and reset cwnd = 1 MSS (Slow Start).', label: 'AI-generated practice' },
    { id: 'p20', type: 'mcq', difficulty: 'H', q: 'A TCP connection starts at `cwnd = 1 MSS` with `ssthresh = 8 MSS`. Assuming no packet loss, what is `cwnd` in transmission round 6?', options: ['8 MSS', '10 MSS', '16 MSS', '32 MSS'], answer: 1, explain: 'Round 1: 1; Round 2: 2; Round 3: 4; Round 4: 8 (hits ssthresh → AIMD); Round 5: 9; Round 6: 10 MSS.', label: 'AI-generated practice' },
    { id: 'p21', type: 'mcq', difficulty: 'E', q: 'Which key property makes Peer-to-Peer (P2P) file distribution self-scalable as more peers join?', options: ['A faster central router', 'Every new peer contributes upload bandwidth in addition to download demand', 'P2P uses UDP port 80', 'P2P eliminates IP addressing'], answer: 1, explain: 'In P2P, each peer acts as both client and server, adding upload capacity to the swarm as N grows.', label: 'AI-generated practice' },
    { id: 'p22', type: 'mcq', difficulty: 'M', q: 'Which socket API system calls are used by a **TCP** server but NOT by a connectionless **UDP** server?', options: ['socket() and bind()', 'listen() and accept()', 'sendto() and recvfrom()', 'bind() and close()'], answer: 1, explain: 'UDP is connectionless, so a UDP server calls socket() → bind() → recvfrom()/sendto() without listen() or accept().', label: 'AI-generated practice' },
    { id: 'p23', type: 'mcq', difficulty: 'E', q: 'Which HTTP status code means the client is authenticated (or identity is known) but does NOT have permission to access the resource?', options: ['400 Bad Request', '401 Unauthorized', '403 Forbidden', '404 Not Found'], answer: 2, explain: '401 asks for authentication; 403 Forbidden means access is explicitly denied due to insufficient permissions.', label: 'AI-generated practice' },
    { id: 'p24', type: 'mcq', difficulty: 'H', q: 'Fetching 1 HTML page plus 4 embedded images from the same server takes how many RTTs using **non-persistent HTTP** (serial) vs **persistent HTTP without pipelining**?', options: ['5 RTTs vs 3 RTTs', '10 RTTs vs 6 RTTs', '8 RTTs vs 5 RTTs', '10 RTTs vs 3 RTTs'], answer: 1, explain: '5 total objects: non-persistent = 2 × 5 = 10 RTTs; persistent non-pipelined = 1 (TCP) + 5 (objects) = 6 RTTs.', label: 'AI-generated practice' },
    { id: 'p25', type: 'mcq', difficulty: 'E', q: 'In standard Active FTP, which TCP ports are used for the Control connection and the Data connection respectively?', options: ['20 for Control, 21 for Data', '21 for Control, 20 for Data', '22 for Control, 23 for Data', '80 for Control, 443 for Data'], answer: 1, explain: 'FTP uses TCP port 21 for persistent out-of-band Control commands and TCP port 20 for Data transfers.', label: 'AI-generated practice' },
    { id: 'p26', type: 'mcq', difficulty: 'E', q: 'Which protocol is used to **push** (send) outgoing email from a mail client to a mail server and between mail servers?', options: ['POP3 (port 110)', 'IMAP (port 143)', 'SMTP (port 25)', 'SNMP (port 161)'], answer: 2, explain: 'SMTP (TCP port 25) is the push protocol for sending email; POP3 and IMAP pull email for reading.', label: 'AI-generated practice' },
    { id: 'p27', type: 'mcq', difficulty: 'M', q: 'Why is **MIME** required alongside SMTP when emailing a PDF or photograph?', options: ['SMTP runs over UDP and needs reliability', 'SMTP natively supports only 7-bit ASCII text, so MIME encodes binary/non-ASCII attachments into ASCII', 'MIME encrypts the TCP port number', 'MIME replaces DNS lookup'], answer: 1, explain: 'MIME (Multipurpose Internet Mail Extensions) encodes non-ASCII text and binary files (e.g., via Base64) for 7-bit ASCII SMTP.', label: 'AI-generated practice' },
    { id: 'p28', type: 'mcq', difficulty: 'E', q: 'Which DNS resource record maps a domain name to its **128-bit IPv6** address?', options: ['A', 'AAAA', 'MX', 'CNAME'], answer: 1, explain: 'A maps to 32-bit IPv4; AAAA (Quad-A) maps to 128-bit IPv6; MX maps to mail servers; CNAME maps aliases.', label: 'AI-generated practice' },
    { id: 'p29', type: 'mcq', difficulty: 'M', q: 'Which DNS record identifies the mail server responsible for accepting email for a domain?', options: ['NS', 'PTR', 'MX', 'SOA'], answer: 2, explain: 'MX (Mail Exchange) records specify the mail server hostname for a domain.', label: 'AI-generated practice' },
    { id: 'p30', type: 'mcq', difficulty: 'E', q: 'What is the correct order of the four messages in the DHCP **DORA** process?', options: ['Discover, Offer, Request, Acknowledge', 'Detect, Open, Reply, Assign', 'Discover, Open, Request, Accept', 'Dynamic, Offer, Release, Acknowledge'], answer: 0, explain: 'DHCP assigns an IP lease via Discover → Offer → Request → Acknowledge over UDP ports 68 and 67.', label: 'AI-generated practice' },
    { id: 'p31', type: 'mcq', difficulty: 'M', q: 'In SNMP, an Agent sends an unsolicited alert (Trap) to the SNMP Manager on which port and transport protocol?', options: ['TCP port 161', 'UDP port 161', 'UDP port 162', 'TCP port 162'], answer: 2, explain: 'SNMP Manager polling uses UDP 161; unsolicited Agent Traps go to the Manager on UDP 162.', label: 'AI-generated practice' },
    { id: 'p32', type: 'mcq', difficulty: 'E', q: 'How many active devices at most can participate simultaneously in a single Bluetooth **piconet**?', options: ['7 (1 master + 6 slaves)', '8 (1 master + 7 active slaves)', '16 (1 master + 15 slaves)', '255 active devices'], answer: 1, explain: 'A Bluetooth piconet supports 1 Master and up to 7 active Slaves (8 active devices total), plus up to 255 parked slaves.', label: 'AI-generated practice' },
    { id: 'p33', type: 'mcq', difficulty: 'M', q: 'Which cellular generation was the FIRST to adopt an **all-IP packet-switched** architecture (supporting VoLTE)?', options: ['2G (GSM)', '3G (UMTS)', '4G (LTE)', '1G (AMPS)'], answer: 2, explain: '4G LTE eliminated legacy circuit-switched voice cores in favour of an all-IP packet-switched network with VoLTE.', label: 'AI-generated practice' },
    { id: 'p34', type: 'mcq', difficulty: 'H', q: 'A host connects to a corporate LAN over public café Wi-Fi using an IPSec VPN in Tunnel mode. What does the VPN primarily provide?', options: ['Faster DNS caching via UDP 53', 'Encapsulation and encryption of private IP packets inside outer IP packets across the public Internet', 'Replacing MAC addresses with port numbers', 'Eliminating the need for TCP handshakes'], answer: 1, explain: 'A VPN builds an encrypted tunnel across untrusted public networks by encapsulating and encrypting original packets inside outer IP packets.', label: 'AI-generated practice' }
  ],
  flashcards: [
    { q: 'What are the three IANA 16-bit port ranges?', a: 'Well-Known: 0–1023; Registered: 1024–49151; Dynamic/Ephemeral: 49152–65535 (total 65,536 ports).' },
    { q: 'UDP demultiplexing tuple vs TCP demultiplexing tuple?', a: 'UDP = 2-tuple (Dst IP, Dst Port); TCP = 4-tuple (Src IP, Src Port, Dst IP, Dst Port).' },
    { q: 'Size and four fields of a UDP header?', a: 'Fixed 8 bytes: Source Port (16 b), Dest Port (16 b), Length (16 b), Checksum (16 b).' },
    { q: 'Minimum and maximum size of a TCP header?', a: 'Minimum 20 bytes (HLEN = 5); maximum 60 bytes (HLEN = 15, with 40 B options).' },
    { q: 'The 6 classic TCP control flags (in order)?', a: 'URG, ACK, PSH, RST, SYN, FIN (mnemonic: U-A-P-R-S-F).' },
    { q: 'Which TCP flags consume 1 sequence number with 0 data bytes?', a: 'SYN and FIN each consume 1 sequence number; a pure ACK consumes 0.' },
    { q: 'Steps of TCP 3-way handshake and 4-way teardown?', a: 'Setup: SYN → SYN-ACK → ACK. Teardown: FIN → ACK → FIN → ACK (active closer enters TIME_WAIT = 2 × MSL).' },
    { q: 'Effective TCP window formula (flow vs congestion control)?', a: 'W = min(cwnd, rwnd); rwnd protects the receiver, cwnd protects the network.' },
    { q: 'TCP Slow Start vs Congestion Avoidance (AIMD) growth?', a: 'Slow Start doubles cwnd every RTT (exponential) until ssthresh; Congestion Avoidance adds +1 MSS per RTT (linear).' },
    { q: 'TCP Reno reaction to 3 Duplicate ACKs vs Timeout?', a: '3 Dup ACKs: ssthresh = cwnd/2, cwnd = ssthresh (Fast Recovery). Timeout: ssthresh = cwnd/2, cwnd = 1 MSS (Slow Start).' },
    { q: 'TCP server socket programming API sequence?', a: 'socket() → bind() → listen() → accept() → recv()/send() → close() (UDP omits listen and accept).' },
    { q: 'HTTP 401 vs 403 vs 404 vs 500 status codes?', a: '401 Unauthorized (login needed); 403 Forbidden (no permission); 404 Not Found; 500 Internal Server Error.' },
    { q: 'FTP ports and why FTP is called out-of-band?', a: 'TCP Port 21 (Control) and TCP Port 20 (Data); commands travel on a separate connection from file data.' },
    { q: 'Roles and ports of SMTP, POP3, IMAP and MIME?', a: 'SMTP (TCP 25, push); POP3 (TCP 110, download/delete); IMAP (TCP 143, server sync/folders); MIME (encodes attachments/non-ASCII).' },
    { q: 'Six key DNS resource record types?', a: 'A (IPv4), AAAA (IPv6), CNAME (alias), MX (mail server), NS (authoritative name server), PTR (reverse IP→name).' },
    { q: 'Ports of Telnet, SSH, SNMP and DHCP?', a: 'Telnet = TCP 23; SSH = TCP 22; SNMP = UDP 161 (Get/Set) & 162 (Trap); DHCP = UDP 67 (Server) & 68 (Client).' },
    { q: 'Bluetooth piconet capacity and IEEE standard?', a: 'IEEE 802.15.1 (2.4 GHz); 1 Master + up to 7 active Slaves = 8 active devices (+ up to 255 parked).' },
    { q: 'Key milestone of 1G, 2G, 3G, 4G LTE and 5G?', a: '1G: analogue voice; 2G: digital + SMS; 3G: mobile data/video call; 4G LTE: all-IP + VoLTE; 5G: < 1 ms latency, eMBB/URLLC/mMTC.' }
  ]
});
})();
