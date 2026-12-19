/* FULL CHAPTER — Network Security, Cyber Law, IPR and Digital Ethics:
   Firewalls (stateless packet-filtering, stateful inspection, application-level gateway/proxy, circuit-level gateway,
   NGFW, DMZ architecture) with ACL rule evaluation; Intrusion Detection Systems (IDS) vs Intrusion Prevention Systems
   (IPS), signature vs anomaly detection, NIDS vs HIDS, confusion matrix (TP, FP, FN, TN, precision, recall, FPR);
   VPNs (IPSec transport vs tunnel mode, SSL/TLS VPN, remote-access vs site-to-site) and Proxy servers (forward vs
   reverse proxy, caching, anonymity); Authentication & Access Control (knowledge/possession/inherence factors, 2FA/MFA,
   TOTP, SMS OTP, FIDO2/hardware keys, biometrics, CAPTCHA, password hygiene, Zero Trust); IT Act 2000 & IT (Amendment)
   Act 2008 (India), electronic records, digital signatures, CERT-In, key sections (43, 65, 66, 66A struck down in
   Shreya Singhal 2015, 66B–66F, 67–67B); Cyber crime categories & reporting in India (cybercrime.gov.in, helpline 1930);
   Intellectual Property Rights (Copyright, Patent, Trademark, Trade Secret, plagiarism vs fair use, FOSS vs proprietary
   licences: GPL, MIT, Apache, Creative Commons); Digital footprint (active vs passive), cookies, netiquette & social
   engineering hygiene; E-waste management (lead, mercury, cadmium, 3Rs, India E-Waste Management Rules & EPR) and
   ergonomic/health concerns (CVS, RSI, posture, screen addiction); Data Privacy & Digital Personal Data Protection
   (DPDP) Act 2023 (Data Principal, Data Fiduciary, consent, rights, Data Protection Board of India), plus exam traps
   and revision strategy.
   Covers syllabus chapters SEC.3 (Network security) and SEC.4 (Cyber law and ethics) for Bihar STET Paper II and
   BPSC TRE Higher Secondary Computer Science.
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

var dmzFirewallSvg = (function () {
  var o = '<svg viewBox="0 0 680 235" role="img" aria-label="Dual-firewall DMZ architecture separating the untrusted Internet, a perimeter DMZ hosting public Web, Mail and DNS servers, and the trusted Internal LAN hosting employee workstations and databases." style="' + S + ';max-width:680px;width:100%">';
  o += t(340, 20, 'Dual-Firewall DMZ (Screened Subnet) Architecture', { anchor: 'middle', bold: true, size: 14 });
  // Untrusted Internet
  o += rect(12, 42, 108, 152, DIM, 8);
  o += t(66, 68, 'Untrusted', { anchor: 'middle', bold: true, size: 12, fill: ACC });
  o += t(66, 86, 'Internet', { anchor: 'middle', bold: true, size: 13 });
  o += t(66, 114, 'External users', { anchor: 'middle', size: 11, fill: 'var(--ink2)' });
  o += t(66, 132, '&amp; attackers', { anchor: 'middle', size: 11, fill: 'var(--ink2)' });
  o += t(66, 168, 'HTTPS / SMTP', { anchor: 'middle', size: 10, mono: true });
  // External Firewall
  o += rect(146, 56, 72, 124, HI, 6, ACC);
  o += t(182, 86, 'External', { anchor: 'middle', bold: true, size: 11 });
  o += t(182, 102, 'Firewall', { anchor: 'middle', bold: true, size: 11 });
  o += t(182, 126, 'Allows 80,', { anchor: 'middle', size: 10, mono: true });
  o += t(182, 141, '443, 25, 53', { anchor: 'middle', size: 10, mono: true });
  o += t(182, 160, 'to DMZ only', { anchor: 'middle', size: 10, fill: 'var(--ink2)' });
  // DMZ
  o += rect(244, 38, 178, 160, 'var(--surface)', 8, ACC);
  o += t(333, 58, 'DMZ (Perimeter Zone)', { anchor: 'middle', bold: true, size: 12, fill: ACC });
  o += rect(260, 70, 146, 30, OK, 5) + t(333, 89, 'Web Server (443)', { anchor: 'middle', size: 11, bold: true });
  o += rect(260, 108, 146, 30, OK, 5) + t(333, 127, 'Mail Relay (25)', { anchor: 'middle', size: 11, bold: true });
  o += rect(260, 146, 146, 30, OK, 5) + t(333, 165, 'Public DNS (53)', { anchor: 'middle', size: 11, bold: true });
  // Internal Firewall
  o += rect(448, 56, 72, 124, HI, 6, ACC);
  o += t(484, 86, 'Internal', { anchor: 'middle', bold: true, size: 11 });
  o += t(484, 102, 'Firewall', { anchor: 'middle', bold: true, size: 11 });
  o += t(484, 126, 'Strict DB', { anchor: 'middle', size: 10, mono: true });
  o += t(484, 141, 'API rules', { anchor: 'middle', size: 10, mono: true });
  o += t(484, 160, 'Blocks direct', { anchor: 'middle', size: 10, fill: 'var(--ink2)' });
  // Internal LAN
  o += rect(546, 42, 122, 152, OK, 8);
  o += t(607, 68, 'Trusted LAN', { anchor: 'middle', bold: true, size: 12 });
  o += rect(558, 82, 98, 34, 'var(--surface)', 5) + t(607, 103, 'App / DB Server', { anchor: 'middle', size: 10, bold: true });
  o += rect(558, 126, 98, 34, 'var(--surface)', 5) + t(607, 147, 'Staff PCs', { anchor: 'middle', size: 10, bold: true });
  o += t(607, 180, 'Private RFC 1918', { anchor: 'middle', size: 10, fill: 'var(--ink2)' });
  // Arrows
  o += arrow(120, 118, 146, 118, ACC);
  o += arrow(218, 118, 244, 118, ACC);
  o += arrow(422, 118, 448, 118, ACC);
  o += arrow(520, 118, 546, 118, ACC);
  o += t(340, 220, 'Even if a DMZ web server is compromised, the Internal Firewall shields the Trusted LAN and Database.', { anchor: 'middle', size: 11, fill: 'var(--ink2)' });
  return o + '</svg>';
})();

var idsIpsSvg = (function () {
  var o = '<svg viewBox="0 0 680 250" role="img" aria-label="Comparison of passive out-of-band IDS receiving mirrored traffic versus inline IPS actively blocking attacks, alongside a 2 by 2 detection confusion matrix of TP, FP, FN and TN." style="' + S + ';max-width:680px;width:100%">';
  // Left panel: IDS vs IPS placement
  o += rect(12, 14, 348, 224, 'var(--surface)', 8);
  o += t(186, 36, 'Deployment: Passive IDS vs Inline IPS', { anchor: 'middle', bold: true, size: 13 });
  // IDS row
  o += t(26, 62, 'IDS (Out-of-band / Passive)', { bold: true, size: 11, fill: ACC });
  o += rect(26, 72, 74, 28, DIM, 5) + t(63, 90, 'Internet', { anchor: 'middle', size: 11 });
  o += rect(142, 72, 76, 28, OK, 5) + t(180, 90, 'Switch/TAP', { anchor: 'middle', size: 10, bold: true });
  o += rect(260, 72, 86, 28, OK, 5) + t(303, 90, 'Internal LAN', { anchor: 'middle', size: 10 });
  o += arrow(100, 86, 142, 86);
  o += arrow(218, 86, 260, 86);
  o += arrow(180, 100, 180, 122, ACC, true);
  o += rect(122, 122, 116, 26, HI, 5, ACC) + t(180, 139, 'IDS Sensor (Alert only)', { anchor: 'middle', size: 10, bold: true });
  // IPS row
  o += t(26, 174, 'IPS (Inline / Active Prevention)', { bold: true, size: 11, fill: ACC });
  o += rect(26, 184, 74, 28, DIM, 5) + t(63, 202, 'Internet', { anchor: 'middle', size: 11 });
  o += rect(134, 184, 92, 28, HI, 5, ACC) + t(180, 202, 'IPS (Drop/Block)', { anchor: 'middle', size: 10, bold: true });
  o += rect(260, 184, 86, 28, OK, 5) + t(303, 202, 'Internal LAN', { anchor: 'middle', size: 10 });
  o += arrow(100, 198, 134, 198, ACC);
  o += arrow(226, 198, 260, 198, ACC);
  o += t(180, 228, 'All traffic passes through IPS before reaching LAN', { anchor: 'middle', size: 10, fill: 'var(--ink2)' });
  // Right panel: Confusion matrix
  o += rect(376, 14, 292, 224, 'var(--surface)', 8);
  o += t(522, 36, 'IDS/IPS Confusion Matrix', { anchor: 'middle', bold: true, size: 13 });
  o += t(494, 62, 'Alert Fired', { anchor: 'middle', bold: true, size: 11 });
  o += t(606, 62, 'No Alert', { anchor: 'middle', bold: true, size: 11 });
  o += t(410, 108, 'Actual', { anchor: 'middle', bold: true, size: 10 });
  o += t(410, 122, 'Attack', { anchor: 'middle', bold: true, size: 10, fill: ACC });
  o += t(410, 178, 'Benign', { anchor: 'middle', bold: true, size: 10 });
  o += t(410, 192, 'Traffic', { anchor: 'middle', bold: true, size: 10 });
  // Cells
  o += rect(442, 74, 104, 66, OK, 6) + t(494, 100, 'TP', { anchor: 'middle', bold: true, size: 14 }) + t(494, 120, 'True Positive', { anchor: 'middle', size: 10 }) + t(494, 133, '(Attack caught)', { anchor: 'middle', size: 9, fill: 'var(--ink2)' });
  o += rect(554, 74, 104, 66, HI, 6, ACC) + t(606, 100, 'FN', { anchor: 'middle', bold: true, size: 14, fill: ACC }) + t(606, 120, 'False Negative', { anchor: 'middle', size: 10 }) + t(606, 133, '(Missed attack!)', { anchor: 'middle', size: 9, fill: 'var(--ink2)' });
  o += rect(442, 148, 104, 66, HI, 6) + t(494, 174, 'FP', { anchor: 'middle', bold: true, size: 14, fill: ACC }) + t(494, 194, 'False Positive', { anchor: 'middle', size: 10 }) + t(494, 207, '(False alarm)', { anchor: 'middle', size: 9, fill: 'var(--ink2)' });
  o += rect(554, 148, 104, 66, DIM, 6) + t(606, 174, 'TN', { anchor: 'middle', bold: true, size: 14 }) + t(606, 194, 'True Negative', { anchor: 'middle', size: 10 }) + t(606, 207, '(Normal pass)', { anchor: 'middle', size: 9, fill: 'var(--ink2)' });
  return o + '</svg>';
})();

var vpnProxySvg = (function () {
  var o = '<svg viewBox="0 0 680 245" role="img" aria-label="IPSec Transport mode versus Tunnel mode packet encapsulation at the top, and Forward Proxy versus Reverse Proxy traffic direction at the bottom." style="' + S + ';max-width:680px;width:100%">';
  // Top: IPSec Transport vs Tunnel
  o += rect(12, 10, 656, 108, 'var(--surface)', 8);
  o += t(340, 30, 'IPSec Packet Modes: Transport Mode vs Tunnel Mode', { anchor: 'middle', bold: true, size: 13 });
  // Transport mode
  o += t(26, 58, 'Transport (Host-to-Host):', { bold: true, size: 11 });
  o += rect(196, 42, 92, 26, DIM, 4) + t(242, 59, 'Orig IP Hdr', { anchor: 'middle', size: 10, mono: true });
  o += rect(290, 42, 74, 26, HI, 4, ACC) + t(327, 59, 'ESP Hdr', { anchor: 'middle', size: 10, bold: true });
  o += rect(366, 42, 180, 26, OK, 4) + t(456, 59, 'Encrypted TCP/UDP + Payload', { anchor: 'middle', size: 10 });
  o += rect(548, 42, 96, 26, HI, 4, ACC) + t(596, 59, 'ESP Trl + Auth', { anchor: 'middle', size: 9 });
  // Tunnel mode
  o += t(26, 98, 'Tunnel (Gateway VPN):', { bold: true, size: 11, fill: ACC });
  o += rect(196, 82, 86, 26, HI, 4, ACC) + t(239, 99, 'New IP Hdr', { anchor: 'middle', size: 10, bold: true });
  o += rect(284, 82, 66, 26, HI, 4, ACC) + t(317, 99, 'ESP Hdr', { anchor: 'middle', size: 10, bold: true });
  o += rect(352, 82, 210, 26, OK, 4) + t(457, 99, 'Encrypted [Orig IP + Payload]', { anchor: 'middle', size: 10, bold: true });
  o += rect(564, 82, 80, 26, HI, 4, ACC) + t(604, 99, 'ESP Auth', { anchor: 'middle', size: 9 });
  // Bottom: Forward vs Reverse Proxy
  o += rect(12, 130, 320, 104, 'var(--surface)', 8);
  o += t(172, 150, 'Forward Proxy (Acts for Clients)', { anchor: 'middle', bold: true, size: 12 });
  o += rect(24, 166, 72, 34, OK, 5) + t(60, 187, 'Clients', { anchor: 'middle', size: 11, bold: true });
  o += rect(126, 166, 88, 34, HI, 5, ACC) + t(170, 187, 'Fwd Proxy', { anchor: 'middle', size: 11, bold: true });
  o += rect(244, 166, 76, 34, DIM, 5) + t(282, 187, 'Internet', { anchor: 'middle', size: 11 });
  o += arrow(96, 183, 126, 183, ACC) + arrow(214, 183, 244, 183, ACC);
  o += t(172, 222, 'Hides client IP, filters &amp; caches outbound web', { anchor: 'middle', size: 10, fill: 'var(--ink2)' });

  o += rect(348, 130, 320, 104, 'var(--surface)', 8);
  o += t(508, 150, 'Reverse Proxy (Acts for Servers)', { anchor: 'middle', bold: true, size: 12, fill: ACC });
  o += rect(360, 166, 76, 34, DIM, 5) + t(398, 187, 'Internet', { anchor: 'middle', size: 11 });
  o += rect(466, 166, 88, 34, HI, 5, ACC) + t(510, 187, 'Rev Proxy', { anchor: 'middle', size: 11, bold: true });
  o += rect(584, 166, 72, 34, OK, 5) + t(620, 187, 'Servers', { anchor: 'middle', size: 11, bold: true });
  o += arrow(436, 183, 466, 183, ACC) + arrow(554, 183, 584, 183, ACC);
  o += t(508, 222, 'Hides backend IPs, TLS termination, load balancing', { anchor: 'middle', size: 10, fill: 'var(--ink2)' });
  return o + '</svg>';
})();

var authMfaSvg = (function () {
  var o = '<svg viewBox="0 0 680 215" role="img" aria-label="Three authentication factors — Knowledge, Possession and Inherence — combining into Multi-Factor Authentication before passing a Zero Trust verification gate." style="' + S + ';max-width:680px;width:100%">';
  o += t(340, 22, 'Three Authentication Factors &amp; True Multi-Factor Authentication (MFA)', { anchor: 'middle', bold: true, size: 13 });
  var cols = [
    ['1. Knowledge', 'Something you KNOW', 'Password, PIN,', 'passphrase', DIM],
    ['2. Possession', 'Something you HAVE', 'TOTP app, FIDO2 key,', 'smart card, SIM OTP', HI],
    ['3. Inherence', 'Something you ARE', 'Fingerprint, iris,', 'Face ID, voiceprint', OK]
  ];
  cols.forEach(function (c, i) {
    var x = 18 + i * 168;
    o += rect(x, 38, 154, 118, c[4], 8);
    o += t(x + 77, 62, c[0], { anchor: 'middle', bold: true, size: 13 });
    o += t(x + 77, 82, c[1], { anchor: 'middle', bold: true, size: 10, fill: ACC });
    o += t(x + 77, 108, c[2], { anchor: 'middle', size: 11 });
    o += t(x + 77, 126, c[3], { anchor: 'middle', size: 11, fill: 'var(--ink2)' });
  });
  o += arrow(508, 97, 536, 97, ACC);
  o += rect(536, 38, 128, 118, 'var(--surface)', 8, ACC);
  o += t(600, 66, 'Zero Trust', { anchor: 'middle', bold: true, size: 13, fill: ACC });
  o += t(600, 86, 'Policy Gate', { anchor: 'middle', bold: true, size: 12 });
  o += t(600, 110, 'Verify identity +', { anchor: 'middle', size: 10 });
  o += t(600, 125, 'device health +', { anchor: 'middle', size: 10 });
  o += t(600, 140, 'least privilege', { anchor: 'middle', size: 10, fill: 'var(--ink2)' });
  o += t(340, 184, 'Rule: MFA requires 2+ DIFFERENT factor categories (e.g., Password + TOTP = 2FA; Password + PIN = still 1FA).', { anchor: 'middle', size: 11, bold: true });
  o += t(340, 202, 'Zero Trust motto: "Never trust, always verify" — even inside the corporate LAN.', { anchor: 'middle', size: 11, fill: 'var(--ink2)' });
  return o + '</svg>';
})();

var itActMapSvg = (function () {
  var o = '<svg viewBox="0 0 680 235" role="img" aria-label="Structure of India Information Technology Act 2000 as amended in 2008: Civil liability under Section 43, Criminal offences under Sections 65 to 67B, Section 66A struck down in Shreya Singhal 2015, and CERT-In under Section 70B." style="' + S + ';max-width:680px;width:100%">';
  o += rect(170, 12, 340, 38, HI, 8, ACC);
  o += t(340, 36, 'IT Act 2000 &amp; IT (Amendment) Act 2008 (India)', { anchor: 'middle', bold: true, size: 13 });
  // Branches
  o += line(340, 50, 340, 68, ACC, 1.8);
  o += line(94, 68, 586, 68, ACC, 1.8);
  [94, 258, 422, 586].forEach(function (x) { o += arrow(x, 68, x, 86, ACC); });
  var boxes = [
    [16, 'Civil Liability', 'Sec 43 &amp; 43A', 'Unauthorised access,', 'virus, DoS damage', 'Compensation (civil)', OK],
    [180, 'Core Cyber Crimes', 'Sec 65 &amp; 66', '65: Source code', '66: Dishonest Sec 43', '66B–66F: Theft/Terror', HI],
    [344, 'Obscenity &amp; Speech', 'Sec 67, 67A, 67B', '67/67A/67B: Obscene', '&amp; CSAM content', '66A: Struck down 2015', DIM],
    [508, 'National Agency', 'Sec 70B &amp; Records', 'CERT-In: National', 'incident response', 'Sec 4–5: E-records', OK]
  ];
  boxes.forEach(function (b) {
    o += rect(b[0], 86, 156, 134, b[6], 8);
    o += t(b[0] + 78, 108, b[1], { anchor: 'middle', bold: true, size: 12 });
    o += t(b[0] + 78, 128, b[2], { anchor: 'middle', bold: true, size: 11, fill: ACC });
    o += t(b[0] + 78, 152, b[3], { anchor: 'middle', size: 10 });
    o += t(b[0] + 78, 170, b[4], { anchor: 'middle', size: 10 });
    o += t(b[0] + 78, 198, b[5], { anchor: 'middle', size: 10, bold: true, fill: 'var(--ink2)' });
  });
  return o + '</svg>';
})();

var dpdpSvg = (function () {
  var o = '<svg viewBox="0 0 680 215" role="img" aria-label="Ecosystem of India Digital Personal Data Protection Act 2023 showing the Data Principal giving notice-backed consent to a Data Fiduciary, optional Data Processor, and oversight by the Data Protection Board of India." style="' + S + ';max-width:680px;width:100%">';
  o += t(340, 22, 'India DPDP Act 2023 — Key Roles &amp; Governance Flow', { anchor: 'middle', bold: true, size: 13 });
  o += rect(18, 48, 148, 92, OK, 8);
  o += t(92, 74, 'Data Principal', { anchor: 'middle', bold: true, size: 12 });
  o += t(92, 94, 'Individual whose', { anchor: 'middle', size: 10 });
  o += t(92, 108, 'personal data is', { anchor: 'middle', size: 10 });
  o += t(92, 122, 'collected (You)', { anchor: 'middle', size: 10, fill: 'var(--ink2)' });

  o += rect(216, 48, 168, 92, HI, 8, ACC);
  o += t(300, 74, 'Data Fiduciary', { anchor: 'middle', bold: true, size: 12, fill: ACC });
  o += t(300, 94, 'Determines purpose', { anchor: 'middle', size: 10 });
  o += t(300, 108, '&amp; means of processing', { anchor: 'middle', size: 10 });
  o += t(300, 122, '(Bank, App, Govt)', { anchor: 'middle', size: 10, fill: 'var(--ink2)' });

  o += rect(434, 48, 148, 92, DIM, 8);
  o += t(508, 74, 'Data Processor', { anchor: 'middle', bold: true, size: 12 });
  o += t(508, 94, 'Processes data on', { anchor: 'middle', size: 10 });
  o += t(508, 108, 'behalf of Fiduciary', { anchor: 'middle', size: 10 });
  o += t(508, 122, '(Cloud / Payroll)', { anchor: 'middle', size: 10, fill: 'var(--ink2)' });

  o += arrow(166, 82, 216, 82, ACC);
  o += t(191, 74, 'Consent', { anchor: 'middle', size: 9, bold: true });
  o += arrow(216, 110, 166, 110);
  o += t(191, 126, 'Notice', { anchor: 'middle', size: 9 });
  o += arrow(384, 94, 434, 94, ACC);
  o += t(409, 86, 'Contract', { anchor: 'middle', size: 9 });

  o += rect(150, 162, 380, 40, 'var(--surface)', 8, ACC);
  o += t(340, 186, 'Data Protection Board of India (DPBI) — Adjudication, Breach Inquiries &amp; Penalties', { anchor: 'middle', bold: true, size: 11, fill: ACC });
  o += arrow(300, 140, 300, 162, ACC, true);
  return o + '</svg>';
})();

BEA.reg.lesson({
  id: 'cs-sec-network-law',
  title: 'Network Security, Cyber Law, IPR and Digital Ethics',
  kind: 'full',
  verifiedNote: 'Technical concepts follow William Stallings (Cryptography and Network Security), Behrouz A. Forouzan (Data Communications and Networking), and NCERT Class 12 Computer Science / Informatics Practices. Statutory provisions reflect India’s Information Technology Act 2000 (as amended in 2008), Shreya Singhal v. Union of India (2015), E-Waste (Management) Rules 2022, and the Digital Personal Data Protection (DPDP) Act 2023. Practice questions are AI-generated (labelled).',
  intro: {
    about: 'A complete, textbook-standard chapter covering syllabus units SEC.3 (Network Security) and SEC.4 (Cyber Law and Ethics). It explains perimeter and host defences — firewalls, DMZ architecture, IDS vs IPS, VPNs, proxies, authentication, MFA and Zero Trust — alongside India’s cyber law framework (IT Act 2000/2008, CERT-In, DPDP Act 2023), cyber crime reporting (`cybercrime.gov.in` and helpline `1930`), Intellectual Property Rights and open-source licences, digital footprints, netiquette, e-waste rules, and technology-related health concerns.',
    why: 'Network security devices and Indian cyber law/ethics are among the highest-yield, fastest-scoring areas in Bihar STET Paper II (Computer Science) and BPSC TRE Higher Secondary Computer Science. Examiners regularly test firewall types, IDS vs IPS, IPSec modes, exact IT Act sections (especially 43, 65, 66, 66A, 66C, 66D, 66F, 67B), IPR categories (copyright vs patent vs trademark), open-source licence types (GPL vs MIT), e-waste heavy metals, and the DPDP Act 2023.',
    outcomes: [
      'Compare packet-filtering, stateful inspection, circuit-level, application-level (proxy) and Next-Generation Firewalls, design a DMZ, and evaluate firewall ACL rules top-down.',
      'Differentiate IDS from IPS, signature-based from anomaly-based detection, and NIDS from HIDS, and compute Precision, Recall and False Positive Rate from a confusion matrix.',
      'Explain IPSec transport vs tunnel mode, SSL/TLS VPNs, remote-access vs site-to-site VPNs, and contrast forward proxies with reverse proxies.',
      'Classify authentication factors (knowledge, possession, inherence), verify true MFA vs single-factor setups, and apply CAPTCHA, password hygiene and Zero Trust principles.',
      'Match cyber offences to exact sections of India’s IT Act 2000/2008 (Sec 43, 65, 66, 66A–66F, 67–67B), explain CERT-In’s role, and use India’s cyber crime reporting channels (`cybercrime.gov.in`, `1930`).',
      'Distinguish Copyright, Patent, Trademark, Trade Secret, Plagiarism and Fair Use, and choose appropriately among GPL, MIT, Apache and Creative Commons licences.',
      'Manage active and passive digital footprints, cookies, netiquette, e-waste toxicants (lead, mercury, cadmium), India’s EPR rules, ergonomic health risks, and DPDP Act 2023 rights and roles.'
    ],
    prereq: [
      'CN.2 Network models and devices (OSI 7 layers, TCP/IP headers, IP addresses, TCP/UDP port numbers)',
      'SEC.1–SEC.2 Information security fundamentals (CIA triad, symmetric vs asymmetric encryption, digital signatures and hashing)'
    ]
  },
  topics: [
    {
      id: 't1',
      title: '1. Firewalls and DMZ architecture: packet-filtering, stateful, proxy, circuit-level and NGFW',
      level: 1,
      blocks: [
        { t: 'p', text: 'A **firewall** is a network security system — implemented in dedicated hardware, software on a host, or a cloud appliance — that monitors and controls incoming and outgoing network traffic according to an ordered set of **security rules** (an **Access Control List**, or **ACL**). Its primary job is to create a controlled boundary between a **trusted internal network** (such as a school or corporate LAN) and an **untrusted external network** (the public Internet).' },
        { t: 'p', text: 'Firewalls have evolved through five major generations, each inspecting deeper into the OSI protocol stack and maintaining richer context about each connection. Knowing the exact **OSI layer** and **limitation** of every firewall type is one of the most frequent exam questions in network security.' },
        { t: 'h', text: 'Five major types of firewalls' },
        { t: 'list', items: [
          '**Packet-Filtering Firewall (Stateless, L3/L4):** The oldest and fastest type. It inspects every individual packet independently against static ACL rules based on five header fields (the **5-tuple**): Source IP, Destination IP, Protocol (`TCP`/`UDP`/`ICMP`), Source Port, and Destination Port. Because it is **stateless**, it does not remember whether a packet belongs to an existing connection, making it vulnerable to **IP spoofing** and fragmented-packet evasion, and unable to inspect application payloads.',
          '**Stateful Inspection Firewall (Dynamic Packet Filter, L3/L4 with state table):** Maintains a live **state table** tracking every active TCP handshake (`SYN`, `SYN-ACK`, `ACK`, `FIN`) and pseudo-state for UDP/ICMP flows. When an internal user opens an HTTPS connection to a web server, the firewall automatically permits the matching return packets without requiring a wide-open inbound rule. Unsolicited inbound packets with no matching entry in the state table are dropped immediately.',
          '**Circuit-Level Gateway (Session Layer, L5):** Operates at the OSI Session layer (e.g., **SOCKS** proxy). It verifies the validity of the initial TCP handshake and establishes a relay circuit between client and server, hiding internal IP addresses. Once the session is approved, however, it forwards bytes without inspecting the application-layer content inside the stream.',
          '**Application-Level Gateway / Proxy Firewall (L7):** Acts as a full intermediary between client and server for specific protocols (`HTTP`, `HTTPS`, `SMTP`, `FTP`, `DNS`). The client connects to the proxy, the proxy inspects the actual application payload (URLs, HTTP methods, SQL injection strings, email attachments), and only then opens a separate connection to the destination. It provides deep inspection and strong isolation, at the cost of higher CPU overhead and latency.',
          '**Next-Generation Firewall (NGFW, L3–L7):** Combines traditional stateful inspection with **Deep Packet Inspection (DPI)**, integrated **IPS** (Intrusion Prevention), **application awareness** (distinguishing WhatsApp voice from WhatsApp file transfer on port 443), **user-identity integration** (Active Directory/LDAP), and **TLS/SSL decryption** to spot malware hidden inside encrypted HTTPS traffic.'
        ] },
        { t: 'table', title: 'Comparison of firewall architectures', head: ['Firewall type', 'Primary OSI layers', 'Tracks state?', 'Inspects payload?', 'Key strength & limitation'], rows: [
          ['Packet-Filtering (Stateless)', 'L3–L4 (IP, TCP/UDP)', 'No', 'No', 'Very fast, low cost; vulnerable to spoofing and blind to L7 attacks'],
          ['Stateful Inspection', 'L3–L4 + State Table', 'Yes', 'Limited', 'Blocks unsolicited inbound traffic automatically; still blind to L7 malware'],
          ['Circuit-Level Gateway', 'L5 (Session)', 'Yes (circuit)', 'No', 'Validates TCP handshakes and hides internal IPs; does not check data content'],
          ['Application-Level (Proxy)', 'L7 (Application)', 'Yes', 'Yes (deep)', 'Strongest protocol-specific filtering; higher latency and per-app setup'],
          ['Next-Generation (NGFW)', 'L3–L7 unified', 'Yes', 'Yes (DPI + TLS)', 'App-aware, user-aware, integrated IPS; higher licensing and hardware cost']
        ] },
        { t: 'h', text: 'DMZ (Demilitarised Zone / Screened Subnet) architecture' },
        { t: 'p', text: 'Most organisations must expose public-facing services — such as a **web server** (port `443`), **mail relay** (port `25`), or **public DNS server** (port `53`) — to the Internet. Placing those servers directly inside the internal LAN is dangerous: if an attacker exploits a bug in the web server, they gain immediate access to employee workstations and internal databases.' },
        { t: 'p', text: 'The solution is a **DMZ (Demilitarised Zone)**, also called a **screened subnet** or **perimeter network**. A DMZ sits between an **external firewall** (facing the Internet) and an **internal firewall** (facing the trusted LAN). External Internet users can connect *only* to approved ports in the DMZ and never directly to the internal LAN. If a DMZ server is compromised, the internal firewall still blocks the attacker from pivoting into the private database or staff network.' },
        { t: 'svg', svg: dmzFirewallSvg, title: 'Dual-firewall DMZ (Screened Subnet) architecture', caption: 'Two independent firewalls isolate public-facing DMZ hosts from the internal trusted LAN, providing defence in depth.' },
        { t: 'callout', kind: 'analogy', title: 'Airport security and hotel lobby', text: 'A **stateless packet filter** is a guard who checks only the destination city on your boarding pass without checking if you already went through check-in. A **stateful firewall** checks the live passenger manifest. An **application-level proxy** opens your suitcase and X-rays every item. A **DMZ** is the hotel lobby: visitors from the street can meet staff in the lobby, but they cannot enter the locked guest rooms upstairs without passing a second security desk.' },
        { t: 'h', text: 'How firewall ACL rules are evaluated: top-down first-match and implicit deny' },
        { t: 'p', text: 'Every firewall ACL follows two strict operational laws: **(1) Top-down, first-match evaluation** — the firewall compares an arriving packet against Rule 1, then Rule 2, then Rule 3, and stops immediately at the **first rule that matches**; later rules are never checked for that packet. **(2) Implicit Deny All** — an invisible final rule (`DENY ANY ANY`) sits at the very bottom of every ACL. If a packet matches no explicit rule, it is dropped automatically. Because of first-match evaluation, **specific rules must always be placed above general rules**; putting a broad `ALLOW ANY` rule at the top shadows every `DENY` rule below it.' },
        { t: 'callout', kind: 'trap', title: 'Rule-order shadowing trap in firewall exams', text: 'In ACL tracing questions, students often scan the whole table and pick the most specific rule. **Wrong!** A firewall does *not* pick the most specific rule — it executes the **first matching rule from top to bottom**. Always trace line by line starting at Rule 1.' },
        { t: 'example', n: '1.1', level: 1, title: 'Evaluating a stateless firewall ACL top-down', problem: 'A stateless perimeter firewall has the following inbound ACL:\nRule 1: DENY TCP from `203.0.113.50` to ANY port `443`\nRule 2: ALLOW TCP from ANY to `198.51.100.10` port `443`\nRule 3: ALLOW TCP from `192.0.2.0/24` to `198.51.100.10` port `22`\n(Implicit Rule 4: DENY ANY)\nDetermine the action for: (a) TCP packet from `203.0.113.50` to `198.51.100.10:443`; (b) TCP packet from `198.51.100.99` to `198.51.100.10:443`; (c) TCP packet from `198.51.100.99` to `198.51.100.10:22`.', recognise: 'Firewall ACL evaluation → check rules strictly from Rule 1 downward and stop at the first match; fall back to Implicit Deny.', method: 'Compare each packet’s protocol, source IP, destination IP and destination port against Rules 1, 2, 3 in order.', steps: [
          'Packet (a) `203.0.113.50 → 198.51.100.10:443`: Matches Rule 1 (`203.0.113.50` to ANY port `443`). Action = **DENY**. Rule 2 is never evaluated.',
          'Packet (b) `198.51.100.99 → 198.51.100.10:443`: Does not match Rule 1 (different source IP). Matches Rule 2 (ANY to `198.51.100.10:443`). Action = **ALLOW**.',
          'Packet (c) `198.51.100.99 → 198.51.100.10:22`: Fails Rule 1 (wrong IP and port), fails Rule 2 (port `22` ≠ `443`), fails Rule 3 (`198.51.100.99` is not in `192.0.2.0/24`). Falls through to Implicit Deny. Action = **DENY**.'
        ], answer: '(a) DENY (Rule 1); (b) ALLOW (Rule 2); (c) DENY (Implicit Deny).', verify: 'Notice that Rule 1 blocks the hostile IP *before* Rule 2 allows general HTTPS traffic — correct specific-before-general ordering.' },
        { t: 'example', n: '1.2', level: 2, title: 'Stateless vs Stateful handling of return traffic', problem: 'An internal workstation (`10.0.1.25`, ephemeral source port `51420`) initiates an HTTPS request to a public server (`93.184.216.34:443`). Only one outbound rule exists: `ALLOW TCP 10.0.1.0/24 → ANY:443`. Explain what happens to the server’s reply (`93.184.216.34:443 → 10.0.1.25:51420`) on (a) a stateless firewall and (b) a stateful firewall.', recognise: 'Return traffic has swapped source/destination IPs and ports → compare stateless ACL lookup vs stateful connection table.', method: 'Check whether an inbound rule exists and whether a state table remembers the outbound SYN.', steps: [
          'Outbound packet `10.0.1.25:51420 → 93.184.216.34:443` matches the outbound ALLOW rule on both firewalls.',
          '(a) On a **stateless firewall**, the reply `93.184.216.34:443 → 10.0.1.25:51420` is treated as an unrelated inbound packet. Because no inbound rule permits traffic to port `51420`, the stateless firewall **drops** the reply (admins would have to add an insecure inbound rule allowing TCP from port `443` to ports `1024–65535`).',
          '(b) On a **stateful firewall**, the outbound request created an entry in the state table (`10.0.1.25:51420 ↔ 93.184.216.34:443`). When the reply arrives, it matches the established state entry and is **allowed** automatically.'
        ], answer: '(a) Dropped by the stateless firewall; (b) Automatically allowed by the stateful firewall.', verify: 'Stateful firewalls eliminate the need to open wide ephemeral port ranges (`1024–65535`) for return traffic.' },
        { t: 'hinglish', text: '**Hinglish recap:** Firewall network ka security guard hai. **Stateless packet filter** sirf IP aur port dekhta hai (L3/L4); **Stateful** active connections ka state table yaad rakhta hai; **Circuit-level** L5 session check karta hai; **Application proxy** L7 data ke andar jhankta hai; aur **NGFW** sab kuch + IPS + TLS inspection ek saath karta hai. **DMZ** ek beech ka buffer zone hai jahan public web/mail servers rakhe jaate hain taaki internal LAN safe rahe.' },
        { t: 'callout', kind: 'exam', title: 'STET & TRE quick hits', text: 'Memorise: (1) Firewalls evaluate ACL rules **top-down, first-match** with **Implicit Deny** at the end; (2) A **DMZ** hosts public servers (web, mail, DNS) between external and internal firewalls; (3) **Application-level gateway** operates at OSI **Layer 7**; (4) **Circuit-level gateway** operates at **Layer 5**.' }
      ]
    },
    {
      id: 't2',
      title: '2. Intrusion Detection Systems (IDS) vs Intrusion Prevention Systems (IPS)',
      level: 2,
      blocks: [
        { t: 'p', text: 'Even a well-configured firewall must allow legitimate traffic through open ports such as `443` (HTTPS) or `25` (SMTP). Attackers exploit those allowed channels using SQL injection, buffer overflows, credential stuffing, or malware downloads. To catch malicious activity *inside* permitted traffic or on host machines, organisations deploy an **Intrusion Detection System (IDS)** and an **Intrusion Prevention System (IPS)**.' },
        { t: 'h', text: 'IDS vs IPS: passive monitoring vs active inline blocking' },
        { t: 'p', text: 'The decisive difference between an IDS and an IPS is **placement and action**. An **IDS** is a **passive, out-of-band** sensor connected to a network **TAP** or switch **SPAN (mirror) port**. It receives a copy of the traffic, inspects it, logs events, and fires **alerts** to a security analyst or SIEM — it cannot stop a packet that is already on its way to the target. Because it sits out-of-band, an IDS failure never interrupts network connectivity.' },
        { t: 'p', text: 'An **IPS** is an **active, inline** security device placed directly in the traffic path (between the router/firewall and the internal switch). Every packet must pass through the IPS before reaching its destination. When the IPS detects an attack, it can immediately **drop malicious packets**, **reset TCP connections**, **block the offending source IP**, or **reconfigure firewall rules**. The trade-off is that a misconfigured IPS can block legitimate business traffic (a **False Positive** outage) and adds slight latency; therefore enterprise IPS units support **fail-open** or **fail-closed** hardware bypass modes.' },
        { t: 'svg', svg: idsIpsSvg, title: 'Passive IDS vs Inline IPS and the 2×2 Detection Confusion Matrix', caption: 'IDS mirrors traffic out-of-band and alerts; IPS sits inline and blocks. Confusion matrix counts TP, FN, FP and TN.' },
        { t: 'h', text: 'Detection methodologies: Signature-based vs Anomaly-based' },
        { t: 'list', items: [
          '**Signature-Based Detection (Misuse Detection):** Compares packets, byte sequences, or system calls against a database of **known attack patterns (signatures)** — just like traditional antivirus software. *Strength:* Extremely accurate with very low false positives on known attacks. *Weakness:* Completely blind to **zero-day attacks** (brand-new exploits with no signature yet) and polymorphic attacks unless signatures are updated constantly.',
          '**Anomaly-Based Detection (Behavioural / Statistical):** First learns a baseline profile of **normal network or host behaviour** (typical bandwidth, login hours, protocol mix, CPU usage) and then flags any statistically significant deviation as suspicious. *Strength:* Capable of detecting **zero-day attacks** and novel insider threats. *Weakness:* Produces a much higher **False Positive** rate because sudden legitimate spikes (like exam result day on a university portal) look like anomalies.'
        ] },
        { t: 'h', text: 'Scope of monitoring: NIDS vs HIDS' },
        { t: 'table', title: 'Comparison of NIDS and HIDS', head: ['Dimension', 'NIDS (Network-based IDS)', 'HIDS (Host-based IDS)'], rows: [
          ['Where it lives', 'Dedicated appliance/sensor at network choke points', 'Software agent installed on an individual server or PC'],
          ['What it inspects', 'Live network packets across a subnet/VLAN', 'OS logs, file integrity (checksums), registry, running processes'],
          ['Encrypted traffic', 'Cannot inspect TLS payload without decryption keys', 'Sees data *after* the host decrypts it'],
          ['Visibility', 'Broad view across many hosts simultaneously', 'Deep view of one host; misses lateral network scans'],
          ['Examples', 'Snort, Suricata, Zeek', 'OSSEC, Wazuh, Tripwire']
        ] },
        { t: 'h', text: 'Confusion matrix: TP, FP, FN, TN and performance metrics' },
        { t: 'p', text: 'Security analysts measure IDS/IPS accuracy using four counts from a **confusion matrix**: **True Positive (TP)** — an actual attack correctly triggers an alert; **True Negative (TN)** — benign traffic correctly passes without an alert; **False Positive (FP)** — benign traffic wrongly triggers an alert (false alarm, causing alert fatigue or blocked users on an IPS); and **False Negative (FN)** — an actual attack slips past without any alert (the **most dangerous** error in security because a real breach goes unnoticed).' },
        { t: 'p', text: 'From these four counts, three key metrics are computed: **Precision** = `TP / (TP + FP)` (fraction of alerts that were genuine attacks), **Recall / Detection Rate / True Positive Rate (TPR)** = `TP / (TP + FN)` (fraction of all real attacks successfully caught), and **False Positive Rate (FPR)** = `FP / (FP + TN)` (fraction of benign events falsely flagged).' },
        { t: 'callout', kind: 'mistake', title: 'Do not confuse False Positive with False Negative', text: 'Students often mix up FP and FN under exam pressure. Remember the word **"Positive"** means **"the alarm went ON"**, and **"False"** means **"the alarm was wrong"**. So **False Positive** = alarm went ON wrongly (false alarm on safe traffic). **False Negative** = alarm stayed OFF wrongly (missed a real attack).' },
        { t: 'example', n: '2.1', level: 2, title: 'Computing Precision, Recall and False Positive Rate of an NIDS', problem: 'During a 1-hour test on 10,000 network flows, an NIDS records `TP = 180`, `FN = 20`, `FP = 45`, and `TN = 9,755`. Calculate: (a) Total actual attacks, (b) Recall (Detection Rate), (c) Precision, and (d) False Positive Rate (FPR).', recognise: 'Confusion matrix counts given → apply Recall = TP/(TP+FN), Precision = TP/(TP+FP), FPR = FP/(FP+TN).', method: 'Substitute TP = 180, FN = 20, FP = 45, TN = 9,755 carefully into each denominator.', steps: [
          '(a) Total actual attacks = `TP + FN = 180 + 20 = 200`. (Total benign flows = `FP + TN = 45 + 9,755 = 9,800`; check: `200 + 9,800 = 10,000`.)',
          '(b) Recall (Detection Rate) = `TP / (TP + FN) = 180 / 200 = 0.90 = 90 %`.',
          '(c) Precision = `TP / (TP + FP) = 180 / (180 + 45) = 180 / 225 = 0.80 = 80 %`.',
          '(d) False Positive Rate (FPR) = `FP / (FP + TN) = 45 / 9,800 = 0.00459 ≈ 0.46 %`.'
        ], answer: 'Actual attacks = 200; Recall = 90 %; Precision = 80 %; FPR ≈ 0.46 %.', verify: 'Out of 225 total alerts (`TP + FP`), 180 were real (80 %), and 20 real attacks were missed (`FN = 20`, i.e., 10 % miss rate).' },
        { t: 'example', n: '2.2', level: 2, title: 'Choosing between IDS, IPS, Signature and Anomaly detection', problem: 'A state examination board runs a portal on result day where traffic jumps 15× above normal, and wants to (i) catch a brand-new zero-day exploit without accidentally blocking thousands of students, and (ii) automatically drop known SQL-injection payloads. Recommend the exact combination of IDS/IPS and detection method for each goal.', recognise: 'Known attack + auto-block → Signature IPS; Zero-day + high false-positive risk on bursty traffic → Anomaly IDS (alert-only).', method: 'Match each requirement against inline blocking risk and zero-day capability.', steps: [
          'For **Goal (ii)** (known SQL-injection payloads): Deploy an **inline Signature-based IPS**. Known signatures have very low false positives, so dropping them inline is safe and prevents database compromise.',
          'For **Goal (i)** (brand-new zero-day on a 15× traffic spike): Deploy an **out-of-band Anomaly-based IDS** (alert-only, *not* inline blocking). Anomaly detection can spot zero-day behaviour, while keeping it passive ensures that the 15× legitimate student surge does not trigger False Positives that block real candidates.'
        ], answer: 'Goal (i): Passive Anomaly-based IDS; Goal (ii): Inline Signature-based IPS.', verify: 'Pairing signature IPS with anomaly IDS gives zero-day visibility without risking a result-day False Positive outage.' },
        { t: 'hinglish', text: '**Hinglish recap:** **IDS** CCTV camera jaisa hai — sirf record karta hai aur alert bhejta hai (passive). **IPS** armed security guard jaisa hai — attack dekhte hi packet block kar deta hai (inline). **Signature-based** sirf purane known attacks pakadta hai (low FP, zero-day miss); **Anomaly-based** normal behaviour se hatkar kuch bhi hone par alert deta hai (zero-day pakad sakta hai, par FP zyada). Sabse khatarnak error **False Negative** hai kyunki asli attack bina alert ke andar ghus jaata hai.' },
        { t: 'callout', kind: 'shortcut', title: '3-second IDS/IPS memory hook', text: 'I**D**S = **D**etect & alert (passive, mirror port). I**P**S = **P**revent & drop (inline). **N**IDS = Network packets. **H**IDS = Host logs & files. **FN** = **F**ailed to **N**otice an attack (most dangerous).' }
      ]
    },
    {
      id: 't3',
      title: '3. VPN (Virtual Private Network) and Proxy servers',
      level: 2,
      blocks: [
        { t: 'p', text: 'When employees work from home, or when a Patna headquarters connects to a branch office in Bhagalpur over the public Internet, their packets cross dozens of untrusted ISP routers. A **Virtual Private Network (VPN)** solves this by creating an **encrypted tunnel** across a public network (the Internet) so that remote users or branch offices communicate as securely as if they were plugged into a private leased line.' },
        { t: 'h', text: 'VPN architectures: Remote-Access vs Site-to-Site' },
        { t: 'list', items: [
          '**Remote-Access VPN (Client-to-Site):** Connects an individual roaming user’s laptop or smartphone to the organisation’s private network through a VPN gateway. Typically uses VPN client software or a web browser (SSL/TLS VPN) with user authentication (username, password, MFA).',
          '**Site-to-Site VPN (Gateway-to-Gateway):** Permanently links two entire office networks (e.g., Head Office LAN ↔ Branch Office LAN) via their edge routers or firewalls. Individual employee PCs do not need VPN client software — the gateways encrypt and decrypt all inter-site traffic transparently, usually with **IPSec Tunnel Mode**.'
        ] },
        { t: 'h', text: 'VPN protocols: IPSec (Transport vs Tunnel mode) and SSL/TLS VPN' },
        { t: 'p', text: '**IPSec (Internet Protocol Security)** is a Layer-3 (Network layer) protocol suite defined by the IETF that secures IP packets using two core headers: **AH (Authentication Header)** — provides integrity and origin authentication *without* encryption — and **ESP (Encapsulating Security Payload)** — provides **confidentiality (encryption)**, integrity, and authentication. Keys are negotiated automatically by **IKE (Internet Key Exchange)**.' },
        { t: 'p', text: 'IPSec runs in two distinct modes that are heavily tested in competitive CS exams: **(1) Transport Mode** encrypts only the **IP payload** (TCP/UDP header + application data) and leaves the **original IP header intact**; it is used for end-to-end **host-to-host** communication inside a network. **(2) Tunnel Mode** encrypts the **entire original IP packet** (including the original IP header) and wraps it inside a **new outer IP header** addressed to the VPN gateways; it hides internal private IP addresses and is the standard mode for **site-to-site and remote-access VPNs**.' },
        { t: 'p', text: 'An **SSL/TLS VPN** operates at the Transport/Application boundary (TCP port `443`, the same port as HTTPS). Because corporate and hotel firewalls almost always permit outbound port `443`, SSL/TLS VPNs traverse NAT and strict firewalls far more easily than IPSec (which uses UDP `500`/`4500` and IP protocol `50`), and can even run **clientless** inside a standard web browser. Modern alternatives like **WireGuard** (UDP-based, lightweight modern cryptography) also operate as Layer-3 tunnels.' },
        { t: 'svg', svg: vpnProxySvg, title: 'IPSec Transport vs Tunnel mode and Forward vs Reverse Proxy', caption: 'IPSec Tunnel mode hides the original IP header inside a new outer IP header. Forward proxies serve clients; reverse proxies serve backend servers.' },
        { t: 'h', text: 'Proxy servers: Forward Proxy vs Reverse Proxy' },
        { t: 'p', text: 'A **proxy server** is an application-layer intermediary that stands between clients and destination servers, terminating one connection and opening another on behalf of the requester. Unlike a VPN (which encrypts *all* OS network traffic at Layer 3/4), a traditional web proxy usually handles specific protocols (HTTP/HTTPS) and does **not** automatically encrypt traffic unless HTTPS/TLS is used.' },
        { t: 'table', title: 'Forward Proxy vs Reverse Proxy vs VPN', head: ['Feature', 'Forward Proxy', 'Reverse Proxy', 'VPN (IPSec / TLS)'], rows: [
          ['Sits in front of', 'Internal clients (users)', 'Backend web/app servers', 'Client device or site gateway'],
          ['Whose IP is hidden?', 'Client IP hidden from Internet', 'Origin server IP hidden from clients', 'Client IP replaced by VPN server IP'],
          ['Primary uses', 'Content filtering, web caching, outbound logging, bypassing geo-blocks', 'Load balancing, TLS/SSL termination, DDoS buffering, caching, WAF', 'Encrypted tunnel over untrusted public networks (remote work, branch links)'],
          ['Encrypts all OS traffic?', 'No (app-level only)', 'Terminates/manages server TLS', 'Yes (full encrypted tunnel)'],
          ['Typical tools', 'Squid, school/office HTTP proxy', 'NGINX, HAProxy, Cloudflare, AWS ALB', 'OpenVPN, WireGuard, IPSec (strongSwan)']
        ] },
        { t: 'p', text: 'Proxies also provide two widely tested operational benefits: **web caching** (storing frequently requested pages and images locally so subsequent users get instant responses while saving WAN bandwidth) and **anonymity / access control** (an anonymous proxy hides the client’s real IP address from destination websites, while a school or corporate forward proxy enforces acceptable-use policies by blocking malicious or non-academic domains).' },
        { t: 'callout', kind: 'analogy', title: 'Armoured courier van vs personal assistant', text: 'A **VPN** is like putting your entire sealed letter inside an armoured, locked courier van (encrypted tunnel) that drives from your office to the branch office so nobody on the highway can read it. A **forward proxy** is like sending your personal assistant to the shop to buy a book for you — the shopkeeper sees the assistant, not you. A **reverse proxy** is the receptionist at a large company who greets every visitor at the front desk and routes them to the right internal department.' },
        { t: 'example', n: '3.1', level: 2, title: 'Selecting IPSec mode, VPN type and Proxy architecture', problem: 'A university has two campuses (Patna and Gaya) linked over the public Internet, 500 students accessing library journals from home, and 4 internal web servers behind a single public domain `exam.univ.edu.in`. Identify the right technology for each requirement: (a) Linking the two campus LANs securely, (b) Allowing a student on hotel Wi-Fi to access the campus intranet without firewall port blocks, (c) Distributing incoming student traffic across the 4 web servers while hiding their internal IPs.', recognise: 'Two LANs → Site-to-Site IPSec Tunnel; Hotel Wi-Fi/port 443 → Remote-access SSL/TLS VPN; 4 backend servers → Reverse Proxy.', method: 'Match each scenario to gateway-to-gateway vs client-to-site and client-facing vs server-facing intermediary.', steps: [
          '(a) **Site-to-Site VPN using IPSec Tunnel Mode (ESP)**: Placed on the Patna and Gaya edge routers; encrypts the entire original IP packet including private campus IPs across the Internet.',
          '(b) **Remote-Access SSL/TLS VPN**: Runs over TCP port `443` (HTTPS), so hotel Wi-Fi firewalls do not block it, and encrypts the student’s traffic back to campus.',
          '(c) **Reverse Proxy** (e.g., NGINX or Cloudflare): Sits in front of the 4 web servers, terminates HTTPS/TLS, hides the backend private IPs, caches static result pages, and performs load balancing.'
        ], answer: '(a) Site-to-Site IPSec Tunnel Mode VPN; (b) Remote-Access SSL/TLS VPN; (c) Reverse Proxy.', verify: 'Each choice solves the exact layer and trust-boundary constraint without exposing internal private IP addresses.' },
        { t: 'hinglish', text: '**Hinglish recap:** **VPN** public Internet par ek encrypted tunnel banata hai. **IPSec** Layer 3 par kaam karta hai: **Transport mode** mein sirf payload encrypt hota hai (original IP header dikhta hai), jabki **Tunnel mode** mein poora original IP packet encrypt hokar naye IP header ke andar jaata hai. **Forward proxy** clients ki taraf khada hota hai (filtering + caching), aur **Reverse proxy** servers ke aage khada hota hai (load balancing + server IP hiding).' },
        { t: 'callout', kind: 'exam', title: 'STET & TRE quick hits', text: 'Key distinctions: (1) **IPSec AH** = authentication/integrity only (NO encryption); **IPSec ESP** = encryption + authentication; (2) **IPSec Tunnel mode** encrypts the original IP header and adds a new outer IP header; (3) **Reverse proxy** protects servers and performs load balancing; **Forward proxy** acts on behalf of clients.' }
      ]
    },
    {
      id: 't4',
      title: '4. Authentication, MFA, CAPTCHA, password hygiene and Zero Trust',
      level: 1,
      blocks: [
        { t: 'p', text: 'Before a system lets a user read a file or transfer funds, it enforces **AAA** — **Authentication** (verifying *who* you are), **Authorisation** (checking *what* you are permitted to do once authenticated), and **Accounting / Auditing** (logging what you actually did). Many exam traps swap Authentication with Authorisation: logging in with a password and OTP is **Authentication**; being allowed to view marks but not edit them is **Authorisation**.' },
        { t: 'h', text: 'The three classic authentication factors' },
        { t: 'list', items: [
          '**Knowledge Factor (Something you KNOW):** Passwords, passphrases, PINs, security questions, unlock patterns. Cheap and universal, but vulnerable to phishing, credential stuffing, shoulder surfing, and brute-force attacks.',
          '**Possession Factor (Something you HAVE):** Hardware security keys (**FIDO2 / WebAuthn / YubiKey**), smart cards, authenticator apps generating **TOTP (Time-based One-Time Passwords, RFC 6238)** every 30 seconds, or **SMS OTP** sent to a registered mobile phone.',
          '**Inherence Factor (Something you ARE):** Biometric traits — physiological (**fingerprint, iris scan, retina scan, facial geometry**) or behavioural (**keystroke dynamics, voiceprint, signature pressure**). Hard to forget or lend, but cannot be reset if compromised and subject to **FAR** (False Acceptance Rate) and **FRR** (False Rejection Rate).'
        ] },
        { t: 'svg', svg: authMfaSvg, title: 'Three authentication factors, true MFA and Zero Trust policy gate', caption: 'True MFA combines at least two DIFFERENT factor categories; Zero Trust continuously verifies identity, device health and least privilege.' },
        { t: 'h', text: '2FA and MFA: comparing common second factors' },
        { t: 'p', text: '**Two-Factor Authentication (2FA)** requires evidence from **two distinct factor categories**; **Multi-Factor Authentication (MFA)** requires **two or more distinct categories**. Entering a password *plus* a 4-digit PIN is **not** 2FA — both are Knowledge factors, so it is merely two-step single-factor authentication. By contrast, a password (Knowledge) + TOTP code (Possession) is genuine 2FA.' },
        { t: 'table', title: 'Security comparison of common MFA methods', head: ['Method', 'Factor type', 'Strengths', 'Key vulnerabilities'], rows: [
          ['SMS OTP', 'Possession (SIM)', 'Works on any basic phone, no app needed', 'Vulnerable to **SIM swapping**, SS7 interception, and real-time phishing'],
          ['Authenticator App (TOTP)', 'Possession (device secret)', 'Works offline, immune to SIM swapping, rotates every 30 s', 'Still phishable if user types code into a fake lookalike website'],
          ['Hardware Security Key (FIDO2)', 'Possession (cryptographic key)', '**Phishing-resistant** (binds cryptographic challenge to exact domain)', 'Physical cost; requires a backup key if lost'],
          ['Biometrics (Fingerprint / Face)', 'Inherence', 'Fast, convenient, cannot be forgotten', 'Irrevocable if template leaks; spoofing risks; FAR/FRR trade-off']
        ] },
        { t: 'h', text: 'CAPTCHA, password hygiene and Access Control models' },
        { t: 'p', text: '**CAPTCHA** stands for *Completely Automated Public Turing test to tell Computers and Humans Apart*. It protects login forms, ticket booking portals, and registration pages from automated **bots** (credential stuffing, spam, brute-force scripts) using challenges easy for humans but hard for simple bots — distorted text, image-grid selection, audio puzzles, or behavioural risk scoring (reCAPTCHA v3).' },
        { t: 'p', text: 'Modern **password hygiene** (following **NIST SP 800-63B** guidelines) prioritises **length over arcane complexity**: a 14–16 character **passphrase** (e.g., four random unrelated words) has far higher entropy than an 8-character password like `P@ss1234`. Core rules include: **(1) Unique password per site** (stored in a reputable **password manager** so one breach cannot cascade via credential stuffing); **(2) Check against breached-password lists**; **(3) Never share credentials or write them on sticky notes**; **(4) Store passwords on servers as salted slow hashes** (`Argon2`, `bcrypt`, `scrypt` — never plaintext or unsalted MD5/SHA-1).' },
        { t: 'p', text: 'Once authenticated, systems enforce **Access Control** using models such as **RBAC (Role-Based Access Control)** — permissions are assigned to job roles like *Teacher*, *Student*, *Admin* rather than individuals — **DAC (Discretionary Access Control)** where the file owner sets permissions (e.g., Linux `chmod`), and **MAC (Mandatory Access Control)** where the OS enforces central security clearance labels (Top Secret, Confidential). All good designs apply the **Principle of Least Privilege (PoLP)**: grant every user or process the minimum permissions needed to perform its task, and nothing more.' },
        { t: 'h', text: 'Zero Trust Architecture basics' },
        { t: 'p', text: 'Traditional perimeter security followed a **"castle-and-moat"** assumption: everything outside the firewall is untrusted, but once inside the corporate LAN, devices are implicitly trusted. Cloud apps, remote work, and lateral movement by attackers broke that assumption. **Zero Trust** replaces it with three core tenets: **(1) Never trust, always verify** — every request is authenticated and authorised regardless of whether it originates inside the office LAN or on public Wi-Fi; **(2) Assume breach** — segment networks finely (**micro-segmentation**) and encrypt internal traffic so a single compromised laptop cannot roam freely; **(3) Explicit least-privilege access** evaluated per session using user identity, MFA, and device health.' },
        { t: 'callout', kind: 'trap', title: 'Password + Security Question is NOT 2FA!', text: 'A classic MCQ asks which pair is true 2FA and includes "Password + Mother’s maiden name" or "Password + PIN". Both items belong to **Something you KNOW**, so they are **1FA**, not 2FA. True 2FA must cross two *different* categories (Know + Have, Know + Are, or Have + Are).' },
        { t: 'example', n: '4.1', level: 1, title: 'Classifying MFA pairs and password entropy comparison', problem: '(a) Classify each login pair as 1FA or 2FA: (i) ATM card + 4-digit PIN; (ii) Password + secret security question; (iii) Fingerprint + FIDO2 USB key. (b) Compare the search space of a 6-digit numeric PIN (`0–9`) versus a 10-character lowercase alphabetic password (`a–z`).', recognise: '(a) Check whether the two items come from different factor categories; (b) Search space = (alphabet size)^{length}.', method: 'Map each item to Knowledge/Possession/Inherence; compute 10^{6} and 26^{10}.', steps: [
          '(a)(i) ATM card (Possession) + PIN (Knowledge) = **2 different categories → True 2FA**.',
          '(a)(ii) Password (Knowledge) + Security question (Knowledge) = **Same category → 1FA (not 2FA)**.',
          '(a)(iii) Fingerprint (Inherence) + FIDO2 key (Possession) = **2 different categories → True 2FA**.',
          '(b) 6-digit PIN: `10^{6} = 1,000,000` (1 million) combinations. 10-character lowercase password: `26^{10} ≈ 1.41 × 10^{14}` (141 trillion) combinations — over **141 million times** larger than the 6-digit PIN!'
        ], answer: '(a) (i) 2FA, (ii) 1FA, (iii) 2FA; (b) `10^{6}` vs `1.41 × 10^{14}` combinations (length dramatically expands search space).', verify: 'Even without symbols or uppercase letters, adding length (`10` chars from `26` letters) beats short numeric PINs by 8 orders of magnitude.' },
        { t: 'hinglish', text: '**Hinglish recap:** Authentication ke teen pillars hain — **Know** (password/PIN), **Have** (OTP phone/TOTP app/FIDO2 key), aur **Are** (fingerprint/face). **2FA** tabhi mana jaata hai jab do *alag* categories milein (jaise ATM card + PIN). **CAPTCHA** humans aur bots mein farq karta hai. **Zero Trust** ka niyam hai: *"Never trust, always verify"* — chahe user office ke andar hi kyun na baitha ho.' },
        { t: 'callout', kind: 'recognise', title: 'Quick exam cues for Access Control', text: 'See **who you are** → Authentication. See **what you can access** → Authorisation. See **job title/role permissions** → RBAC. See **minimum necessary rights** → Least Privilege. See **phishing-resistant MFA** → FIDO2 / Hardware security key.' }
      ]
    },
    {
      id: 't5',
      title: '5. IT Act 2000 & IT (Amendment) Act 2008 (India): legal framework and key sections',
      level: 2,
      blocks: [
        { t: 'p', text: 'India’s primary legislation governing electronic commerce, digital signatures, and cyber crime is the **Information Technology Act, 2000** (enacted on **9 June 2000**, effective from **17 October 2000**), modelled on the **UNCITRAL Model Law on Electronic Commerce (1996)**. It was substantially updated by the **Information Technology (Amendment) Act, 2008** (effective **27 October 2009**) to address emerging threats like identity theft, phishing, cyber terrorism, child sexual abuse material, and data protection.' },
        { t: 'h', text: 'Core objectives, legal recognition and CERT-In' },
        { t: 'list', items: [
          '**Legal Recognition of Electronic Records (Section 4):** Grants electronic documents (emails, PDFs, e-invoices) the same legal validity as paper documents when accessible for subsequent reference.',
          '**Legal Recognition of Electronic / Digital Signatures (Section 5):** Gives **digital signatures** (asymmetric-key cryptography verified by a licensed **Certifying Authority** under the **Controller of Certifying Authorities — CCA**) the same legal force as handwritten signatures. The 2008 Amendment made the law **technology-neutral** by introducing the broader term *electronic signature* alongside *digital signature*.',
          '**CERT-In (Section 70B):** The 2008 Amendment formally designated the **Indian Computer Emergency Response Team (CERT-In)** under MeitY as India’s national nodal agency for cyber security incident response, vulnerability alerts, emergency measures, and mandatory incident reporting (organisations must report specified cyber incidents to CERT-In within **6 hours** under CERT-In’s 2022 Directions).',
          '**Intermediary Safe Harbour (Section 79):** Protects online intermediaries (ISPs, social media platforms, e-commerce marketplaces) from liability for third-party user content *provided* they act as neutral conduits and follow government due-diligence rules.'
        ] },
        { t: 'svg', svg: itActMapSvg, title: 'Overview of India’s IT Act 2000 / 2008 key sections', caption: 'Section 43 deals with civil compensation, Sections 65–67B define criminal offences, Section 66A was struck down in 2015, and Section 70B establishes CERT-In.' },
        { t: 'h', text: 'High-frequency IT Act sections for STET & BPSC TRE' },
        { t: 'p', text: 'Competitive exams in India repeatedly test the exact section numbers of the IT Act. Pay close attention to the boundary between **Section 43** (civil liability — *compensation* to the victim) and **Section 66** (criminal offence — *imprisonment and/or fine* when a Section 43 act is committed *dishonestly or fraudulently*).' },
        { t: 'table', title: 'Must-know sections of the IT Act 2000 (as amended in 2008)', head: ['Section', 'Offence / Subject', 'Nature & Key Penalty (Statutory)'], rows: [
          ['Sec 43', 'Unauthorised access, downloading, introducing virus/malware, damaging data, DoS', '**Civil liability** — penalty by way of **compensation** to the affected person'],
          ['Sec 43A', 'Failure of a body corporate to maintain reasonable security practices for sensitive personal data', 'Civil compensation (being transitioned/omitted upon full commencement of DPDP Act 2023)'],
          ['Sec 65', '**Tampering with computer source documents** (concealing, destroying or altering source code required by law)', 'Criminal — up to **3 years** imprisonment and/or fine up to **₹2 lakh**'],
          ['Sec 66', '**Computer-related offences** (doing any Sec 43 act *dishonestly or fraudulently*, e.g., hacking)', 'Criminal — up to **3 years** imprisonment and/or fine up to **₹5 lakh**'],
          ['Sec 66A', 'Sending "offensive" messages through communication services', '**STRUCK DOWN as unconstitutional** by Supreme Court in *Shreya Singhal v. Union of India* (**2015**) — violated Art. 19(1)(a) free speech'],
          ['Sec 66B', 'Dishonestly receiving **stolen computer resource** or communication device', 'Criminal — up to **3 years** imprisonment and/or fine up to **₹1 lakh**'],
          ['Sec 66C', '**Identity theft** (fraudulent/dishonest use of another’s electronic signature, password or unique ID)', 'Criminal — up to **3 years** imprisonment and fine up to **₹1 lakh**'],
          ['Sec 66D', '**Cheating by personation** using a computer resource (phishing, fake profiles, impersonation scams)', 'Criminal — up to **3 years** imprisonment and fine up to **₹1 lakh**'],
          ['Sec 66E', '**Violation of privacy** (capturing, publishing or transmitting image of private area without consent)', 'Criminal — up to **3 years** imprisonment and/or fine up to **₹2 lakh**'],
          ['Sec 66F', '**Cyber terrorism** (threatening unity, integrity, security or sovereignty of India, or attacking Critical Information Infrastructure)', 'Criminal — imprisonment that **may extend to life imprisonment**'],
          ['Sec 67', 'Publishing or transmitting **obscene material** in electronic form', 'First conviction: up to **3 years** & ₹5 lakh; subsequent: up to **5 years** & ₹10 lakh'],
          ['Sec 67A', 'Publishing or transmitting **sexually explicit** material in electronic form', 'First conviction: up to **5 years** & ₹10 lakh; subsequent: up to **7 years** & ₹10 lakh'],
          ['Sec 67B', 'Publishing, transmitting, browsing or collecting **Child Sexual Abuse Material (CSAM)**', 'First conviction: up to **5 years** & ₹10 lakh; subsequent: up to **7 years** & ₹10 lakh'],
          ['Sec 70B', 'Designation and powers of **CERT-In**', 'National agency for cyber incident response and advisories']
        ] },
        { t: 'callout', kind: 'trap', title: 'Section 66A is NO LONGER valid law!', text: 'If an exam question asks *"Which section of the IT Act was struck down by the Supreme Court of India in Shreya Singhal v. Union of India (2015)?"*, the answer is **Section 66A**. Police cannot lawfully register cases under Section 66A anymore because it was held vague and violative of **Article 19(1)(a)** (Freedom of Speech and Expression).' },
        { t: 'callout', kind: 'shortcut', title: 'Mnemonic for 66B, 66C, 66D, 66E, 66F', text: 'Remember **B–C–D–E–F**: **66B** = **B**uying/receiving stolen device; **66C** = **C**redential / identity theft; **66D** = **D**isguise / cheating by personation; **66E** = **E**ye / privacy violation (intimate images); **66F** = **F**orce / cyber terrorism (life imprisonment).' },
        { t: 'example', n: '5.1', level: 2, title: 'Matching cyber crime scenarios to exact IT Act sections', problem: 'Match each incident to the exact section of India’s IT Act 2000/2008: (a) A former developer deliberately alters legally maintained source code of a banking module before quitting; (b) A scammer steals someone’s Aadhaar OTP and digital signature token to file a fraudulent loan; (c) A fraudster creates a fake LinkedIn profile posing as an HR manager to collect "registration fees"; (d) A hostile group launches a coordinated attack to shut down India’s national power-grid SCADA network.', recognise: 'Source code tampering → 65; Identity/credential theft → 66C; Cheating by personation → 66D; Critical infrastructure/sovereignty attack → 66F.', method: 'Check the exact statutory element (source code, stolen unique ID, impersonation to cheat, cyber terrorism).', steps: [
          '(a) Deliberately altering legally required source code matches **Section 65** (Tampering with computer source documents).',
          '(b) Dishonest use of another person’s password, OTP or electronic signature matches **Section 66C** (Identity theft).',
          '(c) Impersonating someone via a computer resource to cheat victims of money matches **Section 66D** (Cheating by personation).',
          '(d) Attacking Critical Information Infrastructure (power grid) to threaten national security matches **Section 66F** (Cyber terrorism — punishable up to life imprisonment).'
        ], answer: '(a) Sec 65; (b) Sec 66C; (c) Sec 66D; (d) Sec 66F.', verify: 'Every section maps 1-to-1 to the statutory definitions added/retained by the IT (Amendment) Act 2008.' },
        { t: 'hinglish', text: '**Hinglish recap:** Bharat ka **IT Act 2000** (2008 mein amend hua) e-records aur digital signatures ko kanooni manyata deta hai. **Sec 43** civil compensation hai, jabki **Sec 66** criminal hacking hai. **65** = source code tampering, **66A** = 2015 mein Supreme Court (*Shreya Singhal* case) ne radd kar diya, **66C** = identity theft, **66D** = cheating by personation, **66E** = privacy violation, **66F** = cyber terrorism (life imprisonment), **67/67A/67B** = obscenity/CSAM, aur **70B** = **CERT-In**.' }
      ]
    },
    {
      id: 't6',
      title: '6. Cyber crime categories and reporting mechanisms in India',
      level: 1,
      blocks: [
        { t: 'p', text: '**Cyber crime** refers to any unlawful act in which a computer, smartphone, or network is either the **tool** used to commit the crime (e.g., online banking fraud or cyberstalking) or the **target** of the crime (e.g., hacking, ransomware, or DDoS attacks). Textbooks and NCERT curricula classify cyber crimes cleanly into **three target categories**.' },
        { t: 'h', text: 'Three major categories of cyber crime' },
        { t: 'table', title: 'Classification of cyber crimes by target', head: ['Category', 'Primary target', 'Common examples'], rows: [
          ['Crimes against Individuals', 'A specific person’s dignity, privacy, safety or money', 'Cyberbullying, cyberstalking, morphing/deepfake abuse, doxxing, online harassment, identity theft, sextortion, email spoofing'],
          ['Crimes against Property', 'Digital assets, bank accounts, intellectual property or devices', 'Financial/UPI/credit-card fraud, phishing & vishing, ransomware, software piracy, IPR theft, salami attacks, DDoS against a business'],
          ['Crimes against Government / Society', 'National security, public infrastructure or social harmony', 'Cyber terrorism (Sec 66F), cyber warfare, attacking power grids/railways/defence portals, website defacement of govt sites, trafficking CSAM']
        ] },
        { t: 'h', text: 'High-frequency cyber crime types in India' },
        { t: 'list', items: [
          '**Cyberbullying & Cyberstalking:** Repeatedly harassing, threatening, humiliating, or monitoring a victim online via social media, messaging apps, or fake accounts. **Doxxing** is publishing someone’s private phone number or home address online to intimidate them.',
          '**Identity Theft:** Stealing Personally Identifiable Information (PII) — Aadhaar/PAN details, passwords, OTPs, or card numbers — to open loans, SIM cards, or bank accounts in the victim’s name (punishable under **Sec 66C**).',
          '**Financial & UPI / KYC Fraud:** Includes **phishing** (fake emails/links), **vishing** (voice call scams pretending to be bank/police — e.g., fake "digital arrest" or "KYC expired" calls), **smishing** (SMS scams), **QR-code collect scams** (tricking a seller into scanning a QR code and entering their UPI PIN — remember: *you NEVER enter a UPI PIN to receive money*), and **SIM-swap fraud**.',
          '**Ransomware & Malware Attacks:** Encrypting a victim’s or hospital’s files and demanding cryptocurrency ransom to restore access, often paired with **double extortion** (threatening to leak stolen data publicly).'
        ] },
        { t: 'h', text: 'Reporting cyber crimes in India: National Portal, Helpline 1930 and I4C' },
        { t: 'p', text: 'To give every Indian citizen fast, unified access to cyber policing, the Ministry of Home Affairs (MHA) operates the **Indian Cyber Crime Coordination Centre (I4C)**, which runs two landmark citizen services tested frequently in Bihar and central exams:' },
        { t: 'list', items: [
          '**National Cyber Crime Reporting Portal (`https://cybercrime.gov.in`):** A 24×7 online portal to report all categories of cyber crime — including financial fraud, social media harassment, hacking, and dedicated anonymous reporting for crimes against women and children (CSAM/RGR). Complaints are routed automatically to the appropriate State/UT Police Cyber Cell.',
          '**National Cyber Crime Helpline `1930`:** A toll-free 24×7 helpline (replacing the older `155260` number) dedicated to **immediate reporting of online financial fraud** (UPI, net banking, card, wallet scams). Reporting within the **"Golden Hour"** (ideally within minutes of the transaction) allows the **Citizen Financial Cyber Fraud Reporting and Management System (CFCFRMS)** to place an immediate **lien/freeze** on the defrauded money across banks and payment wallets before fraudsters withdraw it.',
          '**Local Cyber Police Station & Sanchar Saathi (`sancharsaathi.gov.in`):** Victims can also lodge an FIR at their district Cyber Police Station (Bihar has dedicated Cyber Police Stations in every district), block lost/stolen phones via **CEIR**, and report suspicious scam calls/SMS via **Chakshu** on the Department of Telecommunications’ Sanchar Saathi portal.'
        ] },
        { t: 'callout', kind: 'exam', title: 'Golden Hour and 1930 — high-yield India facts', text: 'Remember these three exact items for exams: (1) Portal URL = **`cybercrime.gov.in`**; (2) Financial fraud helpline = **`1930`** (managed by **I4C** under the Ministry of Home Affairs); (3) **Golden Hour** = reporting financial fraud immediately so banks can freeze stolen funds in transit.' },
        { t: 'example', n: '6.1', level: 1, title: 'Classifying a multi-part cyber incident and choosing the right Indian reporting channel', problem: 'A teacher in Patna receives a phone call from someone posing as a bank manager claiming their KYC is blocked. The caller tricks them into sharing an OTP, and ₹45,000 is immediately debited via UPI. Later, the caller threatens to post morphed photos online if they complain. (a) Identify the attack techniques and cyber crime categories involved. (b) State the immediate reporting steps in India.', recognise: 'Voice-call bank impersonation → Vishing + Financial fraud (Property) + Sec 66D; Morphed photos/threats → Crime against Individual; Immediate financial loss → 1930 + cybercrime.gov.in.', method: 'Separate the social-engineering vector, crime categories, and emergency response actions.', steps: [
          '(a) **Attack vectors:** **Vishing** (voice phishing) and **social engineering** leading to **financial fraud** (crime against property) and **cheating by personation** (IT Act Sec 66D). The threat to post morphed photos is **cyber extortion / harassment** (crime against an individual).',
          '(b) **Immediate Golden-Hour response:** (1) Call **`1930`** immediately with the UTR/transaction ID, bank account number, and exact time to freeze the ₹45,000 in the recipient’s account via CFCFRMS. (2) File a formal complaint with screenshots, call logs, and bank SMS evidence on **`cybercrime.gov.in`** (and inform the bank to block compromised credentials). (3) Follow up at the local **Cyber Police Station** for an FIR.'
        ], answer: '(a) Vishing/financial fraud (against property) + cyber extortion (against individual); (b) Call `1930` immediately (Golden Hour freeze) and file on `cybercrime.gov.in` with transaction proof.', verify: 'Preserving digital evidence (screenshots, UTR numbers, caller IDs, SMS logs) without deleting chats is vital for investigation.' },
        { t: 'hinglish', text: '**Hinglish recap:** Cyber crime teen tarah ke hote hain — **Individual** ke khilaaf (cyberbullying, stalking, identity theft), **Property** ke khilaaf (UPI/bank fraud, ransomware, piracy), aur **Government** ke khilaaf (cyber terrorism, govt site hacking). Agar online financial fraud ho jaaye toh turant **Golden Hour** mein **`1930`** par call karo aur **`cybercrime.gov.in`** par complaint darj karo — aur yaad rakho, paisa *receive* karne ke liye kabhi UPI PIN nahi daalte!' }
      ]
    },
    {
      id: 't7',
      title: '7. Intellectual Property Rights (IPR), Plagiarism, Fair Use and Software Licences',
      level: 2,
      blocks: [
        { t: 'p', text: '**Intellectual Property (IP)** refers to creations of the human mind — software code, books, music, inventions, logos, algorithms, and industrial designs. **Intellectual Property Rights (IPR)** are the legal rights granted to creators to control and monetise their creations for a defined period, incentivising innovation while balancing public access to knowledge.' },
        { t: 'h', text: 'Four pillars of IPR: Copyright, Patent, Trademark and Trade Secret' },
        { t: 'table', title: 'Comparison of Copyright, Patent, Trademark and Trade Secret (India context)', head: ['IPR Type', 'What it protects', 'Typical duration (India)', 'Examples'], rows: [
          ['**Copyright**', 'Original *expression* of literary, artistic, musical works and **software source code**', 'Life of author + **60 years** (India Copyright Act, 1957)', 'Novels, Python source code, films, songs, textbooks'],
          ['**Patent**', 'Novel, non-obvious, industrially useful **inventions** (products or technical processes)', '**20 years** from filing date (Indian Patents Act, 1970)', 'New semiconductor circuit, battery chemistry, medical device'],
          ['**Trademark**', 'Distinctive **brand identifiers** (names, logos, slogans, taglines, shapes)', '**10 years**, renewable indefinitely', 'Google logo, Tata wordmark, "Amul — The Taste of India"'],
          ['**Trade Secret**', 'Confidential business/technical information giving competitive advantage', '**Indefinite** (as long as kept secret)', 'Coca-Cola formula, Google Search ranking recipe, KFC spice blend']
        ] },
        { t: 'p', text: 'Note an important legal nuance tested in CS exams: **Copyright protects the exact expression (source code), not the underlying abstract idea or algorithm.** Under Section 3(k) of the Indian Patents Act, *"a computer programme per se or algorithms"* are generally **not patentable** in India unless tied to a novel technical hardware effect — therefore software in India is primarily protected by **Copyright**.' },
        { t: 'h', text: 'Plagiarism, Copyright Infringement and Fair Use / Fair Dealing' },
        { t: 'list', items: [
          '**Plagiarism:** Presenting someone else’s ideas, text, code, or artwork as your own **without proper attribution/citation**. Plagiarism is an **ethical and academic offence** (even if the source work is out of copyright, like copying Shakespeare without credit!).',
          '**Copyright Infringement:** Using a copyrighted work without permission in violation of the owner’s exclusive legal rights (e.g., distributing pirated textbooks or cracked software). It is a **legal offence** — even if you credit the author, uploading a full commercial textbook without permission is still copyright infringement.',
          '**Fair Use / Fair Dealing:** A legal exception (called *Fair Dealing* under Section 52 of the Indian Copyright Act) that allows limited use of copyrighted material **without permission** for purposes such as **private study, research, criticism, review, news reporting, and classroom teaching**, provided the portion used is reasonable and does not harm the commercial market for the original.'
        ] },
        { t: 'h', text: 'Proprietary vs Free and Open-Source Software (FOSS) & Licences' },
        { t: 'p', text: '**Proprietary (closed-source) software** (such as Microsoft Windows, Adobe Photoshop, or Oracle Database) keeps its source code secret and restricts users from copying, modifying, or redistributing it via an **EULA (End-User Licence Agreement)**. By contrast, **FOSS (Free and Open-Source Software)** grants users four essential freedoms (defined by the Free Software Foundation): freedom to **run**, **study** (access source code), **modify**, and **redistribute** the software. Here *"Free"* means **freedom (libre)**, not necessarily zero price (gratis).' },
        { t: 'table', title: 'Major Open-Source and Content Licences', head: ['Licence', 'Category', 'Key obligation / rule', 'Famous examples'], rows: [
          ['**GNU GPL** (v2 / v3)', '**Strong Copyleft** (FOSS)', 'If you distribute modified code, you **must release your derivative under the same GPL licence** with source code', 'Linux kernel (GPLv2), GCC, GIMP'],
          ['**MIT Licence**', '**Permissive** (FOSS)', 'Allows reuse, modification and even **closed-source commercial** use; only requires keeping the copyright notice', 'jQuery, React, VS Code (OSS core)'],
          ['**Apache 2.0**', '**Permissive** (FOSS)', 'Like MIT, plus an explicit **patent grant** and requirement to state significant changes', 'Android (AOSP), Kubernetes, Apache HTTP Server'],
          ['**BSD Licence**', '**Permissive** (FOSS)', 'Minimal restrictions; prohibits using the original author’s name for endorsement without permission', 'FreeBSD, PostgreSQL (BSD-like)'],
          ['**Creative Commons (CC)**', 'Creative works (not code)', 'Modular tags: **BY** (Attribution), **SA** (ShareAlike), **NC** (Non-Commercial), **ND** (No Derivatives)', 'Wikipedia (**CC BY-SA**), NCERT/OER textbooks']
        ] },
        { t: 'callout', kind: 'analogy', title: 'Copyleft vs Permissive recipes', text: 'An **MIT/Apache permissive licence** is like a chef sharing a recipe and saying: *"Cook it, tweak it, even sell your own secret version in a five-star restaurant — just mention my name."* A **GPL copyleft licence** says: *"Cook it and improve it freely, even sell it — but if you serve a modified dish to customers, you MUST share your improved recipe openly under the exact same rule."*' },
        { t: 'example', n: '7.1', level: 2, title: 'IPR classification and Open-Source licence compliance', problem: 'A Patna ed-tech startup builds a new exam-prep app with: (a) an original brand logo and name *"BiharPrep"*, (b) 25,000 lines of custom Python backend code, (c) a secret AI question-difficulty scoring formula kept strictly internal, and (d) a charting library they want to embed inside their closed-source commercial app — they must choose between a library under **GNU GPLv3** and an equivalent library under the **MIT Licence**. Answer each IPR type and licence choice.', recognise: 'Logo/name → Trademark; Source code → Copyright; Confidential formula → Trade Secret; Closed-source commercial embedding → Permissive (MIT), not Copyleft (GPL).', method: 'Map each asset to the four IPR pillars and test GPL vs MIT obligations against closed-source distribution.', steps: [
          '(a) Brand name and logo *"BiharPrep"* → Protected by **Trademark** (renewable every 10 years).',
          '(b) 25,000 lines of Python source code → Protected by **Copyright** (life + 60 years in India; automatic upon creation).',
          '(c) Confidential internal scoring formula → Protected as a **Trade Secret** (indefinite as long as secrecy is maintained via NDAs and access controls).',
          '(d) Embedding in a **closed-source commercial** app → Choose the **MIT-licensed** library. Using the **GNU GPLv3** library inside distributed closed-source software would trigger GPL’s **copyleft** clause, legally requiring the startup to open-source the combined work under GPLv3.'
        ], answer: '(a) Trademark; (b) Copyright; (c) Trade Secret; (d) Choose the MIT Licence (GPLv3 copyleft conflicts with closed-source distribution).', verify: 'MIT requires only retaining the original copyright/licence notice, whereas GPLv3 enforces Share-Alike source disclosure.' },
        { t: 'hinglish', text: '**Hinglish recap:** IPR ke char pillars yaad rakho — **Copyright** (books, music, software code — India mein life + 60 saal), **Patent** (naya invention — 20 saal), **Trademark** (brand logo/naam — 10 saal renewable), aur **Trade Secret** (secret formula — jab tak secret rahe). **Plagiarism** bina credit copy karna hai (ethical breach), jabki **Fair Use** padhai/research ke liye limited legal chhoot deta hai. Licences mein **GPL = Copyleft** (derivative bhi open-source rakhna zaroori), aur **MIT/Apache = Permissive** (closed-source mein bhi use ho sakta hai).' }
      ]
    },
    {
      id: 't8',
      title: '8. Digital footprint, cookies, netiquette and online safety',
      level: 1,
      blocks: [
        { t: 'p', text: 'Every search query, social media post, online purchase, and Wi-Fi login leaves behind a trail of data called a **digital footprint** (or **digital shadow**). Once data enters the public Internet, it can be cached, screenshotted, and aggregated by data brokers long after you delete the original post — making digital footprint awareness a foundational skill in cyber ethics.' },
        { t: 'h', text: 'Active vs Passive digital footprints' },
        { t: 'table', title: 'Active vs Passive Digital Footprints', head: ['Dimension', 'Active Digital Footprint', 'Passive Digital Footprint'], rows: [
          ['How it is created', '**Deliberately** shared by the user', 'Collected **automatically** in the background without direct user action'],
          ['User awareness', 'High — user consciously clicks Post, Send or Submit', 'Low — often invisible unless privacy settings are inspected'],
          ['Examples', 'Instagram photos, YouTube comments, emails sent, online forms, product reviews, LinkedIn profile', 'IP address logs, browser user-agent, GPS/cell-tower location history, search/click tracking, third-party ad cookies, device fingerprinting']
        ] },
        { t: 'h', text: 'Browser privacy, cookies and tracking' },
        { t: 'p', text: 'A **cookie** is a small text file (typically up to 4 KB) stored on your browser by a website to remember state across stateless HTTP requests. Not all cookies are bad — understanding the four main types prevents common exam traps:' },
        { t: 'list', items: [
          '**Session Cookies:** Temporary cookies kept in RAM only until you close the browser tab/window. Used to keep your exam portal login or shopping cart active.',
          '**Persistent Cookies:** Stored on disk with an expiry date so sites remember your language preference or "Keep me signed in" choice across restarts.',
          '**First-Party Cookies:** Created directly by the domain you are visiting (e.g., `biharexamacademy.in`) to support core site features.',
          '**Third-Party Cookies (Tracking Cookies):** Placed by external advertising or analytics domains embedded inside a page to track your browsing across *many* unrelated websites and build a behavioural ad profile. Modern privacy-focused browsers block third-party cookies by default.'
        ] },
        { t: 'p', text: 'Key **browser privacy controls** include: enabling **HTTPS-Only mode**, rejecting non-essential third-party cookies, reviewing site permissions (camera, microphone, location), keeping browsers patched, and understanding what **Incognito / Private Browsing** actually does — it prevents *your own browser* from saving local history, cookies, and form entries after you close the window, but it does **NOT** hide your IP address or activity from your **ISP, school/office Wi-Fi admin, or the websites you visit**.' },
        { t: 'h', text: 'Netiquette (Network Etiquette) and Social Engineering hygiene' },
        { t: 'p', text: '**Netiquette** (a blend of *network* and *etiquette*) is the code of respectful, ethical, and responsible behaviour in online communication (emails, discussion forums, classrooms, and social media). Standard NCERT and textbook netiquette rules include:' },
        { t: 'list', items: [
          '**Be ethical and respectful:** Never bully, troll, spread unverified rumours, or engage in **flaming** (hostile, abusive messages). Remember the human behind the screen.',
          '**Avoid ALL CAPS:** Typing entire messages in `ALL CAPITAL LETTERS` is universally read online as **SHOUTING**.',
          '**Respect privacy and copyright:** Never forward private messages, photos, or phone numbers without consent, and always credit sources rather than plagiarising.',
          '**Be concise and clear:** Use meaningful email subject lines, stay on-topic in group chats, and avoid spamming chain forwards.'
        ] },
        { t: 'p', text: '**Social engineering hygiene** protects against human-targeted attacks (phishing, pretexting, baiting, tailgating): **(1) Verify out-of-band** — if your "bank" or "boss" sends an urgent money/OTP request, hang up and call the official number from the back of your card; **(2) Inspect the exact domain** (`sbi.co.in` vs `sbi-kyc-update.xyz`); **(3) Never plug in found USB drives** (classic **baiting** attack); **(4) Treat artificial urgency** (*"Your account will be suspended in 10 minutes!"*) as a primary red flag.' },
        { t: 'callout', kind: 'trap', title: 'The Incognito Mode misconception', text: 'A favourite MCQ trap claims *"Incognito mode makes you completely anonymous on the Internet."* **False!** Incognito mode only stops local history/cookie storage on *your device*. Your ISP, router admin, and destination websites still see your IP address and traffic. True IP hiding requires a **VPN** or **Tor**.' },
        { t: 'example', n: '8.1', level: 1, title: 'Sorting active/passive footprints and identifying cookie & privacy myths', problem: 'Classify each item: (a) Posting a reel on Instagram; (b) A news website logging your IP address and screen resolution; (c) An ad network tracking you from a shoe store to a news blog; (d) A student using Chrome Incognito on college Wi-Fi thinking the college admin cannot see which site they visited.', recognise: 'Deliberate post → Active; Auto IP/device log → Passive; Cross-site ad tracker → Third-party cookie; Incognito on college Wi-Fi → Local-only privacy myth.', method: 'Apply the definitions of active vs passive footprints, first vs third-party cookies, and Incognito scope.', steps: [
          '(a) Posting an Instagram reel is a deliberate user upload → **Active digital footprint**.',
          '(b) Automatic server logging of IP address and screen resolution without user submission → **Passive digital footprint**.',
          '(c) Cross-site tracking from a shoe store to a news blog → **Third-party (tracking) cookie**.',
          '(d) **False assumption**: Incognito stops Chrome from saving history on the laptop, but DNS queries and traffic still pass through the college Wi-Fi router, so the **network admin and ISP can still see the visited domains**.'
        ], answer: '(a) Active footprint; (b) Passive footprint; (c) Third-party cookie; (d) Myth — Incognito only clears local browser data, not network/ISP visibility.', verify: 'Distinguishing local browser privacy from network-level anonymity eliminates the top digital-safety exam mistake.' },
        { t: 'hinglish', text: '**Hinglish recap:** Jo aap khud post karte ho (photo, comment, email) woh **Active digital footprint** hai; jo background mein bina bataye collect hota hai (IP address, location, ad tracking) woh **Passive footprint** hai. **Third-party cookies** alag-alag websites par aapka peecha karti hain. **Incognito mode** sirf aapke device par history save nahi hone deta — ISP aur Wi-Fi admin ko phir bhi sab dikhta hai. Netiquette mein **ALL CAPS** ko chillana (shouting) maana jaata hai.' }
      ]
    },
    {
      id: 't9',
      title: '9. E-waste management and health concerns of technology',
      level: 1,
      blocks: [
        { t: 'p', text: '**E-waste (Electronic Waste)** consists of discarded, obsolete, or broken electrical and electronic equipment — smartphones, laptops, CRT/LCD monitors, printers, circuit boards, batteries, and cables. Because electronics upgrade every 2–4 years, e-waste is the **fastest-growing solid waste stream in the world** (India is among the top three e-waste generating nations globally). Dumping e-waste in open landfills or burning circuit boards in informal scrapyards leaches deadly **heavy metals and persistent organic pollutants** into soil, groundwater, and air.' },
        { t: 'h', text: 'Hazardous toxic substances in e-waste' },
        { t: 'table', title: 'Major toxic substances in e-waste, their sources and health impacts', head: ['Toxic substance', 'Where found in electronics', 'Environmental & health hazard'], rows: [
          ['**Lead (Pb)**', 'CRT monitor glass, lead-based solder on PCBs, lead-acid UPS batteries', 'Damages **central nervous system**, kidneys, and brain development in children; contaminates groundwater'],
          ['**Mercury (Hg)**', 'LCD backlights (CCFL lamps), switches, relays, flat-panel displays', 'Causes severe **neurological and kidney damage**; bioaccumulates in fish (Minamata-type toxicity)'],
          ['**Cadmium (Cd)**', 'Ni-Cd rechargeable batteries, SMD chip resistors, older CRT phosphors', 'Highly **carcinogenic**; causes **kidney failure** and bone fragility (Itai-Itai-type toxicity)'],
          ['**Beryllium (Be)**', 'Motherboards, connectors, power supply boxes', 'Causes chronic lung disease (**berylliosis**) and lung cancer when inhaled as dust'],
          ['**Brominated Flame Retardants (BFRs) & PVC**', 'Plastic casings, cable insulation, circuit boards', 'Burning releases toxic **dioxins and furans** that disrupt hormones and immune systems'],
          ['**Hexavalent Chromium (Cr VI)**', 'Anti-corrosion coatings on steel/galvanised metal housings', 'DNA damage, asthma, and strong carcinogen']
        ] },
        { t: 'h', text: 'The 3Rs and India’s E-Waste (Management) Rules & EPR' },
        { t: 'p', text: 'Responsible e-waste disposal follows the **3Rs hierarchy** in strict priority order: **(1) Reduce** — buy durable, repairable devices and avoid unnecessary upgrades; **(2) Reuse / Refurbish** — donate working old laptops to schools or repair/upgrade RAM and SSDs instead of discarding; **(3) Recycle** — hand over end-of-life devices *only* to **authorised e-waste recyclers** so precious metals (gold, copper, palladium) are recovered safely and toxicants are contained. Before donating or recycling any device, always perform a **secure factory wipe / disk erasure** so personal data cannot be recovered.' },
        { t: 'p', text: 'In India, e-waste is regulated under the **E-Waste (Management) Rules, 2022** (notified by the Ministry of Environment, Forest and Climate Change — **MoEFCC**, effective **1 April 2023**, replacing the 2016 Rules) and administered via the **Central Pollution Control Board (CPCB)** online portal. Its cornerstone legal principle is **EPR — Extended Producer Responsibility**: manufacturers, importers, and brand owners are legally responsible for collecting and safely recycling a mandatory annual percentage of the electronic products they put on the market (via registered recyclers and **EPR certificates**), rather than shifting the cleanup burden onto municipalities.' },
        { t: 'h', text: 'Ergonomics and health concerns of prolonged technology use' },
        { t: 'p', text: '**Ergonomics** is the science of designing workspaces, chairs, desks, and digital devices to fit the human body safely and comfortably. Ignoring ergonomics during long coding, study, or gaming sessions leads to four widely tested health issues:' },
        { t: 'list', items: [
          '**Computer Vision Syndrome (CVS) / Digital Eye Strain:** Caused by prolonged screen glare, poor lighting, and reduced blink rate. Symptoms include dry/red eyes, blurred vision, and headaches. *Prevention:* Follow the **20-20-20 rule** — every **20 minutes**, look at an object **20 feet away** for **20 seconds**; keep the monitor roughly **arm’s length (50–70 cm)** away with the top of the screen at or slightly below eye level.',
          '**Repetitive Strain Injury (RSI) & Carpal Tunnel Syndrome (CTS):** Nerve compression and tendon inflammation in the wrists and fingers caused by hours of awkward typing or mouse use. *Prevention:* Keep wrists **straight and neutral** (not bent upward/downward), elbows at **90°**, and take short stretch breaks every hour.',
          '**Musculoskeletal & Posture Disorders ("Text Neck" / Lower Back Pain):** Slouching over a laptop or staring down at a smartphone strains the cervical spine and lumbar discs. *Prevention:* Sit with feet flat on the floor, lower back supported, knees at ~90°, and raise laptops onto a stand with an external keyboard.',
          '**Screen Addiction, Sleep Disruption & Sedentary Lifestyle:** Excessive late-night blue-light exposure suppresses **melatonin** (disrupting sleep cycles), while compulsive social-media/gaming use increases anxiety, eye fatigue, and sedentary obesity. *Prevention:* Enforce screen-free wind-down time 1 hour before sleep, use night/warm-light filters, and schedule regular physical movement.'
        ] },
        { t: 'callout', kind: 'exam', title: 'High-yield NCERT & STET facts on E-waste & Health', text: 'Frequently tested: (1) **Lead** = CRT glass & PCB solder (nervous system); **Mercury** = LCD backlights; **Cadmium** = Ni-Cd batteries (kidneys); (2) **EPR** = **Extended Producer Responsibility** under India’s E-Waste Management Rules; (3) **20-20-20 rule** prevents **CVS (Computer Vision Syndrome)**; (4) **Carpal Tunnel Syndrome** is an **RSI** affecting the wrist’s median nerve.' },
        { t: 'example', n: '9.1', level: 1, title: 'Diagnosing e-waste hazards and ergonomic health issues', problem: '(a) A school plans to discard 20 old CRT monitors and 15 UPS batteries by selling them to an unregistered roadside scrap dealer who burns wires for copper. Identify two major toxicants released and the correct legal disposal step under India’s rules. (b) A programmer working 10 hours a day complains of burning dry eyes and tingling numbness in their right wrist. Name the two conditions and one concrete preventive rule for each.', recognise: 'CRT + batteries + burning plastic → Lead & Dioxins; Legal route → Authorised recycler / EPR; Dry eyes → CVS (20-20-20); Wrist numbness → RSI/Carpal Tunnel (neutral wrist, 90° elbow).', method: 'Match electronic components to toxicants and physical symptoms to ergonomic disorders.', steps: [
          '(a) CRT glass and lead-acid UPS batteries release **Lead (Pb)** (neurotoxin), while burning PVC-insulated wires releases **dioxins/furans**. Under India’s **E-Waste (Management) Rules (EPR framework)**, the school must wipe any storage media and hand the hardware to a **CPCB-authorised e-waste recycler** or the manufacturer’s EPR take-back centre — never an informal burner.',
          '(b) Burning dry eyes → **Computer Vision Syndrome (CVS)**; prevent using the **20-20-20 rule** (every 20 min, look 20 ft away for 20 sec) and anti-glare positioning. Tingling wrist numbness → **Repetitive Strain Injury (RSI) / Carpal Tunnel Syndrome**; prevent by keeping **wrists straight/neutral**, elbows at **90°**, and taking hourly stretch breaks.'
        ], answer: '(a) Lead and dioxins; dispose via CPCB-authorised recycler / EPR take-back; (b) CVS (20-20-20 rule) and RSI/Carpal Tunnel Syndrome (neutral wrist posture & breaks).', verify: 'Both legal compliance (EPR) and clinical ergonomic prevention are directly covered in NCERT Class 12 CS/IP.' },
        { t: 'hinglish', text: '**Hinglish recap:** E-waste mein **Lead** (CRT/solder), **Mercury** (LCD backlight) aur **Cadmium** (Ni-Cd battery) jaise zehreele elements hote hain. Iska sahi ilaj **3Rs** (Reduce, Reuse, Recycle) aur Bharat ka **EPR (Extended Producer Responsibility)** rule hai. Health ke liye **20-20-20 rule** (har 20 min mein 20 feet door 20 sec dekho) **CVS (eye strain)** se bachata hai, aur seedhi wrist + 90° elbow **RSI / Carpal Tunnel** se.' }
      ]
    },
    {
      id: 't10',
      title: '10. Data Privacy, India’s DPDP Act 2023, exam traps and revision strategy',
      level: 3,
      blocks: [
        { t: 'p', text: 'In *Justice K.S. Puttaswamy v. Union of India* (**2017**), a nine-judge Constitution Bench of the Supreme Court of India unanimously affirmed that the **Right to Privacy** is a fundamental right under **Article 21** (Right to Life and Personal Liberty). To protect citizens’ personal data in the digital economy, Parliament enacted the **Digital Personal Data Protection (DPDP) Act, 2023** (received Presidential assent on **11 August 2023**).' },
        { t: 'h', text: 'Scope and key roles under the DPDP Act 2023' },
        { t: 'p', text: 'The DPDP Act 2023 applies to the processing of **digital personal data** within India (whether collected online or collected offline and later digitised), and also to processing **outside India** if it involves offering goods or services to individuals inside India. It does *not* cover personal data processed for purely personal/domestic purposes or data made publicly available by the individual themselves.' },
        { t: 'svg', svg: dpdpSvg, title: 'India’s DPDP Act 2023 — Key Roles and Governance Flow', caption: 'The Data Principal gives notice-backed consent to the Data Fiduciary, who remains accountable even when using a Data Processor, under the oversight of the Data Protection Board of India.' },
        { t: 'table', title: 'Core legal terms in India’s DPDP Act 2023', head: ['Term', 'Exact statutory meaning', 'Example'], rows: [
          ['**Data Principal**', 'The individual to whom the personal data relates (for a child under 18, includes parent/lawful guardian)', 'A student, bank customer, or patient'],
          ['**Data Fiduciary**', 'Any person/organisation that alone or jointly determines the **purpose and means** of processing personal data', 'A bank, hospital, university portal, e-commerce app'],
          ['**Significant Data Fiduciary (SDF)**', 'A high-impact Data Fiduciary notified by the Central Govt (based on data volume, sensitivity, risk); must appoint a **Data Protection Officer (DPO)** based in India and conduct audits/DPIAs', 'Major social platforms, large banks, national health networks'],
          ['**Data Processor**', 'An entity that processes personal data **on behalf of** a Data Fiduciary under contract', 'A cloud hosting provider or third-party payroll vendor'],
          ['**Consent Manager**', 'A registered platform providing a single, transparent dashboard for Data Principals to give, review, or withdraw consent', 'Interoperable consent dashboard registered with the Board']
        ] },
        { t: 'h', text: 'Consent, Legitimate Uses, Rights of Data Principals and DPBI' },
        { t: 'list', items: [
          '**Notice & Valid Consent (Sections 5–6):** Before requesting consent, a Data Fiduciary must give a clear **Notice** explaining *what* data is collected and *for what specific purpose* (available in English or any of the **22 Eighth Schedule** languages). Consent must be **free, specific, informed, unconditional, and unambiguous** with a clear affirmative action — and **withdrawing consent must be as easy as giving it**.',
          '**Certain Legitimate Uses (Section 7):** Permits limited processing without explicit consent in narrow cases such as voluntary submission of data for a service, government subsidies/benefits, medical emergencies, disasters, or employment purposes.',
          '**Children’s Data (Section 9):** Processing data of a child (under **18 years**) requires **verifiable parental/guardian consent**. Tracking, behavioural monitoring, and **targeted advertising directed at children are strictly prohibited**.',
          '**Rights of Data Principals (Sections 11–14):** (1) **Right to Access Information** about their processed data and entities it was shared with; (2) **Right to Correction, Completion, Updating and Erasure** of personal data; (3) **Right of Grievance Redressal** (first with the Fiduciary, then the Board); (4) **Right to Nominate** another individual to exercise their rights in case of death or incapacity.',
          '**Data Protection Board of India (DPBI):** An independent digital-by-design adjudicatory body established by the Central Government to investigate personal data breaches, handle grievances, direct urgent remediation, and impose **civil financial penalties** — up to **₹250 crore** for failing to maintain reasonable security safeguards to prevent a personal data breach, and up to **₹200 crore** for failing to notify breaches or violating children’s data protections. Appeals go to **TDSAT**.'
        ] },
        { t: 'h', text: 'Master table of SEC.3 & SEC.4 exam traps and 10-minute revision plan' },
        { t: 'table', title: 'Top STET & BPSC TRE exam traps across Network Security and Cyber Law', head: ['Common exam trap', 'Exact verified truth'], rows: [
          ['"A stateless firewall checks active TCP sessions"', 'False — only a **Stateful Inspection** firewall maintains a connection state table.'],
          ['"IDS blocks malicious packets automatically"', 'False — **IDS** is passive (detect & alert only); **IPS** sits inline and blocks/drops packets.'],
          ['"False Positive is more dangerous than False Negative"', 'In security, **False Negative** (missed real attack) is far more dangerous; False Positive is a false alarm.'],
          ['"IPSec Transport mode hides the original IP header"', 'False — **Tunnel mode** encrypts the original IP header and adds a new outer IP header; Transport mode keeps the original IP header visible.'],
          ['"Password + PIN is 2FA"', 'False — both are Knowledge factors (**1FA**). True 2FA requires two *different* categories.'],
          ['"Section 66A of IT Act punishes offensive social media posts"', 'False — **Sec 66A was struck down** by the Supreme Court in *Shreya Singhal v. Union of India* (2015).'],
          ['"Software source code in India is protected by Patent"', 'False — source code is protected by **Copyright** (life + 60 years); computer programmes *per se* are excluded under Sec 3(k) of the Patents Act.'],
          ['"Incognito mode hides your IP from your ISP"', 'False — Incognito only stops local browser history/cookie storage; ISP and Wi-Fi admins still see traffic.'],
          ['"Under DPDP Act 2023, the company collecting data is the Data Principal"', 'False — the **individual** is the **Data Principal**; the organisation collecting/determining purpose is the **Data Fiduciary**.']
        ] },
        { t: 'example', n: '10.1', level: 3, title: 'Applying DPDP Act 2023 roles, children’s data rules and penalty heads', problem: 'An online coaching app (*EduSpark*) collects name, phone number and study analytics from a 15-year-old student in Bihar, stores backups on a third-party cloud service (*CloudVault*), shows behaviourally targeted ads to the 15-year-old without parental consent, and later suffers a data breach due to weak security safeguards. Identify: (a) Data Principal, Data Fiduciary, and Data Processor; (b) Two explicit DPDP Act 2023 violations; (c) The adjudicating body and maximum penalty for failure to maintain reasonable security safeguards.', recognise: 'Student (15) → Data Principal (child < 18); Coaching app → Data Fiduciary; Cloud vendor → Data Processor; Violations → Sec 9 (child consent + targeted ads) & Sec 8(5) (security safeguards); Regulator → DPBI (up to ₹250 crore).', method: 'Map each actor to DPDP Act definitions and check Section 8, Section 9, and the Penalty Schedule.', steps: [
          '(a) **Data Principal** = the 15-year-old student (with parent/guardian acting on their behalf); **Data Fiduciary** = *EduSpark* (determines purpose and means of processing); **Data Processor** = *CloudVault* (processes/stores data on behalf of *EduSpark*).',
          '(b) **Violations:** (1) Collecting a child’s (< 18) data without **verifiable parental consent** and running **behaviourally targeted advertising** on a child (**Section 9**); (2) Failing to take reasonable security safeguards to prevent a personal data breach (**Section 8(5)**).',
          '(c) **Adjudicating body:** **Data Protection Board of India (DPBI)**. Maximum statutory penalty for failure to maintain reasonable security safeguards leading to a breach is **up to ₹250 crore** (and up to **₹200 crore** for violating children’s data obligations).'
        ], answer: '(a) Student = Data Principal, EduSpark = Data Fiduciary, CloudVault = Data Processor; (b) Sec 9 (no parental consent + targeted ads to child) and Sec 8(5) (weak security safeguards); (c) DPBI, penalty up to ₹250 crore for security safeguard failure.', verify: 'Notice that the Data Fiduciary (*EduSpark*) remains legally accountable even though backups sat on a Data Processor (*CloudVault*).' },
        { t: 'example', n: '10.2', level: 3, title: 'Integrated SEC.3 + SEC.4 rapid-fire exam decision drill', problem: 'Solve four rapid exam scenarios: (i) Which proxy sits in front of web servers to terminate TLS and load-balance? (ii) Which IT Act section covers cyber terrorism with up to life imprisonment? (iii) Which open-source licence requires modified distributed software to remain open under the same licence? (iv) What is India’s 24×7 financial cyber fraud helpline number?', recognise: 'Four high-frequency cross-chapter anchors: Reverse proxy, Sec 66F, GNU GPL, 1930.', method: 'Recall each exact term directly from its chapter anchor without overthinking.', steps: [
          '(i) **Reverse Proxy** — sits in front of origin servers for TLS termination, caching, IP hiding and load balancing.',
          '(ii) **Section 66F** of the IT Act (added in 2008) — Cyber terrorism, punishable up to life imprisonment.',
          '(iii) **GNU GPL (Copyleft)** — requires derivative distributed works to be licensed under the same GPL terms.',
          '(iv) **`1930`** — National Cyber Crime Helpline for immediate Golden-Hour reporting of financial fraud (paired with `cybercrime.gov.in`).'
        ], answer: '(i) Reverse Proxy; (ii) Section 66F; (iii) GNU GPL; (iv) `1930`.', verify: 'All four items represent recurring one-mark questions across STET, TRE, KVS and UGC-NET CS papers.' },
        { t: 'callout', kind: 'recognise', title: '10-minute final revision strategy for SEC.3 & SEC.4', text: 'Before the exam, scan five compact tables: (1) **Firewall 5 types + DMZ**; (2) **IDS vs IPS + Confusion Matrix (TP/FP/FN/TN)**; (3) **IT Act Sections 43, 65, 66, 66A–66F, 67–67B, 70B**; (4) **IPR 4 pillars + GPL vs MIT/Apache**; (5) **DPDP Act 2023 roles (Principal vs Fiduciary) + E-waste Lead/Mercury/Cadmium + 20-20-20 rule**.' },
        { t: 'hinglish', text: '**Hinglish recap:** **DPDP Act 2023** Bharat ka naya personal data privacy kanoon hai. Jiska data hai woh **Data Principal** (aap); jo company data collect karti hai woh **Data Fiduciary**; aur jo unke behalf par store/process kare woh **Data Processor**. 18 saal se kam umr ke bachchon ka data bina parental consent lena aur unhe targeted ads dikhana mana hai. **Data Protection Board of India (DPBI)** security failure par **₹250 crore** tak ka jurmana laga sakta hai.' }
      ]
    }
  ],
  summary: {
    points: [
      'Firewalls enforce ordered ACLs top-down (first-match) with an Implicit Deny at the bottom: Packet-filtering (stateless L3/L4), Stateful inspection (L3/L4 + connection state table), Circuit-level (L5), Application-level proxy (L7), and NGFW (L3–L7 DPI + IPS + TLS inspection). A DMZ isolates public servers between external and internal firewalls.',
      'IDS is passive/out-of-band (alerts only); IPS is active/inline (drops/blocks traffic). Signature detection catches known attacks with low FP; anomaly detection can catch zero-days with higher FP. False Negative (missed attack) is the most dangerous detection error.',
      'IPSec operates at Layer 3 using AH (auth only) or ESP (encryption + auth). Transport mode protects only the payload; Tunnel mode encrypts the entire original IP packet inside a new outer IP header (used in site-to-site VPNs). SSL/TLS VPNs run over TCP port 443. Forward proxies serve clients; reverse proxies protect and load-balance servers.',
      'True 2FA/MFA requires two or more *different* factor categories: Knowledge (know), Possession (have), Inherence (are). FIDO2 hardware keys are phishing-resistant; CAPTCHA blocks bots; Zero Trust enforces "Never trust, always verify" and least privilege.',
      'India’s IT Act 2000 (amended 2008) recognises electronic records (Sec 4) and digital signatures (Sec 5), designates CERT-In (Sec 70B), sets civil compensation (Sec 43), and defines criminal offences: Sec 65 (source code), Sec 66 (hacking), 66B (stolen device), 66C (identity theft), 66D (cheating by personation), 66E (privacy), 66F (cyber terrorism, life imprisonment), and 67/67A/67B (obscenity/CSAM). Sec 66A was struck down in Shreya Singhal (2015).',
      'Report cyber crimes in India on cybercrime.gov.in and call 1930 during the Golden Hour for immediate financial fraud fund freezing.',
      'IPR pillars: Copyright (expression & software code, life + 60 yrs in India), Patent (inventions, 20 yrs), Trademark (brand logos/names, 10 yrs renewable), Trade Secret (indefinite while secret). GPL is copyleft; MIT and Apache 2.0 are permissive; Creative Commons covers creative works.',
      'Active footprints are deliberately shared; passive footprints are collected automatically. Third-party cookies track across sites; Incognito mode clears only local browser data, not ISP/network visibility.',
      'E-waste contains Lead (CRTs/solder), Mercury (LCD backlights), and Cadmium (Ni-Cd batteries); managed via 3Rs and India’s E-Waste Management Rules (EPR). Ergonomics prevents CVS (20-20-20 rule), RSI/Carpal Tunnel (neutral wrists), and posture/sleep issues.',
      'DPDP Act 2023 defines Data Principal (individual), Data Fiduciary (purpose/means decider), Data Processor, and Data Protection Board of India (penalties up to ₹250 crore), mandating notice-backed consent and banning targeted ads to children under 18.'
    ],
    terms: [
      ['DMZ (Screened Subnet)', 'Perimeter network between external and internal firewalls hosting public-facing servers (Web, Mail, DNS).'],
      ['Stateful Firewall', 'L3/L4 firewall maintaining a live connection state table so legitimate return traffic passes automatically.'],
      ['IDS vs IPS', 'Passive out-of-band detector (alerts) versus active inline preventer (drops/blocks).'],
      ['False Negative (FN)', 'An actual attack that fails to trigger any IDS/IPS alert — the most dangerous security error.'],
      ['IPSec Tunnel Mode', 'VPN mode encrypting the entire original IP packet (including its header) inside a new outer IP header.'],
      ['Reverse Proxy', 'Server-side intermediary providing TLS termination, caching, load balancing, and backend IP hiding.'],
      ['Zero Trust', 'Security architecture based on "Never trust, always verify", micro-segmentation, and least privilege.'],
      ['CERT-In', 'Indian Computer Emergency Response Team (IT Act Sec 70B), India’s national cyber incident response agency.'],
      ['Copyleft (GPL)', 'Open-source licence condition requiring distributed derivative works to be released under the same open licence.'],
      ['EPR', 'Extended Producer Responsibility — legal duty of electronics producers to collect and recycle e-waste.'],
      ['Data Fiduciary', 'Organisation under DPDP Act 2023 that determines the purpose and means of processing personal data.']
    ],
    mistakes: [
      'Evaluating firewall ACLs by "most specific rule" instead of strict top-down first-match order.',
      'Claiming an IDS blocks attacks automatically (only an inline IPS blocks; IDS only detects and alerts).',
      'Treating Password + PIN or Password + Security Question as 2FA (both are Knowledge factors = 1FA).',
      'Citing Section 66A as active law (it was struck down in Shreya Singhal v. Union of India, 2015).',
      'Assuming software source code in India is patented instead of copyrighted, or confusing Plagiarism (ethical) with Copyright Infringement (legal).',
      'Believing Incognito/Private mode hides your IP address from your ISP or school/office Wi-Fi administrator.',
      'Swapping Data Principal (the individual) with Data Fiduciary (the organisation) under the DPDP Act 2023.'
    ]
  },
  formulaSheet: [
    ['Firewall ACL evaluation order', 'Top-down, first-match; fallback = Implicit DENY ANY'],
    ['IDS/IPS Recall (Detection Rate / TPR)', 'TP / (TP + FN)'],
    ['IDS/IPS Precision', 'TP / (TP + FP)'],
    ['IDS/IPS False Positive Rate (FPR)', 'FP / (FP + TN)'],
    ['Password search space (brute force)', 'N^{L}  (N = alphabet size, L = length)'],
    ['True MFA requirement', 'At least 2 DISTINCT categories from {Knowledge, Possession, Inherence}'],
    ['Eye-strain prevention (CVS)', '20-20-20 rule: every 20 min, look 20 ft away for 20 sec'],
    ['India Cyber Crime Reporting', 'Portal: cybercrime.gov.in | Financial Fraud Helpline: 1930']
  ],
  exam: {
    focus: [
      'Distinguishing the 5 firewall types (stateless, stateful, circuit-level, application proxy, NGFW), DMZ placement, and tracing top-down ACL rules.',
      'IDS vs IPS deployment, signature vs anomaly zero-day capability, NIDS vs HIDS, and calculating Precision/Recall/FPR from TP/FP/FN/TN.',
      'IPSec AH vs ESP, Transport vs Tunnel mode, Forward vs Reverse proxy, and true 2FA/MFA factor combinations.',
      'Exact IT Act 2000/2008 section numbers (43, 65, 66, 66A struck down, 66B–66F, 67–67B, 70B) and India’s reporting portal (cybercrime.gov.in) and helpline (1930).',
      'Copyright vs Patent vs Trademark vs Trade Secret, GPL copyleft vs MIT/Apache permissive licences, e-waste heavy metals (Pb, Hg, Cd), EPR, 20-20-20 rule, and DPDP Act 2023 roles & penalties.'
    ],
    note: 'No official STET/TRE PYQ texts are included because verified papers with official keys are not in the repository; all practice items below are AI-generated (labelled).'
  },
  sources: [
    { label: 'William Stallings, Cryptography and Network Security: Principles and Practice, 7th/8th ed.' },
    { label: 'Behrouz A. Forouzan, Data Communications and Networking, 5th ed. (Security chapters)' },
    { label: 'NCERT Class 12 Computer Science & Informatics Practices — Societal Impacts, Cyber Safety & Security units' },
    { label: 'Government of India — Information Technology Act, 2000 (as amended in 2008), E-Waste (Management) Rules, 2022, and Digital Personal Data Protection (DPDP) Act, 2023' }
  ],
  practice: [
    { id: 'p1', type: 'mcq', difficulty: 'E', q: 'Which firewall type inspects each packet independently using only Layer-3/4 headers without remembering active connections?', options: ['Stateless packet-filtering firewall', 'Stateful inspection firewall', 'Application-level gateway', 'Next-Generation Firewall'], answer: 0, explain: 'A stateless packet-filtering firewall checks each packet’s 5-tuple (IPs, ports, protocol) in isolation without maintaining a connection state table.', label: 'AI-generated practice' },
    { id: 'p2', type: 'mcq', difficulty: 'E', q: 'An application-level gateway (proxy firewall) primarily operates at which OSI layer?', options: ['Layer 2 (Data Link)', 'Layer 3 (Network)', 'Layer 5 (Session)', 'Layer 7 (Application)'], answer: 3, explain: 'An application-level gateway inspects protocol payloads such as HTTP, SMTP and FTP at OSI Layer 7.', label: 'AI-generated practice' },
    { id: 'p3', type: 'mcq', difficulty: 'M', q: 'A circuit-level gateway (such as a SOCKS proxy) primarily validates connections at which OSI layer?', options: ['Layer 1 (Physical)', 'Layer 3 (Network)', 'Layer 5 (Session)', 'Layer 7 (Application)'], answer: 2, explain: 'Circuit-level gateways operate at the OSI Session layer (Layer 5), validating TCP handshakes without inspecting application payloads.', label: 'AI-generated practice' },
    { id: 'p4', type: 'mcq', difficulty: 'E', q: 'What is the primary purpose of a DMZ (Demilitarised Zone) in enterprise network architecture?', options: ['To speed up internal LAN switching', 'To host public-facing servers isolated from the trusted internal LAN', 'To replace all encryption on the Internet', 'To store employee passwords in plaintext'], answer: 1, explain: 'A DMZ places public servers (web, mail, DNS) in a perimeter buffer zone so compromising them does not expose the internal LAN.', label: 'AI-generated practice' },
    { id: 'p5', type: 'mcq', difficulty: 'M', q: 'A firewall ACL has Rule 1: `ALLOW TCP ANY → ANY:443` and Rule 2: `DENY TCP 203.0.113.9 → ANY:443`. What happens to an HTTPS packet from `203.0.113.9`?', options: ['Denied by Rule 2 because Rule 2 is more specific', 'Allowed by Rule 1 due to top-down first-match evaluation', 'Dropped by Implicit Deny', 'Sent to a circuit-level gateway'], answer: 1, explain: 'Firewalls evaluate ACL rules strictly top-down and stop at the first match; broad Rule 1 shadows specific Rule 2.', label: 'AI-generated practice' },
    { id: 'p6', type: 'mcq', difficulty: 'E', q: 'What happens to a packet that does not match any explicit rule in a standard firewall ACL?', options: ['It is allowed by default', 'It is dropped by the Implicit Deny rule', 'It is routed to the DMZ automatically', 'It is encrypted by IPSec'], answer: 1, explain: 'Every standard firewall ACL ends with an Implicit Deny All rule that drops unmatched traffic.', label: 'AI-generated practice' },
    { id: 'p7', type: 'mcq', difficulty: 'E', q: 'How does an Intrusion Prevention System (IPS) differ fundamentally from an Intrusion Detection System (IDS)?', options: ['IDS is inline and drops packets; IPS is passive', 'IPS sits inline and actively blocks attacks; IDS is passive and only alerts', 'IDS works only on Linux; IPS works only on Windows', 'IPS cannot use signatures'], answer: 1, explain: 'An IDS receives mirrored traffic out-of-band and raises alerts; an IPS sits inline in the traffic path and actively drops/blocks malicious packets.', label: 'AI-generated practice' },
    { id: 'p8', type: 'mcq', difficulty: 'M', q: 'Which detection method can identify a brand-new zero-day attack without an existing pattern database, at the cost of higher false positives?', options: ['Signature-based detection', 'Anomaly-based detection', 'Stateless packet filtering', 'MAC address filtering'], answer: 1, explain: 'Anomaly-based detection flags deviations from normal baseline behaviour, enabling zero-day detection but generating more false positives.', label: 'AI-generated practice' },
    { id: 'p9', type: 'mcq', difficulty: 'M', q: 'In IDS/IPS evaluation, which error represents an actual attack slipping past undetected and is therefore the most dangerous?', options: ['True Positive (TP)', 'True Negative (TN)', 'False Positive (FP)', 'False Negative (FN)'], answer: 3, explain: 'A False Negative occurs when real malicious traffic produces no alert, allowing a breach to go unnoticed.', label: 'AI-generated practice' },
    { id: 'p10', type: 'mcq', difficulty: 'H', q: 'An NIDS records `TP = 90`, `FN = 10`, `FP = 30`, and `TN = 870`. What are its Recall (Detection Rate) and Precision?', options: ['Recall = 90 %, Precision = 75 %', 'Recall = 75 %, Precision = 90 %', 'Recall = 90 %, Precision = 90 %', 'Recall = 96.7 %, Precision = 75 %'], answer: 0, explain: 'Recall = TP/(TP+FN) = 90/100 = 90 %. Precision = TP/(TP+FP) = 90/120 = 75 %.', label: 'AI-generated practice' },
    { id: 'p11', type: 'mcq', difficulty: 'M', q: 'Why can a Host-based IDS (HIDS) inspect encrypted HTTPS traffic more easily than a Network-based IDS (NIDS)?', options: ['HIDS breaks AES-256 encryption', 'HIDS runs on the endpoint where traffic is already decrypted', 'NIDS cannot read TCP headers', 'HIDS operates at the Physical layer'], answer: 1, explain: 'A HIDS runs as an agent on the destination host, where the OS/application has already decrypted the TLS payload.', label: 'AI-generated practice' },
    { id: 'p12', type: 'mcq', difficulty: 'M', q: 'In IPSec, which mode encrypts the entire original IP packet (including the original IP header) and encapsulates it inside a new outer IP header?', options: ['Transport mode', 'Tunnel mode', 'Promiscuous mode', 'Cut-through mode'], answer: 1, explain: 'IPSec Tunnel mode encrypts the entire original IP packet and adds a new outer IP header, hiding internal IPs in site-to-site VPNs.', label: 'AI-generated practice' },
    { id: 'p13', type: 'mcq', difficulty: 'M', q: 'Which IPSec protocol provides confidentiality (encryption) in addition to integrity and authentication?', options: ['AH (Authentication Header)', 'ESP (Encapsulating Security Payload)', 'ARP (Address Resolution Protocol)', 'ICMP'], answer: 1, explain: 'AH provides authentication and integrity only (no encryption); ESP provides encryption (confidentiality) as well as authentication/integrity.', label: 'AI-generated practice' },
    { id: 'p14', type: 'mcq', difficulty: 'E', q: 'Which type of proxy sits in front of backend web servers to hide their IP addresses, terminate TLS, and balance incoming client load?', options: ['Forward proxy', 'Reverse proxy', 'Circuit-level gateway', 'Transparent client proxy'], answer: 1, explain: 'A reverse proxy acts on behalf of origin servers, handling TLS termination, caching, DDoS buffering, and load balancing.', label: 'AI-generated practice' },
    { id: 'p15', type: 'mcq', difficulty: 'E', q: 'Which of the following combinations represents TRUE Two-Factor Authentication (2FA)?', options: ['Password + 4-digit PIN', 'Password + Mother’s maiden name', 'ATM Card + 4-digit PIN', 'Two different passwords entered on two screens'], answer: 2, explain: 'ATM Card (Possession — something you have) + PIN (Knowledge — something you know) combines two distinct factor categories.', label: 'AI-generated practice' },
    { id: 'p16', type: 'mcq', difficulty: 'M', q: 'Which MFA method is most resistant to real-time phishing websites and SIM-swapping attacks?', options: ['SMS OTP', 'Email OTP', 'FIDO2 / WebAuthn hardware security key', 'Static security questions'], answer: 2, explain: 'FIDO2/WebAuthn hardware keys cryptographically bind authentication to the exact domain origin, defeating phishing and SIM swaps.', label: 'AI-generated practice' },
    { id: 'p17', type: 'mcq', difficulty: 'E', q: 'What does CAPTCHA stand for, and what is its primary purpose?', options: ['Central Automated Password Check — encrypting passwords', 'Completely Automated Public Turing test to tell Computers and Humans Apart — blocking automated bots', 'Cryptographic Access Protocol for Trusted Hosts — securing VPNs', 'Cyber Attack Prevention Tool — replacing firewalls'], answer: 1, explain: 'CAPTCHA distinguishes human users from automated bots to stop spam, scraping, and brute-force credential stuffing.', label: 'AI-generated practice' },
    { id: 'p18', type: 'mcq', difficulty: 'M', q: 'Which core principle defines Zero Trust network architecture?', options: ['Trust all traffic originating inside the corporate LAN', 'Never trust, always verify — regardless of network location', 'Disable firewalls and rely only on antivirus', 'Use a single shared administrator account'], answer: 1, explain: 'Zero Trust eliminates implicit LAN trust, verifying identity, device health, and least-privilege access on every request.', label: 'AI-generated practice' },
    { id: 'p19', type: 'mcq', difficulty: 'E', q: 'Which section of India’s IT Act 2000 was struck down as unconstitutional by the Supreme Court in *Shreya Singhal v. Union of India* (2015)?', options: ['Section 43', 'Section 65', 'Section 66A', 'Section 66F'], answer: 2, explain: 'Section 66A (offensive messages) was struck down in 2015 for violating Article 19(1)(a) freedom of speech and expression.', label: 'AI-generated practice' },
    { id: 'p20', type: 'mcq', difficulty: 'M', q: 'Under India’s IT Act 2000/2008, tampering with computer source documents (concealing, destroying or altering legally required source code) is punishable under:', options: ['Section 43', 'Section 65', 'Section 66C', 'Section 67'], answer: 1, explain: 'Section 65 specifically covers tampering with computer source documents (up to 3 years imprisonment and/or ₹2 lakh fine).', label: 'AI-generated practice' },
    { id: 'p21', type: 'mcq', difficulty: 'M', q: 'Under the IT (Amendment) Act 2008, Identity Theft (fraudulent use of another person’s password or electronic signature) is covered by:', options: ['Section 66B', 'Section 66C', 'Section 66E', 'Section 66F'], answer: 1, explain: 'Section 66C punishes identity theft; 66B is stolen computer resource, 66D is cheating by personation, 66E is privacy violation, 66F is cyber terrorism.', label: 'AI-generated practice' },
    { id: 'p22', type: 'mcq', difficulty: 'M', q: 'Which section of the IT Act 2000/2008 deals with Cyber Terrorism and carries a maximum penalty extending up to life imprisonment?', options: ['Section 66', 'Section 66D', 'Section 66F', 'Section 67B'], answer: 2, explain: 'Section 66F defines cyber terrorism (including attacks on Critical Information Infrastructure) with punishment extending to life imprisonment.', label: 'AI-generated practice' },
    { id: 'p23', type: 'mcq', difficulty: 'E', q: 'Which national agency designated under Section 70B of the IT Act serves as India’s nodal body for cyber security incident response?', options: ['TRAI', 'CERT-In', 'SEBI', 'UIDAI'], answer: 1, explain: 'CERT-In (Indian Computer Emergency Response Team) under MeitY is India’s national cyber incident response agency (Sec 70B).', label: 'AI-generated practice' },
    { id: 'p24', type: 'mcq', difficulty: 'H', q: 'What is the key legal distinction between Section 43 and Section 66 of India’s IT Act 2000/2008?', options: ['Section 43 applies only to mobile phones; Section 66 applies to laptops', 'Section 43 imposes civil compensation liability; Section 66 adds criminal punishment when a Sec 43 act is done dishonestly or fraudulently', 'Section 43 was repealed; Section 66 is civil', 'Section 43 covers copyright; Section 66 covers patents'], answer: 1, explain: 'Section 43 provides civil penalty by way of compensation; doing those same acts dishonestly or fraudulently triggers criminal liability under Section 66.', label: 'AI-generated practice' },
    { id: 'p25', type: 'mcq', difficulty: 'E', q: 'Which toll-free national helpline number should an Indian citizen call immediately during the "Golden Hour" after an online UPI/banking fraud?', options: ['100', '1098', '1930', '181'], answer: 2, explain: 'Helpline 1930 (operated by I4C, MHA) enables immediate Golden-Hour freezing of defrauded funds, alongside reporting on cybercrime.gov.in.', label: 'AI-generated practice' },
    { id: 'p26', type: 'mcq', difficulty: 'E', q: 'In India, original software source code is primarily protected under which Intellectual Property Right?', options: ['Trademark', 'Copyright', 'Industrial Design', 'Geographical Indication'], answer: 1, explain: 'Software source code is protected as a literary work under the Indian Copyright Act (life + 60 years); computer programmes per se are excluded from patents under Sec 3(k).', label: 'AI-generated practice' },
    { id: 'p27', type: 'mcq', difficulty: 'M', q: 'How long is a Patent valid in India from its date of filing?', options: ['10 years', '20 years', '60 years', 'Life of inventor + 60 years'], answer: 1, explain: 'Under the Indian Patents Act 1970, a patent lasts 20 years from the filing date (Copyright is life + 60 years; Trademark is 10 years renewable).', label: 'AI-generated practice' },
    { id: 'p28', type: 'mcq', difficulty: 'M', q: 'Which open-source licence is a strong "copyleft" licence requiring distributed derivative works to be released under the same open licence?', options: ['MIT Licence', 'BSD Licence', 'GNU General Public Licence (GPL)', 'Apache 2.0 Licence'], answer: 2, explain: 'GNU GPL enforces copyleft (Share-Alike for code); MIT, BSD and Apache 2.0 are permissive licences.', label: 'AI-generated practice' },
    { id: 'p29', type: 'mcq', difficulty: 'E', q: 'A website automatically logging your IP address, device type, and browsing path without you submitting any form creates a:', options: ['Active digital footprint', 'Passive digital footprint', 'Digital signature', 'Firewall ACL'], answer: 1, explain: 'Data collected automatically in the background without deliberate user posting forms a passive digital footprint.', label: 'AI-generated practice' },
    { id: 'p30', type: 'mcq', difficulty: 'M', q: 'Which statement about browser Incognito / Private Browsing mode is TRUE?', options: ['It encrypts all traffic through a VPN server', 'It hides your IP address from your ISP and college Wi-Fi admin', 'It prevents your browser from saving local history and cookies after closing the session', 'It blocks all malware downloads automatically'], answer: 2, explain: 'Incognito stops local storage of history/cookies on your device, but your ISP, local network admin, and visited sites still see your traffic.', label: 'AI-generated practice' },
    { id: 'p31', type: 'mcq', difficulty: 'E', q: 'In online netiquette, writing an entire email or chat message in ALL CAPITAL LETTERS is considered:', options: ['Polite emphasis', 'Shouting / rude behaviour', 'Encrypted text', 'Mandatory for official emails'], answer: 1, explain: 'Typing in ALL CAPS is universally interpreted as shouting in online communication.', label: 'AI-generated practice' },
    { id: 'p32', type: 'mcq', difficulty: 'E', q: 'Which toxic heavy metal found in old CRT monitor glass and PCB solder damages the human central nervous system and kidneys?', options: ['Lead (Pb)', 'Sodium (Na)', 'Calcium (Ca)', 'Nitrogen (N)'], answer: 0, explain: 'Lead (Pb) is abundant in CRT funnel glass and tin-lead circuit-board solder and causes severe neurotoxicity and kidney damage.', label: 'AI-generated practice' },
    { id: 'p33', type: 'mcq', difficulty: 'M', q: 'Under India’s E-Waste (Management) Rules, what does EPR stand for?', options: ['Electronic Packet Routing', 'Extended Producer Responsibility', 'Emergency Power Recovery', 'Encrypted Privacy Regulation'], answer: 1, explain: 'Extended Producer Responsibility (EPR) legally obligates electronics producers/importers to collect and safely recycle e-waste.', label: 'AI-generated practice' },
    { id: 'p34', type: 'mcq', difficulty: 'E', q: 'The 20-20-20 ergonomic rule (every 20 minutes, look 20 feet away for 20 seconds) is specifically recommended to prevent:', options: ['Carpal Tunnel Syndrome', 'Computer Vision Syndrome (digital eye strain)', 'SQL Injection', 'Hearing loss'], answer: 1, explain: 'Looking 20 feet away for 20 seconds every 20 minutes relaxes eye focusing muscles and prevents Computer Vision Syndrome (CVS).', label: 'AI-generated practice' },
    { id: 'p35', type: 'mcq', difficulty: 'M', q: 'Under India’s Digital Personal Data Protection (DPDP) Act 2023, the organisation that determines the purpose and means of processing personal data is called the:', options: ['Data Principal', 'Data Fiduciary', 'Data Subject', 'Certifying Authority'], answer: 1, explain: 'Under the DPDP Act 2023, the individual is the Data Principal, the entity determining purpose/means is the Data Fiduciary, and a vendor acting for it is a Data Processor.', label: 'AI-generated practice' },
    { id: 'p36', type: 'mcq', difficulty: 'H', q: 'Under India’s DPDP Act 2023, what is the maximum statutory penalty the Data Protection Board of India can impose for failing to maintain reasonable security safeguards to prevent a personal data breach?', options: ['₹5 lakh', '₹50 crore', '₹250 crore', '₹1,000 crore'], answer: 2, explain: 'The Schedule to the DPDP Act 2023 sets a maximum penalty of up to ₹250 crore for failing to take reasonable security safeguards to prevent a personal data breach.', label: 'AI-generated practice' }
  ],
  flashcards: [
    { q: 'How does a firewall evaluate rules in an ACL?', a: 'Strictly top-down, first-match, with an Implicit Deny All at the bottom.' },
    { q: 'Key difference between Stateless and Stateful firewalls?', a: 'Stateless checks each packet’s L3/L4 headers alone; Stateful maintains a live connection state table to allow legitimate return traffic automatically.' },
    { q: 'OSI layer of Circuit-level vs Application-level firewalls?', a: 'Circuit-level gateway = Layer 5 (Session); Application-level (proxy) firewall = Layer 7 (Application).' },
    { q: 'Purpose of a DMZ (Demilitarised Zone)?', a: 'Isolates public-facing servers (Web, Mail, DNS) between external and internal firewalls so a breach in the DMZ does not expose the internal LAN.' },
    { q: 'Core operational difference between IDS and IPS?', a: 'IDS is passive/out-of-band (detects and alerts only); IPS is active/inline (blocks and drops malicious packets).' },
    { q: 'Signature-based vs Anomaly-based IDS on zero-day attacks?', a: 'Signature-based misses zero-days (low FP); Anomaly-based can detect zero-days by flagging baseline deviations (higher FP).' },
    { q: 'Which IDS error is more dangerous: False Positive or False Negative?', a: 'False Negative (FN) — a real attack goes completely undetected.' },
    { q: 'IPSec Transport mode vs Tunnel mode?', a: 'Transport encrypts only the IP payload (original IP header visible); Tunnel encrypts the entire original IP packet inside a new outer IP header.' },
    { q: 'Forward Proxy vs Reverse Proxy?', a: 'Forward proxy acts for clients (filtering, caching, hiding client IP); Reverse proxy acts for servers (load balancing, TLS termination, hiding server IPs).' },
    { q: 'Three authentication factors & rule for true 2FA?', a: 'Knowledge (know), Possession (have), Inherence (are). True 2FA requires two DIFFERENT categories.' },
    { q: 'Zero Trust core motto?', a: '"Never trust, always verify" — authenticate and authorise every request with least privilege, even inside the office LAN.' },
    { q: 'IT Act Sections 65, 66C, 66D, 66E, 66F?', a: '65 = Source code tampering; 66C = Identity theft; 66D = Cheating by personation; 66E = Privacy violation; 66F = Cyber terrorism (up to life imprisonment).' },
    { q: 'Status of IT Act Section 66A?', a: 'Struck down as unconstitutional by the Supreme Court in Shreya Singhal v. Union of India (2015) for violating Article 19(1)(a).' },
    { q: 'India’s cyber crime portal and Golden-Hour financial fraud helpline?', a: 'Portal: cybercrime.gov.in; 24×7 financial fraud helpline: 1930 (run by I4C, MHA).' },
    { q: 'Copyright vs Patent duration in India?', a: 'Copyright (books, software code) = life of author + 60 years; Patent (inventions) = 20 years from filing.' },
    { q: 'GPL (Copyleft) vs MIT/Apache (Permissive)?', a: 'GPL requires distributed modified code to stay open under GPL; MIT/Apache allow reuse even in closed-source commercial software.' },
    { q: 'Three toxic heavy metals in e-waste and India’s EPR rule?', a: 'Lead (CRTs/solder), Mercury (LCD backlights), Cadmium (Ni-Cd batteries). EPR = Extended Producer Responsibility.' },
    { q: 'Data Principal vs Data Fiduciary under India’s DPDP Act 2023?', a: 'Data Principal = the individual whose data is collected; Data Fiduciary = the organisation deciding the purpose and means of processing.' }
  ]
});
})();
