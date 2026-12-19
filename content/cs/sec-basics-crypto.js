/* FULL CHAPTER — Cyber Security Basics, Threats and Cryptography: CIA triad, AAA framework, authentication factors
   and non-repudiation; malware taxonomy (virus, worm, Trojan horse, ransomware, spyware, adware, rootkit, keylogger,
   botnet) with comparison tables and real-world incidents; passive vs active attacks (sniffing, phishing, spear
   phishing, vishing, smishing, IP/MAC/DNS/email spoofing, MITM, DoS, DDoS, brute force, dictionary attacks); web and
   application attacks (SQL injection with parameterised-query defence, stored/reflected/DOM XSS, CSRF, session
   hijacking); cryptography fundamentals (plaintext, ciphertext, key, Kerckhoffs's principle, substitution ciphers
   including Caesar, monoalphabetic and Vigenère, and transposition ciphers); symmetric-key cryptography (stream vs
   block ciphers, Feistel structure, DES, 3DES, AES); asymmetric-key cryptography (key pairs, symmetric vs asymmetric
   comparison, Diffie–Hellman key exchange, RSA key generation, encryption and decryption with multiple small-prime
   worked numericals); cryptographic hash functions (pre-image, second pre-image, collision resistance, avalanche
   effect, MD5, SHA-1, SHA-256, SHA-3, HMAC, password salting); digital signatures, X.509 digital certificates and
   PKI (CA, RA, CRL, OCSP, Indian CCA under IT Act 2000); transport security (SSL vs TLS handshake, HTTPS on port 443,
   hybrid encryption); exam facts, common traps and revision strategy. Covers syllabus chapters SEC.1 and SEC.2
   (STET Paper II and BPSC TRE Computer Science).
   Written for Bihar Exam Academy 2027 (original explanations). All numerical worked examples and practice questions
   are verified programmatically. Practice questions are AI-generated (labelled). */
(function () {
var S = 'font-family:var(--sans)';
function t(x, y, s, o) { o = o || {}; return '<text x="' + x + '" y="' + y + '" font-size="' + (o.size || 13) + '"' + (o.anchor ? ' text-anchor="' + o.anchor + '"' : '') + (o.bold ? ' font-weight="700"' : '') + (o.mono ? ' font-family="var(--mono)"' : '') + ' fill="' + (o.fill || 'var(--ink)') + '">' + s + '</text>'; }
function rect(x, y, w, h, fill, rx, stroke) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (rx == null ? 4 : rx) + '" fill="' + fill + '" stroke="' + (stroke || 'var(--line)') + '"/>'; }
function line(x1, y1, x2, y2, col, w, dash) { return '<path d="M' + x1 + ',' + y1 + ' L' + x2 + ',' + y2 + '" stroke="' + (col || 'var(--ink2)') + '" stroke-width="' + (w || 1.4) + '" fill="none"' + (dash ? ' stroke-dasharray="5 4"' : '') + '/>'; }
function circ(cx, cy, r, fill, stroke) { return '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="' + (fill || 'var(--surface)') + '" stroke="' + (stroke || 'var(--ink2)') + '" stroke-width="1.6"/>'; }
function head(x1, y1, x2, y2, col) { var a = Math.atan2(y2 - y1, x2 - x1), h = 7; return '<path d="M' + x2 + ',' + y2 + ' L' + (x2 - h * Math.cos(a - 0.4)).toFixed(1) + ',' + (y2 - h * Math.sin(a - 0.4)).toFixed(1) + ' L' + (x2 - h * Math.cos(a + 0.4)).toFixed(1) + ',' + (y2 - h * Math.sin(a + 0.4)).toFixed(1) + ' Z" fill="' + (col || 'var(--ink2)') + '"/>'; }
function arrow(x1, y1, x2, y2, col, dash) { return line(x1, y1, x2, y2, col, col ? 2 : 1.4, dash) + head(x1, y1, x2, y2, col); }
var HI = 'var(--accent-soft, #fde8c8)', DIM = 'var(--surface2, #eef0f3)', OK = 'var(--ok-soft, #d8f0dc)', ACC = 'var(--accent, #c2410c)';

var ciaAaaSvg = (function () {
  var o = '<svg viewBox="0 0 680 265" role="img" aria-label="Left: the CIA triad triangle connecting Confidentiality, Integrity and Availability around Data. Right: the AAA access control pipeline from Authentication to Authorisation to Accounting, supported by Non-repudiation." style="' + S + ';max-width:680px;width:100%">';
  o += rect(10, 10, 315, 245, 'var(--surface)', 8);
  o += t(167, 32, 'CIA Triad (Core Security Goals)', { anchor: 'middle', size: 13, bold: true });
  o += line(167, 68, 72, 206, ACC, 2) + line(167, 68, 262, 206, ACC, 2) + line(72, 206, 262, 206, ACC, 2);
  o += circ(167, 156, 30, DIM, ACC) + t(167, 160, 'DATA', { anchor: 'middle', size: 11, bold: true });
  o += rect(92, 46, 150, 36, HI, 6, ACC) + t(167, 62, 'Confidentiality', { anchor: 'middle', size: 12, bold: true }) + t(167, 76, 'Encryption, ACLs', { anchor: 'middle', size: 10, fill: 'var(--ink2)' });
  o += rect(20, 196, 132, 42, OK, 6, ACC) + t(86, 214, 'Integrity', { anchor: 'middle', size: 12, bold: true }) + t(86, 229, 'Hashes, Signatures', { anchor: 'middle', size: 10, fill: 'var(--ink2)' });
  o += rect(182, 196, 132, 42, DIM, 6, ACC) + t(248, 214, 'Availability', { anchor: 'middle', size: 12, bold: true }) + t(248, 229, 'Backups, Anti-DDoS', { anchor: 'middle', size: 10, fill: 'var(--ink2)' });
  o += rect(340, 10, 330, 245, 'var(--surface)', 8);
  o += t(505, 32, 'AAA Framework & Non-Repudiation', { anchor: 'middle', size: 13, bold: true });
  var steps = [
    ['1. Authentication', 'Who are you? (Password, OTP, Biometrics)', HI],
    ['2. Authorisation', 'What may you do? (Roles, Read/Write ACL)', OK],
    ['3. Accounting', 'What did you do? (Audit logs, Timestamps)', DIM],
    ['+ Non-Repudiation', 'Cannot deny action (Digital Signatures)', HI]
  ];
  steps.forEach(function (st, i) {
    var y = 48 + i * 50;
    o += rect(362, y, 286, 38, st[2], 6);
    o += t(374, y + 16, st[0], { size: 12, bold: true });
    o += t(374, y + 31, st[1], { size: 10, fill: 'var(--ink2)' });
    if (i < 3) o += arrow(505, y + 38, 505, y + 48, ACC);
  });
  return o + '</svg>';
})();

var attackFlowSvg = (function () {
  var o = '<svg viewBox="0 0 680 250" role="img" aria-label="Comparison of a passive sniffing attack, where an eavesdropper silently copies traffic without modifying it, and an active Man-in-the-Middle attack, where an attacker intercepts and alters messages between Alice and Bob." style="' + S + ';max-width:680px;width:100%">';
  // Passive panel
  o += rect(10, 12, 320, 226, 'var(--surface)', 8);
  o += t(170, 34, 'Passive Attack (Sniffing / Eavesdropping)', { anchor: 'middle', size: 12, bold: true });
  o += rect(28, 76, 82, 40, OK, 6) + t(69, 100, 'Alice', { anchor: 'middle', bold: true });
  o += rect(230, 76, 82, 40, OK, 6) + t(271, 100, 'Bob', { anchor: 'middle', bold: true });
  o += arrow(110, 96, 230, 96, ACC);
  o += t(170, 88, 'Plaintext M', { anchor: 'middle', size: 11, fill: 'var(--ink2)' });
  o += arrow(170, 96, 170, 152, 'var(--ink2)', true);
  o += rect(108, 152, 124, 40, DIM, 6, ACC) + t(170, 170, 'Eve (Sniffer)', { anchor: 'middle', size: 11, bold: true }) + t(170, 184, 'Reads copy only', { anchor: 'middle', size: 10, fill: 'var(--ink2)' });
  o += t(170, 218, 'Violates: Confidentiality (Hard to detect)', { anchor: 'middle', size: 11, fill: ACC, bold: true });
  // Active MITM panel
  o += rect(350, 12, 320, 226, 'var(--surface)', 8);
  o += t(510, 34, 'Active Attack (Man-in-the-Middle)', { anchor: 'middle', size: 12, bold: true });
  o += rect(366, 76, 74, 40, OK, 6) + t(403, 100, 'Alice', { anchor: 'middle', bold: true });
  o += rect(468, 76, 84, 40, HI, 6, ACC) + t(510, 95, 'Mallory', { anchor: 'middle', size: 11, bold: true }) + t(510, 109, '(MITM)', { anchor: 'middle', size: 10, fill: ACC });
  o += rect(580, 76, 74, 40, OK, 6) + t(617, 100, 'Bob', { anchor: 'middle', bold: true });
  o += arrow(440, 96, 468, 96, ACC);
  o += arrow(552, 96, 580, 96, ACC);
  o += t(454, 70, 'M', { anchor: 'middle', size: 11, bold: true });
  o += t(566, 70, "M'", { anchor: 'middle', size: 11, bold: true, fill: ACC });
  o += rect(394, 142, 232, 46, DIM, 6) + t(510, 161, 'Intercepts, alters M -> M\', injects', { anchor: 'middle', size: 11 }) + t(510, 177, 'Both endpoints think link is direct', { anchor: 'middle', size: 10, fill: 'var(--ink2)' });
  o += t(510, 218, 'Violates: Integrity & Availability', { anchor: 'middle', size: 11, fill: ACC, bold: true });
  return o + '</svg>';
})();

var feistelSvg = (function () {
  var o = '<svg viewBox="0 0 680 255" role="img" aria-label="One round of a Feistel cipher as used in DES: a 64-bit block splits into 32-bit L(i-1) and R(i-1). R(i-1) enters the round function F with subkey Ki, the output is XORed with L(i-1) to form Ri, and R(i-1) becomes Li." style="' + S + ';max-width:680px;width:100%">';
  o += rect(10, 10, 660, 235, 'var(--surface)', 8);
  o += t(340, 32, 'Feistel Network — Single Round Structure (DES: 16 rounds, 64-bit block)', { anchor: 'middle', size: 13, bold: true });
  o += rect(110, 48, 120, 32, DIM, 5) + t(170, 68, 'L(i-1)  [32 bits]', { anchor: 'middle', size: 11, bold: true });
  o += rect(310, 48, 120, 32, HI, 5) + t(370, 68, 'R(i-1)  [32 bits]', { anchor: 'middle', size: 11, bold: true });
  // Vertical paths
  o += arrow(170, 80, 170, 126, 'var(--ink2)');
  o += circ(170, 138, 12, OK, ACC) + t(170, 143, '⊕', { anchor: 'middle', size: 15, bold: true, fill: ACC });
  o += line(370, 80, 370, 168, ACC, 1.8);
  // Tap to F function
  o += arrow(370, 114, 310, 114, ACC);
  o += rect(226, 98, 84, 34, HI, 6, ACC) + t(268, 119, 'F(R, K_i)', { anchor: 'middle', size: 11, bold: true });
  o += arrow(226, 138, 182, 138, ACC);
  o += line(226, 115, 226, 138, ACC, 1.8);
  // Subkey input
  o += rect(490, 98, 146, 34, OK, 6) + t(563, 119, 'Round Subkey K_i (48 b)', { anchor: 'middle', size: 10, bold: true });
  o += arrow(490, 115, 310, 115, 'var(--ink2)', true);
  // Swap cross
  o += arrow(170, 150, 370, 198, ACC);
  o += arrow(370, 168, 170, 198, 'var(--ink2)');
  o += rect(110, 198, 120, 32, HI, 5) + t(170, 218, 'L_i = R(i-1)', { anchor: 'middle', size: 11, bold: true });
  o += rect(310, 198, 120, 32, OK, 5) + t(370, 218, 'R_i = L(i-1) ⊕ F', { anchor: 'middle', size: 11, bold: true });
  o += rect(472, 154, 180, 74, DIM, 6);
  o += t(562, 174, 'Key Property:', { anchor: 'middle', size: 11, bold: true, fill: ACC });
  o += t(562, 192, 'Decryption uses the', { anchor: 'middle', size: 10 });
  o += t(562, 206, 'exact same circuit with', { anchor: 'middle', size: 10 });
  o += t(562, 220, 'subkeys K16 → K1.', { anchor: 'middle', size: 10, bold: true });
  return o + '</svg>';
})();

var symAsymSvg = (function () {
  var o = '<svg viewBox="0 0 680 250" role="img" aria-label="Symmetric encryption uses one shared secret key for both encryption and decryption, whereas asymmetric encryption uses the receiver public key to encrypt and the receiver private key to decrypt." style="' + S + ';max-width:680px;width:100%">';
  // Top row: Symmetric
  o += rect(10, 10, 660, 108, 'var(--surface)', 8);
  o += t(24, 30, 'Symmetric-Key (Secret-Key): Same Key K at Both Ends  [DES, 3DES, AES]', { size: 12, bold: true });
  o += rect(24, 52, 88, 38, DIM, 5) + t(68, 75, 'Plaintext P', { anchor: 'middle', size: 11, bold: true });
  o += arrow(112, 71, 150, 71, ACC);
  o += rect(150, 48, 106, 46, HI, 6, ACC) + t(203, 68, 'Encrypt E_K', { anchor: 'middle', size: 11, bold: true }) + t(203, 84, 'Secret Key K', { anchor: 'middle', size: 10, fill: ACC });
  o += arrow(256, 71, 294, 71, ACC);
  o += rect(294, 52, 96, 38, DIM, 5) + t(342, 75, 'Ciphertext C', { anchor: 'middle', size: 11, bold: true });
  o += arrow(390, 71, 428, 71, ACC);
  o += rect(428, 48, 106, 46, HI, 6, ACC) + t(481, 68, 'Decrypt D_K', { anchor: 'middle', size: 11, bold: true }) + t(481, 84, 'Same Key K', { anchor: 'middle', size: 10, fill: ACC });
  o += arrow(534, 71, 568, 71, ACC);
  o += rect(568, 52, 88, 38, OK, 5) + t(612, 75, 'Plaintext P', { anchor: 'middle', size: 11, bold: true });
  // Bottom row: Asymmetric
  o += rect(10, 130, 660, 110, 'var(--surface)', 8);
  o += t(24, 150, 'Asymmetric-Key (Public-Key): Key Pair (PU_B, PR_B)  [RSA, ECC]', { size: 12, bold: true });
  o += rect(24, 174, 88, 38, DIM, 5) + t(68, 197, 'Plaintext P', { anchor: 'middle', size: 11, bold: true });
  o += arrow(112, 193, 150, 193, ACC);
  o += rect(150, 168, 106, 48, OK, 6, ACC) + t(203, 188, 'Encrypt', { anchor: 'middle', size: 11, bold: true }) + t(203, 205, 'Bob Public Key', { anchor: 'middle', size: 10, fill: ACC });
  o += arrow(256, 193, 294, 193, ACC);
  o += rect(294, 174, 96, 38, DIM, 5) + t(342, 197, 'Ciphertext C', { anchor: 'middle', size: 11, bold: true });
  o += arrow(390, 193, 428, 193, ACC);
  o += rect(428, 168, 106, 48, HI, 6, ACC) + t(481, 188, 'Decrypt', { anchor: 'middle', size: 11, bold: true }) + t(481, 205, 'Bob Private Key', { anchor: 'middle', size: 10, fill: ACC });
  o += arrow(534, 193, 568, 193, ACC);
  o += rect(568, 174, 88, 38, OK, 5) + t(612, 197, 'Plaintext P', { anchor: 'middle', size: 11, bold: true });
  return o + '</svg>';
})();

var digSigSvg = (function () {
  var o = '<svg viewBox="0 0 680 230" role="img" aria-label="Digital signature workflow: Sender hashes the message and signs the digest with Sender private key. Receiver decrypts the signature with Sender public key and compares the digest with a freshly computed hash of the received message." style="' + S + ';max-width:680px;width:100%">';
  o += rect(10, 10, 318, 210, 'var(--surface)', 8);
  o += t(169, 32, 'Signing (Sender — Alice)', { anchor: 'middle', size: 12, bold: true });
  o += rect(26, 50, 90, 34, DIM, 5) + t(71, 71, 'Message M', { anchor: 'middle', size: 11, bold: true });
  o += arrow(116, 67, 148, 67, ACC);
  o += rect(148, 50, 158, 34, OK, 5) + t(227, 71, 'Hash H(M) [SHA-256]', { anchor: 'middle', size: 10, bold: true });
  o += arrow(227, 84, 227, 114, ACC);
  o += rect(148, 114, 158, 42, HI, 6, ACC) + t(227, 132, 'Sign with Alice', { anchor: 'middle', size: 11, bold: true }) + t(227, 148, 'PRIVATE Key (PR_A)', { anchor: 'middle', size: 10, fill: ACC, bold: true });
  o += arrow(227, 156, 227, 178, ACC);
  o += rect(50, 178, 256, 30, DIM, 5) + t(178, 197, 'Send:  Message M  +  Signature S', { anchor: 'middle', size: 11, bold: true });
  // Verification panel
  o += rect(352, 10, 318, 210, 'var(--surface)', 8);
  o += t(511, 32, 'Verification (Receiver — Bob)', { anchor: 'middle', size: 12, bold: true });
  o += rect(366, 50, 130, 34, DIM, 5) + t(431, 71, 'Hash(M) → H1', { anchor: 'middle', size: 11, bold: true });
  o += rect(516, 50, 142, 44, HI, 6, ACC) + t(587, 68, 'Decrypt S with', { anchor: 'middle', size: 10, bold: true }) + t(587, 84, 'Alice PUBLIC Key → H2', { anchor: 'middle', size: 10, fill: ACC, bold: true });
  o += arrow(431, 84, 490, 130, ACC);
  o += arrow(587, 94, 532, 130, ACC);
  o += rect(434, 130, 154, 34, OK, 6, ACC) + t(511, 151, 'Compare: H1 == H2 ?', { anchor: 'middle', size: 11, bold: true });
  o += t(511, 186, 'Match → Authentic, Intact & Non-repudiable', { anchor: 'middle', size: 10, fill: ACC, bold: true });
  o += t(511, 204, 'Mismatch → Tampered or Forged (Reject)', { anchor: 'middle', size: 10, fill: 'var(--ink2)' });
  o += arrow(328, 193, 352, 193, ACC);
  return o + '</svg>';
})();

var tlsHandshakeSvg = (function () {
  var o = '<svg viewBox="0 0 680 260" role="img" aria-label="TLS handshake sequence between Browser and HTTPS Server on port 443: ClientHello, ServerHello with X.509 Certificate, CA verification and asymmetric session-key exchange, followed by symmetric AES-GCM encrypted HTTP data." style="' + S + ';max-width:680px;width:100%">';
  o += rect(10, 10, 660, 240, 'var(--surface)', 8);
  o += t(340, 30, 'HTTPS (HTTP over TLS, Port 443) — Hybrid Encryption Handshake', { anchor: 'middle', size: 13, bold: true });
  o += rect(60, 44, 124, 30, OK, 6, ACC) + t(122, 63, 'Browser (Client)', { anchor: 'middle', size: 11, bold: true });
  o += rect(496, 44, 124, 30, HI, 6, ACC) + t(558, 63, 'Web Server (:443)', { anchor: 'middle', size: 11, bold: true });
  o += line(122, 74, 122, 236, 'var(--ink2)', 1.6, true);
  o += line(558, 74, 558, 236, 'var(--ink2)', 1.6, true);
  // Step 1
  o += arrow(122, 98, 558, 98, ACC);
  o += t(340, 92, '1. ClientHello (TLS version, cipher suites, random)', { anchor: 'middle', size: 11 });
  // Step 2
  o += arrow(558, 130, 122, 130, ACC);
  o += t(340, 124, '2. ServerHello + X.509 Certificate (Server Public Key, CA-signed)', { anchor: 'middle', size: 11 });
  // Step 3
  o += rect(22, 144, 200, 32, DIM, 5) + t(122, 158, '3. Verify Cert via trusted CA', { anchor: 'middle', size: 10, bold: true }) + t(122, 171, 'Derive shared session key', { anchor: 'middle', size: 9, fill: 'var(--ink2)' });
  o += arrow(122, 188, 558, 188, ACC);
  o += t(340, 182, '4. Key Exchange (Asymmetric: ECDHE / RSA) + Finished', { anchor: 'middle', size: 11, bold: true, fill: ACC });
  // Step 4
  o += rect(154, 204, 372, 30, OK, 6, ACC);
  o += t(340, 223, '5. Encrypted HTTP Traffic (Fast Symmetric: AES-GCM / ChaCha20)', { anchor: 'middle', size: 11, bold: true });
  return o + '</svg>';
})();

BEA.reg.lesson({
  id: 'cs-sec-basics-crypto',
  title: 'Cyber Security Basics, Threats and Cryptography',
  kind: 'full',
  verifiedNote: 'Every worked numerical example (uptime availability, brute-force key spaces, Caesar, Vigenère, rail-fence transposition, pairwise key counts, AES block padding, Diffie–Hellman key exchange, RSA key generation/encryption/decryption and RSA digital signature verification) has been verified programmatically with Node.js. Concepts align with William Stallings (Cryptography and Network Security, 7th ed.), Behrouz A. Forouzan (Cryptography and Network Security), NIST FIPS/SP standards, NCERT Class 12 Computer Science and the Information Technology Act, 2000 (India). Practice questions are AI-generated (labelled).',
  intro: {
    about: 'This chapter builds a complete, exam-ready foundation across syllabus units **SEC.1 (Security Basics and Threats)** and **SEC.2 (Cryptography)** for Bihar STET Paper II and BPSC TRE Computer Science. It begins with the **CIA triad**, **AAA access control**, authentication factors and **non-repudiation**, then classifies malware, network attacks and web-application vulnerabilities with concrete defences. The second half develops classical and modern cryptography from first principles — substitution and transposition ciphers, **DES / 3DES / AES**, **Diffie–Hellman** and **RSA** with step-by-step small-prime numericals, cryptographic hashes (**MD5, SHA-1, SHA-256, SHA-3, HMAC**), **digital signatures**, **X.509 certificates / PKI** and **SSL/TLS/HTTPS** hybrid encryption.',
    why: 'Cyber security and cryptography are high-yield, high-accuracy units in both STET and BPSC TRE Computer Science. Questions follow crisp, predictable patterns: matching a threat or defence to the right CIA pillar, distinguishing a **virus** from a **worm** or **Trojan**, spotting active vs passive attacks, recalling DES/AES block and key sizes, computing small-prime **RSA** or **Diffie–Hellman** values, and knowing which key (sender private vs receiver public) is used for confidentiality versus digital signatures.',
    outcomes: [
      'Map any security control or attack accurately to Confidentiality, Integrity, Availability, Authentication, Authorisation, Accounting and Non-repudiation.',
      'Differentiate all nine core malware classes (virus, worm, Trojan, ransomware, spyware, adware, rootkit, keylogger, botnet) by propagation mechanism and payload.',
      'Classify passive vs active network attacks and explain defences against phishing, spoofing, sniffing, MITM, DoS/DDoS, brute-force, SQLi, XSS, CSRF and session hijacking.',
      'Encrypt and decrypt short strings using Caesar, Vigenère and transposition ciphers and state Kerckhoffs\'s principle.',
      'Compare stream vs block ciphers, trace a Feistel round, and recall exact block sizes, key lengths and round counts for DES, 3DES and AES.',
      'Compute pairwise key counts, perform Diffie–Hellman key exchange, and solve complete RSA encryption, decryption and digital signature numericals by hand.',
      'Explain hash properties, digest sizes (MD5, SHA-1, SHA-256, SHA-3), salting, HMAC, X.509 certificates, PKI components (CA, RA, CRL, OCSP) and the HTTPS/TLS hybrid handshake.'
    ],
    prereq: [
      'Basic networking concepts: IP address, MAC address, DNS, HTTP and port numbers (chapters CN.1–CN.4)',
      'Basic modular arithmetic (`a mod n`), prime numbers and greatest common divisor (`gcd`)',
      'Basic SQL `SELECT` queries and HTML/JavaScript awareness for web-attack examples'
    ]
  },
  topics: [
    {
      id: 'sec-cia-aaa',
      title: '1. The CIA Triad, AAA Framework and Non-Repudiation',
      level: 1,
      blocks: [
        { t: 'p', text: '**Information security** protects data and computing systems from unauthorised disclosure, modification, disruption or destruction. Every security policy, technical control and exam question in cyber security traces back to three foundational objectives known as the **CIA triad**: **Confidentiality**, **Integrity** and **Availability**. Together with the **AAA framework** (**Authentication**, **Authorisation**, **Accounting**) and **Non-repudiation**, they form the vocabulary used to classify both attacks and defences.' },
        { t: 'svg', svg: ciaAaaSvg, title: 'CIA Triad and the AAA Access-Control Pipeline', caption: 'CIA defines what we protect about data; AAA and Non-repudiation define how systems verify identity, enforce permissions and prove accountability.' },
        { t: 'h', text: 'The Three Pillars of the CIA Triad' },
        { t: 'list', items: [
          '**Confidentiality:** Ensures that sensitive information is readable *only* by authorised individuals or processes. A breach of confidentiality means an unauthorised party has viewed or copied the data (for example, packet sniffing on open Wi-Fi, shoulder surfing or a leaked database dump). Primary controls: **encryption** (in transit via TLS and at rest via AES), strong **access control lists (ACLs)**, file permissions and data classification.',
          '**Integrity:** Ensures that data remains accurate, complete and unaltered during storage or transmission — or that any unauthorised modification is immediately detected. A breach of integrity occurs when an attacker alters a bank transfer amount in transit, tampers with a software installer or modifies exam marks in a database. Primary controls: **cryptographic hash functions** (SHA-256), **Message Authentication Codes (HMAC)**, **digital signatures**, checksums and strict version/audit controls.',
          '**Availability:** Ensures that authorised users can reliably access data, applications and network services whenever they need them. A breach of availability happens when a server crashes, a ransomware attack encrypts hospital records, a fibre cable is cut or a **Denial-of-Service (DoS/DDoS)** flood overwhelms a portal on result day. Primary controls: **redundancy** (RAID, failover clusters), **regular offline backups**, **load balancing**, **UPS/power failover**, patching and **anti-DDoS filtering**.'
        ] },
        { t: 'callout', kind: 'analogy', title: 'Think of a sealed university exam paper', text: 'The question paper is kept in a locked steel trunk until 9:00 AM (**Confidentiality**). A wax seal and serial number prove nobody opened it and swapped a question (**Integrity**). Backup copies and timely transport ensure every exam centre receives the paper before the bell rings (**Availability**). If any one of the three fails, the exam is compromised.' },
        { t: 'h', text: 'The AAA Framework and Authentication Factors' },
        { t: 'p', text: 'While CIA describes properties of the data, **AAA** describes how a system controls and tracks users who interact with that data:' },
        { t: 'table', title: 'The AAA Framework plus Non-Repudiation', head: ['Concept', 'Core Question Answered', 'Real-World Mechanism', 'Example'], rows: [
          ['Authentication (AuthN)', 'Who are you? (Identity verification)', 'Passwords, OTPs, smart cards, biometrics, digital certificates', 'Logging into an exam portal with registration ID + password + SMS OTP'],
          ['Authorisation (AuthZ)', 'What are you allowed to do?', 'Role-Based Access Control (RBAC), ACLs, file permissions (`rwx`)', 'A student can view results (`read`), whereas only the controller can publish marks (`write`)'],
          ['Accounting (Auditing)', 'What did you do and when?', 'System logs, SIEM audit trails, login timestamps, IP records', 'Recording that user `admin_04` modified table `scores` at 14:22 IST'],
          ['Non-repudiation', 'Can you later deny performing that action?', 'Digital signatures (signed with sender\'s private key), trusted timestamps', 'A digitally signed tender bid or tax return cannot be disowned by the signer']
        ] },
        { t: 'p', text: '**Authentication factors** fall into three classical categories (plus two modern context factors sometimes noted in advanced exams):' },
        { t: 'list', items: [
          '**Knowledge factor (Something you know):** Password, PIN, passphrase, pattern lock or security question.',
          '**Possession factor (Something you have):** Mobile phone receiving an SMS/TOTP one-time password, hardware security key (FIDO2/YubiKey), ATM debit card or smart card.',
          '**Inherence factor (Something you are):** Biometric traits such as fingerprint, iris scan, facial geometry or voiceprint.',
          '**Multi-Factor Authentication (MFA / 2FA):** Requires credentials from at least **two different categories**. Entering a password *plus* a PIN is **not** 2FA because both belong to the knowledge category; entering a password (know) *plus* an authenticator-app OTP (have) is true 2FA.'
        ] },
        { t: 'p', text: 'Closely tied to authorisation is the **Principle of Least Privilege (PoLP)**: every user, program or process should receive only the minimum permissions strictly required to perform its job, and nothing more. Similarly, **Defence in Depth** layers independent controls (network firewall + endpoint antivirus + MFA + encrypted backups) so that a failure in any single layer does not cause total compromise.' },
        { t: 'example', n: '1.1', level: 1, title: 'Quantifying Availability: 99.9% vs 99.99% Uptime SLA', problem: 'An online examination portal advertises "three nines" (99.9%) availability, while a national payment gateway requires "four nines" (99.99%) availability. Calculate the maximum permissible downtime per 365-day year (in minutes) for each system.', recognise: 'Availability percentage → Downtime = (1 − Availability) × Total minutes in a year.', method: 'Compute total minutes in 365 days, then multiply by the allowed unavailability fraction (0.001 and 0.0001).', steps: [
          'Total minutes in a 365-day year = 365 × 24 × 60 = 525,600 minutes.',
          'For 99.9% availability, allowed unavailability = 100% − 99.9% = 0.1% = 0.001.',
          'Downtime at 99.9% = 525,600 × 0.001 = 525.60 minutes (8 hours 45 minutes 36 seconds per year).',
          'For 99.99% availability, allowed unavailability = 100% − 99.99% = 0.01% = 0.0001.',
          'Downtime at 99.99% = 525,600 × 0.0001 = 52.56 minutes per year.'
        ], answer: '99.9% allows 525.60 minutes/year (~8.76 hours); 99.99% allows 52.56 minutes/year.', verify: '525.60 / 525,600 = 0.001 (0.1%) and 52.56 / 525,600 = 0.0001 (0.01%). Each extra "nine" reduces allowed downtime by a factor of 10.' },
        { t: 'callout', kind: 'trap', title: 'Exam trap: Authentication vs Authorisation', text: 'Examiners love swapping these two words. **Authentication** happens *first* and verifies *identity* (who you are). **Authorisation** happens *after* authentication and checks *privileges* (what you are permitted to access). Also remember: password + security question is still **single-factor** authentication because both are "something you know".' },
        { t: 'hinglish', text: '**Hinglish recap:** **CIA** security ke teen khambe hain — **Confidentiality** (koi aur na padh sake → encryption), **Integrity** (data me chhed-chhad na ho → hash/signature), aur **Availability** (jab zaroorat ho tab system chalta rahe → backup/anti-DDoS). **AAA** me pehle **Authentication** (tum kaun ho?), phir **Authorisation** (kya kar sakte ho?), aur **Accounting** (kya kiya uska log). **Non-repudiation** matlab baad me mukar nahi sakte — yeh **digital signature** se milta hai.' }
      ]
    },
    {
      id: 'sec-malware-taxonomy',
      title: '2. Malware Taxonomy, Behaviour and Defences',
      level: 1,
      blocks: [
        { t: 'p', text: '**Malware** (short for *malicious software*) is any program intentionally designed to disrupt, damage, spy on or gain unauthorised control over a computer system or network. In competitive exams, malware questions test two things above all: **how the malware spreads** (does it need a host file or user click, or does it self-propagate over a network?) and **what harmful payload it delivers** (encrypting files, logging keys, hiding root access or recruiting zombies).' },
        { t: 'h', text: 'Complete Taxonomy of the Nine Exam-Critical Malware Types' },
        { t: 'table', title: 'Comparison of Malware Types (Propagation, Payload and Examples)', head: ['Malware Type', 'Self-Replicates?', 'Needs Host File / User Action?', 'Primary Behaviour / Payload', 'Notable Real Examples'], rows: [
          ['Virus', 'Yes', 'Yes — attaches to a host executable/document; runs when host is executed', 'Corrupts files, alters boot sector, spreads to other local/removable files', 'ILOVEYOU (2000), Melissa (1999), Brain (1986)'],
          ['Worm', 'Yes', 'No — standalone program; exploits network vulnerabilities automatically', 'Consumes network bandwidth/CPU, drops payloads across entire subnets rapidly', 'Morris Worm (1988), Conficker (2008), SQL Slammer (2003)'],
          ['Trojan Horse', 'No', 'Yes — user must be tricked into running a disguised "useful" program', 'Opens backdoors, steals credentials or downloads secondary malware silently', 'Zeus, Emotet, fake cracked software / free game installers'],
          ['Ransomware', 'Sometimes (worm-like)', 'Often via phishing attachment, RDP exploit or unpatched vulnerability', 'Encrypts victim files (crypto-ransomware) or locks screen; demands ransom', 'WannaCry (2017, EternalBlue), NotPetya (2017), LockBit'],
          ['Spyware', 'No', 'Usually bundled with freeware or installed via drive-by downloads', 'Secretly monitors browsing habits, screenshots, files and personal data', 'Pegasus (targeted mobile spyware), CoolWebSearch'],
          ['Adware', 'No', 'Often bundled with free installers or rogue browser extensions', 'Displays intrusive pop-up ads, redirects searches, degrades performance', 'Fireball, Superfish'],
          ['Rootkit', 'No', 'Installed after attacker gains administrative/kernel privileges', 'Hides malicious processes, files and network sockets deep inside the OS/kernel', 'Sony BMG rootkit (2005), Stuxnet rootkit module'],
          ['Keylogger', 'No', 'Delivered via Trojan, spyware or physical USB hardware dongle', 'Records every keystroke (passwords, banking PINs, messages) and exfiltrates logs', 'Agent Tesla, HawkEye, hardware PS/2-USB inline loggers'],
          ['Botnet (Bots / Zombies)', 'Via worm/Trojan', 'Recruited silently via unpatched IoT devices, Trojans or worms', 'Network of compromised machines controlled by a Command-and-Control (C2) server for DDoS or spam', 'Mirai (2016 IoT botnet), Zeus botnet']
        ] },
        { t: 'h', text: 'Key Distinctions Frequently Tested in Exams' },
        { t: 'list', items: [
          '**Virus vs Worm:** Both self-replicate, but a **virus** is parasitic — it attaches itself to an existing host file (such as an `.exe`, `.docx` macro or boot sector) and activates when the host is opened. A **worm** is a standalone program that spreads autonomously across networks by exploiting software vulnerabilities (for example, SMBv1 in WannaCry) without needing a host file or human click.',
          '**Trojan Horse vs Virus/Worm:** Named after the wooden horse of Troy, a **Trojan** disguises itself as legitimate software (a PDF converter, cracked antivirus or invoice) to trick the user into running it. Crucially, a pure Trojan **does not self-replicate**.',
          '**Ransomware and the CIA Triad:** Crypto-ransomware primarily destroys **Availability** (you cannot use your encrypted files), and modern "double-extortion" ransomware also steals data before encrypting it, violating **Confidentiality** as well. **WannaCry (May 2017)** combined ransomware with a network worm exploiting the Windows SMB vulnerability (**EternalBlue**), infecting over 200,000 computers in 150 countries.',
          '**Rootkits and Stealth:** A **rootkit** does not necessarily steal data on its own; its purpose is *concealment and persistent privileged access*. Because a kernel-mode rootkit hooks OS system calls, standard tools like Task Manager or antivirus scanners running inside the infected OS may be lied to and fail to see the hidden malware. Clean re-installation of the OS is often the only reliable removal method.',
          '**Logic Bomb (Bonus Term):** Malicious code secretly inserted into a legitimate program that stays dormant until a specific **trigger condition** is met — such as a calendar date (e.g., an employee\'s termination date) or a missing payroll record.'
        ] },
        { t: 'example', n: '2.1', level: 1, title: 'Classifying Malware & Estimating Botnet DDoS Capacity', problem: '(a) A malicious program arrives inside a pirated video-editor installer, opens a hidden remote backdoor, and never copies itself to other files. Identify the malware class. (b) A botnet controls 50,000 compromised home routers, each able to transmit 2 Mbps of junk traffic toward a single target server. What is the aggregate attack bandwidth in Gbps?', recognise: '(a) Disguised as useful software + no self-replication → Trojan horse. (b) Aggregate bandwidth = number of bots × per-bot upload rate.', method: 'Match behaviour against the malware taxonomy; multiply bot count by per-bot bit rate and convert Mbps to Gbps (1 Gbps = 1,000 Mbps).', steps: [
          '(a) Because the program hides inside a seemingly legitimate installer and does not self-replicate, it is a **Trojan horse** (specifically a Remote Access Trojan, or RAT).',
          '(b) Total traffic = 50,000 bots × 2 Mbps/bot = 100,000 Mbps.',
          'Convert to Gbps (networking decimal convention, 1 Gbps = 1,000 Mbps): 100,000 / 1,000 = 100 Gbps.'
        ], answer: '(a) Trojan horse; (b) 100 Gbps of aggregate DDoS traffic.', verify: '100 Gbps = 100 × 1,000 Mbps = 100,000 Mbps; divided by 2 Mbps per bot gives 50,000 bots. A single 1 Gbps or 10 Gbps university link would be completely saturated.' },
        { t: 'h', text: 'Layered Anti-Malware Defences' },
        { t: 'p', text: 'No single tool blocks every threat. Effective malware defence combines **timely OS and application patching** (closes worm vulnerabilities), **signature-based and heuristic/behavioural antivirus/EDR** (catches both known hashes and suspicious runtime behaviour), **principle of least privilege** (prevents casual user clicks from installing kernel rootkits), **email filtering and user awareness** (blocks Trojan and ransomware attachments), and **3-2-1 offline immutable backups** (3 copies, 2 media types, 1 offsite/offline — the ultimate recovery control against ransomware).' },
        { t: 'callout', kind: 'exam', title: 'High-frequency one-liners for STET & BPSC TRE', text: 'Needs a host file → **Virus**. Self-propagates over network without a host → **Worm**. Disguised as useful software, does not self-replicate → **Trojan horse**. Encrypts files for money → **Ransomware** (WannaCry). Hides deep with admin privileges → **Rootkit**. Records keystrokes → **Keylogger**. Army of zombie machines → **Botnet**.' },
        { t: 'hinglish', text: '**Hinglish recap:** **Virus** ko host file chahiye aur user ke run karne par failta hai. **Worm** akela hi network par bina user click ke fail jata hai. **Trojan** asli aur kaam ka software bankar aata hai par khud ko copy nahi karta. **Ransomware** files ko lock/encrypt karke paise mangta hai (jaise WannaCry). **Rootkit** OS ke andar chhup kar admin control deta hai, aur **Botnet** hazaron infected computers (zombies) ki fauj hoti hai jo DDoS attack karti hai.' }
      ]
    },
    {
      id: 'sec-active-passive-attacks',
      title: '3. Active vs Passive Attacks and Network Threats',
      level: 2,
      blocks: [
        { t: 'p', text: 'In network security (following RFC 4949 and Stallings), every attack is classified first into one of two broad families: **passive attacks** and **active attacks**. Understanding this divide immediately tells you which CIA pillar is harmed and whether the defender should focus on *prevention* or *detection*.' },
        { t: 'svg', svg: attackFlowSvg, title: 'Passive Eavesdropping (Sniffing) vs Active Man-in-the-Middle (MITM)', caption: 'A passive attacker only observes traffic without altering the channel; an active attacker intercepts, modifies, replays or disrupts packets.' },
        { t: 'table', title: 'Passive Attacks vs Active Attacks', head: ['Dimension', 'Passive Attacks', 'Active Attacks'], rows: [
          ['Core action', 'Eavesdropping, monitoring or copying transmissions without altering data', 'Modifying data, injecting fake messages, replaying packets or disrupting service'],
          ['Primary CIA impact', 'Confidentiality (disclosure of content or traffic patterns)', 'Integrity and Availability (and often Authentication)'],
          ['Ease of detection', 'Very hard to detect — sender and receiver see no altered packets', 'Easier to detect (missing packets, failed MACs, outages), harder to prevent completely'],
          ['Primary defence strategy', 'Prevention via strong **encryption** (TLS, VPN, WPA3)', 'Detection + recovery + authentication (HMAC, digital signatures, IDS/IPS, anti-DDoS)'],
          ['Classic examples', 'Packet sniffing, wiretapping, traffic analysis', 'Masquerade/spoofing, replay, message modification, MITM, DoS/DDoS']
        ] },
        { t: 'h', text: 'Social Engineering: Phishing and Its Variants' },
        { t: 'p', text: '**Social engineering** exploits human psychology (urgency, fear, curiosity or authority) rather than software bugs. **Phishing** is the most common form: an attacker sends a fraudulent message masquerading as a trusted bank, government portal or employer to trick the victim into entering credentials on a look-alike website or opening a malicious attachment.' },
        { t: 'list', items: [
          '**Phishing:** Mass-broadcast deceptive emails (e.g., "Your KYC will expire in 2 hours — click here to verify").',
          '**Spear Phishing:** Highly targeted phishing aimed at a *specific individual or organisation*, using researched personal details (name, designation, recent project) to appear authentic.',
          '**Whaling:** Spear phishing specifically aimed at high-profile executives ("big fish" such as CEOs, CFOs or department heads).',
          '**Vishing (Voice Phishing):** Social engineering conducted over phone calls or VoIP, often using spoofed caller IDs or AI-cloned voices to extract OTPs or banking details.',
          '**Smishing (SMS Phishing):** Fraudulent text messages (SMS/WhatsApp) containing shortened malicious links or urgent fake courier/electricity-bill alerts.'
        ] },
        { t: 'h', text: 'Spoofing, Sniffing and Man-in-the-Middle (MITM)' },
        { t: 'list', items: [
          '**Spoofing:** Falsifying an identity field so a packet or message appears to come from a trusted source. Exam variants include **IP spoofing** (forging the source IP in packet headers, commonly used in DDoS reflection), **MAC spoofing** (changing a NIC\'s hardware address to bypass MAC filtering), **DNS spoofing / cache poisoning** (corrupting a DNS resolver so `bank.example` resolves to an attacker\'s IP), and **Email spoofing** (forging the `From:` header; mitigated by **SPF, DKIM and DMARC**).',
          '**Sniffing (Packet Sniffing):** Capturing raw packets travelling across a network segment by putting a network interface card into **promiscuous mode** (using tools such as Wireshark or tcpdump). On unencrypted networks (HTTP, Telnet, FTP, open Wi-Fi), a sniffer reads usernames and passwords in plaintext. Defence: end-to-end encryption (HTTPS/TLS, SSH, VPN).',
          '**Man-in-the-Middle (MITM):** An active attack in which an adversary secretly positions themselves between two communicating parties (for example, via **ARP spoofing** on a LAN or a **rogue/evil-twin Wi-Fi hotspot** in a café). Both sides believe they are talking directly to each other while the attacker reads, modifies or injects traffic. Defence: **HTTPS/TLS with strict certificate validation**, HSTS and VPNs.'
        ] },
        { t: 'h', text: 'Denial of Service (DoS), DDoS and Password Attacks' },
        { t: 'p', text: 'A **Denial-of-Service (DoS)** attack overwhelms a server\'s bandwidth, CPU, memory or connection tables (for example, a **TCP SYN flood** that leaves thousands of half-open handshakes) so legitimate users cannot reach the service. A **Distributed Denial-of-Service (DDoS)** launches the same flood simultaneously from thousands or millions of compromised machines (**botnet**), making simple IP-blocking ineffective. Defences include rate limiting, SYN cookies, anycast scrubbing centres, CDNs and Web Application Firewalls (WAFs).' },
        { t: 'p', text: 'Password-cracking attacks attempt to recover authentication credentials either online (against a login page) or offline (against a stolen hash database):' },
        { t: 'list', items: [
          '**Brute-Force Attack:** Systematically tries *every possible character combination* in the key space until the right password or key is found. Guaranteed to succeed in theory, but its time grows exponentially as `N^{L}` (where `N` is alphabet size and `L` is password length).',
          '**Dictionary Attack:** Tries a curated list of common words, leaked passwords (`123456`, `password`, `qwerty`), names and simple mangling rules (`P@ssw0rd1`) before exhaustive search — vastly faster against weak human-chosen passwords.',
          '**Credential Stuffing:** Automatically replays username–password pairs leaked from one breached website against other websites, exploiting **password reuse**.',
          '**Defences:** Long passphrases (12+ characters), MFA, account lockouts / exponential backoff for online logins, and slow salted password hashing (**bcrypt, scrypt, Argon2**) for stored hashes.'
        ] },
        { t: 'example', n: '3.1', level: 2, title: 'Brute-Force Search Space: 6 Lowercase Letters vs 8 Alphanumeric Mixed-Case', problem: 'Compare the brute-force search space and worst-case cracking time (at 10^{9} guesses per second on a fast GPU) for: (a) a 6-character lowercase-only password (`a–z`, 26 characters), and (b) an 8-character mixed-case + digits password (`a–z`, `A–Z`, `0–9`, 62 characters).', recognise: 'Brute-force keyspace = N^{L}; worst-case time = N^{L} / rate; average time ≈ half of worst-case.', method: 'Compute 26^{6} and 62^{8}, divide by 10^{9} guesses/sec, and convert seconds to days where appropriate (1 day = 86,400 seconds).', steps: [
          '(a) Keyspace for 6 lowercase letters = 26^{6} = 308,915,776 combinations.',
          'Worst-case time at 10^{9} guesses/s = 308,915,776 / 1,000,000,000 ≈ 0.3089 seconds (cracked in under a third of a second!).',
          '(b) Keyspace for 8 alphanumeric mixed-case characters = 62^{8} = 218,340,105,584,896 combinations (over 218 trillion).',
          'Worst-case time at 10^{9} guesses/s = 218,340,105,584,896 / 10^{9} = 218,340.11 seconds.',
          'Convert to days: 218,340.11 / 86,400 ≈ 2.53 days (average time ≈ 1.26 days).'
        ], answer: '(a) 308,915,776 guesses (~0.31 s); (b) 218,340,105,584,896 guesses (~2.53 days worst-case, ~1.26 days average).', verify: 'Adding just 2 characters and expanding the alphabet from 26 to 62 multiplied the search space by more than 706,000×. Increasing length to 12 characters pushes cracking time to millions of years.' },
        { t: 'callout', kind: 'mistake', title: 'Common mistake: Calling sniffing an active attack', text: 'Students sometimes confuse **sniffing** with **MITM**. Pure **packet sniffing** only listens to copies of frames on a shared link — it is a **passive** attack. The moment an attacker uses ARP spoofing to redirect traffic through themselves and *modify* or *drop* packets, it becomes an **active** MITM attack.' },
        { t: 'hinglish', text: '**Hinglish recap:** **Passive attack** me attacker chupchaap sunta hai (jaise sniffing) — data badalta nahi, par confidentiality toot jaati hai, aur iska ilaaj **encryption** hai. **Active attack** me data badla ya roka jata hai (MITM, spoofing, DoS/DDoS). **Phishing** email se, **Spear phishing** kisi khaas insaan ko target karke, **Vishing** phone call se, aur **Smishing** SMS se hoti hai. **Brute force** har combination try karta hai (`N^{L}`), jabki **Dictionary attack** aam shabdon ki list try karta hai.' }
      ]
    },
    {
      id: 'sec-web-attacks',
      title: '4. Web and Application Attacks: SQLi, XSS, CSRF and Session Hijacking',
      level: 2,
      blocks: [
        { t: 'p', text: 'Even when a network link is encrypted with HTTPS, flaws inside web application code allow attackers to steal databases, hijack user accounts or run unauthorised scripts in victims\' browsers. Four web-application attacks appear repeatedly in university courses, OWASP Top 10 lists and STET/BPSC Computer Science exams: **SQL Injection (SQLi)**, **Cross-Site Scripting (XSS)**, **Cross-Site Request Forgery (CSRF)** and **Session Hijacking**.' },
        { t: 'h', text: '1. SQL Injection (SQLi)' },
        { t: 'p', text: '**SQL Injection** occurs when an application builds a database query by **concatenating untrusted user input directly into a SQL string**. Because the database cannot tell where the developer\'s SQL structure ends and the user\'s data begins, specially crafted input changes the logic of the query — letting an attacker bypass login checks, dump entire tables or even delete data.' },
        { t: 'example', n: '4.1', level: 2, title: 'Tracing a Safe Illustrative SQL Injection and Its Prepared-Statement Defence', problem: 'A vulnerable login handler constructs the SQL query: `SELECT * FROM users WHERE username = \'USER_INPUT\' AND password = \'PASS_INPUT\';`. Trace what happens when a tester enters `admin\' OR \'1\'=\'1` into the username field (or `\' OR \'1\'=\'1` into the password field), and show how a parameterised query prevents the flaw.', recognise: 'Direct string concatenation of user input into SQL → SQL Injection; fix → Prepared Statements (parameterised queries).', method: 'Substitute the payload into the concatenated string, evaluate the Boolean logic, and contrast with bound parameters.', steps: [
          'Suppose the tester enters `admin` as username and `\' OR \'1\'=\'1` as password.',
          'The vulnerable code concatenates the strings literally to produce: `SELECT * FROM users WHERE username = \'admin\' AND password = \'\' OR \'1\'=\'1\';`.',
          'Because `AND` has higher precedence than `OR`, the `WHERE` clause evaluates as `(username = \'admin\' AND password = \'\') OR (\'1\'=\'1\')`.',
          'Since `\'1\'=\'1\'` is **always TRUE**, the entire `WHERE` clause evaluates to TRUE for every row in `users`, returning the first account (often the administrator) without a valid password.',
          '**Defence (Parameterised Query / Prepared Statement):** Rewrite the query as `SELECT * FROM users WHERE username = ? AND password = ?;` and bind the user inputs as typed parameters. The database compiles the SQL structure first and treats `\' OR \'1\'=\'1` strictly as a literal string to compare against the stored password hash — never as executable SQL syntax.'
        ], answer: 'Concatenation lets `\'1\'=\'1\'` force the `WHERE` condition to TRUE; prepared statements separate code from data so the payload is treated only as harmless text.', verify: 'In addition to prepared statements, production systems should store passwords as salted hashes (never plaintext) and enforce least-privilege database accounts.' },
        { t: 'h', text: '2. Cross-Site Scripting (XSS)' },
        { t: 'p', text: '**Cross-Site Scripting (XSS)** is an injection attack where an attacker injects malicious client-side script (usually JavaScript) into a trusted web page so that it **executes inside another user\'s browser**. Because the victim\'s browser trusts the website, the injected script can read session cookies (if not marked `HttpOnly`), capture keystrokes on the page, deface content or perform actions as the logged-in user.' },
        { t: 'list', items: [
          '**Stored (Persistent) XSS:** The malicious script is permanently saved on the target server (for example, in a forum comment, product review or user profile database). Every visitor who loads that page automatically runs the script — making Stored XSS the most dangerous variant.',
          '**Reflected (Non-Persistent) XSS:** The malicious script is embedded inside a crafted URL or query parameter (such as a search box `?q=...`) and is immediately "reflected" back in the server\'s error or search-result page without being stored. The attacker must trick a victim into clicking the link.',
          '**DOM-Based XSS:** The vulnerability exists entirely in client-side JavaScript that reads untrusted data from the DOM (like `location.hash` or `document.URL`) and writes it unsafely into the page (e.g., via `innerHTML`) without the server ever echoing it.',
          '**XSS Defences:** Context-aware **output encoding / HTML escaping** (converting `<`, `>`, `"`, `\'` to harmless entities), **Content Security Policy (CSP)** headers restricting where scripts may load, input validation and setting the `HttpOnly` flag on session cookies.'
        ] },
        { t: 'h', text: '3. Cross-Site Request Forgery (CSRF) and 4. Session Hijacking' },
        { t: 'p', text: '**Cross-Site Request Forgery (CSRF)** tricks an already authenticated user\'s browser into sending an unintended state-changing request (such as transferring money or changing an email address) to a trusted site where the user is currently logged in. Because browsers automatically attach session cookies to requests going to that domain, the target server thinks the user intentionally clicked submit. **Primary defences:** unpredictable **anti-CSRF synchroniser tokens** embedded in forms/headers and the **`SameSite=Strict` or `SameSite=Lax`** cookie attribute.' },
        { t: 'p', text: '**Session Hijacking** occurs when an attacker steals or predicts a valid **session identifier (Session ID / cookie)** after a user logs in, and presents that token to the server to impersonate the victim without ever knowing their password. Session IDs can be stolen via **network sniffing** (if sent over HTTP instead of HTTPS), **XSS** (if cookies lack `HttpOnly`), or **session fixation** (tricking a victim into logging in with an attacker-chosen session ID). **Defences:** enforce **HTTPS** with the `Secure` cookie flag, set `HttpOnly` and `SameSite`, generate long cryptographically random session IDs, **regenerate the session ID upon login**, and enforce idle/absolute timeouts.' },
        { t: 'table', title: 'Quick Comparison of the Four Core Web Attacks', head: ['Attack', 'Where Malicious Action Executes', 'What Trust Is Exploited', 'Primary Defence'], rows: [
          ['SQL Injection (SQLi)', 'Database server', 'Database trusts query string built by web app', 'Prepared statements (parameterised queries) + least-privilege DB user'],
          ['Cross-Site Scripting (XSS)', 'Victim\'s web browser', 'Victim\'s browser trusts scripts served by the website', 'Output encoding/escaping + Content Security Policy (CSP) + `HttpOnly`'],
          ['CSRF', 'Target web server (triggered by victim\'s browser)', 'Target website trusts cookies automatically sent by victim\'s browser', 'Anti-CSRF tokens + `SameSite` cookie flag'],
          ['Session Hijacking', 'Target web server (using stolen token)', 'Server trusts any request carrying a valid Session ID', 'HTTPS (`Secure` flag), `HttpOnly`, random IDs, regenerate ID on login']
        ] },
        { t: 'callout', kind: 'trap', title: 'Exam trap: XSS vs CSRF', text: 'In **XSS**, the attacker injects *script* into a site because the **user\'s browser trusts the site**. In **CSRF**, the attacker sends a forged request from another site because the **site trusts the user\'s browser** (and its cookies). Remember the primary fixes cleanly: **SQLi → Prepared statements**, **XSS → Output encoding + CSP**, **CSRF → Anti-CSRF token + SameSite cookie**.' },
        { t: 'hinglish', text: '**Hinglish recap:** **SQL Injection** me input box me SQL code (jaise `\' OR \'1\'=\'1`) daal kar database ko dhokha diya jata hai — ilaaj hai **Prepared Statements**. **XSS** me malicious JavaScript victim ke browser me chalta hai (Stored DB me save hota hai, Reflected link ke zariye aata hai) — ilaaj hai **output encoding aur CSP**. **CSRF** me logged-in user ke browser se chupke se request bheji jati hai — ilaaj hai **CSRF token aur SameSite cookie**. **Session Hijacking** me Session ID/cookie chura kar login bypass kiya jata hai.' }
      ]
    },
    {
      id: 'sec-crypto-fundamentals',
      title: '5. Cryptography Fundamentals and Classical Ciphers',
      level: 1,
      blocks: [
        { t: 'p', text: '**Cryptography** (from Greek *kryptos* "hidden" + *graphein* "writing") is the mathematical science of protecting information by transforming it into an unreadable form for unauthorised parties while allowing authorised recipients to recover or verify it. **Cryptanalysis** is the study of breaking ciphers without knowing the secret key, and **Cryptology** encompasses both cryptography and cryptanalysis.' },
        { t: 'terms', items: [
          ['Plaintext (`P` or `M`)', 'The original, readable message or data before encryption.'],
          ['Ciphertext (`C`)', 'The scrambled, unreadable output produced by an encryption algorithm.'],
          ['Encryption (`E`) & Decryption (`D`)', 'Encryption maps plaintext to ciphertext using a key (`C = E_{K}(P)`); decryption reverses the transformation (`P = D_{K}(C)`).'],
          ['Key (`K`)', 'The secret (or public/private) parameter controlling the exact transformation of a cipher.'],
          ['Kerckhoffs\'s Principle', 'Formulated by Auguste Kerckhoffs (1883): **a cryptosystem should remain secure even if everything about the system, except the key, is public knowledge.** Security must rely on the secrecy of the *key*, never on hiding the algorithm ("security through obscurity" fails).'],
          ['Confusion & Diffusion (Shannon, 1949)', '**Confusion** obscures the statistical relationship between the key and ciphertext (achieved by substitution/S-boxes). **Diffusion** spreads the influence of each plaintext bit across many ciphertext bits (achieved by transposition/permutation).' ]
        ] },
        { t: 'h', text: 'Classical Cipher Families: Substitution vs Transposition' },
        { t: 'p', text: 'Classical ciphers operate on letters of an alphabet (`A = 0, B = 1, …, Z = 25`) using two fundamental building blocks that still underlie modern block ciphers like AES:' },
        { t: 'list', items: [
          '**Substitution Ciphers:** Replace each plaintext symbol (or group of symbols) with another symbol, keeping positions fixed. Examples: **Caesar cipher** (fixed shift `k`), **Monoalphabetic cipher** (an arbitrary fixed 1-to-1 permutation of the 26 letters — `26! ≈ 4 × 10^{26}` keys, yet easily broken by **letter frequency analysis** because `E`, `T`, `A`, `O` retain their frequencies), and **Polyalphabetic / Vigenère cipher** (uses a repeating keyword so the same plaintext letter encrypts to *different* ciphertext letters depending on position, flattening single-letter frequencies).',
          '**Transposition Ciphers:** Keep the exact same plaintext letters unchanged, but **rearrange (permute) their positions**. Examples: **Rail Fence cipher** (writes letters in a zig-zag across `r` rails and reads row by row) and **Columnar Transposition** (writes plaintext row-by-row into a grid and reads columns in key order).'
        ] },
        { t: 'formula', name: 'Caesar and Vigenère Cipher Equations (A = 0 … Z = 25)', html: 'Caesar: C = (P + k) mod 26,  P = (C − k) mod 26   |   Vigenère: C_i = (P_i + K_i) mod 26', vars: [
          ['P, C', 'Numerical index (0 to 25) of plaintext and ciphertext letters'],
          ['k', 'Fixed shift integer (0–25; classical Caesar uses k = 3)'],
          ['K_i', 'Numerical index of the i-th letter of the repeated keyword']
        ] },
        { t: 'example', n: '5.1', level: 1, title: 'Caesar Cipher Encryption and Decryption (k = 3)', problem: 'Using the classical Caesar cipher with shift `k = 3` (`A = 0, …, Z = 25`): (a) Encrypt the plaintext `BIHAR`. (b) Decrypt the ciphertext `VHFUHW`.', recognise: 'Fixed shift across all letters → Caesar cipher: add `k` (mod 26) to encrypt, subtract `k` (mod 26) to decrypt.', method: 'Convert each letter to its 0–25 index, apply `(P + 3) mod 26` for encryption and `(C − 3 + 26) mod 26` for decryption, then convert back.', steps: [
          '(a) Encrypt `BIHAR` with `k = 3`: B(1)+3 = 4(E), I(8)+3 = 11(L), H(7)+3 = 10(K), A(0)+3 = 3(D), R(17)+3 = 20(U).',
          'So `BIHAR` encrypts to `ELKDU`.',
          '(b) Decrypt `VHFUHW` with `k = 3`: V(21)−3 = 18(S), H(7)−3 = 4(E), F(5)−3 = 2(C), U(20)−3 = 17(R), H(7)−3 = 4(E), W(22)−3 = 19(T).',
          'So `VHFUHW` decrypts to `SECRET`.'
        ], answer: '(a) `ELKDU`; (b) `SECRET`.', verify: 'Shifting `ELKDU` back by 3 gives `BIHAR`; shifting `SECRET` forward by 3 gives `VHFUHW`. Notice Caesar has only 25 non-trivial keys, so brute force breaks it instantly.' },
        { t: 'example', n: '5.2', level: 2, title: 'Vigenère (Polyalphabetic) Cipher Worked Encryption', problem: 'Encrypt the plaintext `NETWORK` using the Vigenère cipher with keyword `KEY` (`A = 0, …, Z = 25`).', recognise: 'Keyword repeated over plaintext + letter-by-letter addition mod 26 → Vigenère polyalphabetic substitution.', method: 'Repeat `KEY` to match the 7-letter plaintext (`KEYKEYK`), then compute `C_i = (P_i + K_i) mod 26` for each position.', steps: [
          'Align plaintext and repeated key: N+K, E+E, T+Y, W+K, O+E, R+Y, K+K.',
          'Position 1: N(13) + K(10) = 23 → `X`.',
          'Position 2: E(4) + E(4) = 8 → `I`.',
          'Position 3: T(19) + Y(24) = 43; 43 mod 26 = 17 → `R`.',
          'Position 4: W(22) + K(10) = 32; 32 mod 26 = 6 → `G`.',
          'Position 5: O(14) + E(4) = 18 → `S`.',
          'Position 6: R(17) + Y(24) = 41; 41 mod 26 = 15 → `P`.',
          'Position 7: K(10) + K(10) = 20 → `U`.'
        ], answer: 'Ciphertext = `XIRGSPU`.', verify: 'Decrypting `(C_i − K_i + 26) mod 26`: X(23)−10=13(N), I(8)−4=4(E), R(17)−24+26=19(T), G(6)−10+26=22(W), S(18)−4=14(O), P(15)−24+26=17(R), U(20)−10=10(K) → `NETWORK`.' },
        { t: 'example', n: '5.3', level: 1, title: 'Rail Fence Transposition Cipher (3 Rails)', problem: 'Encrypt the plaintext `CYBERSECURITY` using a 3-rail Rail Fence transposition cipher.', recognise: 'Letters written in zig-zag rows without changing the letters themselves → Rail Fence transposition.', method: 'Place each character along rails 0 → 1 → 2 → 1 → 0 → …, then concatenate rail 0, rail 1 and rail 2.', steps: [
          'Assign rail index (0, 1, 2, 1, 0, …) to the 13 letters of `CYBERSECURITY`:',
          'Rail 0 (indices 0, 4, 8, 12): `C`, `R`, `U`, `Y` → `CRUY`.',
          'Rail 1 (indices 1, 3, 5, 7, 9, 11): `Y`, `E`, `S`, `C`, `R`, `T` → `YESCRT`.',
          'Rail 2 (indices 2, 6, 10): `B`, `E`, `I` → `BEI`.',
          'Read off rails in order (Rail 0 + Rail 1 + Rail 2): `CRUY` + `YESCRT` + `BEI` = `CRUYYESCRTBEI`.'
        ], answer: '`CRUYYESCRTBEI`.', verify: 'Total length = 4 + 6 + 3 = 13 characters, and the multiset of letters is identical to `CYBERSECURITY` (the hallmark of a pure transposition cipher).' },
        { t: 'callout', kind: 'recognise', title: 'How to spot Substitution vs Transposition in MCQs', text: 'If the ciphertext has the **exact same letters** (and letter frequencies) as the plaintext in a scrambled order, it is a **transposition cipher**. If the letters themselves have been replaced by other letters, it is a **substitution cipher**. **One-Time Pad (OTP)** — a Vigenère/XOR cipher with a truly random, never-reused key as long as the message — is the only cipher mathematically proven to have **perfect secrecy** (Claude Shannon).' },
        { t: 'hinglish', text: '**Hinglish recap:** **Kerckhoffs\'s principle** kehta hai ki algorithm sabko pata ho sakta hai, par **key** secret honi chahiye. **Substitution** me akshar badal diye jaate hain (Caesar me fixed shift, Vigenère me keyword se alag-alag shift). **Transposition** me wahi akshar rehte hain, bas unki jagah (position) badal di jaati hai (jaise Rail Fence). Modern ciphers (AES) dono ka mix use karte hain — substitution se **confusion** aur transposition se **diffusion**.' }
      ]
    },
    {
      id: 'sec-symmetric-crypto',
      title: '6. Symmetric-Key Cryptography: Stream vs Block, Feistel, DES, 3DES and AES',
      level: 2,
      blocks: [
        { t: 'p', text: 'In **symmetric-key (secret-key or conventional) cryptography**, the sender and receiver share the **exact same secret key `K`** for both encryption and decryption. Symmetric algorithms rely on fast bitwise operations (XOR, substitutions, shifts and permutations), making them hundreds to thousands of times faster than asymmetric algorithms — which is why all bulk data on the Internet (video streams, HTTPS payloads, disk encryption) is encrypted symmetrically.' },
        { t: 'h', text: 'Stream Ciphers vs Block Ciphers' },
        { t: 'table', title: 'Stream Ciphers vs Block Ciphers', head: ['Feature', 'Stream Cipher', 'Block Cipher'], rows: [
          ['Unit of encryption', '1 bit or 1 byte at a time (XORed with a pseudorandom keystream)', 'Fixed-size block at a time (e.g., 64 bits in DES, 128 bits in AES)'],
          ['Padding required?', 'No — ciphertext length equals plaintext length', 'Yes — last partial block is padded (e.g., PKCS#7) unless used in CTR/CFB/OFB mode'],
          ['Error propagation', 'Low — 1-bit flip in ciphertext affects only that 1 bit of plaintext', 'Higher in ECB/CBC — 1-bit flip corrupts the entire decrypted block'],
          ['Typical speed & use', 'Very fast, low latency; wireless links, real-time audio/video', 'General-purpose bulk encryption, file/disk encryption, TLS'],
          ['Famous algorithms', 'RC4 (deprecated), ChaCha20, Salsa20, A5/1', 'DES, 3DES, AES, Blowfish, IDEA']
        ] },
        { t: 'h', text: 'The Feistel Cipher Structure' },
        { t: 'p', text: 'Designed by Horst Feistel at IBM in the early 1970s, the **Feistel network** is the architectural blueprint behind **DES**, **3DES** and **Blowfish** (note: **AES does NOT use a Feistel network** — AES uses a **Substitution-Permutation Network (SPN)**). In each round `i` of a Feistel cipher, the input block is split into a left half `L_{i-1}` and a right half `R_{i-1}`:' },
        { t: 'formula', name: 'Feistel Round Equations', html: 'L_i = R_(i−1)   |   R_i = L_(i−1) ⊕ F(R_(i−1), K_i)', vars: [
          ['L_i, R_i', 'Left and right halves after round i (32 bits each in DES)'],
          ['F', 'Round function (non-invertible S-boxes + expansion + permutation)'],
          ['K_i', 'Round subkey derived from the master key (48 bits per round in DES)']
        ] },
        { t: 'svg', svg: feistelSvg, title: 'One Round of a Feistel Network (as implemented in DES)', caption: 'Because XOR is self-inverse, decryption runs the exact same hardware/software structure using the round subkeys in reverse order (K16 down to K1) — even when F itself is not invertible.' },
        { t: 'h', text: 'DES, 3DES and AES: Exact Exam Numbers' },
        { t: 'p', text: 'Every Bihar STET and BPSC TRE syllabus expects exact recall of the three landmark symmetric standards published by NIST:' },
        { t: 'table', title: 'Comparison of DES, 3DES and AES', head: ['Parameter', 'DES (1977)', 'Triple DES / 3DES', 'AES / Rijndael (2001)'], rows: [
          ['Internal structure', 'Feistel network', 'Feistel network (3× DES in EDE mode)', 'Substitution-Permutation Network (SPN)'],
          ['Block size', '64 bits (8 bytes)', '64 bits (8 bytes)', '128 bits (16 bytes) — fixed for all variants'],
          ['Key size', '56-bit effective (64 bits with 8 parity bits)', '112-bit (2-key) or 168-bit (3-key) nominal', '128, 192 or 256 bits'],
          ['Number of rounds', '16 rounds', '48 rounds (3 × 16)', '10 (AES-128), 12 (AES-192), 14 (AES-256)'],
          ['Current status', 'Broken (56-bit key brute-forced in hours)', 'Deprecated (slow, vulnerable to Sweet32 on 64-bit blocks)', 'Current global standard (secure, hardware-accelerated via AES-NI)']
        ] },
        { t: 'p', text: 'In **AES**, each 128-bit block is arranged as a `4 × 4` matrix of bytes called the **State**. Every regular round applies four invertible transformations: **SubBytes** (non-linear S-box substitution → confusion), **ShiftRows** (cyclic row shifts → diffusion), **MixColumns** (column matrix mixing → diffusion; omitted in the final round), and **AddRoundKey** (XOR with the round key).' },
        { t: 'p', text: '**Block Cipher Modes of Operation** specify how to encrypt messages longer than one block. Never use **ECB (Electronic Codebook)** mode for real data because identical plaintext blocks produce identical ciphertext blocks (leaking patterns). Instead, use **CBC (Cipher Block Chaining)** with a random Initialisation Vector (IV), **CTR (Counter)** mode (which turns a block cipher into a parallelisable stream cipher), or **GCM (Galois/Counter Mode)**, which provides **Authenticated Encryption (AEAD)** — both confidentiality and integrity in one pass.' },
        { t: 'example', n: '6.1', level: 1, title: 'The Key-Distribution Problem: Symmetric vs Asymmetric Key Counts', problem: 'A university network has `n = 50` faculty members who must be able to exchange confidential messages privately between every possible pair. How many total keys are needed if they use (a) symmetric-key cryptography, versus (b) asymmetric-key cryptography?', recognise: 'Pairwise symmetric keys = n(n − 1)/2; asymmetric key pairs = 2n keys (1 public + 1 private per user).', method: 'Substitute n = 50 into both formulas and compare scaling.', steps: [
          '(a) Symmetric-key cryptography requires one unique shared secret key for every pair of users: `K_{sym} = n(n − 1) / 2 = 50 × 49 / 2 = 1,225` secret keys.',
          '(b) Asymmetric-key cryptography requires only one key pair (1 public + 1 private) per user: `K_{asym} = 2n = 2 × 50 = 100` keys (50 public + 50 private).'
        ], answer: '(a) 1,225 keys for symmetric; (b) 100 keys (50 pairs) for asymmetric.', verify: 'Notice symmetric key count grows quadratically (`O(n^{2})`) — the exact same formula as full-mesh network links! For 1,000 users, symmetric needs 499,500 keys whereas asymmetric needs only 2,000.' },
        { t: 'example', n: '6.2', level: 2, title: 'AES Block Padding and DES vs AES Key-Space Ratio', problem: '(a) A 100-byte file is encrypted using AES-128 in CBC mode with PKCS#7 padding. How many padding bytes are added, and what is the final ciphertext length in bytes? (b) How many times larger is the AES-128 key space than the DES effective key space?', recognise: 'AES block size = 128 bits = 16 bytes; PKCS#7 pads to the next multiple of 16. Key-space ratio = 2^{128} / 2^{56}.', method: 'Find `100 mod 16` to compute padding bytes; subtract exponents for the key-space ratio.', steps: [
          '(a) AES block size = 128 bits / 8 = 16 bytes. Divide 100 by 16: `100 = 6 × 16 + 4` (6 full blocks plus 4 leftover bytes).',
          'Padding needed to complete the 7th block = `16 − 4 = 12` bytes (each byte carries the value `0x0C`).',
          'Final ciphertext size = `7 blocks × 16 bytes/block = 112 bytes`.',
          '(b) DES effective key space = `2^{56}`; AES-128 key space = `2^{128}`.',
          'Ratio = `2^{128} / 2^{56} = 2^{128 − 56} = 2^{72}` (approximately `4.72 × 10^{21}` times larger).'
        ], answer: '(a) 12 padding bytes added; 112 bytes (7 blocks) total. (b) `2^{72}` times larger.', verify: '100 + 12 = 112 = 7 × 16. Note: if a message is already an exact multiple of 16 bytes (e.g., 32 bytes), PKCS#7 still adds a full 16-byte block of `0x10` so the receiver can unambiguously strip padding.' },
        { t: 'callout', kind: 'trap', title: 'Three classic DES/AES traps', text: '1. DES is written as a 64-bit key in hardware, but **8 bits are parity bits**, so its **effective key length is 56 bits** — always pick **56 bits** in exams. 2. AES block size is **always 128 bits**, even for AES-192 and AES-256 (only the *key size* and *rounds* change: 10, 12, 14). 3. **DES uses Feistel; AES uses SPN (not Feistel)**.' },
        { t: 'hinglish', text: '**Hinglish recap:** **Symmetric** me ek hi secret key se encrypt aur decrypt hota hai — bahut fast hai, par key share karna mushkil hai (`n(n-1)/2` keys). **DES** me 64-bit block, **56-bit effective key**, 16 rounds aur Feistel structure hota hai (ab kamzor hai). **AES** aaj ka standard hai: hamesha **128-bit block**, keys **128/192/256 bits**, aur rounds **10/12/14** (SPN structure).' }
      ]
    },
    {
      id: 'sec-asymmetric-rsa-dh',
      title: '7. Asymmetric-Key Cryptography: Diffie–Hellman and RSA',
      level: 3,
      blocks: [
        { t: 'p', text: '**Asymmetric-key (public-key) cryptography**, introduced publicly by Whitfield Diffie and Martin Hellman (1976) and realised for encryption and signatures by Rivest, Shamir and Adleman (RSA, 1977), solves symmetric cryptography\'s biggest headache — **key distribution over an insecure channel**. Instead of one shared secret, every user owns a mathematically linked **key pair**: a **Public Key (`PU`)** published openly to the world, and a **Private Key (`PR`)** kept strictly secret by its owner.' },
        { t: 'svg', svg: symAsymSvg, title: 'Symmetric-Key vs Asymmetric-Key Encryption', caption: 'For confidentiality in asymmetric encryption, the sender encrypts with the receiver\'s PUBLIC key, and only the receiver\'s PRIVATE key can decrypt it.' },
        { t: 'table', title: 'Symmetric vs Asymmetric Cryptography', head: ['Property', 'Symmetric-Key (Secret-Key)', 'Asymmetric-Key (Public-Key)'], rows: [
          ['Keys used', '1 shared secret key for both encryption and decryption', '2 mathematically linked keys: Public key + Private key'],
          ['Total keys for `n` users', '`n(n − 1) / 2` (quadratic growth)', '`2n` (linear growth)'],
          ['Speed & computation', 'Very fast (bitwise ops: XOR, shifts, S-boxes)', 'Slow — 100× to 1,000× slower (big-integer modular exponentiation)'],
          ['Typical key length', '128–256 bits (AES)', '2048–4096 bits (RSA) or 256 bits (ECC)'],
          ['Key distribution', 'Hard — requires a secure pre-shared channel', 'Easy — public keys can be shared openly via certificates'],
          ['Supports digital signatures?', 'No (cannot prove non-repudiation; both sides hold same key)', 'Yes (sign with private key, verify with public key)'],
          ['Primary real-world role', 'Bulk data encryption (HTTPS payload, files, Wi-Fi)', 'Key exchange, authentication and digital signatures']
        ] },
        { t: 'h', text: 'Diffie–Hellman Key Exchange (1976)' },
        { t: 'p', text: '**Diffie–Hellman (DH)** allows two parties (Alice and Bob) who have never met before to establish a **shared secret key over a completely public network**. Its security rests on the **Discrete Logarithm Problem (DLP)**: given a prime `p`, a primitive root (generator) `g`, and `g^{a} mod p`, computing `a` is computationally infeasible for large primes (2048+ bits). Note that classic unauthenticated DH does *not* encrypt messages itself and is vulnerable to **Man-in-the-Middle (MITM)** attacks unless combined with digital certificates/signatures.' },
        { t: 'steps', title: 'Diffie–Hellman Key Exchange Protocol', items: [
          'Alice and Bob publicly agree on a large prime **`p`** and a primitive root **`g`** (`1 < g < p`).',
          'Alice chooses a secret integer **`a`** and sends public value **`A = g^{a} mod p`** to Bob.',
          'Bob chooses a secret integer **`b`** and sends public value **`B = g^{b} mod p`** to Alice.',
          'Alice computes shared secret **`K = B^{a} mod p`**; Bob computes **`K = A^{b} mod p`**. Because `(g^{b})^{a} ≡ (g^{a})^{b} ≡ g^{ab} (mod p)`, both arrive at the exact same secret key `K`.'
        ] },
        { t: 'example', n: '7.1', level: 2, title: 'Diffie–Hellman Key Exchange Worked Numerical', problem: 'In a Diffie–Hellman key exchange, Alice and Bob publicly agree on prime `p = 23` and generator `g = 5`. Alice picks secret `a = 6` and Bob picks secret `b = 15`. Compute the public values `A` and `B` exchanged over the network and verify the shared secret key `K`.', recognise: 'Given `p`, `g`, `a`, `b` → compute `A = g^{a} mod p`, `B = g^{b} mod p`, then `K = B^{a} mod p = A^{b} mod p`.', method: 'Use repeated squaring modulo 23 so intermediate numbers stay small.', steps: [
          'Alice computes `A = 5^{6} mod 23`: `5^{2} = 25 ≡ 2 (mod 23)`, so `5^{6} = (5^{2})^{3} ≡ 2^{3} = 8 (mod 23)`. Alice sends `A = 8`.',
          'Bob computes `B = 5^{15} mod 23`: `5^{15} = 5^{12} × 5^{2} × 5 = (5^{6})^{2} × 2 × 5 ≡ 8^{2} × 10 = 64 × 10 ≡ 18 × 10 = 180 ≡ 19 (mod 23)`. Bob sends `B = 19`.',
          'Alice computes shared key `K = B^{a} mod 23 = 19^{6} mod 23`: since `19 ≡ −4 (mod 23)`, `19^{2} ≡ (−4)^{2} = 16`, `19^{4} ≡ 16^{2} = 256 ≡ 3`, so `19^{6} ≡ 3 × 16 = 48 ≡ 2 (mod 23)`.',
          'Bob computes shared key `K = A^{b} mod 23 = 8^{15} mod 23`: `8^{2} = 64 ≡ 18 ≡ −5`, `8^{4} ≡ 25 ≡ 2`, `8^{8} ≡ 4`, `8^{12} = 8^{8} × 8^{4} ≡ 8`, `8^{15} = 8^{12} × 8^{2} × 8 ≡ 8 × 18 × 8 = 1152 = 50 × 23 + 2 ≡ 2 (mod 23)`.'
        ], answer: '`A = 8`, `B = 19`, and the shared secret key is `K = 2`.', verify: 'Both Alice (`19^{6} mod 23 = 2`) and Bob (`8^{15} mod 23 = 2`) derive `K = 2` without ever transmitting `a`, `b` or `K`.' },
        { t: 'h', text: 'The RSA Algorithm (Rivest, Shamir, Adleman — 1977)' },
        { t: 'p', text: '**RSA** is the most famous public-key cryptosystem and a guaranteed numerical topic in CS exams. Its security rests on the **Integer Factorisation Problem**: multiplying two huge primes `p` and `q` to get `n = p × q` takes microseconds, but factoring a 2048-bit `n` back into `p` and `q` is computationally infeasible with classical computers.' },
        { t: 'formula', name: 'Complete RSA Formulas', html: 'n = p × q  |  φ(n) = (p − 1)(q − 1)  |  e · d ≡ 1 (mod φ(n))  |  C = M^e mod n  |  M = C^d mod n', vars: [
          ['p, q', 'Two distinct secret prime numbers'],
          ['n', 'Modulus (part of both public key `(e, n)` and private key `(d, n)`)'],
          ['φ(n)', 'Euler\'s totient function = `(p − 1)(q − 1)` (kept secret)'],
          ['e', 'Public exponent satisfying `1 < e < φ(n)` and `gcd(e, φ(n)) = 1`'],
          ['d', 'Private exponent (modular multiplicative inverse of `e` modulo `φ(n)`)']
        ] },
        { t: 'example', n: '7.2', level: 1, title: 'RSA Worked Numerical #1 (Small Primes: p = 3, q = 11)', problem: 'Using RSA with `p = 3`, `q = 11` and public exponent `e = 7`: (a) find the public and private keys, (b) encrypt plaintext `M = 2`, and (c) decrypt the resulting ciphertext `C` back to `M`.', recognise: 'Given primes `p`, `q` and `e` → compute `n`, `φ(n)`, find `d` with `e·d mod φ(n) = 1`, then evaluate `C = M^{e} mod n` and `M = C^{d} mod n`.', method: 'Work step by step through the four RSA stages.', steps: [
          'Compute modulus: `n = p × q = 3 × 11 = 33`.',
          'Compute Euler\'s totient: `φ(n) = (3 − 1)(11 − 1) = 2 × 10 = 20`.',
          'Verify `e = 7`: `gcd(7, 20) = 1` (valid).',
          'Find `d` such that `7 × d ≡ 1 (mod 20)`: test `d = 1` (7), `d = 2` (14), `d = 3` (`7 × 3 = 21 = 1 × 20 + 1 ≡ 1`). Thus `d = 3`.',
          'Keys: Public key `PU = (7, 33)`, Private key `PR = (3, 33)`.',
          'Encrypt `M = 2`: `C = 2^{7} mod 33 = 128 mod 33`. Since `33 × 3 = 99`, `128 − 99 = 29`. So `C = 29`.',
          'Decrypt `C = 29`: `M = 29^{3} mod 33`. Note `29 ≡ −4 (mod 33)`, so `29^{3} ≡ (−4)^{3} = −64 ≡ −64 + 66 = 2 (mod 33)`.'
        ], answer: 'Public key `(7, 33)`, Private key `(3, 33)`, Ciphertext `C = 29`, Decrypted plaintext `M = 2`.', verify: '`29^{3} = 24,389 = 739 × 33 + 2`, confirming exact recovery of `M = 2`.' },
        { t: 'example', n: '7.3', level: 2, title: 'RSA Worked Numerical #2 (p = 5, q = 11, e = 3)', problem: 'Given RSA parameters `p = 5`, `q = 11` and `e = 3`, find the private key `d`, encrypt `M = 9`, and verify decryption.', recognise: 'Standard RSA key-generation + encryption/decryption numerical.', method: 'Find `n = 55`, `φ(n) = 40`, solve `3d ≡ 1 (mod 40)`, and use modular exponentiation.', steps: [
          '`n = 5 × 11 = 55`; `φ(n) = (5 − 1)(11 − 1) = 4 × 10 = 40`.',
          'Check `gcd(3, 40) = 1` (valid).',
          'Solve `3d = 1 + 40k`: try `k = 1` → `41` (not divisible by 3); try `k = 2` → `81 = 3 × 27`! Hence `d = 27`.',
          'Public key = `(3, 55)`, Private key = `(27, 55)`.',
          'Encrypt `M = 9`: `C = 9^{3} mod 55 = 729 mod 55`. Since `55 × 13 = 715`, `729 − 715 = 14`. So `C = 14`.',
          'Decrypt `C = 14`: `M = 14^{27} mod 55`. Using binary squaring (`27 = 16 + 8 + 2 + 1`): `14^{1} = 14`, `14^{2} = 196 ≡ 31`, `14^{4} ≡ 31^{2} = 961 ≡ 26`, `14^{8} ≡ 26^{2} = 676 ≡ 16`, `14^{16} ≡ 16^{2} = 256 ≡ 36`. Multiply: `36 × 16 = 576 ≡ 26`; `26 × 31 = 806 ≡ 36`; `36 × 14 = 504 = 9 × 55 + 9 ≡ 9 (mod 55)`.'
        ], answer: '`d = 27`, Ciphertext `C = 14`, Decrypted `M = 9`.', verify: '`3 × 27 = 81 ≡ 1 (mod 40)` and `14^{27} mod 55 = 9`.' },
        { t: 'example', n: '7.4', level: 3, title: 'RSA Worked Numerical #3 (p = 7, q = 13, e = 5)', problem: 'An RSA system chooses `p = 7`, `q = 13` and `e = 5`. Compute `n`, `φ(n)`, `d`, and encrypt the message `M = 10`.', recognise: 'Use the quick exam shortcut `d = (k · φ(n) + 1) / e` by trying `k = 1, 2, 3, …` until the numerator is divisible by `e`.', method: 'Compute `n = 91`, `φ(n) = 72`, find `d`, and compute `10^{5} mod 91`.', steps: [
          '`n = 7 × 13 = 91`; `φ(n) = (7 − 1)(13 − 1) = 6 × 12 = 72`.',
          'Check `gcd(5, 72) = 1` (valid).',
          'Shortcut `d = (72k + 1) / 5`: for `k = 1`, `73` (not divisible by 5); for `k = 2`, `145 / 5 = 29`! So `d = 29`.',
          'Encrypt `M = 10`: `10^{2} = 100 ≡ 9 (mod 91)`; `10^{4} ≡ 9^{2} = 81 ≡ −10 (mod 91)`; `10^{5} = 10^{4} × 10 ≡ (−10) × 10 = −100 ≡ −100 + 182 = 82 (mod 91)`.'
        ], answer: '`n = 91`, `φ(n) = 72`, `d = 29`, and `C = 82`.', verify: '`5 × 29 = 145 = 2 × 72 + 1`, and `100,000 = 1,098 × 91 + 82`; decrypting `82^{29} mod 91` returns `10`.' },
        { t: 'callout', kind: 'shortcut', title: 'Exam shortcut for finding RSA private key `d`', text: 'Instead of running the full Extended Euclidean Algorithm on small exam numbers, use **`d = (k · φ(n) + 1) / e`** and plug in `k = 1, 2, 3, …` until the numerator divides cleanly by `e`. Since `k < e`, you will find `d` in at most `e − 1` tries!' },
        { t: 'hinglish', text: '**Hinglish recap:** **Asymmetric** me do keys hoti hain — **Public key** sabke paas, **Private key** sirf owner ke paas. Secret message bhejne ke liye receiver ki **public key** se encrypt karo aur receiver apni **private key** se decrypt karega. **Diffie–Hellman** se khule network par shared secret key banti hai (`g^{ab} mod p`). **RSA** me 4 steps yaad rakho: `n = pq`, `φ(n) = (p-1)(q-1)`, `e·d ≡ 1 (mod φ(n))`, encrypt `C = M^{e} mod n`, decrypt `M = C^{d} mod n`.' }
      ]
    },
    {
      id: 'sec-hash-functions',
      title: '8. Cryptographic Hash Functions, HMAC and Password Salting',
      level: 2,
      blocks: [
        { t: 'p', text: 'A **cryptographic hash function** `H(M)` takes an input message `M` of *arbitrary length* (a single character, a password or a 4 GB ISO image) and compresses it into a **fixed-length output** called a **message digest**, **hash value** or **fingerprint**. Unlike encryption, a hash function is **keyless and one-way**: there is no decryption key and no "un-hashing" operation.' },
        { t: 'h', text: 'The Four Essential Properties of a Cryptographic Hash' },
        { t: 'list', items: [
          '**Pre-image Resistance (One-Way Property):** Given only a hash digest `h`, it must be computationally infeasible to find *any* input `M` such that `H(M) = h`. This is why stolen password hashes cannot simply be reversed.',
          '**Second Pre-image Resistance (Weak Collision Resistance):** Given a specific message `M_{1}`, it must be computationally infeasible to find a *different* message `M_{2} ≠ M_{1}` that produces the exact same hash `H(M_{2}) = H(M_{1})`. This prevents an attacker from substituting a tampered contract for a legitimate one.',
          '**Collision Resistance (Strong Collision Resistance):** It must be computationally infeasible to find *any* two distinct inputs `M_{1} ≠ M_{2}` at all with `H(M_{1}) = H(M_{2})`. Because of the **Birthday Paradox**, finding a collision in an `n`-bit hash requires roughly `2^{n/2}` evaluations (square root of the output space), whereas finding a pre-image requires `2^{n}`.',
          '**Avalanche Effect:** Flipping even a **single bit** of the input message must change approximately **50% of the output bits** unpredictably, so similar inputs produce completely unrelated digests.'
        ] },
        { t: 'table', title: 'Standard Cryptographic Hash Algorithms', head: ['Algorithm', 'Digest Size (Bits)', 'Hex Length (Chars)', 'Birthday Collision Bound', 'Security Status'], rows: [
          ['MD5 (Rivest, 1992)', '128 bits', '32 hex chars', '`2^{64}` (theoretical)', '**Broken** — practical collisions generated in seconds; never use for security'],
          ['SHA-1 (NIST, 1995)', '160 bits', '40 hex chars', '`2^{80}` (theoretical)', '**Broken / Deprecated** — SHAttered collision (2017); banned in TLS certificates'],
          ['SHA-256 (SHA-2 family)', '256 bits', '64 hex chars', '`2^{128}`', '**Secure & Standard** — widely used in TLS, digital signatures, Git, Bitcoin'],
          ['SHA-512 (SHA-2 family)', '512 bits', '128 hex chars', '`2^{256}`', '**Secure** — high-assurance integrity and 64-bit optimised hashing'],
          ['SHA-3 (Keccak, 2015)', '224 / 256 / 384 / 512 bits', '56 / 64 / 96 / 128 chars', '`2^{n/2}`', '**Secure Modern Standard** — uses sponge construction (independent of SHA-2 design)']
        ] },
        { t: 'h', text: 'HMAC and Password Salting' },
        { t: 'p', text: 'A plain hash `H(M)` checks **integrity** against accidental corruption, but if an attacker modifies *both* the message and its unkeyed hash in transit, the receiver cannot tell. An **HMAC (Hash-based Message Authentication Code)** solves this by combining a **shared secret key `K`** with a cryptographic hash (e.g., `HMAC-SHA256`), guaranteeing both **data integrity** and **message authentication** (only someone who knows `K` can compute the valid tag). Note: HMAC does *not* provide non-repudiation because both sender and receiver share the same key `K`.' },
        { t: 'p', text: 'When storing user passwords in a database, hashing alone (`SHA-256(password)`) has two weaknesses: (1) two users with the same password produce identical hashes, and (2) attackers can look up unsalted hashes instantly using precomputed **Rainbow Tables**. **Password Salting** fixes both by appending a **unique, random string (salt)** to each user\'s password before hashing (`Hash(password || salt)`), storing the salt alongside the hash. Production systems also use intentionally slow, memory-hard **Key Derivation Functions (KDFs)** such as **bcrypt, scrypt, PBKDF2 or Argon2** to defeat GPU brute-force attacks.' },
        { t: 'example', n: '8.1', level: 2, title: 'Digest Lengths, Hex Encoding and Birthday Collision Bounds', problem: '(a) How many hexadecimal characters are required to display an MD5 digest, a SHA-1 digest and a SHA-256 digest? (b) By the Birthday Paradox, approximately how many hash evaluations are needed to find a collision in an ideal 256-bit hash versus an ideal 128-bit hash?', recognise: '1 hex character = 4 bits → Hex length = bits / 4. Ideal birthday collision bound = `2^{n/2}`.', method: 'Divide each digest bit length by 4; halve the bit length for the birthday exponent.', steps: [
          '(a) Since each hexadecimal digit encodes 4 bits: MD5 = `128 / 4 = 32` hex chars; SHA-1 = `160 / 4 = 40` hex chars; SHA-256 = `256 / 4 = 64` hex chars.',
          '(b) For a 128-bit hash, the birthday bound is `2^{128/2} = 2^{64}` operations (already feasible for large clusters, and MD5 has structural flaws making it far worse).',
          'For a 256-bit hash (SHA-256), the birthday bound is `2^{256/2} = 2^{128}` operations — completely beyond all computing power on Earth.'
        ], answer: '(a) MD5: 32 hex chars, SHA-1: 40 hex chars, SHA-256: 64 hex chars. (b) `2^{128}` for 256-bit vs `2^{64}` for 128-bit.', verify: '`32 × 4 = 128`, `40 × 4 = 160`, `64 × 4 = 256`. By the avalanche effect, flipping 1 input bit in SHA-256 flips roughly `256 / 2 = 128` output bits on average.' },
        { t: 'callout', kind: 'exam', title: 'Hash vs Encryption — Never confuse the two', text: '**Encryption** is **two-way** (reversible with a key) and protects **Confidentiality**. **Hashing** is **one-way** (irreversible, fixed-length output) and protects **Integrity**. Always remember: **MD5 = 128 bits (broken)**, **SHA-1 = 160 bits (deprecated)**, **SHA-256 = 256 bits (standard)**, and **salting** defeats **rainbow-table** attacks.' },
        { t: 'hinglish', text: '**Hinglish recap:** **Hash function** one-way machine hai — kitna bhi bada data daalo, fixed size ka digest niklega (MD5 = 128 bit, SHA-1 = 160 bit, SHA-256 = 256 bit). Ek bit badalne par lagbhag 50% output bits badal jaate hain (**Avalanche effect**). **HMAC** me hash ke saath secret key milate hain (integrity + authentication). Password store karte waqt **Salt** milane se **Rainbow table** attack fail ho jata hai.' }
      ]
    },
    {
      id: 'sec-digsig-pki',
      title: '9. Digital Signatures, X.509 Digital Certificates and PKI',
      level: 2,
      blocks: [
        { t: 'p', text: 'Two crucial questions arise once we have asymmetric encryption and hashes: (1) *How do I prove a message really came from Alice and was not altered?* — solved by **Digital Signatures**. (2) *How do I know this public key actually belongs to Alice (or to `sbi.co.in`) and not to an attacker pretending to be them?* — solved by **Digital Certificates** and **Public Key Infrastructure (PKI)**.' },
        { t: 'h', text: 'Digital Signatures: Hash-then-Sign' },
        { t: 'p', text: 'A **digital signature** is a cryptographic value attached to a message that provides three security guarantees simultaneously: **Authentication** (proves the sender\'s identity), **Integrity** (proves the message was not altered in transit) and **Non-repudiation** (the sender cannot later deny signing it, because only they possess their private key). Crucially, a digital signature alone does **not** provide confidentiality — the message itself can remain readable unless also encrypted with the receiver\'s public key or a session key.' },
        { t: 'svg', svg: digSigSvg, title: 'Digital Signature Generation and Verification Pipeline', caption: 'Notice the key reversal compared to encryption: the sender signs the hash with the SENDER\'s private key, and anyone can verify it with the SENDER\'s public key.' },
        { t: 'p', text: 'Why do we sign the **hash** `H(M)` instead of encrypting the entire message `M` with the private key? Two reasons: (1) asymmetric algorithms like RSA are slow and can only operate on inputs smaller than the modulus `n`, whereas `H(M)` is a fixed 256-bit digest; and (2) signing a hash keeps the signature small and fast regardless of whether the document is 1 KB or 1 GB.' },
        { t: 'example', n: '9.1', level: 2, title: 'RSA Digital Signature Signing and Verification Numerical', problem: 'Alice\'s RSA key pair is `Public Key = (e = 3, n = 55)` and `Private Key = (d = 27, n = 55)` (from Example 7.3). Alice wants to sign a contract whose simplified hash value is `h = H(M) = 12`. (a) Compute Alice\'s digital signature `S`. (b) Show how Bob verifies `S` when he receives `(M, S)`. (c) What happens if Mallory tampers with `M` so its hash becomes `13`?', recognise: 'Digital signature uses the **sender\'s private key `d`** to sign (`S = h^{d} mod n`) and the **sender\'s public key `e`** to verify (`h\' = S^{e} mod n`).', method: 'Compute `12^{27} mod 55` for signing, then `S^{3} mod 55` for verification and compare with `H(M)`.', steps: [
          '(a) **Signing (Alice uses Private Key `d = 27`):** `S = 12^{27} mod 55`. Using binary squaring (`27 = 16 + 8 + 2 + 1`): `12^{1} = 12`, `12^{2} = 144 ≡ 34`, `12^{4} ≡ 34^{2} = 1156 ≡ 1`, `12^{8} ≡ 1`, `12^{16} ≡ 1`! Therefore `12^{27} ≡ 1 × 1 × 34 × 12 = 408 = 7 × 55 + 23 ≡ 23 (mod 55)`. Alice sends `(M, S = 23)`.',
          '(b) **Verification (Bob uses Alice\'s Public Key `e = 3`):** Bob computes `h\' = S^{e} mod 55 = 23^{3} mod 55 = 12,167 mod 55`. Since `55 × 221 = 12,155`, `12,167 − 12,155 = 12`. Bob also hashes `M` to get `H(M) = 12`. Because `h\' == H(M)` (`12 == 12`), the signature is **VALID**.',
          '(c) **Tampering check:** If Mallory alters `M` to `M\'` with `H(M\') = 13`, Bob\'s fresh hash (`13`) does not match the recovered hash (`12`), so Bob immediately **rejects** the document.'
        ], answer: '(a) Signature `S = 23`; (b) `23^{3} mod 55 = 12 == H(M)` → valid; (c) `13 ≠ 12` → tampering detected and rejected.', verify: 'Because `12^{4} = 20,736 = 377 × 55 + 1 ≡ 1 (mod 55)`, `12^{27} = (12^{4})^{6} × 12^{3} ≡ 1 × 1728 ≡ 23 (mod 55)`. And `23^{3} = 12,167 = 221 × 55 + 12`.' },
        { t: 'h', text: 'Digital Certificates (X.509) and Public Key Infrastructure (PKI)' },
        { t: 'p', text: 'A **Digital Certificate** is an electronic passport that binds a **public key** to a verified **identity** (a person, organisation or website domain name). The universal standard format is **ITU-T X.509**. Every X.509 certificate contains: the **subject\'s identity** (e.g., `www.bihar.gov.in`), the **subject\'s public key**, **serial number**, **validity period** (Not Before / Not After), **issuer (CA) name**, **signature algorithm**, and the **CA\'s digital signature** over all of those fields.' },
        { t: 'p', text: '**PKI (Public Key Infrastructure)** is the complete ecosystem of policies, hardware, software and trusted authorities that creates, distributes, verifies and revokes digital certificates:' },
        { t: 'list', items: [
          '**Certificate Authority (CA):** The trusted third party that verifies identities, issues X.509 certificates and signs them with the CA\'s own private key (e.g., DigiCert, Let\'s Encrypt, GlobalSign). Browsers and operating systems ship with a pre-installed **Root CA Trust Store**. In India, CAs are licensed and regulated under the **Information Technology Act, 2000** by the **Controller of Certifying Authorities (CCA)** (e.g., eMudhra, Sify, (n)Code Solutions).',
          '**Registration Authority (RA):** Assists the CA by verifying an applicant\'s physical documents and identity before forwarding an approved request to the CA to issue the certificate (an RA does *not* sign certificates itself).',
          '**Certificate Revocation List (CRL):** A periodically published signed list of serial numbers of certificates that were revoked *before* their expiry date (e.g., because a private key was leaked or an employee left).',
          '**OCSP (Online Certificate Status Protocol):** A faster, real-time alternative to downloading bulky CRLs — the client queries an OCSP responder to ask whether a single specific certificate is currently *Good*, *Revoked* or *Unknown* (often optimised via **OCSP Stapling**).'
        ] },
        { t: 'callout', kind: 'trap', title: 'The #1 Public-Key Confusion Trap in Exams', text: 'Keep these two directions crystal clear: **Confidentiality (Encryption)** = encrypt with **RECEIVER\'s Public Key**, decrypt with **RECEIVER\'s Private Key**. **Digital Signature (Auth + Integrity + Non-repudiation)** = sign with **SENDER\'s Private Key**, verify with **SENDER\'s Public Key**. Also remember: a digital signature is *not* a scanned image of a handwritten signature!' },
        { t: 'hinglish', text: '**Hinglish recap:** **Digital Signature** me sender message ka **hash** nikal kar apni **private key** se sign karta hai; receiver sender ki **public key** se verify karta hai — isse **Authentication, Integrity aur Non-repudiation** milta hai (Confidentiality nahi!). **X.509 Digital Certificate** public key ko identity se jodta hai aur ise **CA (Certificate Authority)** sign karta hai. Revoked certificates check karne ke liye **CRL** (list) ya **OCSP** (real-time check) use hota hai. Bharat me CAs ko **IT Act 2000** ke tahat **CCA** license deta hai.' }
      ]
    },
    {
      id: 'sec-transport-https-tls',
      title: '10. Transport Security: SSL, TLS Handshake, HTTPS and Hybrid Encryption',
      level: 2,
      blocks: [
        { t: 'p', text: 'Plain **HTTP** (TCP port **80**) transmits web pages, form inputs, passwords and cookies in **plaintext**, allowing anyone on the same Wi-Fi network or ISP path to read or modify them. **HTTPS (HTTP Secure)** solves this by running HTTP over **TLS (Transport Layer Security)** on TCP port **443**, delivering **Confidentiality**, **Integrity** and **Server Authentication** transparently for every modern website.' },
        { t: 'h', text: 'SSL vs TLS: Evolution and Current Status' },
        { t: 'p', text: '**SSL (Secure Sockets Layer)** was originally developed by **Netscape** in the mid-1990s (SSL 2.0 in 1995, SSL 3.0 in 1996). In 1999, the IETF standardised its successor as **TLS 1.0**, followed by **TLS 1.1**, **TLS 1.2 (2008)** and **TLS 1.3 (2018)**. All versions of SSL (2.0 and 3.0) and early TLS (1.0 and 1.1) are **formally deprecated and insecure** due to attacks such as POODLE and BEAST. Today\'s web relies on **TLS 1.2** and **TLS 1.3** (which trims the handshake to **1-RTT**, drops weak ciphers like RC4/SHA-1/static RSA key exchange, and enforces **Forward Secrecy** via Ephemeral Diffie–Hellman / ECDHE). Even though people casually say "SSL certificate", modern connections actually run **TLS**.' },
        { t: 'svg', svg: tlsHandshakeSvg, title: 'HTTPS / TLS Handshake — Hybrid Encryption in Action', caption: 'TLS combines asymmetric cryptography (for authentication and session-key agreement) with symmetric cryptography (for fast bulk encryption of HTTP data).' },
        { t: 'h', text: 'Why Hybrid Encryption? How the TLS Handshake Works' },
        { t: 'p', text: 'Symmetric encryption is blazingly fast but cannot safely share keys across the open Internet. Asymmetric encryption solves key sharing and authentication but is far too slow to encrypt gigabytes of web traffic. **Hybrid encryption** combines the best of both worlds inside the TLS handshake:' },
        { t: 'steps', title: 'Four Core Stages of a TLS Handshake', items: [
          '**1. Negotiation (`ClientHello` / `ServerHello`):** The browser tells the server which TLS versions and cipher suites it supports (plus a random nonce). The server selects the strongest mutually supported TLS version and cipher suite.',
          '**2. Server Authentication (`Certificate`):** The server sends its **X.509 digital certificate** (containing its domain name, public key and CA signature). The browser verifies the certificate chain up to a trusted **Root CA**, checks the expiry date, ensures the domain name matches the URL bar, and checks revocation (OCSP/CRL).',
          '**3. Key Exchange (Asymmetric Phase):** Using **ECDHE** (Elliptic-Curve Diffie–Hellman Ephemeral — mandatory in TLS 1.3) or RSA key exchange (in older TLS 1.2), client and server establish a fresh, unique **symmetric session key** without transmitting it in plaintext. With ECDHE, even if the server\'s long-term private key is stolen years later, past recorded traffic cannot be decrypted (**Perfect Forward Secrecy**).',
          '**4. Encrypted Bulk Data (Symmetric Phase):** Both sides switch to fast **authenticated symmetric encryption** (such as **AES-128-GCM**, **AES-256-GCM** or **ChaCha20-Poly1305**) using the derived session key. Every HTTP request and response is now encrypted and integrity-checked.'
        ] },
        { t: 'example', n: '10.1', level: 2, title: 'Hybrid Encryption: Why TLS Does Not Use RSA for a 10 MB Download', problem: 'Suppose a server can encrypt bulk data with **AES-256-GCM** at `500 MB/s`, whereas **RSA-2048** processes data at roughly `0.5 MB/s` (1,000× slower). Compare the time spent encrypting a `10 MB` PDF download using (a) pure RSA-2048 vs (b) TLS hybrid encryption (one 2 ms ECDHE/RSA handshake to agree on a 256-bit AES session key + AES-256-GCM for the 10 MB file).', recognise: 'Hybrid encryption pays the asymmetric cost **once** for a tiny session key, then uses symmetric encryption for the bulk payload.', method: 'Compute `Size / Throughput` for pure RSA vs `Handshake time + Size / AES throughput` for hybrid TLS.', steps: [
          '(a) Pure RSA-2048 time = `10 MB / 0.5 MB/s = 20 seconds` (20,000 ms) of heavy CPU load — completely unusable for a busy web server.',
          '(b) Hybrid TLS time: asymmetric key exchange = `2 ms` (`0.002 s`); AES-256-GCM encryption of 10 MB = `10 MB / 500 MB/s = 0.020 s` (`20 ms`).',
          'Total hybrid time = `2 ms + 20 ms = 22 ms` (0.022 seconds) — over **900× faster** than pure RSA while still solving key distribution securely.'
        ], answer: 'Pure RSA: 20 seconds (20,000 ms); Hybrid TLS: 22 ms (~909× faster).', verify: '`20,000 ms / 22 ms ≈ 909.1`. This is why every real protocol (HTTPS/TLS, SSH, PGP/GPG, IPsec) uses hybrid encryption.' },
        { t: 'callout', kind: 'mistake', title: 'What the HTTPS padlock DOES and DOES NOT mean', text: 'The browser padlock confirms **encrypted transit (HTTPS/TLS)** and a **valid CA-signed certificate for that exact domain name**. It does **NOT** guarantee that the website is honest or safe — phishing sites regularly obtain free valid TLS certificates (e.g., for `sbi-verify-login.example`) and display a padlock! Always verify the **domain name** itself.' },
        { t: 'hinglish', text: '**Hinglish recap:** **HTTP** port **80** par plaintext bhejta hai; **HTTPS** (HTTP over **TLS**) port **443** par encrypted traffic bhejta hai. Purana **SSL** (Netscape) ab unsafe hai — aaj **TLS 1.2 / 1.3** chalta hai. TLS me **Hybrid Encryption** hoti hai: pehle **Asymmetric** crypto (certificate + ECDHE/RSA) se authentication aur session key banti hai, phir poora data fast **Symmetric** crypto (AES-GCM) se encrypt hota hai. Padlock ka matlab sirf connection encrypted hai — phishing site par bhi padlock ho sakta hai!' }
      ]
    },
    {
      id: 'sec-exam-revision',
      title: '11. Exam Facts, Common Traps and Revision Strategy',
      level: 1,
      blocks: [
        { t: 'p', text: 'Both **Bihar STET Paper II (Computer Science)** and **BPSC TRE CS** draw 4 to 8 direct, high-scoring questions from **SEC.1** and **SEC.2**. Nearly every question falls into one of five repeating archetypes: (1) CIA/AAA/factor identification, (2) malware and attack classification, (3) exact cipher and hash parameters (bits, blocks, rounds, ports), (4) small-prime RSA / Caesar / key-count numericals, and (5) public vs private key roles in encryption vs digital signatures.' },
        { t: 'h', text: 'High-Yield Quick-Check Fact Table' },
        { t: 'table', title: 'Must-Memorise Numbers and Standards for SEC.1 & SEC.2', head: ['Topic / Standard', 'Exact Exam Fact'], rows: [
          ['DES', '64-bit block, **56-bit effective key** (64 bits with 8 parity), **16 rounds**, Feistel structure, broken'],
          ['3DES', '64-bit block, 112-bit (2-key) or 168-bit (3-key), 48 rounds, deprecated'],
          ['AES (Rijndael)', '**128-bit block** (always), keys **128 / 192 / 256 bits**, rounds **10 / 12 / 14**, SPN (not Feistel)'],
          ['Pairwise keys (`n` users)', 'Symmetric: **`n(n − 1) / 2`**; Asymmetric: **`2n`**'],
          ['Hash digest lengths', '**MD5 = 128 bits** (32 hex, broken); **SHA-1 = 160 bits** (40 hex, broken); **SHA-256 = 256 bits** (64 hex); **SHA-512 = 512 bits**'],
          ['Certificates & PKI', 'Standard format: **X.509**; issued by **CA**; revoked via **CRL / OCSP**; Indian regulator: **CCA** under **IT Act, 2000**'],
          ['Transport ports', '**HTTP = TCP 80**, **HTTPS (HTTP over TLS) = TCP 443**, **SSH = TCP 22**'],
          ['RSA hardness vs DH hardness', '**RSA** → Integer factorisation (`n = pq`); **Diffie–Hellman** → Discrete Logarithm Problem (`g^{a} mod p`)']
        ] },
        { t: 'h', text: 'Top Seven Exam Traps to Watch Out For' },
        { t: 'list', items: [
          '**Trap 1 — Key direction in Encryption vs Signature:** Confidentiality uses the **receiver\'s public key** (decrypted by receiver\'s private key). Digital signatures use the **sender\'s private key** (verified by sender\'s public key). Reversing these is the #1 lost mark in cryptography.',
          '**Trap 2 — DES 56-bit vs 64-bit:** DES block size is 64 bits, and raw key input is 64 bits, but **effective key length is 56 bits** because 8 bits are parity bits.',
          '**Trap 3 — AES block size with 256-bit key:** Even AES-256 has a **128-bit block size** (not 256-bit!). Only the key length and round count (14) change.',
          '**Trap 4 — Password + PIN as 2FA:** Two knowledge factors do **not** make 2FA; 2FA requires two *different* categories (e.g., password + OTP token or fingerprint).',
          '**Trap 5 — Virus vs Worm vs Trojan:** Virus needs a host file; Worm self-propagates standalone over networks; Trojan disguises itself as useful software and does *not* self-replicate.',
          '**Trap 6 — Hashing as Encryption:** Hashing is **one-way** and cannot be decrypted; it ensures **Integrity**, not Confidentiality.',
          '**Trap 7 — HTTPS Padlock = Safe Website:** The padlock guarantees encrypted transport and domain-certificate validity, *not* that the website owner is trustworthy.'
        ] },
        { t: 'h', text: '3-Pass Revision Strategy Before Exam Day' },
        { t: 'steps', title: 'How to Master SEC.1 & SEC.2 in 45 Minutes of Revision', items: [
          '**Pass 1 (15 min — Tables & Numbers):** Drill the Malware table (Topic 2), Web Attacks table (Topic 4), DES/AES/Hash numbers table (Topic 11) and the Formula Sheet below.',
          '**Pass 2 (15 min — Hand-Solved Numericals):** Re-solve one Caesar shift, one pairwise key count (`n(n − 1)/2` vs `2n`), one Diffie–Hellman exchange (`p = 23, g = 5`), and one complete RSA key-gen + encrypt/decrypt (`p = 3, q = 11, e = 7`) on paper without peeking.',
          '**Pass 3 (15 min — Active Recall):** Flip through all 18 flashcards and complete the 36 practice MCQs below, paying close attention to the Hard (`H`) questions on RSA, birthday bounds and key-direction traps.'
        ] },
        { t: 'callout', kind: 'shortcut', title: 'One-minute memory anchor for the whole chapter', text: '**CIA** = Keep secret, Keep intact, Keep running. **AAA** = Who, What, Log. **Web fixes** = SQLi→Prepared, XSS→Encode/CSP, CSRF→Token/SameSite. **DES/AES** = 64-56-16 vs 128-(128/192/256)-(10/12/14). **Keys** = Encrypt with *Their Public*, Sign with *My Private*. **HTTPS** = Port 443, Asymmetric handshake + Symmetric bulk.' },
        { t: 'hinglish', text: '**Hinglish recap:** Exam se pehle teen cheezein pakki kar lo — (1) **Numbers:** DES (64/56/16), AES (128 block, 128-192-256 key, 10-12-14 rounds), MD5 (128), SHA-1 (160), SHA-256 (256), HTTPS (port 443); (2) **Key direction:** Encrypt = Receiver Public, Sign = Sender Private; (3) **RSA aur key-count numericals** (`n(n-1)/2` vs `2n`) haath se 2 baar solve karke jao.' }
      ]
    }
  ],
  summary: {
    points: [
      'The **CIA triad** (Confidentiality, Integrity, Availability) defines core security goals; **AAA** (Authentication, Authorisation, Accounting) and **Non-repudiation** govern identity, access and accountability.',
      '**Malware** differs by propagation and payload: viruses need a host, worms self-propagate over networks, Trojans masquerade without self-replicating, ransomware encrypts for extortion, rootkits hide privileged access, and botnets power DDoS attacks.',
      '**Passive attacks** (sniffing) violate Confidentiality and are prevented by encryption; **active attacks** (MITM, spoofing, DoS/DDoS) violate Integrity/Availability.',
      'Core web defences: **SQLi** → prepared statements; **XSS** → output encoding + CSP; **CSRF** → anti-CSRF tokens + `SameSite`; **Session hijacking** → HTTPS (`Secure`), `HttpOnly`, random/regenerated session IDs.',
      '**Kerckhoffs\'s principle** states that security must depend only on the secrecy of the **key**, not the algorithm. Classical ciphers use **substitution** (Caesar, Vigenère) and **transposition** (Rail Fence).',
      '**Symmetric ciphers** share one key (`n(n − 1)/2` keys for `n` users) and are fast: **DES** (64-bit block, 56-bit effective key, 16 rounds, Feistel) is broken; **AES** (128-bit block, 128/192/256-bit keys, 10/12/14 rounds, SPN) is the standard.',
      '**Asymmetric ciphers** use `2n` keys (public + private pairs): **Diffie–Hellman** establishes shared secrets (`g^{ab} mod p`); **RSA** computes `n = pq`, `φ(n) = (p − 1)(q − 1)`, `e·d ≡ 1 (mod φ(n))`, `C = M^{e} mod n`, `M = C^{d} mod n`.',
      '**Cryptographic hashes** are one-way fixed-length digests (**MD5** 128-bit broken, **SHA-1** 160-bit broken, **SHA-256** 256-bit standard); **HMAC** adds a shared key, and **salting** defeats rainbow tables.',
      '**Digital signatures** sign `H(M)` with the **sender\'s private key** for authentication, integrity and non-repudiation; **X.509 certificates** signed by a **CA** bind public keys to identities inside **PKI** (with RA, CRL, OCSP).',
      '**HTTPS** (HTTP over **TLS**, TCP port **443**) uses **hybrid encryption**: asymmetric cryptography for certificate verification and session-key exchange, followed by fast symmetric encryption (AES-GCM) for bulk data.'
    ],
    terms: [
      ['CIA Triad', 'Confidentiality, Integrity and Availability — the three core objectives of information security.'],
      ['AAA', 'Authentication (who you are), Authorisation (what you may do) and Accounting (audit trail of actions).'],
      ['Non-repudiation', 'Assurance that the sender of a message cannot later deny having sent it, provided by digital signatures.'],
      ['Kerckhoffs\'s Principle', 'A cryptosystem must remain secure even if the algorithm is public, relying solely on key secrecy.'],
      ['Feistel Network', 'Iterative block-cipher structure (used in DES) where decryption uses the exact same circuit with reversed subkeys.'],
      ['Euler\'s Totient φ(n)', 'For RSA modulus `n = p × q` (distinct primes), `φ(n) = (p − 1)(q − 1)`.'],
      ['Avalanche Effect', 'A 1-bit change in hash/cipher input causes ~50% of output bits to flip unpredictably.'],
      ['HMAC', 'Hash-based Message Authentication Code combining a secret key with a hash for integrity and authentication.'],
      ['X.509 Certificate', 'Standard digital certificate format issued and signed by a CA binding an entity\'s identity to its public key.'],
      ['Hybrid Encryption', 'Combining asymmetric key exchange/authentication with fast symmetric bulk encryption (as in TLS/HTTPS).']
    ],
    mistakes: [
      'Confusing Authentication (identity check) with Authorisation (permission check), or calling password + PIN "two-factor authentication".',
      'Stating DES has a 64-bit effective key (correct effective key = **56 bits**) or AES-256 has a 256-bit block size (correct block size = **128 bits**).',
      'Swapping public/private keys: encrypting with the sender\'s private key does NOT give confidentiality (anyone has the sender\'s public key); it creates a **signature**.',
      'Assuming a cryptographic hash can be decrypted or that HMAC provides non-repudiation.',
      'Believing the HTTPS padlock proves a website is trustworthy rather than merely encrypted with a valid domain certificate.'
    ]
  },
  formulaSheet: [
    ['Availability downtime (1 year)', 'Downtime = (1 − Availability) × 525,600 minutes'],
    ['Brute-force search space', 'Combinations = N^{L} (N = alphabet size, L = password length)'],
    ['Caesar cipher (A = 0…25)', 'Encrypt: C = (P + k) mod 26;  Decrypt: P = (C − k) mod 26'],
    ['Vigenère cipher', 'C_{i} = (P_{i} + K_{i}) mod 26;  P_{i} = (C_{i} − K_{i}) mod 26'],
    ['Pairwise keys for n users', 'Symmetric: n(n − 1) / 2;   Asymmetric: 2n (n key pairs)'],
    ['Feistel round equations', 'L_{i} = R_{i−1};   R_{i} = L_{i−1} ⊕ F(R_{i−1}, K_{i})'],
    ['DES / 3DES / AES specs', 'DES: 64b block, 56b key, 16 rds;  AES: 128b block, 128/192/256b key, 10/12/14 rds'],
    ['Diffie–Hellman exchange', 'A = g^{a} mod p,  B = g^{b} mod p,  Shared K = B^{a} mod p = A^{b} mod p'],
    ['RSA key generation', 'n = p × q;  φ(n) = (p − 1)(q − 1);  gcd(e, φ(n)) = 1;  e · d ≡ 1 (mod φ(n))'],
    ['RSA encrypt / decrypt', 'Ciphertext C = M^{e} mod n;   Plaintext M = C^{d} mod n'],
    ['RSA digital signature', 'Sign: S = H(M)^{d} mod n (private);   Verify: H(M) == S^{e} mod n (public)'],
    ['Hash hex length & birthday bound', 'Hex chars = n / 4;   Ideal collision bound ≈ 2^{n/2} (n = digest bits)']
  ],
  exam: {
    focus: [
      'Direct MCQs mapping attacks and controls to CIA pillars, AAA stages, authentication factors and non-repudiation.',
      'Malware identification (virus vs worm vs Trojan vs ransomware vs rootkit vs botnet) and passive vs active attack classification.',
      'Web-attack mechanisms and exact fixes (SQLi → prepared statements, XSS → output encoding/CSP, CSRF → anti-CSRF token/SameSite).',
      'Exact parameters of DES (64/56/16), 3DES, AES (128 block; 128/192/256 key; 10/12/14 rounds), MD5 (128), SHA-1 (160) and SHA-256 (256).',
      'Small-prime RSA key generation (`n`, `φ(n)`, `d`), encryption/decryption, Diffie–Hellman shared secret, Caesar shift and pairwise key-count numericals.',
      'Digital signature key direction, X.509 / PKI roles (CA, RA, CRL, OCSP, Indian CCA) and HTTPS/TLS hybrid handshake on port 443.'
    ],
    note: 'No official STET/TRE PYQ texts are included because verified papers with official keys are not in the repository; all 36 practice items below are AI-generated (labelled) and programmatically verified.'
  },
  sources: [
    { label: 'William Stallings, Cryptography and Network Security: Principles and Practice, 7th ed. (Chapters 1–3, 5–12, 14, 17)' },
    { label: 'Behrouz A. Forouzan & Debdeep Mukhopadhyay, Cryptography and Network Security, 3rd ed.' },
    { label: 'NIST FIPS 197 (AES), FIPS 180-4 (SHA-2), FIPS 202 (SHA-3) and RFC 8446 (TLS 1.3)' },
    { label: 'NCERT Class 12 Computer Science — Chapter 12 (Security Aspects) & Information Technology Act, 2000 (CCA India)' },
    { label: 'OWASP Top 10 Web Application Security Risks (Injection, XSS, CSRF, Broken Authentication)' }
  ],
  practice: [
    { id: 'p1', type: 'mcq', difficulty: 'E', q: 'Which pillar of the CIA triad is primarily violated when an attacker reads unencrypted passwords by sniffing public Wi-Fi traffic?', options: ['Confidentiality', 'Integrity', 'Availability', 'Non-repudiation'], answer: 0, explain: 'Unauthorised reading or disclosure of sensitive data violates Confidentiality.', label: 'AI-generated practice' },
    { id: 'p2', type: 'mcq', difficulty: 'E', q: 'Ensuring that authorised users can access an online portal without disruption during a DDoS attack protects:', options: ['Confidentiality', 'Integrity', 'Availability', 'Authorisation'], answer: 2, explain: 'Availability ensures systems and data remain accessible to legitimate users when needed.', label: 'AI-generated practice' },
    { id: 'p3', type: 'mcq', difficulty: 'E', q: 'In the AAA security framework, determining whether a logged-in user has read-only or write permission on a file is called:', options: ['Authentication', 'Authorisation', 'Accounting', 'Auditing'], answer: 1, explain: 'Authentication checks identity; Authorisation enforces what actions that identity is permitted to perform.', label: 'AI-generated practice' },
    { id: 'p4', type: 'mcq', difficulty: 'M', q: 'Which login combination represents TRUE Two-Factor Authentication (2FA)?', options: ['Password + security question', 'PIN + pattern lock', 'Password + SMS/app OTP on mobile phone', 'Username + password'], answer: 2, explain: 'Password (something you know) + OTP on a phone (something you have) combines two distinct authentication factor categories.', label: 'AI-generated practice' },
    { id: 'p5', type: 'mcq', difficulty: 'E', q: 'Which security property prevents a sender from falsely claiming later that they never signed or sent a message?', options: ['Confidentiality', 'Availability', 'Non-repudiation', 'Obfuscation'], answer: 2, explain: 'Non-repudiation (achieved via digital signatures) binds an action to the signer so it cannot be denied later.', label: 'AI-generated practice' },
    { id: 'p6', type: 'mcq', difficulty: 'E', q: 'Which type of malware is a standalone program that self-replicates and spreads across networks automatically without attaching to a host file?', options: ['Virus', 'Worm', 'Trojan horse', 'Adware'], answer: 1, explain: 'A worm is standalone and self-propagates over networks without needing a host program or user execution.', label: 'AI-generated practice' },
    { id: 'p7', type: 'mcq', difficulty: 'E', q: 'A malicious program disguised as a free PDF converter that opens a backdoor when installed, but does NOT self-replicate, is a:', options: ['Worm', 'Boot-sector virus', 'Trojan horse', 'Logic bomb'], answer: 2, explain: 'A Trojan horse masquerades as useful software to trick the user and does not self-replicate.', label: 'AI-generated practice' },
    { id: 'p8', type: 'mcq', difficulty: 'E', q: 'WannaCry (2017), which encrypted victims\' files and demanded Bitcoin payment while spreading via SMB, is a famous example of:', options: ['Spyware', 'Adware', 'Ransomware', 'Keylogger'], answer: 2, explain: 'WannaCry is crypto-ransomware (combined with worm propagation via EternalBlue) that encrypts files and demands ransom.', label: 'AI-generated practice' },
    { id: 'p9', type: 'mcq', difficulty: 'M', q: 'Which malware operates deep inside the operating system kernel to conceal malicious processes, files and backdoors from administrators and antivirus tools?', options: ['Adware', 'Rootkit', 'Keylogger', 'Macro virus'], answer: 1, explain: 'A rootkit hides deep within the OS/kernel to maintain stealthy privileged access.', label: 'AI-generated practice' },
    { id: 'p10', type: 'mcq', difficulty: 'E', q: 'A large network of infected computers ("zombies") remotely controlled by an attacker to launch DDoS floods is called a:', options: ['Firewall', 'Honeypot', 'Botnet', 'Sandbox'], answer: 2, explain: 'A botnet is a fleet of compromised hosts (bots/zombies) coordinated by a command-and-control server.', label: 'AI-generated practice' },
    { id: 'p11', type: 'mcq', difficulty: 'E', q: 'Which of the following is a PASSIVE network attack?', options: ['Man-in-the-Middle (MITM) modification', 'TCP SYN flood (DoS)', 'Packet sniffing / eavesdropping', 'ARP spoofing'], answer: 2, explain: 'Pure packet sniffing only observes traffic without altering packets, making it a passive attack.', label: 'AI-generated practice' },
    { id: 'p12', type: 'mcq', difficulty: 'E', q: 'Fraudulent text messages (SMS) tricking victims into clicking fake bank-KYC links are specifically called:', options: ['Vishing', 'Smishing', 'Whaling', 'Spoofing'], answer: 1, explain: 'Smishing = SMS phishing; Vishing = voice phishing; Whaling = targeting top executives.', label: 'AI-generated practice' },
    { id: 'p13', type: 'mcq', difficulty: 'M', q: 'A targeted phishing email crafted specifically for the finance manager of one company using researched details is known as:', options: ['Smishing', 'Spear phishing', 'Packet sniffing', 'DNS poisoning'], answer: 1, explain: 'Spear phishing targets a specific individual or organisation using tailored personal context.', label: 'AI-generated practice' },
    { id: 'p14', type: 'mcq', difficulty: 'M', q: 'Which attack corrupts a DNS resolver\'s cache so that a legitimate domain name resolves to an attacker-controlled IP address?', options: ['MAC spoofing', 'DNS spoofing (cache poisoning)', 'Credential stuffing', 'Brute-force attack'], answer: 1, explain: 'DNS spoofing / cache poisoning injects forged IP mappings into a DNS cache to redirect victims.', label: 'AI-generated practice' },
    { id: 'p15', type: 'mcq', difficulty: 'M', q: 'What is the most effective primary defence against SQL Injection (SQLi) in web applications?', options: ['Using HTTPS instead of HTTP', 'Parameterised queries (prepared statements)', 'Setting the SameSite cookie attribute', 'Disabling JavaScript in the browser'], answer: 1, explain: 'Prepared statements separate SQL command structure from user-supplied data so input is never executed as SQL.', label: 'AI-generated practice' },
    { id: 'p16', type: 'mcq', difficulty: 'M', q: 'In which type of Cross-Site Scripting (XSS) is the malicious script saved permanently in the website\'s database and executed by every visitor who views that page?', options: ['Reflected XSS', 'Stored (Persistent) XSS', 'CSRF', 'Session fixation'], answer: 1, explain: 'Stored (persistent) XSS saves the payload on the server (e.g., in comments or profiles) so every viewer executes it.', label: 'AI-generated practice' },
    { id: 'p17', type: 'mcq', difficulty: 'M', q: 'Which attack tricks a logged-in user\'s browser into sending an unintended state-changing request to a trusted website using the user\'s existing cookies?', options: ['SQL Injection', 'CSRF (Cross-Site Request Forgery)', 'Packet sniffing', 'Dictionary attack'], answer: 1, explain: 'CSRF exploits the website\'s trust in the user\'s browser cookies; mitigated by anti-CSRF tokens and SameSite cookies.', label: 'AI-generated practice' },
    { id: 'p18', type: 'mcq', difficulty: 'M', q: 'Setting the `HttpOnly` flag on a session cookie primarily protects against session hijacking via:', options: ['Brute-force password cracking', 'JavaScript theft during an XSS attack', 'DDoS amplification', 'DNS spoofing'], answer: 1, explain: '`HttpOnly` prevents client-side JavaScript (`document.cookie`) from reading the session cookie even if XSS occurs.', label: 'AI-generated practice' },
    { id: 'p19', type: 'mcq', difficulty: 'E', q: 'Kerckhoffs\'s principle in cryptography states that a cryptosystem should remain secure even if:', options: ['The secret key is published openly', 'Everything about the system except the key is public knowledge', 'No encryption key is used at all', 'Only one user knows the algorithm'], answer: 1, explain: 'Kerckhoffs\'s principle holds that security must depend strictly on the secrecy of the key, not on hiding the algorithm.', label: 'AI-generated practice' },
    { id: 'p20', type: 'mcq', difficulty: 'E', q: 'Using a Caesar cipher with shift `k = 5` (`A = 0, …, Z = 25`), what is the ciphertext for `EXAM`?', options: ['JCFR', 'JCDR', 'IDFQ', 'KDFS'], answer: 0, explain: 'E(4)+5=9(J), X(23)+5=28≡2(C), A(0)+5=5(F), M(12)+5=17(R) → `JCFR`.', label: 'AI-generated practice' },
    { id: 'p21', type: 'mcq', difficulty: 'M', q: 'A cipher that keeps all original plaintext letters unchanged but rearranges their positions (such as Rail Fence) is a:', options: ['Monoalphabetic substitution cipher', 'Polyalphabetic substitution cipher', 'Transposition cipher', 'Stream cipher'], answer: 2, explain: 'Transposition ciphers permute letter positions without substituting the characters themselves.', label: 'AI-generated practice' },
    { id: 'p22', type: 'mcq', difficulty: 'E', q: 'What are the block size, effective key size and number of rounds in the Data Encryption Standard (DES)?', options: ['128-bit block, 128-bit key, 10 rounds', '64-bit block, 56-bit key, 16 rounds', '64-bit block, 64-bit key, 12 rounds', '128-bit block, 56-bit key, 16 rounds'], answer: 1, explain: 'DES operates on 64-bit blocks with a 56-bit effective key (plus 8 parity bits) across 16 Feistel rounds.', label: 'AI-generated practice' },
    { id: 'p23', type: 'mcq', difficulty: 'E', q: 'What are the block size and round counts for AES-128, AES-192 and AES-256 respectively?', options: ['128-bit block; 10, 12 and 14 rounds', '64-bit block; 10, 12 and 14 rounds', '128/192/256-bit blocks; 16 rounds each', '256-bit block; 10, 12 and 14 rounds'], answer: 0, explain: 'AES always uses a fixed 128-bit block size, with 10 rounds (128-bit key), 12 rounds (192-bit key) and 14 rounds (256-bit key).', label: 'AI-generated practice' },
    { id: 'p24', type: 'mcq', difficulty: 'M', q: 'How many secret keys are needed for `n = 20` users to communicate privately in pairs using symmetric-key cryptography?', options: ['20', '40', '190', '380'], answer: 2, explain: 'Pairwise symmetric keys = `n(n − 1) / 2 = 20 × 19 / 2 = 190` keys.', label: 'AI-generated practice' },
    { id: 'p25', type: 'mcq', difficulty: 'M', q: 'Which statement accurately distinguishes DES from AES in internal architecture?', options: ['Both DES and AES use a Feistel network', 'DES uses a Feistel network; AES uses a Substitution-Permutation Network (SPN)', 'DES uses an SPN; AES uses a Feistel network', 'Both DES and AES are stream ciphers'], answer: 1, explain: 'DES is a classic 16-round Feistel cipher, whereas AES (Rijndael) is a Substitution-Permutation Network (SPN).', label: 'AI-generated practice' },
    { id: 'p26', type: 'mcq', difficulty: 'M', q: 'To send a CONFIDENTIAL message to Bob using asymmetric-key cryptography, Alice must encrypt the message with:', options: ['Alice\'s private key', 'Alice\'s public key', 'Bob\'s public key', 'Bob\'s private key'], answer: 2, explain: 'Encrypting with Bob\'s public key ensures that only Bob (using his private key) can decrypt the message.', label: 'AI-generated practice' },
    { id: 'p27', type: 'mcq', difficulty: 'H', q: 'In RSA, if `p = 3`, `q = 7` and public exponent `e = 5`, what are `n`, `φ(n)` and the private exponent `d`?', options: ['n = 21, φ(n) = 12, d = 5', 'n = 21, φ(n) = 12, d = 7', 'n = 21, φ(n) = 20, d = 4', 'n = 10, φ(n) = 12, d = 5'], answer: 0, explain: '`n = 3 × 7 = 21`, `φ(n) = (3 − 1)(7 − 1) = 12`. We need `5d ≡ 1 (mod 12)`: `5 × 5 = 25 = 2 × 12 + 1 ≡ 1`, so `d = 5`.', label: 'AI-generated practice' },
    { id: 'p28', type: 'mcq', difficulty: 'H', q: 'In RSA with `p = 5`, `q = 11` and `e = 7`, what is the private key exponent `d`?', options: ['3', '17', '23', '27'], answer: 2, explain: '`φ(n) = 4 × 10 = 40`. Solve `7d ≡ 1 (mod 40)`: `7 × 23 = 161 = 4 × 40 + 1 ≡ 1`, so `d = 23`.', label: 'AI-generated practice' },
    { id: 'p29', type: 'mcq', difficulty: 'H', q: 'In Diffie–Hellman with `p = 11`, `g = 2`, Alice\'s secret `a = 3` and Bob\'s secret `b = 4`, what is the shared secret key `K`?', options: ['4', '5', '8', '9'], answer: 0, explain: '`A = 2^{3} mod 11 = 8`; `B = 2^{4} mod 11 = 5`. Shared `K = B^{a} mod 11 = 5^{3} mod 11 = 125 mod 11 = 4` (check: `8^{4} mod 11 = 4096 mod 11 = 4`).', label: 'AI-generated practice' },
    { id: 'p30', type: 'mcq', difficulty: 'E', q: 'What are the digest bit lengths of MD5, SHA-1 and SHA-256 respectively?', options: ['64, 128, 256 bits', '128, 160, 256 bits', '128, 256, 512 bits', '160, 256, 512 bits'], answer: 1, explain: 'MD5 outputs 128 bits (32 hex), SHA-1 outputs 160 bits (40 hex), and SHA-256 outputs 256 bits (64 hex).', label: 'AI-generated practice' },
    { id: 'p31', type: 'mcq', difficulty: 'M', q: 'In a cryptographic hash function, the property that flipping a single input bit changes roughly 50% of the output bits is called the:', options: ['Birthday paradox', 'Avalanche effect', 'Diffusion trap', 'Padding oracle'], answer: 1, explain: 'The avalanche effect guarantees that tiny input changes produce completely uncorrelated output digests.', label: 'AI-generated practice' },
    { id: 'p32', type: 'mcq', difficulty: 'M', q: 'Why do secure systems add a unique random "salt" to every user\'s password before hashing it?', options: ['To compress the database size', 'To allow the server to decrypt passwords when users forget them', 'To defeat precomputed rainbow tables and hide identical passwords', 'To replace HTTPS encryption'], answer: 2, explain: 'Unique per-user salts make identical passwords hash differently and render precomputed rainbow tables useless.', label: 'AI-generated practice' },
    { id: 'p33', type: 'mcq', difficulty: 'M', q: 'How is a digital signature created by the sender and verified by the receiver?', options: ['Signed with receiver\'s public key; verified with receiver\'s private key', 'Signed with sender\'s private key; verified with sender\'s public key', 'Signed with sender\'s public key; verified with sender\'s private key', 'Signed and verified using the same symmetric AES key'], answer: 1, explain: 'The sender hashes the message and signs the digest with their own private key; anyone verifies it using the sender\'s public key.', label: 'AI-generated practice' },
    { id: 'p34', type: 'mcq', difficulty: 'E', q: 'What is the international standard format for public-key digital certificates used in PKI and HTTPS?', options: ['IEEE 802.11', 'ITU-T X.509', 'ISO 9001', 'RFC 791'], answer: 1, explain: 'X.509 defines the standard fields and structure of digital certificates issued by Certificate Authorities.', label: 'AI-generated practice' },
    { id: 'p35', type: 'mcq', difficulty: 'M', q: 'Which PKI protocol allows a browser to check in real time whether a specific digital certificate has been revoked, without downloading an entire CRL?', options: ['ARP', 'OCSP', 'SMTP', 'SNMP'], answer: 1, explain: 'OCSP (Online Certificate Status Protocol) queries a responder in real time for a single certificate\'s revocation status.', label: 'AI-generated practice' },
    { id: 'p36', type: 'mcq', difficulty: 'H', q: 'Which statement BEST describes how HTTPS (port 443) uses cryptography during a web session?', options: ['It uses only RSA to encrypt every HTTP packet for maximum security', 'It uses only AES because asymmetric cryptography cannot run over TCP', 'It uses asymmetric cryptography during the TLS handshake for authentication/key exchange, then fast symmetric encryption for bulk data', 'It uses MD5 hashing to encrypt all HTML pages'], answer: 2, explain: 'HTTPS/TLS uses hybrid encryption: asymmetric crypto (certificates + ECDHE/RSA) authenticates the server and establishes a session key, and fast symmetric crypto (AES-GCM/ChaCha20) encrypts the bulk traffic.', label: 'AI-generated practice' }
  ],
  flashcards: [
    { q: 'What are the three pillars of the CIA triad and one primary control for each?', a: 'Confidentiality (encryption/ACLs), Integrity (hashes/digital signatures), Availability (backups/redundancy/anti-DDoS).' },
    { q: 'Distinguish Authentication, Authorisation and Accounting (AAA).', a: 'Authentication = who you are; Authorisation = what you may do; Accounting = audit logs of what you did.' },
    { q: 'Name the three classical authentication factor categories.', a: 'Knowledge (something you know — password), Possession (something you have — OTP/card), Inherence (something you are — biometric).' },
    { q: 'Core difference between a Virus, a Worm and a Trojan Horse?', a: 'Virus attaches to a host file and replicates; Worm is standalone and self-spreads over networks; Trojan disguises as useful software and does NOT self-replicate.' },
    { q: 'What do Ransomware, Rootkit and Botnet do?', a: 'Ransomware encrypts files for ransom (WannaCry); Rootkit hides deep in OS for stealthy admin access; Botnet is a network of zombie hosts used for DDoS/spam.' },
    { q: 'Passive vs Active network attacks — CIA impact and primary defence?', a: 'Passive (sniffing) breaks Confidentiality → prevent with encryption. Active (MITM, spoofing, DoS) breaks Integrity/Availability → detect, authenticate and filter.' },
    { q: 'Define Phishing, Spear Phishing, Vishing and Smishing.', a: 'Phishing = mass fake emails; Spear phishing = targeted at a specific person/org; Vishing = voice/phone; Smishing = SMS.' },
    { q: 'Primary defences for SQLi, XSS and CSRF?', a: 'SQLi → Prepared statements; XSS → Output encoding + CSP (+ HttpOnly); CSRF → Anti-CSRF tokens + SameSite cookies.' },
    { q: 'State Kerckhoffs\'s principle.', a: 'A cryptosystem must remain secure even if everything about the algorithm is public — security rests solely on the secrecy of the key.' },
    { q: 'Pairwise key counts for `n` users in Symmetric vs Asymmetric systems?', a: 'Symmetric: `n(n − 1) / 2` secret keys; Asymmetric: `2n` keys (`n` public + `n` private).' },
    { q: 'Exact specs of DES and AES (block size, key size, rounds, structure)?', a: 'DES: 64-bit block, 56-bit effective key, 16 rounds, Feistel. AES: 128-bit block, 128/192/256-bit keys, 10/12/14 rounds, SPN.' },
    { q: 'What mathematical hard problems underpin RSA and Diffie–Hellman?', a: 'RSA relies on Integer Factorisation (`n = p × q`); Diffie–Hellman relies on the Discrete Logarithm Problem (`g^{a} mod p`).' },
    { q: 'Write the five core RSA equations.', a: '`n = pq`, `φ(n) = (p−1)(q−1)`, `e·d ≡ 1 (mod φ(n))`, Encrypt `C = M^{e} mod n`, Decrypt `M = C^{d} mod n`.' },
    { q: 'Digest sizes and status of MD5, SHA-1 and SHA-256?', a: 'MD5 = 128 bits (32 hex, broken); SHA-1 = 160 bits (40 hex, broken/deprecated); SHA-256 = 256 bits (64 hex, secure standard).' },
    { q: 'What is the Avalanche Effect and what is Password Salting?', a: 'Avalanche: 1-bit input change flips ~50% of output bits. Salting: adding a unique random string per user before hashing to defeat rainbow tables.' },
    { q: 'Which key encrypts for Confidentiality vs signs a Digital Signature?', a: 'Confidentiality: encrypt with Receiver\'s Public Key. Digital Signature: sign hash with Sender\'s Private Key (verify with Sender\'s Public Key).' },
    { q: 'Roles of CA, RA, CRL and OCSP in PKI (plus Indian CCA)?', a: 'CA issues/signs X.509 certs; RA verifies applicant identity; CRL lists revoked certs; OCSP checks revocation in real time. In India, CCA licenses CAs under IT Act 2000.' },
    { q: 'How does HTTPS (port 443) implement Hybrid Encryption?', a: 'TLS handshake uses asymmetric crypto (CA-verified X.509 cert + ECDHE/RSA) to agree on a session key, then fast symmetric crypto (AES-GCM) encrypts all HTTP data.' }
  ]
});
})();
