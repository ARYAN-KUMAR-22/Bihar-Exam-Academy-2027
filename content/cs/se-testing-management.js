/* FULL CHAPTER — Software Testing, Maintenance, Estimation (FP, COCOMO), PERT/CPM and Quality Standards:
   Verification vs Validation (static reviews/walkthroughs/inspections vs dynamic execution); testing levels (Unit,
   Integration — Big-Bang, Top-Down with Stubs, Bottom-Up with Drivers, Sandwich — System, Acceptance); White-Box
   (Structural) Testing (Statement, Branch/Decision, Condition, Path coverage) and McCabe's Cyclomatic Complexity
   (E - N + 2, P + 1, Regions); Black-Box (Functional) Testing (Equivalence Partitioning, Boundary Value Analysis
   4n + 1 and 6n + 1, Decision Tables, Cause-Effect Graphing); Special Testing Types (Alpha vs Beta, Regression,
   Smoke vs Sanity, Load, Stress, Security, Usability, Mutation); Software Maintenance (Corrective, Adaptive,
   Perfective, Preventive; Lehman's laws; Reverse & Re-engineering), Reliability (MTTF, MTTR, MTBF, Availability)
   and Software Configuration Management (SCM); Size Estimation (LOC vs Function Points: UFP, CAF, FP); Cost and
   Effort Estimation (Boehm's Basic, Intermediate, Detailed COCOMO and COCOMO II); Project Scheduling (WBS, Gantt
   Chart, PERT expected time and variance, CPM Forward/Backward Pass, Slack and Critical Path); Risk Management
   (Risk Exposure = P * Impact, RMMM) and Quality Standards (ISO 9001 vs SEI CMM / CMMI 5 Maturity Levels);
   exam facts, traps and revision strategy. Covers syllabus chapters SE.4 (Testing and maintenance) and SE.5
   (Project management and quality) for Bihar STET Paper II and BPSC TRE Higher Secondary Computer Science.
   Written for Bihar Exam Academy 2027 (original explanations). Practice questions are AI-generated (labelled). */
(function () {
var S = 'font-family:var(--sans)';
function t(x, y, s, o) { o = o || {}; return '<text x="' + x + '" y="' + y + '" font-size="' + (o.size || 13) + '"' + (o.anchor ? ' text-anchor="' + o.anchor + '"' : '') + (o.bold ? ' font-weight="700"' : '') + (o.mono ? ' font-family="var(--mono)"' : '') + ' fill="' + (o.fill || 'var(--ink)') + '">' + s + '</text>'; }
function rect(x, y, w, h, fill, rx, stroke) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (rx == null ? 4 : rx) + '" fill="' + fill + '" stroke="' + (stroke || 'var(--line)') + '"/>'; }
function line(x1, y1, x2, y2, col, w, dash) { return '<path d="M' + x1 + ',' + y1 + ' L' + x2 + ',' + y2 + '" stroke="' + (col || 'var(--ink2)') + '" stroke-width="' + (w || 1.4) + '" fill="none"' + (dash ? ' stroke-dasharray="5 4"' : '') + '/>'; }
function circ(cx, cy, r, fill, stroke) { return '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="' + (fill || 'var(--surface)') + '" stroke="' + (stroke || 'var(--ink2)') + '" stroke-width="1.6"/>'; }
function head(x1, y1, x2, y2, col) { var a = Math.atan2(y2 - y1, x2 - x1), h = 7; return '<path d="M' + x2 + ',' + y2 + ' L' + (x2 - h * Math.cos(a - 0.4)).toFixed(1) + ',' + (y2 - h * Math.sin(a - 0.4)).toFixed(1) + ' L' + (x2 - h * Math.cos(a + 0.4)).toFixed(1) + ',' + (y2 - h * Math.sin(a + 0.4)).toFixed(1) + ' Z" fill="' + (col || 'var(--ink2)') + '"/>'; }
function arrow(x1, y1, x2, y2, col, dash) { return line(x1, y1, x2, y2, col, col ? 1.8 : 1.4, dash) + head(x1, y1, x2, y2, col); }
var HI = 'var(--accent-soft, #fde8c8)', DIM = 'var(--surface2, #eef0f3)', OK = 'var(--ok-soft, #d8f0dc)', ACC = 'var(--accent, #c2410c)';

/* 1. V-Model Testing Levels SVG */
var vModelSvg = (function () {
  var o = '<svg viewBox="0 0 680 300" role="img" aria-label="V-Model showing development phases on the left descending to coding at the bottom and corresponding testing levels ascending on the right: Requirements maps to Acceptance Testing, System Design to System Testing, Architectural Design to Integration Testing, and Module Design to Unit Testing." style="' + S + ';max-width:680px;width:100%">';
  o += t(145, 22, 'Verification (Development)', { anchor: 'middle', bold: true, size: 13, fill: ACC });
  o += t(535, 22, 'Validation (Testing)', { anchor: 'middle', bold: true, size: 13, fill: ACC });
  var rows = [
    [24, 40, 'Requirements (SRS)', 486, 'Acceptance Testing', 'User needs'],
    [76, 98, 'System Design', 434, 'System Testing', 'End-to-end'],
    [128, 156, 'Architecture (HLD)', 382, 'Integration Testing', 'Interfaces'],
    [180, 214, 'Module Design (LLD)', 330, 'Unit Testing', 'Functions']
  ];
  rows.forEach(function (r, i) {
    o += rect(r[0], r[1], 170, 38, DIM, 6) + t(r[0] + 85, r[1] + 23, r[2], { anchor: 'middle', bold: true, size: 12 });
    o += rect(r[3], r[1], 170, 38, OK, 6) + t(r[3] + 85, r[1] + 23, r[4], { anchor: 'middle', bold: true, size: 12 });
    o += arrow(r[0] + 170, r[1] + 19, r[3], r[1] + 19, ACC, true);
    o += t(340, r[1] + 14, r[5], { anchor: 'middle', size: 10, fill: 'var(--ink2)' });
    if (i < 3) {
      o += arrow(r[0] + 85, r[1] + 38, rows[i + 1][0] + 55, rows[i + 1][1], 'var(--ink2)');
      o += arrow(rows[i + 1][3] + 115, rows[i + 1][1], r[3] + 85, r[1] + 38, 'var(--ink2)');
    }
  });
  o += rect(260, 260, 160, 32, HI, 6, ACC) + t(340, 280, 'Coding / Implementation', { anchor: 'middle', bold: true, size: 12 });
  o += arrow(265, 252, 290, 260, 'var(--ink2)');
  o += arrow(390, 260, 415, 252, 'var(--ink2)');
  return o + '</svg>';
})();

/* 2. Top-Down Stubs vs Bottom-Up Drivers SVG */
var stubsDriversSvg = (function () {
  var o = '<svg viewBox="0 0 680 250" role="img" aria-label="Comparison of Top-Down Integration using Stubs and Bottom-Up Integration using Drivers. On the left, tested parent module M1 calls dummy Stub S1 and Stub S2. On the right, dummy Driver D1 calls tested leaf modules M4 and M5." style="' + S + ';max-width:680px;width:100%">';
  // Left panel: Top-Down (Stubs)
  o += rect(14, 14, 314, 222, 'var(--surface)', 8);
  o += t(171, 38, 'Top-Down Integration (uses STUBS)', { anchor: 'middle', bold: true, size: 13, fill: ACC });
  o += rect(121, 56, 100, 36, OK, 6) + t(171, 78, 'M1 (Tested)', { anchor: 'middle', bold: true, size: 12 });
  o += rect(46, 142, 108, 36, HI, 6, ACC) + t(100, 164, 'Stub S1 (Dummy)', { anchor: 'middle', bold: true, size: 11 });
  o += rect(188, 142, 108, 36, HI, 6, ACC) + t(242, 164, 'Stub S2 (Dummy)', { anchor: 'middle', bold: true, size: 11 });
  o += arrow(150, 92, 106, 142, ACC);
  o += arrow(192, 92, 236, 142, ACC);
  o += t(171, 122, 'calls', { anchor: 'middle', size: 11, fill: 'var(--ink2)' });
  o += t(171, 206, 'Stub = called dummy replacing missing child', { anchor: 'middle', size: 11, fill: 'var(--ink2)' });
  o += t(171, 224, 'Mnemonic: S-T (Stubs = Top-Down)', { anchor: 'middle', size: 11, bold: true, fill: ACC });

  // Right panel: Bottom-Up (Drivers)
  o += rect(352, 14, 314, 222, 'var(--surface)', 8);
  o += t(509, 38, 'Bottom-Up Integration (uses DRIVERS)', { anchor: 'middle', bold: true, size: 13, fill: ACC });
  o += rect(449, 56, 120, 36, HI, 6, ACC) + t(509, 78, 'Driver D1 (Dummy)', { anchor: 'middle', bold: true, size: 11 });
  o += rect(384, 142, 108, 36, OK, 6) + t(438, 164, 'M4 (Tested)', { anchor: 'middle', bold: true, size: 12 });
  o += rect(526, 142, 108, 36, OK, 6) + t(580, 164, 'M5 (Tested)', { anchor: 'middle', bold: true, size: 12 });
  o += arrow(488, 92, 444, 142, ACC);
  o += arrow(530, 92, 574, 142, ACC);
  o += t(509, 122, 'calls', { anchor: 'middle', size: 11, fill: 'var(--ink2)' });
  o += t(509, 206, 'Driver = calling dummy replacing missing parent', { anchor: 'middle', size: 11, fill: 'var(--ink2)' });
  o += t(509, 224, 'Mnemonic: D-B (Drivers = Bottom-Up)', { anchor: 'middle', size: 11, bold: true, fill: ACC });
  return o + '</svg>';
})();

/* 3. Control Flow Graph (CFG) for McCabe's Cyclomatic Complexity SVG */
var cfgSvg = (function () {
  var o = '<svg viewBox="0 0 680 265" role="img" aria-label="Control Flow Graph with 6 nodes, 7 edges, 2 predicate nodes (nodes 1 and 4), and 3 regions (R1 inside if-else, R2 inside while loop, and R3 outer region), yielding Cyclomatic Complexity V(G) = 3 by all three formulas." style="' + S + ';max-width:680px;width:100%">';
  // Left CFG area
  o += rect(14, 14, 390, 236, 'var(--surface)', 8);
  o += t(209, 36, 'Control Flow Graph (if-else followed by while loop)', { anchor: 'middle', bold: true, size: 12 });
  // Nodes: 1(90,130), 2(165,80), 3(165,180), 4(240,130), 5(315,75), 6(365,175)
  // Edges: 1->2, 1->3, 2->4, 3->4, 4->5, 5->4 (curved back), 4->6
  o += arrow(104, 118, 150, 88, 'var(--ink2)');
  o += arrow(104, 142, 150, 172, 'var(--ink2)');
  o += arrow(180, 88, 226, 118, 'var(--ink2)');
  o += arrow(180, 172, 226, 142, 'var(--ink2)');
  o += arrow(254, 118, 300, 84, 'var(--ink2)');
  o += '<path d="M322,92 Q325,135 258,136" stroke="' + ACC + '" stroke-width="1.8" fill="none"/>' + head(300, 134, 258, 136, ACC);
  o += arrow(255, 140, 349, 172, 'var(--ink2)');
  // Region labels
  o += t(165, 135, 'R1', { anchor: 'middle', bold: true, size: 13, fill: ACC });
  o += t(296, 114, 'R2', { anchor: 'middle', bold: true, size: 12, fill: ACC });
  o += t(55, 72, 'R3 (outer)', { anchor: 'middle', bold: true, size: 11, fill: ACC });
  // Draw nodes on top
  var nodes = [
    [90, 130, '1', HI, ACC],
    [165, 80, '2', DIM, 'var(--ink2)'],
    [165, 180, '3', DIM, 'var(--ink2)'],
    [240, 130, '4', HI, ACC],
    [315, 75, '5', DIM, 'var(--ink2)'],
    [365, 175, '6', OK, 'var(--ink2)']
  ];
  nodes.forEach(function (n) {
    o += circ(n[0], n[1], 16, n[3], n[4]) + t(n[0], n[1] + 5, n[2], { anchor: 'middle', bold: true, size: 12 });
  });
  o += t(90, 162, 'if (pred)', { anchor: 'middle', size: 10, fill: ACC });
  o += t(240, 162, 'while (pred)', { anchor: 'middle', size: 10, fill: ACC });
  o += t(365, 206, 'Exit', { anchor: 'middle', size: 10, fill: 'var(--ink2)' });
  o += t(209, 236, 'Shaded nodes 1 & 4 = binary predicate nodes (out-degree 2)', { anchor: 'middle', size: 10, fill: 'var(--ink2)' });

  // Right summary panel
  o += rect(420, 14, 246, 236, DIM, 8);
  o += t(543, 40, 'McCabe V(G) Verification', { anchor: 'middle', bold: true, size: 13, fill: ACC });
  o += t(438, 72, 'Nodes (N) = 6', { size: 12, bold: true });
  o += t(438, 94, 'Edges (E) = 7', { size: 12, bold: true });
  o += t(438, 116, 'Predicates (P) = 2  (nodes 1, 4)', { size: 12, bold: true });
  o += t(438, 138, 'Regions (R) = 3  (R1, R2, R3)', { size: 12, bold: true });
  o += rect(434, 154, 218, 82, 'var(--surface)', 6, ACC);
  o += t(446, 176, '1. E − N + 2 = 7 − 6 + 2 = 3', { size: 12, mono: true, bold: true, fill: ACC });
  o += t(446, 198, '2. P + 1     = 2 + 1     = 3', { size: 12, mono: true, bold: true, fill: ACC });
  o += t(446, 220, '3. Regions   = R1,R2,R3  = 3', { size: 12, mono: true, bold: true, fill: ACC });
  return o + '</svg>';
})();

/* 4. PERT/CPM Critical Path Network SVG */
var pertCpmSvg = (function () {
  var o = '<svg viewBox="0 0 680 250" role="img" aria-label="Activity-on-Node CPM network with six activities A through F. The upper critical path A(3), B(6), D(5), F(4) totals 18 days with zero slack. The lower non-critical path A(3), C(4), E(3), F(4) totals 14 days with 4 days of slack." style="' + S + ';max-width:680px;width:100%">';
  o += t(340, 22, 'CPM Activity-on-Node Network (Critical Path highlighted: A → B → D → F = 18 days)', { anchor: 'middle', bold: true, size: 12, fill: ACC });
  // Boxes: A(24,95), B(180,45), C(180,145), D(356,45), E(356,145), F(530,95)
  var boxes = [
    ['A (3 d)', 'ES:0 EF:3', 'LS:0 LF:3 | S=0', 22, 94, true],
    ['B (6 d)', 'ES:3 EF:9', 'LS:3 LF:9 | S=0', 186, 42, true],
    ['C (4 d)', 'ES:3 EF:7', 'LS:7 LF:11 | S=4', 186, 146, false],
    ['D (5 d)', 'ES:9 EF:14', 'LS:9 LF:14 | S=0', 362, 42, true],
    ['E (3 d)', 'ES:7 EF:10', 'LS:11 LF:14 | S=4', 362, 146, false],
    ['F (4 d)', 'ES:14 EF:18', 'LS:14 LF:18 | S=0', 536, 94, true]
  ];
  // Arrows
  o += arrow(144, 114, 186, 76, ACC);
  o += arrow(144, 134, 186, 174, 'var(--ink2)', true);
  o += arrow(308, 72, 362, 72, ACC);
  o += arrow(308, 176, 362, 176, 'var(--ink2)', true);
  o += arrow(484, 76, 536, 114, ACC);
  o += arrow(484, 174, 536, 134, 'var(--ink2)', true);

  boxes.forEach(function (b) {
    var fill = b[5] ? HI : DIM, stroke = b[5] ? ACC : 'var(--line)';
    o += rect(b[3], b[4], 122, 60, fill, 6, stroke);
    o += t(b[3] + 61, b[4] + 18, b[0], { anchor: 'middle', bold: true, size: 12, fill: b[5] ? ACC : 'var(--ink)' });
    o += t(b[3] + 61, b[4] + 35, b[1], { anchor: 'middle', size: 10, mono: true });
    o += t(b[3] + 61, b[4] + 51, b[2], { anchor: 'middle', size: 10, mono: true, fill: 'var(--ink2)' });
  });
  o += t(340, 232, 'Solid accent arrows = Critical Path (Slack = 0, longest duration 18 d)   |   Dashed arrows = Non-critical (Slack = 4 d)', { anchor: 'middle', size: 11, fill: 'var(--ink2)' });
  return o + '</svg>';
})();

/* 5. SEI CMM / CMMI 5-Level Maturity Staircase SVG */
var cmmSvg = (function () {
  var o = '<svg viewBox="0 0 680 270" role="img" aria-label="SEI CMM and CMMI 5-level maturity staircase rising from Level 1 Initial, Level 2 Repeatable or Managed, Level 3 Defined, Level 4 Quantitatively Managed, to Level 5 Optimizing." style="' + S + ';max-width:680px;width:100%">';
  o += t(340, 22, 'SEI CMM / CMMI Five-Level Maturity Staircase', { anchor: 'middle', bold: true, size: 13, fill: ACC });
  var levels = [
    ['Level 1: Initial', 'Ad hoc, chaotic, heroics', DIM],
    ['Level 2: Repeatable', 'CMMI: Managed (project tracking)', DIM],
    ['Level 3: Defined', 'Org-wide standard process', HI],
    ['Level 4: Managed', 'CMMI: Quant. Managed (metrics)', HI],
    ['Level 5: Optimizing', 'Continuous improvement', OK]
  ];
  levels.forEach(function (lv, i) {
    var x = 18 + i * 128;
    var y = 196 - i * 38;
    var h = 58 + i * 38;
    o += rect(x, y, 124, h, lv[2], 6, i === 4 ? ACC : 'var(--line)');
    o += t(x + 62, y + 20, lv[0], { anchor: 'middle', bold: true, size: 11, fill: i >= 2 ? ACC : 'var(--ink)' });
    o += t(x + 62, y + 38, lv[1], { anchor: 'middle', size: 9.5, fill: 'var(--ink2)' });
  });
  o += arrow(42, 182, 580, 38, ACC, true);
  o += t(235, 86, 'Rising process predictability & quality', { anchor: 'middle', size: 11, bold: true, fill: ACC });
  return o + '</svg>';
})();

var lesson = {
  id: 'cs-se-testing-management',
  title: 'Software Testing, Maintenance, Estimation (FP, COCOMO), PERT/CPM and Quality Standards',
  kind: 'full',
  verifiedNote: 'All formulas and worked numericals (McCabe Cyclomatic Complexity, BVA 4n + 1 and 6n + 1, MTBF and Availability, Albrecht Function Points, Boehm Basic and Intermediate COCOMO, PERT expected time and variance, CPM Forward/Backward Pass and Slack, and Risk Exposure) are verified against Pressman (Software Engineering: A Practitioner’s Approach, 8th ed.), Sommerville (Software Engineering, 10th ed.), Rajib Mall (Fundamentals of Software Engineering, 5th ed.), Pankaj Jalote, and Boehm (Software Engineering Economics, 1981). All practice questions are AI-generated (labelled).',
  intro: {
    about: 'A complete, textbook-standard chapter uniting syllabus units SE.4 (Software Testing and Maintenance) and SE.5 (Project Management and Quality). It covers Verification vs Validation, testing levels (Unit, Integration with Stubs and Drivers, System, Acceptance), White-Box structural testing with McCabe’s Cyclomatic Complexity, Black-Box techniques (Equivalence Partitioning, Boundary Value Analysis, Decision Tables, Cause-Effect Graphing), special testing types (Alpha/Beta, Regression, Smoke/Sanity, Load/Stress/Security), the four software maintenance categories, reliability metrics (MTTF, MTTR, MTBF, Availability), Software Configuration Management, size and cost estimation (LOC, Function Points, COCOMO and COCOMO II), project scheduling (Gantt, PERT, CPM Critical Path), risk management, and ISO 9001 vs SEI CMM/CMMI quality standards.',
    why: 'SE.4 and SE.5 together supply the highest concentration of both direct factual MCQs and guaranteed-marks numericals in Bihar STET Paper II (Computer Science) and BPSC TRE Higher Secondary Computer Science. Examiners repeatedly test Stubs vs Drivers, V(G) = E − N + 2, BVA 4n + 1 vs 6n + 1, Alpha vs Beta, the four maintenance types, MTBF/Availability, Function Points, COCOMO modes, PERT/CPM Critical Path, and the 5 CMM levels.',
    outcomes: [
      'Distinguish Verification from Validation, static reviews/inspections from dynamic testing, and map each V-Model development phase to its testing level.',
      'Select and trace Unit, Integration (Big-Bang, Top-Down with Stubs, Bottom-Up with Drivers, Sandwich), System, and Acceptance testing.',
      'Calculate McCabe’s Cyclomatic Complexity V(G) using all three equivalent formulas (E − N + 2, P + 1, and Regions) and compare Statement, Branch, Condition, and Path coverage.',
      'Design Black-Box test suites using Equivalence Partitioning, Normal (4n + 1) and Robust (6n + 1) Boundary Value Analysis, Decision Tables, and Cause-Effect Graphs.',
      'Differentiate Alpha vs Beta, Regression, Smoke vs Sanity, Load vs Stress, Security, and Mutation testing.',
      'Classify Corrective, Adaptive, Perfective, and Preventive maintenance, apply Lehman’s laws, compute MTBF and Availability, and explain SCM baselines and change control.',
      'Compute software size with Function Points (UFP, CAF, FP) and estimate effort, schedule, and staffing using Boehm’s Basic and Intermediate COCOMO models.',
      'Compute PERT expected time and variance, execute CPM Forward and Backward Passes to find Slack and the Critical Path, calculate Risk Exposure, and contrast ISO 9001 with the 5 SEI CMM/CMMI levels.'
    ],
    prereq: [
      'SE.1–SE.3 Software Development Life Cycle models (Waterfall, Iterative, Agile), Requirements Engineering (SRS), and Software Design (Modularity, Cohesion, Coupling)',
      'Basic graph theory (directed graphs, nodes, edges, planar regions) and algebra (exponents, weighted averages, probability)'
    ]
  },
  topics: [
    /* ======================== TOPIC 1 ======================== */
    {
      id: 't1',
      title: '1. Verification vs Validation & Levels of Software Testing (Unit, Integration, System, Acceptance)',
      level: 1,
      blocks: [
        { t: 'p', text: '**Software testing** is the systematic process of evaluating a software system or its components to detect defects and verify that the product satisfies its specified requirements. As Edsger Dijkstra famously warned, *"Program testing can be used to show the presence of bugs, but never to show their absence."* Because exhaustive testing of every possible input combination is mathematically infeasible for any non-trivial program, software engineers organise testing into disciplined **verification**, **validation**, and **multi-level test strategies** so defects are caught as early and cheaply as possible.' },
        { t: 'p', text: 'Before diving into techniques, exams strictly distinguish three IEEE terms that students often conflate: an **error** (or mistake) is a human misconception made by a programmer or analyst (such as writing `<` instead of `<=`); a **fault** (also called a **defect** or **bug**) is the resulting incorrect code or missing logic sitting inside the program; and a **failure** is the observable wrong behaviour when that faulty code actually executes. A latent fault may sit unnoticed for months until a specific input triggers a failure.' },
        { t: 'h', text: 'Verification vs Validation (Barry Boehm’s classic distinction)' },
        { t: 'p', text: 'Barry Boehm captured the difference between **Verification** and **Validation** in two immortal questions that appear verbatim in STET, GATE, and BPSC TRE papers. **Verification** asks: *"Are we building the product right?"* It checks whether each development artefact (SRS, HLD, LLD, source code) conforms to the specifications of the previous phase. Verification is predominantly **static** — it does not execute the code, relying instead on reviews, walkthroughs, desk-checking, and formal inspections. **Validation** asks: *"Are we building the right product?"* It checks whether the finished, running software actually satisfies the customer’s real-world needs and expectations. Validation is **dynamic** — it executes the software with test inputs and observes outputs.' },
        { t: 'table', title: 'Verification vs Validation — side-by-side comparison', head: ['Dimension', 'Verification', 'Validation'], rows: [
          ['Core question (Boehm)', 'Are we building the product **right**?', 'Are we building the **right** product?'],
          ['Execution of code', '**Static** (no code execution)', '**Dynamic** (executes compiled/running code)'],
          ['Primary techniques', 'Reviews, walkthroughs, formal inspections, static analysis', 'Unit, integration, system, and acceptance testing (black-box & white-box)'],
          ['Reference standard', 'Checks conformance against SRS, design docs, coding standards', 'Checks fitness against actual user/business expectations'],
          ['When performed', 'Early and throughout SDLC (requirements, design, coding)', 'After code is written and integrated'],
          ['Cost of fixing defects', 'Low (catches defects before they propagate)', 'High (defects found late require rework across phases)']
        ] },
        { t: 'h', text: 'Static testing: Reviews, Walkthroughs and Formal Inspections' },
        { t: 'p', text: 'Static verification catches 50%–70% of defects before a single test case is ever executed. Three levels of formality are tested in exams:' },
        { t: 'list', items: [
          '**Informal Review (Buddy Check):** Unstructured peer reading with no formal checklist or minutes; fast and cheap, best for quick feedback.',
          '**Walkthrough:** Led by the **author** of the document or code, who steps peers through the artefact to gather feedback, clarify logic, and train team members; loosely structured.',
          '**Formal Technical Review / Fagan Inspection:** The most rigorous static method, led by a trained **Moderator** (never the author). Roles include Moderator, Author, Reader (paraphrases code aloud), Recorder/Scribe (logs defects), and Inspectors using checklists. Inspections follow strict entry/exit criteria and track defect metrics without evaluating the author personally.'
        ] },
        { t: 'h', text: 'The V-Model and the Four Levels of Dynamic Testing' },
        { t: 'p', text: 'Dynamic testing climbs a four-level hierarchy that mirrors the descending design phases of the **V-Model** (Verification on the left leg, Validation on the right leg). Each level targets a different class of defects:' },
        { t: 'svg', svg: vModelSvg, title: 'The V-Model mapping development phases to testing levels', caption: 'Every left-leg design specification defines the test oracle for the matching right-leg testing level.' },
        { t: 'list', items: [
          '**1. Unit Testing (Module / Component Testing):** Tests the smallest testable piece of software (a single function, method, or class) in isolation. Performed mainly by **developers** using **white-box** techniques (statement/branch coverage) to verify internal logic, loops, and local data structures.',
          '**2. Integration Testing:** Combines individually tested units and verifies the **interfaces**, parameter passing, data formats, and call sequences between them. Even if every unit works in isolation, mismatched parameter order, wrong units, or shared-memory side effects emerge during integration.',
          '**3. System Testing:** Tests the **complete, integrated software system** as a single entity against the SRS in a staging environment that mirrors production. Includes both functional end-to-end flows and non-functional checks (performance, security, recovery, usability). Performed by an independent QA team.',
          '**4. Acceptance Testing (UAT — User Acceptance Testing):** Final validation conducted by or with the **customer / end users** to decide whether to accept delivery and sign off the contract. Includes **Alpha** and **Beta** testing for commercial products.'
        ] },
        { t: 'h', text: 'Integration Testing Strategies: Big-Bang, Top-Down (Stubs), Bottom-Up (Drivers) & Sandwich' },
        { t: 'p', text: 'How modules are assembled during integration testing determines how easily interface bugs can be isolated and what temporary scaffolding code must be written:' },
        { t: 'svg', svg: stubsDriversSvg, title: 'Top-Down Integration (Stubs) vs Bottom-Up Integration (Drivers)', caption: 'A Stub is a called dummy simulating a missing lower-level module; a Driver is a calling dummy simulating a missing higher-level module.' },
        { t: 'table', title: 'Comparison of the four integration testing strategies', head: ['Strategy', 'Order of assembly', 'Dummy code needed', 'Key advantage', 'Key disadvantage'], rows: [
          ['**Big-Bang**', 'All modules combined at once', 'None', 'Simple for tiny systems', 'Very hard to isolate which module or interface caused a failure'],
          ['**Top-Down**', 'Root/control module first, moving downward (DFS or BFS)', '**Stubs** (called dummy modules returning canned values)', 'Verifies high-level architecture and UI early; early working prototype', 'Low-level utility logic tested late; writing realistic stubs can be tricky'],
          ['**Bottom-Up**', 'Leaf/utility modules first, moving upward in clusters', '**Drivers** (calling dummy modules passing test inputs)', 'Critical low-level I/O and algorithms tested early; no stubs needed', 'No working top-level system until the very last step'],
          ['**Sandwich (Hybrid)**', 'Top-down from root AND bottom-up from leaves, meeting at middle layer', '**Both Stubs and Drivers**', 'Combines early UI visibility with early low-level testing; parallel work', 'Higher coordination effort; middle layer tested only when halves meet']
        ] },
        { t: 'callout', kind: 'analogy', title: 'Car factory analogy for testing levels', text: 'Testing a spark plug alone on a workbench is **Unit testing**. Bolting the engine to the gearbox and checking if the shaft turns smoothly is **Integration testing**. Driving the assembled car on the factory test track is **System testing**. Letting the buyer take a test drive before signing the cheque is **Acceptance testing**.' },
        { t: 'callout', kind: 'trap', title: 'Top-Down vs Bottom-Up: Stub vs Driver trap', text: 'This is one of the top 3 traps in every CS exam. Remember: **Stubs** are *called* by a higher module (used in **Top-Down** integration). **Drivers** *call* a lower module (used in **Bottom-Up** integration). Never swap them! Mnemonic: **S-T** (**S**tubs = **T**op-down) and **D-B** (**D**rivers = **B**ottom-up).' },
        { t: 'example', n: '1.1', level: 1, title: 'Identifying Stubs vs Drivers in a 4-module call tree', problem: 'Module `Main` calls `Auth` and `Report`; `Report` calls `DBFetch`. (a) If the team uses Top-Down integration and starts by testing `Main` alone, what dummy modules are required? (b) If the team uses Bottom-Up integration and starts by testing `DBFetch` alone, what dummy module is required?', recognise: 'Top-Down replaces missing children with Stubs; Bottom-Up replaces missing parents with Drivers.', method: 'Trace the call arrows from the module under test to find which neighbours are missing.', steps: [
          '(a) Top-Down starting at `Main`: `Main` calls `Auth` and `Report`, neither of which is integrated yet. Therefore, two **Stubs** (`Stub_Auth` and `Stub_Report`) are needed to accept calls from `Main` and return fixed values.',
          '(b) Bottom-Up starting at `DBFetch`: `DBFetch` is a leaf module that makes no calls, but it needs a caller to invoke it with test arguments. Therefore, one **Driver** (`Driver_Report`) is needed to call `DBFetch` and print/check its return values.'
        ], answer: '(a) 2 Stubs (`Auth`, `Report`); (b) 1 Driver (simulating `Report`).', verify: 'Stubs are always below the tested module (called); Drivers are always above the tested module (calling).' },
        { t: 'example', n: '1.2', level: 1, title: 'Classifying Verification vs Validation activities', problem: 'Classify each activity as **Verification** or **Validation**: (1) Conducting a Fagan code inspection of the billing module; (2) Running JUnit tests on `calculateTax()`; (3) Checking SRS consistency against business rules without running code; (4) Running UAT with bank tellers on the live staging build.', recognise: 'Static / no execution / spec conformance = Verification; Dynamic / code execution / user fitness = Validation.', method: 'Check whether code is executed and whether the check is against internal specs or user needs.', steps: [
          '(1) Fagan code inspection: static human review without executing code → **Verification**.',
          '(2) JUnit tests on `calculateTax()`: executes compiled code with test inputs → **Validation** (dynamic unit testing).',
          '(3) SRS consistency check: static document review before coding → **Verification**.',
          '(4) UAT with bank tellers: dynamic execution evaluating fitness for real users → **Validation**.'
        ], answer: '(1) Verification, (2) Validation, (3) Verification, (4) Validation.', verify: 'Verification is static ("building the product right"); Validation is dynamic ("building the right product").' },
        { t: 'hinglish', text: '**Hinglish recap:** **Verification** ka matlab hai *"kya hum product sahi tareeke se bana rahe hain?"* (static — code bina chalaye review/inspection). **Validation** ka matlab hai *"kya hum sahi product bana rahe hain?"* (dynamic — code run karke test karna). Testing ke 4 levels order mein yaad rakho: **Unit → Integration → System → Acceptance**. Integration mein **Top-Down = Stubs** aur **Bottom-Up = Drivers** pakka yaad kar lo!' },
        { t: 'callout', kind: 'exam', title: 'STET & TRE quick hits', text: 'High-frequency one-liners: (1) Walkthrough is led by the **author**; Formal Inspection is led by the **moderator**. (2) Unit testing is primarily **white-box**; System and Acceptance testing are primarily **black-box**. (3) Sandwich integration needs **both** stubs and drivers.' }
      ]
    },

    /* ======================== TOPIC 2 ======================== */
    {
      id: 't2',
      title: '2. White-Box (Structural) Testing & McCabe’s Cyclomatic Complexity',
      level: 2,
      blocks: [
        { t: 'p', text: '**White-box testing** (also called **glass-box**, **clear-box**, **open-box**, or **structural testing**) designs test cases by directly inspecting the internal source code, control structures, branches, loops, and data-flow paths of a program. Because the tester sees the exact implementation, white-box testing is mainly applied during **unit testing** (and sometimes low-level integration) by developers. Its primary goal is to achieve measurable **code coverage** and uncover hidden logic errors, dead code, off-by-one loop bugs, and unhandled branches.' },
        { t: 'h', text: 'The Code Coverage Hierarchy (Weakest to Strongest)' },
        { t: 'p', text: 'Not all coverage metrics are equally strong. Exams frequently ask which coverage criterion subsumes (guarantees) another:' },
        { t: 'table', title: 'White-box control-flow coverage criteria compared', head: ['Coverage criterion', 'What must be executed (100%)', 'Subsumption / Strength', 'Key limitation'], rows: [
          ['**Statement Coverage**', 'Every executable statement at least once', 'Weakest', 'Misses empty `else` branches — 100% statement coverage does **not** imply 100% branch coverage'],
          ['**Branch (Decision) Coverage**', 'Every decision outcome (`True` and `False`) at least once', 'Subsumes Statement coverage (for reachable code)', 'Can miss individual sub-conditions inside compound `AND`/`OR` expressions'],
          ['**Condition Coverage**', 'Every atomic boolean sub-condition evaluates to both `T` and `F`', 'Does **not** automatically imply Branch coverage', 'Sub-conditions can flip without flipping the overall decision outcome'],
          ['**Decision/Condition & MC/DC**', 'Every condition AND every decision takes `T`/`F`; MC/DC shows each condition independently affects outcome', 'Stronger than Branch and Condition; required in aviation (DO-178C)', 'More test cases needed (`N + 1` for `N` conditions in MC/DC)'],
          ['**Path Coverage**', 'Every distinct execution path from entry to exit', 'Strongest control-flow metric (subsumes all above)', 'Exponential (`2^{k}` for `k` sequential `if`s) or **infinite** with unbounded loops']
        ] },
        { t: 'p', text: 'A classic exam question illustrates why **100% statement coverage ≠ 100% branch coverage**: consider `if (x > 0) { y = x; } return y;`. A single test case `x = 5` executes every single statement (100% statement coverage), yet it **never** tests the `False` branch (`x <= 0`) where `y` might be uninitialised! Achieving 100% branch coverage requires **two** test cases (`x = 5` and `x = -1`). Conversely, executing every branch (`True` and `False`) automatically visits every reachable statement inside those branches.' },
        { t: 'h', text: 'Basis Path Testing & McCabe’s Cyclomatic Complexity V(G)' },
        { t: 'p', text: 'Because full path coverage is impossible when loops exist, **Thomas J. McCabe (1976)** proposed **Basis Path Testing**, grounded in graph theory. First, translate the program into a **Control Flow Graph (CFG)**: each sequential block of statements becomes a **node** (`N`), and each possible transfer of control becomes a directed **edge** (`E`). A node with out-degree 2 (such as `if`, `while`, `for`) is a **predicate (decision) node** (`P`).' },
        { t: 'p', text: '**Cyclomatic Complexity `V(G)`** is a quantitative measure of the logical complexity of a program. It equals the exact number of **linearly independent paths** in the basis set — meaning it gives the **minimum number of test cases** required to achieve 100% **branch coverage** (and an upper bound on basis-path tests). For a single connected CFG (`1` component), `V(G)` can be computed by **three equivalent formulas**:' },
        { t: 'formula', name: 'McCabe’s Cyclomatic Complexity V(G) — three equivalent formulas', html: 'V(G) = E − N + 2   |   V(G) = P + 1   |   V(G) = R (number of regions)', vars: [['E', 'number of directed edges in the CFG'], ['N', 'number of nodes in the CFG'], ['P', 'number of binary predicate (decision) nodes'], ['R', 'number of bounded + 1 unbounded planar regions'], ['P_c', 'connected components (general formula: V(G) = E − N + 2P_c)']] },
        { t: 'svg', svg: cfgSvg, title: 'Control Flow Graph (CFG) demonstrating all three V(G) formulas', caption: 'Every formula yields V(G) = 3: E − N + 2 = 7 − 6 + 2 = 3; P + 1 = 2 + 1 = 3; and Regions R1, R2, R3 = 3.' },
        { t: 'p', text: 'Practical interpretation of `V(G)` (NIST / SEI guidelines): `1–10` indicates a simple, well-structured, low-risk module; `11–20` indicates moderate complexity; `21–50` indicates high complexity and high defect risk; and `> 50` indicates untestable code that must be refactored into smaller functions. Importantly, **higher `V(G)` means lower maintainability and higher testing effort**.' },
        { t: 'callout', kind: 'trap', title: 'Compound conditions and multi-way switch statements in V(G) = P + 1', text: 'In `V(G) = P + 1`, `P` counts **binary** predicates (out-degree 2). Two traps catch students: (1) A compound condition like `if (a > 0 && b < 5)` contains **2** binary predicates (`a > 0` and `b < 5`), NOT 1, so it adds **+2** to `P` (each `&&` or `||` adds one more predicate). (2) A `switch` statement with `k` branches (e.g., 3 `case`s + 1 `default` = 4 outgoing edges) acts like `k − 1` binary decisions, adding `k − 1` to `P`.' },
        { t: 'callout', kind: 'shortcut', title: 'Fastest way to compute V(G) in an exam', text: 'If the question gives you **edges `E` and nodes `N`**, use `V(G) = E − N + 2` (or `E − N + 2P_c` if multiple disconnected graphs/functions are given). If the question gives you **source code**, simply count every `if`, `while`, `for`, `else if`, `&&`, `||`, `?:`, and `case`, then add `1`!' },
        { t: 'example', n: '2.1', level: 2, title: 'Computing V(G) by all three McCabe formulas', problem: 'A function contains an `if-else` block followed by a `while` loop, producing a CFG with 6 nodes (`1` to `6`), 7 directed edges (`1→2, 1→3, 2→4, 3→4, 4→5, 5→4, 4→6`), and 2 binary predicate nodes (nodes `1` and `4`). Compute `V(G)` using all three formulas and list a valid basis set of independent paths.', recognise: 'Single connected CFG with given E, N, P and planar structure → verify all three formulas agree.', method: 'Apply `E − N + 2`, `P + 1`, and count planar regions `R`.', steps: [
          'Formula 1 (Edges & Nodes): `V(G) = E − N + 2 = 7 − 6 + 2 = 3`.',
          'Formula 2 (Predicates): Nodes `1` (`if`) and `4` (`while`) each have out-degree 2, so `P = 2`. `V(G) = P + 1 = 2 + 1 = 3`.',
          'Formula 3 (Regions): `R_{1}` is enclosed by `1–2–4–3–1`, `R_{2}` is enclosed by loop `4–5–4`, and `R_{3}` is the outer unbounded area. Total `R = 3`.',
          'Basis set of 3 independent paths (each introduces at least one new edge): Path 1: `1 → 2 → 4 → 6`; Path 2: `1 → 3 → 4 → 6`; Path 3: `1 → 2 → 4 → 5 → 4 → 6`.'
        ], answer: 'V(G) = 3 (confirmed by all three formulas); 3 independent basis paths.', verify: 'All 7 edges appear across the 3 basis paths, guaranteeing 100% branch coverage.' },
        { t: 'example', n: '2.2', level: 2, title: 'Compound boolean conditions and multi-component CFG', problem: '(a) Find `V(G)` for the code: `if (a > 0 && b < 10) { x = 1; } while (c != 0 || d > 5) { c--; }`. (b) A program graph has `N = 12` nodes, `E = 14` edges, and `P_{c} = 2` disconnected components (two separate functions). Find `V(G)`.', recognise: 'Part (a) has compound `&&` and `||` operators; Part (b) has multiple connected components (`P_{c} = 2`).', method: 'Split compound conditions into atomic predicates for (a); use `E − N + 2P_{c}` for (b).', steps: [
          '(a) Atomic binary predicates: (1) `a > 0`, (2) `b < 10`, (3) `c != 0`, (4) `d > 5`. Total `P = 4`. Therefore `V(G) = P + 1 = 4 + 1 = 5`.',
          '(b) General formula for `P_{c}` connected components: `V(G) = E − N + 2P_{c} = 14 − 12 + 2(2) = 2 + 4 = 6`.'
        ], answer: '(a) V(G) = 5; (b) V(G) = 6.', verify: 'If a single-component graph had `N = 10, E = 13`, `V(G) = 13 − 10 + 2 = 5`, matching (a).' },
        { t: 'example', n: '2.3', level: 2, title: 'Minimum test cases for Statement, Branch and Path coverage', problem: 'Consider two sequential `if` statements (no `else` clauses): `if (A) { S1; } if (B) { S2; }`. Find the minimum number of test cases required for: (a) 100% Statement coverage, (b) 100% Branch coverage, and (c) 100% Path coverage.', recognise: 'Two independent sequential `if` statements without `else`.', method: 'Evaluate what truth combinations of `(A, B)` hit every statement, every branch outcome, and every full path.', steps: [
          '(a) **Statement coverage:** Choosing `(A = True, B = True)` executes both `S1` and `S2`. Minimum = **1 test case**.',
          '(b) **Branch coverage:** Both `A` and `B` must evaluate to `True` AND `False`. Two test cases — `(T, T)` and `(F, F)` — cover all 4 branch outcomes (`A:T, A:F, B:T, B:F`). Minimum = **2 test cases**.',
          '(c) **Path coverage:** Two sequential binary decisions create `2^{2} = 4` distinct paths: `(T, T), (T, F), (F, T), (F, F)`. Minimum = **4 test cases**.'
        ], answer: 'Statement = 1, Branch = 2, Path = 4.', verify: 'Notice `V(G) = P + 1 = 2 + 1 = 3`, which lies cleanly between Branch (2) and Path (4).' },
        { t: 'callout', kind: 'mistake', title: 'Common exam mistake on Path vs Basis Path count', text: 'For `k` sequential `if` statements, total paths = `2^{k}`, whereas Cyclomatic Complexity `V(G) = k + 1`! For `k = 5` sequential `if`s, total paths = `2^{5} = 32`, while `V(G) = 5 + 1 = 6`. Never confuse total paths with `V(G)`.' },
        { t: 'hinglish', text: '**Hinglish recap:** White-box testing mein tester ko **source code** dikhta hai. Coverage ka order yaad rakho: **Statement < Branch < Path**. **McCabe Cyclomatic Complexity** ke teeno formulas barabar hote hain: **`V(G) = E − N + 2`**, **`P + 1`**, aur **Regions `R`**. Bas dhyan rakhna ki `&&` aur `||` wale compound conditions mein har chhota condition alag predicate gina jaata hai!' }
      ]
    },

    /* ======================== TOPIC 3 ======================== */
    {
      id: 't3',
      title: '3. Black-Box (Functional) Testing: Equivalence Partitioning, BVA, Decision Tables & Cause-Effect Graphing',
      level: 2,
      blocks: [
        { t: 'p', text: '**Black-box testing** (also called **functional**, **behavioural**, or **specification-based testing**) treats the software as an opaque box: the tester does **not** look at internal source code. Test cases are derived strictly from the **SRS**, input/output specifications, and user requirements. Because black-box testing focuses on *what* the system does rather than *how* it is coded, it excels at detecting missing functions, interface errors, incorrect specifications, and boundary handling bugs — and is the primary technique for **System** and **Acceptance** testing.' },
        { t: 'h', text: '1. Equivalence Class Partitioning (ECP)' },
        { t: 'p', text: 'Testing every integer from `1` to `1,000,000` is wasteful because the program treats `42` and `57` identically. **Equivalence Class Partitioning (ECP)** divides the input domain into mutually disjoint subsets called **equivalence classes** such that if one representative value in a class passes (or fails), every other value in that class is expected to behave the same way. Crucially, ECP creates **both valid and invalid** equivalence classes:' },
        { t: 'list', items: [
          'If an input specifies a **range** `[a, b]` (e.g., age `18` to `60`), create **1 valid class** (`18 ≤ x ≤ 60`) and **2 invalid classes** (`x < 18` and `x > 60`) → 3 classes total.',
          'If an input specifies a **specific set of valid values** (e.g., `{Bihar, UP, MP}`), create 1 valid class per distinct handling rule (or 1 valid set) plus 1 invalid class (any value outside the set).',
          'If an input is a **boolean** condition, create 1 valid class and 1 invalid class.',
          '**Weak Normal ECP** picks one test per valid class (combining variables); **Weak Robust ECP** also tests each invalid class one at a time (never combining two invalid inputs in one test, because the first error masks the second!).'
        ] },
        { t: 'h', text: '2. Boundary Value Analysis (BVA) — 4n + 1 and 6n + 1' },
        { t: 'p', text: 'Experience proves that programmers make far more errors at the **edges (boundaries)** of input domains (writing `<` instead of `<=`, off-by-one array indexing) than in the interior. **Boundary Value Analysis (BVA)** complements ECP by focusing test cases directly on the minimum, maximum, and adjacent values of each input variable. Under the **single-fault assumption** (only one variable is varied to its extremes while all other `n − 1` variables are held at their nominal/middle value):' },
        { t: 'formula', name: 'Boundary Value Analysis test case formulas (for n independent inputs)', html: 'Normal BVA = 4n + 1   |   Robust BVA = 6n + 1   |   Worst-Case = 5ⁿ   |   Robust Worst-Case = 7ⁿ', vars: [['n', 'number of independent input variables'], ['4n + 1', 'tests {min, min+1, max−1, max} per variable + 1 shared nominal point'], ['6n + 1', 'adds {min−1, max+1} (just outside bounds) per variable + 1 nominal point']] },
        { t: 'table', title: 'BVA test case counts for n = 1 to 5 input variables', head: ['Inputs (n)', 'Normal BVA (4n + 1)', 'Robust BVA (6n + 1)', 'Worst-Case (5^{n})', 'Robust Worst-Case (7^{n})'], rows: [
          ['n = 1', '5', '7', '5', '7'],
          ['n = 2', '9', '13', '25', '49'],
          ['n = 3', '13', '19', '125', '343'],
          ['n = 4', '17', '25', '625', '2,401'],
          ['n = 5', '21', '31', '3,125', '16,807']
        ] },
        { t: 'h', text: '3. Decision Table Testing & 4. Cause-Effect Graphing' },
        { t: 'p', text: 'When outputs depend on **combinations of multiple input conditions** (such as loan eligibility, insurance premiums, or tax brackets), ECP and BVA alone are insufficient because they treat inputs independently. **Decision Table Testing** organises complex business rules into a four-quadrant table: **Condition Stubs** (list of input conditions), **Action Stubs** (list of possible outputs/actions), **Condition Entries** (`T`, `F`, or `-` for don’t-care), and **Action Entries** (`X` marking triggered actions). For `k` binary conditions, a complete (uncompressed) decision table has exactly **`2^{k}` rules (columns)**, each becoming a test case.' },
        { t: 'p', text: '**Cause-Effect Graphing** is a graphical precursor to decision tables. It maps input conditions (**Causes**, labelled `C_{1}, C_{2}, ...`) to output outcomes (**Effects**, labelled `E_{1}, E_{2}, ...`) using boolean operators (`Identity`, `NOT`, `AND`, `OR`) and logical constraints between causes: **E** (Exclusive — at most one cause can be true), **I** (Inclusive — at least one must be true), **O** (One and only one must be true), **R** (Requires — if A then B), and **M** (Mask — on effects: if A then not B). The completed cause-effect graph is then mechanically converted into a **decision table** to generate test cases.' },
        { t: 'p', text: 'Two supplementary black-box techniques also appear occasionally: **State Transition Testing** (testing valid and invalid transitions of a finite-state machine, such as an ATM PIN lock after 3 wrong tries) and **Error Guessing** (an ad-hoc, experience-based technique where testers guess likely developer oversights like division by zero, blank fields, or leap-year dates like 29 Feb).' },
        { t: 'callout', kind: 'analogy', title: 'Checking a bridge’s weight limit', text: 'If a bridge is rated for `1` to `50` tonnes, **Equivalence Partitioning** checks one normal truck (`25 t`), one too-light/negative invalid case (`0 t`), and one overloaded case (`65 t`). **Boundary Value Analysis** tests right at the danger edges: `1 t, 2 t, 25 t, 49 t, 50 t` (and Robust BVA adds `0 t` and `51 t`).' },
        { t: 'callout', kind: 'trap', title: 'Why BVA is 4n + 1 and NOT 5n', text: 'Each variable has 5 values (`min, min+1, nom, max-1, max`), so students often mistakenly multiply `5 × n = 5n`. Because the all-nominal point `(nom, nom, ..., nom)` is **shared once** across all `n` variables instead of repeated `n` times, the exact count is `4n + 1` (and `6n + 1` for Robust BVA).' },
        { t: 'example', n: '3.1', level: 1, title: 'Equivalence Partitioning for exam marks (0 to 100)', problem: 'A Bihar STET portal accepts an integer exam score in the range `0` to `100` (inclusive). Identify all valid and invalid equivalence classes and pick a minimal test set.', recognise: 'Single numeric range `[0, 100]` → 1 valid class + 2 invalid classes.', method: 'Partition the integer number line around `0` and `100`, then pick one representative value from each class.', steps: [
          'Invalid Class 1: `score < 0` (e.g., `-5`) → Expected: Reject / Error message.',
          'Valid Class 1: `0 ≤ score ≤ 100` (e.g., `64`) → Expected: Accept score.',
          'Invalid Class 2: `score > 100` (e.g., `105`) → Expected: Reject / Error message.'
        ], answer: '3 equivalence classes (1 valid, 2 invalid); minimal test set: `{-5, 64, 105}`.', verify: 'Classes `(-∞, -1]`, `[0, 100]`, and `[101, +∞)` are mutually disjoint and cover all integers.' },
        { t: 'example', n: '3.2', level: 2, title: 'Normal (4n + 1) and Robust (6n + 1) BVA for n = 2 and n = 3', problem: 'A triangle-area program takes two inputs `base` and `height`, each valid in `[1, 100]`. (a) Compute the number of Normal BVA and Robust BVA test cases and list all Normal BVA test cases. (b) How many Normal and Robust BVA test cases are needed if a third input `depth` (`n = 3`) is added?', recognise: 'Independent bounded variables → apply `4n + 1` (normal) and `6n + 1` (robust).', method: 'For each variable, boundary values are `min = 1`, `min+1 = 2`, `nom = 50`, `max-1 = 99`, `max = 100`. Hold one variable at `nom = 50` while varying the other.', steps: [
          '(a) For `n = 2`: Normal BVA = `4(2) + 1 = 9` test cases. Robust BVA = `6(2) + 1 = 13` test cases (adding `0` and `101` for each variable).',
          'All 9 Normal BVA test cases `(base, height)`: hold `height = 50` → `(1, 50), (2, 50), (99, 50), (100, 50)`; hold `base = 50` → `(50, 1), (50, 2), (50, 99), (50, 100)`; plus 1 shared nominal point `(50, 50)`.',
          '(b) For `n = 3`: Normal BVA = `4(3) + 1 = 13` test cases; Robust BVA = `6(3) + 1 = 19` test cases.'
        ], answer: '(a) Normal = 9, Robust = 13; (b) Normal = 13, Robust = 19.', verify: 'Count listed pairs for `n = 2`: `4 + 4 + 1 = 9` exact pairs.' },
        { t: 'example', n: '3.3', level: 2, title: 'Decision Table rule count for a scholarship portal', problem: 'A scholarship rule checks 3 binary conditions: (1) Bihar domicile (`T/F`), (2) Family income ≤ ₹3 lakh (`T/F`), and (3) Score ≥ 75% (`T/F`). How many total rules exist in the complete decision table? If failing Bihar domicile immediately rejects the applicant regardless of income or score, how many compressed rules remain?', recognise: 'Binary conditions `k = 3` → `2^{k}` full rules; don’t-care `-` compression collapses `F` branches.', method: 'Calculate `2^{3}` first, then merge the 4 rows where Condition 1 is `F`.', steps: [
          'Complete decision table rules: `2^{3} = 8` rules (`TTT, TTF, TFT, TFF, FTT, FTF, FFT, FFF`).',
          'When Condition 1 = `F`, all 4 combinations of Conditions 2 and 3 produce the exact same action (Reject), so those 4 columns collapse into 1 column `(F, -, -)`.',
          'Remaining compressed rules: `4` (where Condition 1 = `T`) + `1` (where Condition 1 = `F`) = `5` rules.'
        ], answer: '8 full rules; 5 compressed rules.', verify: 'Rule coverage check: `4 × 1 + 1 × 4 = 8` original combinations accounted for.' },
        { t: 'hinglish', text: '**Hinglish recap:** Black-box testing mein code nahi dekhte — sirf **SRS / specification** se test banate hain. **Equivalence Partitioning** input ko valid aur invalid groups mein baant-ta hai. **BVA** boundaries par focus karta hai: `n` inputs ke liye **Normal = `4n + 1`** aur **Robust = `6n + 1`** — yeh dono formulas har exam mein aate hain! Complex rules ke liye **Decision Table (`2^{k}` rules)** aur **Cause-Effect Graph** use hote hain.' }
      ]
    },

    /* ======================== TOPIC 4 ======================== */
    {
      id: 't4',
      title: '4. Special Testing Types: Alpha vs Beta, Regression, Smoke vs Sanity & Non-Functional Testing',
      level: 1,
      blocks: [
        { t: 'p', text: 'Beyond the four structural levels and the white-box/black-box divide, real software projects rely on specialised testing types tailored to **who** tests, **when** changes occur, and **which non-functional qualities** (speed, load, security, usability) are being verified. These distinctions are favourite MCQ material in Bihar STET and BPSC TRE because the terms sound similar yet carry sharp operational differences.' },
        { t: 'h', text: 'Alpha Testing vs Beta Testing (Acceptance Testing for Commercial Products)' },
        { t: 'p', text: 'When a product is built for a single custom client, formal User Acceptance Testing (UAT) suffices. When a product is built for thousands of customers (e.g., an OS, banking app, or exam portal), acceptance testing is split into **Alpha** and **Beta** phases:' },
        { t: 'table', title: 'Alpha Testing vs Beta Testing — exact exam differences', head: ['Attribute', 'Alpha Testing', 'Beta Testing'], rows: [
          ['Where performed?', '**Developer’s site** (in-house lab)', '**Customer’s site** (real-world user devices)'],
          ['Who performs it?', 'Internal QA / employees (or selected users supervised by developers)', '**Real end-users / customers** (no developer present)'],
          ['Environment', 'Controlled / simulated test environment', 'Uncontrolled, live real-world environment'],
          ['Techniques used', 'Both **White-box and Black-box**', 'Strictly **Black-box**'],
          ['Timing', 'Right before Beta release (near end of development)', 'After Alpha, right before final commercial launch'],
          ['Feedback speed', 'Developers record and fix critical issues immediately', 'Users submit crash/bug reports later for the next release']
        ] },
        { t: 'h', text: 'Regression Testing — Protecting What Already Works' },
        { t: 'p', text: '**Regression testing** is the selective **re-testing** of a previously tested program after a modification (bug fix, new feature, performance tweak, or OS patch) to confirm that the change has **not introduced new faults** or broken existing, unchanged functionality. Because modern systems change constantly, regression testing is the single best candidate for **test automation** (CI/CD pipelines). Three regression strategies exist: **Retest-All** (re-run the entire suite — thorough but expensive), **Regression Test Selection** (re-run only tests impacted by modified modules), and **Test Case Prioritisation** (run highest-risk/most-critical tests first).' },
        { t: 'h', text: 'Smoke Testing vs Sanity Testing' },
        { t: 'p', text: 'The term **smoke testing** comes from hardware engineering: power on a freshly soldered circuit board and check whether smoke rises before running delicate measurements. In software, **Smoke Testing** (also called **Build Verification Testing** or **Confidence Testing**) is a **wide and shallow** check executed on every **new, unstable build** to verify that core critical workflows (app launches, login works, database connects) are healthy enough to accept the build for deeper QA testing. If smoke testing fails, the build is rejected immediately.' },
        { t: 'p', text: '**Sanity Testing** is a **narrow and deep** subset of regression testing executed on a **relatively stable build** after a minor bug fix or small code change. It checks specifically that the fixed feature works and that closely related functions still behave properly, usually without full formal scripting.' },
        { t: 'table', title: 'Smoke Testing vs Sanity Testing', head: ['Feature', 'Smoke Testing (Build Verification)', 'Sanity Testing'], rows: [
          ['Scope / Shape', '**Wide and shallow** (covers entire system lightly)', '**Narrow and deep** (focuses deeply on one changed area)'],
          ['Build stability', 'Performed on **initial / unstable** builds', 'Performed on **stable** builds after minor fixes'],
          ['Goal', 'Verify build stability ("Can we test this build at all?")', 'Verify rationality of a specific fix ("Did the bug fix work cleanly?")'],
          ['Documentation / Automation', 'Usually documented and automated in CI/CD', 'Often unscripted / lightweight manual check'],
          ['Who executes?', 'Developers or QA testers', 'QA testers']
        ] },
        { t: 'h', text: 'Non-Functional Testing: Performance, Load, Stress, Security, Usability & Mutation' },
        { t: 'list', items: [
          '**Performance Testing:** Umbrella term measuring responsiveness, throughput, latency, and resource usage under workload.',
          '**Load Testing:** Evaluates system behaviour under **expected normal and peak** user loads (e.g., 50,000 students submitting forms simultaneously on the last day of Bihar STET registration) to verify response times meet SLAs.',
          '**Stress Testing:** Pushes the system **beyond its rated capacity** (extreme traffic, low memory, killed servers) to discover its **breaking point** and verify graceful degradation and clean recovery without data corruption.',
          '**Security Testing:** Probes for vulnerabilities in authentication, authorisation, encryption, session management, SQL injection, and cross-site scripting (XSS) to protect confidentiality, integrity, and availability.',
          '**Usability Testing:** Evaluates ease of learning, navigation clarity, accessibility, and user satisfaction with real representative users.',
          '**Recovery Testing:** Intentionally forces crashes, power cuts, or network drops to measure how quickly and completely the system restores itself (checking backup/checkpoint integrity).',
          '**Mutation Testing (White-Box Quality Check):** Intentionally seeds small artificial faults (called **mutants**, e.g., changing `+` to `-` or `>` to `>=`) into the source code and runs the existing test suite. If a test fails on a mutant, the mutant is **killed**. The **Mutation Score** `= (Killed Mutants / Total Non-Equivalent Mutants) × 100%` measures the effectiveness of the **test suite itself**, not the program!'
        ] },
        { t: 'callout', kind: 'analogy', title: 'Smoke vs Sanity vs Regression at a bike workshop', text: 'After a full engine overhaul, starting the bike to see if it idles without stalling is **Smoke testing**. After tightening just the rear brake wire, testing the rear brake hard on a slope is **Sanity testing**. Checking that fixing the brake did not accidentally disconnect the tail-light or horn is **Regression testing**.' },
        { t: 'callout', kind: 'trap', title: 'Load Testing vs Stress Testing trap', text: 'If the question says *"testing under expected peak concurrent users"*, the answer is **Load Testing**. If it says *"testing beyond maximum capacity to find the breaking point"*, the answer is **Stress Testing**. Also remember: **Mutation testing tests the test cases**, not just the code!' },
        { t: 'example', n: '4.1', level: 1, title: 'Classifying real-world testing scenarios', problem: 'Identify the exact testing type for each scenario: (1) A software firm releases a preview build to 5,000 external volunteers on their own smartphones; (2) After fixing a GST rounding bug, QA re-runs 200 automated invoice tests to ensure nothing else broke; (3) QA checks whether a freshly compiled nightly build even starts and loads the home page; (4) Engineers simulate 5× normal traffic until the web server crashes to observe how it recovers.', recognise: 'Match each scenario against the operational cues: external users → Beta; re-running old suite after change → Regression; new build health check → Smoke; beyond-capacity breaking point → Stress.', method: 'Map each keyword directly to its standard IEEE/Pressman definition.', steps: [
          '(1) External volunteers at customer sites using real devices → **Beta Testing**.',
          '(2) Re-running existing tests after a bug fix to catch unintended side effects → **Regression Testing**.',
          '(3) Quick wide check of a fresh build before full QA → **Smoke Testing** (Build Verification).',
          '(4) Pushing 5× beyond rated capacity to find breaking point and recovery → **Stress Testing**.'
        ], answer: '(1) Beta, (2) Regression, (3) Smoke, (4) Stress.', verify: 'None of these overlap: Beta is user-site acceptance, Regression guards old features, Smoke gates a new build, and Stress exceeds limits.' },
        { t: 'hinglish', text: '**Hinglish recap:** **Alpha** = developer ke office mein (internal), **Beta** = customer ke site par (real users). Code badalne ke baad purana sab sahi chal raha hai ya nahi dekhna = **Regression testing**. Naye build ka quick health check = **Smoke testing** (wide & shallow); chhote fix ki gehri jaanch = **Sanity testing** (narrow & deep). Expected load par test = **Load testing**; limit ke paar todne tak test = **Stress testing**.' },
        { t: 'callout', kind: 'exam', title: 'STET & TRE quick hits', text: 'Frequently asked facts: (1) Alpha testing happens at the **developer’s site**; Beta happens at the **customer’s site**. (2) Smoke testing is also called **Build Verification Testing (BVT)**. (3) **Regression testing** is mandatory during software maintenance whenever code is modified.' }
      ]
    },

    /* ======================== TOPIC 5 ======================== */
    {
      id: 't5',
      title: '5. Software Maintenance, Reliability Metrics (MTBF, Availability) & Configuration Management (SCM)',
      level: 2,
      blocks: [
        { t: 'p', text: 'Delivery of version 1.0 is not the end of a software product’s life — it is the beginning of its longest and most expensive phase. **Software maintenance** encompasses all modifications made to a software product **after delivery** to correct faults, adapt to changing environments, improve performance, or add new capabilities. Across industry studies (Pressman, Sommerville, Lientz & Swanson), maintenance accounts for **60% to 80%** of total software lifecycle cost — far exceeding initial development.' },
        { t: 'h', text: 'The Four Types of Software Maintenance (Swanson / IEEE 1219)' },
        { t: 'table', title: 'Four categories of software maintenance and typical cost shares', head: ['Maintenance type', 'Purpose / Trigger', 'Typical share', 'Concrete example'], rows: [
          ['**Corrective**', 'Fixing residual defects/bugs discovered after deployment', '~20%', 'Patching a crash when a user enters a leap-year date `29 Feb`'],
          ['**Adaptive**', 'Modifying software to keep working in a **changed environment** (OS, hardware, DB, laws)', '~25%', 'Updating an accounting app for new GST slabs or migrating from Windows 10 to Windows 11'],
          ['**Perfective**', 'Adding **new user features**, enhancing usability, or improving performance', '**~50% (Largest!)**', 'Adding dark mode, UPI autopay, or speeding up search queries by 3×'],
          ['**Preventive**', 'Proactive restructuring/refactoring to **prevent future problems** and ease future maintenance', '~5%', 'Refactoring tangled legacy code, updating deprecated libraries before they break']
        ] },
        { t: 'h', text: 'Lehman’s Laws of Software Evolution, Reverse Engineering & Re-engineering' },
        { t: 'p', text: 'Meir Lehman studied large real-world ("E-type") software systems and formulated **Lehman’s Laws of Software Evolution**. The two most heavily tested laws are: (1) **Law of Continuing Change** — an E-type system must be continually adapted or it becomes progressively less satisfactory in the real world; and (2) **Law of Increasing Complexity** — as a system evolves, its complexity inevitably increases *unless* explicit preventive work (refactoring/re-engineering) is done to reduce it. Other laws include Self-Regulation, Continuing Growth, and Declining Quality.' },
        { t: 'p', text: 'When legacy code lacks documentation, teams use **Reverse Engineering** — analysing existing source code to extract higher-level design models, data structures, and specifications (without changing functionality). **Software Re-engineering** goes further: it combines **Reverse Engineering + Restructuring + Forward Engineering** to transform an ageing, hard-to-maintain system into a clean, modern, maintainable system while preserving or improving its functionality.' },
        { t: 'h', text: 'Software Reliability, MTTF, MTTR, MTBF & Availability' },
        { t: 'p', text: '**Software Reliability** is defined as the probability of failure-free operation of a computer program in a specified environment for a specified period of time. Unlike hardware — which follows the classic **bathtub curve** (infant mortality → constant useful life → physical **wear-out**) — **software does not physically wear out**. Instead, software exhibits a high initial defect rate that drops as bugs are fixed, followed by sudden **spikes** whenever changes/patches introduce new defects, gradually deteriorating over time ("spike-and-deteriorate" curve).' },
        { t: 'p', text: 'Three time-based metrics quantify reliability and availability:' },
        { t: 'list', items: [
          '**MTTF (Mean Time To Failure):** Average operational time the system runs continuously before failing.',
          '**MTTR (Mean Time To Repair):** Average downtime required to diagnose, fix, and restart the system after a failure.',
          '**MTBF (Mean Time Between Failures):** Average total cycle time from one failure to the next (`MTBF = MTTF + MTTR`).',
          '**Availability (A):** The fraction (or percentage) of total time the system is operational and ready for use.'
        ] },
        { t: 'formula', name: 'Reliability and Availability formulas', html: 'MTBF = MTTF + MTTR   |   Availability = MTTF / (MTTF + MTTR) = MTTF / MTBF   |   Failure Rate λ = 1 / MTTF', vars: [['MTTF', 'Mean Time To Failure (uptime)'], ['MTTR', 'Mean Time To Repair (downtime)'], ['MTBF', 'Mean Time Between Failures (total cycle)'], ['A', 'Availability (0 to 1, or 0% to 100%)']] },
        { t: 'h', text: 'Software Configuration Management (SCM)' },
        { t: 'p', text: 'When multiple developers simultaneously edit code, fix bugs, and release patches, uncontrolled changes cause chaos ("my fix disappeared!"). **Software Configuration Management (SCM)** is the umbrella discipline that systematically identifies, controls, and tracks changes throughout the software lifecycle. Its four core pillars are:' },
        { t: 'list', items: [
          '**Configuration Identification & Baselines:** Every tracked artefact (SRS, design doc, source file, test suite) is a **Software Configuration Item (SCI)**. A **Baseline** is a formally reviewed, approved, and frozen version of one or more SCIs that serves as the official starting point for further development and can only be changed through formal Change Control.',
          '**Version Control:** Tracks every revision of every SCI (check-out, check-in, branching, merging, tagging) using tools like Git or SVN so any past release can be reproduced exactly.',
          '**Change Control:** A formal workflow governing changes to baselined items: *Change Request (CR) → Technical & Cost Impact Analysis → **Change Control Board (CCB)** Approval/Rejection → Implementation & Regression Testing → New Baseline*.',
          '**Configuration Status Accounting & Audits:** Recording the status of every approved change and auditing releases to verify the built product matches its documented baseline.'
        ] },
        { t: 'callout', kind: 'trap', title: 'Two classic maintenance & reliability traps', text: '(1) Students often guess **Corrective** maintenance is the largest cost share — **WRONG!** **Perfective** maintenance (~50%) accounts for the largest share of maintenance effort. (2) Never write `MTBF = MTTF − MTTR`! A full failure-to-failure cycle includes BOTH uptime (`MTTF`) and repair downtime (`MTTR`), so **`MTBF = MTTF + MTTR`**.' },
        { t: 'example', n: '5.1', level: 2, title: 'Computing MTBF and Availability', problem: 'A university examination server has a Mean Time To Failure (`MTTF`) of `480` hours and a Mean Time To Repair (`MTTR`) of `20` hours. Calculate its `MTBF` and percentage `Availability`.', recognise: 'Given `MTTF` and `MTTR` → apply `MTBF = MTTF + MTTR` and `Availability = MTTF / MTBF`.', method: 'Add uptime and repair time for `MTBF`, then divide uptime by `MTBF`.', steps: [
          '`MTBF = MTTF + MTTR = 480 + 20 = 500` hours.',
          '`Availability = MTTF / MTBF = 480 / 500 = 0.96`.',
          'Convert to percentage: `0.96 × 100% = 96%`.'
        ], answer: 'MTBF = 500 hours; Availability = 96%.', verify: 'Unavailability = `MTTR / MTBF = 20 / 500 = 4%`, and `96% + 4% = 100%`.' },
        { t: 'example', n: '5.2', level: 2, title: 'Annual downtime from "Three Nines" (99.9%) Availability', problem: 'A cloud banking portal guarantees `99.9%` ("three nines") availability over a 365-day year. What is the maximum permissible downtime per year (in hours and minutes)?', recognise: 'Availability `A = 0.999` → Unavailability `= 1 − A = 0.001`. Multiply by total hours in a year.', method: 'Compute `365 × 24 = 8,760` hours/year, then multiply by `0.001`.', steps: [
          'Total hours in a 365-day year = `365 × 24 = 8,760` hours.',
          'Unavailability fraction = `1 − 0.999 = 0.001`.',
          'Permissible downtime = `8,760 × 0.001 = 8.76` hours/year.',
          'In minutes: `8.76 × 60 = 525.6` minutes/year (8 hours, 45 minutes, 36 seconds).'
        ], answer: '8.76 hours/year (525.6 minutes/year).', verify: 'Uptime = `8760 − 8.76 = 8751.24 h`; `8751.24 / 8760 = 0.999 = 99.9%`.' },
        { t: 'hinglish', text: '**Hinglish recap:** Software lifecycle ka **60%–80% kharcha maintenance** mein jaata hai. 4 types yaad rakho (**C-A-P-P**): **Corrective** (bug fix), **Adaptive** (naya OS/law/environment), **Perfective** (naye features — **sabse bada hissa ~50%**!), aur **Preventive** (future bug rokne ke liye refactoring). Reliability formulas: **`MTBF = MTTF + MTTR`** aur **`Availability = MTTF / (MTTF + MTTR)`**. SCM mein **Baseline** wo frozen approved version hai jise sirf **CCB** ki approval se badla ja sakta hai.' },
        { t: 'callout', kind: 'exam', title: 'STET & TRE quick hits', text: 'Direct exam points: (1) Software does **not** physically wear out; it deteriorates due to changes. (2) **Reverse engineering** extracts design from code without changing functionality; **Re-engineering** restructures and rebuilds it. (3) **CCB** stands for **Change Control Board** in SCM.' }
      ]
    },

    /* ======================== TOPIC 6 ======================== */
    {
      id: 't6',
      title: '6. Software Size Estimation: LOC vs Function Points (FP)',
      level: 2,
      blocks: [
        { t: 'p', text: 'Accurate project planning begins with **size estimation**: before a manager can predict how many person-months of effort, how many months of schedule, or how many rupees of budget a project requires, they must estimate *how big* the software will be. Two classical size metrics dominate software engineering textbooks and competitive exams: **Lines of Code (LOC / KLOC)** and **Function Points (FP)**.' },
        { t: 'h', text: 'Lines of Code (LOC / KLOC) — Simple but Flawed' },
        { t: 'p', text: '**LOC** (or **KLOC** = thousands of delivered source instructions, excluding blank lines and comments) is the oldest size metric. Once code is written, LOC is trivial to count automatically, and derived metrics like **Productivity = `KLOC / PM`** and **Defect Density = `Defects / KLOC`** are easy to track. However, LOC has four severe weaknesses:' },
        { t: 'list', items: [
          '**Language-dependent:** The exact same payroll feature may take 500 lines in Assembly, 120 lines in C, and 35 lines in Python — comparing LOC across languages is meaningless.',
          '**Penalises well-designed, concise code:** A clever developer who writes 40 clean lines looks "less productive" than a verbose developer who copy-pastes 200 lines.',
          '**Unavailable early in the lifecycle:** At the SRS/requirements stage — when clients actually demand a cost quote — no code exists yet, so estimating KLOC is pure guesswork.',
          '**Ignores non-coding complexity:** Complex database schemas, GUI layouts, or third-party integrations are poorly reflected by raw line counts.'
        ] },
        { t: 'h', text: 'Function Point Analysis (FPA — Allan Albrecht, IBM, 1979)' },
        { t: 'p', text: 'To overcome LOC’s flaws, **Allan Albrecht (1979)** invented **Function Point Analysis (FPA)**, which measures software size in terms of the **functionality delivered to the user** — completely **independent of the programming language** and estimable directly from the **SRS** before coding begins! Computing Function Points is a crisp three-step procedure:' },
        { t: 'p', text: '**Step 1 — Compute Unadjusted Function Points (UFP):** Count the system’s five **information domain characteristics**, classify each instance as Simple (Low), Average, or Complex (High), multiply by its standard weight, and sum:' },
        { t: 'table', title: 'Standard Albrecht Function Point weighting table', head: ['Information domain parameter', 'Meaning', 'Simple (Low)', 'Average', 'Complex (High)'], rows: [
          ['**EI** (External Inputs)', 'User inputs/forms that update internal data (e.g., Add Student form)', '3', '4', '6'],
          ['**EO** (External Outputs)', 'Derived reports, screens, or error messages sent to users (e.g., Grade Sheet)', '4', '5', '7'],
          ['**EQ** (External Inquiries)', 'Interactive input-output queries with no file update (e.g., Search Roll No.)', '3', '4', '6'],
          ['**ILF** (Internal Logical Files)', 'Logical tables/files maintained *inside* the application (e.g., Student DB)', '7', '10', '15'],
          ['**EIF** (External Interface Files)', 'Read-only files/databases owned by *another* system (e.g., Aadhaar API)', '5', '7', '10']
        ] },
        { t: 'p', text: '**Step 2 — Compute Complexity Adjustment Factor (CAF / VAF):** Rate **14 General System Characteristics (GSCs)** — such as data communications, distributed processing, performance, transaction rate, online data entry, reusability, and installation ease — each on an integer scale from **`0` (no influence)** to **`5` (essential / strong influence)**. Thus `ΣF_{i}` always lies between `0` and `14 × 5 = 70`. Plug `ΣF_{i}` into the adjustment formula:' },
        { t: 'formula', name: 'Albrecht Function Point (FP) formulas', html: 'UFP = Σ (Countᵢ × Weightᵢ)   |   CAF = 0.65 + 0.01 × ΣFᵢ   |   FP = UFP × CAF', vars: [['UFP', 'Unadjusted Function Points'], ['F_i', '14 complexity factors (i = 1..14), each rated 0 to 5 (0 ≤ ΣF_i ≤ 70)'], ['CAF', 'Complexity Adjustment Factor (ranges from 0.65 to 1.35, i.e., ±35%)'], ['FP', 'Final Adjusted Function Points']] },
        { t: 'p', text: '**Step 3 — Compute Final FP:** Multiply `FP = UFP × CAF`. Notice that `CAF` ranges from **`0.65`** (when all 14 factors are `0`) to **`1.35`** (when all 14 factors are `5`), adjusting `UFP` by at most **±35%**. When all 14 factors are "average" (`F_{i} = 3`), `ΣF_{i} = 42` and `CAF = 0.65 + 0.42 = 1.07`.' },
        { t: 'p', text: 'Two notable extensions exist: **Feature Points** (Capers Jones) adds a 6th parameter — **Algorithms** (weight 3) — to handle algorithm-heavy real-time and embedded systems better than standard FPA; and **Story Points** are used in Agile/Scrum for relative team-specific effort sizing.' },
        { t: 'table', title: 'LOC vs Function Points (FP)', head: ['Criterion', 'LOC / KLOC', 'Function Points (FP)'], rows: [
          ['Language independence', 'No (highly language-dependent)', '**Yes** (completely language-independent)'],
          ['Usable at SRS stage?', 'No (hard to guess before coding)', '**Yes** (counted directly from SRS/DFD)'],
          ['Perspective', 'Developer / code-centric', 'User / functionality-centric'],
          ['Automation', 'Easy to count automatically after coding', 'Requires manual counting / trained analyst'],
          ['Best for', 'Post-project productivity & COCOMO input', 'Early bidding, contracts, cross-language benchmarks']
        ] },
        { t: 'callout', kind: 'shortcut', title: 'Memorising the CAF bounds in 3 seconds', text: 'Remember **`0.65` to `1.35`**! Why? `14` factors × max `5` = `70`. Multiply by `0.01` → `0.70`. So `CAF` starts at `0.65` and goes up to `0.65 + 0.70 = 1.35`. The exact neutral midpoint (`CAF = 1.00`) occurs at `ΣF_{i} = 35`.' },
        { t: 'example', n: '6.1', level: 2, title: 'Full Function Point calculation (UFP, CAF and FP)', problem: 'A library management system has: `10` External Inputs (Average, weight 4), `6` External Outputs (Simple, weight 4), `4` External Inquiries (Average, weight 4), `5` Internal Logical Files (Average, weight 10), and `2` External Interface Files (Complex, weight 10). All 14 complexity adjustment factors are rated "Average" (`F_{i} = 3`). Compute `UFP`, `CAF`, and final `FP`.', recognise: '5 domain counts with weights + 14 factors at 3 → compute `UFP`, `ΣF_{i}`, `CAF`, then `FP = UFP × CAF`.', method: 'Sum `Count × Weight` across all 5 categories, then apply `0.65 + 0.01 × ΣF_{i}`.', steps: [
          '`UFP = (10 × 4) + (6 × 4) + (4 × 4) + (5 × 10) + (2 × 10) = 40 + 24 + 16 + 50 + 20 = 150`.',
          'Sum of 14 complexity factors: `ΣF_{i} = 14 × 3 = 42`.',
          '`CAF = 0.65 + 0.01 × 42 = 0.65 + 0.42 = 1.07`.',
          '`FP = UFP × CAF = 150 × 1.07 = 160.5` Function Points.'
        ], answer: 'UFP = 150, CAF = 1.07, FP = 160.5.', verify: 'Check `150 × 1 = 150` plus `150 × 0.07 = 10.5` → `160.5`.' },
        { t: 'example', n: '6.2', level: 2, title: 'Minimum, Average and Maximum FP for a fixed UFP', problem: 'A project has `UFP = 200`. Compute its final `FP` under three scenarios: (a) all 14 factors have no influence (`F_{i} = 0`), (b) all 14 factors are average (`F_{i} = 3`), and (c) all 14 factors are essential (`F_{i} = 5`).', recognise: 'Tests the exact minimum (`0.65`), average (`1.07`), and maximum (`1.35`) values of `CAF`.', method: 'Compute `ΣF_{i} = 14 × F_{i}`, then `CAF = 0.65 + 0.01 × ΣF_{i}`, then `200 × CAF`.', steps: [
          '(a) `F_{i} = 0`: `ΣF_{i} = 0`, `CAF = 0.65`, `FP = 200 × 0.65 = 130`.',
          '(b) `F_{i} = 3`: `ΣF_{i} = 42`, `CAF = 1.07`, `FP = 200 × 1.07 = 214`.',
          '(c) `F_{i} = 5`: `ΣF_{i} = 70`, `CAF = 1.35`, `FP = 200 × 1.35 = 270`.'
        ], answer: '(a) 130 FP, (b) 214 FP, (c) 270 FP.', verify: '`130` is `−35%` of `200` and `270` is `+35%` of `200` — confirming the ±35% CAF range.' },
        { t: 'callout', kind: 'trap', title: 'Exam trap on the number of FP characteristics', text: 'Do not confuse the **5** information domain parameters (EI, EO, EQ, ILF, EIF) with the **14** General System Characteristics (`F_{1}`..`F_{14}`). Also remember: **average** rating is `3` (giving `ΣF_{i} = 42, CAF = 1.07`), whereas the neutral `CAF = 1.00` occurs at `ΣF_{i} = 35`.' },
        { t: 'hinglish', text: '**Hinglish recap:** **LOC** language par depend karta hai aur coding se pehle guess karna mushkil hai. **Function Points (Albrecht, 1979)** language-independent hain aur seedhe **SRS** se nikal aate hain. 5 items (EI, EO, EQ, ILF, EIF) se **`UFP`** nikalo, 14 factors (har ek `0` se `5`) se **`CAF = 0.65 + 0.01 × ΣF_{i}`** nikalo (range **`0.65` se `1.35`**), aur **`FP = UFP × CAF`** kar do!' }
      ]
    },

    /* ======================== TOPIC 7 ======================== */
    {
      id: 't7',
      title: '7. Cost & Effort Estimation: Boehm’s COCOMO Model & COCOMO II',
      level: 3,
      blocks: [
        { t: 'p', text: 'Once software size is estimated in **KLOC** (thousands of lines of code), project managers need an algorithmic model to convert size into **Effort** (in **Person-Months, PM**), **Development Time** (in calendar **Months**), and **Average Team Size**. The most famous estimation model in computer science is **COCOMO (Constructive Cost Model)**, published by **Barry W. Boehm (1981)** based on a regression analysis of 63 real-world software projects at TRW.' },
        { t: 'h', text: 'Three Hierarchy Levels of COCOMO (1981)' },
        { t: 'list', items: [
          '**1. Basic COCOMO:** A quick, single-variable static model that computes nominal effort and schedule solely as a function of program size (`KLOC`) and project mode. Best for early rough order-of-magnitude estimates.',
          '**2. Intermediate COCOMO:** Refines Basic COCOMO by multiplying nominal effort by an **Effort Adjustment Factor (`EAF`)** derived from **15 Cost Drivers** grouped into 4 categories: *Product attributes* (reliability, DB size, complexity), *Hardware/Platform attributes* (execution time, storage, volatility), *Personnel attributes* (analyst/programmer capability, experience), and *Project attributes* (modern practices, tools, schedule constraint). `EAF = ∏ EM_{i}` (typically `0.9` to `1.4`).',
          '**3. Detailed (Complete) COCOMO:** Incorporates all 15 cost drivers of Intermediate COCOMO **and** applies phase-sensitive effort multipliers across individual SDLC phases (design, coding, integration/test) and a three-level product hierarchy (module, subsystem, system).'
        ] },
        { t: 'h', text: 'The Three Project Modes & Exact Basic COCOMO Constants' },
        { t: 'p', text: 'Boehm classified software projects into three development modes based on team experience, size, and environmental rigidity. Memorising the exact Basic COCOMO constants `(a, b, c, d)` is essential because STET, GATE, and BPSC TRE papers frequently ask for them directly or in numericals:' },
        { t: 'table', title: 'Basic COCOMO modes and exact Boehm (1981) constants', head: ['Project mode', 'Characteristics & typical size', 'a', 'b', 'c', 'd'], rows: [
          ['**Organic**', 'Small, experienced team; familiar problem; flexible requirements (e.g., payroll, inventory; typically `< 50 KLOC`)', '**2.4**', '**1.05**', '**2.5**', '**0.38**'],
          ['**Semi-Detached**', 'Medium team with mixed experience; mix of rigid and flexible requirements (e.g., compilers, DBMS, OS utilities; `50–300 KLOC`)', '**3.0**', '**1.12**', '**2.5**', '**0.35**'],
          ['**Embedded**', 'Tight hardware, real-time, and regulatory constraints; high complexity (e.g., flight control, ATM, medical devices; `> 300 KLOC`)', '**3.6**', '**1.20**', '**2.5**', '**0.32**']
        ] },
        { t: 'formula', name: 'Basic COCOMO & Intermediate COCOMO equations', html: 'Effort E = a × (KLOC)ᵇ  (PM)   |   Time D = c × Eᵈ  (months)   |   Staff SS = E / D   |   Productivity P = KLOC / E', vars: [['E', 'Effort in Person-Months (PM); Intermediate: E_adj = E_nom × EAF'], ['KLOC', 'Estimated size in Thousands of Lines of Code'], ['D', 'Development Time (calendar duration) in months'], ['SS', 'Average Staff Size (number of full-time persons) = E / D'], ['P', 'Productivity = KLOC / E (KLOC per Person-Month)']] },
        { t: 'p', text: 'Notice two deep software-engineering truths baked into Boehm’s equations: First, because `b > 1` (`1.05`, `1.12`, `1.20`), effort grows **super-linearly** with size — doubling the lines of code *more than doubles* the effort due to growing integration and communication overhead. Second, because `d` is around `0.32–0.38` (roughly a cube root!), you **cannot** halve development time merely by doubling staff. This reflects **Brooks’s Law** (*"Adding manpower to a late software project makes it later"*), because pairwise communication channels among `n` team members explode quadratically as **`n(n − 1) / 2`**.' },
        { t: 'h', text: 'COCOMO II (2000) — Modernised Three-Stage Suite' },
        { t: 'p', text: 'Because COCOMO-81 assumed a Waterfall lifecycle and raw KLOC, Boehm released **COCOMO II** for modern iterative, object-oriented, and component-based development. It defines **three sequential models** matched to project maturity:' },
        { t: 'list', items: [
          '**1. Application Composition Model:** Used during early prototyping and GUI/component assembly; measures size in **Object Points** (screens, reports, 3GL components) rather than KLOC.',
          '**2. Early Design Model:** Used once requirements stabilise and basic architecture is drafted; uses **Function Points** (converted to KSLOC) and **7 cost drivers**.',
          '**3. Post-Architecture Model:** The most detailed stage during active construction; uses **KSLOC or Function Points**, **17 cost drivers**, and **5 Scale Factors** (replacing the 3 rigid Organic/Semi-Detached/Embedded modes).'
        ] },
        { t: 'callout', kind: 'analogy', title: 'Why 9 developers cannot finish a 9-month project in 1 month', text: 'Fred Brooks compared software scheduling to pregnancy: *"Nine women cannot make a baby in one month."* Tasks have sequential dependencies, and adding people adds onboarding and `n(n − 1)/2` communication links — which is why COCOMO’s time exponent `d` is only `0.32–0.38`, not `1.0`.' },
        { t: 'callout', kind: 'trap', title: 'COCOMO constant pattern & Intermediate COCOMO trap', text: 'Spot the clean pattern to never forget Basic COCOMO constants: `a` increases by `+0.6` (`2.4, 3.0, 3.6`); `b` is `1.05, 1.12, 1.20`; `c` is **always `2.5`** for all three modes; and `d` drops by `−0.03` (`0.38, 0.35, 0.32`)! Also remember: Intermediate COCOMO uses **slightly different** `a` values (`3.2, 3.0, 2.8`) when `EAF` is applied, though Basic COCOMO (`2.4, 3.0, 3.6`) is what exams test 95% of the time.' },
        { t: 'example', n: '7.1', level: 3, title: 'Basic COCOMO — Organic project (100 KLOC)', problem: 'Estimate the Effort (`E`), Development Time (`D`), Average Staff Size (`SS`), and Productivity (`P`) for a `100 KLOC` **Organic** software project using Basic COCOMO. (Given `100^{1.05} ≈ 125.89` and `302.14^{0.38} ≈ 8.76`.)', recognise: 'Organic mode → `a = 2.4, b = 1.05, c = 2.5, d = 0.38`.', method: 'Substitute `KLOC = 100` into `E = a(KLOC)^{b}`, then `D = cE^{d}`, then `SS = E / D`, then `P = KLOC / E`.', steps: [
          'Effort: `E = 2.4 × (100)^{1.05} = 2.4 × 125.8925 = 302.14` Person-Months (PM).',
          'Development Time: `D = 2.5 × (302.14)^{0.38} = 2.5 × 8.76 = 21.90` months.',
          'Average Staff Size: `SS = E / D = 302.14 / 21.90 = 13.80 ≈ 14` persons.',
          'Productivity: `P = KLOC / E = 100 / 302.14 = 0.331` KLOC/PM (~331 LOC per person-month).'
        ], answer: 'E = 302.14 PM, D = 21.90 months, Staff ≈ 14 persons, Productivity = 0.331 KLOC/PM.', verify: 'Check `13.80 × 21.90 = 302.22 ≈ 302.14 PM`.' },
        { t: 'example', n: '7.2', level: 3, title: 'Basic COCOMO Embedded (50 KLOC) & Intermediate COCOMO with EAF', problem: '(a) Calculate Effort, Development Time, and Average Staff for a `50 KLOC` **Embedded** project using Basic COCOMO (`50^{1.20} ≈ 109.34`, `393.61^{0.32} ≈ 6.768`). (b) An Organic project has nominal Basic effort `E_{nom} = 91.33 PM` (for `32 KLOC`) and three active cost drivers with multipliers `1.15`, `0.85`, and `1.10`. Compute the adjusted effort `E_{adj}`.', recognise: '(a) Embedded mode: `a = 3.6, b = 1.20, c = 2.5, d = 0.32`. (b) Intermediate COCOMO multiplies nominal effort by `EAF = ∏ EM_{i}`.', method: 'Compute Basic Embedded formulas for (a); multiply all multipliers for `EAF` in (b).', steps: [
          '(a) Embedded `50 KLOC`: `E = 3.6 × (50)^{1.20} = 3.6 × 109.336 = 393.61` PM.',
          'Development Time: `D = 2.5 × (393.61)^{0.32} = 2.5 × 6.768 = 16.92` months.',
          'Average Staff: `SS = 393.61 / 16.92 = 23.26 ≈ 23–24` persons.',
          '(b) `EAF = 1.15 × 0.85 × 1.10 = 1.07525`.',
          'Adjusted Effort: `E_{adj} = 91.33 × 1.07525 = 98.20` PM (and adjusted `D = 2.5 × 98.20^{0.38} = 14.29` months).'
        ], answer: '(a) E = 393.61 PM, D = 16.92 months, Staff ≈ 23–24 persons; (b) EAF = 1.07525, E_{adj} = 98.20 PM.', verify: 'Notice Embedded `50 KLOC` takes `393.61 PM`, more than Organic `100 KLOC` (`302.14 PM`), reflecting tight real-time constraints.' },
        { t: 'hinglish', text: '**Hinglish recap:** **COCOMO (Barry Boehm, 1981)** KLOC se Effort (`E = a × KLOC^{b}`), Time (`D = c × E^{d}`), aur Staff (`E / D`) nikalta hai. 3 modes ke constants pakke yaad kar lo: **Organic (2.4, 1.05, 2.5, 0.38)**, **Semi-Detached (3.0, 1.12, 2.5, 0.35)**, **Embedded (3.6, 1.20, 2.5, 0.32)** (`c` hamesha `2.5`!). Intermediate COCOMO mein `15` cost drivers ka product `EAF` multiply hota hai, aur **COCOMO II** mein Object Points / Function Points use hote hain.' },
        { t: 'callout', kind: 'exam', title: 'STET & TRE quick hits', text: 'Exact recall items: (1) COCOMO stands for **Constructive Cost Model** (Barry Boehm). (2) Intermediate COCOMO has **15** cost drivers; COCOMO II Post-Architecture has **17** cost drivers + **5** scale factors. (3) Communication channels in an `n`-person team = **`n(n − 1) / 2`** (Brooks’s Law).' }
      ]
    },

    /* ======================== TOPIC 8 ======================== */
    {
      id: 't8',
      title: '8. Project Scheduling: WBS, Gantt Chart, PERT & CPM (Critical Path Method)',
      level: 3,
      blocks: [
        { t: 'p', text: 'Once total effort and duration are estimated, the project manager must break the work into concrete tasks, sequence their dependencies, assign staff, and monitor deadlines. This begins with a **Work Breakdown Structure (WBS)** — a hierarchical tree decomposing the entire project deliverable into smaller, independently assignable **work packages**. From the WBS, managers build three classic scheduling tools: **Gantt Charts**, **PERT**, and **CPM**.' },
        { t: 'h', text: 'Gantt Chart (Timeline Bar Chart)' },
        { t: 'p', text: 'Developed by **Henry Gantt (1917)**, a **Gantt chart** is a horizontal bar chart plotting project tasks along the vertical axis and calendar time along the horizontal axis. Each bar’s length represents task duration, showing start date, end date, parallel overlaps, and percentage completion at a glance. Its strength is visual clarity for status meetings and resource allocation; its weakness is that on large projects it **poorly displays complex task dependencies** and does not mathematically compute slack or the critical path.' },
        { t: 'h', text: 'PERT vs CPM — Activity Network Scheduling' },
        { t: 'p', text: 'To model precedence dependencies mathematically, managers draw a directed acyclic **Activity Network** (either **Activity-on-Node (AON)** where boxes are tasks and arrows are dependencies, or **Activity-on-Arrow (AOA)** where arrows are tasks and nodes are events/milestones, using dashed **dummy activities** of zero duration when needed to preserve unique precedence). Two famous network techniques operate on this graph:' },
        { t: 'table', title: 'PERT vs CPM — key exam distinctions', head: ['Dimension', 'PERT (Program Evaluation & Review Technique)', 'CPM (Critical Path Method)'], rows: [
          ['Nature of durations', '**Probabilistic** (uncertain — 3 time estimates: `O, M, P`)', '**Deterministic** (single known duration per task)'],
          ['Orientation', 'Event-oriented (traditionally AOA)', 'Activity-oriented'],
          ['Best suited for', 'R&D, novel software, non-repetitive uncertain projects', 'Routine, well-understood construction/engineering projects'],
          ['Time–cost trade-off', 'Focuses mainly on time uncertainty and probability', 'Explicitly models **crashing** (time–cost trade-off)'],
          ['Origin', 'US Navy Polaris submarine project (1958)', 'DuPont chemical plant maintenance (1957)']
        ] },
        { t: 'h', text: 'PERT Three-Point Estimation (Beta Distribution)' },
        { t: 'p', text: 'Because uncertain R&D tasks rarely finish on a single fixed date, PERT asks experts for three estimates per activity: **Optimistic time (`O`)** (everything goes right), **Most Likely time (`M`)** (normal conditions), and **Pessimistic time (`P`)** (everything goes wrong). Using a weighted Beta distribution (giving `M` four times the weight of `O` and `P`), PERT computes the **expected time `t_{e}`**, **standard deviation `σ`**, and **variance `σ^{2}`**:' },
        { t: 'formula', name: 'PERT expected time, standard deviation and variance', html: 'tₑ = (O + 4M + P) / 6   |   σ = (P − O) / 6   |   Variance σ² = ((P − O) / 6)²', vars: [['O', 'Optimistic time (shortest possible)'], ['M', 'Most Likely time (weighted 4×)'], ['P', 'Pessimistic time (longest possible)'], ['t_e', 'Expected activity duration'], ['σ^2', 'Activity variance (project variance = sum of σ^2 on the critical path)']] },
        { t: 'h', text: 'CPM: Forward Pass, Backward Pass, Slack (Float) & Critical Path' },
        { t: 'p', text: 'To find the minimum total project duration and identify bottleneck tasks, CPM executes two linear passes over the network:' },
        { t: 'list', items: [
          '**Forward Pass (Start → Finish):** Computes **Earliest Start (`ES`)** and **Earliest Finish (`EF`)** for every task. For start tasks, `ES = 0`. For any task with predecessors, **`ES = max(EF of all immediate predecessors)`**, and **`EF = ES + duration`**. The project completion time `T` equals `max(EF)` across all end tasks.',
          '**Backward Pass (Finish → Start):** Computes **Latest Finish (`LF`)** and **Latest Start (`LS`)** without delaying the project deadline `T`. For end tasks, `LF = T`. For any task with successors, **`LF = min(LS of all immediate successors)`**, and **`LS = LF − duration`**.',
          '**Total Slack (Float):** The maximum time a task can be delayed without delaying the overall project finish: **`Slack = LS − ES = LF − EF`**.',
          '**Critical Path:** The **LONGEST path** (by total duration) from Start to Finish through the network! Every activity on the Critical Path has **`Slack = 0`**. Delaying *any* critical activity by even 1 day delays the entire project by 1 day. Conversely, **crashing** (speeding up) the project can only succeed by shortening activities *on the Critical Path*.'
        ] },
        { t: 'svg', svg: pertCpmSvg, title: 'CPM Activity-on-Node Network with Forward/Backward Pass and Critical Path', caption: 'Path A → B → D → F has total duration 18 days and Slack = 0 (Critical Path); Path A → C → E → F takes 14 days and has 4 days of Slack.' },
        { t: 'callout', kind: 'trap', title: 'The #1 CPM trap: Critical Path is the LONGEST path, NOT the shortest!', text: 'Students constantly confuse CPM with Dijkstra’s shortest path! In project scheduling, **all** parallel branches must finish before the project is complete. Therefore, the minimum time to finish the whole project is dictated by the **LONGEST** path through the network — and that longest path (with zero slack) is the **Critical Path**.' },
        { t: 'callout', kind: 'shortcut', title: 'Forward = MAX, Backward = MIN', text: 'Never mix up the rules at merge/split nodes: during the **Forward Pass**, when two arrows merge into a node, take the **MAX** of their `EF`s (the task cannot start until *both* predecessors finish). During the **Backward Pass**, when two arrows leave a node, take the **MIN** of their `LS`s (the task must finish early enough for *every* successor).' },
        { t: 'example', n: '8.1', level: 2, title: 'PERT Expected Time, Standard Deviation and Variance', problem: 'A database migration activity has Optimistic time `O = 4` days, Most Likely time `M = 7` days, and Pessimistic time `P = 16` days. Compute its expected time `t_{e}`, standard deviation `σ`, and variance `σ^{2}`.', recognise: 'Three PERT time estimates `(O, M, P)` → apply `(O + 4M + P)/6`, `(P − O)/6`, and `σ^{2}`.', method: 'Substitute `O = 4, M = 7, P = 16` directly.', steps: [
          'Expected time: `t_{e} = (4 + 4 × 7 + 16) / 6 = (4 + 28 + 16) / 6 = 48 / 6 = 8` days.',
          'Standard deviation: `σ = (P − O) / 6 = (16 − 4) / 6 = 12 / 6 = 2` days.',
          'Variance: `σ^{2} = 2^{2} = 4` days².'
        ], answer: 't_{e} = 8 days, σ = 2 days, σ^{2} = 4.', verify: 'Check `4 + 28 + 16 = 48`, and `48 / 6 = 8` (exact integer).' },
        { t: 'example', n: '8.2', level: 3, title: 'Full CPM Network: ES, EF, LS, LF, Slack and Critical Path', problem: 'A software project has six activities: `A` (3 days, no predecessor), `B` (6 days, after `A`), `C` (4 days, after `A`), `D` (5 days, after `B`), `E` (3 days, after `C`), and `F` (4 days, after `D` and `E`). Compute `ES, EF, LS, LF, Slack` for every activity, identify the **Critical Path**, and state the minimum project duration.', recognise: 'Complete CPM network matching the diagram above → perform Forward Pass, Backward Pass, and Slack = `LS − ES`.', method: 'Start `A` at `ES = 0`; use `max` at merge node `F` (Forward) and `min` at split node `A` (Backward).', steps: [
          '**Forward Pass:** `A`: `ES=0, EF=3`. `B`: `ES=3, EF=9`. `C`: `ES=3, EF=7`. `D`: `ES=9, EF=14`. `E`: `ES=7, EF=10`. `F` (waits for `D` and `E`): `ES = max(14, 10) = 14`, `EF = 14 + 4 = 18`. Minimum project duration = **18 days**.',
          '**Backward Pass (from `T = 18`):** `F`: `LF=18, LS=14`. `D`: `LF=14, LS=9`. `E`: `LF=14, LS=11`. `B`: `LF=9, LS=3`. `C`: `LF=11, LS=7`. `A` (feeds `B` and `C`): `LF = min(3, 7) = 3`, `LS = 3 − 3 = 0`.',
          '**Slack (`LS − ES`):** `A: 0`, `B: 0`, `C: 7 − 3 = 4`, `D: 0`, `E: 11 − 7 = 4`, `F: 0`.',
          '**Critical Path** (activities with `Slack = 0`): **`A → B → D → F`** (duration `3 + 6 + 5 + 4 = 18` days). Non-critical path `A → C → E → F` takes `3 + 4 + 3 + 4 = 14` days (slack `4` days).'
        ], answer: 'Critical Path = A → B → D → F; Project Duration = 18 days; Slack of C and E = 4 days.', verify: 'Project duration `18` minus non-critical path `14` equals `4` days of slack — exact match!' },
        { t: 'callout', kind: 'mistake', title: 'Can a project have more than one Critical Path?', text: '**Yes!** If two parallel paths tie for the exact same maximum duration, *both* paths have zero slack and *both* are Critical Paths. Having multiple critical paths increases schedule risk because a delay on *either* path delays the entire project.' },
        { t: 'hinglish', text: '**Hinglish recap:** **Gantt chart** horizontal bars dikhata hai (visual progress ke liye best), jabki **PERT/CPM** task dependencies ka network banate hain. **PERT** probabilistic hai: **`t_{e} = (O + 4M + P) / 6`** aur **`σ = (P − O) / 6`**. **CPM** deterministic hai: Forward Pass mein **MAX** lo, Backward Pass mein **MIN** lo, **`Slack = LS − ES`**. **Critical Path** hamesha **SABSE LAMBA (LONGEST)** path hota hai jiska **Slack = 0** hota hai!' }
      ]
    },

    /* ======================== TOPIC 9 ======================== */
    {
      id: 't9',
      title: '9. Risk Management & Software Quality Standards (ISO 9001 vs SEI CMM / CMMI)',
      level: 2,
      blocks: [
        { t: 'p', text: 'Even the best schedule and cost estimate can be derailed by unexpected events — a senior architect resigns, a cloud vendor changes its API, or hardware delivery slips by six weeks. **Software Risk Management** replaces panic-driven **reactive** firefighting with disciplined **proactive** anticipation, while **Software Quality Assurance (SQA)** and international standards (**ISO 9001**, **SEI CMM / CMMI**) embed quality into the engineering process itself.' },
        { t: 'h', text: 'Risk Management: Categories, Risk Exposure & RMMM' },
        { t: 'p', text: 'A **risk** is an uncertain future event with two defining characteristics: **uncertainty** (probability `0 < P < 1` — if `P = 1`, it is already a certainty/problem, not a risk) and **loss** (unwanted cost, schedule, or quality impact). Risks fall into three classical categories:' },
        { t: 'list', items: [
          '**Project Risks:** Threaten the project plan — budget overruns, unrealistic schedules, staff turnover, inadequate resources, or poor stakeholder communication.',
          '**Technical Risks:** Threaten software quality and feasibility — unproven technology, difficult design/interface complexity, performance bottlenecks, or ambiguous specifications.',
          '**Business Risks:** Threaten the commercial viability of the product — building a product nobody wants (market risk), losing executive sponsorship (management risk), or sudden budget cuts.'
        ] },
        { t: 'p', text: 'Proactive risk management follows four steps: (1) **Risk Identification** (checklists, brainstorming, past project logs), (2) **Risk Analysis / Projection** (estimating probability `P` and cost/schedule impact `C`), (3) **Risk Prioritisation** (ranking risks by **Risk Exposure**), and (4) **RMMM Planning** — **Risk Mitigation** (proactive steps to reduce probability or impact *before* the risk occurs), **Risk Monitoring** (watching early warning indicators), and **Risk Management / Contingency** (fallback plan executed *if* the risk actually strikes).' },
        { t: 'formula', name: 'Risk Exposure (RE)', html: 'Risk Exposure (RE) = P × C   (Probability × Cost or Impact)', vars: [['P', 'Probability that the risk event occurs (0 to 1)'], ['C', 'Monetary cost, schedule days, or quantified impact if it occurs'], ['RE', 'Expected loss — used to rank risks and justify mitigation spending']] },
        { t: 'h', text: 'Software Quality: SQA vs QC, McCall & ISO/IEC 25010' },
        { t: 'p', text: '**Quality Assurance (SQA)** is **process-oriented and preventive** (audits, standards, reviews designed to *prevent* defects from being injected), whereas **Quality Control (QC)** is **product-oriented and detective** (testing and inspecting finished artefacts to *find* defects). **ISO/IEC 25010** (the modern successor to **ISO 9126**) defines eight product quality characteristics: Functional Suitability, Performance Efficiency, Compatibility, Usability, Reliability, Security, Maintainability, and Portability.' },
        { t: 'h', text: 'ISO 9001 vs SEI CMM / CMMI (5 Maturity Levels)' },
        { t: 'p', text: '**ISO 9001** (published by the International Organization for Standardization, with **ISO 9000-3** providing software-specific guidance) is an international standard for a **Quality Management System (QMS)**. Crucially, ISO 9001 certifies an organisation’s **documented processes** (*"Say what you do, do what you say, and prove it through records"*), **not** the individual software product directly. It applies to any industry (manufacturing, hospitals, software) and is a **binary pass/fail certification** renewed via periodic third-party audits.' },
        { t: 'p', text: 'In contrast, the **Capability Maturity Model (CMM)** — and its modern unified successor **CMMI (Capability Maturity Model Integration)** — was developed specifically for software and systems engineering by the **Software Engineering Institute (SEI)** at **Carnegie Mellon University**. Instead of binary pass/fail, CMM/CMMI grades an organisation’s process maturity on a **five-level ascending staircase**, where each level (except Level 1) is characterised by specific **Key Process Areas (KPAs)**:' },
        { t: 'svg', svg: cmmSvg, title: 'SEI CMM / CMMI 5-Level Maturity Staircase', caption: 'Organisations mature step-by-step from ad-hoc heroics (Level 1) to statistical control (Level 4) and continuous optimisation (Level 5).' },
        { t: 'table', title: 'The 5 Maturity Levels of SEI CMM and CMMI', head: ['Level', 'CMM Name', 'CMMI Name', 'Core Focus & Key Process Areas (KPAs)'], rows: [
          ['**Level 1**', '**Initial**', '**Initial**', 'Ad hoc, chaotic, unpredictable; no formal processes; success depends on individual heroics. (No KPAs)'],
          ['**Level 2**', '**Repeatable**', '**Managed**', 'Basic **project-level** discipline: Requirements Management, Project Planning & Tracking, SCM, SQA, Subcontract Management. Past successes can be repeated on similar projects.'],
          ['**Level 3**', '**Defined**', '**Defined**', '**Organisation-wide** standard software engineering and management processes documented, trained, and tailored across *all* projects (Peer Reviews, Training Program, Integrated SW Management).'],
          ['**Level 4**', '**Managed**', '**Quantitatively Managed**', 'Detailed **quantitative metrics** collected for product and process quality; controlled using **Statistical Process Control (SPC)** to predict performance.'],
          ['**Level 5**', '**Optimizing**', '**Optimizing**', '**Continuous process improvement** driven by quantitative feedback, proactive **Defect Prevention**, and piloting innovative technologies and methods.']
        ] },
        { t: 'table', title: 'ISO 9001 vs SEI CMM / CMMI — side-by-side comparison', head: ['Feature', 'ISO 9001', 'SEI CMM / CMMI'], rows: [
          ['Developed by', 'ISO (Geneva, Switzerland)', 'SEI, Carnegie Mellon University (USA)'],
          ['Domain', 'Generic — applies to **all industries** (ISO 9000-3 for software)', 'Specifically designed for **software & systems engineering**'],
          ['Grading scale', '**Binary** (Certified / Not Certified — roughly comparable to CMM Level 2–3)', '**5 Maturity Levels** (continuous roadmap from Level 1 to Level 5)'],
          ['Focus', 'Conformance to a documented QMS and customer satisfaction', 'Continuous software process capability improvement'],
          ['Renewal / Audit', 'Formal external certification with periodic surveillance audits (every 3 years)', 'Appraisal (SCAMPI) to benchmark maturity level']
        ] },
        { t: 'callout', kind: 'analogy', title: 'ISO 9001 vs CMM as a driving licence vs racing tiers', text: '**ISO 9001** is like a driving licence: you either pass the standard check and get certified, or you do not. **SEI CMM / CMMI** is like a five-tier motorsport ladder (Beginner → Club → National → Telemetry-Driven Pro → Formula 1 Continuous R&D) measuring how mature and data-driven your driving team is.' },
        { t: 'callout', kind: 'trap', title: 'CMM vs CMMI Level 2 & Level 4 naming trap', text: 'Watch carefully whether a question asks for classic **CMM** or **CMMI** names! Classic **CMM** is: `1 Initial, 2 Repeatable, 3 Defined, 4 Managed, 5 Optimizing`. Modern **CMMI** renamed Level 2 to **Managed** and Level 4 to **Quantitatively Managed**: `1 Initial, 2 Managed, 3 Defined, 4 Quantitatively Managed, 5 Optimizing`. Both share Levels 1, 3, and 5!' },
        { t: 'example', n: '9.1', level: 2, title: 'Computing and prioritising Risk Exposure (RE = P × Impact)', problem: 'A project manager identifies three risks: (1) Server hardware delivery delay (`P = 0.30`, impact `₹2,00,000`), (2) Key developer attrition (`P = 0.25`, impact `₹4,00,000`), and (3) Third-party API breaking change (`P = 0.40`, impact `₹1,20,000`). Compute Risk Exposure for each and rank them in priority order.', recognise: 'Risk Exposure `RE = P × Impact`. Higher `RE` gets higher mitigation priority.', method: 'Multiply probability by monetary impact for each risk and sort descending.', steps: [
          'Risk 1 (Server delay): `RE_{1} = 0.30 × ₹2,00,000 = ₹60,000`.',
          'Risk 2 (Key developer attrition): `RE_{2} = 0.25 × ₹4,00,000 = ₹1,00,000`.',
          'Risk 3 (Third-party API change): `RE_{3} = 0.40 × ₹1,20,000 = ₹48,000`.',
          'Priority ranking (highest `RE` first): **1st: Key developer attrition (₹1,00,000)** → **2nd: Server delay (₹60,000)** → **3rd: Third-party API change (₹48,000)**.'
        ], answer: 'RE1 = ₹60,000, RE2 = ₹1,00,000, RE3 = ₹48,000; Top priority = Key developer attrition.', verify: 'Even though Risk 3 has the highest probability (`0.40`), Risk 2 has the largest expected loss (`₹1,00,000`).' },
        { t: 'example', n: '9.2', level: 1, title: 'Mapping organisational practices to SEI CMM / CMMI Levels', problem: 'Identify the SEI CMM maturity level for each company: (a) Company W has no documented procedures; deadlines are met only when senior coders work overnight; (b) Company X maintains a single standardised engineering handbook used across all divisions; (c) Company Y tracks defect density statistically using control charts to predict release quality; (d) Company Z runs formal defect-prevention experiments to continuously refine its processes.', recognise: 'Match keywords: heroics/chaotic → L1; org-wide standard → L3; statistical/quantitative control → L4; continuous improvement/defect prevention → L5.', method: 'Map each description to the 5-level CMM staircase.', steps: [
          '(a) Chaotic / heroic effort → **Level 1 (Initial)**.',
          '(b) Organisation-wide standardised process → **Level 3 (Defined)**.',
          '(c) Statistical / quantitative metrics and control → **Level 4 (Managed / Quantitatively Managed)**.',
          '(d) Continuous improvement and defect prevention → **Level 5 (Optimizing)**.'
        ], answer: '(a) Level 1, (b) Level 3, (c) Level 4, (d) Level 5.', verify: 'Level 2 (Repeatable / Managed) sits between (a) and (b) for project-level tracking without org-wide standardisation.' },
        { t: 'hinglish', text: '**Hinglish recap:** Risk ka formula simple hai: **`Risk Exposure = Probability × Impact`**, aur **RMMM** = Risk Mitigation, Monitoring, and Management. **ISO 9001** *process* (QMS) ko certify karta hai (binary pass/fail, kisi bhi industry ke liye), product ko nahi. **SEI CMM** software ke 5 maturity levels deta hai (**I-R-D-M-O**): **1 Initial → 2 Repeatable (CMMI: Managed) → 3 Defined → 4 Managed (CMMI: Quantitatively Managed) → 5 Optimizing**!' },
        { t: 'callout', kind: 'exam', title: 'STET & TRE quick hits', text: 'Guaranteed-recall facts: (1) **ISO 9001** certifies the **quality management process**, NOT the software product itself. (2) **SEI** stands for **Software Engineering Institute** (Carnegie Mellon University). (3) **SQA** is process-oriented (preventive); **QC** is product-oriented (detective).' }
      ]
    },

    /* ======================== TOPIC 10 ======================== */
    {
      id: 't10',
      title: '10. Exam Facts, High-Frequency SE.4 & SE.5 Traps and Revision Strategy',
      level: 1,
      blocks: [
        { t: 'p', text: 'Software Engineering units **SE.4** (Testing & Maintenance) and **SE.5** (Project Management & Quality) are among the highest-yield, fastest-scoring chapters in Bihar STET Paper II and BPSC TRE Computer Science. Unlike tricky programming trace questions that take three minutes each, most SE.4 and SE.5 questions can be solved accurately in **15–30 seconds** once the exact formulas, vocabulary pairs, and classic exam traps are locked in memory.' },
        { t: 'h', text: 'Top 12 High-Frequency SE.4 & SE.5 Exam Traps' },
        { t: 'table', title: 'Common misconceptions vs exact textbook truth', head: ['Common Exam Trap / Myth', 'Exact Textbook Truth'], rows: [
          ['"Verification executes the code; Validation reviews documents"', 'Exact opposite! **Verification** is static ("building the product right"); **Validation** is dynamic ("building the right product").'],
          ['"Stubs are used in Bottom-Up integration"', 'False — **Stubs** = **Top-Down** (called dummies); **Drivers** = **Bottom-Up** (calling dummies).'],
          ['"100% Statement coverage implies 100% Branch coverage"', 'False — an `if` without an `else` achieves 100% statement coverage on `True` alone while missing the `False` branch. Reverse is true: **Branch ⊂ Statement** (Branch subsumes Statement).'],
          ['"Cyclomatic complexity V(G) equals total execution paths"', 'False — `V(G) = E − N + 2 = P + 1` is the number of **linearly independent (basis) paths**, NOT total paths (`2^{k}` for `k` sequential `if`s).'],
          ['"Normal BVA for n variables uses 4n or 5n test cases"', 'False — Normal BVA is **`4n + 1`** and Robust BVA is **`6n + 1`** (the nominal point is shared once).'],
          ['"Alpha testing is done by real customers at their site"', 'False — **Alpha** is at the **developer’s site** (internal); **Beta** is at the **customer’s site** (real users).'],
          ['"Corrective maintenance takes the largest share of maintenance cost"', 'False — **Perfective maintenance (~50%)** is the largest share, ahead of Adaptive (~25%), Corrective (~20%), and Preventive (~5%).'],
          ['"MTBF = MTTF − MTTR"', 'False — **`MTBF = MTTF + MTTR`**, and `Availability = MTTF / (MTTF + MTTR)`.'],
          ['"Function Points depend on the programming language"', 'False — **LOC** is language-dependent; **Function Points** are language-independent and estimable from the SRS.'],
          ['"In Basic COCOMO, c varies by mode"', 'False — `c = 2.5` for **all three** modes; only `a` (`2.4, 3.0, 3.6`), `b` (`1.05, 1.12, 1.20`), and `d` (`0.38, 0.35, 0.32`) change.'],
          ['"Critical Path is the shortest path through the CPM network"', 'False — Critical Path is the **LONGEST** path through the network, with **Slack = 0** on every critical task.'],
          ['"ISO 9001 certifies that a software product is bug-free"', 'False — ISO 9001 certifies the organisation’s **Quality Management System (process)**, not the finished product directly.']
        ] },
        { t: 'callout', kind: 'recognise', title: 'How to spot SE.4 & SE.5 exam questions in 5 seconds', text: 'See **nodes `N` / edges `E` / predicates `P`** → `V(G) = E − N + 2 = P + 1 = R`. See **`n` bounded inputs** → BVA `4n + 1` (normal) or `6n + 1` (robust). See **MTTF / MTTR** → `MTBF = MTTF + MTTR` and `A = MTTF / MTBF`. See **EI, EO, EQ, ILF, EIF + 14 factors** → `FP = UFP × (0.65 + 0.01 × ΣF_{i})`. See **KLOC + Organic/Semi-Detached/Embedded** → Basic COCOMO `E = a(KLOC)^{b}`, `D = cE^{d}`. See **`O, M, P`** → PERT `t_{e} = (O + 4M + P)/6`. See **predecessors & durations** → CPM longest path (`Slack = 0`). See **5 maturity levels** → SEI CMM (`I-R-D-M-O`).' },
        { t: 'callout', kind: 'shortcut', title: 'Four exam-hall mnemonics that save 5+ marks', text: '1. **S-T / D-B:** **S**tubs = **T**op-down; **D**rivers = **B**ottom-up.  2. **C-A-P-P:** **C**orrective, **A**daptive, **P**erfective (largest!), **P**reventive.  3. **I-R-D-M-O:** **I**nitial (1), **R**epeatable (2), **D**efined (3), **M**anaged (4), **O**ptimizing (5) — in CMMI, 2 becomes Managed and 4 becomes Quantitatively Managed.  4. **Forward = MAX, Backward = MIN** in CPM networks.' },
        { t: 'h', text: '3-Day Rapid Revision Strategy for SE.4 & SE.5' },
        { t: 'list', items: [
          '**Day 1 (Testing Core — Topics 1 to 4):** Drill Verification vs Validation, V-Model levels, Stubs vs Drivers, and solve 5 Cyclomatic Complexity (`V(G)`) problems (including compound `&&`/`||` predicates) plus 5 BVA (`4n + 1`, `6n + 1`) and Equivalence Partitioning problems.',
          '**Day 2 (Maintenance, Reliability & Estimation — Topics 5 to 7):** Memorise the 4 maintenance types, `MTBF`/`Availability` calculations, the Function Point `CAF` range (`0.65–1.35`), and the Basic COCOMO constants table (`2.4/3.0/3.6`, `1.05/1.12/1.20`, `2.5`, `0.38/0.35/0.32`). Practise 2 full FP and 2 COCOMO numericals.',
          '**Day 3 (Scheduling, Risk, Quality & Timed Practice — Topics 8 to 10):** Solve 2 full PERT (`t_{e}, σ^{2}`) and 2 full CPM (Forward/Backward Pass, Slack, Critical Path) networks by hand, review ISO 9001 vs SEI CMM 5 levels, and complete all 38 practice MCQs below under a 25-minute timer.'
        ] },
        { t: 'hinglish', text: '**Hinglish recap:** Exam se pehle bas 5 cheezein 100% pakki rakhna: (1) **Stubs = Top-Down, Drivers = Bottom-Up**, (2) **`V(G) = E − N + 2 = P + 1`**, (3) **BVA = `4n + 1` (Normal) / `6n + 1` (Robust)**, (4) **Critical Path = LONGEST path (Slack = 0)**, aur (5) **CMM ke 5 levels (`I-R-D-M-O`)**. Neeche ke 38 MCQs aur 18 flashcards ek baar solve kar lo — SE.4 aur SE.5 ke full marks pakke hain!' }
      ]
    }
  ],
  summary: {
    points: [
      'Verification is static ("building the product right": reviews, walkthroughs, Fagan inspections); Validation is dynamic ("building the right product": executing test cases).',
      'Four testing levels: Unit (white-box, isolated module) → Integration (Big-Bang, Top-Down with Stubs, Bottom-Up with Drivers, Sandwich with both) → System (end-to-end vs SRS) → Acceptance (UAT, Alpha at developer site, Beta at customer site).',
      'White-box coverage hierarchy: Statement < Branch/Decision < Path. McCabe’s Cyclomatic Complexity: V(G) = E − N + 2 = P + 1 = Regions (split compound && / || into atomic binary predicates).',
      'Black-box techniques: Equivalence Partitioning (valid + invalid classes), BVA (Normal = 4n + 1, Robust = 6n + 1 for n inputs), Decision Tables (2^k rules for k binary conditions), and Cause-Effect Graphing.',
      'Special tests: Regression (re-test after change), Smoke (wide & shallow build verification), Sanity (narrow & deep fix check), Load (expected peak) vs Stress (beyond capacity/breaking point), Mutation (tests the test suite).',
      'Maintenance (~60%–80% of lifecycle cost): Corrective (~20%), Adaptive (~25%), Perfective (~50%, largest), Preventive (~5%). Reliability: MTBF = MTTF + MTTR; Availability = MTTF / (MTTF + MTTR). SCM manages baselines, versions, and CCB change control.',
      'Size & Cost: Function Points are language-independent (UFP = Σ count × weight; CAF = 0.65 + 0.01 × ΣF_i in [0.65, 1.35]; FP = UFP × CAF). Basic COCOMO: E = a(KLOC)^b, D = cE^d, Staff = E/D across Organic (2.4, 1.05, 2.5, 0.38), Semi-Detached (3.0, 1.12, 2.5, 0.35), and Embedded (3.6, 1.20, 2.5, 0.32).',
      'Scheduling, Risk & Quality: PERT t_e = (O + 4M + P)/6, σ = (P − O)/6; CPM Critical Path = LONGEST path with Slack = LS − ES = 0; Risk Exposure = P × Impact; ISO 9001 certifies QMS process (binary); SEI CMM/CMMI has 5 levels (Initial, Repeatable/Managed, Defined, Managed/Quantitatively Managed, Optimizing).'
    ],
    terms: [
      ['Verification vs Validation', 'Static check ("building the product right") vs dynamic execution ("building the right product").'],
      ['Stub vs Driver', 'Stub = called dummy module (Top-Down); Driver = calling dummy module (Bottom-Up).'],
      ['Cyclomatic Complexity V(G)', 'McCabe’s count of linearly independent basis paths: E − N + 2 = P + 1 = R.'],
      ['Boundary Value Analysis (BVA)', 'Black-box testing at domain edges: 4n + 1 (normal) and 6n + 1 (robust) test cases for n inputs.'],
      ['Regression Testing', 'Re-running prior tests after code changes to verify existing functionality remains unbroken.'],
      ['Smoke vs Sanity Testing', 'Smoke = wide, shallow build check on a new build; Sanity = narrow, deep check of a specific fix.'],
      ['MTBF & Availability', 'MTBF = MTTF + MTTR; Availability = MTTF / MTBF.'],
      ['Baseline (SCM)', 'Formally reviewed, approved, and frozen version of configuration items controlled by a CCB.'],
      ['Function Point (FP)', 'Albrecht’s language-independent functional size metric: FP = UFP × (0.65 + 0.01 × ΣF_i).'],
      ['COCOMO', 'Boehm’s Constructive Cost Model estimating Effort (PM) and Development Time (months) from KLOC.'],
      ['Critical Path (CPM)', 'Longest duration path through an activity network; every activity on it has zero slack.'],
      ['SEI CMM / CMMI', '5-level software process maturity framework (Initial → Repeatable/Managed → Defined → Quantitatively Managed → Optimizing).']
    ],
    mistakes: [
      'Swapping Stubs and Drivers (remember S-T: Stubs = Top-Down; D-B: Drivers = Bottom-Up).',
      'Assuming 100% statement coverage guarantees 100% branch coverage (it does not; branch subsumes statement).',
      'Counting a compound `if (a && b)` as 1 predicate instead of 2 binary predicates in V(G) = P + 1.',
      'Writing 4n or 5n instead of 4n + 1 (normal) and 6n + 1 (robust) for BVA test case counts.',
      'Calling Corrective maintenance the largest cost share instead of Perfective maintenance (~50%).',
      'Writing MTBF = MTTF − MTTR instead of MTBF = MTTF + MTTR.',
      'Picking the shortest path instead of the LONGEST path as the CPM Critical Path.',
      'Stating that ISO 9001 certifies product quality rather than the Quality Management System (process).'
    ]
  },
  formulaSheet: [
    ['McCabe Cyclomatic Complexity (single CFG)', 'V(G) = E − N + 2 = P + 1 = R (Regions)'],
    ['McCabe Cyclomatic Complexity (P_c components)', 'V(G) = E − N + 2P_c'],
    ['Boundary Value Analysis (n inputs)', 'Normal = 4n + 1 | Robust = 6n + 1 | Worst-Case = 5^n'],
    ['Decision Table full rules (k binary conditions)', '2^k rules'],
    ['Mutation Score', '(Killed Mutants / Total Non-Equivalent Mutants) × 100%'],
    ['MTBF & Availability', 'MTBF = MTTF + MTTR | Availability = MTTF / (MTTF + MTTR)'],
    ['Function Points (Albrecht)', 'UFP = Σ(Count × Weight) | CAF = 0.65 + 0.01 × ΣF_i | FP = UFP × CAF'],
    ['Basic COCOMO Effort & Time', 'E = a × (KLOC)^b (PM) | D = c × E^d (months) | Staff = E / D'],
    ['Basic COCOMO constants (a, b, c, d)', 'Organic (2.4, 1.05, 2.5, 0.38) | Semi-Detached (3.0, 1.12, 2.5, 0.35) | Embedded (3.6, 1.20, 2.5, 0.32)'],
    ['Team communication channels (Brooks’s Law)', 'n(n − 1) / 2'],
    ['PERT Expected Time, SD & Variance', 't_e = (O + 4M + P) / 6 | σ = (P − O) / 6 | σ^2 = ((P − O) / 6)^2'],
    ['CPM Slack (Float)', 'Slack = LS − ES = LF − EF (Critical Path has Slack = 0)'],
    ['Risk Exposure', 'RE = Probability (P) × Cost/Impact (C)']
  ],
  exam: {
    focus: [
      'Direct MCQs on Verification vs Validation, Fagan Inspection vs Walkthrough, V-Model mapping, and Stubs (Top-Down) vs Drivers (Bottom-Up).',
      'Numericals on McCabe’s Cyclomatic Complexity (E − N + 2, P + 1, Regions) and Statement vs Branch vs Path coverage counts.',
      'Black-box BVA test case counts (4n + 1 normal, 6n + 1 robust), Equivalence Partitioning classes, and Decision Table rule counts (2^k).',
      'Distinguishing Alpha vs Beta, Regression, Smoke vs Sanity, and Load vs Stress testing.',
      'Classifying Corrective, Adaptive, Perfective (~50%), and Preventive maintenance plus MTBF and Availability numericals.',
      'Function Point calculations (UFP, CAF in [0.65, 1.35], FP) and Basic COCOMO modes, constants, and Effort/Time/Staff formulas.',
      'PERT expected time (O + 4M + P)/6, CPM Critical Path (longest path, zero slack), Risk Exposure (P × Impact), and ISO 9001 vs SEI CMM 5 maturity levels.'
    ],
    note: 'No official STET/TRE PYQ texts are included because verified papers with official keys are not in the repository; all 38 practice items below are AI-generated (labelled).'
  },
  sources: [
    { label: 'Roger S. Pressman & Bruce R. Maxim, Software Engineering: A Practitioner’s Approach, 8th ed. (Chapters 17–26)' },
    { label: 'Ian Sommerville, Software Engineering, 10th ed. (Chapters 8, 9, 22–26)' },
    { label: 'Rajib Mall, Fundamentals of Software Engineering, 5th ed. (Chapters 10–13)' },
    { label: 'Pankaj Jalote, An Integrated Approach to Software Engineering, 3rd ed.' },
    { label: 'Barry W. Boehm, Software Engineering Economics (1981) & COCOMO II (2000)' }
  ],
  practice: [
    { id: 'p1', type: 'mcq', difficulty: 'E', q: 'Which question accurately defines software Verification according to Barry Boehm?', options: ['Are we building the right product?', 'Are we building the product right?', 'Is the product faster than competitors?', 'Will the product sell in the market?'], answer: 1, explain: 'Verification asks "Are we building the product right?" (conformance to specs); Validation asks "Are we building the right product?" (user needs).', label: 'AI-generated practice' },
    { id: 'p2', type: 'mcq', difficulty: 'E', q: 'Which of the following is a static verification technique that does NOT execute source code?', options: ['Unit testing', 'Fagan formal inspection', 'Beta testing', 'Stress testing'], answer: 1, explain: 'Formal inspections, walkthroughs, and reviews are static verification techniques performed without running the code.', label: 'AI-generated practice' },
    { id: 'p3', type: 'mcq', difficulty: 'E', q: 'In Top-Down integration testing, temporary dummy modules written to simulate missing lower-level called modules are called:', options: ['Drivers', 'Stubs', 'Mutants', 'Baselines'], answer: 1, explain: 'Top-Down integration uses Stubs (called dummy modules); Bottom-Up integration uses Drivers (calling dummy modules).', label: 'AI-generated practice' },
    { id: 'p4', type: 'mcq', difficulty: 'E', q: 'Drivers are dummy calling modules primarily required in which integration testing strategy?', options: ['Top-Down integration', 'Bottom-Up integration', 'Big-Bang integration', 'Acceptance testing'], answer: 1, explain: 'Bottom-Up integration tests leaf modules first, requiring Drivers to invoke them with test inputs.', label: 'AI-generated practice' },
    { id: 'p5', type: 'mcq', difficulty: 'M', q: 'Which integration strategy requires BOTH stubs and drivers?', options: ['Big-Bang integration', 'Top-Down integration', 'Bottom-Up integration', 'Sandwich (Hybrid) integration'], answer: 3, explain: 'Sandwich integration tests simultaneously from the top (using stubs) and from the bottom (using drivers), meeting at the middle layer.', label: 'AI-generated practice' },
    { id: 'p6', type: 'mcq', difficulty: 'E', q: 'In the V-Model, Architectural (High-Level) Design directly corresponds to which testing level?', options: ['Unit testing', 'Integration testing', 'System testing', 'Acceptance testing'], answer: 1, explain: 'Module Design → Unit Testing; Architectural/HLD → Integration Testing; System Design → System Testing; Requirements → Acceptance Testing.', label: 'AI-generated practice' },
    { id: 'p7', type: 'mcq', difficulty: 'M', q: 'In a formal Fagan code inspection, who leads the inspection meeting?', options: ['The code author', 'A trained Moderator', 'The customer', 'The database administrator'], answer: 1, explain: 'A Walkthrough is led by the author, whereas a Formal Inspection is always led by an independent trained Moderator.', label: 'AI-generated practice' },
    { id: 'p8', type: 'mcq', difficulty: 'M', q: 'Which statement about white-box coverage criteria is TRUE for reachable code?', options: ['100% statement coverage guarantees 100% branch coverage', '100% branch coverage guarantees 100% statement coverage', '100% statement coverage guarantees 100% path coverage', 'Condition coverage is strictly stronger than path coverage'], answer: 1, explain: 'Executing every branch outcome (True and False) visits every reachable statement, so 100% branch coverage subsumes 100% statement coverage, but not vice versa.', label: 'AI-generated practice' },
    { id: 'p9', type: 'mcq', difficulty: 'E', q: 'A single-component Control Flow Graph has 10 nodes and 13 directed edges. What is its McCabe Cyclomatic Complexity V(G)?', options: ['3', '4', '5', '6'], answer: 2, explain: 'V(G) = E − N + 2 = 13 − 10 + 2 = 5.', label: 'AI-generated practice' },
    { id: 'p10', type: 'mcq', difficulty: 'M', q: 'A CFG has 4 binary predicate nodes (each with out-degree 2). What is its Cyclomatic Complexity V(G)?', options: ['3', '4', '5', '8'], answer: 2, explain: 'Using McCabe’s predicate formula, V(G) = P + 1 = 4 + 1 = 5.', label: 'AI-generated practice' },
    { id: 'p11', type: 'mcq', difficulty: 'H', q: 'What is the Cyclomatic Complexity V(G) of the statement `if (x > 0 && y < 10) { z = 1; } else { z = 2; }`?', options: ['1', '2', '3', '4'], answer: 2, explain: 'The compound condition `(x > 0 && y < 10)` contains 2 atomic binary predicates (`x > 0` and `y < 10`), so P = 2 and V(G) = P + 1 = 3.', label: 'AI-generated practice' },
    { id: 'p12', type: 'mcq', difficulty: 'H', q: 'A disconnected control flow graph representing 2 separate functions has 12 nodes and 14 edges in total. What is V(G)?', options: ['4', '5', '6', '8'], answer: 2, explain: 'For P_c connected components, V(G) = E − N + 2P_c = 14 − 12 + 2(2) = 6.', label: 'AI-generated practice' },
    { id: 'p13', type: 'mcq', difficulty: 'M', q: 'Consider 3 sequential independent `if` statements (with no `else`). How many total execution paths exist, and what is V(G)?', options: ['3 paths; V(G) = 4', '6 paths; V(G) = 3', '8 paths; V(G) = 4', '8 paths; V(G) = 8'], answer: 2, explain: 'Total paths = 2^3 = 8, while Cyclomatic Complexity V(G) = P + 1 = 3 + 1 = 4.', label: 'AI-generated practice' },
    { id: 'p14', type: 'mcq', difficulty: 'E', q: 'Which of the following is a Black-Box (functional) testing technique?', options: ['Basis path testing', 'Branch coverage testing', 'Boundary Value Analysis (BVA)', 'Data-flow def-use testing'], answer: 2, explain: 'Boundary Value Analysis, Equivalence Partitioning, Decision Tables, and Cause-Effect Graphing are black-box techniques derived from specifications.', label: 'AI-generated practice' },
    { id: 'p15', type: 'mcq', difficulty: 'E', q: 'For a program with n = 4 independent bounded input variables, how many test cases are generated by Normal Boundary Value Analysis (BVA)?', options: ['16', '17', '24', '25'], answer: 1, explain: 'Normal BVA generates 4n + 1 = 4(4) + 1 = 17 test cases.', label: 'AI-generated practice' },
    { id: 'p16', type: 'mcq', difficulty: 'M', q: 'For a program with n = 3 independent bounded input variables, how many test cases are generated by Robust Boundary Value Analysis?', options: ['13', '18', '19', '21'], answer: 2, explain: 'Robust BVA adds min−1 and max+1 for each variable, giving 6n + 1 = 6(3) + 1 = 19 test cases.', label: 'AI-generated practice' },
    { id: 'p17', type: 'mcq', difficulty: 'M', q: 'An input field accepts integers from 10 to 50 (inclusive). Using Equivalence Partitioning, how many valid and invalid equivalence classes are formed?', options: ['1 valid, 1 invalid', '1 valid, 2 invalid', '2 valid, 1 invalid', '2 valid, 2 invalid'], answer: 1, explain: 'A single closed range [10, 50] yields 1 valid class (10 ≤ x ≤ 50) and 2 invalid classes (x < 10 and x > 50).', label: 'AI-generated practice' },
    { id: 'p18', type: 'mcq', difficulty: 'M', q: 'A complete (uncompressed) Decision Table with 4 binary input conditions contains how many rules?', options: ['8', '12', '16', '32'], answer: 2, explain: 'For k binary conditions, a complete decision table has 2^k = 2^4 = 16 rules.', label: 'AI-generated practice' },
    { id: 'p19', type: 'mcq', difficulty: 'E', q: 'Beta testing is conducted:', options: ['By developers at the developer’s site', 'By real end-users at customer sites without developer supervision', 'Only during unit testing', 'Strictly using white-box statement coverage'], answer: 1, explain: 'Alpha testing happens at the developer’s site; Beta testing happens at customer sites by real end-users in a live environment.', label: 'AI-generated practice' },
    { id: 'p20', type: 'mcq', difficulty: 'E', q: 'Re-running previously passed test cases after a bug fix or feature update to confirm unchanged features still work is called:', options: ['Smoke testing', 'Mutation testing', 'Regression testing', 'Usability testing'], answer: 2, explain: 'Regression testing verifies that recent code modifications have not broken existing functionality.', label: 'AI-generated practice' },
    { id: 'p21', type: 'mcq', difficulty: 'M', q: 'Which statement accurately contrasts Smoke testing and Sanity testing?', options: ['Smoke is narrow and deep; Sanity is wide and shallow', 'Smoke is wide and shallow (build verification); Sanity is narrow and deep (specific fix check)', 'Both are white-box code coverage metrics', 'Sanity testing is only performed on unstable initial builds'], answer: 1, explain: 'Smoke testing (BVT) performs a wide, shallow health check on a new build; Sanity testing performs a narrow, deep check of a specific fix on a stable build.', label: 'AI-generated practice' },
    { id: 'p22', type: 'mcq', difficulty: 'M', q: 'Testing a web server well BEYOND its rated capacity to find its breaking point and verify graceful recovery is known as:', options: ['Load testing', 'Stress testing', 'Alpha testing', 'Sanity testing'], answer: 1, explain: 'Load testing checks expected normal/peak loads; Stress testing pushes beyond capacity to locate the breaking point.', label: 'AI-generated practice' },
    { id: 'p23', type: 'mcq', difficulty: 'H', q: 'What is the primary purpose of Mutation Testing?', options: ['To measure network throughput under heavy load', 'To evaluate the fault-detecting quality of an existing test suite by seeding artificial bugs', 'To estimate software cost in person-months', 'To verify ISO 9001 process compliance'], answer: 1, explain: 'Mutation testing introduces small artificial faults (mutants) and computes the Mutation Score (% of mutants killed) to judge the adequacy of the test suite itself.', label: 'AI-generated practice' },
    { id: 'p24', type: 'mcq', difficulty: 'E', q: 'Modifying a payroll application to comply with new government GST/income-tax slabs or a new operating system is an example of:', options: ['Corrective maintenance', 'Adaptive maintenance', 'Perfective maintenance', 'Preventive maintenance'], answer: 1, explain: 'Adaptive maintenance modifies software to operate in a changed external environment (OS, hardware, or legal/regulatory rules).', label: 'AI-generated practice' },
    { id: 'p25', type: 'mcq', difficulty: 'E', q: 'Which category of software maintenance historically accounts for the LARGEST share (~50%) of total maintenance cost?', options: ['Corrective maintenance', 'Adaptive maintenance', 'Perfective maintenance', 'Preventive maintenance'], answer: 2, explain: 'Perfective maintenance (adding new user features and performance enhancements) consumes roughly 50% of total maintenance effort.', label: 'AI-generated practice' },
    { id: 'p26', type: 'mcq', difficulty: 'M', q: 'A server has MTTF = 995 hours and MTTR = 5 hours. What are its MTBF and Availability?', options: ['MTBF = 990 h, Availability = 99.0%', 'MTBF = 1000 h, Availability = 99.5%', 'MTBF = 1000 h, Availability = 95.0%', 'MTBF = 995 h, Availability = 99.5%'], answer: 1, explain: 'MTBF = MTTF + MTTR = 995 + 5 = 1000 hours; Availability = MTTF / MTBF = 995 / 1000 = 99.5%.', label: 'AI-generated practice' },
    { id: 'p27', type: 'mcq', difficulty: 'M', q: 'In Software Configuration Management (SCM), a formally reviewed, approved, and frozen version of software artefacts that can only be changed through a Change Control Board (CCB) is called a:', options: ['Mutant', 'Stub', 'Baseline', 'Milestone'], answer: 2, explain: 'A Baseline is a formally approved reference point in SCM protected by formal change control (CCB).', label: 'AI-generated practice' },
    { id: 'p28', type: 'mcq', difficulty: 'E', q: 'Which software size metric is completely independent of the programming language and can be estimated directly from the SRS?', options: ['Lines of Code (LOC)', 'KLOC', 'Function Points (FP)', 'Cyclomatic Complexity'], answer: 2, explain: 'Albrecht’s Function Points measure user-visible functionality from the SRS independently of the implementation language.', label: 'AI-generated practice' },
    { id: 'p29', type: 'mcq', difficulty: 'M', q: 'In Function Point Analysis, what is the valid range of the Complexity Adjustment Factor (CAF = 0.65 + 0.01 × ΣF_i)?', options: ['0.00 to 1.00', '0.50 to 1.50', '0.65 to 1.35', '0.70 to 1.40'], answer: 2, explain: 'Since there are 14 factors each rated 0 to 5, ΣF_i ranges from 0 to 70, making CAF range from 0.65 to 0.65 + 0.70 = 1.35.', label: 'AI-generated practice' },
    { id: 'p30', type: 'mcq', difficulty: 'H', q: 'A project has Unadjusted Function Points (UFP) = 120 and sum of 14 complexity factors ΣF_i = 45. What is its final Function Point count (FP)?', options: ['120', '126', '132', '145'], answer: 2, explain: 'CAF = 0.65 + 0.01 × 45 = 1.10; FP = UFP × CAF = 120 × 1.10 = 132.', label: 'AI-generated practice' },
    { id: 'p31', type: 'mcq', difficulty: 'E', q: 'In Boehm’s Basic COCOMO model, which project mode describes a small experienced team building a familiar system with flexible requirements?', options: ['Organic', 'Semi-Detached', 'Embedded', 'Agile'], answer: 0, explain: 'Organic mode covers small, experienced teams working on familiar applications with flexible requirements (a = 2.4, b = 1.05).', label: 'AI-generated practice' },
    { id: 'p32', type: 'mcq', difficulty: 'M', q: 'In Basic COCOMO, what are the exact Effort constants (a, b) for an Embedded project?', options: ['a = 2.4, b = 1.05', 'a = 3.0, b = 1.12', 'a = 3.6, b = 1.20', 'a = 2.5, b = 0.32'], answer: 2, explain: 'Basic COCOMO Effort constants: Organic (2.4, 1.05), Semi-Detached (3.0, 1.12), Embedded (3.6, 1.20).', label: 'AI-generated practice' },
    { id: 'p33', type: 'mcq', difficulty: 'M', q: 'If a project’s Basic COCOMO Effort is 120 Person-Months and Development Time is 15 months, what is the Average Staff Size?', options: ['6 persons', '8 persons', '10 persons', '15 persons'], answer: 1, explain: 'Average Staff Size = Effort / Development Time = 120 / 15 = 8 persons.', label: 'AI-generated practice' },
    { id: 'p34', type: 'mcq', difficulty: 'M', q: 'In PERT, an activity has Optimistic time O = 2 days, Most Likely time M = 5 days, and Pessimistic time P = 14 days. What are its expected time t_e and variance σ^2?', options: ['t_e = 6 days, σ^2 = 4', 't_e = 7 days, σ^2 = 2', 't_e = 6 days, σ^2 = 2', 't_e = 5 days, σ^2 = 4'], answer: 0, explain: 't_e = (2 + 4×5 + 14)/6 = 36/6 = 6 days; σ = (14 − 2)/6 = 2 days; variance σ^2 = 2^2 = 4.', label: 'AI-generated practice' },
    { id: 'p35', type: 'mcq', difficulty: 'E', q: 'In a CPM project network, the Critical Path is ALWAYS the:', options: ['Shortest path from Start to Finish', 'Path with the fewest number of activities', 'Longest duration path from Start to Finish, with zero slack', 'Path with the highest slack'], answer: 2, explain: 'The Critical Path is the longest path through the network; every activity on it has Slack = 0 and directly governs minimum project duration.', label: 'AI-generated practice' },
    { id: 'p36', type: 'mcq', difficulty: 'H', q: 'An activity in a CPM network has ES = 7, duration = 3, and LF = 14. What are its LS and Slack?', options: ['LS = 10, Slack = 3', 'LS = 11, Slack = 4', 'LS = 11, Slack = 3', 'LS = 10, Slack = 4'], answer: 1, explain: 'LS = LF − duration = 14 − 3 = 11; Slack = LS − ES = 11 − 7 = 4 days (also EF = 10, LF − EF = 14 − 10 = 4).', label: 'AI-generated practice' },
    { id: 'p37', type: 'mcq', difficulty: 'M', q: 'A technical risk has a 25% probability of occurring and would cost ₹4,00,000 if it occurs. What is its Risk Exposure (RE)?', options: ['₹50,000', '₹1,00,000', '₹1,60,000', '₹4,00,000'], answer: 1, explain: 'Risk Exposure = Probability × Impact = 0.25 × ₹4,00,000 = ₹1,00,000.', label: 'AI-generated practice' },
    { id: 'p38', type: 'mcq', difficulty: 'E', q: 'Which is the correct ascending order of the 5 SEI CMM Maturity Levels (Level 1 to Level 5)?', options: ['Initial, Defined, Repeatable, Managed, Optimizing', 'Initial, Repeatable, Defined, Managed, Optimizing', 'Repeatable, Initial, Defined, Optimizing, Managed', 'Initial, Managed, Optimizing, Defined, Repeatable'], answer: 1, explain: 'Classic SEI CMM levels (I-R-D-M-O): 1 Initial, 2 Repeatable, 3 Defined, 4 Managed, 5 Optimizing (CMMI renames L2 to Managed and L4 to Quantitatively Managed).', label: 'AI-generated practice' }
  ],
  flashcards: [
    { q: 'Verification vs Validation (Boehm’s two questions)?', a: 'Verification = "Are we building the product right?" (static); Validation = "Are we building the right product?" (dynamic).' },
    { q: 'Who leads a Walkthrough vs a Formal Fagan Inspection?', a: 'Walkthrough = led by the Author; Formal Inspection = led by an independent trained Moderator.' },
    { q: 'Stubs vs Drivers in Integration Testing?', a: 'Stubs = called dummy modules used in Top-Down integration; Drivers = calling dummy modules used in Bottom-Up integration (Sandwich uses both).' },
    { q: 'Does 100% Statement coverage imply 100% Branch coverage?', a: 'No! 100% Branch coverage implies 100% Statement coverage (for reachable code), not the reverse.' },
    { q: 'Three equivalent formulas for McCabe’s Cyclomatic Complexity V(G)?', a: 'V(G) = E − N + 2 = P + 1 = R (Regions). For P_c components: E − N + 2P_c.' },
    { q: 'How are compound `&&` and `||` handled in V(G) = P + 1?', a: 'Each atomic boolean sub-condition counts as a separate binary predicate (e.g., `if (a && b)` adds +2 to P).' },
    { q: 'Normal vs Robust Boundary Value Analysis (BVA) test counts for n inputs?', a: 'Normal BVA = 4n + 1; Robust BVA = 6n + 1 (Worst-case = 5^n).' },
    { q: 'Full rules in a Decision Table with k binary conditions?', a: '2^k rules (before don’t-care `-` compression).' },
    { q: 'Alpha testing vs Beta testing?', a: 'Alpha = developer’s site, internal/supervised, white + black box; Beta = customer’s site, real end-users, strictly black box.' },
    { q: 'Smoke testing vs Sanity testing?', a: 'Smoke = wide & shallow Build Verification Test on a new build; Sanity = narrow & deep check of a specific fix on a stable build.' },
    { q: 'Four types of software maintenance and which is largest?', a: 'Corrective (~20%), Adaptive (~25%), Perfective (~50% — largest!), Preventive (~5%).' },
    { q: 'Formulas for MTBF and Availability?', a: 'MTBF = MTTF + MTTR; Availability = MTTF / (MTTF + MTTR) = MTTF / MTBF.' },
    { q: 'Albrecht Function Point formulas and CAF range?', a: 'UFP = Σ(Count × Weight); CAF = 0.65 + 0.01 × ΣF_i (range 0.65 to 1.35); FP = UFP × CAF.' },
    { q: 'Basic COCOMO constants (a, b, c, d) for Organic, Semi-Detached, Embedded?', a: 'Organic (2.4, 1.05, 2.5, 0.38); Semi-Detached (3.0, 1.12, 2.5, 0.35); Embedded (3.6, 1.20, 2.5, 0.32).' },
    { q: 'PERT expected time, standard deviation, and variance formulas?', a: 't_e = (O + 4M + P) / 6; σ = (P − O) / 6; Variance = ((P − O) / 6)^2.' },
    { q: 'What is the Critical Path in CPM and what is its Slack?', a: 'The LONGEST duration path from Start to Finish; every critical activity has Slack = LS − ES = 0.' },
    { q: 'Risk Exposure formula and meaning of RMMM?', a: 'RE = Probability × Impact; RMMM = Risk Mitigation, Monitoring, and Management.' },
    { q: 'ISO 9001 vs SEI CMM/CMMI 5 maturity levels?', a: 'ISO 9001 = binary process (QMS) certification for any industry; SEI CMM = 5 software maturity levels: 1 Initial, 2 Repeatable (CMMI: Managed), 3 Defined, 4 Managed (CMMI: Quantitatively Managed), 5 Optimizing.' }
  ]
};

// Attach practice by stable question number, before registering the lesson.
var lastQuestion = [7,13,18,23,27,30,33,36,38];
lesson.practice.forEach(function (q) {
  var n = Number(q.id.slice(1));
  var topic = lastQuestion.findIndex(function (end) { return n <= end; });
  if (topic >= 0) q.topicId = lesson.topics[topic].id;
});

lesson.topics[2].blocks.push({
  "t": "example",
  "title": "Exam portal · Find the missing boundary test",
  "level": 2,
  "problem": "An eligibility form accepts whole-number marks from 40 through 100 inclusive. A programmer accidentally uses marks > 40. How can a test expose it?",
  "steps": [
    "Split the input domain into below 40, 40 through 100, and above 100.",
    "Representatives 20, 70 and 110 exercise all three partitions, yet all produce the expected result even with the bug.",
    "Probe both sides of each edge. Try 39, 40, 41, 99, 100 and 101. The correct outputs are reject, accept, accept, accept, accept and reject."
  ],
  "answer": "40 reveals the defect because the implementation rejects a valid endpoint."
}, {
  "t": "hinglish",
  "text": "Range ke beech ka value pass ho sakta hai. Exact boundary par > aur >= ka farq dikhega."
});
lesson.practice.push(Object.assign({ topicId: lesson.topics[2].id }, {
  "id": "portal-12",
  "type": "mcq",
  "difficulty": "M",
  "label": "AI-generated practice",
  "q": "If the upper check is accidentally changed from marks <= 100 to marks < 100, which single input exposes that change?",
  "options": [
    "99",
    "101",
    "40",
    "100"
  ],
  "answer": 3,
  "explain": "Only 100 changes from accepted to rejected. Both versions reject 101 and accept 99."
}));
lesson.flashcards.push({
  "q": "Why can one representative per class miss a boundary bug?",
  "a": "A comparison error may affect only the endpoint while the interior behaves correctly."
});

lesson.topics[7].blocks.push({
  "t": "example",
  "title": "Exam portal · Schedule a mock-test release",
  "level": 2,
  "problem": "Question review A takes 3 days. After A, translation B takes 4 days and portal setup C takes 2 days in parallel. Final verification D takes 1 day and needs both. When can the team finish?",
  "steps": [
    "Start at day 0. A ends at day 3. B and C can now start together.",
    "B finishes at day 7 and C at day 5. D starts at the later finish, max(7, 5) = 7.",
    "Add one day for D. The path A–B–D takes 8 days. A–C–D takes 6, leaving C two days of total float."
  ],
  "answer": "The earliest finish is day 8. Translation lies on the critical path."
}, {
  "t": "hinglish",
  "text": "Parallel kaam ke durations ko add mat karo. Dono ke khatam hone ka wait hai, isliye bada finish time lo."
});
lesson.practice.push(Object.assign({ topicId: lesson.topics[7].id }, {
  "id": "portal-17",
  "type": "mcq",
  "difficulty": "M",
  "label": "AI-generated practice",
  "q": "Suppose C takes 5 days instead of 2. All other durations are unchanged. What is the new project duration?",
  "options": [
    "8 days",
    "9 days",
    "10 days",
    "13 days"
  ],
  "answer": 1,
  "explain": "A–C–D now takes 3 + 5 + 1 = 9 days. It overtakes A–B–D, which still takes 8 days."
}));
lesson.flashcards.push({
  "q": "At a finish-to-start merge with no lag, how do you find earliest start?",
  "a": "Use the latest earliest-finish time among the immediate predecessors."
});
BEA.reg.lesson(lesson);
})();
