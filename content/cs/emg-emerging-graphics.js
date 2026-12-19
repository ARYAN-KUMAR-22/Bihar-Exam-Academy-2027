/* FULL CHAPTER — Emerging Technologies and Computer Graphics: Artificial Intelligence overview (Narrow, General and
   Super AI, Turing Test, real-world applications); Machine Learning paradigms (Supervised regression/classification,
   Unsupervised clustering/dimensionality reduction, Reinforcement Learning agent-environment loop); Deep Learning,
   Artificial Neural Networks, CNNs for Computer Vision, NLP pipelines, Generative AI and LLMs (Transformers, prompts,
   hallucinations); Cloud Computing (NIST 5 characteristics, IaaS/PaaS/SaaS shared responsibility, Public/Private/Hybrid/
   Community deployment models, Type-1 vs Type-2 Hypervisors); Big Data 5 Vs, Data Science lifecycle, IoT, Smart Cities,
   and Edge/Fog vs Cloud computing; Blockchain, cryptographic hash chaining, PoW vs PoS, Cryptocurrency vs RBI CBDC
   (Digital Rupee / e₹); Computer Graphics basics (Raster vs Vector, pixel, resolution, aspect ratio, frame-buffer
   memory calculations, RGB vs CMYK vs HSV colour models); Line-drawing algorithms (DDA vs Bresenham integer decision
   parameter with pixel-grid worked traces); 2D geometric transformations (3x3 homogeneous matrices for translation,
   scaling, rotation, reflection, shearing) and multimedia formats & compression (JPEG, PNG, GIF, MP3, MP4/H.264);
   exam facts, traps and revision strategy. Covers syllabus chapters EMG.1, EMG.2 and EMG.3 (Bihar STET Paper II and
   BPSC TRE Higher Secondary Computer Science).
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
var HI = 'var(--accent-soft, #fde8c8)', DIM = 'var(--surface2, #eef0f3)', OK = 'var(--ok-soft, #d8f0dc)', ACC = 'var(--accent, #c2410c)';

/* 1. Concentric Hierarchy: AI ⊃ ML ⊃ Deep Learning ⊃ Generative AI */
var aiHierarchySvg = (function () {
  var o = '<svg viewBox="0 0 680 290" role="img" aria-label="Concentric subset diagram showing Artificial Intelligence as the outermost circle, containing Machine Learning, which contains Deep Learning, which contains Generative AI and Large Language Models at the centre." style="' + S + ';max-width:680px;width:100%">';
  o += rect(10, 10, 660, 270, 'var(--surface)', 8);
  o += '<ellipse cx="220" cy="148" rx="195" ry="122" fill="' + DIM + '" stroke="var(--ink2)" stroke-width="1.6"/>';
  o += '<ellipse cx="220" cy="162" rx="152" ry="94" fill="' + OK + '" stroke="var(--ink2)" stroke-width="1.5"/>';
  o += '<ellipse cx="220" cy="176" rx="110" ry="66" fill="' + HI + '" stroke="' + ACC + '" stroke-width="1.6"/>';
  o += '<ellipse cx="220" cy="190" rx="68" ry="38" fill="var(--surface)" stroke="' + ACC + '" stroke-width="2"/>';
  o += t(220, 48, 'Artificial Intelligence (AI)', { anchor: 'middle', size: 13, bold: true });
  o += t(220, 88, 'Machine Learning (ML)', { anchor: 'middle', size: 12, bold: true });
  o += t(220, 132, 'Deep Learning (DL)', { anchor: 'middle', size: 12, bold: true, fill: ACC });
  o += t(220, 186, 'Generative AI', { anchor: 'middle', size: 12, bold: true, fill: ACC });
  o += t(220, 203, '(LLMs, Diffusion)', { anchor: 'middle', size: 10, fill: 'var(--ink2)' });
  /* Legend callouts on right */
  var notes = [
    [48, 'AI (Broadest)', 'Rule-based systems, search, logic, ML'],
    [108, 'Machine Learning', 'Learns patterns from data without explicit rules'],
    [168, 'Deep Learning', 'Multi-layer neural networks (CNNs, RNNs)'],
    [228, 'Generative AI', 'Creates new text, images, code & audio']
  ];
  notes.forEach(function (n, idx) {
    o += rect(438, n[0] - 18, 218, 46, idx === 3 ? HI : idx === 2 ? OK : DIM, 6);
    o += t(450, n[0], n[1], { size: 12, bold: true, fill: idx >= 2 ? ACC : 'var(--ink)' });
    o += t(450, n[0] + 18, n[2], { size: 10, fill: 'var(--ink2)' });
  });
  o += arrow(414, 56, 438, 52, 'var(--ink2)');
  o += arrow(370, 114, 438, 112, 'var(--ink2)');
  o += arrow(328, 170, 438, 172, ACC);
  o += arrow(288, 200, 438, 232, ACC);
  return o + '</svg>';
})();

/* 2. Cloud Computing Shared-Responsibility Stack: On-Premises vs IaaS vs PaaS vs SaaS */
var cloudStackSvg = (function () {
  var o = '<svg viewBox="0 0 680 315" role="img" aria-label="Shared responsibility stack comparing On-Premises, IaaS, PaaS and SaaS across nine IT layers from Networking up to Applications." style="' + S + ';max-width:680px;width:100%">';
  o += rect(8, 8, 664, 299, 'var(--surface)', 8);
  var layers = ['Applications', 'Data', 'Runtime', 'Middleware', 'OS', 'Virtualization', 'Servers', 'Storage', 'Networking'];
  var cols = [
    { name: 'On-Premises', sub: 'All yours', vendorFrom: 9 },
    { name: 'IaaS', sub: 'AWS EC2', vendorFrom: 5 },
    { name: 'PaaS', sub: 'App Engine', vendorFrom: 2 },
    { name: 'SaaS', sub: 'Gmail / Docs', vendorFrom: 0 }
  ];
  /* Legend */
  o += rect(20, 18, 16, 12, HI, 2, ACC) + t(42, 29, 'You Manage (Customer)', { size: 11, bold: true });
  o += rect(205, 18, 16, 12, OK, 2) + t(227, 29, 'Cloud Provider Manages (Vendor)', { size: 11, bold: true });
  o += t(656, 29, 'More control \u2190  \u2192 Less management', { anchor: 'end', size: 11, fill: 'var(--ink2)' });

  cols.forEach(function (c, ci) {
    var x = 22 + ci * 162;
    o += t(x + 74, 54, c.name, { anchor: 'middle', size: 13, bold: true });
    o += t(x + 74, 69, c.sub, { anchor: 'middle', size: 10, fill: 'var(--ink2)' });
    layers.forEach(function (ly, li) {
      var y = 78 + li * 24;
      var isVendor = li >= c.vendorFrom;
      o += rect(x, y, 148, 21, isVendor ? OK : HI, 3, isVendor ? 'var(--line)' : ACC);
      o += t(x + 74, y + 14, ly, { anchor: 'middle', size: 11, bold: !isVendor, fill: isVendor ? 'var(--ink)' : ACC });
    });
  });
  return o + '</svg>';
})();

/* 3. Blockchain Hash-Linked Blocks */
var blockchainSvg = (function () {
  var o = '<svg viewBox="0 0 680 220" role="img" aria-label="Three linked blocks in a blockchain showing Block 0 (Genesis), Block 1 and Block 2 connected by cryptographic previous hash pointers." style="' + S + ';max-width:680px;width:100%">';
  o += rect(8, 8, 664, 204, 'var(--surface)', 8);
  var blocks = [
    { title: 'Block #0 (Genesis)', prev: '00000000', data: 'Tx: Genesis Init', nonce: 'Nonce: 1042', hash: 'a9f4c21e' },
    { title: 'Block #1', prev: 'a9f4c21e', data: 'Tx: Ravi \u2192 Asha \u20b9500', nonce: 'Nonce: 7819', hash: '7b3e88d0' },
    { title: 'Block #2', prev: '7b3e88d0', data: 'Tx: Asha \u2192 Meera \u20b9200', nonce: 'Nonce: 4391', hash: '3d1c90fa' }
  ];
  blocks.forEach(function (b, i) {
    var x = 24 + i * 222;
    o += rect(x, 26, 188, 152, i === 0 ? DIM : OK, 8, i === 0 ? 'var(--ink2)' : ACC);
    o += rect(x, 26, 188, 28, i === 0 ? 'var(--line)' : HI, 8, ACC);
    o += t(x + 94, 45, b.title, { anchor: 'middle', size: 12, bold: true, fill: ACC });
    o += t(x + 12, 74, 'prev_hash:', { size: 10, fill: 'var(--ink2)' });
    o += t(x + 74, 74, b.prev, { size: 11, bold: true, mono: true, fill: i === 0 ? 'var(--ink2)' : ACC });
    o += rect(x + 10, 84, 168, 26, 'var(--surface)', 4);
    o += t(x + 94, 101, b.data, { anchor: 'middle', size: 11 });
    o += t(x + 12, 128, b.nonce, { size: 10, mono: true, fill: 'var(--ink2)' });
    o += rect(x + 10, 140, 168, 26, HI, 4, ACC);
    o += t(x + 94, 157, 'hash: ' + b.hash, { anchor: 'middle', size: 11, bold: true, mono: true, fill: ACC });
    if (i < 2) {
      o += arrow(x + 188, 153, x + 222, 70, ACC);
    }
  });
  o += t(340, 199, 'Changing any byte in Block #1 alters hash 7b3e88d0 \u2192 breaks Block #2 prev_hash link!', { anchor: 'middle', size: 11, bold: true, fill: ACC });
  return o + '</svg>';
})();

/* 4. Bresenham / DDA Pixel Grid Line Trace from (1,1) to (5,3) */
var lineAlgoSvg = (function () {
  var o = '<svg viewBox="0 0 680 265" role="img" aria-label="Pixel grid illustrating Bresenham line drawing from (1,1) to (5,3), highlighting plotted pixels (1,1), (2,2), (3,2), (4,3) and (5,3) along the ideal mathematical line." style="' + S + ';max-width:680px;width:100%">';
  o += rect(8, 8, 664, 249, 'var(--surface)', 8);
  var ox = 72, oy = 216, cell = 38;
  /* Grid 0..6 in x, 0..4 in y */
  for (var gx = 0; gx <= 6; gx++) {
    o += line(ox + gx * cell, oy, ox + gx * cell, oy - 4 * cell, 'var(--line)', 1);
    if (gx < 6) o += t(ox + gx * cell + cell / 2, oy + 18, String(gx), { anchor: 'middle', size: 11, mono: true });
  }
  for (var gy = 0; gy <= 4; gy++) {
    o += line(ox, oy - gy * cell, ox + 6 * cell, oy - gy * cell, 'var(--line)', 1);
    if (gy < 4) o += t(ox - 16, oy - gy * cell - cell / 2 + 4, String(gy), { anchor: 'middle', size: 11, mono: true });
  }
  o += t(ox + 3 * cell, oy + 36, 'x-coordinate (column)', { anchor: 'middle', size: 11, bold: true });
  o += t(32, oy - 2 * cell, 'y', { anchor: 'middle', size: 12, bold: true });

  /* Plotted pixels for Bresenham (1,1) -> (5,3): (1,1), (2,2), (3,2), (4,3), (5,3) */
  var pts = [[1, 1], [2, 2], [3, 2], [4, 3], [5, 3]];
  pts.forEach(function (p) {
    var px = ox + p[0] * cell + 2;
    var py = oy - (p[1] + 1) * cell + 2;
    o += rect(px, py, cell - 4, cell - 4, HI, 4, ACC);
    o += t(px + (cell - 4) / 2, py + 22, '(' + p[0] + ',' + p[1] + ')', { anchor: 'middle', size: 10, bold: true, mono: true, fill: ACC });
  });
  /* Ideal mathematical line from centre of (1,1) to centre of (5,3) */
  o += line(ox + 1.5 * cell, oy - 1.5 * cell, ox + 5.5 * cell, oy - 3.5 * cell, 'var(--ink)', 2, true);

  /* Side summary box */
  o += rect(338, 28, 314, 206, DIM, 8);
  o += t(495, 52, 'Bresenham Trace: (1,1) \u2192 (5,3)', { anchor: 'middle', size: 13, bold: true });
  o += t(354, 76, '\u0394x = 4,  \u0394y = 2,  m = 0.5 (0 < m < 1)', { size: 11, mono: true });
  o += t(354, 96, 'p0 = 2\u0394y \u2212 \u0394x = 4 \u2212 4 = 0', { size: 11, mono: true, bold: true, fill: ACC });
  o += t(354, 118, 'k=0: p0=0 \u2265 0 \u2192 plot (2,2), p1 = \u22124', { size: 11, mono: true });
  o += t(354, 138, 'k=1: p1=\u22124 < 0 \u2192 plot (3,2), p2 = 0', { size: 11, mono: true });
  o += t(354, 158, 'k=2: p2=0 \u2265 0 \u2192 plot (4,3), p3 = \u22124', { size: 11, mono: true });
  o += t(354, 178, 'k=3: p3=\u22124 < 0 \u2192 plot (5,3), p4 = 0', { size: 11, mono: true });
  o += rect(352, 192, 286, 30, OK, 5);
  o += t(495, 211, 'Pure integer addition \u2014 zero rounding!', { anchor: 'middle', size: 11, bold: true });
  return o + '</svg>';
})();

/* 5. RGB (Additive) vs CMYK (Subtractive) Colour Models */
var colorModelSvg = (function () {
  var o = '<svg viewBox="0 0 680 250" role="img" aria-label="Comparison of RGB additive colour model for screens where Red, Green and Blue combine to White, versus CMYK subtractive colour model for printing where Cyan, Magenta and Yellow combine to Black." style="' + S + ';max-width:680px;width:100%">';
  /* Left panel: RGB Additive */
  o += rect(12, 12, 318, 226, DIM, 8);
  o += t(171, 36, 'RGB: Additive Model (Screens / Light)', { anchor: 'middle', size: 13, bold: true });
  o += circ(171, 98, 42, HI, ACC);
  o += circ(138, 148, 42, OK, 'var(--ink2)');
  o += circ(204, 148, 42, 'var(--surface)', 'var(--ink2)');
  o += circ(171, 130, 18, 'var(--surface)', ACC);
  o += t(171, 80, 'Red', { anchor: 'middle', size: 11, bold: true, fill: ACC });
  o += t(120, 160, 'Green', { anchor: 'middle', size: 11, bold: true });
  o += t(222, 160, 'Blue', { anchor: 'middle', size: 11, bold: true });
  o += t(171, 134, 'W', { anchor: 'middle', size: 11, bold: true, fill: ACC });
  o += t(171, 212, 'R + G + B = White  |  No light = Black', { anchor: 'middle', size: 11, bold: true });
  o += t(171, 228, 'Used in: Monitors, TVs, Smartphones, Cameras', { anchor: 'middle', size: 10, fill: 'var(--ink2)' });

  /* Right panel: CMYK Subtractive */
  o += rect(350, 12, 318, 226, 'var(--surface)', 8);
  o += t(509, 36, 'CMYK: Subtractive Model (Print / Ink)', { anchor: 'middle', size: 13, bold: true });
  o += circ(509, 98, 42, OK, 'var(--ink2)');
  o += circ(476, 148, 42, HI, ACC);
  o += circ(542, 148, 42, DIM, 'var(--ink2)');
  o += circ(509, 130, 18, 'var(--ink)', 'var(--ink)');
  o += t(509, 80, 'Cyan', { anchor: 'middle', size: 11, bold: true });
  o += t(458, 160, 'Magenta', { anchor: 'middle', size: 11, bold: true, fill: ACC });
  o += t(560, 160, 'Yellow', { anchor: 'middle', size: 11, bold: true });
  o += t(509, 134, 'K', { anchor: 'middle', size: 11, bold: true, fill: 'var(--surface)' });
  o += t(509, 212, 'C + M + Y \u2248 Black (+ K Key ink)  |  No ink = White', { anchor: 'middle', size: 11, bold: true });
  o += t(509, 228, 'Used in: Colour Printers, Newspapers, Books', { anchor: 'middle', size: 10, fill: 'var(--ink2)' });
  return o + '</svg>';
})();

BEA.reg.lesson({
  id: 'cs-emg-emerging-graphics',
  title: 'Emerging Technologies (AI/ML, Cloud, Big Data, Blockchain) and Computer Graphics',
  kind: 'full',
  verifiedNote: 'All numerical examples (perceptron activation, classifier metrics, Edge vs Cloud latency, frame-buffer memory sizing, DDA and Bresenham pixel traces, 2D homogeneous matrix transformations, and image compression ratios) have been independently verified step by step. Concepts follow Russell & Norvig (Artificial Intelligence: A Modern Approach), NIST SP 800-145, Hearn & Baker (Computer Graphics with OpenGL), RBI CBDC Concept Note, and NCERT Class 11–12 Computer Science. Practice questions are AI-generated (labelled).',
  intro: {
    about: 'A complete, textbook-standard chapter uniting the three high-scoring modern syllabus units — EMG.1 (Artificial Intelligence, Machine Learning, Deep Learning, NLP, Computer Vision and Generative AI), EMG.2 (Cloud Computing, Big Data, Data Science, IoT, Edge Computing, Blockchain, Cryptocurrency and RBI e-Rupee CBDC) and EMG.3 (Computer Graphics fundamentals, colour models, DDA and Bresenham line-drawing algorithms, 2D geometric transformations, and multimedia formats and compression).',
    why: 'Emerging Technologies and Computer Graphics are fast-growing, high-yield sections in Bihar STET Paper II (Computer Science) and BPSC TRE Higher Secondary Computer Science. Questions range from crisp conceptual distinctions (Narrow vs General AI, Supervised vs Unsupervised vs RL, IaaS vs PaaS vs SaaS, Cryptocurrency vs CBDC, RGB vs CMYK) to deterministic numericals on frame-buffer memory, DDA/Bresenham pixel plotting, 2D rotation/translation matrices, and image compression ratios.',
    outcomes: [
      'Distinguish Narrow AI, General AI and Super AI, explain the Turing Test, and map AI, ML, Deep Learning and Generative AI as nested subsets.',
      'Classify real-world problems into Supervised (regression/classification), Unsupervised (clustering/dimensionality reduction) and Reinforcement Learning.',
      'Explain how Artificial Neural Networks, CNNs, NLP pipelines and Transformer-based LLMs work, including prompts and hallucinations.',
      'Differentiate NIST cloud characteristics, IaaS/PaaS/SaaS shared responsibility, Public/Private/Hybrid/Community clouds, and Type-1 vs Type-2 hypervisors.',
      'Apply the 5 Vs of Big Data, the Data Science lifecycle, IoT architecture, and Edge/Fog vs Cloud latency trade-offs.',
      'Explain blockchain cryptographic hash chaining, PoW vs PoS consensus, and the exact differences between Cryptocurrency and RBI-issued CBDC (e-Rupee).',
      'Compute frame-buffer memory requirements, distinguish Raster vs Vector graphics and RGB vs CMYK colour models, trace DDA and Bresenham line algorithms, perform 2D homogeneous transformations, and select the right multimedia compression format.'
    ],
    prereq: [
      'Basic binary units and powers of 2 (bits, bytes, KB, MB, MiB for frame buffers and compression)',
      'Elementary coordinate geometry and 2x2 / 3x3 matrix multiplication (for 2D graphics transformations)',
      'Basic familiarity with the Internet, client-server computing and cryptographic hashing (SHA-256)'
    ]
  },
  topics: [
    {
      id: 't1',
      title: '1. Artificial Intelligence overview: Narrow vs General vs Super AI, Turing Test and applications',
      level: 1,
      blocks: [
        { t: 'p', text: '**Artificial Intelligence (AI)** is the branch of computer science devoted to building machines and software agents capable of performing tasks that normally require human intelligence — such as perception, logical reasoning, learning from experience, natural-language understanding, planning and decision-making. The term *Artificial Intelligence* was formally coined in **1956** by **John McCarthy** at the Dartmouth Summer Research Project on Artificial Intelligence, which is widely regarded as the birth of AI as an academic discipline.' },
        { t: 'p', text: 'In standard textbooks (Russell and Norvig, *Artificial Intelligence: A Modern Approach*), AI is framed around **intelligent agents**: an agent perceives its **environment** through **sensors** (cameras, microphones, text inputs, network packets) and acts upon that environment through **actuators** (robotic arms, display output, speakers, API calls) to maximise a performance measure. Crucially, AI is the broadest umbrella term; **Machine Learning (ML)** is a subset of AI that learns from data, **Deep Learning (DL)** is a subset of ML based on multi-layer neural networks, and **Generative AI** is a modern subset of Deep Learning that creates new content.' },
        { t: 'svg', svg: aiHierarchySvg, title: 'Nested hierarchy: AI ⊃ ML ⊃ Deep Learning ⊃ Generative AI', caption: 'Every Generative AI model is a Deep Learning system, every Deep Learning system is Machine Learning, and every ML system is AI — but rule-based AI systems (like classical expert systems) exist outside ML.' },
        { t: 'h', text: 'Three capability tiers: Narrow AI, General AI and Super AI' },
        { t: 'p', text: 'Exams almost always classify AI by **capability level** into three tiers. Understanding which tier exists today and which tiers remain theoretical is one of the easiest guaranteed marks in EMG.1.' },
        { t: 'table', title: 'Comparison of Narrow AI, General AI and Super AI', head: ['Tier', 'Alternate Name', 'Capability Scope', 'Current Status', 'Examples'], rows: [
          ['Narrow AI', 'Weak AI (ANI)', 'Excels at **one specific, well-defined task**; cannot transfer skills outside its domain', 'Exists and widely deployed today', 'Spam filters, Siri/Alexa, Google Translate, Chess engines (Deep Blue), facial unlock, UPI fraud detectors'],
          ['General AI', 'Strong AI (AGI)', 'Human-level cognitive flexibility; can learn, reason and transfer knowledge across **any** intellectual task a human can do', 'Theoretical / Active research (not yet achieved)', 'Hypothetical machine that can simultaneously write poetry, perform surgery, negotiate treaties and learn new crafts without retraining from scratch'],
          ['Super AI', 'Artificial Superintelligence (ASI)', 'Surpasses the best human brains in every cognitive, creative, scientific and social domain', 'Purely hypothetical / speculative', 'Science-fiction concepts; subject of long-term AI safety and alignment research']
        ] },
        { t: 'callout', kind: 'analogy', title: 'Specialist doctor vs polymath', text: 'Think of **Narrow AI** as a brilliant chess grandmaster who cannot cook a meal or drive a car — unmatched inside one board, helpless outside it. **General AI** is like a healthy human adult who can learn chess, cooking, driving and teaching. **Super AI** would be a mind far smarter than every human expert combined.' },
        { t: 'h', text: 'The Turing Test (Imitation Game, 1950)' },
        { t: 'p', text: 'In his landmark 1950 paper *Computing Machinery and Intelligence*, British mathematician **Alan Turing** proposed an operational test to replace the vague philosophical question *"Can machines think?"* Originally called the **Imitation Game**, the **Turing Test** involves three participants separated so they cannot see or hear each other, communicating strictly through **text messages**: a human **interrogator (judge)**, a human respondent, and a machine.' },
        { t: 'p', text: 'The interrogator asks open-ended questions on any topic for a fixed period. If the interrogator cannot reliably distinguish the machine from the human (conventionally, if the machine fools the judge more than 30 % of the time, or indistinguishably in open evaluation), the machine is said to have **passed the Turing Test**. Notice what the Turing Test requires: natural language processing, knowledge representation, automated reasoning and machine learning — though it does *not* test physical vision or robotics (which requires the **Total Turing Test**, adding a video signal and a hatch for passing physical objects).' },
        { t: 'callout', kind: 'trap', title: 'Turing Test vs CAPTCHA', text: 'A **CAPTCHA** (*Completely Automated Public Turing test to tell Computers and Humans Apart*) is actually a **Reverse Turing Test** — a *machine* acts as the judge to distinguish a human user from an automated bot! Do not confuse the two in MCQs.' },
        { t: 'h', text: 'Real-world applications of AI (Indian and global context)' },
        { t: 'list', items: [
          '**Healthcare:** Detecting diabetic retinopathy and lung nodules from X-ray/MRI scans, accelerating drug discovery (protein folding via AlphaFold), predicting sepsis in ICUs, and powering telemedicine triage chatbots in rural clinics.',
          '**Agriculture (AgriTech):** Satellite and drone imagery analysing crop health (NDVI), smartphone apps diagnosing leaf blight or pest infestations from a photo, precision irrigation scheduling, and yield forecasting for Bihar and Indian farmers.',
          '**Voice Assistants & Conversational AI:** Systems like Google Assistant, Siri, Alexa and India’s **Bhashini** multilingual voice platform combine Automatic Speech Recognition (ASR), NLP and Text-to-Speech (TTS) to execute commands in Hindi, English and regional languages.',
          '**Banking & Fraud Detection:** Real-time anomaly detection models score millions of credit-card and **UPI** transactions per second, flagging unusual location, device or spending patterns within milliseconds to block financial fraud.',
          '**Transport & E-commerce:** Adaptive traffic lights, driver-assistance systems (lane keeping, emergency braking), route optimisation in Google Maps, and personalised product/movie recommendations on shopping and streaming platforms.'
        ] },
        { t: 'example', n: '1.1', level: 1, title: 'Classifying real-world AI systems and the Turing Test', problem: 'A bank deploys a system that flags fraudulent UPI transactions with 99.4 % accuracy, and a chess engine defeats the world champion. (a) Are these Narrow AI or General AI? (b) If a chatbot communicates by text and convinces a human evaluator it is human, which classical test has it passed?', recognise: 'Single-task mastery → Narrow (Weak) AI; text-based indistinguishability from a human → Turing Test.', method: 'Check whether the system can transfer its intelligence to unrelated tasks, then match the text-only judge setup to Alan Turing (1950).', steps: [
          '(a) Both the UPI fraud detector and the chess engine perform only one narrowly defined task; neither can diagnose a medical scan or drive a car. Therefore, both are **Narrow AI (Weak AI)**.',
          '(b) A text-only conversation where a human judge cannot distinguish a machine from a human respondent is the classic **Turing Test (Imitation Game)** proposed by Alan Turing in 1950.'
        ], answer: '(a) Narrow (Weak) AI; (b) The Turing Test.', verify: 'All deployed real-world AI systems today — including modern LLMs and chess engines — are still classified as Narrow AI (or broad narrow AI) in standard exam syllabi because true AGI has not been achieved.' },
        { t: 'hinglish', text: '**Hinglish recap:** AI ka matlab machine ko insaan jaisa sochna aur seekhna sikhana. **John McCarthy (1956)** ko Father of AI kaha jaata hai. Aaj jitne bhi AI tools hain (spam filter, UPI fraud check, Alexa, chess) sab **Narrow (Weak) AI** hain — sirf ek kaam mein expert. **General AI (Strong AI)** aur **Super AI** abhi future/theoretical concepts hain. **Turing Test (Alan Turing, 1950)** text chat se check karta hai ki machine insaan jaisa jawab de sakti hai ya nahi.' },
        { t: 'callout', kind: 'exam', title: 'STET & TRE quick hits — EMG.1 basics', text: 'Memorise four exact names and facts: (1) **John McCarthy** coined Artificial Intelligence (1956); (2) **Alan Turing** proposed the Turing Test (1950); (3) **AI ⊃ ML ⊃ Deep Learning ⊃ GenAI**; (4) Every currently deployed AI application is **Narrow (Weak) AI**.' }
      ]
    },
    {
      id: 't2',
      title: '2. Machine Learning paradigms: Supervised, Unsupervised and Reinforcement Learning',
      level: 1,
      blocks: [
        { t: 'p', text: '**Machine Learning (ML)** is the subfield of AI in which computers learn statistical patterns directly from data instead of following hand-coded `if-else` rules. Arthur Samuel (1959) famously defined ML as giving computers *"the ability to learn without being explicitly programmed."* Tom Mitchell’s formal textbook definition states that a computer program learns from **experience (E)** with respect to some **task (T)** and **performance measure (P)** if its performance on T, as measured by P, improves with experience E.' },
        { t: 'p', text: 'For example, in an email spam filter: **T** = classifying emails as spam or not spam; **E** = a historical dataset of emails marked by users; **P** = percentage of new emails classified accurately. Depending on how training data and feedback are supplied, Machine Learning divides into **three primary paradigms**: **Supervised Learning**, **Unsupervised Learning** and **Reinforcement Learning** (plus a hybrid called **Semi-Supervised Learning**, which uses a small labelled set alongside a large unlabelled set).' },
        { t: 'h', text: '1. Supervised Learning (learning with labelled data)' },
        { t: 'p', text: 'In **Supervised Learning**, the training dataset consists of input-output pairs `(x_i, y_i)` where `x_i` is the feature vector (e.g., house area, number of bedrooms, locality) and `y_i` is the known **label** or ground-truth target (e.g., sale price). A human or historical record acts as a "teacher" supplying the right answers during training so the model can predict `y` for unseen inputs. Supervised learning splits into two core tasks:' },
        { t: 'list', items: [
          '**Regression (continuous numerical output):** Predicts a real-valued quantity on a continuous scale — such as house price in lakhs, tomorrow’s temperature in °C, or crop yield in quintals per hectare. Common algorithms: **Linear Regression**, **Polynomial Regression**, **Ridge/Lasso Regression**, **Support Vector Regression (SVR)** and **Decision Tree / Random Forest Regressors**.',
          '**Classification (discrete categorical output):** Assigns each input to one of a finite set of predefined classes — binary (`Spam` vs `Not Spam`, `Fraud` vs `Genuine`, `Disease` vs `Healthy`) or multi-class (`Digit 0–9`, `Cat / Dog / Bird`). Common algorithms: **Logistic Regression** (despite its name, it is a *classification* algorithm!), **k-Nearest Neighbours (k-NN)**, **Decision Trees**, **Random Forest**, **Naive Bayes** and **Support Vector Machines (SVM)**.'
        ] },
        { t: 'h', text: '2. Unsupervised Learning (discovering structure in unlabelled data)' },
        { t: 'p', text: 'In **Unsupervised Learning**, the training dataset contains **only inputs `x_i` with no labels `y_i`**. There is no teacher; the algorithm must discover hidden structure, groupings or compact representations on its own. Its three principal tasks are:' },
        { t: 'list', items: [
          '**Clustering:** Groups similar data points together so items inside the same cluster are highly similar while items in different clusters are dissimilar. Examples: customer segmentation in retail, grouping news articles by topic. Key algorithms: **k-Means Clustering**, **Hierarchical Clustering** and **DBSCAN**.',
          '**Dimensionality Reduction:** Compresses high-dimensional data (hundreds of features) into fewer informative features while preserving maximum variance or structure — speeding up training and enabling 2D/3D visualisation. Key algorithm: **PCA (Principal Component Analysis)** and **t-SNE**.',
          '**Association Rule Mining:** Discovers frequent co-occurrence patterns in transaction databases (market-basket analysis: *"customers who buy bread and butter also buy milk"*). Key algorithm: **Apriori** and **FP-Growth**.'
        ] },
        { t: 'h', text: '3. Reinforcement Learning (learning by trial, error and reward)' },
        { t: 'p', text: 'In **Reinforcement Learning (RL)**, there is no static dataset of labelled answers. Instead, an **Agent** interacts dynamically with an **Environment** over discrete time steps. At each step, the agent observes the current **State (`S`)**, chooses an **Action (`A`)**, and receives a numerical **Reward (`R`)** (positive for good moves, negative/penalty for mistakes) along with the next state (`S\'`). The agent’s objective is to learn a **Policy (`π`)** — a mapping from states to actions — that maximises **cumulative long-term reward** while balancing **exploration** (trying new actions) and **exploitation** (using known high-reward actions).' },
        { t: 'p', text: 'Classic RL algorithms include **Q-Learning**, **SARSA** and **Deep Q-Networks (DQN)**. Famous real-world applications include game-playing AI (**AlphaGo**, Atari bots), robotic arm control, autonomous vehicle path planning, and **RLHF (Reinforcement Learning from Human Feedback)** used to align Large Language Models.' },
        { t: 'table', title: 'Master Comparison of Machine Learning Paradigms', head: ['Feature', 'Supervised Learning', 'Unsupervised Learning', 'Reinforcement Learning'], rows: [
          ['Training Data', '**Labelled** `(input, output)` pairs', '**Unlabelled** inputs only', 'No fixed dataset; interactive **Agent–Environment** loop'],
          ['Feedback Signal', 'Direct ground-truth answer per sample', 'None (self-discovered structure)', 'Delayed scalar **Reward / Penalty**'],
          ['Core Tasks', 'Regression & Classification', 'Clustering, Dimensionality Reduction, Association', 'Sequential decision-making & optimal Policy'],
          ['Key Algorithms', 'Linear/Logistic Regression, SVM, Decision Tree, Naive Bayes, k-NN', 'k-Means, Hierarchical, DBSCAN, PCA, Apriori', 'Q-Learning, SARSA, DQN, Policy Gradient'],
          ['Real-World Examples', 'Spam filter, house price prediction, medical diagnosis', 'Customer segmentation, anomaly grouping, PCA compression', 'AlphaGo, self-driving control, robot walking, RLHF']
        ] },
        { t: 'h', text: 'Training, testing, overfitting and underfitting' },
        { t: 'p', text: 'To verify whether a model truly **generalises** to unseen data, practitioners split data into a **Training Set** (typically 70–80 %, used to fit parameters), a **Validation Set** (used to tune hyperparameters), and a **Test Set** (held out strictly for final evaluation). Two classic failure modes are tested heavily in exams: **Underfitting (High Bias)** happens when a model is too simple to capture the underlying trend (poor accuracy on *both* training and test data), whereas **Overfitting (High Variance)** happens when a model memorises training noise and quirks (near-100 % accuracy on training data, but poor accuracy on unseen test data). Overfitting is reduced using more training data, **regularisation (L1/L2)**, **dropout**, **pruning** (in decision trees) and **k-fold cross-validation**.' },
        { t: 'callout', kind: 'trap', title: 'Logistic Regression is NOT a regression algorithm!', text: 'Despite having the word *Regression* in its name, **Logistic Regression** outputs probabilities via the sigmoid function to separate discrete classes (e.g., pass/fail, spam/ham). It is a **Supervised Classification** algorithm — a favourite MCQ trap!' },
        { t: 'example', n: '2.1', level: 1, title: 'Classifying real-world ML tasks by paradigm', problem: 'Identify the exact ML paradigm and sub-task for each scenario: (a) Predicting the exact sale price of a flat in Patna from its area and floor; (b) Grouping 50,000 e-commerce shoppers into 5 spending segments with no prior labels; (c) Training a warehouse robot to navigate around obstacles by giving +10 for reaching the shelf and −5 for collisions; (d) Classifying chest X-rays as Pneumonia or Normal using 10,000 doctor-labelled scans.', recognise: 'Check two cues: Are labels given? Is output continuous, categorical, grouping, or reward-driven?', method: 'Match each scenario to Supervised (Regression/Classification), Unsupervised (Clustering) or Reinforcement Learning.', steps: [
          '(a) Historical flat prices are known labels and price is a continuous number → **Supervised Learning — Regression**.',
          '(b) No labels are given; the goal is to discover natural shopper groups → **Unsupervised Learning — Clustering** (e.g., k-Means).',
          '(c) An agent (robot) takes actions in an environment and receives +10 / −5 rewards → **Reinforcement Learning**.',
          '(d) Doctor-labelled scans exist and the output is one of two discrete classes → **Supervised Learning — Binary Classification**.'
        ], answer: '(a) Supervised Regression; (b) Unsupervised Clustering; (c) Reinforcement Learning; (d) Supervised Classification.', verify: 'Labels + continuous = Regression; Labels + discrete = Classification; No labels + groups = Clustering; Agent + reward = RL.' },
        { t: 'example', n: '2.2', level: 2, title: 'Evaluating a binary classifier from a confusion matrix', problem: 'A spam classifier is tested on 100 unseen emails. It correctly flags 40 spam emails (TP = 40), correctly clears 45 genuine emails (TN = 45), wrongly flags 5 genuine emails as spam (FP = 5), and misses 10 spam emails (FN = 10). Compute its Accuracy, Precision and Recall.', recognise: 'Binary classification evaluation → apply standard confusion-matrix formulas.', method: 'Accuracy = (TP + TN) / Total; Precision = TP / (TP + FP); Recall = TP / (TP + FN).', steps: [
          'Total emails = TP + TN + FP + FN = 40 + 45 + 5 + 10 = 100.',
          'Accuracy = (40 + 45) / 100 = 85 / 100 = **85.00 %**.',
          'Precision (of emails flagged as spam, how many truly were spam) = 40 / (40 + 5) = 40 / 45 = **88.89 %**.',
          'Recall (of all actual spam emails, how many were caught) = 40 / (40 + 10) = 40 / 50 = **80.00 %**.'
        ], answer: 'Accuracy = 85 %, Precision = 88.89 %, Recall = 80 %.', verify: 'Check denominators: Accuracy divides by all 100; Precision divides by predicted positives (45); Recall divides by actual positives (50).' },
        { t: 'hinglish', text: '**Hinglish recap:** ML ke teen bade pillars yaad rakho: **Supervised** mein teacher (labelled data) hota hai — agar number predict karna ho toh **Regression** (ghar ki keemat), agar category batani ho toh **Classification** (spam ya nahi). **Unsupervised** mein koi label nahi hota — machine khud groups banati hai (**Clustering**, jaise k-Means) ya features kam karti hai (**PCA**). **Reinforcement Learning** mein **Agent** environment mein action leta hai aur **Reward/Penalty** se seekhta hai (jaise chess ya robot).' }
      ]
    },
    {
      id: 't3',
      title: '3. Deep Learning, NLP, Computer Vision and Generative AI (LLMs)',
      level: 2,
      blocks: [
        { t: 'p', text: '**Deep Learning (DL)** is a specialised branch of Machine Learning built on **Artificial Neural Networks (ANNs)** with **many hidden layers** (hence the word *"deep"*). While classical ML algorithms (like SVM or Random Forest) often require humans to manually engineer features — for instance, hand-coding edge detectors for images — deep neural networks automatically learn hierarchical feature representations straight from raw pixels, audio waveforms or text tokens, provided large datasets and GPU/TPU compute are available.' },
        { t: 'h', text: 'Anatomy of an Artificial Neural Network (ANN)' },
        { t: 'p', text: 'Inspired loosely by biological neurons in the human brain, an ANN consists of interconnected nodes (**artificial neurons** or **perceptrons**) organised into three kinds of layers:' },
        { t: 'list', items: [
          '**Input Layer:** Receives raw numerical features `(x_{1}, x_{2}, ..., x_{n})` from the dataset; performs no computation other than passing inputs forward.',
          '**Hidden Layer(s):** One or more intermediate layers where each neuron computes a **weighted sum** of its inputs plus a **bias** (`z = Σ w_{i} x_{i} + b`), then passes `z` through a non-linear **Activation Function** (`y = f(z)`). Without non-linear activation functions, stacking 100 layers would collapse mathematically into a single linear equation.',
          '**Output Layer:** Produces the final prediction — a continuous value (regression), a probability between 0 and 1 via **Sigmoid** (binary classification), or class probabilities summing to 1 via **Softmax** (multi-class classification).'
        ] },
        { t: 'formula', name: 'Artificial neuron computation', html: 'z = &Sigma; (w<sub>i</sub> &middot; x<sub>i</sub>) + b &nbsp;&nbsp;&nbsp; y = f(z)', vars: [['x_i', 'input feature values'], ['w_i', 'learnable connection weights'], ['b', 'bias term (shifts activation threshold)'], ['f(z)', 'non-linear activation function (ReLU, Sigmoid, Tanh)']] },
        { t: 'p', text: 'The most widely used hidden-layer activation function in modern deep learning is **ReLU (Rectified Linear Unit)**, defined as `f(z) = max(0, z)`, because it is computationally fast and avoids the vanishing-gradient problem of Sigmoid (`1 / (1 + e^{-z})`). How does a neural network actually learn its weights? During **Forward Propagation**, inputs flow forward to produce a prediction, and a **Loss Function** (e.g., Mean Squared Error or Cross-Entropy) measures the error against the true label. Then **Backpropagation** applies the calculus chain rule backward from the output layer to compute gradients, and **Gradient Descent** (or optimisers like Adam) nudges every weight in the direction that lowers the loss.' },
        { t: 'h', text: 'Computer Vision and Convolutional Neural Networks (CNNs)' },
        { t: 'p', text: '**Computer Vision (CV)** enables machines to extract meaningful understanding from digital images and video — including image classification, **object detection** (locating objects with bounding boxes, e.g., YOLO), **semantic segmentation** (labelling every pixel) and **facial recognition**. The workhorse architecture for vision is the **Convolutional Neural Network (CNN)**, which uses three signature operations: (1) **Convolutional Layers** slide small learnable filter kernels (e.g., `3×3`) across the image to produce **feature maps** detecting edges, textures and shapes; (2) **Pooling Layers** (such as Max Pooling) downsample feature maps to reduce computation and gain slight translation invariance; and (3) **Fully Connected Layers** at the end map extracted visual features to final class probabilities.' },
        { t: 'h', text: 'Natural Language Processing (NLP)' },
        { t: 'p', text: '**Natural Language Processing (NLP)** bridges human languages (Hindi, English, Maithili, Bengali) and computers. Because computers process numbers rather than raw characters, a classic NLP pipeline transforms text through well-defined stages:' },
        { t: 'list', items: [
          '**Tokenization:** Splitting raw text into smaller units called **tokens** — words, sub-words (BPE/WordPiece used in LLMs) or sentences.',
          '**Stop-word Removal & Normalisation:** Removing high-frequency filler words (*is, the, of*) and converting text to uniform case when appropriate.',
          '**Stemming vs Lemmatization:** Both reduce inflected words (*running, runs, ran*) to a base form — **Stemming** crudely chops suffixes (*studies → studi*), whereas **Lemmatization** uses vocabulary and grammar to return the valid dictionary root (*better → good, studies → study*).',
          '**POS Tagging & NER:** **Part-of-Speech (POS) tagging** labels nouns, verbs and adjectives; **Named Entity Recognition (NER)** extracts proper entities such as people, places (*Patna*), organisations (*RBI*) and dates.',
          '**High-level NLP Applications:** **Sentiment Analysis** (classifying product reviews as positive/negative/neutral), **Machine Translation** (Google Translate, Bhashini), **Text Summarisation** and **Question Answering**.'
        ] },
        { t: 'h', text: 'Generative AI, Transformers and Large Language Models (LLMs)' },
        { t: 'p', text: 'Traditional **Discriminative AI** classifies or predicts labels for existing data (e.g., *"Is this photo a cat?"*). **Generative AI (GenAI)** learns the underlying data distribution so it can **create brand-new original outputs** — essays, source code, photorealistic images, music and video. The breakthrough behind modern **Large Language Models (LLMs)** such as Gemini, GPT and Llama is the **Transformer architecture** introduced by Google researchers in the 2017 paper *"Attention Is All You Need."* Unlike older Recurrent Neural Networks (RNNs) that read words strictly one by one, Transformers use **Self-Attention** to weigh relationships between *all* tokens in a sequence in parallel, enabling massive pre-training on trillions of tokens.' },
        { t: 'table', title: 'Key Generative AI & LLM Concepts Tested in Modern Exams', head: ['Concept', 'Exact Meaning', 'Why It Matters'], rows: [
          ['Prompt & Prompt Engineering', 'The natural-language instruction/context fed to a GenAI model, and the craft of phrasing it clearly (zero-shot, few-shot, chain-of-thought)', 'Guides output format, tone and reasoning quality without retraining model weights'],
          ['Token', 'A chunk of text (roughly 3–4 English characters or ~0.75 words) processed by an LLM', 'Determines **context window** length and API billing'],
          ['Hallucination', 'A confident, fluent-sounding answer fabricated by an LLM that is factually false or unsupported', 'Critical reliability risk; mitigated using **RAG** (Retrieval-Augmented Generation) and grounding'],
          ['Diffusion Models', 'Generative vision models (e.g., Imagen, Stable Diffusion) that learn to iteratively denoise random static into a crisp image matching a text prompt', 'Powers modern text-to-image and text-to-video synthesis'],
          ['Deepfakes & Bias', 'AI-synthesised realistic audio/video impersonations, and inherited training-data prejudices', 'Major cybersecurity, misinformation and AI-ethics concerns']
        ] },
        { t: 'example', n: '3.1', level: 2, title: 'Computing the output of a single Artificial Neuron (Perceptron)', problem: 'An artificial neuron receives three inputs `x_{1} = 2`, `x_{2} = −1`, `x_{3} = 3` with weights `w_{1} = 0.5`, `w_{2} = 1.0`, `w_{3} = 0.5` and bias `b = −0.5`. Compute its net weighted sum `z` and its final output `y` using the ReLU activation function `f(z) = max(0, z)`.', recognise: 'Neuron forward pass → compute z = Σ(w_i x_i) + b, then apply activation f(z).', method: 'Multiply each input by its weight, add the bias, and pass through max(0, z).', steps: [
          'Weighted inputs: `w_{1}x_{1} = 0.5 × 2 = 1.0`; `w_{2}x_{2} = 1.0 × (−1) = −1.0`; `w_{3}x_{3} = 0.5 × 3 = 1.5`.',
          'Add bias `b = −0.5`: `z = 1.0 + (−1.0) + 1.5 + (−0.5) = 1.0`.',
          'Apply ReLU activation: `y = max(0, 1.0) = 1.0`.'
        ], answer: 'Net sum z = 1.0; ReLU output y = 1.0.', verify: 'If bias had been −2.0, z would be −0.5 and ReLU(−0.5) would output 0 (neuron inactive).' },
        { t: 'example', n: '3.2', level: 1, title: 'Matching architectures and tasks across Deep Learning, CV and NLP', problem: 'Match each task to the best-fitting technology: (a) Detecting potholes in road camera video frames; (b) Determining whether 20,000 customer reviews are positive or negative; (c) Generating a new poem in Hindi from a user prompt; (d) Splitting the sentence "Bihar exams are scoring" into `["Bihar", "exams", "are", "scoring"]`.', recognise: 'Image/video → CNN (Computer Vision); text polarity → NLP Sentiment Analysis; new text creation → LLM/GenAI; splitting text → Tokenization.', method: 'Identify data modality (image vs text) and goal (classify vs generate vs preprocess).', steps: [
          '(a) Extracting spatial patterns from camera images/video → **Convolutional Neural Network (CNN) / Computer Vision**.',
          '(b) Judging positive vs negative opinion in text → **NLP — Sentiment Analysis**.',
          '(c) Creating brand-new text from a prompt → **Generative AI / Transformer-based LLM**.',
          '(d) Breaking a string into discrete words/sub-words → **Tokenization**.'
        ], answer: '(a) CNN (Computer Vision); (b) NLP Sentiment Analysis; (c) Generative AI / LLM; (d) Tokenization.', verify: 'CNNs excel at 2D pixel grids; Transformers excel at sequential text and generation.' },
        { t: 'callout', kind: 'mistake', title: 'Do not confuse Stemming with Lemmatization', text: 'Students often treat both as identical. Remember: **Stemming** is fast rule-based suffix chopping that can produce non-words (*"universities" → "univers"*), whereas **Lemmatization** uses a lexicon and morphological analysis to return a real dictionary word (*"mice" → "mouse"*, *"better" → "good"*).' },
        { t: 'hinglish', text: '**Hinglish recap:** Deep Learning mein multiple hidden layers wale **Neural Networks** hote hain jo **weights**, **bias**, **activation function (ReLU/Sigmoid)** aur **Backpropagation** se seekhte hain. Images ke liye **CNN** sabse best hai, text samajhne ke liye **NLP** (tokenization, sentiment analysis, translation), aur naya text/code/image banane ke liye **Generative AI & LLMs** jo **Transformer** (Self-Attention) par chalte hain. Jab LLM galat fact confident tareeke se bana de, use **Hallucination** kehte hain.' }
      ]
    },
    {
      id: 't4',
      title: '4. Cloud Computing: NIST characteristics, IaaS/PaaS/SaaS, deployment models and Virtualization',
      level: 1,
      blocks: [
        { t: 'p', text: '**Cloud Computing** is the on-demand delivery of IT resources — servers, storage, databases, networking, software and analytics — over the Internet with **pay-as-you-go** pricing. Instead of buying, powering and cooling physical servers in an on-premises server room (high Capital Expenditure, **CapEx**), organisations rent elastic computing capacity from cloud providers such as Amazon Web Services (AWS), Microsoft Azure and Google Cloud Platform (GCP), converting costs to variable Operating Expenditure (**OpEx**).' },
        { t: 'h', text: 'NIST 5 Essential Characteristics of Cloud Computing (SP 800-145)' },
        { t: 'p', text: 'The **National Institute of Standards and Technology (NIST)** definition is the gold-standard reference in university syllabi and competitive exams. A true cloud service must exhibit **five essential characteristics**:' },
        { t: 'list', items: [
          '**1. On-Demand Self-Service:** A user can provision compute time or storage automatically through a web portal or API without waiting for human intervention from the service provider.',
          '**2. Broad Network Access:** Capabilities are available over the network (Internet) and accessed through standard mechanisms from heterogeneous client devices (laptops, smartphones, tablets).',
          '**3. Resource Pooling (Multi-Tenancy):** Provider computing resources (CPU, RAM, storage, bandwidth) are pooled to serve multiple customers simultaneously using dynamic assignment; customers generally do not know the exact physical server location.',
          '**4. Rapid Elasticity:** Resources can scale outward (up) rapidly during traffic spikes — such as Bihar Board result day — and scale inward (down) automatically when demand subsides, appearing virtually unlimited to the user.',
          '**5. Measured Service (Pay-per-Use):** Cloud systems automatically meter and optimise resource usage (GB stored, vCPU-hours, API calls), providing transparent billing to both provider and consumer.'
        ] },
        { t: 'h', text: 'Cloud Service Models: IaaS, PaaS and SaaS (Shared Responsibility)' },
        { t: 'p', text: 'Cloud services are layered into three classic **Service Models** based on how much of the IT stack the cloud provider manages versus how much the customer manages. This **Shared Responsibility Model** is the single most tested topic in EMG.2.' },
        { t: 'svg', svg: cloudStackSvg, title: 'Shared Responsibility Stack: On-Premises vs IaaS vs PaaS vs SaaS', caption: 'Moving left to right reduces administrative burden on the customer while giving up low-level OS and infrastructure control.' },
        { t: 'table', title: 'Master Comparison of IaaS, PaaS and SaaS', head: ['Model', 'Full Form', 'Provider Manages', 'Customer Manages', 'Target User & Classic Examples'], rows: [
          ['**IaaS**', 'Infrastructure as a Service', 'Networking, Storage, Physical Servers, Virtualization', 'OS, Middleware, Runtime, Data, Applications', 'System/Network Admins — **AWS EC2**, **Google Compute Engine**, **Microsoft Azure VMs**, DigitalOcean'],
          ['**PaaS**', 'Platform as a Service', 'Everything up to **OS, Middleware & Runtime**', 'Only **Applications & Data**', 'Software Developers — **Google App Engine**, **Heroku**, **AWS Elastic Beanstalk**, **Azure App Service**'],
          ['**SaaS**', 'Software as a Service', 'Entire stack from Networking to **Applications**', 'Only user configuration & their own data inside the app', 'End Users — **Gmail**, **Google Docs**, **Microsoft 365**, **Salesforce**, **Dropbox**, **Zoom**']
        ] },
        { t: 'callout', kind: 'analogy', title: 'The Pizza-as-a-Service analogy', text: '**On-Premises** is buying flour, tomatoes, oven and gas to bake pizza at home. **IaaS** is renting a fully equipped kitchen (you still bring ingredients and cook). **PaaS** is ordering raw pizza dough and toppings delivered ready-to-bake so you only focus on your recipe. **SaaS** is dining at a restaurant where the finished pizza is served straight to your table!' },
        { t: 'h', text: 'Four Cloud Deployment Models' },
        { t: 'table', title: 'Public, Private, Hybrid and Community Clouds', head: ['Deployment Model', 'Ownership & Access', 'Key Advantage & Trade-off', 'Examples'], rows: [
          ['**Public Cloud**', 'Owned by third-party CSP; shared (multi-tenant) over public Internet', 'Lowest cost, massive elasticity; shared hardware raises strict compliance concerns for some agencies', 'AWS, Google Cloud, Microsoft Azure'],
          ['**Private Cloud**', 'Dedicated exclusively to **one** organisation (on-prem or hosted)', 'Maximum security, customisation and regulatory control; highest cost', 'Internal bank cloud, defence networks, OpenStack/VMware private data centre'],
          ['**Hybrid Cloud**', 'Combines **Public + Private** cloud linked by secure orchestration', 'Keeps sensitive data on Private cloud while "cloud-bursting" peak workloads to Public cloud', 'Hospital storing patient records privately while running public appointment portal on AWS'],
          ['**Community Cloud**', 'Shared by **several organisations** with a common mission, compliance or policy requirement', 'Shared cost with tailored regulatory standards', 'Joint cloud for Indian universities, state government agencies (**MeghRaj / GI Cloud**), or regional banks']
        ] },
        { t: 'h', text: 'Virtualization and Hypervisors (Type-1 vs Type-2)' },
        { t: 'p', text: '**Virtualization** is the foundational enabling technology of Cloud Computing: it uses software to partition one physical server (host) into multiple isolated **Virtual Machines (VMs)**, each running its own guest operating system and applications as if it owned dedicated hardware. The software layer that creates, schedules and isolates VMs is called a **Hypervisor** (or **Virtual Machine Monitor, VMM**).' },
        { t: 'list', items: [
          '**Type-1 Hypervisor (Bare-Metal / Native):** Runs **directly on the physical hardware** with no underlying host OS. Because there is no extra OS overhead, it delivers high performance, strong security and enterprise reliability — powering almost all cloud data centres. Examples: **VMware ESXi**, **Microsoft Hyper-V**, **KVM**, **Citrix XenServer**.',
          '**Type-2 Hypervisor (Hosted):** Installs as a normal application **on top of an existing Host OS** (like Windows, Linux or macOS). Easy to set up for students, developers and testing labs, but slower due to the host OS layer. Examples: **Oracle VirtualBox**, **VMware Workstation / Player**, **Parallels Desktop**.'
        ] },
        { t: 'p', text: 'Modern cloud-native apps also use **Containerization** (e.g., **Docker** orchestrated by **Kubernetes**). Unlike VMs, which bundle a full guest OS per VM (gigabytes in size, minutes to boot), containers **share the host OS kernel** and package only the app and its libraries (megabytes in size, milliseconds to start).' },
        { t: 'example', n: '4.1', level: 1, title: 'Selecting the right Cloud Service and Deployment Model', problem: 'Identify the cloud service model (IaaS/PaaS/SaaS) and deployment model for each case: (a) A startup rents bare Linux virtual servers on AWS EC2 and installs its own OS patches and web server; (b) A student writes a Python web app and pushes code directly to Google App Engine without managing the OS; (c) A teacher uses Google Docs in a browser; (d) A national bank keeps core ledger databases in its own private data centre but bursts seasonal festive traffic to Azure.', recognise: 'Check who manages the OS/runtime (IaaS = user, PaaS = vendor, SaaS = full app), and whether infrastructure is public, private or combined.', method: 'Apply the Shared Responsibility table and the 4 deployment definitions.', steps: [
          '(a) User rents virtual servers and manages OS + patches → **IaaS** (on a **Public Cloud**).',
          '(b) Developer uploads only application code; provider manages OS & runtime → **PaaS**.',
          '(c) End user uses finished browser software with zero server/code management → **SaaS**.',
          '(d) Combining an in-house Private Cloud with a Public Cloud for peak bursts → **Hybrid Cloud**.'
        ], answer: '(a) IaaS (Public); (b) PaaS; (c) SaaS; (d) Hybrid Cloud.', verify: 'Notice the clean dividing line: OS managed by you = IaaS; OS managed by vendor, app written by you = PaaS; app built & managed by vendor = SaaS.' },
        { t: 'example', n: '4.2', level: 2, title: 'Distinguishing Type-1 vs Type-2 Hypervisors and Containers', problem: 'A university IT team runs VMware ESXi directly on bare rack servers to host 30 virtual lab servers, while a B.Tech student installs Oracle VirtualBox on her Windows 11 laptop to test Ubuntu Linux. Classify each hypervisor type and explain why the data centre avoids Type-2 hypervisors.', recognise: 'Direct on hardware = Type-1 (Bare-Metal); on top of host OS = Type-2 (Hosted).', method: 'Compare architecture layers and performance overhead.', steps: [
          '**VMware ESXi** runs directly on physical server hardware without a host OS → **Type-1 (Bare-Metal) Hypervisor**.',
          '**Oracle VirtualBox** runs as a software program on top of Windows 11 (host OS) → **Type-2 (Hosted) Hypervisor**.',
          'Data centres avoid Type-2 hypervisors because every VM hardware call must pass through the host OS, adding latency, memory overhead and a larger attack surface (if the host OS crashes, all VMs crash).'
        ], answer: 'VMware ESXi = Type-1 (Bare-Metal); VirtualBox = Type-2 (Hosted).', verify: 'Remember: Type-1 = 1 step from hardware (bare metal); Type-2 = 2nd layer above host OS.' },
        { t: 'hinglish', text: '**Hinglish recap:** Cloud ke **5 NIST features** hain: On-demand self-service, Broad network access, Resource pooling, Rapid elasticity aur Measured service. Service models ka shortcut: **IaaS** mein virtual machine/server milta hai (OS tum sambhalo — AWS EC2), **PaaS** mein developer ko coding platform milta hai (OS provider sambhalta hai — Google App Engine/Heroku), aur **SaaS** mein ready-made software milta hai (Gmail, Google Docs). **Type-1 Hypervisor** seedha hardware par chalta hai (ESXi, KVM); **Type-2** host OS ke upar (VirtualBox).' }
      ]
    },
    {
      id: 't5',
      title: '5. Big Data (5 Vs), Data Science lifecycle, IoT and Edge/Fog Computing',
      level: 2,
      blocks: [
        { t: 'p', text: 'Modern digital society generates data at a scale that breaks traditional single-server Relational Database Management Systems (RDBMS). Every minute, billions of UPI payments, smartphone GPS pings, CCTV frames, social-media posts and industrial sensor readings stream across networks. **Big Data** refers to datasets whose size, speed or structural complexity exceed the storage and processing capacity of conventional database tools, requiring distributed storage and parallel computing frameworks.' },
        { t: 'h', text: 'The 5 Vs of Big Data' },
        { t: 'p', text: 'Originally framed by Doug Laney as 3 Vs (Volume, Velocity, Variety), modern syllabi and competitive exams uniformly test the **5 Vs of Big Data**:' },
        { t: 'table', title: 'The 5 Vs of Big Data with Concrete Examples', head: ['V', 'Core Meaning', 'Real-World Example'], rows: [
          ['**1. Volume**', 'Sheer **size/scale** of data — terabytes (TB), petabytes (PB) and exabytes (EB)', 'Millions of daily railway reservations, satellite earth-observation archives, YouTube video uploads'],
          ['**2. Velocity**', '**Speed** at which data is generated, ingested and must be processed (often in real time / streaming)', 'Stock-market ticker feeds, real-time UPI fraud checks, live FASTag toll scans'],
          ['**3. Variety**', 'Diversity of **data formats**: **Structured** (SQL tables), **Semi-structured** (JSON, XML, CSV, logs) and **Unstructured** (images, video, audio, tweets)', 'A hospital record combining SQL billing rows, XML lab reports, MRI scans and doctor voice notes'],
          ['**4. Veracity**', '**Trustworthiness, accuracy and quality** of data — dealing with noise, missing values, duplicates and bias', 'Filtering fake social-media bots or faulty GPS sensor spikes before analytics'],
          ['**5. Value**', 'Turning raw data into **actionable business or social insight** — data is useless unless it creates measurable benefit', 'Using traffic data to cut ambulance response time by 25 % or predict crop pest outbreaks']
        ] },
        { t: 'p', text: 'To process Big Data across clusters of commodity machines, engineers rely on distributed ecosystems such as **Apache Hadoop** (combining **HDFS** — Hadoop Distributed File System — for fault-tolerant storage and **MapReduce** for batch parallel processing), **Apache Spark** (which performs **in-memory** processing up to 100× faster than disk-based MapReduce), and **NoSQL databases** (MongoDB for documents, Cassandra for wide columns, Redis for key-value caching, Neo4j for graphs).' },
        { t: 'h', text: 'The Data Science Lifecycle' },
        { t: 'p', text: '**Data Science** is an interdisciplinary field combining statistics, programming (Python/R), domain knowledge and machine learning to extract insight from data. Its standard end-to-end lifecycle follows six iterative stages:' },
        { t: 'list', items: [
          '**1. Problem Definition & Data Collection:** Frame the business/research question and gather raw data from databases, APIs, web scraping, surveys or IoT sensors.',
          '**2. Data Cleaning & Preprocessing (Data Wrangling):** Often consumes 60–80 % of a data scientist’s time — handling missing values, removing duplicates, fixing inconsistent date/unit formats, treating outliers and encoding categorical variables.',
          '**3. Exploratory Data Analysis (EDA):** Computing summary statistics (mean, median, variance, correlation) and plotting histograms, box plots and scatter plots to understand distributions and spot patterns.',
          '**4. Feature Engineering & Modelling:** Selecting/creating informative features and training statistical or ML models (regression, classification, clustering) on the training set.',
          '**5. Evaluation:** Measuring generalisation on the held-out test set using appropriate metrics (RMSE/R^{2} for regression; Accuracy, Precision, Recall, F1-score for classification).',
          '**6. Deployment & Monitoring:** Serving the trained model in production (via REST APIs or dashboards) and continuously monitoring for **data drift** so the model is retrained when real-world patterns shift.'
        ] },
        { t: 'h', text: 'Internet of Things (IoT) and Smart Cities' },
        { t: 'p', text: 'The **Internet of Things (IoT)** is a network of physical everyday objects (*"things"*) embedded with **sensors** (temperature, humidity, motion, RFID, GPS), **actuators** (valves, motors, relays), microcontrollers (Arduino, ESP32, Raspberry Pi) and network connectivity (Wi-Fi, Bluetooth/BLE, ZigBee, LoRaWAN, 5G) so they can collect and exchange data autonomously over the Internet. Lightweight protocols like **MQTT** (publish-subscribe) and **CoAP** are favoured over heavy HTTP on battery-powered IoT nodes.' },
        { t: 'p', text: 'In **Smart Cities** (such as India’s Smart Cities Mission covering Patna, Bhagalpur, Muzaffarpur and Bihar Sharif), IoT powers smart streetlights that dim automatically when roads are empty, ultrasonic waste-bin sensors that optimise garbage-truck routes, smart electricity/water meters, air-quality monitoring stations, and intelligent traffic management. In **Smart Agriculture**, soil-moisture sensors trigger drip irrigation automatically, conserving groundwater.' },
        { t: 'h', text: 'Edge Computing and Fog Computing vs Cloud Computing' },
        { t: 'p', text: 'Sending every raw CCTV video frame or autonomous-car LiDAR reading across the Internet to a distant Cloud data centre creates unacceptable **network latency** (delay), wastes huge **bandwidth**, and breaks if the Internet link drops. Two architectural layers solve this by moving computation closer to the data source:' },
        { t: 'table', title: 'Cloud vs Fog vs Edge Computing', head: ['Dimension', 'Edge Computing', 'Fog Computing', 'Cloud Computing'], rows: [
          ['Where Processing Happens', '**Directly on the IoT device** or attached local microcontroller', 'On **local network gateways, routers or on-prem micro-servers** (LAN level)', 'In **centralised remote data centres** over the WAN/Internet'],
          ['Latency (Delay)', '**Ultra-low** (milliseconds — real-time)', 'Low (tens of milliseconds)', 'Higher (tens to hundreds of milliseconds)'],
          ['Compute & Storage Power', 'Limited (battery/chip constrained)', 'Moderate (local gateway/edge server)', '**Virtually unlimited** (elastic clusters)'],
          ['Bandwidth Usage', 'Minimal (only summaries/alerts sent up)', 'Moderate (aggregated locally)', 'High if raw sensor streams are uploaded'],
          ['Best Use Case', 'Autonomous car emergency braking, smartwatch fall detection, pacemaker', 'Smart factory floor gateway, hospital ward monitor hub, traffic-junction controller', 'Long-term historical analytics, training massive LLMs, global ERP']
        ] },
        { t: 'callout', kind: 'shortcut', title: 'One-line memory hook for Edge vs Fog vs Cloud', text: '**Edge** = computation *on* the device itself; **Fog** = computation *near* the device on the local router/gateway ("fog is cloud close to the ground", a term coined by Cisco); **Cloud** = computation *far away* in centralised data centres.' },
        { t: 'example', n: '5.1', level: 2, title: 'Edge vs Cloud latency calculation for an autonomous vehicle', problem: 'An autonomous vehicle travelling at 72 km/h detects a pedestrian and must trigger braking within 15 ms. Sending the camera frame to a remote Cloud server takes 20 ms upload + 5 ms inference + 20 ms download. Processing on the car’s on-board Edge AI chip takes 1 ms bus transfer + 2 ms inference + 1 ms brake signal. (a) Compare total latencies and speed-up factor. (b) How far does the car travel during the Cloud delay vs the Edge delay?', recognise: 'Real-time safety deadline (< 15 ms) + distance = speed × time.', method: 'Sum latency components for Cloud and Edge, convert 72 km/h to m/s (÷ 3.6 = 20 m/s), and multiply by time in seconds.', steps: [
          'Cloud round-trip latency = 20 + 5 + 20 = **45 ms** (0.045 s) — **fails** the 15 ms safety deadline!',
          'Edge local latency = 1 + 2 + 1 = **4 ms** (0.004 s) — **passes** comfortably. Speed-up factor = 45 / 4 = **11.25× faster**.',
          'Car speed = 72 km/h ÷ 3.6 = **20 m/s**.',
          'Distance travelled before braking starts: Cloud = `20 × 0.045 = 0.90 m` (90 cm); Edge = `20 × 0.004 = 0.08 m` (8 cm) — saving 82 cm of stopping distance!'
        ], answer: 'Cloud = 45 ms (0.90 m travelled, fails); Edge = 4 ms (0.08 m travelled, 11.25× faster, passes).', verify: '0.90 m − 0.08 m = 0.82 m = 20 m/s × 0.041 s. Every safety-critical real-time IoT loop requires Edge computing.' },
        { t: 'hinglish', text: '**Hinglish recap:** Big Data ke **5 Vs** bilkul pakke rakho — **Volume** (size), **Velocity** (speed), **Variety** (structured/unstructured formats), **Veracity** (accuracy/trust) aur **Value** (fayda/insight). Data Science mein sabse zyada waqt **Data Cleaning** mein lagta hai. IoT mein sensors + Internet + actuators milkar Smart Cities banate hain. Aur jahan turant decision chahiye (**low latency**, jaise self-driving car brake), wahan door ke Cloud ke bajay **Edge / Fog Computing** use hota hai.' }
      ]
    }
,
    {
      id: 't6',
      title: '6. Blockchain, Cryptocurrency and CBDC (Digital Rupee / e₹)',
      level: 2,
      blocks: [
        { t: 'p', text: 'A **Blockchain** is a **decentralised, distributed, append-only digital ledger** shared across a peer-to-peer network of computers (nodes) so that recorded transactions cannot be altered retroactively without the consensus of the network. First popularised in **2008** by the pseudonymous **Satoshi Nakamoto** as the underlying ledger of Bitcoin, blockchain solves the **double-spending problem** for digital assets without relying on a single trusted central bank or clearinghouse.' },
        { t: 'h', text: 'Block structure, cryptographic hash chaining and immutability' },
        { t: 'p', text: 'Instead of storing records in one central SQL database controlled by an administrator, a blockchain groups verified transactions into discrete **blocks** chained chronologically. Every block contains five essential fields: (1) **Block Index / Height** (`0, 1, 2, ...`), (2) **Timestamp**, (3) **Transaction Data** (often summarised via a **Merkle Tree** root hash), (4) **Nonce** (a number adjusted during mining), and (5) **`prev_hash`** — the cryptographic hash (typically **SHA-256**, producing a 256-bit / 64-hex-character fingerprint) of the immediately preceding block. Block #0, the very first block in any chain, has no predecessor and is called the **Genesis Block** (`prev_hash = 0000...`).' },
        { t: 'svg', svg: blockchainSvg, title: 'Cryptographic hash chaining in a Blockchain', caption: 'Each block embeds the SHA-256 hash of the previous block. Altering even a single bit in Block #1 changes its hash completely, invalidating Block #2 and every block that follows.' },
        { t: 'p', text: 'This chaining creates **immutability** through the **Avalanche Effect** of cryptographic hash functions: changing even a single rupee or comma inside Block #1 completely scrambles Block #1’s SHA-256 hash. Because Block #2 stores Block #1’s original hash inside its `prev_hash` field, the link breaks immediately! To hide tampering, an attacker would have to recompute the hashes and consensus proofs of Block #1, Block #2 and *every subsequent block* faster than the rest of the global honest network — which is computationally infeasible in a large blockchain.' },
        { t: 'h', text: 'Consensus Mechanisms: Proof of Work (PoW) vs Proof of Stake (PoS)' },
        { t: 'p', text: 'Because there is no central boss, nodes must agree on which new block is valid and gets appended next. The protocol achieving this agreement is called a **Consensus Mechanism**. Two mechanisms dominate exams:' },
        { t: 'table', title: 'Proof of Work (PoW) vs Proof of Stake (PoS)', head: ['Feature', 'Proof of Work (PoW)', 'Proof of Stake (PoS)'], rows: [
          ['How Validator Is Chosen', '**Miners** race to solve a computationally hard cryptographic puzzle (finding a **nonce** whose block hash starts with required leading zeros)', '**Validators** are selected probabilistically in proportion to the cryptocurrency they lock up (**stake**) as collateral'],
          ['Energy Consumption', '**Very high** (specialised ASIC hardware consumes massive electricity)', '**Very low** (~99.9 % less energy than PoW)'],
          ['Attack Deterrence', 'Requires controlling > 50 % of global hashing power (**51 % attack**)', 'Dishonest validators lose their locked stake (**Slashing**)'],
          ['Throughput / Speed', 'Slower (Bitcoin ~7 TPS, ~10 min/block)', 'Faster finality and higher scalability'],
          ['Famous Examples', '**Bitcoin**, Litecoin, Ethereum (pre-2022)', '**Ethereum (post-Merge 2022)**, Cardano, Solana, Polygon']
        ] },
        { t: 'p', text: 'Blockchains also support **Smart Contracts** — self-executing code stored directly on the blockchain (pioneered by **Ethereum**) that automatically enforces agreement terms (*"if shipment GPS reaches Patna warehouse, release payment to supplier"*) with no middleman. By access model, blockchains are **Public / Permissionless** (anyone can join and validate, e.g., Bitcoin, Ethereum), **Private / Permissioned** (controlled by one organisation, e.g., Hyperledger Fabric), or **Consortium** (governed by a group of banks or institutions).' },
        { t: 'h', text: 'Cryptocurrency vs CBDC (Central Bank Digital Currency / Digital Rupee e₹)' },
        { t: 'p', text: 'This distinction is one of the hottest current-affairs + CS crossover questions in Bihar STET and BPSC TRE. A **Cryptocurrency** (such as Bitcoin or Ether) is a **private, decentralised** digital asset secured by cryptography on a public blockchain; it is **not issued by any central bank**, has **no intrinsic backing**, exhibits extreme **price volatility**, and is **NOT legal tender** in India (though virtual digital asset gains are taxed under Indian law).' },
        { t: 'p', text: 'By contrast, a **CBDC (Central Bank Digital Currency)** is the **official digital form of a nation’s sovereign fiat currency**, issued directly by the central bank. In India, the **Reserve Bank of India (RBI)** launched pilot programmes for the **Digital Rupee (`e₹`)** in late 2022 in two variants: **Wholesale CBDC (`e₹-W`)** for inter-bank government-securities settlement (launched November 2022) and **Retail CBDC (`e₹-R`)** for everyday citizen-to-citizen and citizen-to-merchant payments via digital wallets (launched December 2022). Just like physical ₹100 or ₹500 notes, `e₹` is a **direct liability on the RBI’s balance sheet**, holds **1:1 par value** with physical cash, and is **official legal tender**.' },
        { t: 'table', title: 'Cryptocurrency vs RBI Digital Rupee (CBDC / e₹)', head: ['Dimension', 'Cryptocurrency (e.g., Bitcoin)', 'CBDC — Digital Rupee (e₹)'], rows: [
          ['Issuer', 'Decentralised protocol / private community (no sovereign issuer)', '**Reserve Bank of India (RBI)** — sovereign central bank'],
          ['Legal Status in India', '**Not legal tender** (unregulated private virtual digital asset)', '**Official Legal Tender** (same status as physical banknotes)'],
          ['Governance / Ledger', 'Public, permissionless, decentralised blockchain', 'Centralised or permissioned ledger controlled by the RBI'],
          ['Value Stability', 'Highly **volatile** (market-driven speculation)', '**Stable 1:1** exchangeable with physical INR cash'],
          ['Anonymity & Regulation', 'Pseudonymous; outside central-bank monetary policy', 'Regulated KYC/AML (with cash-like privacy for small retail tiers)']
        ] },
        { t: 'example', n: '6.1', level: 2, title: 'Detecting tampering in a 3-block Blockchain', problem: 'A 3-block chain has: Block #0 (`hash = 10a4`), Block #1 (`prev_hash = 10a4`, Tx = "Pay ₹500", `hash = 8f2c`), Block #2 (`prev_hash = 8f2c`, Tx = "Pay ₹200", `hash = 4d9e`). An attacker edits Block #1’s transaction to "Pay ₹5000", which changes Block #1’s computed hash to `c71b`. How does a validating node immediately catch the fraud?', recognise: 'Hash-chain verification → check whether Block #(k)’s stored prev_hash matches recomputed hash(Block #(k−1)).', method: 'Compare the newly computed hash of Block #1 against the prev_hash recorded inside Block #2.', steps: [
          'Validating node recomputes `SHA-256(Block #1)` with the altered text "Pay ₹5000" and gets `c71b`.',
          'The node inspects Block #2 and sees `Block #2.prev_hash = 8f2c`.',
          'Because `c71b ≠ 8f2c`, the cryptographic link between Block #1 and Block #2 is broken, so the node immediately **rejects** the tampered chain as invalid.'
        ], answer: 'Block #1’s new hash (`c71b`) no longer matches Block #2’s stored `prev_hash` (`8f2c`), exposing the tampering instantly.', verify: 'Even if the attacker re-mined Block #2, honest network nodes hold copies of the original longer chain and reject the forged branch.' },
        { t: 'example', n: '6.2', level: 1, title: 'Distinguishing UPI, Cryptocurrency and RBI e-Rupee (CBDC)', problem: 'A student argues: *"UPI is India’s CBDC, and Bitcoin is also legal tender because people trade it online."* Identify both factual errors and state the correct distinction.', recognise: 'UPI = payment rail moving bank money; e₹ = digital sovereign currency itself; Bitcoin = private crypto, not legal tender.', method: 'Compare issuer, legal-tender status and settlement layer.', steps: [
          '**Error 1 (UPI vs CBDC):** **UPI** (Unified Payments Interface, built by NPCI) is a *payment messaging rail* that transfers money sitting in commercial bank accounts. **e₹ (CBDC)** is the *actual digital currency token* issued directly by the RBI — settling peer-to-peer without necessarily touching a commercial bank ledger (though e₹ wallets can interoperate with UPI QR codes).',
          '**Error 2 (Bitcoin legal status):** Bitcoin is a decentralised private **cryptocurrency**, NOT legal tender in India; no merchant is legally required to accept it.'
        ], answer: 'UPI is a bank-account payment rail (not a currency), RBI e₹ is India’s legal-tender CBDC, and Bitcoin is a non-legal-tender private cryptocurrency.', verify: 'Key exam anchor: CBDC = RBI-issued, centralised/permissioned, 1:1 with INR, legal tender.' },
        { t: 'callout', kind: 'trap', title: 'Blockchain ≠ Bitcoin', text: '**Bitcoin** is just *one* application (a cryptocurrency) built on top of **Blockchain** technology. Blockchain itself is a general-purpose distributed ledger used in land registries, supply-chain tracking, academic certificate verification and healthcare records — with zero cryptocurrency required.' },
        { t: 'hinglish', text: '**Hinglish recap:** **Blockchain** ek shared digital register hai jisme har block ke paas pichhle block ka **SHA-256 hash (`prev_hash`)** hota hai — isliye purana record badalna namumkin (**immutable**) ho jaata hai. Pehla block **Genesis Block** kehlata hai. **PoW** (Bitcoin) mein mining se zyada bijli kharch hoti hai; **PoS** (Ethereum) mein coins stake karke low energy mein validation hota hai. Yaad rakho: **Cryptocurrency** private aur volatile hai (legal tender NAHI), jabki **RBI ka Digital Rupee (e₹ / CBDC)** sarkari, centralised aur **legal tender** hai!' }
      ]
    },
    {
      id: 't7',
      title: '7. Computer Graphics basics: Raster vs Vector, Resolution, Frame Buffer and Colour Models',
      level: 1,
      blocks: [
        { t: 'p', text: '**Computer Graphics** is the discipline of creating, storing, manipulating and displaying visual images using computers — powering everything from graphical user interfaces (GUIs), video games and medical MRI visualisations to CAD engineering blueprints and animated cinema. At the lowest hardware level, modern screens display images as a rectangular grid of tiny luminous dots called **Pixels** (short for *Picture Elements*).' },
        { t: 'h', text: 'Raster (Bitmap) Graphics vs Vector Graphics' },
        { t: 'p', text: 'Every 2D digital graphic falls into one of two fundamental representations — a guaranteed comparison question in EMG.3:' },
        { t: 'table', title: 'Raster (Bitmap) vs Vector Graphics', head: ['Property', 'Raster (Bitmap) Graphics', 'Vector Graphics'], rows: [
          ['Representation', 'Fixed 2D grid of coloured **pixels** (bitmap)', '**Mathematical equations** of primitives (points, lines, curves/Bézier paths, polygons)'],
          ['Scaling / Zooming', '**Resolution-dependent** — zooming in causes **pixelation (jaggies / aliasing)**', '**Resolution-independent** — scales infinitely from a postage stamp to a billboard with razor-sharp edges'],
          ['File Size', 'Large for high-resolution photos (depends on width × height × bit-depth)', 'Very small for logos, diagrams and technical drawings (depends only on number of shapes)'],
          ['Best Use Cases', 'Digital photographs, scanned documents, realistic textures, satellite imagery', 'Company logos, fonts (TrueType), CAD blueprints, maps, UI icons, diagrams'],
          ['Common Formats', '**JPEG, PNG, GIF, BMP, TIFF, WebP**', '**SVG, EPS, AI (Adobe Illustrator), PDF (vector paths)**']
        ] },
        { t: 'h', text: 'Pixel, Resolution, Aspect Ratio, Refresh Rate and Frame Buffer' },
        { t: 'list', items: [
          '**Resolution:** Total number of pixels arranged horizontally (`W`) and vertically (`H`), e.g., Full HD **`1920 × 1080`** (~2.07 megapixels) or 4K UHD **`3840 × 2160`**. Print/display sharpness is measured in **PPI** (Pixels Per Inch) for screens and **DPI** (Dots Per Inch) for printers.',
          '**Aspect Ratio:** The proportional ratio of width to height (`W : H`), simplified to lowest whole numbers — e.g., `1920 : 1080 = 16 : 9` (modern widescreen), `1024 : 768 = 4 : 3` (classic monitors).',
          '**Bit Depth (Colour Depth, `b`):** Number of bits stored per pixel in memory. A `b`-bit display can represent **`2^{b}`** distinct colours: 1-bit = 2 colours (black & white), 8-bit = 256 colours, 16-bit (High Color) = 65,536 colours, **24-bit (True Color)** = 8 bits each for R, G, B = **`16,777,216`** (~16.7 million) colours, and 32-bit = 24-bit RGB + 8-bit Alpha (transparency).',
          '**Frame Buffer (Refresh Buffer):** Dedicated video RAM (VRAM) holding the colour value of every pixel on screen for the current frame. A **Video Controller** reads the frame buffer repeatedly at the **Refresh Rate** (e.g., 60 Hz = 60 full screens per second) to prevent visible flicker. **Non-interlaced (Progressive)** displays draw every scanline in order (`1, 2, 3, ...`), whereas **Interlaced** displays draw odd lines first and even lines second.'
        ] },
        { t: 'formula', name: 'Frame Buffer Memory Size', html: 'Memory (bytes) = <frac>W &times; H &times; b</frac> / 8 &nbsp;&nbsp;&nbsp; Colours = 2<sup>b</sup>', vars: [['W', 'horizontal resolution (pixels)'], ['H', 'vertical resolution (pixels)'], ['b', 'colour depth (bits per pixel)']] },
        { t: 'h', text: 'Colour Models: RGB (Additive), CMYK (Subtractive) and HSV' },
        { t: 'p', text: 'A **Colour Model** is a mathematical system for representing colours as tuples of numbers. Exams relentlessly test the difference between light-emitting displays (**RGB**) and ink-on-paper printing (**CMYK**):' },
        { t: 'svg', svg: colorModelSvg, title: 'RGB Additive Colour Model vs CMYK Subtractive Colour Model', caption: 'RGB adds light beams on a dark screen to reach White; CMYK absorbs (subtracts) light wavelengths from white paper to reach Black.' },
        { t: 'list', items: [
          '**RGB (Red, Green, Blue) — Additive Model:** Used by **self-luminous devices** (LCD/OLED monitors, TVs, smartphones, projectors, digital cameras). Starts from **Black `(0, 0, 0)`** (no light) and adds primary light intensities up to **White `(255, 255, 255)`** in 24-bit colour. Secondary colours: `R + G = Yellow`, `G + B = Cyan`, `R + B = Magenta`.',
          '**CMYK (Cyan, Magenta, Yellow, Key/Black) — Subtractive Model:** Used in **colour printing** (inkjet/laser printers, books, newspapers). Starts from **White paper** (reflects all light) and applies inks that *absorb (subtract)* wavelengths. In theory `C + M + Y = Black`, but real inks mix into a muddy dark brown and waste expensive coloured ink, so pure black ink **`K` (Key)** is added for crisp text and deep shadows.',
          '**HSV / HSB (Hue, Saturation, Value/Brightness):** An intuitive human-friendly cylindrical model used in graphic-design colour pickers — **Hue** (`0°–360°`) selects the pure pigment around the colour wheel, **Saturation** (`0–100 %`) controls vividness vs greyness, and **Value/Brightness** (`0–100 %`) controls lightness from black to bright.'
        ] },
        { t: 'example', n: '7.1', level: 2, title: 'Frame-buffer memory size for a Full HD 24-bit display', problem: 'Calculate the exact frame-buffer memory required for a Full HD display with resolution `1920 × 1080` pixels and **24-bit True Color** depth. Express the answer in bytes, binary MiB (MB in OS/exam convention, `1 MiB = 1024^{2}` bytes) and decimal MB (`10^{6}` bytes), and find its aspect ratio.', recognise: 'Frame buffer = (W × H × b) / 8 bytes; Aspect ratio = W : H reduced by GCD.', method: 'Multiply W × H × (24/8), then divide by 1,048,576 for binary MiB and 1,000,000 for decimal MB.', steps: [
          'Total pixels = `1920 × 1080 = 2,073,600` pixels.',
          'Bytes per pixel = `24 / 8 = 3` bytes.',
          'Total memory = `2,073,600 × 3 = 6,220,800` bytes.',
          'In binary MiB (`÷ 1,048,576`): `6,220,800 / 1,048,576 = 5.9326... ≈ 5.93 MiB` (often written `5.93 MB` in CS exams). In decimal MB (`÷ 10^{6}`): `6.22 MB`.',
          'Aspect ratio: GCD(1920, 1080) = 120 → `1920/120 : 1080/120 = 16 : 9`.'
        ], answer: '6,220,800 bytes ≈ 5.93 MiB (or 6.22 decimal MB); Aspect Ratio = 16:9.', verify: 'Check order of magnitude: ~2 million pixels × 3 bytes ≈ 6 million bytes ≈ 6 MB. Always watch whether MCQ options use `1024^{2}` (5.93 MB) or `10^{6}` (6.22 MB).' },
        { t: 'example', n: '7.2', level: 1, title: 'Frame-buffer size and colour count for a 1024 × 768 16-bit screen', problem: 'A classic monitor has resolution `1024 × 768` and 16-bit High Color depth. Find: (a) maximum distinct colours, (b) exact frame-buffer size in MiB, and (c) aspect ratio.', recognise: 'Colours = 2^b; Memory = W × H × (b/8) ÷ 1024^2; notice 1024 cancels cleanly!', method: 'Divide 1024 × 768 × 2 by 1024 × 1024.', steps: [
          '(a) Distinct colours = `2^{16} = 65,536` colours.',
          '(b) Bytes per pixel = `16 / 8 = 2` bytes. Total bytes = `1024 × 768 × 2 = 1,572,864` bytes.',
          'In MiB: `(1024 × 768 × 2) / (1024 × 1024) = (768 × 2) / 1024 = 1536 / 1024 = 1.5 MiB` (exact!).',
          '(c) Aspect ratio: GCD(1024, 768) = 256 → `1024/256 : 768/256 = 4 : 3`.'
        ], answer: '65,536 colours; 1.5 MiB exact frame buffer; 4:3 aspect ratio.', verify: '1.5 × 1,048,576 = 1,572,864 bytes — exact match.' },
        { t: 'hinglish', text: '**Hinglish recap:** **Raster (Bitmap)** pixels ka grid hai (zoom karne par phat jaata hai — JPEG, PNG), jabki **Vector** maths equations par chalta hai (zoom karne par bilkul sharp rehta hai — SVG). Frame buffer ka formula rat lo: **`(W × H × bit-depth) / 8` bytes**. Colour models mein hamesha yaad rakho: **RGB Additive** hai (screen/light ke liye, R+G+B = White) aur **CMYK Subtractive** hai (printer/ink ke liye, K = Black/Key).' }
      ]
    },
    {
      id: 't8',
      title: '8. Line-Drawing Algorithms: DDA vs Bresenham’s Line Algorithm (with pixel traces)',
      level: 3,
      blocks: [
        { t: 'p', text: 'In mathematics, a straight line joining `(x_{1}, y_{1})` and `(x_{2}, y_{2})` is a continuous curve (`y = mx + c`) containing infinitely many real-valued points. On a raster computer screen, however, pixels sit only at **integer coordinates**. Converting a continuous geometric primitive (line, circle, polygon) into the closest set of discrete integer pixels is called **Scan Conversion** or **Rasterization**. Two classical algorithms dominate every university graphics syllabus and STET/BPSC TRE exam: **DDA** and **Bresenham’s Line Algorithm**.' },
        { t: 'h', text: '1. DDA (Digital Differential Analyzer) Algorithm' },
        { t: 'p', text: 'The **DDA algorithm** is a simple incremental scan-conversion method based on the line slope `m = Δy / Δx`, where `Δx = x_{2} − x_{1}` and `Δy = y_{2} − y_{1}`. Instead of evaluating `y = mx + c` with a multiplication at every pixel, DDA steps along the axis that changes more (`steps = max(|Δx|, |Δy|)`) by adding constant increments at each iteration:' },
        { t: 'formula', name: 'DDA Line-Drawing Equations', html: '&Delta;x = x<sub>2</sub> &minus; x<sub>1</sub>, &nbsp; &Delta;y = y<sub>2</sub> &minus; y<sub>1</sub>, &nbsp; steps = max(|&Delta;x|, |&Delta;y|)<br/>x<sub>inc</sub> = &Delta;x / steps, &nbsp; y<sub>inc</sub> = &Delta;y / steps', vars: [['steps', 'total iterations (integer)'], ['x_inc, y_inc', 'per-step increments (at least one is ±1; the other is floating-point)']] },
        { t: 'p', text: 'Starting at `(x, y) = (x_{1}, y_{1})`, we repeat `steps` times: `x = x + x_{inc}`, `y = y + y_{inc}`, and plot `(round(x), round(y))`. **Advantage:** Very simple to understand and works for all slopes (`|m| ≤ 1` and `|m| > 1`). **Disadvantages:** Requires **floating-point addition** and a **`round()`** operation at every pixel (slow in hardware), and repeated floating-point additions accumulate **rounding drift** on very long lines.' },
        { t: 'h', text: '2. Bresenham’s Line-Drawing Algorithm (Integer-Only)' },
        { t: 'p', text: 'Developed by **Jack E. Bresenham** at IBM in **1962**, **Bresenham’s Line Algorithm** completely eliminates floating-point arithmetic and rounding! For a gentle positive slope (`0 < m < 1`, where `Δx > Δy > 0`), moving one pixel right from `(x_{k}, y_{k})` leaves only **two candidate pixels**: East `(x_{k} + 1, y_{k})` or North-East `(x_{k} + 1, y_{k} + 1)`. Bresenham tracks the vertical distances `d_{lower}` and `d_{upper}` from the true line to these two candidates and scales `Δx · (d_{lower} − d_{upper})` into a pure **integer decision parameter `p_{k}`**:' },
        { t: 'formula', name: 'Bresenham’s Algorithm (for 0 < m < 1)', html: 'p<sub>0</sub> = 2&Delta;y &minus; &Delta;x &nbsp;&nbsp; (start at x<sub>1</sub>, y<sub>1</sub>)<br/>If p<sub>k</sub> &lt; 0: plot (x<sub>k</sub>+1, y<sub>k</sub>), &nbsp; p<sub>k+1</sub> = p<sub>k</sub> + 2&Delta;y<br/>If p<sub>k</sub> &ge; 0: plot (x<sub>k</sub>+1, y<sub>k</sub>+1), &nbsp; p<sub>k+1</sub> = p<sub>k</sub> + 2&Delta;y &minus; 2&Delta;x', vars: [['p_0', 'initial integer decision parameter'], ['p_k', 'decision parameter at step k (pure integer!)']] },
        { t: 'svg', svg: lineAlgoSvg, title: 'Bresenham Pixel Grid Trace from (1,1) to (5,3)', caption: 'Notice how the dashed ideal line passes through the centres of (1,1), (3,2) and (5,3), while Bresenham picks the exact nearest integer pixels using only +4 and −4 additions.' },
        { t: 'table', title: 'DDA vs Bresenham’s Line Algorithm — Master Exam Comparison', head: ['Property', 'DDA Algorithm', 'Bresenham’s Algorithm'], rows: [
          ['Arithmetic Used', '**Floating-point** division and addition', '**Integer-only** addition, subtraction and bit-shift (`×2`)'],
          ['Rounding Required?', '**Yes** (`round(x), round(y)` at every step)', '**No** — coordinates are always exact integers'],
          ['Execution Speed', 'Slower (FP ops + rounding overhead)', '**Faster** — ideal for GPU/hardware implementation'],
          ['Accuracy on Long Lines', 'Accumulated floating-point drift over long spans', '**Exact** nearest-pixel selection with zero drift'],
          ['Key Exam Formula', '`steps = max(|Δx|, |Δy|)`; `x_{inc} = Δx/steps`', '`p_{0} = 2Δy − Δx`; update by `+2Δy` or `+2Δy − 2Δx`']
        ] },
        { t: 'example', n: '8.1', level: 2, title: 'DDA pixel-plotting trace from (2, 3) to (6, 5)', problem: 'Using the DDA line-drawing algorithm, find all intermediate pixel coordinates plotted between `(2, 3)` and `(6, 5)`.', recognise: 'DDA → compute Δx, Δy, steps = max(|Δx|, |Δy|), x_inc, y_inc, then iterate and round.', method: 'Start at (2, 3), add (x_inc, y_inc) each step, and round to nearest integer.', steps: [
          '`Δx = 6 − 2 = 4`; `Δy = 5 − 3 = 2`; `steps = max(4, 2) = 4`.',
          '`x_{inc} = 4 / 4 = 1.0`; `y_{inc} = 2 / 4 = 0.5`.',
          'Step 0 (start): `(2, 3)` → plot **`(2, 3)`**.',
          'Step 1: `x = 3.0`, `y = 3.5` → `round(3.5) = 4` → plot **`(3, 4)`**.',
          'Step 2: `x = 4.0`, `y = 4.0` → plot **`(4, 4)`**.',
          'Step 3: `x = 5.0`, `y = 4.5` → `round(4.5) = 5` → plot **`(5, 5)`**.',
          'Step 4: `x = 6.0`, `y = 5.0` → plot **`(6, 5)`**.'
        ], answer: 'Plotted pixels: (2, 3), (3, 4), (4, 4), (5, 5), (6, 5).', verify: 'Total points plotted = steps + 1 = 5 pixels, beginning at (2, 3) and ending exactly at (6, 5).' },
        { t: 'example', n: '8.2', level: 3, title: 'Bresenham’s decision-parameter trace from (1, 1) to (5, 3)', problem: 'Using Bresenham’s line-drawing algorithm, trace `p_{k}` and list every pixel plotted from `(1, 1)` to `(5, 3)`.', recognise: 'Slope m = (3−1)/(5−1) = 2/4 = 0.5 (0 < m < 1) → apply standard Bresenham integer formulas.', method: 'Precompute 2Δy, 2Δy − 2Δx and p_0 = 2Δy − Δx, then step x from 1 to 5.', steps: [
          '`Δx = 5 − 1 = 4`, `Δy = 3 − 1 = 2`. Constants: `2Δy = 4`, `2Δy − 2Δx = 4 − 8 = −4`.',
          'Initial parameter: `p_{0} = 2Δy − Δx = 4 − 4 = 0`. Plot start pixel **`(1, 1)`**.',
          '`k = 0`: `p_{0} = 0 ≥ 0` → increment both `x` and `y` → plot **`(2, 2)`**; `p_{1} = p_{0} + (2Δy − 2Δx) = 0 − 4 = −4`.',
          '`k = 1`: `p_{1} = −4 < 0` → increment `x` only → plot **`(3, 2)`**; `p_{2} = p_{1} + 2Δy = −4 + 4 = 0`.',
          '`k = 2`: `p_{2} = 0 ≥ 0` → increment both `x` and `y` → plot **`(4, 3)`**; `p_{3} = 0 − 4 = −4`.',
          '`k = 3`: `p_{3} = −4 < 0` → increment `x` only → plot **`(5, 3)`**; `p_{4} = −4 + 4 = 0` (endpoint reached).'
        ], answer: 'Plotted pixels: (1, 1), (2, 2), (3, 2), (4, 3), (5, 3).', verify: 'Not a single decimal or division was used — only integer additions of +4 and −4.' },
        { t: 'example', n: '8.3', level: 3, title: 'Bresenham’s trace when p_0 is negative: (0, 0) to (5, 2)', problem: 'Apply Bresenham’s line algorithm from `(0, 0)` to `(5, 2)` and find `p_{0}`, `p_{1}`, `p_{2}` and all plotted pixels.', recognise: 'Δx = 5, Δy = 2 → m = 0.4 (0 < m < 1).', method: 'Compute constants 2Δy = 4, 2Δy − 2Δx = −6, p_0 = 2Δy − Δx = −1.', steps: [
          'Start at **`(0, 0)`** with `p_{0} = 2(2) − 5 = −1`.',
          '`k = 0`: `p_{0} = −1 < 0` → plot **`(1, 0)`**; `p_{1} = −1 + 4 = 3`.',
          '`k = 1`: `p_{1} = 3 ≥ 0` → plot **`(2, 1)`**; `p_{2} = 3 − 6 = −3`.',
          '`k = 2`: `p_{2} = −3 < 0` → plot **`(3, 1)`**; `p_{3} = −3 + 4 = 1`.',
          '`k = 3`: `p_{3} = 1 ≥ 0` → plot **`(4, 2)`**; `p_{4} = 1 − 6 = −5`.',
          '`k = 4`: `p_{4} = −5 < 0` → plot **`(5, 2)`**; `p_{5} = −5 + 4 = −1`.'
        ], answer: 'p_0 = −1, p_1 = 3, p_2 = −3; Pixels: (0, 0), (1, 0), (2, 1), (3, 1), (4, 2), (5, 2).', verify: 'At x = 2, true y = 0.8 (rounds to 1 ✓); at x = 3, true y = 1.2 (rounds to 1 ✓); at x = 4, true y = 1.6 (rounds to 2 ✓).' },
        { t: 'callout', kind: 'trap', title: 'Watch the strict inequality `p_k < 0` vs `p_k ≥ 0`', text: 'In standard textbook Bresenham (Hearn & Baker), **`p_{k} < 0`** keeps `y` unchanged and adds `2Δy`, while **`p_{k} ≥ 0`** (including **zero!**) increments `y` by 1 and adds `2Δy − 2Δx`. Getting `p_{k} = 0` backwards is the #1 error in numerical traces.' },
        { t: 'hinglish', text: '**Hinglish recap:** Screen par line draw karne ke 2 famous algorithms hain: **DDA** mein `steps = max(|Δx|, |Δy|)` nikaalkar decimal (`floating-point`) jodte hain aur har step par `round()` karte hain (slow). **Bresenham** sirf **integer addition/subtraction** use karta hai (`p_{0} = 2Δy − Δx`), koi decimal ya rounding nahi — isliye hardware mein bahut tez aur accurate hota hai!' }
      ]
    },
    {
      id: 't9',
      title: '9. 2D Geometric Transformations (3×3 Homogeneous Matrices) and Multimedia Formats',
      level: 3,
      blocks: [
        { t: 'p', text: 'Once objects are modelled as coordinates of vertices, computer graphics systems move, resize, spin, flip and slant them using **2D Geometric Transformations**. Why do textbooks represent a 2D point `(x, y)` as a 3-element column vector `[x, y, 1]^{T}` and use **`3×3` Homogeneous Coordinate Matrices** instead of `2×2` matrices? Because Scaling and Rotation are *multiplicative* (`P\' = M · P`), whereas Translation is *additive* (`P\' = P + T`). Adding a third homogeneous coordinate (`1`) lets **every transformation — including Translation — be expressed as a single `3×3` matrix multiplication**, so a chain of transformations can be pre-multiplied into one composite matrix!' },
        { t: 'h', text: 'Core 2D Transformation Equations and 3×3 Homogeneous Matrices' },
        { t: 'table', title: 'Standard 2D Transformations in Homogeneous Coordinates', head: ['Transformation', 'Coordinate Equations', '3×3 Matrix (Column-Vector Form)', 'Key Property'], rows: [
          ['**Translation** by `(t_{x}, t_{y})`', '`x\' = x + t_{x}`, `y\' = y + t_{y}`', '`[[1, 0, t_x], [0, 1, t_y], [0, 0, 1]]`', 'Rigid-body shift; preserves shape & size'],
          ['**Scaling** by `(s_{x}, s_{y})` about origin', '`x\' = x · s_{x}`, `y\' = y · s_{y}`', '`[[s_x, 0, 0], [0, s_y, 0], [0, 0, 1]]`', 'Uniform if `s_{x} = s_{y}`; enlarges if `> 1`, shrinks if `< 1`'],
          ['**Rotation** by `θ` (CCW) about origin', '`x\' = x cos θ − y sin θ`, `y\' = x sin θ + y cos θ`', '`[[cos θ, −sin θ, 0], [sin θ, cos θ, 0], [0, 0, 1]]`', 'Rigid-body; positive `θ` is **counter-clockwise (CCW)**'],
          ['**Reflection** about x-axis / y-axis / origin', 'x-axis: `(x, −y)`; y-axis: `(−x, y)`; origin: `(−x, −y)`; `y = x`: `(y, x)`', 'x-axis: `diag(1, −1, 1)`; y-axis: `diag(−1, 1, 1)`', 'Mirror image; determinant = `−1` (except origin = `180°` rot)'],
          ['**Shearing** (`sh_{x}` along x / `sh_{y}` along y)', 'x-shear: `(x + sh_{x}·y, y)`; y-shear: `(x, y + sh_{y}·x)`', 'x-shear: `[[1, sh_x, 0], [0, 1, 0], [0, 0, 1]]`', 'Slants shape while preserving area']
        ] },
        { t: 'callout', kind: 'shortcut', title: 'Instant 90° Rotation & Pivot-Point Rules', text: 'For counter-clockwise rotation about the origin: **`90° CCW` maps `(x, y) → (−y, x)`**; **`180°` maps `(x, y) → (−x, −y)`**; **`270° CCW` (`90° CW`) maps `(x, y) → (y, −x)`**. To rotate or scale about an arbitrary pivot point `(x_{p}, y_{p})`, always apply 3 steps in order: (1) Translate pivot to origin `T(−x_{p}, −y_{p})`, (2) Rotate/Scale, (3) Translate back `T(+x_{p}, +y_{p})`.' },
        { t: 'p', text: 'Remember that **2D matrix multiplication is NOT commutative in general**: translating first and then rotating gives a completely different final position from rotating first and then translating (`R · T ≠ T · R`). In column-vector notation (`P\' = M_{2} · M_{1} · P`), the **rightmost matrix (`M_{1}`) is applied first**.' },
        { t: 'example', n: '9.1', level: 2, title: '2D Translation followed by Scaling using 3×3 homogeneous matrices', problem: 'A point `P = (3, 4)` is first translated by `(t_{x}, t_{y}) = (5, −2)` and then scaled about the origin by `(s_{x}, s_{y}) = (2, 3)`. Find the final coordinates both step by step and using the composite `3×3` matrix `M = S · T`.', recognise: 'Translate first (T), scale second (S) → composite matrix M = S · T applied to [3, 4, 1]^T.', method: 'Compute intermediate P\' = T(P), then P\'\' = S(P\'), and cross-check with M = S · T.', steps: [
          'Step 1 (Translation): `x\' = 3 + 5 = 8`, `y\' = 4 + (−2) = 2` → `P\' = (8, 2)`.',
          'Step 2 (Scaling): `x\'\' = 8 × 2 = 16`, `y\'\' = 2 × 3 = 6` → **`P\'\' = (16, 6)`**.',
          'Cross-check via `3×3` matrix `S · T`: `[[2, 0, 0], [0, 3, 0], [0, 0, 1]] × [[1, 0, 5], [0, 1, −2], [0, 0, 1]] = [[2, 0, 10], [0, 3, −6], [0, 0, 1]]`.',
          'Multiply `M × [3, 4, 1]^{T} = [2(3) + 10, 3(4) − 6, 1]^{T} = [16, 6, 1]^{T}` → **`(16, 6)`**.'
        ], answer: 'Final coordinates = (16, 6).', verify: 'Notice that reversing the order (Scale first → (6, 12), then Translate → (11, 10)) gives a different point, proving non-commutativity.' },
        { t: 'example', n: '9.2', level: 2, title: '2D Counter-Clockwise 90° Rotation of a point', problem: 'Rotate the point `P = (4, 2)` by `θ = 90°` counter-clockwise (CCW) about the origin using the 2D rotation equations.', recognise: 'CCW rotation about origin → x\' = x cos θ − y sin θ, y\' = x sin θ + y cos θ.', method: 'Substitute cos 90° = 0 and sin 90° = 1.', steps: [
          '`cos 90° = 0`, `sin 90° = 1`.',
          '`x\' = 4 · cos 90° − 2 · sin 90° = 4(0) − 2(1) = −2`.',
          '`y\' = 4 · sin 90° + 2 · cos 90° = 4(1) + 2(0) = 4`.'
        ], answer: 'Rotated point P\' = (−2, 4).', verify: 'Distance from origin is preserved: `√(4^{2} + 2^{2}) = √20` and `√((−2)^{2} + 4^{2}) = √20`. Matches the shortcut `(x, y) → (−y, x)`.' },
        { t: 'h', text: 'Multimedia Formats and Compression (Lossless vs Lossy)' },
        { t: 'p', text: '**Multimedia** integrates text, images, audio, animation and video into unified digital experiences. Raw uncompressed media is enormous (one minute of 1080p video can exceed 10 GB), so **Data Compression** is indispensable. Compression falls into two strict categories:' },
        { t: 'list', items: [
          '**Lossless Compression:** Reconstructs the **exact bit-for-bit original data** upon decompression with zero quality loss. Essential for executable programs, text documents, medical X-rays, ZIP archives and sharp line-art graphics. Typical ratios: `2:1` to `4:1`. Algorithms: **Run-Length Encoding (RLE)**, **Huffman Coding**, **LZW (Lempel-Ziv-Welch)** and **DEFLATE**.',
          '**Lossy Compression:** Permanently discards subtle perceptual details that human eyes or ears barely notice (e.g., high-frequency colour variations or masked audio frequencies) to achieve huge size reductions (`10:1` to `100:1`). Ideal for photographs, streaming music and online video, but repeated re-saving degrades quality.'
        ] },
        { t: 'table', title: 'High-Yield Multimedia File Formats Comparison', head: ['Format', 'Media Type', 'Compression', 'Key Technical Trait & Best Use'], rows: [
          ['**JPEG / JPG**', 'Image (Raster)', '**Lossy** (DCT — Discrete Cosine Transform)', 'Best for **photographs** (24-bit colour); does **NOT** support transparency or animation'],
          ['**PNG**', 'Image (Raster)', '**Lossless** (DEFLATE)', 'Supports full **alpha-channel transparency**; ideal for screenshots, UI icons, diagrams and web graphics'],
          ['**GIF**', 'Image / Animation', '**Lossless** (LZW, palette-limited)', 'Strictly limited to **256 colours (8-bit)**; supports simple **frame-by-frame animation** and 1-bit transparency'],
          ['**BMP**', 'Image (Raster)', 'Usually **Uncompressed**', 'Exact raw bitmap; very large file size'],
          ['**SVG**', 'Image (**Vector**)', 'XML text (lossless)', 'Infinitely scalable web icons, logos and charts'],
          ['**MP3**', 'Audio', '**Lossy** (psychoacoustic masking)', 'Universal music/podcast audio format (~10:1 smaller than WAV)'],
          ['**WAV / FLAC**', 'Audio', 'WAV: **Uncompressed** PCM; FLAC: **Lossless**', 'Studio mastering and archival audio with zero quality loss'],
          ['**MP4 (H.264 / AVC)**', 'Video + Audio Container', '**Lossy** (spatial + temporal inter-frame compression)', 'Global standard for web video, YouTube, streaming and mobile recording']
        ] },
        { t: 'formula', name: 'Compression Ratio and Space Savings', html: 'CR = <frac>Uncompressed Size</frac> / <frac>Compressed Size</frac> &nbsp;&nbsp;&nbsp; Savings = (1 &minus; 1/CR) &times; 100 %', vars: [['CR', 'Compression Ratio (e.g., 10:1 means 10× smaller)'], ['Savings', 'percentage of storage space saved']] },
        { t: 'example', n: '9.3', level: 1, title: 'Image Compression Ratio and Space Savings calculation', problem: 'An uncompressed `1000 × 800` pixel 24-bit BMP photograph is saved as a `240,000`-byte JPEG file. Compute the uncompressed size in bytes, the Compression Ratio (CR), and the percentage of storage space saved.', recognise: 'Uncompressed size = W × H × (b/8); CR = Uncompressed / Compressed; Savings = (1 − 1/CR) × 100 %.', method: 'Compute raw BMP bytes first, then divide by JPEG bytes.', steps: [
          'Uncompressed size = `1000 × 800 × (24 / 8) = 800,000 × 3 = 2,400,000` bytes.',
          'Compression Ratio `CR = 2,400,000 / 240,000 = 10` (written **`10 : 1`**).',
          'Space Savings `= (1 − 1/10) × 100 % = 0.90 × 100 % = 90 %`.'
        ], answer: 'Uncompressed = 2,400,000 bytes; CR = 10:1; Space Savings = 90 %.', verify: 'Saving 90 % leaves 10 % of 2,400,000 bytes = 240,000 bytes — exact match.' },
        { t: 'hinglish', text: '**Hinglish recap:** 2D graphics mein **Homogeneous Coordinates (`3×3` matrix)** isliye use karte hain taaki **Translation** bhi matrix multiply ban jaaye. `90° CCW` rotation ka shortcut: **`(x, y) → (−y, x)`**. Multimedia formats ka golden table yaad rakho: **JPEG** = lossy photo (no transparency), **PNG** = lossless + transparency, **GIF** = 256 colours + animation, **MP3** = lossy audio, **MP4/H.264** = lossy video.' }
      ]
    },
    {
      id: 't10',
      title: '10. Exam facts, Emerging Tech & Graphics traps and revision strategy',
      level: 2,
      blocks: [
        { t: 'p', text: 'Chapters **EMG.1**, **EMG.2** and **EMG.3** reward students who keep crisp boundaries between similar-sounding terms. In Bihar STET Paper II and BPSC TRE Higher Secondary CS, almost every question in this unit either tests a **direct conceptual contrast** (such as IaaS vs PaaS vs SaaS, RGB vs CMYK, CBDC vs Crypto, Supervised vs Unsupervised vs RL) or asks a **short, deterministic numerical** (frame-buffer MB, DDA/Bresenham next pixel, `90°` rotation, compression ratio).' },
        { t: 'h', text: 'Top 12 High-Frequency Exam Traps to Neutralise' },
        { t: 'table', title: 'Classic Emerging Tech & Computer Graphics Exam Traps', head: ['Common Trap Statement', 'Exact Truth to Mark in Exam'], rows: [
          ['"ChatGPT / Chess AI / Alexa is General AI (Strong AI)"', '**False** — every deployed AI system today is **Narrow (Weak) AI**; true AGI does not yet exist.'],
          ['"Logistic Regression is a Supervised Regression algorithm"', '**False** — Logistic Regression is a **Classification** algorithm (outputs class probabilities via sigmoid).'],
          ['"k-Means is Supervised; k-NN is Unsupervised"', '**Reversed!** **k-Means** = Unsupervised Clustering; **k-NN** = Supervised Classification/Regression.'],
          ['"AWS EC2 is PaaS; Google App Engine is IaaS"', '**Reversed!** **AWS EC2** = **IaaS** (you manage OS); **Google App Engine / Heroku** = **PaaS** (provider manages OS & runtime); **Gmail / Docs** = **SaaS**.'],
          ['"Oracle VirtualBox is a Type-1 Bare-Metal Hypervisor"', '**False** — VirtualBox and VMware Workstation are **Type-2 (Hosted)**; **VMware ESXi, KVM, Hyper-V** are **Type-1 (Bare-Metal)**.'],
          ['"Edge Computing has higher latency than Cloud Computing"', '**Reversed!** **Edge Computing** runs on/near the device specifically to deliver **ultra-low latency** and save WAN bandwidth.'],
          ['"Bitcoin is legal tender in India; CBDC is decentralised crypto"', '**False** — **Cryptocurrency** is private, decentralised and **not legal tender**; **CBDC (RBI e₹)** is sovereign, centralised/permissioned and **official legal tender**.'],
          ['"RGB is subtractive for printers; CMYK is additive for screens"', '**Reversed!** **RGB = Additive** (light/screens, R+G+B = White); **CMYK = Subtractive** (ink/printing, C+M+Y+K → Black).'],
          ['"Bresenham’s line algorithm uses floating-point rounding"', '**False** — **DDA** uses floating-point arithmetic & rounding; **Bresenham** uses **integer-only** addition/subtraction (`p_{0} = 2Δy − Δx`).'],
          ['"2D Rotation and Translation can be done in any order (commutative)"', '**False** — matrix multiplication is **non-commutative** (`R · T ≠ T · R`), and Translation requires **`3×3` homogeneous matrices**.'],
          ['"JPEG is lossless and supports transparency"', '**False** — **JPEG** is **lossy** with no transparency; **PNG** is **lossless** with alpha transparency; **GIF** is 256-colour animation.'],
          ['"Hallucination means an LLM refuses to answer"', '**False** — **Hallucination** means an LLM confidently generates a **plausible-sounding but factually false** answer.']
        ] },
        { t: 'callout', kind: 'recognise', title: '5-Second Exam Question Recognition Guide', text: 'Spot **labelled/unlabelled/reward** → ML Paradigm table. Spot **OS managed by user vs provider vs browser app** → IaaS / PaaS / SaaS. Spot **5 Vs / ultra-low latency** → Big Data / Edge Computing. Spot **`prev_hash` / RBI e₹** → Blockchain / CBDC. Spot **`W × H × b / 8`** → Frame Buffer. Spot **`p_{0} = 2Δy − Δx`** → Bresenham (integer-only). Spot **`(x, y) → (−y, x)`** → `90°` CCW rotation. Spot **lossless + transparent** → PNG.' },
        { t: 'h', text: 'One-Page Revision Strategy for STET & BPSC TRE' },
        { t: 'list', items: [
          '**Day 1 (EMG.1 — AI & ML):** Drill the nested circle (`AI ⊃ ML ⊃ DL ⊃ GenAI`), the 3 AI tiers, the 3 ML paradigms (plus k-Means vs k-NN and Logistic Regression trap), neuron `z = Σw_{i}x_{i} + b`, CNN vs NLP vs Transformer/LLM terms.',
          '**Day 2 (EMG.2 — Cloud, Big Data, IoT, Blockchain):** Sketch the IaaS/PaaS/SaaS shared-responsibility boundary from memory, recite NIST 5 characteristics + Big Data 5 Vs + Edge vs Fog vs Cloud, and review Blockchain `prev_hash` + PoW vs PoS + Crypto vs RBI `e₹` CBDC.',
          '**Day 3 (EMG.3 — Graphics & Multimedia):** Practice 2 frame-buffer calculations (`1920×1080×24`, `1024×768×16`), 1 DDA trace and 1 Bresenham trace by hand, `3×3` homogeneous Translation/Scaling/`90°` Rotation, RGB vs CMYK, and the 6 core multimedia formats (JPEG, PNG, GIF, MP3, WAV, MP4).',
          '**Exam-Hall Checklist:** Double-check **bits vs bytes** (`÷ 8`) and **binary MiB (`÷ 1024^{2}`) vs decimal MB (`÷ 10^{6}`)** in frame-buffer/compression problems, and always verify `p_{k} ≥ 0` (not `p_{k} > 0`) in Bresenham traces.'
        ] },
        { t: 'callout', kind: 'exam', title: 'Highest-ROI formulas to write on your rough sheet first', text: '(1) Frame Buffer = `(W × H × b) / 8` bytes; (2) DDA `steps = max(|Δx|, |Δy|)`; (3) Bresenham `p_{0} = 2Δy − Δx`, `< 0 ⇒ +2Δy`, `≥ 0 ⇒ +2Δy − 2Δx`; (4) `90° CCW`: `(x, y) → (−y, x)`; (5) Compression Ratio `CR = Uncompressed / Compressed`.' },
        { t: 'hinglish', text: '**Hinglish recap:** Revision ka sabse smart tareeka hai **comparison tables + 5 core formulas**. Exam mein 80 % sawal inhi 6 jodon se aate hain: Narrow vs General AI, Supervised vs Unsupervised vs RL, IaaS vs PaaS vs SaaS, Crypto vs RBI e₹ CBDC, RGB vs CMYK, aur DDA vs Bresenham. Neeche diye gaye 38 MCQs aur 18 flashcards ek baar solve kar lo — EMG.1, EMG.2 aur EMG.3 mein full marks pakke!' }
      ]
    }
  ],
  summary: {
    points: [
      'AI (John McCarthy, 1956) is the broadest field: AI ⊃ Machine Learning ⊃ Deep Learning ⊃ Generative AI. All deployed AI today is Narrow (Weak) AI; General (Strong) AI and Super AI remain theoretical. The Turing Test (Alan Turing, 1950) tests text-based human indistinguishability.',
      'ML paradigms: Supervised (labelled data — Regression for continuous values, Classification for discrete categories), Unsupervised (unlabelled data — Clustering like k-Means, Dimensionality Reduction like PCA), Reinforcement Learning (Agent–Environment–State–Action–Reward loop).',
      'Deep Learning uses multi-layer ANNs (weights, bias, ReLU/Sigmoid activations, backpropagation). CNNs excel at Computer Vision; NLP covers tokenization, lemmatization, sentiment analysis and translation; Generative AI/LLMs use Transformer self-attention and can suffer from hallucinations.',
      'NIST Cloud Computing has 5 characteristics (On-demand self-service, Broad network access, Resource pooling, Rapid elasticity, Measured service), 3 service models (IaaS: AWS EC2, PaaS: App Engine/Heroku, SaaS: Gmail/Docs), and 4 deployment models (Public, Private, Hybrid, Community). Type-1 hypervisors run bare-metal (ESXi, KVM); Type-2 run on a host OS (VirtualBox).',
      'Big Data is defined by the 5 Vs (Volume, Velocity, Variety, Veracity, Value). Data Science flows from collection → cleaning → EDA → modelling → evaluation → deployment. IoT connects sensors and actuators; Edge/Fog computing processes data locally for ultra-low latency.',
      'Blockchain is an immutable distributed ledger chaining blocks via cryptographic hashes (prev_hash, SHA-256). PoW uses mining (high energy, Bitcoin); PoS uses staked collateral (low energy, Ethereum). Cryptocurrency is decentralised, volatile and not legal tender, whereas RBI CBDC (e₹) is centralised, 1:1 with INR and official legal tender.',
      'Raster graphics use pixel grids (pixelate when scaled: JPEG, PNG, GIF); Vector graphics use math equations (infinitely scalable: SVG). Frame buffer = (W × H × b) / 8 bytes. RGB is additive (screens: R+G+B = White); CMYK is subtractive (printing: C+M+Y+K → Black).',
      'DDA uses floating-point increments and rounding (steps = max(|Δx|, |Δy|)). Bresenham’s algorithm uses integer-only math (p_0 = 2Δy − Δx; < 0 adds 2Δy, ≥ 0 increments y and adds 2Δy − 2Δx), making it faster and drift-free.',
      '2D transformations use 3×3 homogeneous matrices so translation becomes matrix multiplication; 90° CCW rotation maps (x, y) → (−y, x). JPEG (lossy photo), PNG (lossless + transparency), GIF (256-colour animation), MP3 (lossy audio) and MP4/H.264 (lossy video) are the core multimedia formats.'
    ],
    terms: [
      ['Narrow AI vs General AI', 'Task-specific AI deployed today (Weak AI) versus hypothetical human-level multi-domain AI (Strong AI / AGI).'],
      ['Turing Test', 'Alan Turing’s 1950 Imitation Game testing whether a machine’s text responses are indistinguishable from a human’s.'],
      ['Supervised / Unsupervised / RL', 'ML paradigms using labelled data, unlabelled data, or interactive reward-based feedback respectively.'],
      ['Transformer & Hallucination', 'Self-attention neural architecture powering modern LLMs; hallucination is fluent fabrication of false facts.'],
      ['IaaS / PaaS / SaaS', 'Cloud service models renting virtual infrastructure (EC2), developer platforms (App Engine), or finished software (Gmail).'],
      ['Type-1 vs Type-2 Hypervisor', 'Bare-metal VMM running directly on hardware (ESXi, KVM) versus hosted VMM running atop a host OS (VirtualBox).'],
      ['5 Vs of Big Data', 'Volume (scale), Velocity (speed), Variety (formats), Veracity (trustworthiness) and Value (actionable insight).'],
      ['Edge & Fog Computing', 'Processing IoT data on the device (Edge) or local gateway (Fog) for ultra-low latency instead of remote Cloud servers.'],
      ['CBDC (Digital Rupee / e₹)', 'Sovereign digital fiat currency issued by the RBI (e₹-W wholesale, e₹-R retail) — official legal tender, unlike private crypto.'],
      ['Frame Buffer & Bit Depth', 'Video RAM storing pixel colour bits; size = (W × H × b) / 8 bytes and distinct colours = 2^{b}.'],
      ['RGB vs CMYK', 'Additive light model for screens (R+G+B = White) versus subtractive ink model for printing (Cyan, Magenta, Yellow, Key/Black).'],
      ['Bresenham’s Line Algorithm', 'Fast integer-only raster line-drawing algorithm using decision parameter p_{0} = 2Δy − Δx with zero rounding.'],
      ['Homogeneous Coordinates', 'Representing 2D point (x, y) as [x, y, 1]^{T} so translation, scaling and rotation all unify into 3×3 matrix multiplication.']
    ],
    mistakes: [
      'Classifying current LLMs or chess engines as General AI instead of Narrow AI.',
      'Treating Logistic Regression as a regression algorithm (it is Classification) or swapping k-Means (Unsupervised) with k-NN (Supervised).',
      'Confusing IaaS (user manages OS, e.g. AWS EC2) with PaaS (provider manages OS/runtime, e.g. Heroku / App Engine).',
      'Equating UPI or Bitcoin with RBI’s Digital Rupee (e₹) CBDC.',
      'Forgetting to divide by 8 (bits → bytes) when computing frame-buffer size in bytes or MB.',
      'Swapping RGB (additive, screens) and CMYK (subtractive, printing).',
      'Treating p_{k} = 0 as negative in Bresenham’s line algorithm (p_{k} ≥ 0 increments both x and y).',
      'Claiming JPEG is lossless or supports transparency (PNG does; JPEG is lossy without transparency).'
    ]
  },
  formulaSheet: [
    ['Artificial Neuron Output', 'z = Σ(w_{i} · x_{i}) + b ;  y = f(z)  [ReLU: max(0, z)]'],
    ['Classifier Accuracy / Precision / Recall', 'Acc = (TP+TN)/Total ;  Prec = TP/(TP+FP) ;  Rec = TP/(TP+FN)'],
    ['Frame Buffer Size (bytes)', '(W × H × bit-depth) / 8   [1 MiB = 1024^{2} = 1,048,576 B]'],
    ['Maximum Distinct Colours', '2^{b}  (e.g., 24-bit True Color = 16,777,216 colours)'],
    ['DDA Line Algorithm', 'steps = max(|Δx|, |Δy|) ;  x_{inc} = Δx/steps ;  y_{inc} = Δy/steps'],
    ['Bresenham Initial & Updates (0 < m < 1)', 'p_{0} = 2Δy − Δx ;  p_{k} < 0 ⇒ +2Δy ;  p_{k} ≥ 0 ⇒ +2Δy − 2Δx'],
    ['2D Translation & Scaling', 'x\' = x + t_{x}, y\' = y + t_{y} ;   x\' = x·s_{x}, y\' = y·s_{y}'],
    ['2D CCW Rotation about Origin', 'x\' = x cos θ − y sin θ ;  y\' = x sin θ + y cos θ  [90°: (−y, x)]'],
    ['Compression Ratio & Space Savings', 'CR = Uncompressed / Compressed ;  Savings = (1 − 1/CR) × 100 %']
  ],
  exam: {
    focus: [
      'AI ⊃ ML ⊃ Deep Learning ⊃ GenAI hierarchy, Narrow vs General vs Super AI, John McCarthy (1956) and Alan Turing’s Turing Test (1950).',
      'Supervised (Regression vs Classification) vs Unsupervised (Clustering, PCA) vs Reinforcement Learning (Agent, State, Action, Reward) and classic traps (Logistic Regression, k-Means vs k-NN).',
      'NIST 5 Cloud characteristics, IaaS vs PaaS vs SaaS shared-responsibility examples, Public/Private/Hybrid/Community clouds, and Type-1 vs Type-2 Hypervisors.',
      'Big Data 5 Vs, Edge/Fog vs Cloud latency, Blockchain prev_hash immutability, PoW vs PoS, and Cryptocurrency vs RBI Digital Rupee (e₹) CBDC.',
      'Frame-buffer memory numericals, RGB additive vs CMYK subtractive, DDA vs Bresenham integer pixel traces, 3×3 homogeneous 2D transformations, and JPEG/PNG/GIF/MP3/MP4 compression.'
    ],
    note: 'No official STET/TRE PYQ texts are included because verified papers with official keys are not in the repository; all practice items below are AI-generated (labelled).'
  },
  sources: [
    { label: 'Stuart Russell & Peter Norvig, Artificial Intelligence: A Modern Approach, 4th ed. (Chapters 1, 18, 19)' },
    { label: 'NIST Special Publication 800-145 — The NIST Definition of Cloud Computing' },
    { label: 'Reserve Bank of India (RBI), Concept Note on Central Bank Digital Currency (e₹), 2022' },
    { label: 'Donald Hearn & M. Pauline Baker, Computer Graphics with OpenGL, 4th ed. (Chapters 2, 3, 5)' },
    { label: 'NCERT Class 11 Computer Science — Emerging Trends & NCERT Class 12 Computer Science' }
  ],
  practice: [
    { id: 'p1', type: 'mcq', difficulty: 'E', q: 'Who coined the term "Artificial Intelligence" at the 1956 Dartmouth Conference?', options: ['Alan Turing', 'John McCarthy', 'Marvin Minsky', 'Geoffrey Hinton'], answer: 1, explain: 'John McCarthy formally coined the term Artificial Intelligence in 1956 at the Dartmouth Summer Research Project.', label: 'AI-generated practice' },
    { id: 'p2', type: 'mcq', difficulty: 'E', q: 'Which subset relationship correctly orders AI, Machine Learning, Deep Learning and Generative AI?', options: ['ML ⊃ AI ⊃ DL ⊃ GenAI', 'AI ⊃ ML ⊃ DL ⊃ GenAI', 'AI ⊃ DL ⊃ ML ⊃ GenAI', 'GenAI ⊃ DL ⊃ ML ⊃ AI'], answer: 1, explain: 'Generative AI is a subset of Deep Learning, which is a subset of Machine Learning, which is a subset of Artificial Intelligence.', label: 'AI-generated practice' },
    { id: 'p3', type: 'mcq', difficulty: 'E', q: 'Voice assistants like Siri/Alexa, email spam filters and UPI fraud detectors are examples of:', options: ['Narrow (Weak) AI', 'General (Strong) AI', 'Super AI (ASI)', 'Quantum AI'], answer: 0, explain: 'All currently deployed AI systems excel at specific tasks and are classified as Narrow (Weak) AI.', label: 'AI-generated practice' },
    { id: 'p4', type: 'mcq', difficulty: 'E', q: 'The Turing Test (Imitation Game, 1950) evaluates a machine’s intelligence through:', options: ['Solving differential equations faster than a CPU', 'A text-only conversation where a human judge tries to tell human from machine', 'Physical robotic assembly speed', 'Image compression ratio'], answer: 1, explain: 'Alan Turing’s Imitation Game tests whether a human interrogator communicating solely via text can distinguish a machine from a human.', label: 'AI-generated practice' },
    { id: 'p5', type: 'mcq', difficulty: 'M', q: 'CAPTCHA is best described as a:', options: ['Supervised clustering algorithm', 'Reverse Turing Test where a computer judges whether the user is human', 'Type-1 bare-metal hypervisor', 'Lossless image format'], answer: 1, explain: 'In a CAPTCHA, an automated computer program acts as the judge to distinguish humans from bots — a Reverse Turing Test.', label: 'AI-generated practice' },
    { id: 'p6', type: 'mcq', difficulty: 'E', q: 'Predicting the exact continuous selling price of a house from historical labelled sales data is a:', options: ['Supervised Classification task', 'Supervised Regression task', 'Unsupervised Clustering task', 'Reinforcement Learning task'], answer: 1, explain: 'Labelled training data with a continuous numerical target is Supervised Regression.', label: 'AI-generated practice' },
    { id: 'p7', type: 'mcq', difficulty: 'M', q: 'Despite its name, Logistic Regression is primarily a:', options: ['Unsupervised clustering algorithm', 'Supervised classification algorithm', 'Reinforcement learning policy', 'Dimensionality reduction method'], answer: 1, explain: 'Logistic Regression uses the sigmoid function to output class probabilities and is a Supervised Classification algorithm.', label: 'AI-generated practice' },
    { id: 'p8', type: 'mcq', difficulty: 'E', q: 'Grouping unlabelled customer records into distinct market segments using k-Means is an example of:', options: ['Supervised Regression', 'Supervised Classification', 'Unsupervised Clustering', 'Reinforcement Learning'], answer: 2, explain: 'k-Means discovers natural clusters in unlabelled data, making it Unsupervised Clustering.', label: 'AI-generated practice' },
    { id: 'p9', type: 'mcq', difficulty: 'M', q: 'Principal Component Analysis (PCA) is used in Unsupervised Learning for:', options: ['Binary spam classification', 'Dimensionality reduction', 'Reward maximisation in games', 'Cryptographic hashing'], answer: 1, explain: 'PCA compresses high-dimensional unlabelled features into fewer uncorrelated principal components.', label: 'AI-generated practice' },
    { id: 'p10', type: 'mcq', difficulty: 'E', q: 'In Reinforcement Learning, an Agent interacts with an Environment by taking Actions in States to maximise:', options: ['Labelled training accuracy', 'Cumulative numerical Reward', 'Frame buffer memory', 'Hash difficulty'], answer: 1, explain: 'Reinforcement Learning agents learn a policy that maximises long-term cumulative reward through trial and error.', label: 'AI-generated practice' },
    { id: 'p11', type: 'mcq', difficulty: 'M', q: 'A model achieves 99.5 % accuracy on the training set but only 58 % accuracy on unseen test data. This is a classic case of:', options: ['Underfitting (High Bias)', 'Overfitting (High Variance)', 'Data compression', 'Rapid elasticity'], answer: 1, explain: 'Memorising training data while failing to generalise to unseen test data is Overfitting (High Variance).', label: 'AI-generated practice' },
    { id: 'p12', type: 'mcq', difficulty: 'M', q: 'An artificial neuron has inputs x1 = 2, x2 = −1 with weights w1 = 1.5, w2 = 2.0 and bias b = −0.5. Using ReLU activation f(z) = max(0, z), its output is:', options: ['0', '0.5', '1.0', '2.5'], answer: 1, explain: 'z = (2 × 1.5) + (−1 × 2.0) + (−0.5) = 3.0 − 2.0 − 0.5 = 0.5; ReLU(0.5) = 0.5.', label: 'AI-generated practice' },
    { id: 'p13', type: 'mcq', difficulty: 'E', q: 'Which neural network architecture is specifically designed for Computer Vision tasks like image classification and object detection?', options: ['Convolutional Neural Network (CNN)', 'Apriori Network', 'k-Means Network', 'Bresenham Network'], answer: 0, explain: 'CNNs use convolutional filter kernels and pooling layers to extract spatial visual features from images.', label: 'AI-generated practice' },
    { id: 'p14', type: 'mcq', difficulty: 'E', q: 'Breaking a raw text sentence into individual words or sub-word units in NLP is called:', options: ['Pooling', 'Tokenization', 'Rasterization', 'Virtualization'], answer: 1, explain: 'Tokenization splits raw text into discrete tokens (words, sub-words or sentences) for NLP processing.', label: 'AI-generated practice' },
    { id: 'p15', type: 'mcq', difficulty: 'M', q: 'Modern Large Language Models (LLMs) such as Gemini and GPT are built primarily on which neural architecture introduced in 2017?', options: ['Transformer (Self-Attention)', 'Single-layer Perceptron', 'Apriori Tree', 'DDA Differential Analyzer'], answer: 0, explain: 'Transformers use parallel self-attention mechanisms to model long-range token relationships in LLMs.', label: 'AI-generated practice' },
    { id: 'p16', type: 'mcq', difficulty: 'E', q: 'When a Large Language Model confidently outputs a plausible-sounding but factually fabricated statement, it is called:', options: ['Overclocking', 'Hallucination', 'Pixelation', 'Virtualization'], answer: 1, explain: 'Hallucination refers to an LLM generating fluent, confident text that is factually incorrect or unsupported.', label: 'AI-generated practice' },
    { id: 'p17', type: 'mcq', difficulty: 'E', q: 'Which of the following is NOT one of the 5 NIST essential characteristics of Cloud Computing?', options: ['On-demand self-service', 'Rapid elasticity', 'Measured service', 'Mandatory on-premises hardware ownership'], answer: 3, explain: 'The 5 NIST characteristics are On-demand self-service, Broad network access, Resource pooling, Rapid elasticity and Measured service.', label: 'AI-generated practice' },
    { id: 'p18', type: 'mcq', difficulty: 'E', q: 'Renting virtual machines on AWS EC2 where the customer manages the Operating System and applications is an example of:', options: ['SaaS', 'PaaS', 'IaaS', 'FaaS'], answer: 2, explain: 'Infrastructure as a Service (IaaS) supplies virtualised servers/storage while the customer manages the OS, runtime and apps.', label: 'AI-generated practice' },
    { id: 'p19', type: 'mcq', difficulty: 'E', q: 'Google App Engine and Heroku, where developers deploy application code while the cloud provider manages the OS and runtime, represent:', options: ['IaaS', 'PaaS', 'SaaS', 'Community Cloud'], answer: 1, explain: 'Platform as a Service (PaaS) abstracts away OS, middleware and runtime management so developers focus purely on code and data.', label: 'AI-generated practice' },
    { id: 'p20', type: 'mcq', difficulty: 'E', q: 'Gmail, Google Docs and Microsoft 365 accessed directly through a web browser are classic examples of:', options: ['IaaS', 'PaaS', 'SaaS', 'Private Hypervisors'], answer: 2, explain: 'Software as a Service (SaaS) delivers ready-to-use applications managed end-to-end by the vendor.', label: 'AI-generated practice' },
    { id: 'p21', type: 'mcq', difficulty: 'M', q: 'A bank keeps sensitive customer ledgers on its own Private Cloud while bursting peak festive web traffic to a Public Cloud. This deployment model is:', options: ['Community Cloud', 'Hybrid Cloud', 'Single-tenant IaaS', 'Fog Cloud'], answer: 1, explain: 'A Hybrid Cloud integrates Private and Public cloud environments to balance compliance and elastic scaling.', label: 'AI-generated practice' },
    { id: 'p22', type: 'mcq', difficulty: 'M', q: 'Which of the following is a Type-1 (Bare-Metal) Hypervisor that runs directly on physical server hardware?', options: ['Oracle VirtualBox', 'VMware Workstation', 'VMware ESXi', 'Parallels Desktop'], answer: 2, explain: 'VMware ESXi (along with KVM and Hyper-V) is a Type-1 bare-metal hypervisor; VirtualBox, Workstation and Parallels are Type-2 hosted hypervisors.', label: 'AI-generated practice' },
    { id: 'p23', type: 'mcq', difficulty: 'E', q: 'In the 5 Vs of Big Data, "Veracity" specifically refers to:', options: ['The sheer gigabyte/petabyte size of datasets', 'The speed at which streaming data arrives', 'The trustworthiness, accuracy and quality of data', 'The number of file formats such as JSON and video'], answer: 2, explain: 'Volume = size, Velocity = speed, Variety = formats, Veracity = trustworthiness/accuracy, Value = actionable insight.', label: 'AI-generated practice' },
    { id: 'p24', type: 'mcq', difficulty: 'M', q: 'Why does an autonomous vehicle rely on Edge Computing rather than distant Cloud Computing for emergency obstacle braking?', options: ['Edge chips have unlimited storage compared to cloud data centres', 'Edge Computing provides ultra-low latency and works even without Internet connectivity', 'Cloud servers cannot run neural networks', 'Edge Computing uses CMYK colour compression'], answer: 1, explain: 'Processing data right on the device eliminates WAN round-trip delay (latency) and preserves safety if network connectivity drops.', label: 'AI-generated practice' },
    { id: 'p25', type: 'mcq', difficulty: 'E', q: 'In a Blockchain, the very first block (Block #0) that has no predecessor block is called the:', options: ['Root Node', 'Genesis Block', 'Master Frame', 'Origin Vector'], answer: 1, explain: 'Block #0, the founding block of any blockchain, is universally called the Genesis Block.', label: 'AI-generated practice' },
    { id: 'p26', type: 'mcq', difficulty: 'M', q: 'How does a Blockchain make past transactions tamper-evident (immutable)?', options: ['By encrypting every block with the same static password', 'By storing the cryptographic hash (prev_hash) of each block inside the next block', 'By deleting older blocks every 24 hours', 'By running on a single central SQL server'], answer: 1, explain: 'Because each block embeds the SHA-256 hash of the previous block, altering any past record breaks all subsequent hash links.', label: 'AI-generated practice' },
    { id: 'p27', type: 'mcq', difficulty: 'M', q: 'Compared with Proof of Work (PoW), Proof of Stake (PoS) consensus:', options: ['Consumes drastically less electrical energy by selecting validators via staked collateral', 'Requires solving harder SHA-256 mining puzzles with ASIC farms', 'Cannot run smart contracts', 'Is used exclusively by Bitcoin'], answer: 0, explain: 'PoS replaces energy-intensive mining races with stake-based validator selection, cutting electricity consumption by ~99.9 %.', label: 'AI-generated practice' },
    { id: 'p28', type: 'mcq', difficulty: 'E', q: 'Which statement accurately distinguishes India’s CBDC (Digital Rupee / e₹) from private Cryptocurrencies like Bitcoin?', options: ['Both Bitcoin and e₹ are RBI-issued legal tender', 'e₹ is RBI-issued, centralised/permissioned legal tender; Bitcoin is decentralised, volatile and not legal tender', 'e₹ is mined using Proof of Work by anonymous users', 'Bitcoin is backed 1:1 by the RBI balance sheet'], answer: 1, explain: 'India’s e₹ (CBDC) is sovereign digital fiat issued by the RBI as official legal tender, whereas Bitcoin is a private decentralised crypto asset.', label: 'AI-generated practice' },
    { id: 'p29', type: 'mcq', difficulty: 'E', q: 'Which type of computer graphic scales infinitely without pixelation because it stores mathematical equations of lines and curves?', options: ['Raster (Bitmap) graphics', 'Vector graphics', 'Interlaced scan graphics', 'Lossy DCT graphics'], answer: 1, explain: 'Vector graphics (e.g., SVG) store mathematical primitives rather than fixed pixel grids, so they scale cleanly to any size.', label: 'AI-generated practice' },
    { id: 'p30', type: 'mcq', difficulty: 'M', q: 'What is the exact frame-buffer memory required for a 1024 × 768 display with 16-bit colour depth?', options: ['0.75 MiB', '1.5 MiB', '3.0 MiB', '6.0 MiB'], answer: 1, explain: 'Memory = (1024 × 768 × 16) / 8 = 1,572,864 bytes; dividing by 1024 × 1024 gives exactly 1.5 MiB.', label: 'AI-generated practice' },
    { id: 'p31', type: 'mcq', difficulty: 'H', q: 'A 1920 × 1080 Full HD monitor uses 24-bit True Color. Its frame-buffer memory in bytes and maximum distinct colours are:', options: ['2,073,600 bytes and 65,536 colours', '6,220,800 bytes and 16,777,216 colours', '8,294,400 bytes and 256 colours', '4,147,200 bytes and 16,777,216 colours'], answer: 1, explain: '1920 × 1080 × (24/8) = 2,073,600 × 3 = 6,220,800 bytes; 2^{24} = 16,777,216 colours.', label: 'AI-generated practice' },
    { id: 'p32', type: 'mcq', difficulty: 'E', q: 'Which pairing of colour model, mixing type and primary medium is CORRECT?', options: ['RGB = Subtractive (Printers); CMYK = Additive (Screens)', 'RGB = Additive (Screens); CMYK = Subtractive (Printers)', 'Both RGB and CMYK are Additive models', 'HSV is used exclusively for laser printing'], answer: 1, explain: 'RGB is an additive light model for self-luminous screens (R+G+B = White); CMYK is a subtractive ink model for printing.', label: 'AI-generated practice' },
    { id: 'p33', type: 'mcq', difficulty: 'M', q: 'Using the DDA line-drawing algorithm from (2, 3) to (6, 5), what are the values of steps, x_inc and y_inc?', options: ['steps = 2, x_inc = 2.0, y_inc = 1.0', 'steps = 4, x_inc = 1.0, y_inc = 0.5', 'steps = 6, x_inc = 0.67, y_inc = 0.33', 'steps = 4, x_inc = 0.5, y_inc = 1.0'], answer: 1, explain: 'Δx = 4, Δy = 2 → steps = max(4, 2) = 4; x_inc = 4/4 = 1.0; y_inc = 2/4 = 0.5.', label: 'AI-generated practice' },
    { id: 'p34', type: 'mcq', difficulty: 'H', q: 'In Bresenham’s line-drawing algorithm (0 < m < 1) from (1, 1) to (5, 3), what are the initial decision parameter p_0 and the next pixel plotted after (1, 1)?', options: ['p_0 = −4, next pixel (2, 1)', 'p_0 = 0, next pixel (2, 2)', 'p_0 = 2, next pixel (2, 1)', 'p_0 = −2, next pixel (2, 2)'], answer: 1, explain: 'Δx = 4, Δy = 2 → p_0 = 2Δy − Δx = 4 − 4 = 0. Since p_0 ≥ 0, both x and y increment to plot (2, 2).', label: 'AI-generated practice' },
    { id: 'p35', type: 'mcq', difficulty: 'M', q: 'Why is Bresenham’s line algorithm preferred over DDA in graphics hardware?', options: ['It uses integer-only addition and subtraction with no floating-point rounding', 'It draws curved Bézier splines automatically', 'It requires 3×3 homogeneous matrices per pixel', 'It reduces frame-buffer bit depth to 1 bit'], answer: 0, explain: 'Bresenham avoids floating-point arithmetic and round() calls completely, making it faster and drift-free.', label: 'AI-generated practice' },
    { id: 'p36', type: 'mcq', difficulty: 'M', q: 'Why are 3×3 Homogeneous Coordinate Matrices used for 2D geometric transformations?', options: ['To store RGB colour channels alongside (x, y)', 'So that Translation, Scaling and Rotation can all be unified as matrix multiplications', 'Because 2×2 matrices cannot perform scaling', 'To convert raster images into vector SVG files'], answer: 1, explain: 'Adding the third coordinate 1 turns additive translation into a 3×3 matrix product, enabling composite transformations.', label: 'AI-generated practice' },
    { id: 'p37', type: 'mcq', difficulty: 'H', q: 'If point P = (4, 2) is rotated 90° counter-clockwise about the origin, its new coordinates P\' are:', options: ['(2, −4)', '(−2, 4)', '(−4, −2)', '(4, −2)'], answer: 1, explain: 'x\' = 4 cos 90° − 2 sin 90° = −2; y\' = 4 sin 90° + 2 cos 90° = 4. Shortcut for 90° CCW: (x, y) → (−y, x).', label: 'AI-generated practice' },
    { id: 'p38', type: 'mcq', difficulty: 'E', q: 'Which image format uses lossless compression AND supports full alpha-channel transparency?', options: ['JPEG', 'PNG', 'BMP', 'MP3'], answer: 1, explain: 'PNG uses lossless DEFLATE compression with full alpha transparency; JPEG is lossy with no transparency.', label: 'AI-generated practice' }
  ],
  flashcards: [
    { q: 'Who coined "Artificial Intelligence" and in which year?', a: 'John McCarthy in 1956 (Dartmouth Conference).' },
    { q: 'Exact nested subset order of AI, ML, DL and GenAI?', a: 'AI ⊃ Machine Learning ⊃ Deep Learning ⊃ Generative AI.' },
    { q: 'Difference between Narrow AI, General AI and Super AI?', a: 'Narrow (Weak) AI = one specific task (exists today); General (Strong) AI = human-level across all tasks (theoretical); Super AI = surpasses all humans (hypothetical).' },
    { q: 'What does the Turing Test (1950) check?', a: 'Whether a human judge communicating strictly by text can distinguish a machine from a human.' },
    { q: 'Three core Machine Learning paradigms and their feedback?', a: 'Supervised (labelled data: Regression & Classification), Unsupervised (unlabelled data: Clustering & PCA), Reinforcement Learning (Agent–Environment Rewards).' },
    { q: 'Is Logistic Regression a Regression or Classification algorithm?', a: 'Supervised Classification (outputs class probabilities via sigmoid).' },
    { q: 'k-Means vs k-NN — which is Supervised and which is Unsupervised?', a: 'k-Means = Unsupervised Clustering; k-NN = Supervised Classification/Regression.' },
    { q: 'What is a Hallucination in a Large Language Model (LLM)?', a: 'A confident, fluent-sounding answer fabricated by an LLM that is factually false or unsupported.' },
    { q: 'NIST 5 essential characteristics of Cloud Computing?', a: 'On-demand self-service, Broad network access, Resource pooling, Rapid elasticity, Measured service.' },
    { q: 'One-line examples of IaaS, PaaS and SaaS?', a: 'IaaS = AWS EC2 (you manage OS); PaaS = Google App Engine / Heroku (you manage app & data); SaaS = Gmail / Google Docs (vendor manages all).' },
    { q: 'Type-1 vs Type-2 Hypervisor with examples?', a: 'Type-1 (Bare-Metal, directly on hardware): VMware ESXi, KVM, Hyper-V. Type-2 (Hosted, on host OS): Oracle VirtualBox, VMware Workstation.' },
    { q: 'What are the 5 Vs of Big Data?', a: 'Volume (size), Velocity (speed), Variety (formats), Veracity (accuracy/trust) and Value (actionable insight).' },
    { q: 'Main advantage of Edge / Fog Computing over Cloud for IoT?', a: 'Ultra-low latency (real-time local processing), reduced WAN bandwidth usage, and local autonomy.' },
    { q: 'Cryptocurrency vs RBI CBDC (Digital Rupee / e₹)?', a: 'Crypto = decentralised, volatile, NOT legal tender. CBDC (e₹) = RBI-issued, centralised/permissioned, 1:1 with INR, official legal tender.' },
    { q: 'Frame-buffer memory formula and 24-bit True Color count?', a: 'Memory = (W × H × bit-depth) / 8 bytes; 24-bit = 2^{24} = 16,777,216 colours.' },
    { q: 'RGB vs CMYK colour models?', a: 'RGB = Additive (screens/light, R+G+B = White); CMYK = Subtractive (printing/ink, C+M+Y+K → Black).' },
    { q: 'Key difference between DDA and Bresenham’s line algorithm?', a: 'DDA uses floating-point increments and rounding; Bresenham uses integer-only math (p_{0} = 2Δy − Δx), making it faster with zero rounding.' },
    { q: '2D 90° CCW rotation shortcut and JPEG vs PNG vs GIF?', a: '90° CCW: (x, y) → (−y, x). JPEG = lossy photo (no transparency); PNG = lossless + alpha transparency; GIF = 256-colour animation.' }
  ]
});
})();
