/* FULL CHAPTER — Software Engineering: SDLC Process Models, Requirements, UML and Software Design.
   Covers syllabus chapters SE.1 (Software process: characteristics, software crisis, SDLC phases,
   classical process models, Agile/Scrum/XP), SE.2 (Requirements and system analysis: feasibility study,
   requirements engineering, SRS IEEE 830, DFDs, Data Dictionary, Decision Tables and Decision Trees,
   UML diagrams) and SE.3 (Design: modularity, coupling, cohesion, function-oriented vs object-oriented
   design, structure charts, SOLID overview, exam facts and traps) for Bihar STET Paper II and BPSC TRE CS.
   Written for Bihar Exam Academy 2027 (original explanations).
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

/* SVG 1: Classical SDLC Models — Waterfall vs V-Model vs Boehm's Spiral 4 Quadrants */
var sdlcSvg = (function () {
  var o = '<svg viewBox="0 0 700 280" role="img" aria-label="Comparison of three classical SDLC process models: Waterfall linear cascade on the left, V-Model pairing Verification phases with Validation testing in the center, and Boehm Spiral four quadrants with risk analysis on the right." style="' + S + ';max-width:700px;width:100%">';
  // Panel 1: Waterfall
  o += rect(8, 12, 200, 256, 'var(--surface)', 8);
  o += t(108, 34, 'Waterfall (Linear)', { anchor: 'middle', size: 13, bold: true });
  var wf = ['1. Requirements', '2. Design', '3. Coding', '4. Testing', '5. Maintenance'];
  wf.forEach(function (label, i) {
    var x = 22 + i * 11, y = 48 + i * 42;
    o += rect(x, y, 128, 28, i === 0 ? HI : DIM, 5);
    o += t(x + 64, y + 18, label, { anchor: 'middle', size: 11, bold: i === 0 });
    if (i < 4) o += arrow(x + 64, y + 28, x + 75, y + 42, ACC);
  });

  // Panel 2: V-Model
  o += rect(220, 12, 224, 256, 'var(--surface)', 8);
  o += t(332, 34, 'V-Model (Verify ↔ Validate)', { anchor: 'middle', size: 13, bold: true });
  o += t(268, 52, 'Verification', { anchor: 'middle', size: 10, bold: true, fill: ACC });
  o += t(396, 52, 'Validation', { anchor: 'middle', size: 10, bold: true, fill: ACC });
  var vl = ['Req. Analysis', 'System Design', 'Module Design'];
  var vr = ['Acceptance Test', 'System Test', 'Unit Test'];
  vl.forEach(function (lbl, i) {
    var y = 64 + i * 50;
    var lx = 230 + i * 12, rx = 352 - i * 12;
    o += rect(lx, y, 82, 28, HI, 5) + t(lx + 41, y + 18, lbl, { anchor: 'middle', size: 10 });
    o += rect(rx, y, 82, 28, OK, 5) + t(rx + 41, y + 18, vr[i], { anchor: 'middle', size: 10 });
    o += line(lx + 82, y + 14, rx, y + 14, 'var(--ink2)', 1.2, true);
  });
  o += rect(294, 218, 76, 30, DIM, 6, ACC) + t(332, 237, 'Coding', { anchor: 'middle', size: 11, bold: true });
  o += arrow(295, 192, 316, 218, ACC) + arrow(348, 218, 369, 192, ACC);

  // Panel 3: Spiral 4 Quadrants
  o += rect(456, 12, 236, 256, 'var(--surface)', 8);
  o += t(574, 34, 'Boehm Spiral (Risk-Driven)', { anchor: 'middle', size: 13, bold: true });
  var cx = 574, cy = 154;
  o += line(472, cy, 676, cy, 'var(--line)', 1.4) + line(cx, 54, cx, 254, 'var(--line)', 1.4);
  o += t(520, 72, 'Q1: Objectives', { anchor: 'middle', size: 10, bold: true });
  o += t(520, 86, '& Constraints', { anchor: 'middle', size: 9, fill: 'var(--ink2)' });
  o += t(628, 72, 'Q2: Risk Analysis', { anchor: 'middle', size: 10, bold: true, fill: ACC });
  o += t(628, 86, '& Prototyping', { anchor: 'middle', size: 9, fill: 'var(--ink2)' });
  o += t(628, 232, 'Q3: Engineering', { anchor: 'middle', size: 10, bold: true });
  o += t(628, 246, '& Testing', { anchor: 'middle', size: 9, fill: 'var(--ink2)' });
  o += t(520, 232, 'Q4: Customer', { anchor: 'middle', size: 10, bold: true });
  o += t(520, 246, 'Eval &amp; Next Plan', { anchor: 'middle', size: 9, fill: 'var(--ink2)' });
  o += '<path d="M574,154 C574,136 594,136 594,154 C594,178 548,180 548,154 C548,118 616,116 616,154 C616,200 526,202 526,154 C526,98 638,98 638,154" fill="none" stroke="' + ACC + '" stroke-width="2"/>';
  o += circ(574, 154, 4, ACC, ACC);
  o += t(574, 262, 'Radius = Cost | Angle = Progress', { anchor: 'middle', size: 9, fill: 'var(--ink2)' });
  return o + '</svg>';
})();

/* SVG 2: Scrum Sprint Loop */
var scrumSvg = (function () {
  var o = '<svg viewBox="0 0 680 230" role="img" aria-label="Scrum framework workflow showing Product Backlog prioritized by Product Owner, Sprint Planning into Sprint Backlog, a 1 to 4 week Sprint with a 15-minute Daily Stand-up loop, producing a Potentially Shippable Increment followed by Sprint Review and Retrospective." style="' + S + ';max-width:680px;width:100%">';
  o += rect(14, 70, 118, 84, HI, 8) + t(73, 102, 'Product', { anchor: 'middle', size: 12, bold: true }) + t(73, 118, 'Backlog', { anchor: 'middle', size: 12, bold: true }) + t(73, 138, '(Product Owner)', { anchor: 'middle', size: 10, fill: 'var(--ink2)' });
  o += arrow(132, 112, 162, 112, ACC);
  o += rect(164, 70, 116, 84, DIM, 8) + t(222, 102, 'Sprint', { anchor: 'middle', size: 12, bold: true }) + t(222, 118, 'Backlog', { anchor: 'middle', size: 12, bold: true }) + t(222, 138, '(Sprint Planning)', { anchor: 'middle', size: 10, fill: 'var(--ink2)' });
  o += arrow(280, 112, 316, 112, ACC);

  // Sprint Circle
  o += circ(382, 120, 62, 'var(--surface)', ACC);
  o += '<path d="M382,58 A62,62 0 1,1 324,142" fill="none" stroke="' + ACC + '" stroke-width="2.6"/>';
  o += head(328, 150, 322, 138, ACC);
  o += t(382, 112, 'SPRINT', { anchor: 'middle', size: 14, bold: true, fill: ACC });
  o += t(382, 130, '1–4 Weeks', { anchor: 'middle', size: 11, bold: true });
  o += t(382, 146, '(Dev Team)', { anchor: 'middle', size: 10, fill: 'var(--ink2)' });

  // Daily Stand-up mini loop
  o += circ(382, 34, 24, OK, 'var(--ink2)');
  o += t(382, 31, 'Daily', { anchor: 'middle', size: 9, bold: true }) + t(382, 43, '15 min', { anchor: 'middle', size: 9 });

  o += arrow(444, 120, 484, 120, ACC);
  o += rect(486, 70, 178, 84, OK, 8) + t(575, 98, 'Working Increment', { anchor: 'middle', size: 12, bold: true }) + t(575, 118, 'Sprint Review (Product)', { anchor: 'middle', size: 10 }) + t(575, 136, 'Retrospective (Process)', { anchor: 'middle', size: 10, fill: 'var(--ink2)' });

  // Feedback arrow back to Product Backlog
  o += '<path d="M575,154 L575,202 L73,202 L73,154" fill="none" stroke="var(--ink2)" stroke-width="1.5" stroke-dasharray="5 4"/>';
  o += head(73, 166, 73, 154, 'var(--ink2)');
  o += t(324, 196, 'Feedback &amp; Backlog Refinement (facilitated by Scrum Master)', { anchor: 'middle', size: 10, fill: 'var(--ink2)' });
  return o + '</svg>';
})();

/* SVG 3: DFD Symbols + Level-0 Context Diagram */
var dfdSvg = (function () {
  var o = '<svg viewBox="0 0 680 265" role="img" aria-label="Top row shows the four standard DFD symbols: rectangle for External Entity, circle for Process, open-ended rectangle for Data Store, and arrow for Data Flow. Bottom panel shows a Level-0 Context Diagram for a Library Management System with one central process 0 and two external entities, Student and Librarian, with no data stores." style="' + S + ';max-width:680px;width:100%">';
  // Top bar: 4 symbols
  o += rect(10, 10, 660, 88, 'var(--surface)', 8);
  o += t(340, 28, 'Four Standard DFD Symbols (Yourdon / DeMarco Notation)', { anchor: 'middle', size: 12, bold: true });
  // 1. External Entity
  o += rect(34, 42, 110, 34, HI, 2, 'var(--ink2)') + t(89, 63, 'External Entity', { anchor: 'middle', size: 11, bold: true });
  o += t(89, 90, 'Source / Sink', { anchor: 'middle', size: 9, fill: 'var(--ink2)' });
  // 2. Process
  o += circ(240, 59, 20, OK, ACC) + t(240, 63, 'P1', { anchor: 'middle', size: 11, bold: true });
  o += t(240, 90, 'Process (Bubble)', { anchor: 'middle', size: 9, fill: 'var(--ink2)' });
  // 3. Data Store
  o += line(332, 44, 444, 44, 'var(--ink2)', 1.8) + line(332, 74, 444, 74, 'var(--ink2)', 1.8);
  o += t(388, 63, 'D1 | Data Store', { anchor: 'middle', size: 11, bold: true });
  o += t(388, 90, 'Open Parallel Lines', { anchor: 'middle', size: 9, fill: 'var(--ink2)' });
  // 4. Data Flow
  o += arrow(498, 59, 634, 59, ACC) + t(566, 51, 'Data Flow', { anchor: 'middle', size: 11, bold: true });
  o += t(566, 90, 'Named Packet / Arrow', { anchor: 'middle', size: 9, fill: 'var(--ink2)' });

  // Bottom panel: Level-0 Context Diagram
  o += rect(10, 110, 660, 146, 'var(--surface)', 8);
  o += t(340, 130, 'Level-0 Context Diagram: Library Management System (Exactly 1 Process, 0 Data Stores)', { anchor: 'middle', size: 12, bold: true });
  o += rect(36, 166, 116, 46, HI, 3, 'var(--ink2)') + t(94, 194, 'Student', { anchor: 'middle', size: 12, bold: true });
  o += circ(340, 189, 44, OK, ACC) + t(340, 181, '0', { anchor: 'middle', size: 12, bold: true, fill: ACC }) + t(340, 197, 'Library', { anchor: 'middle', size: 11, bold: true }) + t(340, 211, 'System', { anchor: 'middle', size: 11, bold: true });
  o += rect(528, 166, 116, 46, HI, 3, 'var(--ink2)') + t(586, 194, 'Librarian', { anchor: 'middle', size: 12, bold: true });

  o += arrow(152, 178, 295, 178, ACC) + t(224, 171, 'Book Request', { anchor: 'middle', size: 10 });
  o += arrow(295, 200, 152, 200, 'var(--ink2)') + t(224, 216, 'Issue Slip / Fine', { anchor: 'middle', size: 10 });
  o += arrow(528, 178, 385, 178, ACC) + t(456, 171, 'Catalogue Update', { anchor: 'middle', size: 10 });
  o += arrow(385, 200, 528, 200, 'var(--ink2)') + t(456, 216, 'Overdue Report', { anchor: 'middle', size: 10 });
  return o + '</svg>';
})();

/* SVG 4: UML Use-Case & Class Relationships */
var umlSvg = (function () {
  var o = '<svg viewBox="0 0 680 260" role="img" aria-label="Left panel shows UML Use Case relationships: Checkout includes Authenticate Payment as a mandatory dashed arrow and Apply Coupon extends Checkout as an optional dashed arrow pointing back to the base use case. Right panel shows UML Class relationships: Association, Aggregation with hollow diamond, Composition with filled diamond, and Generalization with hollow triangle." style="' + S + ';max-width:680px;width:100%">';
  // Left: Use Case
  o += rect(10, 10, 326, 240, 'var(--surface)', 8);
  o += t(173, 30, 'Use Case: «include» vs «extend»', { anchor: 'middle', size: 12, bold: true });
  // Actor stick figure
  o += circ(40, 108, 10, 'var(--surface)', 'var(--ink2)');
  o += line(40, 118, 40, 148) + line(26, 128, 54, 128) + line(40, 148, 28, 168) + line(40, 148, 52, 168);
  o += t(40, 184, 'Buyer', { anchor: 'middle', size: 10, bold: true });
  // System boundary
  o += rect(74, 44, 250, 194, DIM, 6);
  o += t(199, 60, 'E-Commerce System', { anchor: 'middle', size: 10, fill: 'var(--ink2)' });
  // Base Use Case
  o += '<ellipse cx="144" cy="134" rx="54" ry="22" fill="' + HI + '" stroke="' + ACC + '" stroke-width="1.6"/>';
  o += t(144, 138, 'Checkout', { anchor: 'middle', size: 11, bold: true });
  o += line(52, 130, 90, 134);
  // Included Use Case
  o += '<ellipse cx="262" cy="92" rx="52" ry="18" fill="' + OK + '" stroke="var(--ink2)" stroke-width="1.4"/>';
  o += t(262, 96, 'Authenticate', { anchor: 'middle', size: 10, bold: true });
  o += arrow(186, 120, 218, 102, ACC, true);
  o += t(228, 124, '«include»', { anchor: 'middle', size: 9, bold: true, fill: ACC });
  o += t(228, 135, '(mandatory)', { anchor: 'middle', size: 8, fill: 'var(--ink2)' });
  // Extending Use Case
  o += '<ellipse cx="262" cy="194" rx="52" ry="18" fill="var(--surface)" stroke="var(--ink2)" stroke-width="1.4"/>';
  o += t(262, 198, 'Apply Coupon', { anchor: 'middle', size: 10, bold: true });
  o += arrow(228, 180, 178, 152, 'var(--ink2)', true);
  o += t(240, 164, '«extend»', { anchor: 'middle', size: 9, bold: true });
  o += t(240, 174, '(optional)', { anchor: 'middle', size: 8, fill: 'var(--ink2)' });

  // Right: Class Relationships
  o += rect(348, 10, 322, 240, 'var(--surface)', 8);
  o += t(509, 30, 'UML Class Diagram Relationships', { anchor: 'middle', size: 12, bold: true });
  var rows = [
    ['Department', 'Professor', 'Aggregation (weak has-a)', 62, 'hollow-diamond'],
    ['House', 'Room', 'Composition (strong part-of)', 118, 'filled-diamond'],
    ['Vehicle', 'Car', 'Generalization (is-a)', 174, 'triangle'],
    ['Student', 'Course', 'Association (uses / enrols)', 222, 'plain']
  ];
  rows.forEach(function (r) {
    var y = r[3];
    o += rect(362, y - 14, 86, 26, HI, 4) + t(405, y + 3, r[0], { anchor: 'middle', size: 10, bold: true });
    o += rect(574, y - 14, 82, 26, OK, 4) + t(615, y + 3, r[1], { anchor: 'middle', size: 10, bold: true });
    o += line(448, y, 574, y, 'var(--ink2)', 1.5);
    if (r[4] === 'hollow-diamond') {
      o += '<polygon points="448,' + y + ' 457,' + (y - 6) + ' 466,' + y + ' 457,' + (y + 6) + '" fill="var(--surface)" stroke="' + ACC + '" stroke-width="1.6"/>';
    } else if (r[4] === 'filled-diamond') {
      o += '<polygon points="448,' + y + ' 457,' + (y - 6) + ' 466,' + y + ' 457,' + (y + 6) + '" fill="' + ACC + '" stroke="' + ACC + '" stroke-width="1.6"/>';
    } else if (r[4] === 'triangle') {
      o += '<polygon points="448,' + y + ' 460,' + (y - 6) + ' 460,' + (y + 6) + '" fill="var(--surface)" stroke="' + ACC + '" stroke-width="1.6"/>';
    }
    o += t(514, y - 8, r[2], { anchor: 'middle', size: 9, fill: 'var(--ink2)' });
  });
  return o + '</svg>';
})();

/* SVG 5: Cohesion & Coupling Quality Ladders */
var cohesionCouplingSvg = (function () {
  var o = '<svg viewBox="0 0 680 300" role="img" aria-label="Two side-by-side software design quality ladders. Left ladder ranks the 7 Cohesion levels from best at top (Functional, Sequential, Communicational, Procedural, Temporal, Logical) to worst at bottom (Coincidental). Right ladder ranks the 6 Coupling levels from best at top (Data, Stamp, Control, External, Common) to worst at bottom (Content)." style="' + S + ';max-width:680px;width:100%">';
  // Cohesion Ladder (Left)
  o += rect(10, 10, 322, 280, 'var(--surface)', 8);
  o += t(171, 30, 'Cohesion Ladder (Higher = Better)', { anchor: 'middle', size: 12, bold: true });
  var coh = [
    ['1. Functional (Best)', 'One clear single task', OK],
    ['2. Sequential', 'Output of A = Input of B', OK],
    ['3. Communicational', 'Same input/output data', HI],
    ['4. Procedural', 'Specific execution order', HI],
    ['5. Temporal', 'Same time (e.g. startup)', DIM],
    ['6. Logical', 'Same category via flag', DIM],
    ['7. Coincidental (Worst)', 'Random unrelated code', DIM]
  ];
  coh.forEach(function (c, i) {
    var y = 42 + i * 34;
    o += rect(24, y, 294, 28, c[2], 5);
    o += t(34, y + 18, c[0], { size: 11, bold: i === 0 || i === 6 });
    o += t(310, y + 18, c[1], { anchor: 'end', size: 10, fill: 'var(--ink2)' });
  });

  // Coupling Ladder (Right)
  o += rect(348, 10, 322, 280, 'var(--surface)', 8);
  o += t(509, 30, 'Coupling Ladder (Lower = Better)', { anchor: 'middle', size: 12, bold: true });
  var cup = [
    ['1. Data (Best / Lowest)', 'Pass primitive values only', OK],
    ['2. Stamp', 'Pass whole composite struct', OK],
    ['3. Control', 'Pass control flag to steer', HI],
    ['4. External', 'Shared external format/port', HI],
    ['5. Common', 'Shared global variables', DIM],
    ['6. Content (Worst / Highest)', 'Modify another module internals', DIM]
  ];
  cup.forEach(function (c, i) {
    var y = 46 + i * 39;
    o += rect(362, y, 294, 32, c[2], 5);
    o += t(372, y + 20, c[0], { size: 11, bold: i === 0 || i === 5 });
    o += t(648, y + 20, c[1], { anchor: 'end', size: 10, fill: 'var(--ink2)' });
  });
  return o + '</svg>';
})();

var lesson = {
  id: 'cs-se-process-design',
  title: 'Software Engineering: SDLC Process Models, Requirements, UML and Software Design',
  kind: 'full',
  verifiedNote: 'Concepts, definitions, diagrams and worked examples follow Ian Sommerville (Software Engineering, 10th ed.), Roger S. Pressman & Bruce R. Maxim (Software Engineering: A Practitioner\'s Approach, 8th ed.), Pankaj Jalote (An Integrated Approach to Software Engineering), IEEE Std 830-1998, and OMG UML 2.5 specifications. Practice questions are AI-generated (labelled).',
  intro: {
    about: 'This full chapter covers **Software Process (SE.1)**, **Requirements and System Analysis (SE.2)**, and **Software Design (SE.3)**. You will move from the nature of software and classical/Agile SDLC models to IEEE 830 SRS authoring, Data Flow Diagrams, Decision Tables, UML modeling, and the core design quality metrics of Coupling, Cohesion, Structure Charts, and Object-Oriented Design.',
    why: 'Software Engineering is one of the highest-scoring, most predictable sections in Bihar STET Paper II and BPSC TRE Computer Science. Questions repeatedly test exact distinctions: Spiral vs Waterfall, Scrum roles, SRS qualities, Context DFD rules, Decision Table `2^{n}` rule counts, UML `«include»` vs `«extend»`, Aggregation vs Composition, and the exact rankings of Coupling and Cohesion.',
    outcomes: [
      'Explain software characteristics (including the bathtub curve), the software crisis, and all six phases of the Software Development Life Cycle (SDLC).',
      'Compare Waterfall, Prototyping, Iterative/Incremental, Boehm\'s Spiral, RAD, and V-Model, and pick the best model for any project scenario.',
      'Apply Agile Manifesto values, Scrum roles/artifacts/ceremonies, and Extreme Programming (XP) practices such as TDD and pair programming.',
      'Conduct a five-dimension (TELOS) feasibility study, classify functional vs non-functional requirements, and verify IEEE 830 SRS qualities.',
      'Construct and balance Level-0/1/2 Data Flow Diagrams, write Data Dictionary expressions, and compute rule counts in Decision Tables and Decision Trees.',
      'Distinguish UML structural and behavioural diagrams — especially Use Case (`«include»` vs `«extend»`), Class (Aggregation vs Composition), Sequence, and Activity diagrams.',
      'Rank all six levels of Coupling (Data to Content) and all seven levels of Cohesion (Functional to Coincidental) and contrast Function-Oriented Design with Object-Oriented Design.'
    ],
    prereq: [
      'Basic familiarity with programming constructs (functions, variables, structs/objects, and control flow).',
      'Introductory understanding of Object-Oriented Programming concepts (classes, encapsulation, inheritance, polymorphism).'
    ]
  },

  topics: [
    /* =====================================================================
       TOPIC 1 — Software Characteristics, Software Crisis & 6 SDLC Phases
       ===================================================================== */
    {
      id: 'se-char-sdlc',
      title: '1. Software Characteristics, the Software Crisis and the Six SDLC Phases',
      level: 1,
      blocks: [
        {
          t: 'p',
          text: '**Software** is far more than executable machine code. Formally, software consists of three tightly coupled parts: (1) **computer programs** (instructions that deliver desired features and performance when executed), (2) **data structures** (which enable programs to manipulate information cleanly), and (3) **descriptive documentation** (requirements specifications, design blueprints, test suites, and user manuals in both hard-copy and electronic forms). **Software Engineering**, as defined by IEEE Std 610.12, is *the application of a systematic, disciplined, quantifiable approach to the development, operation, and maintenance of software* — in short, applying engineering discipline to software.'
        },
        {
          t: 'h',
          text: 'Three Defining Characteristics of Software'
        },
        {
          t: 'p',
          text: 'Because software is a **logical** rather than a **physical** system element, it behaves very differently from physical hardware such as a car engine or a bridge. Exam questions frequently test three foundational characteristics popularized by Roger Pressman:'
        },
        {
          t: 'list',
          items: [
            '**Software is developed or engineered; it is not manufactured in the classical sense.** In hardware manufacturing, high costs concentrate in raw materials and factory assembly lines, and defects can be introduced during physical fabrication. In software, duplicating a million copies costs almost nothing; almost the entire cost is concentrated in **engineering (analysis, design, coding, and testing)**. Software projects therefore cannot be managed like factory assembly lines.',
            '**Software does not "wear out" — it deteriorates.** Physical hardware follows the classic **bathtub curve**: a high initial failure rate ("infant mortality" from manufacturing defects), followed by a long flat steady-state period of low random failures, and finally a sharply rising failure rate as parts rust, vibrate, or fatigue ("wear out"). Software has no physical friction, so it never wears out. Its idealized curve drops after initial bugs are fixed and stays flat. However, in real life, every **change request (maintenance)** introduces new side-effect defects, causing sudden failure-rate spikes. Over years of patching, the minimum failure rate slowly creeps upward — this is **software deterioration** (architectural decay), not physical wear-out.',
            '**Although the industry is moving toward component-based assembly, most software continues to be custom-built.** Hardware engineers assemble circuits from standardized off-the-shelf resistors, capacitors, and ICs. While software engineers increasingly reuse libraries, frameworks, and APIs, complex business logic, user workflows, and system integrations still require extensive custom engineering.'
          ]
        },
        {
          t: 'callout',
          kind: 'analogy',
          title: 'Physical Wear-Out vs Software Deterioration',
          text: 'A steel bicycle chain wears out because friction grinds down its links even if you never redesign the bicycle. A banking program could run untouched for fifty years without a single bit rusting. It only degrades when engineers repeatedly bolt on new tax rules, UPI hooks, and compliance patches without refactoring the original architecture.'
        },
        {
          t: 'h',
          text: 'The Software Crisis (1968 NATO Conference)'
        },
        {
          t: 'p',
          text: 'During the late 1960s, hardware speed and memory capacity grew explosively, encouraging organizations to attempt massive, complex software projects (airline reservation systems, operating systems like IBM OS/360, defence command software). Projects routinely ran years late, blew past budgets by 200%–500%, crashed in production, or were abandoned before delivery. At the **1968 NATO Software Engineering Conference** in Garmisch, Germany, computer scientists coined the term **Software Crisis** and formally established Software Engineering as a discipline.'
        },
        {
          t: 'p',
          text: 'Key symptoms of the software crisis included **schedule and budget overruns**, **poor software quality and reliability**, **unmanageable complexity** (spaghetti code with no design documents), and **skyrocketing maintenance costs** (often 60%–70% of total lifecycle cost). Fred Brooks captured a famous lesson from IBM OS/360 in *The Mythical Man-Month* (**Brooks\'s Law**): *adding manpower to a late software project makes it later*, because onboarding new developers and multiplying communication channels (`n(n − 1)/2` links among `n` people) slows the existing team down.'
        },
        {
          t: 'h',
          text: 'The Six Phases of the Software Development Life Cycle (SDLC)'
        },
        {
          t: 'p',
          text: 'To tame the software crisis, engineers divide software creation into a structured sequence of activities called the **Software Development Life Cycle (SDLC)**. While different textbooks group sub-activities slightly differently, six canonical phases form the backbone of every process model:'
        },
        {
          t: 'steps',
          title: 'The 6 Canonical SDLC Phases',
          items: [
            '**1. Planning and Feasibility Study:** Define the problem scope, estimate rough cost and schedule, and evaluate whether the project is technically, economically, operationally, legally, and schedule-wise viable (**Go / No-Go decision**).',
            '**2. Requirement Analysis and Specification:** Elicit needs from stakeholders, resolve conflicts, model data and workflows, and freeze them in a formal **Software Requirements Specification (SRS)** document — answering **WHAT** the system must do.',
            '**3. System and Software Design:** Translate the SRS into a technical blueprint — high-level architectural design (modules, interfaces, database schema) and low-level detailed design (algorithms, data structures) — answering **HOW** the system will do it.',
            '**4. Implementation (Coding):** Translate the detailed design into clean, readable, well-documented source code using the chosen programming languages and coding standards, followed by code reviews.',
            '**5. Testing (Verification and Validation):** Systematically execute the software to uncover defects across **Unit Testing** (individual functions/classes), **Integration Testing** (module interfaces), **System Testing** (complete integrated product against SRS), and **Acceptance Testing** (customer sign-off).',
            '**6. Deployment and Maintenance:** Install the software in the production environment, train users, and perform ongoing maintenance. Maintenance is classified into four types: **Corrective** (fixing bugs), **Adaptive** (adjusting to new OS/hardware/laws), **Perfective** (adding enhancements or improving performance — the largest share, ~50%+), and **Preventive** (refactoring to prevent future failures).'
          ]
        },
        {
          t: 'table',
          title: 'SDLC Phases — Primary Input, Primary Output and Relative Cost of Fixing Defects',
          head: ['SDLC Phase', 'Core Question', 'Key Deliverable', 'Relative Cost to Fix Defect'],
          rows: [
            ['1. Planning & Feasibility', 'Should we build it?', 'Feasibility Report & Project Plan', '1× (cheapest)'],
            ['2. Requirement Analysis', 'What should it do?', 'SRS Document (IEEE 830)', '3×–6×'],
            ['3. Design', 'How will it be built?', 'SDD (Architecture & Detailed Design)', '10×'],
            ['4. Coding', 'Build the modules', 'Source Code & Unit Test Cases', '15×–20×'],
            ['5. Testing', 'Does it work right?', 'Test Reports & Bug Logs', '30×–50×'],
            ['6. Maintenance', 'Keep it useful live', 'Patches, Upgrades & Change Logs', '100×+ (most expensive)']
          ]
        },
        {
          t: 'callout',
          kind: 'exam',
          title: 'High-Frequency Exam Fact: Cost of Maintenance & Defect Escalation',
          text: 'Two facts appear repeatedly in STET/TRE papers: (1) **Maintenance** consumes the largest share of total software lifecycle cost (typically **60%–70%**), and within maintenance, **Perfective maintenance** takes the biggest slice. (2) A defect introduced in Requirements and caught only in Production costs roughly **100 times** more to fix than catching it during Requirements.'
        },
        {
          t: 'example',
          n: '1.1',
          level: 1,
          title: 'Classifying Software Maintenance Activities',
          problem: 'A state examination portal is already live in production. Identify the exact type of software maintenance for each task: (a) fixing a crash when a candidate uploads a 2 MB photo, (b) updating the portal to run on a newer version of PostgreSQL and Linux, (c) adding a new dark-mode theme and SMS alert feature requested by students, and (d) refactoring a tangled 900-line fee-calculation function so future tax edits will not break it.',
          recognise: 'Match each task to the 4 standard maintenance categories: Corrective (bug), Adaptive (environment), Perfective (new feature/performance), Preventive (future-proofing/refactoring).',
          method: 'Ask what triggered the change: an existing fault, an external environment change, a user enhancement, or proactive code hygiene.',
          steps: [
            '(a) A crash on valid input is an existing defect → **Corrective maintenance**.',
            '(b) Moving to a new database/OS version responds to an external platform change → **Adaptive maintenance**.',
            '(c) Adding new features (dark mode, SMS alerts) improves user value → **Perfective maintenance**.',
            '(d) Refactoring messy code without changing external behaviour to reduce future risk → **Preventive maintenance**.'
          ],
          answer: '(a) Corrective, (b) Adaptive, (c) Perfective, (d) Preventive.',
          verify: 'All four IEEE/Swanson maintenance categories are distinct and mutually exclusive: fault → Corrective, environment → Adaptive, enhancement → Perfective, maintainability/refactoring → Preventive.'
        },
        {
          t: 'hinglish',
          text: '**Hinglish recap:** Software hardware ki tarah ghis-ghis kar (*wear out*) kharab nahi hota, balki baar-baar changes aur patches daalne se uska design bigadta (*deteriorate*) hai. SDLC ke 6 phases yaad rakho: **Planning → Requirements (WHAT) → Design (HOW) → Coding → Testing → Maintenance**. Sabse zyada paisa Maintenance (60–70%) mein lagta hai!'
        }
      ]
    },

    /* =====================================================================
       TOPIC 2 — Classical SDLC Process Models
       ===================================================================== */
    {
      id: 'se-classical-models',
      title: '2. Classical Process Models: Waterfall, Prototyping, Iterative, Spiral, RAD and V-Model',
      level: 1,
      blocks: [
        {
          t: 'p',
          text: 'A **software process model** (or SDLC model) is a prescribed roadmap specifying *in what order* the SDLC phases are executed, how deliverables flow from one stage to the next, and how feedback or risk is handled. No single model fits every project; choosing the right model depends on requirement stability, project size, risk profile, and delivery deadline.'
        },
        {
          t: 'svg',
          svg: sdlcSvg,
          title: 'Classical Process Models: Waterfall, V-Model and Boehm\'s Spiral',
          caption: 'Waterfall flows strictly downward; V-Model links every development phase to a corresponding test level; Spiral iterates through four risk-driven quadrants.'
        },
        {
          t: 'h',
          text: '1. Waterfall Model (Linear Sequential Model)'
        },
        {
          t: 'p',
          text: 'Proposed by **Winston Royce (1970)**, the **Waterfall model** executes the SDLC phases sequentially like water cascading down a staircase: Feasibility → Requirements → Design → Coding → Testing → Maintenance. A phase begins only after the previous phase is completely finished and signed off. Because of its strict document-driven discipline, it is simple to manage and works well when **requirements are crystal clear, stable, and well-understood** from day one (for example, payroll systems or government compliance software with fixed rules). Its biggest weaknesses are **inflexibility to requirement changes**, **late discovery of defects** (a working product is not seen until very late in the lifecycle), and **high risk** for unfamiliar or innovative projects. The **Iterative Waterfall** variant adds feedback loops to previous stages to allow rework, though late changes remain costly.'
        },
        {
          t: 'h',
          text: '2. Prototyping Model (Throwaway vs Evolutionary)'
        },
        {
          t: 'p',
          text: 'When customers have a vague idea of what they want and cannot articulate complete requirements upfront, engineers rapidly build a working mock-up called a **prototype** focusing on visible inputs, screens, and outputs. Users experiment with the prototype, give concrete feedback, and refine requirements before full-scale engineering begins. There are two crucial variants:'
        },
        {
          t: 'list',
          items: [
            '**Throwaway (Rapid / Close-ended) Prototyping:** Build a quick, rough model solely to clarify ambiguous requirements, then **discard** the prototype code and engineer the real system cleanly from scratch using the finalized SRS.',
            '**Evolutionary (Exploratory) Prototyping:** Build an initial robust core with well-understood features, gather user feedback, and **continually refine and extend** the same codebase until it evolves into the final production system.'
          ]
        },
        {
          t: 'callout',
          kind: 'trap',
          title: 'Classic Prototyping Trap',
          text: 'A common management mistake is shipping a **throwaway prototype** directly into production because "it already looks like it works." Throwaway prototypes skip error handling, security, and scalable architecture, creating severe maintenance nightmares later.'
        },
        {
          t: 'h',
          text: '3. Iterative and Incremental Model'
        },
        {
          t: 'p',
          text: 'The **Incremental model** breaks the system into prioritized slices (**increments**) and delivers a working, usable product early — starting with the **Core Product** (Increment 1) and adding features in Increment 2, Increment 3, and so on. Each increment passes through mini-Waterfall phases (Requirements → Design → Code → Test). **Iterative development** refines the whole system across repeated passes, improving quality and detail in each cycle. Together, iterative-incremental delivery lowers upfront risk, produces early business value, and handles changing priorities far better than pure Waterfall.'
        },
        {
          t: 'h',
          text: '4. Boehm\'s Spiral Model (Risk-Driven Meta-Model)'
        },
        {
          t: 'p',
          text: 'Introduced by **Barry Boehm (1986)**, the **Spiral model** combines the iterative nature of prototyping with the controlled, systematic aspects of the Waterfall model — while adding a brand-new element missing in earlier models: **explicit Risk Analysis**. The software evolves across multiple loops (spirals). The **radial dimension** represents **cumulative cost** incurred so far, and the **angular dimension** represents **progress** made in completing each cycle. Every loop traverses **four quadrants**:'
        },
        {
          t: 'steps',
          title: 'Barry Boehm\'s Four Spiral Quadrants',
          items: [
            '**Quadrant 1 — Objective Setting:** Identify objectives, alternatives, and constraints (performance, hardware, budget) for the current cycle.',
            '**Quadrant 2 — Risk Assessment and Reduction:** Analyse technical, schedule, and market risks; build prototypes, simulations, or benchmarks specifically to resolve the highest risks.',
            '**Quadrant 3 — Development and Validation (Engineering):** Choose the best development model for the remaining risks (e.g., Waterfall if risks are resolved, or Evolutionary Prototyping if UI risks remain), build, and test the next product version.',
            '**Quadrant 4 — Planning the Next Phase (Customer Evaluation):** Review results with the customer, decide whether to proceed to the next loop, and plan the upcoming iteration.'
          ]
        },
        {
          t: 'p',
          text: 'Because risk analysis requires specialized expertise and adds management overhead, the Spiral model is ideal for **large, expensive, high-risk, mission-critical projects** (aerospace, defence, large enterprise platforms) and **unsuitable for small, low-budget projects**.'
        },
        {
          t: 'h',
          text: '5. RAD Model (Rapid Application Development)'
        },
        {
          t: 'p',
          text: 'Popularized by **James Martin (1991)**, **RAD** is a high-speed adaptation of the linear/incremental model aimed at delivering business applications in **60 to 90 days**. It achieves extreme speed through **component-based construction**, **reusable software modules**, **4th-Generation Languages (4GL) / CASE tools**, and **parallel development teams** working simultaneously on independent modules. RAD requires **heavy customer involvement** and **modularizable business systems**; it fails when high technical risk exists, when systems cannot be cleanly modularized, or when performance-critical low-level coding (like an OS kernel) is needed.'
        },
        {
          t: 'h',
          text: '6. V-Model (Verification and Validation Model)'
        },
        {
          t: 'p',
          text: 'The **V-Model** is a disciplined extension of the Waterfall model shaped like the letter **V**. The **left arm** descends through **Verification** phases (Requirements Analysis → System Design → Architectural Design → Module Design), the **bottom vertex** is **Coding**, and the **right arm** ascends through corresponding **Validation** testing phases. Crucially, test plans are written *in parallel* with their matching left-arm specification:'
        },
        {
          t: 'list',
          items: [
            '**Requirements Analysis** ↔ **Acceptance Testing** (does the system satisfy user needs?)',
            '**System Design** ↔ **System Testing** (does the integrated system meet technical specs?)',
            '**Architectural (High-Level) Design** ↔ **Integration Testing** (do modules communicate properly?)',
            '**Module (Low-Level) Design** ↔ **Unit Testing** (does each function/class work correctly?)'
          ]
        },
        {
          t: 'table',
          title: 'Master Comparison of Classical SDLC Process Models',
          head: ['Model', 'Core Principle', 'Requirement Stability', 'Risk Handling', 'Best Suited For'],
          rows: [
            ['Waterfall', 'Strict linear sequence', 'Fixed & clear upfront', 'Poor (late discovery)', 'Small/medium stable, well-understood projects'],
            ['Prototyping', 'Build mock-up first', 'Unclear / evolving', 'Good for UI/req risk', 'Novel UIs, uncertain user requirements'],
            ['Incremental', 'Deliver working slices', 'Mostly known, prioritized', 'Moderate–Good', 'Early market release, phased funding'],
            ['Spiral (Boehm)', '4-quadrant risk loops', 'Evolving / complex', 'Best (explicit Q2)', 'Large, expensive, high-risk mission-critical systems'],
            ['RAD', 'Reuse + parallel teams', 'Well-defined, modular', 'Low technical risk only', 'Business apps with tight 60–90 day deadlines'],
            ['V-Model', 'Verify ↔ Validate pairs', 'Fixed & strict', 'Good defect prevention', 'Safety-critical / regulated domains (medical, avionics)']
          ]
        },
        {
          t: 'example',
          n: '2.1',
          level: 1,
          title: 'Selecting the Right Classical SDLC Model for Four Scenarios',
          problem: 'Match each scenario to the most appropriate classical process model (Waterfall, Prototyping, Spiral, RAD, V-Model): (a) An aerospace agency building a new satellite navigation system with huge technical and budget risks; (b) A startup whose client cannot clearly describe how the mobile dashboard should look; (c) A hospital upgrading a safety-critical infusion pump with frozen regulatory specs requiring strict traceability from every requirement to a test case; (d) A retail chain needing a modular inventory web app in 75 days using existing UI components.',
          recognise: 'Look for the signature cue in each scenario: high risk → Spiral; unclear UI/requirements → Prototyping; strict verification/validation traceability → V-Model; 60–90 day reuse deadline → RAD.',
          method: 'Map each project constraint directly to the defining strength of the corresponding process model.',
          steps: [
            '(a) Massive technical/budget risk in a large system directly calls for **Boehm\'s Spiral Model** (explicit risk analysis in every loop).',
            '(b) Vague, hard-to-articulate UI requirements call for the **Prototyping Model** so users can react to a live mock-up.',
            '(c) Frozen regulatory specs with 1-to-1 requirement-to-test traceability match the **V-Model**.',
            '(d) A 75-day deadline (within 60–90 days) for a modular business app using reusable components is the textbook **RAD Model** case.'
          ],
          answer: '(a) Spiral Model, (b) Prototyping Model, (c) V-Model, (d) RAD Model.',
          verify: 'Notice that Waterfall would fail (a), (b), and (d), whereas each selected model directly resolves the dominant constraint of its scenario.'
        },
        {
          t: 'example',
          n: '2.2',
          level: 2,
          title: 'Verification vs Validation Mapping in the V-Model',
          problem: 'During a V-Model project, a QA lead is preparing the **Integration Test Plan** and the **Acceptance Test Plan**. Which exact development phases on the left arm of the V should each test plan be derived from, and how does Verification differ from Validation?',
          recognise: 'V-Model pairs left-arm design/spec stages horizontally with right-arm test levels.',
          method: 'Match each test level to its horizontal partner on the left arm and apply Barry Boehm\'s famous phrasing for Verification vs Validation.',
          steps: [
            'Horizontal V-Model pairs from top to bottom: Requirements ↔ Acceptance Testing; System Design ↔ System Testing; Architectural (High-Level) Design ↔ Integration Testing; Module (Low-Level) Design ↔ Unit Testing.',
            'Therefore, the **Integration Test Plan** is derived from **Architectural (High-Level) Design**, and the **Acceptance Test Plan** is derived from **Requirements Analysis (SRS)**.',
            '**Verification** asks: *"Are we building the product right?"* (static checks — reviews, walkthroughs, inspections against specs). **Validation** asks: *"Are we building the right product?"* (dynamic execution — testing the running software against user needs).'
          ],
          answer: 'Integration Test Plan ← Architectural Design; Acceptance Test Plan ← Requirements Analysis. Verification = building the product right; Validation = building the right product.',
          verify: 'Check top-to-bottom symmetry: Requirements is the outermost/highest abstraction and pairs with Acceptance Testing (outermost test); Module Design is lowest and pairs with Unit Testing.'
        },
        {
          t: 'hinglish',
          text: '**Hinglish recap:** Classical models ka cheat code: **Waterfall** = fixed requirements; **Prototyping** = client ko khud nahi pata kya chahiye; **Spiral** = **Risk Analysis** (Boehm ke 4 quadrants); **RAD** = 60–90 din mein reusable components se fast delivery; **V-Model** = har design phase ka matching test phase (Verification = right way, Validation = right product).'
        }
      ]
    },

    /* =====================================================================
       TOPIC 3 — Agile Methodology, Scrum & Extreme Programming (XP)
       ===================================================================== */
    {
      id: 'se-agile-scrum-xp',
      title: '3. Agile Methodology, Scrum and Extreme Programming (XP)',
      level: 2,
      blocks: [
        {
          t: 'p',
          text: 'By the late 1990s, fast-moving web and commercial software teams found heavyweight, document-centric models like Waterfall too slow to keep pace with rapidly shifting customer needs. In **February 2001**, seventeen software practitioners met in Snowbird, Utah, and published the **Agile Manifesto**, launching a lightweight, iterative, people-centric philosophy known as **Agile Software Development**.'
        },
        {
          t: 'h',
          text: 'The Agile Manifesto: 4 Core Values and 12 Principles'
        },
        {
          t: 'p',
          text: 'The Agile Manifesto is built on **four value statements**. Crucially, Agile does *not* say the items on the right have zero value — it explicitly states that *while there is value in the items on the right, we value the items on the left more*:'
        },
        {
          t: 'list',
          items: [
            '**Individuals and interactions** over processes and tools',
            '**Working software** over comprehensive documentation',
            '**Customer collaboration** over contract negotiation',
            '**Responding to change** over following a plan'
          ]
        },
        {
          t: 'p',
          text: 'Supporting these four values are **12 Agile Principles**, whose recurring exam themes include: (1) highest priority is satisfying the customer through **early and continuous delivery** of valuable software; (2) **welcome changing requirements, even late in development**; (3) deliver working software frequently (every couple of weeks to a couple of months); (4) business people and developers work together **daily**; (5) build projects around motivated individuals; (6) **face-to-face conversation** is the most efficient method of conveying information; (7) **working software is the primary measure of progress**; (8) maintain a **sustainable pace** indefinitely; (9) continuous attention to technical excellence and good design; (10) **simplicity** — maximizing the amount of work *not* done; (11) best architectures emerge from **self-organizing teams**; and (12) at regular intervals the team reflects on how to become more effective.'
        },
        {
          t: 'h',
          text: 'Scrum Framework: Roles, Artifacts and Ceremonies'
        },
        {
          t: 'p',
          text: '**Scrum** (formalized by **Ken Schwaber** and **Jeff Sutherland**) is the most widely adopted Agile management framework. It organizes work into fixed-length, time-boxed iterations called **Sprints** (typically **1 to 4 weeks**, never extended once started) that each produce a **Potentially Shippable Increment** of working software.'
        },
        {
          t: 'svg',
          svg: scrumSvg,
          title: 'The Scrum Framework and Sprint Loop',
          caption: 'Work flows from the Product Backlog into a time-boxed 1–4 week Sprint with a 15-minute Daily Stand-up, ending in a Working Increment, Sprint Review, and Sprint Retrospective.'
        },
        {
          t: 'terms',
          items: [
            ['Product Owner (PO)', 'Represents the customer and business stakeholders; owns and prioritizes the **Product Backlog** to maximize product value; decides **WHAT** gets built and in what order.'],
            ['Scrum Master (SM)', 'Servant-leader and process coach who ensures Scrum rules are followed, facilitates ceremonies, and **removes impediments (blockers)**; does *not* assign daily tasks like a traditional boss.'],
            ['Development Team', 'Cross-functional, **self-organizing** group (typically 3–9 engineers/testers/designers) collectively accountable for deciding **HOW** to build the Sprint Increment.'],
            ['Product Backlog', 'A living, prioritized list of all desired features, user stories, bug fixes, and technical work for the entire product, managed by the Product Owner.'],
            ['Sprint Backlog', 'The subset of Product Backlog items selected for the current Sprint plus the Dev Team\'s concrete task plan to deliver them.'],
            ['Burndown Chart', 'A simple visual chart plotting **remaining work** (vertical axis, in story points or hours) against **days left in the Sprint** (horizontal axis) to track progress at a glance.']
          ]
        },
        {
          t: 'p',
          text: 'Scrum defines **four time-boxed ceremonies (events)** inside every Sprint: (1) **Sprint Planning** (select items from the Product Backlog and craft the Sprint Goal and Sprint Backlog), (2) **Daily Scrum / Daily Stand-up** (a strict **15-minute** daily sync where developers inspect progress toward the Sprint Goal — traditionally framed around what was done yesterday, what is planned today, and any blockers), (3) **Sprint Review** (at Sprint end, demonstrate the working increment to stakeholders to inspect the **product** and gather feedback), and (4) **Sprint Retrospective** (the team internally inspects its **process**, tools, and collaboration to identify improvements for the next Sprint).'
        },
        {
          t: 'callout',
          kind: 'mistake',
          title: 'Sprint Review vs Sprint Retrospective',
          text: 'Students frequently swap these two ceremonies. Remember: **Sprint Review = Product** (live demo to stakeholders to check *what* was built). **Sprint Retrospective = Process** (internal team reflection on *how* they worked together and what to improve next Sprint).'
        },
        {
          t: 'h',
          text: 'Extreme Programming (XP)'
        },
        {
          t: 'p',
          text: 'While Scrum focuses primarily on *project management*, **Extreme Programming (XP)** — created by **Kent Beck (1999)** — focuses aggressively on **engineering and coding discipline**. XP takes proven engineering best practices to "extreme" levels: if code reviews are good, review code continuously via pair programming; if testing is good, write tests before writing code. XP rests on **five core values**: **Communication, Simplicity, Feedback, Courage, and Respect**.'
        },
        {
          t: 'list',
          items: [
            '**Pair Programming:** Two programmers share a single workstation. The **Driver** types the code while the **Navigator** continuously reviews logic, spots edge cases, and thinks strategically; they switch roles frequently.',
            '**Test-Driven Development (TDD):** Follow the tight **Red → Green → Refactor** loop: (1) write a failing automated unit test (**Red**), (2) write the minimal production code needed to make the test pass (**Green**), and (3) clean up the code structure while keeping all tests green (**Refactor**).',
            '**Continuous Integration (CI):** Developers merge code into the shared mainline repository multiple times a day, triggering automated builds and unit test suites immediately to catch integration bugs early.',
            '**Refactoring:** Continuously restructuring existing code to improve readability, remove duplication, and simplify design *without changing its observable external behaviour*.',
            '**Small Releases, On-Site Customer, Collective Code Ownership, Coding Standards, and 40-Hour Week (Sustainable Pace):** Keep releases tiny and frequent, keep a customer representative available for instant answers, let any developer improve any file, and avoid burnout overtime.'
          ]
        },
        {
          t: 'table',
          title: 'Scrum vs Extreme Programming (XP)',
          head: ['Dimension', 'Scrum', 'Extreme Programming (XP)'],
          rows: [
            ['Primary focus', 'Project management & team workflow', 'Engineering & coding practices'],
            ['Iteration length', '1–4 weeks (Sprint)', '1–2 weeks (short iterations)'],
            ['Changes mid-iteration', 'Strongly discouraged once Sprint starts', 'Allowed if work on item has not started'],
            ['Key roles', 'Product Owner, Scrum Master, Dev Team', 'Customer, Coach, Tracker, Programmers'],
            ['Mandated coding practices', 'None prescribed (team chooses)', 'Pair Programming, TDD, CI, Refactoring']
          ]
        },
        {
          t: 'example',
          n: '3.1',
          level: 2,
          title: 'Identifying Scrum Roles and Ceremonies in a Team Scenario',
          problem: 'In a 2-week Scrum Sprint for an e-learning app: (a) Neha reorders the feature list so the "Offline Quiz" story moves to the top before the next Sprint; (b) Ravi notices the Dev Team is blocked waiting for a cloud API key from IT and immediately coordinates with IT to unblock them; (c) At the end of Day 10, the team meets privately for 45 minutes and agrees to automate database migrations so future Sprints run smoother. Identify the Scrum role or ceremony in (a), (b), and (c).',
          recognise: 'Prioritizing backlog → Product Owner; removing blockers → Scrum Master; internal process improvement meeting → Sprint Retrospective.',
          method: 'Check whether each action concerns product value/priority, impediment removal, product demo, or process improvement.',
          steps: [
            '(a) Reordering the Product Backlog to maximize business value is the core responsibility of the **Product Owner**.',
            '(b) Removing team impediments/blockers without micromanaging code is the signature job of the **Scrum Master**.',
            '(c) A private end-of-Sprint meeting focused on improving *how* the team works (automating migrations) is the **Sprint Retrospective** (not the Sprint Review, which demos the product to stakeholders).'
          ],
          answer: '(a) Product Owner, (b) Scrum Master, (c) Sprint Retrospective.',
          verify: 'Check against Scrum rules: PO owns the *what*, SM protects the process and clears blockers, Retrospective inspects the *process*.'
        },
        {
          t: 'hinglish',
          text: '**Hinglish recap:** Agile Manifesto ke 4 values yaad rakho: *Individuals*, *Working software*, *Customer collaboration*, *Responding to change*. **Scrum** management framework hai (PO = backlog owner, SM = blocker hatane wala coach, Daily Stand-up = 15 min, Review = Product demo, Retrospective = Process sudhar). **XP** coding discipline hai (Pair Programming, TDD = Red-Green-Refactor, CI, Refactoring).'
        }
      ]
    },
    /* =====================================================================
       TOPIC 4 — Feasibility Study & Requirements Engineering (SRS IEEE 830)
       ===================================================================== */
    {
      id: 'se-feasibility-srs',
      title: '4. Feasibility Study, Requirements Engineering and IEEE 830 SRS',
      level: 2,
      blocks: [
        {
          t: 'p',
          text: 'Before writing a single line of code — and even before investing months in detailed specification — a software engineering team must answer two fundamental questions: **(1) Is this project worth building and realistically achievable?** (Feasibility Study), and **(2) Exactly what must the software do and how well must it do it?** (Requirements Engineering). Industry studies consistently show that incomplete or ambiguous requirements are the single largest cause of software project failure.'
        },
        {
          t: 'h',
          text: 'Five Dimensions of Feasibility Study (TELOS)'
        },
        {
          t: 'p',
          text: 'A **Feasibility Study** is a short, focused investigation conducted at the start of the SDLC to evaluate whether a proposed system is practical and beneficial, ending in a formal **Go / No-Go** recommendation. Remember the five dimensions using the acronym **TELOS**:'
        },
        {
          t: 'table',
          title: 'The Five Feasibility Dimensions (TELOS)',
          head: ['Dimension', 'Core Question Asked', 'Typical Checks & Metrics'],
          rows: [
            ['**T**echnical', 'Can we build it with available technology and skills?', 'Hardware/software capability, bandwidth, scalability, team expertise, technical risk'],
            ['**E**conomic', 'Do financial benefits outweigh development & operating costs?', 'Cost-Benefit Analysis (CBA), ROI, Payback Period, Net Present Value (NPV)'],
            ['**L**egal', 'Does the system comply with laws, licences and contracts?', 'Data privacy (DPDP Act), copyright/GPL licences, IT Act, regulatory compliance'],
            ['**O**perational', 'Will end-users and the organization actually adopt and use it?', 'User acceptance, workflow fit, staff training needs, management support'],
            ['**S**chedule', 'Can the system be delivered within the mandatory deadline?', 'Critical milestones, team size, statutory launch dates (e.g., exam registration date)']
          ]
        },
        {
          t: 'callout',
          kind: 'shortcut',
          title: 'Mnemonic: TELOS for Feasibility',
          text: 'Memorize **TELOS** = **T**echnical, **E**conomic, **L**egal, **O**perational, **S**chedule. If an MCQ asks "Which feasibility checks ROI and payback period?", pick **Economic**; if it asks "Will clerks resist using the new software?", pick **Operational**.'
        },
        {
          t: 'h',
          text: 'Requirements Engineering Process & Elicitation Techniques'
        },
        {
          t: 'p',
          text: '**Requirements Engineering (RE)** comprises four core activities: **(1) Elicitation** (discovering needs from stakeholders), **(2) Analysis and Negotiation** (resolving contradictions, prioritizing, modelling), **(3) Specification** (documenting formally in the SRS), and **(4) Validation** (reviewing the SRS with stakeholders to confirm it reflects what they actually want), plus ongoing **Requirements Management** (tracking changes over time).'
        },
        {
          t: 'p',
          text: 'Analysts rely on a toolkit of **Requirement Gathering (Elicitation) Techniques** because no single method uncovers every tacit assumption:'
        },
        {
          t: 'list',
          items: [
            '**Interviews (Structured & Unstructured):** One-on-one discussions with key stakeholders; ideal for deep domain insight and clarifying priorities, though time-consuming for large user bases.',
            '**Questionnaires / Surveys:** Standardized written or online forms distributed to hundreds of geographically dispersed users; great for quantitative data, poor for probing unexpected nuances.',
            '**Observation / Ethnography:** Watching end-users perform their real daily work in their actual workplace; uncovers *implicit* shortcuts, workarounds, and physical constraints users forget to mention in interviews.',
            '**Joint Application Development (JAD) & Brainstorming:** Structured group workshops bringing users, managers, and developers into one room with a facilitator to resolve conflicting requirements quickly.',
            '**Prototyping:** Showing interactive screen mock-ups so stakeholders can say *"that is not what I meant"* early.',
            '**Document / Record Analysis:** Studying existing paper forms, policy manuals, legacy database schemas, and error logs.'
          ]
        },
        {
          t: 'h',
          text: 'Functional vs Non-Functional Requirements'
        },
        {
          t: 'p',
          text: 'Every software requirement falls into one of two broad buckets — and distinguishing them is a staple MCQ:'
        },
        {
          t: 'terms',
          items: [
            ['Functional Requirements (FR)', 'Define **WHAT** the system must do — specific inputs, computations, business rules, database updates, and outputs. Example: *"The system shall generate a PDF admit card with the candidate\'s roll number, photo, and exam centre upon fee verification."*'],
            ['Non-Functional Requirements (NFR)', 'Define **HOW WELL** the system performs (quality attributes and constraints): **Performance** (response time < 2 seconds for 10,000 concurrent users), **Security** (AES-256 encryption, role-based access), **Reliability / Availability** (99.9% uptime), **Usability** (WCAG accessibility, learnable in 15 minutes), **Portability** (runs on Chrome, Firefox, Android), and **Maintainability** (modular code).']
          ]
        },
        {
          t: 'callout',
          kind: 'recognise',
          title: 'Fast Test: Functional vs Non-Functional',
          text: 'If you delete a **Functional** requirement, a *feature* disappears (e.g., you can no longer reset a password). If you violate a **Non-Functional** requirement, the feature still exists, but the system becomes *unusable, slow, insecure, or unmaintainable* (e.g., password reset takes 45 seconds or stores passwords in plain text).'
        },
        {
          t: 'h',
          text: 'Software Requirements Specification (SRS) — IEEE Std 830'
        },
        {
          t: 'p',
          text: 'The **SRS** is the formal contract between the customer and the development team. It specifies *what* the software will do and *what constraints* it must satisfy, **without prematurely dictating internal implementation design** (except when a specific platform or protocol is a genuine external constraint). Under **IEEE Std 830-1998**, a standard SRS has three main sections: **Section 1: Introduction** (purpose, scope, definitions, references, overview), **Section 2: Overall Description** (product perspective, functions, user characteristics, constraints, assumptions), and **Section 3: Specific Requirements** (external interfaces, functional requirements, performance, design constraints, software system attributes).'
        },
        {
          t: 'p',
          text: 'IEEE 830 defines **eight mandatory qualities** of a good SRS (the first five are tested most heavily):'
        },
        {
          t: 'list',
          items: [
            '**1. Correct:** Every requirement stated in the SRS is one the software genuinely needs to meet.',
            '**2. Unambiguous:** Every requirement has **one and only one interpretation**. Vague words like *"fast"*, *"user-friendly"*, or *"robust"* violate unambiguity; replace them with measurable thresholds (*"95% of queries complete within 1.5 s"*).',
            '**3. Complete:** Includes all significant requirements (functional, performance, interfaces, edge cases, and error responses) with **no "To Be Determined"** placeholders left unresolved.',
            '**4. Consistent:** No two requirements contradict each other (e.g., Section 3.1 cannot demand instant public access while Section 3.4 demands two-factor authentication for all pages), and terminology stays uniform throughout.',
            '**5. Verifiable:** There exists a finite, cost-effective process (test, inspection, or measurement) by which a person or machine can check whether the finished software meets the requirement. *"The app shall never crash"* is **not verifiable**; *"MTBF shall exceed 500 operating hours"* is verifiable.',
            '**6. Traceable:** Both **backward traceability** (each requirement links to its origin/stakeholder need) and **forward traceability** (each requirement has a unique ID like `REQ-FR-014` so design modules and test cases can link back to it via a **Requirements Traceability Matrix, RTM**).',
            '**7. Modifiable:** Structured cleanly (numbered sections, cross-references, no duplicate copy-pasted rules) so a change can be made in one place consistently.',
            '**8. Ranked for Importance and/or Stability:** Each requirement is tagged (e.g., Essential / Conditional / Optional) so teams know what to build first.'
          ]
        },
        {
          t: 'example',
          n: '4.1',
          level: 1,
          title: 'Auditing Requirement Statements Against IEEE 830 Qualities',
          problem: 'Identify which IEEE 830 SRS quality is violated by each requirement statement: (a) "The dashboard shall load quickly and look attractive." (b) "Section 2.3: Passwords must be 6 numeric digits. Section 4.1: Passwords must contain at least 10 alphanumeric characters and one symbol." (c) "The system shall handle all possible future payment gateways with 100% reliability."',
          recognise: 'Vague adjectives → Unambiguous / Verifiable; two clashing rules → Consistent; impossible/untestable universal claim → Verifiable.',
          method: 'Test each statement for single interpretation, internal contradiction, and objective testability.',
          steps: [
            '(a) "Quickly" and "attractive" mean different things to different readers and cannot be objectively tested → violates **Unambiguous** and **Verifiable**.',
            '(b) Two sections specify contradictory password policies (6 numeric digits vs 10+ alphanumeric + symbol) → violates **Consistent**.',
            '(c) Testing "all possible future payment gateways" and "100% reliability" is impossible in finite time → violates **Verifiable** (and realistic feasibility).'
          ],
          answer: '(a) Unambiguous & Verifiable, (b) Consistent, (c) Verifiable.',
          verify: 'Rewrite (a) to fix it: "The dashboard shall render within 2.0 seconds on a 10 Mbps connection for 95% of requests" — now both unambiguous and verifiable.'
        },
        {
          t: 'example',
          n: '4.2',
          level: 2,
          title: 'Classifying Functional vs Non-Functional Requirements',
          problem: 'Classify each SRS statement for a university result portal as **Functional (FR)** or **Non-Functional (NFR)** (and name the NFR category): (a) "Students can download a digitally signed semester marksheet by entering Roll Number and Date of Birth." (b) "The portal must support 25,000 concurrent downloads on result day with average latency under 3 seconds." (c) "All marksheet PDFs must be encrypted in transit using TLS 1.3." (d) "The admin can publish a revised marksheet after re-evaluation."',
          recognise: 'Features/actions (download, publish) = FR; speed, concurrency, encryption = NFR.',
          method: 'Ask whether each statement specifies a user/system capability (WHAT) or a quality constraint (HOW WELL).',
          steps: [
            '(a) Downloading a marksheet from Roll No + DOB is a concrete system feature → **Functional Requirement (FR)**.',
            '(b) Supporting 25,000 concurrent users with < 3 s latency specifies speed and capacity → **Non-Functional Requirement (Performance / Scalability)**.',
            '(c) Enforcing TLS 1.3 encryption in transit specifies data protection → **Non-Functional Requirement (Security)**.',
            '(d) Publishing a revised marksheet is a concrete admin workflow → **Functional Requirement (FR)**.'
          ],
          answer: '(a) FR, (b) NFR (Performance/Scalability), (c) NFR (Security), (d) FR.',
          verify: 'Removing (a) or (d) deletes a feature; relaxing (b) or (c) leaves features intact but degrades speed or security.'
        },
        {
          t: 'hinglish',
          text: '**Hinglish recap:** Feasibility ke 5 types = **TELOS** (Technical, Economic, Legal, Operational, Schedule). **FR** batata hai system **KYA** karega (feature), aur **NFR** batata hai **KITNA ACCHA** karega (speed, security, uptime). **IEEE 830 SRS** mein 5 qualities sabse zyada poochhi jaati hain: **Unambiguous, Complete, Verifiable, Consistent, Traceable**.'
        }
      ]
    },

    /* =====================================================================
       TOPIC 5 — Structured Analysis Tools: DFD, Data Dictionary, Decision Tables
       ===================================================================== */
    {
      id: 'se-structured-analysis',
      title: '5. Structured Analysis Tools: DFDs, Data Dictionary, Decision Tables and Decision Trees',
      level: 2,
      blocks: [
        {
          t: 'p',
          text: 'Plain-English SRS paragraphs easily hide missing data flows, contradictory conditions, and ambiguous business logic. **Structured Analysis** (pioneered by Tom DeMarco, Edward Yourdon, Chris Gane, and Trish Sarson) uses graphical and tabular models to specify **data movement**, **data structure**, and **decision logic** precisely before software design begins.'
        },
        {
          t: 'h',
          text: '1. Data Flow Diagrams (DFD)'
        },
        {
          t: 'p',
          text: 'A **Data Flow Diagram (DFD)** — also called a **bubble chart** — is a graphical model showing **how data enters a system, how processes transform that data, where data is stored, and how results leave the system**. Crucially, a DFD models **data flow, NOT control flow**: it does *not* show loops (`for`/`while`), `if-else` branches, or execution sequence (those belong to Flowcharts or Activity Diagrams).'
        },
        {
          t: 'svg',
          svg: dfdSvg,
          title: 'Standard DFD Symbols and a Level-0 Context Diagram',
          caption: 'Top: Yourdon/DeMarco DFD symbols. Bottom: Level-0 Context Diagram for a Library System showing exactly one process (0), external entities, and zero data stores.'
        },
        {
          t: 'terms',
          items: [
            ['External Entity (Source / Sink)', 'Drawn as a **rectangle** (square). Represents a person, organization, or external system *outside* the system boundary that supplies input data or receives output data (e.g., Student, Bank, Tax Portal).'],
            ['Process (Bubble / Function)', 'Drawn as a **circle** (Yourdon/DeMarco) or **rounded rectangle** (Gane-Sarson). Transforms incoming data flows into outgoing data flows; always named with a **verb-noun phrase** (e.g., *Verify Fee*, *Calculate Grade*) and numbered (`0`, `1`, `1.1`).'],
            ['Data Store (Repository)', 'Drawn as **two parallel horizontal lines** (Yourdon) or an **open-ended rectangle** (Gane-Sarson). Represents data at rest — a database table, file, or paper ledger (e.g., `D1 | Books`).'],
            ['Data Flow', 'Drawn as a **labelled directed arrow**. Represents a packet of data in motion; must always carry a **noun label** describing the data (e.g., *Book Request*, *Invoice*).']
          ]
        },
        {
          t: 'h',
          text: 'DFD Levels (0, 1, 2) and Strict Balancing / Validity Rules'
        },
        {
          t: 'p',
          text: 'Complex systems are decomposed hierarchically into **leveled DFDs**:'
        },
        {
          t: 'list',
          items: [
            '**Level-0 DFD (Context Diagram):** Represents the **entire system as a single process bubble numbered `0`**, surrounded by all External Entities and the major input/output data flows crossing the system boundary. **No Data Stores** are shown at Level 0 (internal storage is hidden inside Process `0`).',
            '**Level-1 DFD:** Explodes Process `0` into its major sub-processes (typically **3 to 7 processes**, numbered `1`, `2`, `3`, ...), revealing internal **Data Stores** and inter-process data flows.',
            '**Level-2 DFD:** Explodes any single complex Level-1 process (say Process `2`) into finer sub-processes (`2.1`, `2.2`, `2.3`, ...). Decomposition stops when every bubble is simple enough to describe in half a page (**primitive process**).'
          ]
        },
        {
          t: 'callout',
          kind: 'trap',
          title: 'Four Illegal DFD Flows & the Balancing Rule (Guaranteed Exam Traps)',
          text: 'Every valid data flow arrow **must have a Process at one or both ends**! Therefore, three connections are **STRICTLY ILLEGAL** in any DFD: (1) External Entity → External Entity directly, (2) External Entity → Data Store directly, and (3) Data Store → Data Store directly. Also avoid **Black Holes** (a process with inputs but zero outputs) and **Miracles** (a process with outputs but zero inputs). Finally, the **DFD Balancing Rule** states that **all external inputs and outputs entering/leaving a parent process must match identically** in its child (decomposed) DFD.'
        },
        {
          t: 'h',
          text: '2. Data Dictionary (DD)'
        },
        {
          t: 'p',
          text: 'A **Data Dictionary** is the centralized repository of **metadata** ("data about data") that precisely defines every data flow, data store, and data element named in the DFD. Without a Data Dictionary, a DFD label like *Student Record* remains vague. Standard Data Dictionary algebraic notation uses five symbols:'
        },
        {
          t: 'table',
          title: 'Standard Data Dictionary Notation',
          head: ['Symbol', 'Meaning', 'Example Definition'],
          rows: [
            ['`=`', 'is composed of / equivalent to', '`Full_Name = First_Name + (Middle_Name) + Last_Name`'],
            ['`+`', 'AND (sequence / concatenation)', '`Address = Street + City + PIN`'],
            ['`[ A | B ]`', 'OR (selection of one alternative)', '`Payment_Mode = [ UPI | Card | NetBanking ]`'],
            ['`{ X }`', 'Iteration / Repetition (zero or more)', '`Order_Items = { Item_ID + Quantity }`'],
            ['`( X )`', 'Optional element (may be omitted)', '`Phone = (Country_Code) + Ten_Digit_Number`']
          ]
        },
        {
          t: 'h',
          text: '3. Decision Tables and Decision Trees'
        },
        {
          t: 'p',
          text: 'When a primitive process involves intricate combinations of multiple business conditions (such as exam eligibility, insurance premiums, or discount rules), prose becomes error-prone. Analysts use **Decision Tables** and **Decision Trees**:'
        },
        {
          t: 'p',
          text: 'A **Decision Table** is a four-quadrant matrix: **Top-Left = Condition Stub** (list of conditions), **Bottom-Left = Action Stub** (list of possible actions), **Top-Right = Condition Entries** (combinations of `Y`/`N` or multi-valued entries forming columns called **Rules**), and **Bottom-Right = Action Entries** (`X` marks which actions execute for each rule). For **`n` independent binary (Yes/No) conditions**, the total number of exhaustive rules in a **limited-entry decision table** is **`2^{n}`**. More generally, if condition `i` has `k_{i}` distinct values (an **extended-entry decision table**), the total number of rules is **`k_{1} × k_{2} × ... × k_{n}`**. When two rules produce the exact same actions and differ in only one condition, that condition is marked **"-" (Don\'t Care)** and the two rules merge (**rule consolidation**).'
        },
        {
          t: 'p',
          text: 'A **Decision Tree** represents the same conditional logic graphically as a left-to-right branching tree: the **root** on the left is the starting decision point, each **branch** represents a condition outcome, and each **leaf** on the right states the resulting action. Decision Trees are easier for non-technical clients to read when there are few conditions (2–4), whereas **Decision Tables** scale far better for complex logic and automatically guarantee **completeness** (no missing rule combinations, since you can count `2^{n}`).'
        },
        {
          t: 'example',
          n: '5.1',
          level: 2,
          title: 'DFD Balancing and Illegal Flow Audit',
          problem: 'In a Hospital Billing System, the **Level-0 Context Diagram** shows Process `0` receiving two inputs (`Patient_Details` from Entity `Patient`, `Test_Report` from Entity `Lab`) and sending one output (`Final_Bill` to `Patient`). A junior analyst draws the **Level-1 DFD** with three processes (`1`, `2`, `3`), one Data Store `D1: Bills`, an arrow directly from `Patient` to `D1: Bills`, and outputs `Final_Bill` and `Tax_Receipt` going to `Patient`. Spot **both** errors in the Level-1 DFD.',
          recognise: 'Check (1) illegal entity-to-datastore flow and (2) Level-0 vs Level-1 input/output balancing.',
          method: 'Verify that every arrow touches a process and compare the set of external boundary flows at Level 0 against Level 1.',
          steps: [
            '**Error 1 (Illegal Data Flow):** The arrow goes directly from External Entity `Patient` to Data Store `D1: Bills` without passing through a Process. Data can never enter or leave a Data Store except via a Process.',
            '**Error 2 (DFD Unbalanced):** Level 0 shows only *one* output flow to `Patient` (`Final_Bill`), whereas Level 1 introduces a brand-new external output `Tax_Receipt` that never existed at Level 0. To balance the DFD, either `Tax_Receipt` must be added to Level 0 or it must be defined as a component inside `Final_Bill` in the Data Dictionary.'
          ],
          answer: 'Error 1: Direct Entity → Data Store flow (illegal). Error 2: Unbalanced output (`Tax_Receipt` appears at Level 1 without appearing at Level 0).',
          verify: 'Remember: every external arrow at Level 1 must appear identically at Level 0, and every arrow must connect to at least one process.'
        },
        {
          t: 'example',
          n: '5.2',
          level: 2,
          title: 'Decision Table Rule Count (Binary and Multi-Valued Conditions)',
          problem: '(a) A scholarship eligibility rule depends on 4 independent Yes/No conditions: Bihar domicile, Family income < ₹2.5 lakh, Marks ≥ 75%, and No backlog. How many exhaustive rules exist in the limited-entry decision table? (b) A courier pricing rule checks 3 conditions: Package Weight (Light / Medium / Heavy), Destination (Local / National / International), and Express Delivery (Yes / No). How many total rules exist in the extended-entry decision table?',
          recognise: 'Binary limited-entry table → `2^{n}`; multi-valued extended-entry table → product `k_{1} × k_{2} × ... × k_{n}`.',
          method: 'Count the number of distinct values for each condition and multiply them.',
          steps: [
            '(a) There are `n = 4` binary (Yes/No) conditions. Total exhaustive rules = `2^{4} = 2 × 2 × 2 × 2 = 16` rules.',
            '(b) Condition 1 (Weight) has `k_{1} = 3` values; Condition 2 (Destination) has `k_{2} = 3` values; Condition 3 (Express) has `k_{3} = 2` values. Total rules = `3 × 3 × 2 = 18` rules.'
          ],
          answer: '(a) 16 rules; (b) 18 rules.',
          verify: 'Check: for (a), if all 4 conditions are binary, `k_{1}=k_{2}=k_{3}=k_{4}=2`, so `2×2×2×2 = 16`. For (b), 3 weight tiers × 3 zones = 9 combinations, doubled by Express Yes/No = 18.'
        },
        {
          t: 'hinglish',
          text: '**Hinglish recap:** DFD data ka flow dikhata hai, control flow (loops/if-else) nahi! **Level-0 Context Diagram** mein hamesha **sirf 1 Process (0)** hota hai aur **0 Data Stores** hote hain. Entity-to-Entity, Entity-to-Store, aur Store-to-Store direct arrow **strictly illegal** hai. Decision Table mein `n` binary conditions ke liye exact **`2^{n}` rules** bante hain!'
        }
      ]
    },

    /* =====================================================================
       TOPIC 6 — UML Diagrams (Structural vs Behavioural)
       ===================================================================== */
    {
      id: 'se-uml-diagrams',
      title: '6. Unified Modeling Language (UML) Diagrams',
      level: 2,
      blocks: [
        {
          t: 'p',
          text: 'The **Unified Modeling Language (UML)** — developed in the mid-1990s by the "Three Amigos" (**Grady Booch, Ivar Jacobson, and James Rumbaugh**) and standardized by the **Object Management Group (OMG)** — is the universal visual language for specifying, visualizing, constructing, and documenting object-oriented software systems. UML is a **modelling language, NOT a programming language** and NOT a process model.'
        },
        {
          t: 'h',
          text: 'Structural vs Behavioural UML Diagrams'
        },
        {
          t: 'p',
          text: 'UML 2.x divides all 14 diagrams cleanly into two families — a favourite MCQ classification question:'
        },
        {
          t: 'table',
          title: 'UML Structural (Static) vs Behavioural (Dynamic) Diagrams',
          head: ['Family', 'What It Models', 'Key Diagrams (Exam Focus in Bold)'],
          rows: [
            ['**Structural Diagrams** (Static view)', 'Static architecture — classes, objects, components, packages, hardware nodes', '**Class**, **Object**, **Component**, **Deployment**, Package, Composite Structure, Profile'],
            ['**Behavioural Diagrams** (Dynamic view)', 'Runtime behaviour — user goals, workflows, state transitions, message exchanges over time', '**Use Case**, **Sequence**, **Activity**, **State Machine (Statechart)**, Communication, Timing, Interaction Overview']
          ]
        },
        {
          t: 'svg',
          svg: umlSvg,
          title: 'UML Use-Case Relationships and Class Diagram Relationships',
          caption: 'Left: «include» points from base to mandatory sub-use-case; «extend» points from optional use case back to base. Right: Hollow diamond = Aggregation, Filled diamond = Composition, Hollow triangle = Generalization.'
        },
        {
          t: 'h',
          text: '1. Use Case Diagram (Behavioural — Requirements View)'
        },
        {
          t: 'p',
          text: 'A **Use Case Diagram** captures high-level **functional requirements** from the user\'s perspective. It contains four elements: **Actors** (stick figures representing external roles or external systems, *outside* the system box), **Use Cases** (ovals naming user goals with verb-noun phrases like *Withdraw Cash*), a **System Boundary** (rectangle enclosing all use cases), and **Relationships**:'
        },
        {
          t: 'list',
          items: [
            '**Association:** Solid line connecting an Actor to a Use Case they participate in.',
            '**`«include»` (Mandatory Inclusion):** A dashed arrow pointing **FROM the Base Use Case TO the Included Use Case** (`Base --«include»--> Sub`). The included use case is **always executed** whenever the base use case runs (used to factor out mandatory shared steps like *Authenticate User* inside *Checkout* or *Withdraw Cash*).',
            '**`«extend»` (Optional / Conditional Extension):** A dashed arrow pointing **FROM the Extending Use Case TO the Base Use Case** (`Optional --«extend»--> Base`). The extending use case runs **only conditionally** at a defined **extension point** (e.g., *Apply Discount Coupon* extends *Checkout* only if the buyer has a coupon).',
            '**Generalization:** Solid line with a hollow triangle arrow between two actors (e.g., *Admin* inherits all use cases of *Registered User*) or between two use cases.'
          ]
        },
        {
          t: 'callout',
          kind: 'trap',
          title: 'Arrow Direction Trap: «include» vs «extend»',
          text: 'Notice the opposite arrow directions! **`«include»`** points **Base → Included** (the base *needs* the sub-task). **`«extend»`** points **Extension → Base** (the optional feature *plugs into* the base without the base knowing about it).'
        },
        {
          t: 'h',
          text: '2. Class Diagram (Structural — Most Important Static Diagram)'
        },
        {
          t: 'p',
          text: 'A **Class Diagram** shows the system\'s classes, their attributes, their operations (methods), and the static relationships between them. Each class is drawn as a **three-compartment rectangle**: **Top = Class Name** (italics for abstract classes), **Middle = Attributes**, **Bottom = Operations/Methods**. Visibility markers are `+` (**public**), `-` (**private**), `#` (**protected**), and `~` (**package**). **Multiplicity** labels on association ends specify object counts: `1` (exactly one), `0..1` (optional), `*` or `0..*` (zero or more), `1..*` (one or more).'
        },
        {
          t: 'terms',
          items: [
            ['Association', 'A general structural link ("uses" or "knows about") drawn as a solid line (e.g., `Student` enrols in `Course`).'],
            ['Aggregation (Weak "has-a")', 'Drawn as a solid line with a **hollow (empty) diamond** at the *whole* end. The part **can exist independently** of the whole. Example: `Department ◇—— Professor` — if the Department closes, the Professor still exists.'],
            ['Composition (Strong "part-of")', 'Drawn as a solid line with a **filled (solid) diamond** at the *whole* end. The part has a **lifecycle dependency** on the whole — destroying the whole destroys its parts. Example: `House ◆—— Room` or `Order ◆—— OrderItem`.'],
            ['Generalization (Inheritance / "is-a")', 'Drawn as a solid line with a **hollow triangular arrowhead** pointing from Child (subclass) to Parent (superclass), e.g., `Car ──▷ Vehicle`.'],
            ['Dependency & Realization', '**Dependency** (`- - ->`) means one class temporarily uses another (e.g., as a method parameter). **Realization** (`- - -▷`) means a class implements an interface.']
          ]
        },
        {
          t: 'h',
          text: '3. Sequence Diagram (Behavioural — Time-Ordered Interactions)'
        },
        {
          t: 'p',
          text: 'A **Sequence Diagram** models how objects collaborate to carry out a single scenario (one use case) in **strict chronological order**. Objects appear across the top; a vertical dashed line below each object is its **Lifeline** (time flows **top to bottom**). Narrow vertical rectangles on a lifeline are **Activation Bars (Execution Occurrences)** showing when an object is actively executing. Horizontal arrows show **Messages**: a **solid line with a filled arrowhead** is a **synchronous call** (caller waits for reply), a **solid line with an open arrowhead** is an **asynchronous message** (caller continues without waiting), a **dashed arrow** is a **return message**, and a looping arrow back to the same lifeline is a **self-message**.'
        },
        {
          t: 'h',
          text: '4. Activity Diagram (Behavioural — Workflow & Concurrency)'
        },
        {
          t: 'p',
          text: 'An **Activity Diagram** is an object-oriented flowchart modelling step-by-step **business workflows, algorithms, and parallel activities**. Key symbols include: a **filled black circle** (**Initial Node**), a **bull\'s-eye circle** (**Activity Final Node**), **rounded rectangles** (**Actions**), **diamonds** (**Decision** node with guard conditions like `[valid]` / `[invalid]`, and **Merge** node), and **thick black horizontal/vertical bars** called **Fork** (splits one flow into concurrent parallel threads) and **Join** (synchronizes parallel threads back into a single flow). **Swimlanes (Activity Partitions)** divide the diagram into columns or rows to show *which role or department* owns each action (e.g., Customer lane, Warehouse lane, Accounts lane).'
        },
        {
          t: 'example',
          n: '6.1',
          level: 2,
          title: 'Choosing UML Relationships: Aggregation vs Composition & Include vs Extend',
          problem: 'Identify the exact UML relationship and notation for each pair: (a) `University` and `Student` (if a university shuts down, students still exist); (b) `Invoice` and `LineItem` (deleting an invoice deletes all its line items); (c) Use cases `Book Flight` and `Verify Passport` (passport verification is mandatory for every international booking); (d) Use cases `Book Flight` and `Select Extra Legroom Seat` (optional paid add-on).',
          recognise: 'Independent lifecycle → Aggregation (hollow diamond); dependent lifecycle → Composition (filled diamond); mandatory sub-task → `«include»`; optional add-on → `«extend»`.',
          method: 'Apply the lifecycle-destruction test for Class diagrams and the mandatory-vs-optional test for Use Case diagrams.',
          steps: [
            '(a) `Student` survives even if `University` is destroyed → **Aggregation** (hollow diamond on `University` side).',
            '(b) `LineItem` cannot exist without its parent `Invoice` → **Composition** (filled diamond on `Invoice` side).',
            '(c) `Verify Passport` must always run during `Book Flight` → **`«include»`** with dashed arrow `Book Flight --«include»--> Verify Passport`.',
            '(d) `Select Extra Legroom Seat` is optional → **`«extend»`** with dashed arrow pointing back to base: `Select Extra Legroom Seat --«extend»--> Book Flight`.'
          ],
          answer: '(a) Aggregation (hollow diamond), (b) Composition (filled diamond), (c) «include» (Book Flight → Verify Passport), (d) «extend» (Extra Legroom → Book Flight).',
          verify: 'Double-check arrow directions: `«include»` leaves the base; `«extend»` points *into* the base. Filled diamond = strong ownership (Composition).'
        },
        {
          t: 'example',
          n: '6.2',
          level: 1,
          title: 'Matching System Modelling Needs to the Right UML Diagram',
          problem: 'Which single UML diagram should an engineer draw for each goal? (a) Show the exact time order of API calls between Browser, AuthServer, and Database during login; (b) Show parallel order-packing and invoice-generation tasks split across Warehouse and Finance departments; (c) Show physical servers, load balancers, and which JAR/Docker artifacts run on each node; (d) Show all states of an Order (`Placed → Paid → Shipped → Delivered / Cancelled`) and the events triggering transitions.',
          recognise: 'Time-ordered messages → Sequence; parallel workflow + departments (swimlanes) → Activity; physical hardware nodes → Deployment; lifecycle states/events → State Machine.',
          method: 'Map each goal to its primary UML diagram purpose.',
          steps: [
            '(a) Chronological message passing across object lifelines → **Sequence Diagram** (Behavioural).',
            '(b) Parallel branches (fork/join) divided by department responsibility (swimlanes) → **Activity Diagram** (Behavioural).',
            '(c) Hardware topology and software artifact mapping → **Deployment Diagram** (Structural).',
            '(d) Object lifecycle states and triggering events → **State Machine (Statechart) Diagram** (Behavioural).'
          ],
          answer: '(a) Sequence Diagram, (b) Activity Diagram, (c) Deployment Diagram, (d) State Machine Diagram.',
          verify: 'Notice that (a), (b), and (d) are Behavioural diagrams capturing runtime dynamics, while (c) is a Structural diagram capturing static deployment topology.'
        },
        {
          t: 'hinglish',
          text: '**Hinglish recap:** UML ke 2 groups: **Structural** (Class, Object, Component, Deployment) aur **Behavioural** (Use Case, Sequence, Activity, State). Use Case mein **`«include»` = compulsory** (Base → Sub) aur **`«extend»` = optional** (Sub → Base). Class Diagram mein **Hollow Diamond = Aggregation** (weak, part alag jee sakta hai) aur **Filled Diamond = Composition** (strong, whole gaya toh part bhi gaya)!'
        }
      ]
    },

    /* =====================================================================
       TOPIC 7 — Modularity, Information Hiding & Coupling (6 Levels)
       ===================================================================== */
    {
      id: 'se-modularity-coupling',
      title: '7. Modularity, Information Hiding and Coupling (All 6 Levels)',
      level: 3,
      blocks: [
        {
          t: 'p',
          text: 'Software Design transforms the *what* (SRS) into the *how* (architecture and module blueprints). A single 50,000-line monolithic program is impossible for any human brain to understand, debug, or test reliably. **Modularity** solves this using **Divide and Conquer**: decomposing a complex system into separately named, independently addressable components called **modules** (functions, classes, packages, or microservices) that integrate to satisfy the full requirements.'
        },
        {
          t: 'h',
          text: 'Modularity Cost Curve & Parnas\'s Information Hiding'
        },
        {
          t: 'p',
          text: 'Does breaking a program into *more* modules always reduce total cost? **No!** As the number of modules increases, the **cost/effort to develop each individual module decreases** (smaller modules are simpler), *but* the **integration and interface cost increases** (more inter-module calls, headers, and coordination). Summing both curves produces a **U-shaped total cost curve** with an **optimal region of modularity** — neither a giant monolith (under-modularized) nor thousands of tiny 2-line wrappers (over-modularized).'
        },
        {
          t: 'p',
          text: 'Closely paired with modularity is **David Parnas\'s principle of Information Hiding (1972)**: every module should hide a difficult or likely-to-change design decision (such as an internal data structure, file format, or sorting algorithm) behind a clean, stable public interface. When that internal detail later changes, *zero* other modules need to be rewritten.'
        },
        {
          t: 'h',
          text: 'Coupling: Degree of Interdependence Between Modules'
        },
        {
          t: 'p',
          text: '**Coupling** measures the **strength of interdependence between two different modules**. If Module A cannot be understood, tested, or modified without inspecting or changing Module B, they are **tightly (highly) coupled**. The golden rule of software design is **LOW (LOOSE) COUPLING = GOOD**, because loosely coupled modules limit the "ripple effect" of bugs, enable parallel team development, and allow easy unit testing and reuse.'
        },
        {
          t: 'p',
          text: 'Classical structured design (Yourdon & Constantine; Pressman; Sommerville) classifies coupling into **six levels**, strictly ordered from **BEST (lowest coupling)** to **WORST (highest coupling)**:'
        },
        {
          t: 'steps',
          title: 'The 6 Levels of Coupling — Ranked Best (Lowest) to Worst (Highest)',
          items: [
            '**1. Data Coupling (Best / Lowest):** Two modules communicate *only* by passing simple, elementary **data parameters** (primitives like `int`, `float`, `string`), and every passed parameter is actually used. Example: `calculateGST(amount, rate)` passing two numbers and returning the tax.',
            '**2. Stamp Coupling (Data-Structured Coupling):** Modules pass a **whole composite data structure** (such as a `struct`, `record`, or large object like `StudentRecord`) even though the called module needs only one or two fields inside it. Why is it worse than Data Coupling? If an *unrelated* field of `StudentRecord` changes format, the called module must still be recompiled and retested, and it exposes unnecessary private fields.',
            '**3. Control Coupling:** One module passes a **control flag, switch, or command code** (`mode = 1`, `isDescending = true`, `printHeaderFlag`) specifically to **dictate the internal execution path** (`if/switch`) of the called module. The caller now has to know about the callee\'s internal branching logic.',
            '**4. External Coupling:** Two modules share a dependency on an **externally imposed data format, communication protocol, hardware port, or OS/file interface** (for example, two modules both hard-coding the exact byte layout of a fixed-width bank CSV file or a specific serial port register). Changing the external format breaks both modules simultaneously.',
            '**5. Common Coupling (Global Coupling):** Multiple modules read and write the **same shared global variables** (or shared global memory / global mutable singleton). It is notoriously dangerous because *any* module can silently corrupt the global variable, making debugging and multithreading a nightmare.',
            '**6. Content Coupling (Pathological Coupling — Worst / Highest):** One module **directly accesses, modifies, or branches into the internal code or private local data** of another module (for example, using a `goto` to jump into the middle of another function, or modifying another module\'s internal instructions/private memory pointers). It completely destroys encapsulation and modularity.'
          ]
        },
        {
          t: 'table',
          title: 'Coupling Summary: Best (1) to Worst (6)',
          head: ['Rank', 'Coupling Type', 'What Is Shared / Passed', 'Concrete Example'],
          rows: [
            ['1 (Best)', '**Data**', 'Simple primitive values only', '`computeArea(length, width)`'],
            ['2', '**Stamp**', 'Whole composite struct/object (partial use)', '`printName(fullEmployeeStruct)`'],
            ['3', '**Control**', 'Control flag steering internal logic', '`sortList(arr, sortModeFlag)`'],
            ['4', '**External**', 'Shared external format / protocol / device', 'Two modules parsing the same fixed CSV spec'],
            ['5', '**Common**', 'Shared global variables / global state', 'Modules A & B mutating global `g_taxRate`'],
            ['6 (Worst)', '**Content**', 'Direct access/branch into another\'s internals', 'Jumping into mid-function or mutating private internals']
          ]
        },
        {
          t: 'callout',
          kind: 'shortcut',
          title: 'Coupling Mnemonic (Best → Worst): "Do Students Care Enough? Check Carefully!"',
          text: '**D**ata → **S**tamp → **C**ontrol → **E**xternal → **C**ommon → **C**ontent. Notice the three C\'s at the end are in **reverse-alphabetical-ish severity**: **C**ontrol (3, flag) → **C**ommon (5, global) → **C**ontent (6, worst — breaks inside another module!).'
        },
        {
          t: 'example',
          n: '7.1',
          level: 2,
          title: 'Identifying Coupling Types from Code Scenarios',
          problem: 'Identify the exact coupling type in each scenario: (a) Function `sendSMS(phoneNumber, otpCode)` receives two strings and uses both; (b) Function `getCity(customerObj)` receives a 25-field `Customer` object solely to read `customerObj.city`; (c) Function `generateReport(data, flag)` prints a PDF if `flag == 1`, CSV if `flag == 2`, and HTML if `flag == 3`; (d) Both `billingModule` and `auditModule` read and update a global variable `totalRevenue`.',
          recognise: 'Primitives used → Data; whole object for 1 field → Stamp; flag choosing branch → Control; global variable → Common.',
          method: 'Inspect what crosses the boundary between the two modules.',
          steps: [
            '(a) Only elementary values (`phoneNumber`, `otpCode`) are passed and all are used → **Data Coupling** (best).',
            '(b) An entire composite object (`Customer`) is passed even though only one field (`city`) is needed → **Stamp Coupling**.',
            '(c) The `flag` parameter directly controls internal branching logic inside `generateReport` → **Control Coupling**.',
            '(d) Both modules share and mutate the same global variable `totalRevenue` → **Common Coupling**.'
          ],
          answer: '(a) Data Coupling, (b) Stamp Coupling, (c) Control Coupling, (d) Common Coupling.',
          verify: 'Order them from best to worst: Data (a) > Stamp (b) > Control (c) > Common (d).'
        },
        {
          t: 'example',
          n: '7.2',
          level: 3,
          title: 'Refactoring High Coupling Down to Data Coupling',
          problem: 'A payroll system has a global array `g_salaries[]` and a global flag `g_isBonusMonth`. Function `payAll()` reads both globals directly, and `hrModule()` directly alters `g_isBonusMonth`. What coupling exists now, and how do you refactor it to achieve **Data Coupling**?',
          recognise: 'Shared mutable global variables = Common Coupling (rank 5, poor).',
          method: 'Eliminate global state and pass only the exact required data values as explicit parameters.',
          steps: [
            '**Current Coupling:** `payAll()` and `hrModule()` share global variables (`g_salaries`, `g_isBonusMonth`), creating **Common Coupling** (and using `g_isBonusMonth` as a switch also introduces **Control Coupling**).',
            '**Refactoring Step 1:** Remove the global variables and keep salary records encapsulated inside a `PayrollStore` module.',
            '**Refactoring Step 2:** Replace `payAll()` with pure data-driven helpers such as `computeNetPay(baseSalary, bonusAmount, taxRate)` where every input is an explicit primitive value and the computed result is returned cleanly.',
            '**Result:** Coupling drops from **Common** (rank 5) all the way to **Data Coupling** (rank 1 — best), making unit testing trivial.'
          ],
          answer: 'Current: Common Coupling (with Control flag). Fix: eliminate globals and pass explicit primitive values (`baseSalary`, `bonusAmount`, `taxRate`) to achieve Data Coupling.',
          verify: 'After refactoring, changing how HR stores bonus rules no longer silently mutates state inside `computeNetPay`.'
        },
        {
          t: 'hinglish',
          text: '**Hinglish recap:** **Coupling** = do alag modules ke beech ka dependency. **Low Coupling = Best Design!** 6 levels Best se Worst yaad rakho: **Data** (sirf values) → **Stamp** (poora struct bhej diya) → **Control** (flag se control) → **External** (bahari format/port) → **Common** (global variable) → **Content** (sabse ghatiya — dusre ke andar ghus kar code/data badalna).'
        }
      ]
    },
    /* =====================================================================
       TOPIC 8 — Cohesion (All 7 Levels)
       ===================================================================== */
    {
      id: 'se-cohesion',
      title: '8. Cohesion: Measuring Intra-Module Strength (All 7 Levels)',
      level: 3,
      blocks: [
        {
          t: 'p',
          text: 'While Coupling looks *outward* between two different modules, **Cohesion** looks *inward* inside a single module. **Cohesion** measures the **degree to which the statements, functions, and data elements inside one module belong together and contribute to a single, well-defined purpose**. The golden rule is **HIGH COHESION = GOOD**. A highly cohesive module is easy to name cleanly in one verb-noun phrase (e.g., `computeIncomeTax`), easy to test, easy to reuse, and far less likely to break unrelated features when edited.'
        },
        {
          t: 'svg',
          svg: cohesionCouplingSvg,
          title: 'Design Quality Ladders: Cohesion (7 Levels) and Coupling (6 Levels)',
          caption: 'Good software architecture aims for the top of both ladders: Functional Cohesion (highest) paired with Data Coupling (lowest).'
        },
        {
          t: 'h',
          text: 'The 7 Levels of Cohesion — Ranked Best (Highest) to Worst (Lowest)'
        },
        {
          t: 'p',
          text: 'Classic structured design classifies cohesion into **seven levels**, strictly ranked from **BEST (highest cohesion)** to **WORST (lowest cohesion)**:'
        },
        {
          t: 'steps',
          title: 'All 7 Cohesion Levels (Best → Worst)',
          items: [
            '**1. Functional Cohesion (Best / Highest):** Every single element in the module collaborates to perform **one single, well-defined task** — nothing more, nothing less. Example: `calculateSquareRoot(x)` or `verifyAadhaarChecksum(num)`. You can describe it with one exact verb and one object.',
            '**2. Sequential Cohesion (Pipeline Cohesion):** Elements are grouped inside one module because the **output data of one part serves directly as the input data to the next part**, forming a mini data-pipeline. Example: a single module `formatAndSaveOrder()` that first validates raw JSON, passes the validated object to compute totals, and passes the computed totals to format a receipt.',
            '**3. Communicational Cohesion (Informational Cohesion):** Elements perform different operations, but they are grouped together because they all **operate on the same input data or contribute to the same output data structure** (order of execution does *not* matter). Example: a module `processStudentRecord(student)` that independently computes attendance percentage, prints the fee status, and checks library dues — all reading the same `student` record.',
            '**4. Procedural Cohesion:** Elements are grouped together solely because they must execute in a **specific prescribed sequence (control flow order)** — even though they do *not* pass data from one step to the next. Example: `prepareExamHall()` that unlocks the room, turns on CCTV, checks seating charts, and distributes attendance sheets in fixed order.',
            '**5. Temporal Cohesion:** Elements are grouped together *only* because they must all execute at roughly the **same point in time** (order does not strictly matter). Classic examples: `systemInit()` (initializes database pool, loads config, clears temp cache, starts logger at startup) or `emergencyShutdown()` (closes sockets, flushes logs, alerts admin on crash).',
            '**6. Logical Cohesion:** Elements perform **logically similar categories of tasks** (e.g., all input operations or all math operations), and the caller selects *which one* to run by passing a **control flag**. Example: `handleAllIO(mode)` that reads a keyboard if `mode==1`, reads a file if `mode==2`, or writes to a printer if `mode==3`. Logical cohesion almost always forces **Control Coupling**!',
            '**7. Coincidental Cohesion (Worst / Lowest):** Elements inside the module have **no meaningful relationship whatsoever** — they were dumped together purely by accident, convenience, or to avoid repeating three lines of code (classic `miscUtils.js` or `helperStuff()` containing `formatDate()`, `playBeep()`, and `calcGST()`).'
          ]
        },
        {
          t: 'table',
          title: 'Cohesion Reference Table — Best (1) to Worst (7)',
          head: ['Rank', 'Cohesion Level', 'Binding Glue Inside Module', 'Signature Example'],
          rows: [
            ['1 (Best)', '**Functional**', 'One single well-defined task', '`computeCompoundInterest()`'],
            ['2', '**Sequential**', 'Output of Step A = Input of Step B', '`readCSV → parse → writeDB`'],
            ['3', '**Communicational**', 'Same input/output data (order free)', '`studentStats & studentReport(rec)`'],
            ['4', '**Procedural**', 'Fixed control sequence (no data chain)', '`checkLogin → logAudit → openHome`'],
            ['5', '**Temporal**', 'Same execution time (startup/shutdown)', '`initAllSubsystems()`'],
            ['6', '**Logical**', 'Same broad category, picked via flag', '`allMathOps(opCode)`'],
            ['7 (Worst)', '**Coincidental**', 'No logical connection at all', '`miscHelpers()` with random functions']
          ]
        },
        {
          t: 'callout',
          kind: 'shortcut',
          title: 'Cohesion Mnemonic (Best → Worst): "Fresh Students Can Pass Tests Like Champions!"',
          text: '**F**unctional → **S**equential → **C**ommunicational → **P**rocedural → **T**emporal → **L**ogical → **C**oincidental. Notice how the top 3 (**F-S-C**) are **data-focused** (strong), the middle 2 (**P-T**) are **time/order-focused** (moderate), and the bottom 2 (**L-C**) are **weak/arbitrary**.'
        },
        {
          t: 'callout',
          kind: 'mistake',
          title: 'Two Subtlest Cohesion Distinctions in Exams',
          text: '(1) **Sequential vs Communicational:** Both share data, but in **Sequential** the *output* of Step 1 becomes the *input* of Step 2 (order is forced). In **Communicational**, both steps merely read the *same* input record (order can be swapped freely). (2) **Procedural vs Temporal:** Both run related steps around the same time, but in **Procedural** the *order of execution matters* (Step 1 must precede Step 2), whereas in **Temporal** (like startup initialization) the tasks just happen at the *same time* in any order.'
        },
        {
          t: 'example',
          n: '8.1',
          level: 2,
          title: 'Classifying Cohesion Types in Real Module Descriptions',
          problem: 'Identify the exact level of cohesion for each module: (a) `bootUp()` opens the config file, resets error counters, and clears old temp files whenever the server starts; (b) `validateAndEncryptPayload()` validates raw bytes, passes the validated buffer to compress it, and passes the compressed buffer to encrypt it; (c) `updateProfileAndSendSummary(user)` updates the address field of `user` and emails a profile summary built from the same `user` object; (d) `fileAndNetworkUtils()` contains `zipFile()`, `pingHost()`, and `convertRupeesToWords()`.',
          recognise: 'Startup/same time → Temporal; output-to-input chain → Sequential; same data structure → Communicational; random grab-bag → Coincidental.',
          method: 'Ask *why* the statements live in the same module: single task, data pipeline, shared data, fixed order, same time, same category, or no reason.',
          steps: [
            '(a) All three tasks are grouped solely because they execute at server startup → **Temporal Cohesion** (rank 5).',
            '(b) Output of validation feeds compression, whose output feeds encryption (data pipeline) → **Sequential Cohesion** (rank 2).',
            '(c) Both actions operate on the exact same `user` data structure without one feeding the other\'s output → **Communicational Cohesion** (rank 3).',
            '(d) Zipping files, pinging hosts, and converting currency to words have zero relationship → **Coincidental Cohesion** (rank 7, worst).'
          ],
          answer: '(a) Temporal, (b) Sequential, (c) Communicational, (d) Coincidental.',
          verify: 'Rank from best to worst: Sequential (b) > Communicational (c) > Temporal (a) > Coincidental (d).'
        },
        {
          t: 'example',
          n: '8.2',
          level: 3,
          title: 'Why High Cohesion Naturally Leads to Low Coupling',
          problem: 'A legacy module `doEverything(mode, studentObj)` handles fee payment (`mode=1`), attendance marking (`mode=2`), and admit-card printing (`mode=3`) while updating a global variable `g_lastAction`. Identify its cohesion and coupling, and explain what happens when we split it into three single-purpose modules.',
          recognise: 'Flag-selected category = Logical Cohesion + Control Coupling; global variable = Common Coupling.',
          method: 'Diagnose both metrics before and after decomposition.',
          steps: [
            '**Before splitting:** Grouping three different student operations selected by a `mode` flag gives **Logical Cohesion** (poor, rank 6) and forces **Control Coupling** (passing `mode`), **Stamp Coupling** (passing full `studentObj`), and **Common Coupling** (`g_lastAction`).',
            '**After splitting:** Create three focused functions: `recordFee(studentId, amount)`, `markAttendance(studentId, date, status)`, and `printAdmitCard(rollNo, centreCode)`.',
            '**Result:** Each new module performs **one exact task** (**Functional Cohesion**, rank 1) and accepts only the minimal primitive parameters it actually needs (**Data Coupling**, rank 1) with no global state.'
          ],
          answer: 'Before: Logical Cohesion + Common/Control/Stamp Coupling. After splitting: Functional Cohesion + Data Coupling.',
          verify: 'This proves the classic design principle: raising cohesion toward Functional almost automatically lowers coupling toward Data.'
        },
        {
          t: 'hinglish',
          text: '**Hinglish recap:** **Cohesion** = ek hi module ke andar ki unity. **High Cohesion = Best!** 7 levels Best se Worst: **Functional** (ek exact kaam) → **Sequential** (A ka output = B ka input) → **Communicational** (same data par kaam) → **Procedural** (fixed order) → **Temporal** (ek hi time par, jaise startup) → **Logical** (flag se same category) → **Coincidental** (kachra / random mix — sabse bura).'
        }
      ]
    },

    /* =====================================================================
       TOPIC 9 — Function-Oriented vs Object-Oriented Design
       ===================================================================== */
    {
      id: 'se-fod-vs-ood',
      title: '9. Function-Oriented Design (Structure Charts) vs Object-Oriented Design (SOLID)',
      level: 3,
      blocks: [
        {
          t: 'p',
          text: 'Once requirements are analysed, software engineers follow one of two major design paradigms to organize the system architecture: **Function-Oriented Design (FOD)** (also called Structured Design) or **Object-Oriented Design (OOD)**. Understanding how each paradigm decomposes a problem — and when each shines — is central to syllabus unit SE.3.'
        },
        {
          t: 'h',
          text: '1. Function-Oriented Design (Top-Down Decomposition & Structure Charts)'
        },
        {
          t: 'p',
          text: 'In **Function-Oriented Design**, the fundamental building block is a **function (procedure)** that transforms input data into output data, while system state is kept in centralized/shared data stores or passed between functions. FOD uses **Top-Down Functional Decomposition**: start with one high-level root function (representing the entire system) and recursively break it into smaller sub-functions until every leaf function is trivial to code.'
        },
        {
          t: 'p',
          text: 'The primary design blueprint of FOD is the **Structure Chart** (introduced by Yourdon & Constantine). A Structure Chart is a hierarchical tree of rectangular **modules** connected by calling lines showing *who calls whom*. Along each calling line, two small arrow annotations appear: a **Data Couple** (arrow with an **open/hollow circle** tail) representing data passed between modules, and a **Control Flag** (arrow with a **filled/black circle** tail) representing status/control signals. A **curved arrow** across outgoing lines denotes a **loop**, a **small diamond** denotes a **conditional call (decision)**, and a rectangle with **double vertical sidebars** denotes a **predefined library module**.'
        },
        {
          t: 'h',
          text: 'DFD-to-Structure-Chart Mapping: Transform vs Transaction Analysis'
        },
        {
          t: 'p',
          text: 'Structured Design systematically derives a Structure Chart from a Level-1/Level-2 DFD using two techniques:'
        },
        {
          t: 'list',
          items: [
            '**Transform Analysis:** Used when the DFD has a linear "pipeline" shape — raw inputs enter (**Afferent / Input branch**), get processed by a **Central Transform** (core computation), and leave as formatted outputs (**Efferent / Output branch**). The Structure Chart puts a root controller at the top calling three sub-trees: *Get Input*, *Transform Data*, and *Produce Output*.',
            '**Transaction Analysis:** Used when a single incoming **transaction** (such as an ATM menu choice or an HTTP request type) hits a **Transaction Centre** and dispatches execution to **one of many parallel action paths** (Deposit, Withdraw, Balance Enquiry, PIN Change). The Structure Chart puts a dispatcher module at the top that branches to one dedicated handler module per transaction type.'
          ]
        },
        {
          t: 'p',
          text: 'Two important Structure Chart quality metrics are frequently tested: **Fan-In** (the number of superior modules that directly *call* a given module — **High Fan-In is GOOD** because it indicates high reuse of clean utility modules!) and **Fan-Out** (the number of subordinate modules directly *called by* a given module — **Low-to-Moderate Fan-Out is GOOD**, ideally 3–7; excessively high Fan-Out means a "God controller" module is trying to manage too many subordinates at once).'
        },
        {
          t: 'callout',
          kind: 'recognise',
          title: 'Fan-In vs Fan-Out Exam Rule',
          text: '**High Fan-In = Good** (many modules reuse this clean helper, e.g., `validateEmail()`). **Low Fan-Out = Good** (each module controls only a manageable handful of subordinates, avoiding bloated complexity).'
        },
        {
          t: 'h',
          text: '2. Object-Oriented Design (OOD) & SOLID Principles'
        },
        {
          t: 'p',
          text: 'In **Object-Oriented Design**, the fundamental building block is an **Object** — an autonomous entity that **encapsulates both its private state (attributes) and the operations (methods) that act on that state**. Objects collaborate by **message passing** (calling each other\'s public methods). Rather than pure top-down splitting, OOD naturally blends **bottom-up** (identifying reusable domain classes like `Account`, `Student`, `Invoice`) with **top-down** architectural layering. Core pillars — **Abstraction, Encapsulation, Inheritance, and Polymorphism** — naturally enforce **Information Hiding**, **High Cohesion**, and **Low Coupling**.'
        },
        {
          t: 'p',
          text: 'Modern OOD quality is codified by Robert C. Martin\'s **five SOLID principles**:'
        },
        {
          t: 'list',
          items: [
            '**S — Single Responsibility Principle (SRP):** A class should have **only one reason to change** (directly corresponds to **Functional Cohesion**!).',
            '**O — Open/Closed Principle (OCP):** Software entities should be **open for extension, but closed for modification** (add new behaviours via subclasses/interfaces rather than editing tested core code).',
            '**L — Liskov Substitution Principle (LSP):** Objects of a subclass must be **substitutable** for objects of their superclass without breaking program correctness.',
            '**I — Interface Segregation Principle (ISP):** Clients should not be forced to depend on large "fat" interfaces containing methods they do not use; prefer small, focused interfaces.',
            '**D — Dependency Inversion Principle (DIP):** High-level modules should not depend on low-level concrete modules; **both should depend on abstractions (interfaces)** (minimizing coupling!).'
          ]
        },
        {
          t: 'table',
          title: 'Function-Oriented Design (FOD) vs Object-Oriented Design (OOD)',
          head: ['Dimension', 'Function-Oriented Design (FOD)', 'Object-Oriented Design (OOD)'],
          rows: [
            ['Basic unit of abstraction', 'Function / Procedure', 'Object / Class (data + methods together)'],
            ['Design approach', 'Primarily **Top-Down** functional decomposition', 'Primarily **Bottom-Up** (domain objects) + iterative'],
            ['Data handling', 'Centralized / shared data passed to functions', 'Decentralized & **encapsulated** inside each object'],
            ['Primary design tools', 'DFDs, Data Dictionary, **Structure Charts**', '**UML** (Class, Sequence, Use Case, Activity diagrams)'],
            ['Reuse & maintainability', 'Harder when data formats change across functions', 'High reuse via inheritance, composition & polymorphism'],
            ['Typical languages', 'C, Pascal, Fortran, COBOL', 'Java, C++, Python, C#, Kotlin']
          ]
        },
        {
          t: 'example',
          n: '9.1',
          level: 3,
          title: 'Transform vs Transaction Analysis & Fan-In/Fan-Out Evaluation',
          problem: '(a) An automated payroll batch job reads timecards from a file, computes gross pay and deductions, and prints salary slips. Should the designer apply **Transform Analysis** or **Transaction Analysis** to build its Structure Chart? (b) A banking portal receives a user request and routes it to one of six independent modules: `Transfer`, `PayBill`, `ViewStatement`, `OpenFD`, `BlockCard`, or `RequestCheque`. Which analysis applies here? (c) In the resulting Structure Chart, utility module `logAuditEvent()` is called by 9 different modules, while `mainController()` directly calls 18 sub-modules. Evaluate both Fan-In and Fan-Out.',
          recognise: 'Linear input → process → output pipeline = Transform Analysis; single request dispatched to 1 of N branches = Transaction Analysis; High Fan-In = good, High Fan-Out = bad.',
          method: 'Match each DFD topology to its analysis rule, then apply the Fan-In/Fan-Out heuristics.',
          steps: [
            '(a) The payroll batch flows linearly from Input (read timecards) → Central Transform (compute pay/deductions) → Output (print slips) → **Transform Analysis**.',
            '(b) The portal dispatches an incoming request to one of six parallel transaction handlers → **Transaction Analysis**.',
            '(c) `logAuditEvent()` has **Fan-In = 9 (High Fan-In → Good)** because it shows strong reuse of a single clean logging component. `mainController()` has **Fan-Out = 18 (Very High Fan-Out → Poor)**, indicating excessive complexity; it should be refactored by introducing intermediate manager modules to bring Fan-Out down to ~3–7.'
          ],
          answer: '(a) Transform Analysis; (b) Transaction Analysis; (c) High Fan-In of 9 is good (reuse); High Fan-Out of 18 is poor (overloaded controller).',
          verify: 'Remember: Fan-In counts incoming callers (higher = more reuse = good); Fan-Out counts outgoing callees (lower/moderate = simpler control = good).'
        },
        {
          t: 'hinglish',
          text: '**Hinglish recap:** **FOD** = Top-Down functions + Structure Charts (**Transform** = linear input-process-output; **Transaction** = ek request se multiple branches). **High Fan-In achha** (reuse), **High Fan-Out bura** (zyada bojh). **OOD** = Objects (data + methods saath mein encapsulated) + UML + **SOLID** (S = Single Responsibility, O = Open/Closed, L = Liskov, I = Interface Segregation, D = Dependency Inversion).'
        }
      ]
    },

    /* =====================================================================
       TOPIC 10 — Exam Facts, SE Process/Design Traps & Revision Strategy
       ===================================================================== */
    {
      id: 'se-exam-traps-revision',
      title: '10. Exam Facts, Classic SE Traps and Revision Strategy',
      level: 2,
      blocks: [
        {
          t: 'p',
          text: 'Bihar STET Paper II and BPSC TRE CS questions on Software Engineering are rarely about long coding exercises — they test **razor-sharp conceptual precision**, **exact rankings**, **diagram rules**, and **scenario-to-model matching**. Over 80% of mistakes happen because candidates mix up two closely paired concepts (like Verification vs Validation, `«include»` vs `«extend»`, or High Cohesion vs Low Coupling). Use this final topic as your pre-exam shield.'
        },
        {
          t: 'h',
          text: 'Ten Classic Exam Traps (and How to Never Fall for Them)'
        },
        {
          t: 'table',
          title: 'Top 10 Software Engineering Exam Traps',
          head: ['Trap #', 'What Students Mistakenly Pick', 'The Exact Textbook Truth'],
          rows: [
            ['1', 'Good design = High Coupling + Low Cohesion', '**WRONG!** Good design = **HIGH Cohesion + LOW Coupling** (strong inside, loose between).'],
            ['2', 'Software wears out like hardware on the bathtub curve', '**WRONG!** Software **does not wear out**; it **deteriorates** due to repeated changes/maintenance.'],
            ['3', 'Waterfall is best for risky or unclear projects', '**WRONG!** **Spiral Model (Barry Boehm)** is **risk-driven**; Prototyping handles unclear requirements; Waterfall needs **fixed, clear** requirements.'],
            ['4', 'Context Diagram (Level-0 DFD) shows databases/data stores', '**WRONG!** Level-0 Context DFD has **exact 1 Process (`0`)**, External Entities, and **ZERO Data Stores**.'],
            ['5', 'DFD shows loops, `if-else` branches, and execution order', '**WRONG!** DFD shows **data flow only** (not control flow); flowcharts/activity diagrams show control flow.'],
            ['6', '`«include»` is optional and `«extend»` is mandatory', '**WRONG!** **`«include»` = MANDATORY** (Base → Sub); **`«extend»` = OPTIONAL** (Extension → Base).'],
            ['7', 'Filled diamond = Aggregation; Hollow diamond = Composition', '**WRONG!** **Hollow (empty) diamond = Aggregation** (weak); **Filled (solid) diamond = Composition** (strong lifecycle).'],
            ['8', 'Verification = "building the right product"', '**WRONG!** **Verification** = *"building the product **right**"* (static, vs spec). **Validation** = *"building the **right** product"* (dynamic, vs user needs).'],
            ['9', 'Scrum Master prioritizes the Product Backlog', '**WRONG!** **Product Owner** owns and prioritizes the Product Backlog; **Scrum Master** coaches the process and removes blockers.'],
            ['10', 'High Fan-Out is desirable in Structure Charts', '**WRONG!** **High Fan-In** is desirable (reuse); **Low/Moderate Fan-Out** is desirable (simplicity).']
          ]
        },
        {
          t: 'callout',
          kind: 'exam',
          title: 'Rapid-Fire Numbers & Authors to Memorize Cold',
          text: '• **Software Crisis coined:** 1968 NATO Conference (Garmisch).\n• **Waterfall Model:** Winston Royce (1970).\n• **Spiral Model (4 quadrants, risk-driven):** Barry Boehm (1986).\n• **RAD target delivery window:** 60–90 days (James Martin, 1991).\n• **Agile Manifesto:** 2001 (4 values, 12 principles).\n• **Scrum Sprint length:** 1–4 weeks; **Daily Stand-up:** 15 minutes.\n• **SRS Standard:** IEEE Std 830.\n• **Decision Table exhaustive rules:** `2^{n}` for `n` binary conditions.\n• **Maintenance share of total lifecycle cost:** ~60%–70% (Perfective is largest).\n• **Coupling levels:** 6 (Data best → Content worst). **Cohesion levels:** 7 (Functional best → Coincidental worst).'
        },
        {
          t: 'example',
          n: '10.1',
          level: 2,
          title: 'Multi-Concept Rapid Audit (STET / BPSC TRE Style)',
          problem: 'Evaluate these four statements as **True** or **False** and correct every False statement: (a) A Level-0 Context Diagram for an E-Library can contain 3 processes and 2 data stores. (b) In a decision table with 5 independent binary conditions, there are 32 rules. (c) Passing a whole `Employee` struct when a function only needs `employee.salary` is an example of Data Coupling. (d) In Scrum, the Sprint Retrospective inspects the product increment with external stakeholders.',
          recognise: 'Test each statement directly against the exact rules of DFD Level 0, Decision Tables (`2^{n}`), Coupling levels, and Scrum ceremonies.',
          method: 'Check each claim one by one and cite the exact rule.',
          steps: [
            '(a) **FALSE.** A Level-0 Context Diagram always contains **exactly 1 process (`0`)** and **0 data stores** (sub-processes and data stores appear from Level 1 onward).',
            '(b) **TRUE.** For `n = 5` binary conditions, exhaustive rules = `2^{5} = 32`.',
            '(c) **FALSE.** Passing an entire composite structure when only one field is needed is **Stamp Coupling**, not Data Coupling (Data Coupling passes only the needed primitive `salary`).',
            '(d) **FALSE.** Inspecting the product increment with stakeholders is the **Sprint Review**; the **Sprint Retrospective** is an internal team meeting to improve the *process*.'
          ],
          answer: '(a) False (1 process, 0 data stores), (b) True (`2^{5} = 32`), (c) False (Stamp Coupling), (d) False (Sprint Review demos the product).',
          verify: 'Three of the four statements are classic distractor traps — catching all three cleanly shows exam readiness.'
        },
        {
          t: 'h',
          text: 'Three-Pass Revision Strategy for Full Marks'
        },
        {
          t: 'steps',
          title: 'How to Revise SE.1, SE.2 and SE.3 in 30 Minutes Before the Exam',
          items: [
            '**Pass 1 — Ladders & Tables (10 min):** Write the 7 Cohesion levels (`F-S-C-P-T-L-C`) and 6 Coupling levels (`D-S-C-E-C-C`) from memory on a blank sheet. Check the SDLC Master Comparison table (Waterfall, Prototyping, Incremental, Spiral, RAD, V-Model) and TELOS feasibility.',
            '**Pass 2 — Diagrams & Symbols (10 min):** Redraw from memory: (1) Boehm\'s 4 Spiral quadrants, (2) DFD 4 symbols + 3 illegal flows, (3) UML `«include»` vs `«extend»` arrows, (4) Aggregation (hollow ◇) vs Composition (filled ◆), and (5) Activity Fork/Join bars.',
            '**Pass 3 — Drill All 38 Practice MCQs & 18 Flashcards (10 min):** Time yourself at 30 seconds per MCQ. Re-read the explanation for any missed question immediately and tag which of the 10 traps caused the slip.'
          ]
        },
        {
          t: 'callout',
          kind: 'trap',
          title: 'One-Line Exam Mantra',
          text: 'Whenever two options look close on an SE MCQ, ask: **Does this maximize Cohesion, minimize Coupling, catch defects earlier, and separate WHAT (Requirements) from HOW (Design)?** That single filter eliminates 90% of distractors.'
        },
        {
          t: 'hinglish',
          text: '**Hinglish recap:** Exam hall mein bas ye 5 golden lines mat bhoolna: (1) **High Cohesion + Low Coupling = Best Design**; (2) **Spiral = Risk-Driven (Boehm)**; (3) **Context DFD = 1 Process, 0 Data Stores**; (4) **`«include»` = Mandatory, `«extend»` = Optional**; (5) **Verification = Building product right, Validation = Building right product**. Ab neeche diye 38 MCQs aur 18 Flashcards solve karke apna score lock karo!'
        }
      ]
    }
  ],

  summary: {
    points: [
      'Software is engineered (not manufactured), does not physically wear out (it deteriorates from change requests), and is largely custom-built; maintenance accounts for 60%–70% of total lifecycle cost.',
      'The 6 SDLC phases are Planning & Feasibility, Requirement Analysis (SRS = WHAT), Design (SDD = HOW), Coding, Testing, and Deployment & Maintenance (Corrective, Adaptive, Perfective, Preventive).',
      'Classical models: Waterfall (fixed requirements), Prototyping (throwaway vs evolutionary for unclear needs), Incremental (working slices), Boehm\'s Spiral (4 quadrants, risk-driven for large/risky projects), RAD (60–90 days via reuse), V-Model (Verification ↔ Validation pairs).',
      'Agile Manifesto (2001) has 4 values and 12 principles. Scrum uses Product Owner, Scrum Master, Dev Team, 1–4 week Sprints, 15-min Daily Stand-up, Sprint Review (product), and Sprint Retrospective (process). XP emphasizes Pair Programming, TDD (Red-Green-Refactor), CI, and Refactoring.',
      'Feasibility covers TELOS (Technical, Economic, Legal, Operational, Schedule). IEEE 830 SRS separates Functional (WHAT) from Non-Functional (HOW WELL) requirements and requires Unambiguous, Complete, Verifiable, Consistent, and Traceable specifications.',
      'DFDs use 4 symbols (External Entity, Process, Data Store, Data Flow). Level-0 Context Diagram has exactly 1 process and 0 data stores; every flow must touch a process, and child DFDs must balance with their parent. Decision Tables have `2^{n}` exhaustive rules for `n` binary conditions.',
      'UML splits into Structural (Class, Object, Component, Deployment) and Behavioural (Use Case, Sequence, Activity, State Machine). Use Case: `«include»` is mandatory (Base → Sub), `«extend»` is optional (Ext → Base). Class: hollow diamond = Aggregation (weak), filled diamond = Composition (strong).',
      'Good design maximizes Cohesion (7 levels: Functional > Sequential > Communicational > Procedural > Temporal > Logical > Coincidental) and minimizes Coupling (6 levels: Data < Stamp < Control < External < Common < Content).',
      'Function-Oriented Design uses top-down decomposition and Structure Charts (Transform vs Transaction analysis; High Fan-In good, Low Fan-Out good). Object-Oriented Design encapsulates state + behaviour in objects and follows SOLID principles.'
    ],
    terms: [
      ['SDLC', 'Software Development Life Cycle — structured sequence of phases from Feasibility/Planning through Maintenance.'],
      ['Spiral Model', 'Barry Boehm\'s risk-driven iterative process model organized into 4 quadrants per loop.'],
      ['Verification vs Validation', 'Verification = "building the product right" (against specs); Validation = "building the right product" (against user needs).'],
      ['Scrum Master', 'Servant-leader who enforces Scrum practices and removes team impediments (does not prioritize the Product Backlog).'],
      ['SRS (IEEE 830)', 'Software Requirements Specification — formal contract specifying WHAT the system must do and its quality constraints.'],
      ['Context Diagram (Level-0 DFD)', 'Highest-level DFD showing the entire system as 1 process (`0`), all external entities, and 0 data stores.'],
      ['Decision Table', 'Four-quadrant matrix mapping combinations of conditions (`2^{n}` rules for `n` binary conditions) to actions.'],
      ['Aggregation vs Composition', 'Aggregation (hollow ◇) = weak "has-a" where parts survive independently; Composition (filled ◆) = strong "part-of" with shared lifecycle.'],
      ['Coupling', 'Degree of interdependence between two modules; lower coupling is better (Data best, Content worst).'],
      ['Cohesion', 'Degree to which elements within a single module belong together; higher cohesion is better (Functional best, Coincidental worst).']
    ],
    mistakes: [
      'Reversing the design goal as "High Coupling and Low Cohesion" instead of **High Cohesion and Low Coupling**.',
      'Drawing Data Stores or multiple processes inside a Level-0 Context DFD, or connecting Entity → Data Store directly without a Process.',
      'Confusing `«include»` (mandatory, arrow Base → Sub) with `«extend»` (optional, arrow Extension → Base).',
      'Swapping Hollow Diamond (Aggregation) and Filled Diamond (Composition) in UML Class diagrams.',
      'Mixing up Scrum Sprint Review (inspecting the product with stakeholders) and Sprint Retrospective (inspecting team process internally).',
      'Saying High Fan-Out is good — High **Fan-In** (reuse) is good, whereas High Fan-Out means excessive complexity.'
    ]
  },

  formulaSheet: [
    ['Communication channels in a team of n developers (Brooks\'s Law)', 'C = n(n − 1) / 2'],
    ['Exhaustive rules in a binary (limited-entry) Decision Table', 'R = 2^{n}  (for n independent Yes/No conditions)'],
    ['Exhaustive rules in a multi-valued (extended-entry) Decision Table', 'R = k_{1} × k_{2} × ... × k_{n}'],
    ['Optimal Design Quality Rule', 'Cohesion → Maximize (Functional) | Coupling → Minimize (Data)'],
    ['Coupling Ranking (Best 1 → Worst 6)', 'Data → Stamp → Control → External → Common → Content'],
    ['Cohesion Ranking (Best 1 → Worst 7)', 'Functional → Sequential → Communicational → Procedural → Temporal → Logical → Coincidental'],
    ['Structure Chart Fan-In / Fan-Out Heuristic', 'High Fan-In (reuse = Good) | Low–Moderate Fan-Out (3–7 = Good)'],
    ['Feasibility Dimensions Acronym', 'TELOS = Technical, Economic, Legal, Operational, Schedule']
  ],

  exam: {
    focus: [
      'Software characteristics (bathtub curve / deterioration vs wear-out) and the 4 types of maintenance (especially Perfective).',
      'Scenario-based selection among Waterfall, Prototyping, Incremental, Spiral (Boehm\'s 4 quadrants), RAD (60–90 days), and V-Model (Verification ↔ Validation).',
      'Agile Manifesto values, Scrum roles (PO vs SM vs Dev Team), Sprint ceremonies (Review vs Retrospective, 15-min Stand-up), and XP practices (TDD, Pair Programming).',
      'TELOS feasibility, Functional vs Non-Functional requirements, and IEEE 830 SRS qualities.',
      'DFD symbols, Level-0 Context rules (1 process, 0 data stores), illegal flows, balancing, Data Dictionary symbols, and `2^{n}` Decision Table numericals.',
      'UML Structural vs Behavioural classification, `«include»` vs `«extend»`, Aggregation vs Composition, Sequence lifelines, and Activity fork/join/swimlanes.',
      'Exact ordering and code identification of all 6 Coupling levels and all 7 Cohesion levels, plus FOD (Structure Charts, Transform/Transaction, Fan-In/Fan-Out) vs OOD (SOLID).'
    ],
    note: 'No official STET/TRE PYQ texts are included because verified papers with official keys are not in the repository; all 38 practice items below are AI-generated (labelled).'
  },

  sources: [
    { label: 'Ian Sommerville, Software Engineering, 10th ed. (Chapters 1, 2, 3, 4, 5, 7)' },
    { label: 'Roger S. Pressman & Bruce R. Maxim, Software Engineering: A Practitioner\'s Approach, 8th ed. (Chapters 1–4, 8–12)' },
    { label: 'Pankaj Jalote, An Integrated Approach to Software Engineering, 3rd ed. (Chapters 2, 3, 5, 6)' },
    { label: 'Rajib Mall, Fundamentals of Software Engineering, 5th ed. (Chapters 1–7)' },
    { label: 'IEEE Std 830-1998: Recommended Practice for Software Requirements Specifications' },
    { label: 'OMG Unified Modeling Language (UML) Specification, Version 2.5.1' }
  ],

  practice: [
    { id: 'p1', type: 'mcq', difficulty: 'E', q: 'Which statement accurately describes the failure-rate behaviour of software compared to physical hardware?', options: ['Software wears out faster than hardware due to CPU heat', 'Software does not physically wear out, but deteriorates over time due to repeated changes', 'Software follows the exact hardware bathtub curve with mechanical fatigue', 'Software failure rate drops to zero after coding and never rises again'], answer: 1, explain: 'Software has no physical friction so it never wears out; instead, repeated maintenance patches introduce side-effect defects, causing architectural deterioration.', label: 'AI-generated practice' },
    { id: 'p2', type: 'mcq', difficulty: 'E', q: 'The term "Software Crisis" was formally coined at which landmark 1968 event?', options: ['IEEE Software Congress in New York', 'NATO Software Engineering Conference in Garmisch', 'ACM Turing Symposium in London', 'DARPA Systems Summit in Washington'], answer: 1, explain: 'The 1968 NATO Software Engineering Conference in Garmisch, Germany coined "Software Crisis" and launched Software Engineering as a discipline.', label: 'AI-generated practice' },
    { id: 'p3', type: 'mcq', difficulty: 'M', q: 'According to Brooks\'s Law ("The Mythical Man-Month"), adding more programmers to an already late software project:', options: ['Cuts remaining time proportionally', 'Has no effect on schedule', 'Makes the project even later due to onboarding and communication overhead', 'Eliminates the need for system testing'], answer: 2, explain: 'New developers require training from existing staff and increase communication paths as n(n − 1)/2, delaying a late project further.', label: 'AI-generated practice' },
    { id: 'p4', type: 'mcq', difficulty: 'E', q: 'Which SDLC phase typically consumes the largest share (60%–70%) of total software lifecycle cost?', options: ['Requirement Analysis', 'Software Design', 'Coding', 'Maintenance'], answer: 3, explain: 'Post-deployment maintenance accounts for 60%–70% of total lifecycle cost, with Perfective maintenance being the largest component.', label: 'AI-generated practice' },
    { id: 'p5', type: 'mcq', difficulty: 'M', q: 'Modifying an existing live application so that it runs on a newly released operating system version is an example of:', options: ['Corrective maintenance', 'Adaptive maintenance', 'Perfective maintenance', 'Preventive maintenance'], answer: 1, explain: 'Adaptive maintenance adjusts software to changes in its external environment (OS, hardware, database, or regulatory changes).', label: 'AI-generated practice' },
    { id: 'p6', type: 'mcq', difficulty: 'E', q: 'Which SDLC process model is most appropriate when requirements are completely clear, stable, and unlikely to change?', options: ['Waterfall Model', 'Spiral Model', 'Extreme Programming', 'Throwaway Prototyping'], answer: 0, explain: 'The linear sequential Waterfall model works best when requirements are frozen and well-understood upfront.', label: 'AI-generated practice' },
    { id: 'p7', type: 'mcq', difficulty: 'E', q: 'Barry Boehm\'s Spiral Model is uniquely characterized by its explicit focus on:', options: ['Eliminating all documentation', 'Risk analysis in every iteration', 'Finishing every project within 60 days', 'Single-pass linear coding without feedback'], answer: 1, explain: 'Boehm\'s Spiral Model places explicit Risk Analysis and prototyping in Quadrant 2 of every loop.', label: 'AI-generated practice' },
    { id: 'p8', type: 'mcq', difficulty: 'M', q: 'In Boehm\'s Spiral Model diagram, what do the radial dimension and the angular dimension represent respectively?', options: ['Progress and cumulative cost', 'Cumulative cost and progress in completing a cycle', 'Number of developers and lines of code', 'Defect count and testing hours'], answer: 1, explain: 'Radius represents cumulative cost incurred so far; angle represents progress made in completing each spiral cycle.', label: 'AI-generated practice' },
    { id: 'p9', type: 'mcq', difficulty: 'M', q: 'In the V-Model, Acceptance Testing on the right arm directly validates which phase on the left arm?', options: ['Module (Low-Level) Design', 'Architectural Design', 'System Design', 'Requirements Analysis'], answer: 3, explain: 'V-Model top-to-bottom pairs: Requirements ↔ Acceptance Testing, System Design ↔ System Testing, Architectural Design ↔ Integration Testing, Module Design ↔ Unit Testing.', label: 'AI-generated practice' },
    { id: 'p10', type: 'mcq', difficulty: 'M', q: 'Which process model relies on reusable components, 4GL/CASE tools, and parallel teams to deliver modular business apps in 60–90 days?', options: ['RAD Model', 'Classical Waterfall', 'V-Model', 'Cleanroom Model'], answer: 0, explain: 'Rapid Application Development (RAD) targets 60–90 day delivery using component reuse and parallel teams.', label: 'AI-generated practice' },
    { id: 'p11', type: 'mcq', difficulty: 'M', q: 'What is the key difference between Throwaway Prototyping and Evolutionary Prototyping?', options: ['Throwaway prototypes are coded in assembly; evolutionary in Python', 'Throwaway prototypes are discarded after clarifying requirements, whereas evolutionary prototypes are refined into the final product', 'Evolutionary prototypes never involve customer feedback', 'Throwaway prototypes skip requirement elicitation'], answer: 1, explain: 'Throwaway prototypes exist purely to clarify vague requirements and are then discarded; evolutionary prototypes grow into the final production system.', label: 'AI-generated practice' },
    { id: 'p12', type: 'mcq', difficulty: 'E', q: 'Which of the following is one of the four core values of the Agile Manifesto (2001)?', options: ['Comprehensive documentation over working software', 'Contract negotiation over customer collaboration', 'Responding to change over following a plan', 'Processes and tools over individuals and interactions'], answer: 2, explain: 'The Agile Manifesto values: Individuals & interactions, Working software, Customer collaboration, and Responding to change.', label: 'AI-generated practice' },
    { id: 'p13', type: 'mcq', difficulty: 'E', q: 'In Scrum, who is responsible for owning and prioritizing the Product Backlog?', options: ['Scrum Master', 'Product Owner', 'Lead QA Tester', 'Database Administrator'], answer: 1, explain: 'The Product Owner represents stakeholders and owns/prioritizes the Product Backlog; the Scrum Master coaches the process and removes impediments.', label: 'AI-generated practice' },
    { id: 'p14', type: 'mcq', difficulty: 'E', q: 'What is the standard maximum time-box for a Scrum Daily Stand-up (Daily Scrum) meeting?', options: ['5 minutes', '15 minutes', '45 minutes', '2 hours'], answer: 1, explain: 'The Daily Scrum is strictly time-boxed to 15 minutes so the team can sync quickly and resume work.', label: 'AI-generated practice' },
    { id: 'p15', type: 'mcq', difficulty: 'M', q: 'Which Scrum ceremony focuses on inspecting the team\'s internal workflow and process to plan improvements for the next Sprint?', options: ['Sprint Planning', 'Daily Scrum', 'Sprint Review', 'Sprint Retrospective'], answer: 3, explain: 'Sprint Review inspects the *product* with stakeholders; Sprint Retrospective inspects the *process* internally.', label: 'AI-generated practice' },
    { id: 'p16', type: 'mcq', difficulty: 'M', q: 'In Extreme Programming (XP), Test-Driven Development (TDD) follows which repeating three-step cycle?', options: ['Plan → Code → Deploy', 'Red → Green → Refactor', 'Design → Compile → Release', 'Document → Review → Archive'], answer: 1, explain: 'TDD writes a failing test (Red), writes minimal code to pass it (Green), and cleans up structure while keeping tests passing (Refactor).', label: 'AI-generated practice' },
    { id: 'p17', type: 'mcq', difficulty: 'M', q: 'In XP Pair Programming, what are the roles of the two developers sharing one workstation?', options: ['Manager and Coder', 'Driver (types code) and Navigator (reviews & thinks strategically)', 'Tester and Debugger', 'Architect and Client'], answer: 1, explain: 'The Driver writes the code at the keyboard while the Navigator continuously reviews logic, edge cases, and design.', label: 'AI-generated practice' },
    { id: 'p18', type: 'mcq', difficulty: 'E', q: 'Evaluating Cost-Benefit Analysis (CBA), ROI, and payback period belongs to which feasibility study dimension?', options: ['Technical feasibility', 'Economic feasibility', 'Operational feasibility', 'Legal feasibility'], answer: 1, explain: 'Economic feasibility assesses whether financial benefits outweigh development and operating costs (CBA, ROI, NPV, Payback Period).', label: 'AI-generated practice' },
    { id: 'p19', type: 'mcq', difficulty: 'M', q: 'Checking whether office clerks will resist adopting a new computerized portal falls under:', options: ['Technical feasibility', 'Schedule feasibility', 'Operational feasibility', 'Legal feasibility'], answer: 2, explain: 'Operational feasibility evaluates user acceptance, organizational fit, and whether people will actually use the system.', label: 'AI-generated practice' },
    { id: 'p20', type: 'mcq', difficulty: 'E', q: 'Which of the following is a Non-Functional Requirement (NFR)?', options: ['The system shall allow students to download admit cards', 'The system shall compute total marks and percentage', 'The system shall respond to 95% of login requests within 1.5 seconds', 'The system shall email a receipt after fee payment'], answer: 2, explain: 'Response time (1.5 seconds) is a Performance Non-Functional Requirement (HOW WELL); the other three are Functional features (WHAT).', label: 'AI-generated practice' },
    { id: 'p21', type: 'mcq', difficulty: 'M', q: 'Which IEEE 830 SRS quality is violated by the requirement: "The web portal must be very fast and user-friendly"?', options: ['Traceable only', 'Unambiguous and Verifiable', 'Modifiable only', 'Ranked for stability'], answer: 1, explain: '"Very fast" and "user-friendly" have multiple subjective interpretations (ambiguous) and cannot be objectively tested (not verifiable).', label: 'AI-generated practice' },
    { id: 'p22', type: 'mcq', difficulty: 'E', q: 'In a Data Flow Diagram (DFD), how many processes and data stores appear in a Level-0 Context Diagram?', options: ['Multiple processes and multiple data stores', 'Exactly 1 process and 0 data stores', 'Exactly 1 process and 1 data store', '0 processes and multiple data stores'], answer: 1, explain: 'A Level-0 Context Diagram represents the entire system as a single process bubble (0) with external entities and zero data stores.', label: 'AI-generated practice' },
    { id: 'p23', type: 'mcq', difficulty: 'M', q: 'Which of the following data flows is STRICTLY ILLEGAL in a Data Flow Diagram?', options: ['External Entity → Process', 'Process → Data Store', 'Process → Process', 'External Entity → Data Store directly'], answer: 3, explain: 'Every data flow in a DFD must touch a Process at one or both ends. Direct Entity→Store, Entity→Entity, and Store→Store arrows are illegal.', label: 'AI-generated practice' },
    { id: 'p24', type: 'mcq', difficulty: 'M', q: 'In a DFD, a process bubble that receives input data flows but produces ZERO output data flows is called a:', options: ['Miracle', 'Black Hole', 'Context Bubble', 'Data Sink'], answer: 1, explain: 'Inputs with no outputs = Black Hole; outputs with no inputs = Miracle (both are DFD modelling errors).', label: 'AI-generated practice' },
    { id: 'p25', type: 'mcq', difficulty: 'M', q: 'In Data Dictionary notation, what does the expression `Order = Order_ID + { Item_Code + Qty } + (Coupon_Code)` signify?', options: ['Order_ID is optional and Coupon_Code repeats', 'Order consists of Order_ID, zero or more Item_Code+Qty pairs, and an optional Coupon_Code', 'Order selects either Order_ID or Coupon_Code', 'Item_Code and Qty are mutually exclusive'], answer: 1, explain: '`+` = AND, `{ }` = iteration/repetition, and `( )` = optional element.', label: 'AI-generated practice' },
    { id: 'p26', type: 'mcq', difficulty: 'M', q: 'A limited-entry Decision Table has 6 independent binary (Yes/No) conditions. How many exhaustive rules does it contain?', options: ['12', '32', '36', '64'], answer: 3, explain: 'For n binary conditions, exhaustive rules = 2^{n} = 2^{6} = 64.', label: 'AI-generated practice' },
    { id: 'p27', type: 'mcq', difficulty: 'H', q: 'An extended-entry Decision Table has 3 conditions with 4, 3, and 2 possible values respectively. Total exhaustive rules are:', options: ['9', '16', '24', '32'], answer: 2, explain: 'Total rules = k_{1} × k_{2} × k_{3} = 4 × 3 × 2 = 24 rules.', label: 'AI-generated practice' },
    { id: 'p28', type: 'mcq', difficulty: 'E', q: 'Which of the following UML diagrams is a STRUCTURAL (static) diagram?', options: ['Sequence Diagram', 'Activity Diagram', 'Use Case Diagram', 'Deployment Diagram'], answer: 3, explain: 'Deployment (along with Class, Object, Component) is a Structural diagram; Sequence, Activity, and Use Case are Behavioural diagrams.', label: 'AI-generated practice' },
    { id: 'p29', type: 'mcq', difficulty: 'M', q: 'In a UML Use Case Diagram, how are `«include»` and `«extend»` distinguished?', options: ['«include» is optional; «extend» is mandatory', '«include» is mandatory (arrow Base → Sub); «extend» is optional (arrow Extension → Base)', 'Both are optional and point from Base to Sub', 'Both are mandatory and use solid lines with filled diamonds'], answer: 1, explain: '`«include»` denotes mandatory shared behaviour (Base → Included); `«extend»` denotes optional conditional behaviour (Extension → Base).', label: 'AI-generated practice' },
    { id: 'p30', type: 'mcq', difficulty: 'M', q: 'In a UML Class Diagram, a solid line with a FILLED (black) diamond at the whole end represents:', options: ['Association', 'Aggregation (weak has-a)', 'Composition (strong lifecycle-bound part-of)', 'Generalization (inheritance)'], answer: 2, explain: 'Filled diamond = Composition (destroying the whole destroys the parts); hollow diamond = Aggregation (parts survive independently).', label: 'AI-generated practice' },
    { id: 'p31', type: 'mcq', difficulty: 'M', q: 'Which UML diagram uses Lifelines and Activation Bars to model chronological message passing between objects?', options: ['Class Diagram', 'Sequence Diagram', 'Component Diagram', 'Use Case Diagram'], answer: 1, explain: 'Sequence diagrams show objects across the top with vertical dashed lifelines and time flowing downward.', label: 'AI-generated practice' },
    { id: 'p32', type: 'mcq', difficulty: 'M', q: 'In a UML Activity Diagram, what do thick black horizontal/vertical Fork and Join bars represent?', options: ['Class inheritance and interface realization', 'Splitting into concurrent parallel flows and synchronizing them back', 'Mandatory vs optional use cases', 'Database tables and foreign keys'], answer: 1, explain: 'Fork splits one control flow into concurrent parallel threads; Join waits for all parallel threads to complete before continuing.', label: 'AI-generated practice' },
    { id: 'p33', type: 'mcq', difficulty: 'E', q: 'The hallmark of a well-designed modular software architecture is:', options: ['High Coupling and Low Cohesion', 'Low Coupling and High Cohesion', 'High Coupling and High Cohesion', 'Low Coupling and Low Cohesion'], answer: 1, explain: 'Good modular design maximizes Cohesion (strong unity inside each module) and minimizes Coupling (loose dependence between modules).', label: 'AI-generated practice' },
    { id: 'p34', type: 'mcq', difficulty: 'M', q: 'Which option lists Coupling types in the correct order from BEST (lowest) to WORST (highest)?', options: ['Content → Common → External → Control → Stamp → Data', 'Data → Stamp → Control → External → Common → Content', 'Data → Control → Stamp → Common → External → Content', 'Stamp → Data → External → Control → Content → Common'], answer: 1, explain: 'Coupling from best to worst: Data → Stamp → Control → External → Common → Content.', label: 'AI-generated practice' },
    { id: 'p35', type: 'mcq', difficulty: 'H', q: 'Module A passes a 20-field `StudentRecord` struct to Module B, which only reads `StudentRecord.rollNo`. This is an example of:', options: ['Data Coupling', 'Stamp Coupling', 'Control Coupling', 'Common Coupling'], answer: 1, explain: 'Passing a whole composite data structure when only a subset of fields is used is Stamp (data-structured) Coupling.', label: 'AI-generated practice' },
    { id: 'p36', type: 'mcq', difficulty: 'H', q: 'Which level of Cohesion occurs when the output data produced by one part of a module serves directly as the input data to the next part?', options: ['Functional Cohesion', 'Sequential Cohesion', 'Communicational Cohesion', 'Temporal Cohesion'], answer: 1, explain: 'Sequential Cohesion binds elements in a pipeline where Output(Step A) = Input(Step B).', label: 'AI-generated practice' },
    { id: 'p37', type: 'mcq', difficulty: 'H', q: 'A module `initApp()` opens a database connection, loads UI themes, and clears log files purely because all three happen at system startup. Its cohesion is:', options: ['Functional', 'Procedural', 'Temporal', 'Coincidental'], answer: 2, explain: 'Grouping unrelated tasks solely because they execute at the same time (startup/shutdown) is Temporal Cohesion.', label: 'AI-generated practice' },
    { id: 'p38', type: 'mcq', difficulty: 'H', q: 'In a Structure Chart derived via Function-Oriented Design, which combination of Fan-In and Fan-Out is considered good design?', options: ['High Fan-In and Low/Moderate Fan-Out', 'Low Fan-In and High Fan-Out', 'Zero Fan-In and Zero Fan-Out', 'High Fan-In and Maximum Fan-Out'], answer: 0, explain: 'High Fan-In indicates strong module reuse; Low-to-Moderate Fan-Out (typically 3–7) keeps control complexity manageable.', label: 'AI-generated practice' }
  ],

  flashcards: [
    { q: 'Does software wear out like physical hardware?', a: 'No — software does not physically wear out; it deteriorates over time due to side-effect defects introduced by repeated changes/maintenance.' },
    { q: 'What are the 6 canonical SDLC phases in order?', a: '1. Planning & Feasibility → 2. Requirement Analysis (SRS) → 3. Design (SDD) → 4. Coding → 5. Testing → 6. Deployment & Maintenance.' },
    { q: 'Name the 4 types of software maintenance and which is largest.', a: 'Corrective (bugs), Adaptive (environment), Perfective (enhancements — largest share), Preventive (refactoring).' },
    { q: 'What are Barry Boehm\'s 4 Spiral Model quadrants?', a: 'Q1: Objectives & constraints, Q2: Risk analysis & prototyping, Q3: Engineering & testing, Q4: Customer evaluation & next-phase planning.' },
    { q: 'State Barry Boehm\'s distinction between Verification and Validation.', a: 'Verification = "Are we building the product right?" (vs spec). Validation = "Are we building the right product?" (vs user needs).' },
    { q: 'List the 4 values of the Agile Manifesto (2001).', a: 'Individuals & interactions, Working software, Customer collaboration, Responding to change.' },
    { q: 'Distinguish Product Owner vs Scrum Master in Scrum.', a: 'Product Owner prioritizes the Product Backlog (WHAT). Scrum Master coaches Scrum and removes team blockers (PROCESS).' },
    { q: 'Distinguish Sprint Review vs Sprint Retrospective.', a: 'Sprint Review inspects the working Product with stakeholders; Sprint Retrospective inspects the team\'s Process internally.' },
    { q: 'What does the TELOS feasibility acronym stand for?', a: 'Technical, Economic, Legal, Operational, Schedule feasibility.' },
    { q: 'Name 5 key IEEE 830 SRS qualities.', a: 'Unambiguous, Complete, Verifiable, Consistent, Traceable (plus Correct, Modifiable, Ranked).' },
    { q: 'What are the rules of a Level-0 Context DFD?', a: 'Exactly 1 Process (0), all External Entities, major boundary data flows, and ZERO Data Stores.' },
    { q: 'Which 3 data flows are strictly illegal in any DFD?', a: 'Entity → Entity, Entity → Data Store, and Data Store → Data Store (every flow must touch a Process).' },
    { q: 'Formula for exhaustive rules in a Decision Table with n binary conditions?', a: '2^{n} rules (and k_{1} × k_{2} × ... × k_{n} for multi-valued conditions).' },
    { q: 'Difference between «include» and «extend» in UML Use Case diagrams?', a: '«include» is mandatory (dashed arrow Base → Sub); «extend» is optional (dashed arrow Extension → Base).' },
    { q: 'Difference between Aggregation and Composition in UML Class diagrams?', a: 'Aggregation (hollow ◇) = weak "has-a", part survives independently. Composition (filled ◆) = strong "part-of", whole owns part\'s lifecycle.' },
    { q: 'List all 6 Coupling levels from BEST (lowest) to WORST (highest).', a: 'Data → Stamp → Control → External → Common → Content.' },
    { q: 'List all 7 Cohesion levels from BEST (highest) to WORST (lowest).', a: 'Functional → Sequential → Communicational → Procedural → Temporal → Logical → Coincidental.' },
    { q: 'What do the 5 letters of SOLID stand for in OOD?', a: 'Single Responsibility, Open/Closed, Liskov Substitution, Interface Segregation, Dependency Inversion.' }
  ]
};

// Attach practice by stable question number, before registering the lesson.
var lastQuestion = [5,11,17,21,27,32,35,37,38];
lesson.practice.forEach(function (q) {
  var n = Number(q.id.slice(1));
  var topic = lastQuestion.findIndex(function (end) { return n <= end; });
  if (topic >= 0) q.topicId = lesson.topics[topic].id;
});

lesson.topics[1].blocks.push({
  "t": "example",
  "title": "Exam portal · Choose a process for the exam portal",
  "level": 2,
  "problem": "Teachers disagree about how a Hindi question preview should work. The final database and login system already exist. What should the team build first?",
  "steps": [
    "Separate the uncertain part from the stable parts. Only the preview needs feedback.",
    "Build a disposable screen with a long question, a table and four answer choices. Ask teachers to spot a broken line and change an option.",
    "Record which actions caused confusion. Rewrite the acceptance criteria and discard the temporary screen."
  ],
  "answer": "Use a throwaway prototype to learn what teachers need. Implement the agreed behaviour in the maintained application."
}, {
  "t": "hinglish",
  "text": "Pehle screen dikha kar confusion pakdo. Demo ka code final product mein rakhna zaroori nahi."
});
lesson.practice.push(Object.assign({ topicId: lesson.topics[1].id }, {
  "id": "portal-1",
  "type": "mcq",
  "difficulty": "M",
  "label": "AI-generated practice",
  "q": "A second team ships a working question bank, then adds timed mocks in the next release. Which feature best identifies incremental delivery?",
  "options": [
    "The first screen is discarded",
    "Each release adds usable capability",
    "All requirements are frozen",
    "No testing happens between releases"
  ],
  "answer": 1,
  "explain": "The question bank is useful on its own. The second release extends it. A discarded preview instead helps discover requirements."
}));
lesson.flashcards.push({
  "q": "What distinguishes an increment from a disposable prototype?",
  "a": "An increment adds usable product capability. A disposable prototype answers a question about the design."
});

lesson.topics[3].blocks.push({
  "t": "example",
  "title": "Exam portal · Turn “fast” into a testable requirement",
  "level": 2,
  "problem": "The teacher requests fast result pages. The team agrees on a two-second threshold for at least 95% of requests. How would you check it?",
  "steps": [
    "Define the start and finish. Measure from pressing Submit to the score becoming visible.",
    "Fix the test conditions. Use 100 submissions with 20 concurrent learners on the agreed network and device setup.",
    "Count durations at or below two seconds. With 94 qualifying runs the observed share is 94/100, or 94%."
  ],
  "answer": "The sample fails. At least 95 of these 100 submissions must meet the limit."
}, {
  "t": "hinglish",
  "text": "Average dekh kar pass mat karo. Yahan har request ka time check karke qualifying requests ginne hain."
});
lesson.practice.push(Object.assign({ topicId: lesson.topics[3].id }, {
  "id": "portal-3",
  "type": "mcq",
  "difficulty": "M",
  "label": "AI-generated practice",
  "q": "For 200 measured submissions, what is the maximum number that may take longer than two seconds under the same rule?",
  "options": [
    "5",
    "9",
    "10",
    "20"
  ],
  "answer": 2,
  "explain": "At least 0.95 × 200 = 190 submissions must qualify. The remaining 10 may exceed the limit."
}));
lesson.flashcards.push({
  "q": "What makes a response-time requirement testable?",
  "a": "A measurable threshold, start and end events, workload, environment and acceptance rule."
});

lesson.topics[6].blocks.push({
  "t": "example",
  "title": "Exam portal · Reduce dependence between modules",
  "level": 2,
  "problem": "The rank calculator receives an entire StudentRecord containing marks, address, date of birth and photo. It reads only marks. Which dependency can you remove?",
  "steps": [
    "Identify the smallest input the calculation needs. Assume equal marks share a rank and no tie-breaker is needed.",
    "Passing the complete record makes the calculator depend on a structure containing unrelated fields. This is stamp coupling.",
    "Pass the numeric mark and the scores being compared. A change in the address layout now leaves the ranking interface untouched."
  ],
  "answer": "Replace the unnecessary record dependency with data coupling through the required values."
}, {
  "t": "hinglish",
  "text": "Sirf marks chahiye toh poori student file kyun bhejna? Interface mein zaroorat bhar ka data rakho."
});
lesson.practice.push(Object.assign({ topicId: lesson.topics[6].id }, {
  "id": "portal-6",
  "type": "mcq",
  "difficulty": "M",
  "label": "AI-generated practice",
  "q": "A caller passes a flag telling a reporting module whether to print or export. What type of coupling does that flag illustrate?",
  "options": [
    "Control coupling",
    "Common coupling",
    "Content coupling",
    "Stamp coupling"
  ],
  "answer": 0,
  "explain": "The flag directs the internal action of another module. A shared global variable would instead indicate common coupling."
}));
lesson.flashcards.push({
  "q": "How can one scalar parameter create control coupling?",
  "a": "Its meaning matters. A flag selecting another module’s behaviour transfers control information."
});
BEA.reg.lesson(lesson);
})();
