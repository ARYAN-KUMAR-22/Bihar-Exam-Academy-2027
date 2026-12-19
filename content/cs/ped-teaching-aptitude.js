/* FULL CHAPTER — Teaching Aptitude & Pedagogy: Child development and learning (PED.1), Teaching methods and planning
   (PED.2), and Classroom management, assessment, inclusion and NEP 2020 (PED.3).
   Covers ~30 marks of Art of Teaching & Other Skills in Bihar STET Paper II (Computer Science) and pedagogy units for
   BPSC TRE Higher Secondary (Class 11–12).
   Written for Bihar Exam Academy 2027 (original explanations). Grounded in NCERT Education/Psychology texts, NCF 2005,
   RTE Act 2009, RPwD Act 2016, NEP 2020, Woolfolk (Educational Psychology), Mangal (Advanced Educational Psychology),
   and Anderson & Krathwohl (2001). Practice questions are AI-generated (labelled). */
(function () {
var S = 'font-family:var(--sans)';
function t(x, y, s, o) { o = o || {}; return '<text x="' + x + '" y="' + y + '" font-size="' + (o.size || 13) + '"' + (o.anchor ? ' text-anchor="' + o.anchor + '"' : '') + (o.bold ? ' font-weight="700"' : '') + (o.mono ? ' font-family="var(--mono)"' : '') + ' fill="' + (o.fill || 'var(--ink)') + '">' + s + '</text>'; }
function rect(x, y, w, h, fill, rx, stroke) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (rx == null ? 4 : rx) + '" fill="' + fill + '" stroke="' + (stroke || 'var(--line)') + '"/>'; }
function line(x1, y1, x2, y2, col, w, dash) { return '<path d="M' + x1 + ',' + y1 + ' L' + x2 + ',' + y2 + '" stroke="' + (col || 'var(--ink2)') + '" stroke-width="' + (w || 1.4) + '" fill="none"' + (dash ? ' stroke-dasharray="5 4"' : '') + '/>'; }
function circ(cx, cy, r, fill, stroke) { return '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="' + (fill || 'var(--surface)') + '" stroke="' + (stroke || 'var(--ink2)') + '" stroke-width="1.6"/>'; }
function head(x1, y1, x2, y2, col) { var a = Math.atan2(y2 - y1, x2 - x1), h = 7; return '<path d="M' + x2 + ',' + y2 + ' L' + (x2 - h * Math.cos(a - 0.4)).toFixed(1) + ',' + (y2 - h * Math.sin(a - 0.4)).toFixed(1) + ' L' + (x2 - h * Math.cos(a + 0.4)).toFixed(1) + ',' + (y2 - h * Math.sin(a + 0.4)).toFixed(1) + ' Z" fill="' + (col || 'var(--ink2)') + '"/>'; }
function arrow(x1, y1, x2, y2, col, dash) { return line(x1, y1, x2, y2, col, col ? 2 : 1.4, dash) + head(x1, y1, x2, y2, col); }
var HI = 'var(--accent-soft, #fde8c8)', DIM = 'var(--surface2, #eef0f3)', OK = 'var(--ok-soft, #d8f0dc)', ACC = 'var(--accent, #c2410c)';

var piagetVygotskySvg = (function () {
  var o = '<svg viewBox="0 0 680 310" role="img" aria-label="Side-by-side diagram of Jean Piaget\'s four stages of cognitive development (Sensorimotor 0 to 2, Preoperational 2 to 7, Concrete Operational 7 to 11, Formal Operational 11 plus) on the left and Lev Vygotsky\'s Zone of Proximal Development concentric rings (Can do alone, ZPD with Scaffolding and MKO, Cannot do yet) on the right." style="' + S + ';max-width:680px;width:100%">';
  // Left panel: Piaget's 4 stages
  o += rect(10, 10, 355, 290, 'var(--surface)', 8);
  o += t(188, 34, 'Piaget: 4 Cognitive Stages', { anchor: 'middle', size: 14, bold: true });
  var stages = [
    ['1. Sensorimotor (0–2 yrs)', 'Senses, motor action, Object Permanence', DIM],
    ['2. Preoperational (2–7 yrs)', 'Symbols, Egocentrism, Animism, no conservation', HI],
    ['3. Concrete Operational (7–11 yrs)', 'Conservation, Reversibility, Logical on concrete', OK],
    ['4. Formal Operational (11+ yrs)', 'Abstract, Hypothetical-Deductive (Class 11–12)', HI]
  ];
  stages.forEach(function (st, i) {
    var y = 48 + i * 60;
    o += rect(24, y, 327, 48, st[2], 6, i === 3 ? ACC : 'var(--line)');
    o += t(36, y + 20, st[0], { size: 12, bold: true, fill: i === 3 ? ACC : 'var(--ink)' });
    o += t(36, y + 38, st[1], { size: 10.5, fill: 'var(--ink2)' });
    if (i < 3) o += arrow(188, y + 48, 188, y + 60, ACC);
  });
  // Right panel: Vygotsky's ZPD
  o += rect(380, 10, 290, 290, 'var(--surface)', 8);
  o += t(525, 34, 'Vygotsky: Zone of Proximal Dev.', { anchor: 'middle', size: 14, bold: true });
  o += circ(525, 168, 112, DIM, 'var(--line)');
  o += circ(525, 168, 78, HI, ACC);
  o += circ(525, 168, 42, OK, 'var(--ink2)');
  o += t(525, 164, 'Can do', { anchor: 'middle', size: 11, bold: true });
  o += t(525, 179, 'alone', { anchor: 'middle', size: 11, bold: true });
  o += t(525, 108, 'ZPD', { anchor: 'middle', size: 13, bold: true, fill: ACC });
  o += t(525, 122, 'With MKO + Scaffolding', { anchor: 'middle', size: 10, fill: 'var(--ink)' });
  o += t(525, 72, 'Beyond reach (even with help)', { anchor: 'middle', size: 10, fill: 'var(--ink2)' });
  o += t(525, 292, 'Social interaction drives cognitive growth', { anchor: 'middle', size: 10.5, bold: true, fill: 'var(--ink2)' });
  return o + '</svg>';
})();

var maslowSvg = (function () {
  var o = '<svg viewBox="0 0 680 300" role="img" aria-label="Maslow\'s five-level Hierarchy of Needs pyramid from bottom to top: Physiological needs, Safety needs, Love and Belongingness, Esteem needs, and Self-Actualization at the apex, separating the bottom four Deficiency needs from the top Growth need." style="' + S + ';max-width:680px;width:100%">';
  o += t(340, 22, 'Maslow\'s Hierarchy of Needs (1943)', { anchor: 'middle', size: 15, bold: true });
  var levels = [
    { label: '5. Self-Actualization', sub: 'Full potential, creativity', y: 38, w: 170, fill: HI, stroke: ACC },
    { label: '4. Esteem Needs', sub: 'Achievement, respect, status', y: 88, w: 250, fill: OK, stroke: 'var(--line)' },
    { label: '3. Love & Belonging', sub: 'Friendship, family, inclusion', y: 138, w: 330, fill: DIM, stroke: 'var(--line)' },
    { label: '2. Safety Needs', sub: 'Security, stability, fear-free class', y: 188, w: 410, fill: OK, stroke: 'var(--line)' },
    { label: '1. Physiological Needs', sub: 'Food, water, sleep, shelter, rest', y: 238, w: 490, fill: DIM, stroke: 'var(--line)' }
  ];
  levels.forEach(function (lv) {
    var x = 275 - lv.w / 2;
    o += rect(x, lv.y, lv.w, 44, lv.fill, 6, lv.stroke);
    o += t(275, lv.y + 19, lv.label, { anchor: 'middle', size: 12, bold: true, fill: lv.stroke === ACC ? ACC : 'var(--ink)' });
    o += t(275, lv.y + 35, lv.sub, { anchor: 'middle', size: 10.5, fill: 'var(--ink2)' });
  });
  // Right bracket labels: Growth vs Deficiency
  o += line(535, 42, 548, 42, ACC, 1.8) + line(548, 42, 548, 80, ACC, 1.8) + line(535, 80, 548, 80, ACC, 1.8);
  o += t(556, 58, 'Growth Need', { size: 11.5, bold: true, fill: ACC });
  o += t(556, 73, '(Being / B-need)', { size: 10, fill: 'var(--ink2)' });
  o += line(535, 92, 548, 92, 'var(--ink2)', 1.5) + line(548, 92, 548, 280, 'var(--ink2)', 1.5) + line(535, 280, 548, 280, 'var(--ink2)', 1.5);
  o += t(556, 180, 'Deficiency Needs', { size: 11.5, bold: true });
  o += t(556, 196, '(D-needs: 1 to 4)', { size: 10, fill: 'var(--ink2)' });
  o += t(556, 212, 'Must be met before', { size: 10, fill: 'var(--ink2)' });
  o += t(556, 226, 'higher learning thrives', { size: 10, fill: 'var(--ink2)' });
  return o + '</svg>';
})();

var bloomSvg = (function () {
  var o = '<svg viewBox="0 0 680 320" role="img" aria-label="Revised Bloom\'s Taxonomy cognitive pyramid by Anderson and Krathwohl (2001) from base to apex: Remember, Understand, Apply (Lower-Order Thinking Skills) and Analyze, Evaluate, Create (Higher-Order Thinking Skills)." style="' + S + ';max-width:680px;width:100%">';
  o += t(340, 22, 'Revised Bloom\'s Taxonomy — Cognitive Domain (Anderson & Krathwohl, 2001)', { anchor: 'middle', size: 13.5, bold: true });
  var tiers = [
    { name: '6. CREATE', verbs: 'Design, code, construct, invent', y: 38, w: 185, fill: HI, stroke: ACC },
    { name: '5. EVALUATE', verbs: 'Judge, critique, justify, defend', y: 82, w: 245, fill: HI, stroke: 'var(--line)' },
    { name: '4. ANALYZE', verbs: 'Compare, debug, differentiate', y: 126, w: 305, fill: HI, stroke: 'var(--line)' },
    { name: '3. APPLY', verbs: 'Execute, implement, solve, trace', y: 174, w: 365, fill: OK, stroke: 'var(--line)' },
    { name: '2. UNDERSTAND', verbs: 'Explain, summarise, classify', y: 218, w: 425, fill: DIM, stroke: 'var(--line)' },
    { name: '1. REMEMBER', verbs: 'Recall, define, list, state', y: 262, w: 485, fill: DIM, stroke: 'var(--line)' }
  ];
  tiers.forEach(function (tr) {
    var x = 270 - tr.w / 2;
    o += rect(x, tr.y, tr.w, 38, tr.fill, 5, tr.stroke);
    o += t(270, tr.y + 16, tr.name, { anchor: 'middle', size: 11.5, bold: true, fill: tr.stroke === ACC ? ACC : 'var(--ink)' });
    o += t(270, tr.y + 31, tr.verbs, { anchor: 'middle', size: 10, fill: 'var(--ink2)' });
  });
  o += line(25, 169, 655, 169, ACC, 1.4, true);
  o += rect(528, 66, 136, 76, HI, 6, ACC);
  o += t(596, 92, 'HOTS', { anchor: 'middle', size: 13, bold: true, fill: ACC });
  o += t(596, 110, 'Higher-Order', { anchor: 'middle', size: 10.5 });
  o += t(596, 125, 'Thinking Skills', { anchor: 'middle', size: 10.5 });
  o += rect(528, 198, 136, 76, OK, 6);
  o += t(596, 224, 'LOTS', { anchor: 'middle', size: 13, bold: true });
  o += t(596, 242, 'Lower-Order', { anchor: 'middle', size: 10.5 });
  o += t(596, 257, 'Thinking Skills', { anchor: 'middle', size: 10.5 });
  return o + '</svg>';
})();

var herbartSvg = (function () {
  var o = '<svg viewBox="0 0 680 215" role="img" aria-label="Herbart\'s Five Formal Steps of Lesson Planning in sequence: 1 Preparation, 2 Presentation, 3 Association and Comparison, 4 Generalisation, and 5 Application, followed by a feedback loop for recapitulation." style="' + S + ';max-width:680px;width:100%">';
  o += t(340, 24, 'Herbart\'s Five Formal Steps of Lesson Planning', { anchor: 'middle', size: 14.5, bold: true });
  var steps = [
    ['1. Preparation', 'PK testing &', 'aim statement', DIM],
    ['2. Presentation', 'Deliver new', 'content clearly', OK],
    ['3. Association', 'Compare old &', 'new ideas', HI],
    ['4. Generalisation', 'Derive rule /', 'principle', OK],
    ['5. Application', 'Solve problems', 'in new context', HI]
  ];
  steps.forEach(function (st, i) {
    var x = 14 + i * 133;
    o += rect(x, 46, 118, 108, st[3], 8, i === 4 ? ACC : 'var(--line)');
    o += t(x + 59, 72, st[0], { anchor: 'middle', size: 11.5, bold: true, fill: i === 4 ? ACC : 'var(--ink)' });
    o += t(x + 59, 102, st[1], { anchor: 'middle', size: 11, fill: 'var(--ink2)' });
    o += t(x + 59, 118, st[2], { anchor: 'middle', size: 11, fill: 'var(--ink2)' });
    if (i < 4) o += arrow(x + 118, 100, x + 133, 100, ACC);
  });
  o += line(605, 154, 605, 182, ACC, 1.5, true) + line(605, 182, 73, 182, ACC, 1.5, true) + arrow(73, 182, 73, 156, ACC, true);
  o += t(340, 200, 'Recapitulation & Homework feed into Prior Knowledge (PK) for the next lesson', { anchor: 'middle', size: 11, bold: true, fill: 'var(--ink2)' });
  return o + '</svg>';
})();

var nepSvg = (function () {
  var o = '<svg viewBox="0 0 680 255" role="img" aria-label="NEP 2020 5+3+3+4 curricular and pedagogical structure compared with the older 10+2 system: Foundational 5 years (ages 3 to 8), Preparatory 3 years (ages 8 to 11), Middle 3 years (ages 11 to 14, coding from Grade 6), and Secondary 4 years (ages 14 to 18)." style="' + S + ';max-width:680px;width:100%">';
  o += t(340, 22, 'NEP 2020: New 5 + 3 + 3 + 4 Structure vs Old 10 + 2 System', { anchor: 'middle', size: 14, bold: true });
  var cols = [
    ['Foundational (5 yrs)', 'Ages 3–8', '3 yrs ECCE + Gr 1–2', 'Play, activity, FLN', DIM],
    ['Preparatory (3 yrs)', 'Ages 8–11', 'Grades 3–5', 'Discovery, mother tongue', OK],
    ['Middle (3 yrs)', 'Ages 11–14', 'Grades 6–8', 'Coding + Vocational!', HI],
    ['Secondary (4 yrs)', 'Ages 14–18', 'Grades 9–12', 'Multidisciplinary, flexible', OK]
  ];
  cols.forEach(function (c, i) {
    var x = 16 + i * 165;
    o += rect(x, 38, 154, 132, c[4], 8, i === 2 ? ACC : 'var(--line)');
    o += t(x + 77, 62, c[0], { anchor: 'middle', size: 12, bold: true, fill: i === 2 ? ACC : 'var(--ink)' });
    o += t(x + 77, 86, c[1], { anchor: 'middle', size: 13, bold: true, fill: ACC });
    o += t(x + 77, 112, c[2], { anchor: 'middle', size: 11 });
    o += t(x + 77, 138, c[3], { anchor: 'middle', size: 10.5, fill: 'var(--ink2)' });
    if (i < 3) o += arrow(x + 154, 104, x + 165, 104, ACC);
  });
  // Old 10+2 bar below
  o += t(16, 198, 'Old 10+2 (NPE 1986):', { size: 11.5, bold: true, fill: 'var(--ink2)' });
  o += rect(16, 206, 108, 32, DIM, 4) + t(70, 226, 'Uncovered (3–6)', { anchor: 'middle', size: 10, fill: 'var(--ink2)' });
  o += rect(130, 206, 360, 32, 'var(--surface)', 4) + t(310, 226, '10 Years: Grades 1–10 (Ages 6–16)', { anchor: 'middle', size: 11, bold: true });
  o += rect(496, 206, 168, 32, 'var(--surface)', 4) + t(580, 226, '2 Years: Gr 11–12 (16–18)', { anchor: 'middle', size: 11, bold: true });
  return o + '</svg>';
})();

BEA.reg.lesson({
  id: 'cs-ped-teaching-aptitude',
  title: 'Teaching Aptitude & Pedagogy: Child Development, Learning Theories, Lesson Planning, Assessment and NEP 2020',
  kind: 'full',
  verifiedNote: 'All educational psychology frameworks, statutory figures (RTE Act 2009, RPwD Act 2016, NEP 2020), taxonomy hierarchies (Bloom 1956, Anderson & Krathwohl 2001), and digital initiatives (SWAYAM, DIKSHA, PM e-VIDYA) are cross-checked against official Government of India documents (MoE/NCERT/NCF 2005/NEP 2020) and standard B.Ed./STET textbooks (Woolfolk, Mangal). Practice questions are AI-generated (labelled).',
  intro: {
    about: 'A complete, exam-grade chapter covering all three pedagogy units of Bihar STET Paper II: PED.1 (Child Development, Adolescence, Behaviourist, Cognitivist and Constructivist Learning Theories, Intelligence, Motivation and Individual Differences), PED.2 (Teaching Methods, Maxims, Herbartian Lesson Planning, Revised Bloom\'s Taxonomy, Teaching-Learning Material, ICT/SWAYAM/DIKSHA and Computer Science Pedagogy), and PED.3 (Classroom Management, Communication, Formative/Summative/Diagnostic Evaluation, CCE, Inclusive Education, RPwD Act 2016, RTE Act 2009 and NEP 2020).',
    why: 'In Bihar STET Paper II (Computer Science), the "Art of Teaching" unit alone carries **30 marks out of 150** (20% of the entire paper) — making it the single highest-weightage non-CS section and often the deciding factor between qualifying and missing the cut-off. Questions are conceptual, scenario-based and fast to answer once you master the exact distinctions (such as negative reinforcement vs punishment, Piaget vs Vygotsky, Revised Bloom\'s hierarchy, and NEP 2020 provisions).',
    outcomes: [
      'Distinguish growth from development, apply cephalocaudal and proximodistal principles, and address the emotional, identity and guidance needs of adolescent Class 11–12 learners.',
      'Compare Pavlov\'s classical conditioning, Skinner\'s operant conditioning and Thorndike\'s laws of learning, and never confuse negative reinforcement with punishment.',
      'Apply Piaget\'s four cognitive stages, Vygotsky\'s ZPD and scaffolding, and Bruner\'s spiral curriculum to real classroom and computer science lab scenarios.',
      'Use Gardner\'s 8 Multiple Intelligences, Maslow\'s 5-level Hierarchy of Needs, and intrinsic motivation strategies to accommodate individual differences.',
      'Select appropriate teacher-centred vs learner-centred methods, apply teaching maxims, design Herbartian lesson plans, and classify learning objectives on Anderson & Krathwohl\'s Revised Bloom\'s Taxonomy.',
      'Integrate Dale\'s Cone of Experience, SWAYAM\'s 4 quadrants, DIKSHA, PM e-VIDYA, pair programming and CS Unplugged into effective Computer Science instruction.',
      'Distinguish formative, summative, diagnostic and CCE assessments, evaluate test reliability vs validity, and apply the exact legal and structural mandates of RTE Act 2009, RPwD Act 2016 and NEP 2020.'
    ],
    prereq: [
      'No prior B.Ed. coursework is assumed; every psychological term and Indian education policy is explained from first principles with classroom examples.',
      'Familiarity with secondary and higher-secondary school environments (Classes 9–12, especially Computer Science labs) will help you connect scenarios immediately.'
    ]
  },
  topics: [
    {
      id: 't1',
      title: '1. Growth vs development, principles of development and adolescence (Class 11–12 learners)',
      level: 1,
      blocks: [
        { t: 'p', text: 'Effective teaching begins with understanding *whom* you are teaching. Educational psychology draws a sharp, frequently tested line between **growth** and **development**. **Growth** refers strictly to quantitative, measurable physical changes in body size, height, weight and organ dimensions — changes that can be expressed in centimetres or kilograms and that eventually stop once physical maturity is reached (roughly around ages 18–21). **Development**, by contrast, is a broader, qualitative and progressive series of orderly, coherent changes across physical, cognitive, emotional, social and moral domains that continues from **conception to death** (womb to tomb). Growth is one sub-part of development; a learner can show development in reasoning or emotional maturity even without measurable physical growth.' },
        { t: 'table', title: 'Growth vs Development — key exam distinctions', head: ['Dimension', 'Growth', 'Development'], rows: [
          ['Nature of change', 'Quantitative (size, height, weight, length)', 'Qualitative + quantitative (function, skill, maturity)'],
          ['Duration', 'Stops at physical maturity (~18–21 years)', 'Continuous, lifelong process (womb to tomb)'],
          ['Scope', 'Narrow — structural/physical aspect only', 'Comprehensive — physical, cognitive, social, emotional, moral'],
          ['Measurement', 'Directly measurable with objective units (cm, kg)', 'Assessed through observation, behaviour and performance'],
          ['Dependency', 'Growth may or may not bring development', 'Development is possible without physical growth']
        ] },
        { t: 'h', text: 'Core principles of child development' },
        { t: 'p', text: 'Although every child is unique, human development follows predictable scientific principles that guide curriculum pacing and classroom expectations:' },
        { t: 'list', items: [
          '**Principle of Continuity:** Development is a never-ending, gradual process from conception until death; no stage appears overnight.',
          '**Cephalocaudal Principle (head-to-toe):** Physical control and growth proceed from the head downward — an infant controls head and neck muscles before sitting with trunk support, and sits before walking with legs.',
          '**Proximodistal Principle (centre-to-periphery):** Control develops from the central axis (spine/torso) outward to the extremities — a child waves the whole arm before mastering fine finger grip to write or type.',
          '**General to Specific:** Gross, undifferentiated movements and broad ideas come first, gradually refining into specific skills (e.g., grasping a pencil with the whole fist before using a tripod finger grip).',
          '**Individual Differences:** While the *sequence* of stages is universal, the *rate* and *pace* differ from learner to learner due to unique heredity and environment.',
          '**Spiral vs Linear Advancement:** Development does not climb in a straight upward line; learners advance, consolidate, pause and revisit earlier skills at a deeper level.',
          '**Interaction of Heredity and Environment:** Development is the *product* (not merely the sum) of nature (genes, maturation) and nurture (family, schooling, nutrition, culture): `Development = Heredity × Environment`.'
        ] },
        { t: 'callout', kind: 'analogy', title: 'Remembering Cephalocaudal vs Proximodistal', text: 'Break the Latin roots: **Cephalo** = head (like *encephalon* / brain) and **caudal** = tail, so **cephalocaudal** = head → toe (vertical axis). **Proximo** = near (centre) and **distal** = distant (outer tips), so **proximodistal** = spine/chest → arms → fingers (horizontal outward axis).' },
        { t: 'h', text: 'Major stages of human development' },
        { t: 'p', text: 'Educational psychologists typically divide school-relevant development into four broad stages: **Infancy (0–2 years)** marked by rapid physical growth, sensory exploration and attachment; **Early Childhood (2–6 years)** often called the *toy age* or *pre-school stage*, marked by explosive language acquisition, curiosity and imaginative play; **Later Childhood (6–12 years)** known as the *gang age* or *elementary school stage*, marked by peer-group loyalty, concrete logical thinking and steady physical growth; and **Adolescence (12–18 years)** — the exact stage of Class 9–12 and especially Class 11–12 Higher Secondary Computer Science learners.' },
        { t: 'h', text: 'Deep focus: Adolescence (12–18 years — Class 11–12 learners)' },
        { t: 'p', text: 'The word *adolescence* comes from the Latin *adolescere*, meaning "to grow to maturity." Psychologist **G. Stanley Hall** famously defined adolescence as a period of **"storm and stress"** (*Sturm und Drang*) because rapid hormonal and biological changes (puberty), heightened emotional intensity, mood swings and conflict with authority collide with rising academic and social expectations. While modern research notes that not every teenager experiences severe crisis, senior-secondary teachers must recognise the genuine turbulence of this phase.' },
        { t: 'p', text: 'In **Erik Erikson\'s** psychosocial theory of development, adolescence corresponds to Stage 5: **Identity vs Role Confusion** (ages 12–18). Adolescents actively ask *"Who am I? What career fits me? What values do I stand for?"* When given safe exploration, respect and constructive feedback, they form a coherent personal and vocational identity (the virtue of **Fidelity**). When pressured rigidly or denied autonomy, they experience role confusion, drift or rebellious over-identification with peers.' },
        { t: 'p', text: 'Psychologist **David Elkind** also highlighted **adolescent egocentrism**, which shows up in classrooms in two unmistakable forms: the **Imaginary Audience** (the teenager\'s belief that everyone in class is constantly watching and judging their appearance or mistakes — explaining why a Class 11 student may freeze when asked to debug code at the board) and the **Personal Fable** (the belief that *"nobody understands me"* and *"bad things only happen to others,"* which can drive risk-taking).' },
        { t: 'h', text: 'Emotional, social and guidance needs of adolescents' },
        { t: 'list', items: [
          '**Need for Autonomy & Respect:** Treat Class 11–12 students as emerging adults, never humiliating them publicly. Private feedback preserves dignity and builds trust.',
          '**Peer-Group Influence:** Approval from peers peaks during adolescence; harness it constructively through collaborative coding teams, hackathons and peer-review circles.',
          '**Emotional Regulation & Stress Management:** Board exams, JEE/NEET/career uncertainty and family expectations trigger anxiety. Teachers must spot warning signs (withdrawal, sudden grade drops) and offer empathetic listening.',
          '**Three Pillars of Guidance:** Senior-secondary learners require **Educational Guidance** (choosing streams, study habits, exam preparation), **Vocational Guidance** (mapping aptitude to careers in software, data, design or trades), and **Personal-Social Guidance** (managing emotions, friendships and digital wellbeing).'
        ] },
        { t: 'example', n: '1.1', level: 1, title: 'Identifying Cephalocaudal vs Proximodistal in observation', problem: 'A 5-year-old can throw a large rubber ball using full arm swings but struggles to hold a stylus precisely to draw small shapes on a tablet. Which developmental principle explains this sequence?', recognise: 'Control moves from central/gross muscles (shoulder, arm) to peripheral/fine muscles (fingers).', method: 'Compare cephalocaudal (head-to-toe) against proximodistal (centre-to-outward).', steps: [
          'Observe which body parts are involved: shoulder/arm (closer to the central trunk) vs fingers (outer extremities).',
          'Because control progresses from the centre of the body outward to the fingertips, this matches the **proximodistal principle** (and also illustrates the general-to-specific principle).'
        ], answer: 'Proximodistal principle of development (centre to periphery).', verify: 'Cephalocaudal would compare head/neck control versus leg/foot control, not arm versus finger control.' },
        { t: 'callout', kind: 'exam', title: 'High-yield STET facts on PED.1', text: 'Memorise four exact pairings: (1) **"Storm and stress"** = **G. Stanley Hall**; (2) **Identity vs Role Confusion** = **Erik Erikson** (Adolescence, 12–18 yrs); (3) **Gang age** = **Later Childhood** (6–12 yrs), NOT adolescence; (4) Development = **Heredity × Environment** (interactive product, never solely one).' },
        { t: 'hinglish', text: '**Hinglish recap:** **Growth** sirf shareer ka maapne layak badhna hai (height, weight) jo ~20 saal par ruk jaata hai; **Development** zindagi bhar chalne wala poora badlaav hai (dimag, bhavnayein, samajh). **Cephalocaudal** = sir se pair tak; **Proximodistal** = beech (spine) se bahar (ungliyon) tak. Class 11–12 ke bachche **Adolescence** mein hote hain — Stanley Hall ne ise "storm and stress" kaha aur Erikson ne **Identity vs Role Confusion**. Inhe daantne ke bajay izzat aur sahi career/emotional guidance deni chahiye.' }
      ]
    },
    {
      id: 't2',
      title: '2. Behaviourist learning theories: Pavlov, Skinner and Thorndike',
      level: 1,
      blocks: [
        { t: 'p', text: '**Behaviourism** defines learning as a **relatively permanent change in observable behaviour** resulting from experience and environmental conditioning (excluding temporary changes caused by fatigue, illness or drugs, and excluding purely biological maturation). Behaviourists treat the learner\'s mind as a "black box" and focus on measurable **Stimulus (S) → Response (R)** associations and their consequences. Three foundational theorists dominate every Indian teacher-eligibility exam: **Ivan Pavlov**, **B.F. Skinner** and **Edward L. Thorndike**.' },
        { t: 'h', text: '1. Ivan Pavlov — Classical Conditioning (S-type conditioning)' },
        { t: 'p', text: 'Russian physiologist **Ivan Pavlov** (Nobel Prize, 1904) discovered **Classical Conditioning** while studying digestion in dogs. Initially, food (**Unconditioned Stimulus, UCS**) naturally triggered salivation (**Unconditioned Response, UCR**), while a ringing bell (**Neutral Stimulus, NS**) caused no salivation. Pavlov repeatedly rang the bell immediately *before* presenting food (**Acquisition**). After several pairings, the dog began salivating to the bell alone: the bell had become a **Conditioned Stimulus (CS)** and the learned salivation a **Conditioned Response (CR)**.' },
        { t: 'list', items: [
          '**Extinction:** If the CS (bell) is repeatedly presented *without* the UCS (food), the CR (salivation) gradually weakens and disappears.',
          '**Spontaneous Recovery:** After a rest period following extinction, presenting the CS again suddenly revives a weaker CR — proving extinction suppresses rather than erases learning.',
          '**Stimulus Generalisation:** Responding similarly to stimuli resembling the CS (e.g., a student who fears one strict maths teacher begins fearing all teachers or all maths periods).',
          '**Stimulus Discrimination:** Learning to respond *only* to the exact CS and not to similar stimuli (e.g., distinguishing a school recess bell from a fire-alarm bell).',
          '**Classroom Application:** Associate the computer lab and subject with warmth, curiosity and safe mistakes so learners build positive emotional conditioning rather than "coding anxiety."'
        ] },
        { t: 'h', text: '2. B.F. Skinner — Operant Conditioning (R-type / Instrumental conditioning)' },
        { t: 'p', text: 'American psychologist **B.F. Skinner** argued that most human classroom learning is *not* reflexive (like salivation) but voluntary, emitted behaviour ("operants") shaped by its **consequences**. Inside the **Skinner Box** (operant chamber), a hungry rat or pigeon accidentally pressed a lever or pecked a disc and received a food pellet; soon it pressed the lever deliberately at high frequency.' },
        { t: 'p', text: 'The single most frequently tested concept in STET Pedagogy is Skinner\'s **2 × 2 matrix of Reinforcement and Punishment**. Remember two ironclad word meanings: **Positive** means *adding* a stimulus (`+`), **Negative** means *removing* a stimulus (`−`); **Reinforcement** *always increases* behaviour frequency, while **Punishment** *always decreases* behaviour frequency.' },
        { t: 'table', title: 'Skinner\'s Operant Conditioning 2 × 2 Matrix', head: ['Consequence Type', 'Action on Stimulus', 'Effect on Behaviour', 'Classroom Example'], rows: [
          ['Positive Reinforcement', 'ADD a pleasant stimulus (+)', 'INCREASES behaviour', 'Praising a student or awarding +2 bonus points for clean commented code'],
          ['Negative Reinforcement', 'REMOVE an unpleasant stimulus (−)', 'INCREASES behaviour', 'Exempting students from extra weekend drill homework when they finish lab tasks accurately'],
          ['Positive Punishment', 'ADD an unpleasant stimulus (+)', 'DECREASES behaviour', 'Assigning extra copying lines or scolding for disrupting lab computers'],
          ['Negative Punishment', 'REMOVE a pleasant stimulus (−)', 'DECREASES behaviour', 'Taking away 10 minutes of free game-coding time when a student ignores safety rules']
        ] },
        { t: 'callout', kind: 'trap', title: 'The #1 STET Pedagogy Trap: Negative Reinforcement ≠ Punishment!', text: 'Almost every Bihar STET paper tests this trap! Students see the word "negative" and assume it means punishment. **WRONG.** **Negative reinforcement STRENGTHENS (increases) a desired behaviour** by *removing* something aversive (like fastening a seatbelt to stop the annoying car beep, or excusing a diligent student from extra practice). **Punishment WEAKENS (decreases) an undesired behaviour.**' },
        { t: 'p', text: 'Skinner also identified **Schedules of Reinforcement**: **Continuous reinforcement** (rewarding every correct response) produces the *fastest initial learning*, while **Partial / Intermittent reinforcement** produces the *highest resistance to extinction*. Among the four partial schedules — **Fixed Ratio (FR)**, **Variable Ratio (VR)**, **Fixed Interval (FI)** and **Variable Interval (VI)** — **Variable Ratio** (reward after an unpredictable number of responses, like slot machines or unpredictable teacher praise) produces the highest, steadiest response rate and is hardest to extinguish. Skinner\'s **Shaping** (reinforcing successive approximations toward a complex skill) and **Programmed Instruction** (self-paced, step-by-step frames with immediate feedback) directly inspired modern Computer-Assisted Instruction (CAI) and interactive coding platforms.' },
        { t: 'h', text: '3. Edward L. Thorndike — Trial & Error Theory (Connectionism)' },
        { t: 'p', text: '**Edward Lee Thorndike** (often called the Father of Educational Psychology) placed a hungry cat inside a **puzzle box** with fish outside. Through random scratching and clawing (**trial and error**), the cat accidentally tripped the latch and escaped. Across repeated trials, useless movements dropped out and time to escape fell steadily. Thorndike concluded that learning forms neural bonds (connections) between stimulus and response, governed by **Three Primary Laws of Learning**:' },
        { t: 'list', items: [
          '**Law of Readiness:** Learning occurs smoothly only when the learner is physically, mentally and emotionally prepared to act. Forcing an unready student causes frustration; denying a ready student causes annoyance. *Classroom cue:* warm-up activities, motivation and prior-knowledge checks before new topics.',
          '**Law of Exercise (Law of Use & Law of Disuse):** Strengthening a bond through repeated practice (**Law of Use**) and weakening it when unpractised (**Law of Disuse**). *Classroom cue:* regular coding drills, revision cycles and spaced practice.',
          '**Law of Effect:** Responses followed by a satisfying state of affairs are stamped in (strengthened), whereas responses followed by an annoying state are stamped out (weakened). This law directly laid the foundation for Skinner\'s reinforcement theory.'
        ] },
        { t: 'example', n: '2.1', level: 2, title: 'Distinguishing Negative Reinforcement from Punishment', problem: 'A Computer Science teacher announces: "Any student who submits all three Python lab programs bug-free by Thursday will be excused from Friday\'s mandatory remedial drill." What operant conditioning technique is the teacher using?', recognise: 'Check two things: (1) Is something added or removed? (2) Does it increase or decrease a target behaviour?', method: 'Apply Skinner\'s 2 × 2 rule.', steps: [
          'What is the target behaviour? Submitting bug-free Python lab programs on time — the teacher wants to **increase** this behaviour → therefore it is **Reinforcement** (not punishment).',
          'How is it achieved? By **removing** an unpleasant/aversive obligation (Friday\'s mandatory remedial drill) → removal (`−`) = **Negative**.',
          'Combining both: Removal of an aversive stimulus to increase a desired behaviour = **Negative Reinforcement**.'
        ], answer: 'Negative Reinforcement.', verify: 'If the teacher had added extra homework for late submission to reduce lateness, that would be Positive Punishment. Here, removing a chore strengthens timely submission.' },
        { t: 'example', n: '2.2', level: 1, title: 'Identifying Pavlov\'s UCS, UCR, CS and CR in a school scenario', problem: 'Whenever the CS teacher says "Pop quiz!" in a stern voice, students feel nervous. After a month, whenever the teacher simply reaches into the blue folder where quizzes are kept, students immediately feel nervous. Identify the UCS, UCR, CS and CR.', recognise: 'Find the stimulus that already caused nervousness before pairing, and the newly learned trigger.', method: 'Map before-pairing and after-pairing stimuli.', steps: [
          'Before pairing with the folder, "Pop quiz!" (stern announcement) triggered nervousness → acts as the effective **UCS** (or prior CS in higher-order conditioning), and nervousness to it is the **UCR**.',
          'The blue folder started as a **Neutral Stimulus (NS)** — holding no inherent threat.',
          'After repeated pairings, the blue folder alone triggers nervousness → blue folder = **CS**, nervousness at the sight of the folder = **CR**.'
        ], answer: 'Blue folder = CS; nervousness upon seeing the blue folder = CR.', verify: 'Conditioning occurred purely through association before any voluntary action by students — classic Pavlovian (S-type) conditioning.' },
        { t: 'hinglish', text: '**Hinglish recap:** Teen behaviourist naam aur unke experiments yaad rakho: **Pavlov** (Kutta / Classical Conditioning — bell + food se salivation), **Skinner** (Chuha/Kabootar / Operant Conditioning — consequences se behaviour badalna), aur **Thorndike** (Billi / Puzzle Box — Trial & Error aur **3 Laws: Readiness, Exercise, Effect**). Sabse bada exam rule: **Negative Reinforcement punishment nahi hota** — ismein koi bura kaam hatakar achha behaviour *badhaya* jaata hai!' }
      ]
    },
    {
      id: 't3',
      title: '3. Cognitivist and constructivist theories: Piaget, Vygotsky and Bruner',
      level: 2,
      blocks: [
        { t: 'p', text: 'While behaviourists focused on external rewards and drills, **cognitivists** and **constructivists** opened the "black box" of the mind. They argue that learners are not passive blank slates (*tabula rasa*) waiting to be filled; rather, learners **actively construct knowledge** by linking new experiences to existing mental structures. Three giants — **Jean Piaget**, **Lev Vygotsky** and **Jerome Bruner** — form the backbone of NCF 2005, NEP 2020 and Bihar STET Pedagogy.' },
        { t: 'svg', svg: piagetVygotskySvg, title: 'Piaget\'s 4 Cognitive Stages vs Vygotsky\'s Zone of Proximal Development', caption: 'Piaget maps universal age-linked cognitive milestones (biological maturation first); Vygotsky places social interaction, MKO and scaffolding at the heart of learning.' },
        { t: 'h', text: '1. Jean Piaget — Cognitive Constructivism (Genetic Epistemology)' },
        { t: 'p', text: 'Swiss biologist and psychologist **Jean Piaget** called children **"little scientists"** who build mental models of the world through active exploration. Four core mechanisms power Piaget\'s theory:' },
        { t: 'list', items: [
          '**Schema:** A mental framework, concept or building block of knowledge (e.g., a student\'s schema of a "list" in Python).',
          '**Assimilation:** Fitting new information into an *existing* schema without changing it (e.g., seeing a zebra for the first time and calling it a "horse"; or assuming a Python `tuple` supports `.append()` because a `list` does).',
          '**Accommodation:** *Modifying* an existing schema or creating a brand-new schema when new information does not fit (e.g., creating a separate schema for "immutable sequences" after Python throws a `TypeError` on `tuple.append()`).',
          '**Equilibration:** The internal drive to restore cognitive balance between assimilation and accommodation when faced with **disequilibrium** (cognitive conflict).'
        ] },
        { t: 'table', title: 'Piaget\'s Four Stages of Cognitive Development', head: ['Stage & Age', 'Key Milestones', 'Key Limitations / Classroom Cue'], rows: [
          ['1. Sensorimotor (0–2 yrs)', 'Learning through senses & motor actions; develops **Object Permanence** (~8–12 months: objects exist even when hidden)', 'No symbolic language initially; thought is tied to immediate physical perception'],
          ['2. Preoperational (2–7 yrs)', 'Symbolic play, rapid language growth, mental imagery', '**Egocentrism** (cannot see another\'s perspective), **Animism** (treating toys as alive), **Centration** (focusing on one feature), **lack of conservation & reversibility**'],
          ['3. Concrete Operational (7–11 yrs)', 'Masters **Conservation** (quantity unchanged despite shape change), **Reversibility**, **Seriation** (ordering by size), **Classification**', 'Logical reasoning works well on *concrete, tangible* objects, but struggles with purely abstract hypotheticals'],
          ['4. Formal Operational (11+ yrs)', '**Abstract reasoning**, **Hypothetical-deductive thinking** ("what if?"), systematic variable control, combinatorial logic', 'Directly relevant to **Class 11–12 CS**: recursion, Big-O asymptotics, Boolean algebra, formal proofs and algorithmic design']
        ] },
        { t: 'h', text: '2. Lev Vygotsky — Social Constructivism (Sociocultural Theory)' },
        { t: 'p', text: 'Russian psychologist **Lev Vygotsky** argued that cognitive development is fundamentally a **social and cultural process** first, and an individual mental process second (*"Every function in the child\'s cultural development appears twice: first on the social level, and later on the individual level"*). Three signature concepts define Vygotsky\'s work:' },
        { t: 'list', items: [
          '**More Knowledgeable Other (MKO):** Anyone who has a better understanding or higher ability level than the learner for a specific task — a teacher, parent, older peer, or even a well-designed interactive tutoring system.',
          '**Zone of Proximal Development (ZPD):** The crucial gap between what a learner can accomplish **independently** (actual developmental level) and what they can achieve **with guidance or collaboration from an MKO** (potential developmental level). Effective teaching targets the ZPD — neither too easy (boredom) nor beyond reach (frustration).',
          '**Scaffolding:** (Term coined by Wood, Bruner & Ross to operationalise Vygotsky\'s ZPD) Temporary, tailored support given by the MKO — such as hints, starter code templates, worked examples or guiding questions — that is **gradually faded (withdrawn)** as the learner gains independence.'
        ] },
        { t: 'callout', kind: 'trap', title: 'Piaget vs Vygotsky on Language and Development (Frequent STET Question!)', text: 'For **Piaget**, **thought comes before language**, biological **development precedes learning**, and a young child talking aloud to themselves is **egocentric speech** (immature, fades away). For **Vygotsky**, **language drives thought**, **learning precedes and pulls development forward**, and a child talking aloud is **private speech** — a vital self-regulation tool that later internalises into **inner speech**!' },
        { t: 'h', text: '3. Jerome Bruner — Discovery Learning & Spiral Curriculum' },
        { t: 'p', text: 'American cognitive psychologist **Jerome Bruner** bridged Piaget and Vygotsky. Unlike Piaget\'s fixed age barriers, Bruner famously asserted that *"any subject can be taught effectively in some intellectually honest form to any child at any stage of development."* His three core contributions are:' },
        { t: 'list', items: [
          '**Three Modes of Representation:** Learners represent knowledge in three progressive (and overlapping) ways: **Enactive** (action-based, doing/manipulating objects — e.g., physically sorting numbered cards), **Iconic** (image-based, visual diagrams/flowcharts), and **Symbolic** (language/code/mathematical notation — e.g., writing `quicksort()` in Python).',
          '**Discovery Learning:** Rather than handing over finished formulas, the teacher structures problems so students actively explore, spot patterns and discover principles themselves, improving retention and transfer.',
          '**Spiral Curriculum:** Revisiting the same core ideas repeatedly across grades at increasing levels of complexity and abstraction (e.g., learning sequences in Grade 6 block coding, loops in Grade 8, and time-complexity analysis in Grade 11).'
        ] },
        { t: 'example', n: '3.1', level: 2, title: 'Spotting Assimilation vs Accommodation in a CS classroom', problem: 'A Class 11 student already knows that the `+` operator adds two integers (`3 + 4 = 7`). When she sees `"Bihar" + "STET"` returning `"BiharSTET"`, she is initially puzzled, then updates her mental model of `+` to include string concatenation as well as numeric addition. Identify the Piagetian process.', recognise: 'Did the existing schema stay unchanged (assimilation) or did it have to be modified/expanded (accommodation)?', method: 'Trace the mental model before and after the cognitive conflict.', steps: [
          'Old schema: `+` means arithmetic addition of numbers only.',
          'Encountering `"Bihar" + "STET"` creates **disequilibrium** because strings cannot be arithmetically added.',
          'Modifying the schema so `+` handles both numeric addition and string concatenation (operator overloading) is **Accommodation**, which restores **Equilibration**.'
        ], answer: 'Accommodation (leading to Equilibration).', verify: 'Applying `+` to floats like `2.5 + 3.5` without changing the "adds numbers" rule would be Assimilation; revising the rule to cover string concatenation is Accommodation.' },
        { t: 'example', n: '3.2', level: 2, title: 'Applying Vygotsky\'s ZPD and Scaffolding in a lab', problem: 'Rohan can write simple `for` loops alone, cannot yet build a full binary search function alone, but succeeds when his teacher provides a skeleton function with three guiding comments and then removes the comments on the next problem. Map each element to Vygotsky\'s framework.', recognise: 'Match independent level, target gap, helper, and fading support.', method: 'Identify Actual Level, ZPD, MKO and Scaffolding.', steps: [
          'Writing simple `for` loops independently = **Actual Developmental Level**.',
          'Writing binary search with structured help = inside Rohan\'s **Zone of Proximal Development (ZPD)**.',
          'The teacher = **More Knowledgeable Other (MKO)**.',
          'Providing the skeleton with comments and removing them once Rohan succeeds = **Scaffolding** (temporary, fading support).'
        ], answer: 'ZPD = binary search task; MKO = teacher; Scaffolding = temporary skeleton code and comments that are gradually faded.', verify: 'If the teacher wrote the entire solution for Rohan every time, that would NOT be scaffolding — scaffolding must fade toward independence.' },
        { t: 'hinglish', text: '**Hinglish recap:** **Piaget** kehte hain bachcha khud seekhta hai (4 stages: **Sensorimotor 0–2, Preoperational 2–7, Concrete 7–11, Formal 11+**; purane schema mein fit karna = **Assimilation**, schema badalna = **Accommodation**). **Vygotsky** kehte hain samaj aur bhasha se seekhna hota hai (**ZPD** = khud vs madad se kar paane ka gap; **Scaffolding** = temporary madad jo dheere-dheere hata di jaaye). **Bruner** ne diya **Discovery Learning**, **Enactive → Iconic → Symbolic**, aur **Spiral Curriculum**.' }
      ]
    },
    {
      id: 't4',
      title: '4. Intelligence (Gardner), motivation (Maslow) and individual differences',
      level: 2,
      blocks: [
        { t: 'p', text: 'Why do two Class 11 students sitting in the exact same classroom, hearing the exact same lecture on SQL joins, show dramatically different engagement and outcomes? Educational psychology explains this through three interlocking lenses: **intelligence**, **motivation** and **individual differences**.' },
        { t: 'h', text: '1. Theories of Intelligence & Howard Gardner\'s Multiple Intelligences' },
        { t: 'p', text: 'Early psychometrics treated intelligence as a single general score. **Alfred Binet** and **Theodore Simon** built the first practical intelligence test (1905), and **William Stern** / **Lewis Terman** popularised the **Intelligence Quotient (IQ)** formula: `IQ = (Mental Age / Chronological Age) × 100`. **Charles Spearman** proposed the **Two-Factor Theory** (`g` general factor + `s` specific factors), while **Robert Sternberg** proposed the **Triarchic Theory** (Analytical, Creative and Practical intelligence).' },
        { t: 'p', text: 'Breaking away from a single IQ number, Harvard psychologist **Howard Gardner** (1983, *Frames of Mind*) proposed the **Theory of Multiple Intelligences**, arguing that human beings possess **8 distinct, relatively independent intelligences** (he later discussed a possible 9th, *Existential*, though Indian teacher exams standardly test the 8 canonical types):' },
        { t: 'table', title: 'Howard Gardner\'s 8 Multiple Intelligences', head: ['Intelligence Type', 'Core Strength', 'Typical Exemplars & Classroom Activities'], rows: [
          ['1. Linguistic (Verbal)', 'Words, reading, writing, persuasion', 'Poets, journalists; technical documentation, debates, storytelling'],
          ['2. Logical-Mathematical', 'Numbers, patterns, deductive reasoning', 'Programmers, scientists; algorithms, debugging, puzzles, proofs'],
          ['3. Spatial (Visual)', 'Mental rotation, maps, visual layouts', 'Architects, UI designers; flowcharts, ER diagrams, mind maps'],
          ['4. Bodily-Kinesthetic', 'Physical coordination, hands-on movement', 'Athletes, surgeons; hardware assembly, robotics, CS Unplugged'],
          ['5. Musical', 'Rhythm, pitch, melody, sound patterns', 'Composers, musicians; mnemonic chants, audio-pattern analysis'],
          ['6. Interpersonal', 'Understanding others\' moods, motives, teamwork', 'Teachers, counsellors, leaders; pair programming, group projects'],
          ['7. Intrapersonal', 'Self-awareness, reflection, metacognition', 'Philosophers, writers; learning journals, self-assessment, goal-setting'],
          ['8. Naturalistic', 'Classifying nature, flora, fauna, environment', 'Botanists, farmers; environmental data projects, taxonomy classification']
        ] },
        { t: 'callout', kind: 'mistake', title: 'Interpersonal vs Intrapersonal (Easy Mix-Up!)', text: 'Think of **Inter-state** (between *different* states) vs **Intra-state** (within *one* state). **Interpersonal** intelligence = understanding *other people* (social skills, empathy). **Intrapersonal** intelligence = understanding *yourself* (own emotions, strengths, self-reflection).' },
        { t: 'h', text: '2. Motivation: Maslow\'s Hierarchy of Needs & Intrinsic vs Extrinsic Drive' },
        { t: 'p', text: '**Motivation** is the internal state that arouses, directs and sustains goal-directed behaviour. In humanistic psychology, **Abraham Maslow** (1943) organised human motivation into a **5-level Hierarchy of Needs** pyramid. The bottom four levels are **Deficiency Needs (D-needs)** — when unmet, they create tension that dominates attention and blocks higher learning. The apex level is a **Growth Need (Being / B-need)** that expands as it is pursued.' },
        { t: 'svg', svg: maslowSvg, title: 'Maslow\'s 5-Level Hierarchy of Needs Pyramid', caption: 'Physiological, Safety, Love & Belonging, and Esteem are Deficiency needs; Self-Actualization at the peak is a Growth need.' },
        { t: 'p', text: 'For teachers in Bihar and across India, Maslow\'s pyramid carries an immediate practical lesson: a hungry or exhausted student (unmet **Physiological** need — why India runs the PM POSHAN Mid-Day Meal scheme) or a student terrified of mockery or bullying (unmet **Safety** and **Belonging** needs) cannot focus on **Self-Actualization** or creative problem solving. Creating a physically comfortable, psychologically safe, respectful classroom directly unlocks higher-order learning.' },
        { t: 'p', text: 'Educators also distinguish **Intrinsic Motivation** (doing an activity for its own inherent curiosity, joy, mastery or personal meaning — e.g., building a Python game because you love coding) from **Extrinsic Motivation** (doing an activity to earn an external reward or avoid punishment — e.g., memorising definitions solely to get marks or avoid scolding). Research (Deci & Ryan\'s Self-Determination Theory) shows that **intrinsic motivation** produces deeper conceptual understanding, creativity and long-term persistence. Excessive external rewards for an already enjoyable task can even trigger the *overjustification effect*, reducing intrinsic interest.' },
        { t: 'h', text: '3. Individual Differences & Differentiated Instruction' },
        { t: 'p', text: 'No two learners enter a classroom with identical readiness. **Individual differences** arise from the interaction of **heredity** and **environment** and span intelligence, aptitude, prior knowledge, learning pace, socio-economic background, language fluency, interest and emotional temperament. A rigid "one-size-fits-all" lecture inevitably bores fast learners and leaves struggling learners behind.' },
        { t: 'p', text: 'Modern pedagogy responds through **Differentiated Instruction** (Carol Ann Tomlinson), where teachers vary four elements without lowering core standards: **Content** (tiered reading or starter hints), **Process** (visual diagrams, hands-on labs or peer collaboration), **Product** (allowing a report, working prototype or presentation), and **Learning Environment** (flexible seating and quiet zones).' },
        { t: 'example', n: '4.1', level: 1, title: 'Computing IQ and interpreting Gardner\'s Multiple Intelligences', problem: 'A 10-year-old student scores a Mental Age (MA) of 12 years on a standardised intelligence test. (a) Calculate her IQ. (b) She also excels at resolving classmate disputes and coordinating group projects. Which of Gardner\'s intelligences does this reflect?', recognise: 'Part (a) uses IQ = (MA / CA) × 100. Part (b) involves understanding and working effectively with other people.', method: 'Plug MA = 12, CA = 10 into the IQ formula; match social coordination to Gardner\'s 8 types.', steps: [
          'IQ = (Mental Age / Chronological Age) × 100 = (12 / 10) × 100 = 120 (Superior / Above Average range).',
          'Resolving classmate disputes and leading teams shows strong understanding of others\' feelings and intentions → **Interpersonal Intelligence**.'
        ], answer: '(a) IQ = 120; (b) Interpersonal Intelligence.', verify: 'Check MA > CA implies IQ > 100 (120 > 100). Social interaction with others is Inter- (not Intra-) personal.' },
        { t: 'example', n: '4.2', level: 2, title: 'Applying Maslow\'s Hierarchy to a classroom blocker', problem: 'A bright Class 11 student refuses to ask questions in the CS lab because classmates laughed at her pronunciation last week. According to Maslow\'s hierarchy, which need is currently unfulfilled and blocking her academic growth?', recognise: 'Fear of ridicule and social exclusion threatens psychological safety and peer acceptance.', method: 'Walk up Maslow\'s pyramid from Level 1 to Level 5 to locate the lowest unmet need.', steps: [
          'Level 1 (Physiological) is not mentioned as unmet.',
          'Level 2 (**Safety — psychological safety**) and Level 3 (**Love & Belonging / Esteem** from peer respect) are directly threatened by classmate mockery.',
          'Because a fear-free classroom is a foundational **Safety** need (with social acceptance at Level 3), the teacher must first establish strict respect norms so the student feels safe speaking up.'
        ], answer: 'Safety need (psychological safety) and Love & Belongingness need (Levels 2–3 — Deficiency needs).', verify: 'Until Deficiency needs (Levels 1–4) are secured, learners hesitate to take intellectual risks toward Level 5 (Self-Actualization).' },
        { t: 'hinglish', text: '**Hinglish recap:** **Gardner** ne kaha intelligence sirf ek IQ number nahi, balki **8 alag prakar** ki hoti hai (Linguistic, Logical-Math, Spatial, Bodily-Kinesthetic, Musical, **Interpersonal** [doosron ko samajhna], **Intrapersonal** [khud ko samajhna], Naturalistic). **Maslow** ka 5-level pyramid neeche se upar yaad rakho: **Physiological → Safety → Belonging → Esteem → Self-Actualization** (neeche ke 4 Deficiency needs, sabse upar Growth need). **Intrinsic motivation** (andar ki ruchi) hamesha **Extrinsic** (inaam/darr) se zyada tikau hoti hai.' }
      ]
    },
    {
      id: 't5',
      title: '5. Teaching methods and maxims of teaching (teacher-centred vs learner-centred)',
      level: 1,
      blocks: [
        { t: 'p', text: 'Knowing *what* to teach (subject mastery) is only half of pedagogy; knowing *how* to orchestrate learning is equally vital. **Teaching methods** sit on a spectrum from **Teacher-Centred** (where the teacher controls pace, content and authority while learners largely listen) to **Learner-Centred** (where students actively construct knowledge through inquiry, projects, collaboration and problem solving). No single method is universally "best" — an expert teacher matches the method to the topic, class size, learner maturity and available lab time.' },
        { t: 'h', text: 'Teacher-Centred vs Learner-Centred Methods' },
        { t: 'table', title: 'Comparison of Major Teaching Methods for Bihar STET', head: ['Method', 'Category & Propounder', 'Core Process', 'Best Use & Key Limitation'], rows: [
          ['Lecture Method', 'Teacher-centred (oldest)', 'One-way structured oral exposition by teacher', 'Fast coverage for large classes & overview; passive learners, low retention (~5–10%)'],
          ['Demonstration Method', 'Teacher-centred (interactive)', 'Teacher performs experiment/live coding while explaining', 'Ideal for showing Python IDE setup, SQL queries, hardware parts; learners watch rather than touch unless paired with lab'],
          ['Project Method', 'Learner-centred (**W.H. Kilpatrick**, rooted in **John Dewey**)', 'Wholehearted purposeful activity in a social setting: Purposing → Planning → Executing → Judging → Recording', 'Builds real-world skills (e.g., Library Management System); time-consuming for rigid syllabi'],
          ['Heuristic Method', 'Learner-centred (**H.E. Armstrong**)', 'From Greek *heurisko* ("I find out"); learner acts as an independent discoverer', 'Develops scientific temper and self-reliance; too slow for lower grades or weak foundational skills'],
          ['Problem-Solving Method', 'Learner-centred (Dewey / Polya)', 'Identify problem → Analyse → Hypothesise → Test → Verify conclusion', 'Core method for algorithms, debugging and mathematics; requires scaffolding'],
          ['Inquiry / Discovery', 'Learner-centred (Bruner / Suchman)', 'Teacher poses discrepant event/question; learners investigate evidence', 'Deep conceptual understanding and curiosity; needs skilled facilitation'],
          ['Activity-Based / Collaborative', 'Learner-centred (Montessori / Vygotsky)', 'Learning by doing, hands-on tasks, Jigsaw, Think-Pair-Share, Brainstorming', 'High engagement and peer learning; requires structured roles to prevent free-riding']
        ] },
        { t: 'h', text: 'Inductive vs Deductive & Analytic vs Synthetic Methods' },
        { t: 'p', text: 'Two pairs of logical reasoning methods appear repeatedly in STET Pedagogy:' },
        { t: 'list', items: [
          '**Inductive Method (Particular → General, Concrete → Abstract, Examples → Rule):** The teacher presents several specific examples first and guides students to discover the general rule or formula themselves (e.g., testing 5 different Python lists with `len()` and indexing to deduce that valid indices run from `0` to `n − 1`). Promotes active discovery and understanding, though slower.',
          '**Deductive Method (General → Particular, Abstract → Concrete, Rule → Examples):** The teacher states the general rule or theorem first, then applies it to specific exercises (e.g., stating De Morgan\'s Laws `¬(A ∧ B) = ¬A ∨ ¬B` first, then simplifying 5 Boolean expressions). Fast and systematic for practice, though risks rote memorisation if overused.',
          '**Analytic Method (Unknown → Known, Whole → Parts):** Breaking a complex problem into smaller sub-problems to discover the path to a solution (literally "breaking apart" — exactly how top-down decomposition in programming works).',
          '**Synthetic Method (Known → Unknown, Parts → Whole):** Combining known facts step by step to assemble the final proof or program (concise and neat, best used *after* analysis).'
        ] },
        { t: 'callout', kind: 'shortcut', title: 'Quick Memory Trick for Inductive vs Deductive', text: 'Remember **IN-ductive** = **IN**stances (examples) first → General rule later! **DE-ductive** = **DE**finition / rule first → Examples later! In real Class 11–12 teaching, the golden combination is **Inducto-Deductive**: discover the concept inductively, then practise and consolidate deductively.' },
        { t: 'h', text: 'Maxims of Teaching (Universal Pedagogical Principles)' },
        { t: 'p', text: '**Maxims of teaching** are time-tested, empirically grounded rules of thumb (associated with **Herbert Spencer** and **Comenius**) that align instruction with how the human brain naturally learns:' },
        { t: 'list', items: [
          '**Known to Unknown:** Always anchor new lessons to learners\' prior knowledge (e.g., link Python `dict` to a physical English dictionary or phonebook contacts).',
          '**Simple to Complex:** Start with clean, single-variable examples before introducing nested loops or multi-table SQL joins.',
          '**Concrete to Abstract:** Show tangible objects, flowcharts or live memory diagrams before abstract recursion or pointer arithmetic.',
          '**Particular to General:** Use concrete instances to build general principles (the foundation of the inductive method).',
          '**Whole to Part (Gestalt insight):** Give the big picture first (e.g., show what a finished web page looks like) before dissecting individual HTML/CSS tags.',
          '**Psychological to Logical:** Sequence early lessons according to learner interest, curiosity and readiness (*psychological*) before enforcing strict textbook axiomatic order (*logical*).',
          '**Empirical to Rational:** Move from observed everyday experience (*"my phone heats up when gaming"*) to scientific reasoning (*CPU power dissipation and thermal throttling*).',
          '**Near to Far / Seen to Unseen:** Begin with familiar local contexts (e.g., Bihar railway ticketing or school attendance) before global cloud architectures.'
        ] },
        { t: 'example', n: '5.1', level: 1, title: 'Choosing the right method and maxim for a new CS concept', problem: 'Before defining "database normalisation," a teacher shows students a messy school register spreadsheet where a student\'s phone number is repeated 6 times and updating it in only 2 rows causes contradictions. Students then propose splitting it into two linked tables. Which method and teaching maxim is the teacher using?', recognise: 'Students start from a concrete, familiar example and derive the general rule themselves.', method: 'Match the sequence (familiar concrete example → general principle) to methods and maxims.', steps: [
          'The teacher starts with specific, tangible instances of redundancy and lets learners derive the general principle of splitting tables → **Inductive Method** (and Discovery/Problem-Solving).',
          'Using a familiar school register before abstract normal forms (1NF/2NF/3NF) applies the maxims **Known to Unknown**, **Concrete to Abstract**, and **Particular to General**.'
        ], answer: 'Inductive Method; maxims of Known to Unknown, Concrete to Abstract, and Particular to General.', verify: 'If the teacher had written the formal definition of 3NF on the board first and then given an example, that would have been Deductive.' },
        { t: 'hinglish', text: '**Hinglish recap:** **Teacher-centred** mein teacher bolta hai (Lecture, Demonstration); **Learner-centred** mein bachcha khud seekhta hai (**Project — Kilpatrick**, **Heuristic — Armstrong**, Problem Solving, Inquiry). **Inductive** = examples se rule (Particular → General); **Deductive** = rule se examples (General → Particular). **Maxims** yaad rakho: **Known → Unknown**, **Simple → Complex**, **Concrete → Abstract**, **Whole → Part**, aur **Psychological → Logical**.' }
      ]
    },
    {
      id: 't6',
      title: '6. Lesson planning (Herbart\'s 5 steps) and Bloom\'s Taxonomy (Original & Revised)',
      level: 2,
      blocks: [
        { t: 'p', text: 'A **lesson plan** is a teacher\'s structured blueprint for a single instructional period (typically 35–45 minutes), specifying learning objectives, prior knowledge links, teaching-learning materials, instructional steps, student activities and assessment checks. Effective curriculum delivery operates across three nested tiers: the **Annual (Year) Plan** (macro calendar across terms), the **Unit Plan** (cohesive cluster of related lessons over 1–2 weeks), and the **Daily Lesson Plan** (micro period-by-period script).' },
        { t: 'h', text: '1. Herbart\'s Five Formal Steps of Lesson Planning' },
        { t: 'p', text: 'German philosopher and pedagogy founder **Johann Friedrich Herbart** (whose followers Ziller and Rein codified the five steps) created the classic **Herbartian Approach** — still the standard framework taught in Indian B.Ed. colleges and tested in Bihar STET:' },
        { t: 'svg', svg: herbartSvg, title: 'Herbart\'s Five Formal Steps of Lesson Planning', caption: 'Herbart\'s sequence moves logically from prior knowledge (Preparation) to new delivery (Presentation), comparison (Association), rule formulation (Generalisation), and transfer (Application).' },
        { t: 'list', items: [
          '**Step 1 — Preparation (Introduction / PK Testing):** Awaken curiosity and check **Previous Knowledge (PK)** through 3–4 short introductory questions, culminating in a clear **Statement of Aim** (*"Today we shall learn how SQL GROUP BY summarises tables"*).',
          '**Step 2 — Presentation:** The heart of the lesson. Present new content in small, logical units using explanations, demonstrations, TLM, blackboard summaries and active questioning so students stay engaged.',
          '**Step 3 — Association / Comparison:** Connect the newly presented facts with prior knowledge and compare similar or contrasting cases (e.g., comparing `WHERE` vs `HAVING` in SQL, or `while` vs `for` loops).',
          '**Step 4 — Generalisation:** Guide learners to abstract the underlying rule, definition, formula or principle from the examples and comparisons.',
          '**Step 5 — Application:** Test whether learners can transfer the general principle to fresh, unfamiliar problems (in-class coding exercises, numericals, real-life tasks). Indian B.Ed. plans add **Recapitulation** (quick oral wrap-up questions) and **Home Assignment** right after Application.'
        ] },
        { t: 'p', text: 'Alongside Herbart\'s teacher-guided model, modern constructivist pedagogy (recommended by NCF 2005 and NCERT) uses **Roger Bybee\'s 5E Instructional Model**: **Engage** (hook curiosity) → **Explore** (hands-on investigation) → **Explain** (formalise concepts) → **Elaborate** (apply to new contexts) → **Evaluate** (assess understanding).' },
        { t: 'h', text: '2. Bloom\'s Taxonomy of Educational Objectives (Three Domains)' },
        { t: 'p', text: 'In 1956, **Benjamin Bloom** and his committee classified educational objectives into **Three Domains** — often summarised as the **3 Hs**: **Head** (Cognitive), **Heart** (Affective), and **Hand** (Psychomotor):' },
        { t: 'table', title: 'The Three Domains of Educational Objectives', head: ['Domain (3 Hs)', 'Key Theorist(s)', 'Hierarchy (Lowest → Highest)', 'Classroom / CS Example'], rows: [
          ['Cognitive (Head — thinking)', 'Bloom (1956); Revised by **Anderson & Krathwohl (2001)**', 'Original: Knowledge → Comprehension → Application → Analysis → Synthesis → Evaluation. **Revised:** Remember → Understand → Apply → Analyze → Evaluate → Create', 'Tracing recursion, debugging a sorting bug, designing a database schema'],
          ['Affective (Heart — feelings, values)', '**Krathwohl**, Bloom & Masia (1964)', 'Receiving → Responding → Valuing → Organising → Characterising', 'Listening attentively, respecting cyber-ethics, valuing open-source collaboration'],
          ['Psychomotor (Hand — motor skills)', 'Simpson (1972) / **R.H. Dave (1970)** / Harrow', 'Dave\'s 5 levels: Imitation → Manipulation → Precision → Articulation → Naturalisation', 'Touch-typing accurately, crimping RJ-45 network cables, assembling PC hardware']
        ] },
        { t: 'h', text: '3. Revised Bloom\'s Taxonomy (Anderson & Krathwohl, 2001)' },
        { t: 'p', text: 'In 2001, Bloom\'s former student **Lorin Anderson** and colleague **David Krathwohl** published the **Revised Bloom\'s Taxonomy**, making three landmark upgrades that STET papers test relentlessly: (1) all six category labels changed from **nouns to action verbs** (e.g., *Knowledge* → *Remember*, *Comprehension* → *Understand*); (2) **Synthesis** was renamed **Create**; and (3) **Create was promoted ABOVE Evaluate** as the highest cognitive level! They also introduced a second **Knowledge Dimension** with four types: **Factual**, **Conceptual**, **Procedural**, and **Metacognitive** (knowing about one\'s own thinking).' },
        { t: 'svg', svg: bloomSvg, title: 'Revised Bloom\'s Taxonomy — 6-Level Cognitive Pyramid', caption: 'Levels 1–3 (Remember, Understand, Apply) form Lower-Order Thinking Skills (LOTS); Levels 4–6 (Analyze, Evaluate, Create) form Higher-Order Thinking Skills (HOTS).' },
        { t: 'callout', kind: 'trap', title: 'Original (1956) vs Revised (2001) Bloom Top Level!', text: 'Read the question stem carefully! In **Original Bloom\'s Taxonomy (1956)**, the top two levels were **Synthesis (5)** and **Evaluation (6 — highest)**. In **Revised Bloom\'s Taxonomy (Anderson & Krathwohl, 2001)**, they swapped and renamed: **Evaluate (5)** and **Create (6 — highest)**! Unless the question explicitly says "original 1956," modern Indian exams (STET, CTET, NEP 2020) treat **Create** as the apex.' },
        { t: 'example', n: '6.1', level: 2, title: 'Classifying CS learning objectives on Revised Bloom\'s Taxonomy', problem: 'Classify these four Class 12 CS exam tasks on Anderson & Krathwohl\'s Revised Bloom\'s Taxonomy: (a) List the 7 layers of the OSI model; (b) Explain in your own words why TCP is slower than UDP; (c) Compare two sorting algorithms to diagnose why one fails on nearly sorted data; (d) Design and implement a new Python attendance-tracker module from scratch.', recognise: 'Match the core cognitive verb of each task to Remember, Understand, Apply, Analyze, Evaluate, or Create.', method: 'Check whether the student is recalling, paraphrasing, executing, dissecting/comparing, judging, or producing something original.', steps: [
          '(a) "List the 7 layers" = direct recall from memory → **Remember** (Level 1, LOTS).',
          '(b) "Explain in your own words" = constructing meaning / paraphrasing → **Understand** (Level 2, LOTS).',
          '(c) "Compare and diagnose why one fails" = breaking into parts and finding relationships/causes → **Analyze** (Level 4, HOTS).',
          '(d) "Design and implement a new module from scratch" = generating an original product → **Create** (Level 6, HOTS).'
        ], answer: '(a) Remember, (b) Understand, (c) Analyze, (d) Create.', verify: 'Notice the jump from LOTS (Remember, Understand) to HOTS (Analyze, Create).' },
        { t: 'example', n: '6.2', level: 1, title: 'Mapping a classroom moment to Herbart\'s Five Formal Steps', problem: 'Halfway through a lesson on Python functions, the teacher asks students to compare a repetitive 20-line script without functions against a modular 8-line version with `def`, and then asks them to formulate the general advantage of modular programming. Which two Herbartian steps are taking place?', recognise: 'Comparing two examples = Association/Comparison; formulating the general rule = Generalisation.', method: 'Match each teacher move to Herbart\'s 5-step sequence.', steps: [
          'Comparing the non-modular script with the modular `def` script directly links old and new ideas → **Step 3: Association / Comparison**.',
          'Guiding students to state the general rule/advantage of modular functions → **Step 4: Generalisation**.'
        ], answer: 'Step 3 (Association/Comparison) followed by Step 4 (Generalisation).', verify: 'Step 1 (Preparation) and Step 2 (Presentation) already happened; Step 5 (Application) comes next when students write their own functions.' },
        { t: 'hinglish', text: '**Hinglish recap:** **Herbart ke 5 steps** kram se yaad rakho: **Preparation → Presentation → Association/Comparison → Generalisation → Application** (short trick: *PPAGA*). **Bloom\'s Taxonomy** mein 3 domains hain — **Cognitive (Head)**, **Affective (Heart)**, **Psychomotor (Hand)**. **Revised Bloom (Anderson & Krathwohl, 2001)** mein sab verbs ban gaye aur sabse upar **CREATE** aa gaya: **Remember → Understand → Apply → Analyze → Evaluate → Create** (neeche ke 3 LOTS, upar ke 3 HOTS).' }
      ]
    },
    {
      id: 't7',
      title: '7. Teaching-learning material (TLM), ICT in education (SWAYAM, DIKSHA) and teaching Computer Science',
      level: 2,
      blocks: [
        { t: 'p', text: '**Teaching-Learning Material (TLM)** — also called instructional aids — encompasses every physical, visual, audio or digital resource a teacher uses to make abstract concepts concrete, vivid and memorable. Good TLM is never a substitute for the teacher; rather, it engages multiple senses, shortens verbal explanation, sustains attention and bridges individual learning differences.' },
        { t: 'h', text: '1. Edgar Dale\'s Cone of Experience & Types of TLM' },
        { t: 'p', text: 'American educator **Edgar Dale** (1946) organised learning experiences into the **Cone of Experience**, moving from the **most concrete, active, hands-on experiences at the wide base** to the **most abstract, passive verbal symbols at the narrow peak**:' },
        { t: 'list', items: [
          '**Base (Most Concrete — Learning by Doing):** Direct Purposeful Experiences (writing and running real code, assembling hardware) → Contrived Experiences (simulators, breadboards, working models) → Dramatised Experiences (role-playing TCP handshakes or sorting algorithms).',
          '**Middle (Learning by Observing):** Demonstrations → Study Trips / Field Visits (server room / IT park visit) → Exhibits → Educational Television / Motion Pictures → Recordings, Radio & Still Pictures.',
          '**Apex (Most Abstract — Symbolic):** Visual Symbols (charts, flowcharts, graphs) → Verbal Symbols (printed text, spoken lecture).'
        ] },
        { t: 'callout', kind: 'trap', title: 'Myth Alert on Edgar Dale\'s Cone!', text: 'You may see internet graphics claiming Dale\'s Cone proves "we remember 10% of what we read and 90% of what we do." **Edgar Dale NEVER published those percentages!** His cone is a qualitative visual model of *concrete-to-abstract* instructional media — not a statistical retention chart.' },
        { t: 'p', text: 'TLMs are classically grouped into three categories: **Audio Aids** (radio, podcasts, audio recordings — useful for language and visually impaired learners), **Visual Aids** (chalkboard/whiteboard, charts, flashcards, models, diagrams, OHP, slides), and **Audio-Visual (AV) Aids** (educational videos, interactive smart boards / **Smart Class**, animations, computer simulations — highest multisensory impact). **Projected aids** (LCD projectors, OHP, smart panels) require projection equipment, whereas **non-projected aids** (charts, globes, models, boards) work even without electricity.' },
        { t: 'h', text: '2. ICT in Indian Education: MOOCs, SWAYAM, DIKSHA & PM e-VIDYA' },
        { t: 'p', text: 'India has built one of the world\'s largest public digital education ecosystems, and Bihar STET regularly asks factual questions on its flagship platforms:' },
        { t: 'table', title: 'Flagship Government of India ICT & Digital Education Initiatives', head: ['Initiative', 'Full Form / Core Identity', 'Key Exam Facts'], rows: [
          ['MOOCs', 'Massive Open Online Courses', 'Open-access, scalable online courses (Coursera, edX, NPTEL, SWAYAM) allowing anytime, anywhere self-paced learning'],
          ['SWAYAM', '**Study Webs of Active-Learning for Young Aspiring Minds**', 'Launched by MoE (2017) on **3 cardinal principles: Access, Equity, Quality**. Covers Class 9 to PG free of cost (nominal fee for proctored certificate). Has **4 Quadrants** & **9 National Coordinators** (NCERT, NIOS, NPTEL, UGC, AICTE, IGNOU, CEC, IIMB, NITTTR)'],
          ['DIKSHA', '**Digital Infrastructure for Knowledge Sharing**', 'National platform for school education ("One Nation, One Digital Platform") built by NCERT/MoE; powers **Energised Textbooks** with scannable **QR codes**, lesson plans and teacher training (NISHTHA)'],
          ['PM e-VIDYA', 'Multi-mode Digital Access Programme (2020)', 'Unifies **DIKSHA**, **SWAYAM Prabha** (free 24×7 DTH TV channels for Classes 1–12), radio/community radio/podcasts, and dedicated **DAISY / sign-language e-content** for visually and hearing-impaired CWSN']
        ] },
        { t: 'callout', kind: 'exam', title: 'Memorise SWAYAM\'s Exact 4 Quadrants!', text: 'Every SWAYAM course is structured into **four mandatory quadrants**: (1) **Video Lectures** (e-Tutorial), (2) **Specially prepared reading material** that can be downloaded/printed (e-Content), (3) **Self-assessment tests** through quizzes and assignments, and (4) an **Online Discussion Forum** for clearing doubts.' },
        { t: 'h', text: '3. Pedagogy of Teaching Computer Science (Class 11–12)' },
        { t: 'p', text: 'Teaching Computer Science is uniquely different from purely theoretical subjects because learners must bridge **abstract mental models** (variables, memory references, recursion, SQL sets) with **unforgiving syntactic precision** in a live compiler or interpreter. Four evidence-based CS teaching strategies stand out:' },
        { t: 'list', items: [
          '**Structured Lab Work & PRIMM Framework:** Instead of asking novices to stare at a blank editor, use **PRIMM** (Sue Sentance): **P**redict what a given program outputs → **R**un it to test your prediction → **I**nvestigate how lines work → **M**odify small parts → **M**ake a new program from scratch. This lowers cognitive load and builds accurate mental models.',
          '**Pair Programming:** Two students share one workstation with alternating roles every 10–15 minutes: the **Driver** writes code at the keyboard, while the **Navigator** reviews each line, spots logic/syntax bugs and thinks ahead strategically. Research shows pair programming improves code quality, boosts confidence for hesitant learners and mirrors real software engineering.',
          '**CS Unplugged Activities:** Teaching core CS concepts *without* computers using physical cards, ropes or games (e.g., flipping 5 binary dot-cards `16, 8, 4, 2, 1` to represent numbers, or acting out bubble sort / binary search in a line of students). Directly embodies Bruner\'s **Enactive** mode and Dale\'s concrete base.',
          '**Cultivating a Debugging Mindset:** Novices often treat compiler errors as personal failure. Teachers should model reading tracebacks calmly, using dry-run trace tables, isolating minimal failing inputs and celebrating bugs as informative feedback (**productive struggle**).',
          '**Computational Thinking (Jeannette Wing):** Explicitly weave its four pillars into every unit — **Decomposition** (breaking big problems down), **Pattern Recognition**, **Abstraction** (hiding irrelevant detail), and **Algorithmic Design**.'
        ] },
        { t: 'example', n: '7.1', level: 2, title: 'Matching SWAYAM quadrants and CS pedagogy to classroom scenarios', problem: 'A Class 11 CS teacher introduces Binary Search by lining up 8 students holding sorted numbered cards and letting a volunteer find a target number by always checking the middle card first. Later, she asks students to study a SWAYAM NCERT course that provides videos, downloadable PDFs, weekly quizzes and a doubt-clearing forum. Identify (a) the CS teaching approach and (b) which SWAYAM quadrant handles doubt-clearing.', recognise: 'Part (a) teaches an algorithm physically without computers; Part (b) asks for the 4th SWAYAM quadrant.', method: 'Match physical algorithm enactment to CS Unplugged / Enactive learning, and check SWAYAM\'s 4 quadrants.', steps: [
          'Enacting binary search with students holding physical cards teaches an algorithmic concept *without* computers → **CS Unplugged** (also aligns with Bruner\'s **Enactive** mode and Dale\'s **Dramatised / Concrete** experience).',
          'SWAYAM\'s four quadrants are: (1) Video lectures, (2) Downloadable reading material, (3) Self-assessment quizzes, (4) **Online Discussion Forum** (for clearing doubts).'
        ], answer: '(a) CS Unplugged activity; (b) Quadrant 4 — Online Discussion Forum.', verify: 'CS Unplugged never requires a screen; SWAYAM Quadrant 4 specifically handles peer/mentor doubt resolution.' },
        { t: 'hinglish', text: '**Hinglish recap:** **Edgar Dale ka Cone of Experience** neeche (sabse concrete — khud karna) se upar (sabse abstract — sirf padhna/sunna) jaata hai. Digital India ke 3 bade naam pakke kar lo: **SWAYAM** (3 principles: Access, Equity, Quality; **4 quadrants**: Video, Reading Material, Self-Assessment Quiz, Discussion Forum), **DIKSHA** (QR-code wali Energised Textbooks + teacher training), aur **PM e-VIDYA** (SWAYAM Prabha TV + CWSN e-content). CS padhane ke best tarike: **Pair Programming** (Driver + Navigator), **CS Unplugged** (bina computer ke activities), **PRIMM**, aur **Debugging mindset**.' }
      ]
    },
    {
      id: 't8',
      title: '8. Classroom management, communication barriers and evolving teacher roles',
      level: 2,
      blocks: [
        { t: 'p', text: 'Even the sharpest lesson plan collapses in a chaotic or fear-filled classroom. **Classroom management** is not merely "keeping students quiet"; it is the art of creating an orderly, respectful, emotionally safe and academically engaging environment where every learner can focus, participate and take intellectual risks.' },
        { t: 'h', text: '1. Classroom Management & Leadership Styles (Lewin, Lippitt & White)' },
        { t: 'p', text: 'Social psychologist **Kurt Lewin** and colleagues identified three classic leadership styles that map directly onto classroom management (and parallel Diana Baumrind\'s parenting styles):' },
        { t: 'table', title: 'Comparison of Classroom Management Styles', head: ['Style', 'Teacher Behaviour', 'Student Response & Classroom Climate'], rows: [
          ['Authoritarian (Autocratic)', 'Rigid control, strict rules without explanation, one-way commands, punitive discipline', 'High superficial compliance while teacher watches, but **high fear, low creativity**, resentment and instant chaos when teacher leaves'],
          ['Democratic (Authoritative)', 'Clear, fair expectations co-created with warmth, open dialogue, mutual respect, constructive feedback', '**Best educational outcome:** high intrinsic motivation, self-discipline, critical thinking, safe collaboration and sustained productivity'],
          ['Laissez-Faire (Permissive)', 'Hands-off, minimal rules, little guidance or monitoring, avoids confrontation', 'Confusion, wasted time, off-task behaviour, anxiety among students who need structure, and dominance by loud peers']
        ] },
        { t: 'p', text: 'Effective teachers rely on **proactive classroom management** (clear daily routines, smooth lab transitions, engaging tasks, proximity control and positive reinforcement of desired conduct) rather than **reactive punishment**. **Jacob Kounin** coined the famous term **"Withitness"** — the teacher\'s seemingly "eyes-in-the-back-of-the-head" awareness of what is happening across the entire room so minor distractions are gently redirected before they escalate.' },
        { t: 'h', text: '2. Classroom Communication Process & Barriers' },
        { t: 'p', text: 'Teaching is fundamentally a **two-way interactive communication process**, not a one-way broadcast. In the standard communication model (Shannon-Weaver / Berlo), seven elements operate continuously: **Sender (Teacher)** → **Encoding** (turning ideas into words/diagrams) → **Message** → **Channel / Medium** (speech, board, projector) → **Receiver (Learner)** → **Decoding** (interpreting meaning) → **Feedback** (questions, facial expressions, quiz answers). **Feedback** is the vital link that tells the teacher whether true understanding occurred; **Noise** is any distortion that interferes with the message.' },
        { t: 'p', text: 'Classroom communication combines **Verbal communication** (spoken clarity, voice modulation, appropriate vocabulary, written board work) and **Non-verbal communication** — which often carries the majority of emotional tone: **Kinesics** (posture, gestures, nodding), **Oculesics** (warm, scanning eye contact across the whole class, not just front-benchers), **Proxemics** (moving around the room and computer lab aisles rather than staying glued to the podium), and **Paralanguage** (pitch, pace, pauses and enthusiasm).' },
        { t: 'list', items: [
          '**Physical / Environmental Barriers:** Traffic noise, poor acoustics, dim lighting, broken projector, cramped seating or extreme heat.',
          '**Psychological Barriers:** Exam anxiety, fear of teacher, low self-esteem, prejudice, daydreaming, anger or closed-mindedness.',
          '**Semantic / Linguistic Barriers:** Heavy unexplained jargon (e.g., dropping *"polymorphic instantiation"* on Day 1), ambiguous phrasing, or mismatch between medium of instruction and learners\' home language.',
          '**Physiological Barriers:** Hearing impairment, uncorrected poor eyesight, hunger, fatigue or illness.',
          '**Cultural / Organisational Barriers:** Gender stereotypes, socio-economic bias, rigid hierarchy that discourages students from questioning elders.'
        ] },
        { t: 'h', text: '3. Evolving Roles of the Teacher (NCF 2005 & NEP 2020)' },
        { t: 'p', text: 'Both the **National Curriculum Framework (NCF) 2005** and the **National Education Policy (NEP) 2020** call for a decisive shift in the teacher\'s identity — from the traditional **"sage on the stage"** (sole transmitter of textbook facts) to the **"guide on the side"** (architect of meaningful learning experiences):' },
        { t: 'list', items: [
          '**Facilitator of Learning:** Designs open-ended tasks, labs and discussions so learners actively construct understanding instead of passively copying notes.',
          '**Mentor & Counsellor:** Supports adolescents\' emotional wellbeing, guides career and subject choices, and spots early signs of stress or learning difficulty.',
          '**Reflective Practitioner & Action Researcher:** Continuously evaluates what worked and what failed in each class, using small-scale classroom action research to refine instruction.',
          '**Co-Learner & Lifelong Learner:** Especially crucial in Computer Science, where languages, AI tools and frameworks evolve rapidly — NEP 2020 mandates at least **50 hours of Continuous Professional Development (CPD)** per teacher every year.',
          '**Champion of Equity & Inclusion:** Models democratic values, challenges stereotypes and ensures every learner — regardless of gender, caste, language or disability — feels valued.'
        ] },
        { t: 'example', n: '8.1', level: 1, title: 'Diagnosing communication barriers and management style', problem: 'During a Class 11 networking lesson, a teacher rapidly reads dense RFC terminology in English without diagrams while a loud generator runs outside. Students in the back stop listening and feel too intimidated to ask questions because the teacher previously mocked a "silly doubt." Identify the three communication barriers and the management style.', recognise: 'Separate environmental noise, jargon/language mismatch, and fear/intimidation.', method: 'Map each symptom to the five barrier types and Lewin\'s three styles.', steps: [
          'Loud generator outside → **Physical / Environmental Barrier**.',
          'Rapid, unexplained dense RFC jargon in English → **Semantic / Linguistic Barrier**.',
          'Fear and intimidation from prior mockery → **Psychological Barrier**.',
          'Mocking doubts and maintaining fear-based one-way control reflects an **Authoritarian** classroom style (the opposite of a Democratic facilitator).'
        ], answer: 'Physical, Semantic and Psychological barriers; Authoritarian management style.', verify: 'Switching to a Democratic style, closing windows/using clear visuals, and explaining terms in simple bilingual language removes all three barriers.' },
        { t: 'hinglish', text: '**Hinglish recap:** Classroom styles mein **Democratic (Authoritative)** hamesha sabse best hota hai — na **Authoritarian** ki tarah darr, na **Laissez-Faire** ki tarah laaparwahi. Communication tabhi poora hota hai jab **Feedback** mile. Barriers yaad rakho: **Physical** (shor/garmi), **Semantic** (mushkil shabd/bhasha), **Psychological** (darr/tanaav), **Physiological** (thakaan/kam sunayi dena). NCF 2005 aur NEP 2020 ke anusaar teacher sirf lecturer nahi, balki **Facilitator, Mentor, Counsellor aur Co-learner** hai (NEP 2020: har saal **50 ghante CPD**).' }
      ]
    },
    {
      id: 't9',
      title: '9. Evaluation, assessment (Formative, Summative, Diagnostic), CCE, rubrics and test qualities',
      level: 2,
      blocks: [
        { t: 'p', text: 'Assessment is the compass of teaching — without it, neither teacher nor learner knows whether learning objectives were actually met. Bihar STET tests precise distinctions among **Measurement**, **Assessment** and **Evaluation**, as well as the exact purposes of **Formative**, **Summative**, **Diagnostic** and **CCE** frameworks.' },
        { t: 'h', text: '1. Measurement vs Assessment vs Evaluation' },
        { t: 'list', items: [
          '**Measurement (Quantitative — "How much?"):** Assigning a numerical score to performance according to rules (e.g., *"Asha scored 38 out of 50 in the Python unit test"*). Purely quantitative, narrowest scope, no value judgement.',
          '**Assessment (Process — "How is learning progressing?"):** Gathering, interpreting and using qualitative and quantitative evidence (quizzes, lab observations, portfolios, rubrics) to give feedback and improve ongoing learning.',
          '**Evaluation (Comprehensive Value Judgement — "How good / Worth?"):** The broadest term (`Evaluation = Quantitative Measurement + Qualitative Description + Value Judgement`). It compares evidence against pre-set learning objectives to judge effectiveness and make decisions (promotion, curriculum revision, certification).'
        ] },
        { t: 'h', text: '2. Formative vs Summative vs Diagnostic Assessment & Assessment *as* Learning' },
        { t: 'table', title: 'Core Types of Classroom Assessment', head: ['Type', 'Preposition Tag', 'Timing & Stakes', 'Primary Purpose & Examples'], rows: [
          ['Formative Assessment', '**Assessment *for* Learning**', 'Continuous, *during* instruction; low-stakes / ungraded', 'Provide immediate feedback to improve teaching & learning *before* it is too late (exit tickets, dry-run checks, think-pair-share, lab observations)'],
          ['Summative Assessment', '**Assessment *of* Learning**', 'At the *end* of a unit, term or course; high-stakes', 'Certify mastery, assign grades/ranks and evaluate programme outcomes (half-yearly, board exams, STET)'],
          ['Assessment *as* Learning', '**Assessment *as* Learning**', 'Ongoing, student-led', 'Learners monitor their own progress using self-assessment checklists, learning logs and peer code reviews (builds metacognition)'],
          ['Diagnostic Assessment', 'Pinpointing root causes', 'Before a unit OR whenever persistent failure appears', 'Uncover *specific* learning gaps and misconceptions (e.g., discovering a student confuses `=` assignment with `==` equality) — always followed by **Remedial Teaching**'],
          ['Placement Assessment', 'Entry readiness', 'At the *start* of a course', 'Determine entry-level skills or suitable batch/track (entrance tests, pre-tests)']
        ] },
        { t: 'callout', kind: 'analogy', title: 'Robert Stake\'s Classic Soup Analogy (Formative vs Summative)', text: '*"When the cook tastes the soup, that\'s **Formative** assessment; when the guests taste the soup, that\'s **Summative** assessment."* Tasting while cooking lets you add salt and fix flavour in time; once served to guests, the dish is judged as a finished product.' },
        { t: 'h', text: '3. CCE (Continuous and Comprehensive Evaluation) & Remedial Teaching' },
        { t: 'p', text: '**CCE** — mandated by the **RTE Act 2009** and widely implemented by CBSE and state boards — transformed Indian school assessment around two words: **Continuous** (regular, ongoing evaluation throughout the academic year rather than a single fear-inducing annual exam, combining **Formative** and **Summative** checks) and **Comprehensive** (assessing *both* **Scholastic** areas like CS, Maths and Languages *and* **Co-Scholastic** areas like life skills, attitudes, values, art, sports and work education). Its twin goals are reducing exam stress and nurturing holistic child development.' },
        { t: 'p', text: 'Whenever formative or diagnostic tests reveal persistent conceptual gaps, teachers deliver **Remedial Teaching** — targeted, small-group or individualised re-teaching using alternative explanations, simpler scaffolds and concrete examples (never merely repeating the same failed lecture louder!). Notice the mandatory sequence tested in STET: **Diagnostic Test first → Identify exact gap → Remedial Teaching second**.' },
        { t: 'h', text: '4. Rubrics, Achievement Test Blueprint & Qualities of a Good Test' },
        { t: 'p', text: 'To grade subjective tasks fairly (like a Class 12 CS project, lab viva or essay), teachers use a **Rubric** — an explicit scoring guide listing evaluation criteria and performance levels (e.g., Exemplary / Proficient / Developing / Beginning). An **Analytic Rubric** scores each criterion separately (code correctness, modularity, documentation, UI — best for formative feedback), whereas a **Holistic Rubric** awards a single overall score (faster for summative grading). Before constructing a formal written exam, teachers prepare a **Blueprint (Table of Specifications)** — a 2D grid crossing *content topics* with *Bloom\'s cognitive objectives* and *question types* to guarantee balanced coverage and high **content validity**.' },
        { t: 'p', text: 'Every standardised or classroom test is judged on four technical qualities:' },
        { t: 'list', items: [
          '**Validity (Most Important Quality):** Does the test actually measure *what it claims to measure*? (e.g., a Python programming test that only asks students to memorise Guido van Rossum\'s biography has **low validity**). Key types: *Content validity* (matches syllabus blueprint), *Construct validity*, *Criterion/Predictive validity*.',
          '**Reliability:** Consistency and stability of scores across repeated administrations, parallel forms or different raters (e.g., if the same student gets 82 today and 41 tomorrow on an equivalent test without new learning, the test lacks reliability).',
          '**Objectivity:** Freedom from examiner bias — two qualified evaluators grading the same answer sheet arrive at the same score (highest in MCQs and rubric-scored items).',
          '**Usability / Practicability:** Ease of administration, time required, cost and interpretability.'
        ] },
        { t: 'callout', kind: 'trap', title: 'The Golden Relationship: Validity vs Reliability!', text: 'Memorise this exact logical rule: **A valid test is ALWAYS reliable, but a reliable test is NOT necessarily valid!** Analogy: a bathroom scale that consistently shows 5 kg less every single time you step on it is highly **reliable** (consistent), yet **invalid** (inaccurate). Without consistency (reliability), a test can never be valid.' },
        { t: 'p', text: 'Finally, distinguish **Norm-Referenced Testing (NRT)** — which compares a student\'s score against *other students\' scores* to produce ranks or percentiles (e.g., JEE, competitive merit lists) — from **Criterion-Referenced Testing (CRT)** — which measures mastery against a *fixed standard or learning objective* regardless of how peers perform (e.g., driving licence test, minimum qualifying marks in Bihar STET, or checking whether a student can write a working binary search).' },
        { t: 'example', n: '9.1', level: 2, title: 'Choosing among Formative, Summative, Diagnostic and Remedial', problem: 'After noticing that 12 out of 40 Class 11 students keep getting `IndexError` in Python list loops, the teacher gives a short 5-item ungraded probe specifically isolating `0`-based indexing, `range(n)` end-exclusion and off-by-one bounds, and then holds a 20-minute hands-on trace session for those 12 students. Identify the two pedagogical steps used.', recognise: 'Isolating the exact root misconception = Diagnostic; targeted follow-up instruction = Remedial.', method: 'Match the probe and the follow-up session to assessment types.', steps: [
          'The 5-item probe designed specifically to pinpoint *why* students fail (indexing vs `range()` vs bounds) is a **Diagnostic Test**.',
          'The targeted 20-minute trace session addressing those exact gaps for the 12 struggling students is **Remedial Teaching** (operating within a broader **Formative** cycle).'
        ], answer: 'Diagnostic Testing followed by Remedial Teaching.', verify: 'Diagnostic always precedes Remedial — you must diagnose the illness before prescribing the remedy.' },
        { t: 'example', n: '9.2', level: 2, title: 'Diagnosing Reliability vs Validity in a flawed test', problem: 'To test students\' ability to write SQL queries, a teacher gives a 50-question multiple-choice quiz on the history of computer hardware. Every student gets almost the exact same score when re-tested a week later. Is this test reliable, valid, both, or neither?', recognise: 'Check consistency on re-test (reliability) separately from whether it measures SQL writing (validity).', method: 'Evaluate Reliability and Validity independently.', steps: [
          'Students receive almost identical scores on re-testing → the test is **high in Reliability** (consistent).',
          'However, hardware history MCQs do NOT measure the ability to write SQL queries → the test is **invalid (low Validity)**.'
        ], answer: 'Reliable, but NOT valid.', verify: 'Confirms the golden rule: a test can be reliable without being valid, though a valid test must be reliable.' },
        { t: 'hinglish', text: '**Hinglish recap:** **Formative** = Assessment *for* Learning (padhai ke dauran feedback — jaise cook ka soup chakhna); **Summative** = Assessment *of* Learning (ant mein grade/marks — jaise mehmaan ka soup chakhna); **Assessment *as* Learning** = self/peer check. **Diagnostic** = kami pakadna, jiske baad **Remedial Teaching** hoti hai. **CCE** = Continuous + Comprehensive (Scholastic + Co-scholastic). **Validity** (jo maapna hai wahi maape) sabse zaroori gun hai: **Valid test hamesha Reliable hota hai, par har Reliable test Valid nahi hota!**' }
      ]
    },
    {
      id: 't10',
      title: '10. Inclusive education, CWSN, RPwD Act 2016, RTE Act 2009 and NEP 2020',
      level: 3,
      blocks: [
        { t: 'p', text: 'Modern Indian education rests on a constitutional promise of equity: every child — regardless of disability, gender, caste, language or economic background — has an equal right to learn with dignity in a supportive neighbourhood school. Four interconnected pillars dominate Bihar STET Paper II: **Inclusive Education & CWSN**, the **RPwD Act 2016**, the **RTE Act 2009**, and the **National Education Policy (NEP) 2020**.' },
        { t: 'h', text: '1. Segregation vs Integrated vs Inclusive Education' },
        { t: 'p', text: 'Policy evolved through three distinct models, and STET frequently asks you to spot the difference between *Integrated* and *Inclusive* education:' },
        { t: 'list', items: [
          '**Segregated (Special) Education:** Children with disabilities are placed in separate special schools away from mainstream peers.',
          '**Integrated Education:** Children with special needs are placed inside regular schools, **but the child is expected to adjust to the existing rigid school system** with minimal structural adaptation.',
          '**Inclusive Education (Gold Standard):** **The school system adapts to the child** — redesigning curriculum, pedagogy, physical infrastructure (ramps, Braille, screen readers, captioning) and assessment so *all* learners (with and without disabilities) learn together in the same regular classroom. Two practical frameworks power inclusion: **UDL (Universal Design for Learning)** — offering multiple means of *representation*, *engagement* and *expression* — and an **IEP (Individualised Education Plan)** tailored for learners needing targeted accommodations.'
        ] },
        { t: 'h', text: '2. Understanding CWSN (Children With Special Needs) & Gifted Learners' },
        { t: 'table', title: 'High-Yield CWSN Conditions & Classroom Accommodations', head: ['Condition', 'Core Difficulty / Profile', 'Supportive Classroom Accommodation'], rows: [
          ['**Dyslexia**', 'Specific Learning Disability in **reading**, phonological decoding, spelling and word fluency (NOT low intelligence!)', 'Audio textbooks, extra reading time, dyslexic-friendly sans-serif fonts, oral testing options, screen readers'],
          ['**Dyscalculia**', 'Specific Learning Disability in **mathematics**, number sense, arithmetic operations and place value', 'Visual number lines, step-by-step worked templates, calculators where permitted, graph paper for alignment'],
          ['**Dysgraphia**', 'Specific Learning Disability in **writing**, handwriting legibility, spacing, fine-motor transcription and spelling', 'Allow typing on keyboard/laptop, speech-to-text, wider-ruled paper, oral responses, extra time'],
          ['**Dyspraxia**', 'Developmental coordination disorder affecting fine/gross motor planning', 'Ergonomic keyboards, chunked lab instructions, extra time for physical lab wiring'],
          ['**ADHD**', 'Attention-Deficit / Hyperactivity Disorder: persistent inattention, hyperactivity and/or impulsivity', 'Short structured tasks, front-row distraction-free seating, movement breaks, clear visual checklists'],
          ['**Autism (ASD)**', 'Autism Spectrum Disorder: differences in social communication, sensory sensitivity and preference for predictable routines', 'Predictable schedules, literal/clear instructions, calm sensory space, visual cues'],
          ['**Gifted / Creative Learners**', 'High intellectual ability, rapid mastery, divergent thinking (Guilford)', '**Enrichment** (deeper open-ended coding challenges, research projects) and **Acceleration** (skipping routine drills) — never busywork']
        ] },
        { t: 'h', text: '3. Rights of Persons with Disabilities (RPwD) Act, 2016' },
        { t: 'p', text: 'The **RPwD Act, 2016** replaced the earlier Persons with Disabilities Act of 1995 to align Indian law with the UN Convention on the Rights of Persons with Disabilities (UNCRPD). Memorise its exact statutory numbers:' },
        { t: 'list', items: [
          '**21 Specified Disabilities** (expanded sharply from **7** in the 1995 Act — now explicitly including Specific Learning Disabilities like Dyslexia/Dyscalculia, Autism Spectrum Disorder, Acid Attack Victims, Thalassemia, Haemophilia, Sickle Cell Disease, Parkinson\'s, Multiple Sclerosis and Cerebral Palsy).',
          '**Benchmark Disability:** Defined as **not less than 40%** of a specified disability certified by a competent medical authority.',
          '**Reservation Quotas:** **4%** reservation in **government jobs** (up from 3%) and **5%** reservation in **higher educational institutions** (up from 3%), with upper age relaxation of 5 years for admission.',
          '**Right to Free Education:** Every child with a benchmark disability has the right to **free education up to 18 years of age** (note: wider than RTE\'s 6–14 years!), along with free books, assistive devices, barrier-free access and inclusive school support.'
        ] },
        { t: 'h', text: '4. Right of Children to Free and Compulsory Education (RTE) Act, 2009' },
        { t: 'p', text: 'Backed by the **86th Constitutional Amendment Act (2002)** — which inserted **Article 21A** making elementary education a Fundamental Right (and added Fundamental Duty 51A(k)) — Parliament enacted the **RTE Act in August 2009**, and it came into force across India on **1 April 2010**:' },
        { t: 'list', items: [
          '**Age & Grade Scope:** Free and compulsory elementary education for every child aged **6 to 14 years** (Classes 1 to 8) in a neighbourhood school.',
          '**25% EWS / Disadvantaged Quota (Section 12(1)(c)):** Private unaided (non-minority) schools must reserve at least **25% of entry-level seats** for children from Economically Weaker Sections (EWS) and disadvantaged groups, reimbursed by the state.',
          '**Zero Corporal Punishment (Section 17):** Strictly prohibits physical punishment and mental harassment of any child.',
          '**No Capitation Fee & No Screening:** Schools cannot charge capitation fees or subject young children/parents to admission screening tests.',
          '**Pupil-Teacher Ratio (PTR) & Working Days:** **30:1** for Primary (Classes 1–5; 200 working days / 800 instructional hours) and **35:1** for Upper Primary (Classes 6–8; 220 working days / 1000 instructional hours). Teachers must complete **45 working hours per week** including preparation.',
          '**School Management Committee (SMC):** Mandated in government/aided schools with **75% parent/guardian representation** (at least 50% women). (Note: the original No-Detention Policy up to Class 8 was amended in **2019** allowing states to hold regular exams in Classes 5 and 8 with a re-test opportunity.)'
        ] },
        { t: 'h', text: '5. National Education Policy (NEP) 2020' },
        { t: 'p', text: 'Approved by the Union Cabinet on **29 July 2020** based on the committee chaired by former ISRO chief **Dr. K. Kasturirangan**, **NEP 2020** is India\'s third education policy (after **1968** and **1986**, modified in 1992). It replaces the 34-year-old **10+2** school architecture with a developmentally aligned **5+3+3+4 curricular and pedagogical structure** spanning ages **3 to 18**:' },
        { t: 'svg', svg: nepSvg, title: 'NEP 2020: 5+3+3+4 Curricular Structure vs Old 10+2 System', caption: 'NEP 2020 formally brings early childhood care and education (ages 3–6) into the school continuum and introduces coding and vocational exposure from Grade 6.' },
        { t: 'list', items: [
          '**Foundational Stage (5 years — Ages 3–8):** 3 years of Anganwadi / Pre-school / Balvatika + **Grades 1–2**. Play-based, activity-based learning focused on **FLN (Foundational Literacy and Numeracy)**, implemented nationally via the **NIPUN Bharat** mission (National Initiative for Proficiency in Reading with Understanding and Numeracy).',
          '**Preparatory Stage (3 years — Ages 8–11):** **Grades 3–5**. Discovery-based, interactive classroom learning building reading, writing, speaking, science and numeracy.',
          '**Middle Stage (3 years — Ages 11–14):** **Grades 6–8**. Subject-oriented experiential learning — crucially introducing **Coding from Grade 6** and **10 bagless days** of local vocational exposure (carpentry, pottery, electrical, gardening, etc.).',
          '**Secondary Stage (4 years — Ages 14–18):** **Grades 9–12**. Multidisciplinary study with **no rigid separation** between Arts, Commerce and Science streams, flexible subject choices and critical thinking.',
          '**Language Policy:** **Mother tongue / local / regional language** as medium of instruction **at least until Grade 5** (preferably Grade 8 and beyond), following a flexible **Three-Language Formula** with no language imposed on any state.',
          '**Assessment Reform & PARAKH:** Shift from rote summative testing to competency-based, formative assessment; creation of **PARAKH** (*Performance Assessment, Review, and Analysis of Knowledge for Holistic Development*) as the national assessment centre; **360-degree Holistic Progress Card** (self, peer and teacher feedback); board exams made modular/easier to test core competencies.',
          '**Key Quantitative Targets:** **100% Gross Enrolment Ratio (GER)** in school education (pre-school to secondary) by **2030**; **50% GER** in higher education by **2035**; public investment in education raised to **6% of GDP**; **4-year Integrated B.Ed. (ITEP)** as the minimum degree qualification for teaching by **2030**; **Academic Bank of Credits (ABC)** and multiple entry/exit in undergraduate degrees.'
        ] },
        { t: 'example', n: '10.1', level: 2, title: 'Mapping NEP 2020 age groups, stages and coding mandate', problem: 'A 12-year-old student enters Grade 6 in a Bihar government school under NEP 2020. (a) Which NEP 2020 curricular stage is she in, and what is its age span? (b) Name two flagship curricular additions that begin right at Grade 6 under NEP 2020.', recognise: 'Check the 5+3+3+4 breakdown for Grade 6 (age 12) and recall the Grade 6 mandates.', method: 'Match Grade 6 against Foundational (Balvatika–2), Preparatory (3–5), Middle (6–8) and Secondary (9–12).', steps: [
          'Grades 6–8 correspond to the **Middle Stage**, lasting **3 years** and covering **ages 11–14**.',
          'Under NEP 2020, two landmark additions begin at **Grade 6**: (1) **Coding** as part of computational thinking, and (2) **Vocational education / internships** (including 10 bagless days with local artisans).'
        ], answer: '(a) Middle Stage (3 years, ages 11–14); (b) Coding and vocational education (with 10 bagless days).', verify: 'Check the 5+3+3+4 age sums: 3–8 (5), 8–11 (3), 11–14 (3 → Middle), 14–18 (4 → Secondary).' },
        { t: 'example', n: '10.2', level: 2, title: 'Distinguishing RTE 2009 vs RPwD 2016 and identifying CWSN', problem: 'A Class 11 student speaks fluently and explains algorithms brilliantly aloud, yet reverses letters when reading code handouts and struggles to spell variable names on paper. (a) Which Specific Learning Disability does this profile suggest? (b) Under which Act is he entitled to free education up to age 18 and 5% reservation in higher education?', recognise: 'Reading/letter-reversal/decoding difficulty with intact oral intelligence = Dyslexia. Free education up to 18 + 5% higher-ed reservation = RPwD Act 2016.', method: 'Match the symptom profile to Dyslexia/Dyscalculia/Dysgraphia and compare RTE (6–14) vs RPwD (up to 18).', steps: [
          'Difficulty specifically in reading, decoding and letter reversals while oral reasoning is strong → **Dyslexia** (a Specific Learning Disability).',
          'RTE Act 2009 covers ages **6–14**; free education **up to age 18**, recognition of **21 disabilities** (including SLD), **4% government job** and **5% higher-education reservation** are mandated by the **RPwD Act, 2016**.'
        ], answer: '(a) Dyslexia; (b) Rights of Persons with Disabilities (RPwD) Act, 2016.', verify: 'If the difficulty were strictly arithmetic/numbers, it would be Dyscalculia; strictly handwriting motor control, Dysgraphia.' },
        { t: 'hinglish', text: '**Hinglish recap:** **Inclusive Education** mein *system* bachche ke hisaab se badalta hai (Integrated mein bachche ko adjust karna padta tha). **Dyslexia** = reading, **Dyscalculia** = maths, **Dysgraphia** = writing. **RPwD Act 2016**: **21 disabilities**, **4% govt jobs**, **5% higher education**, **18 saal tak muft shiksha**. **RTE Act 2009** (Art **21A**, laagu **1 April 2010**): **6–14 saal** muft shiksha, private schools mein **25% EWS quota**, **Section 17** corporal punishment ban. **NEP 2020** (Kasturirangan): **5+3+3+4** (3–8, 8–11, 11–14, 14–18), **NIPUN Bharat (FLN)**, **PARAKH**, Grade 5 tak mother tongue, aur **Grade 6 se Coding**!' }
      ]
    },
    {
      id: 't11',
      title: '11. Exam facts, Bihar STET pedagogy traps and 3-pass revision strategy',
      level: 3,
      blocks: [
        { t: 'p', text: 'In Bihar STET Paper II (Computer Science), the **30-mark Art of Teaching (Pedagogy)** section rewards precision and punishes surface-level guessing. Examiners repeatedly craft distractors around seven classic conceptual traps where two related terms sound similar in everyday English but mean opposite or distinct things in educational psychology. Lock in the master trap table below before taking any mock test.' },
        { t: 'table', title: 'High-Frequency Bihar STET Pedagogy Traps & Exact Truths', head: ['Common STET Trap', 'Exact Exam Truth'], rows: [
          ['"Negative reinforcement is a mild form of punishment"', '**FALSE!** Negative reinforcement **INCREASES** a desired behaviour by *removing* an aversive stimulus; Punishment **DECREASES** an undesired behaviour.'],
          ['"Piaget and Vygotsky agreed that child self-talk is useless"', '**FALSE!** Piaget called it *egocentric speech* (immature); **Vygotsky** called it **private speech** — a vital self-regulation tool that drives cognitive growth.'],
          ['"Summative assessment is Assessment *for* Learning"', '**FALSE!** **Formative** = Assessment ***for*** Learning (during instruction); **Summative** = Assessment ***of*** Learning (at the end); Self/peer = Assessment ***as*** Learning.'],
          ['"Evaluation is the highest level of Revised Bloom\'s Taxonomy"', '**FALSE!** Evaluation was top in **1956 Original Bloom**. In **Revised Bloom (Anderson & Krathwohl, 2001)**, **CREATE** is Level 6 (highest), above Evaluate (Level 5).'],
          ['"NEP 2020 5+3+3+4 starts at age 6 (Grade 1)"', '**FALSE!** It starts at **age 3**! Foundational = **3–8** (3 yrs ECCE + Gr 1–2); Preparatory = **8–11** (Gr 3–5); Middle = **11–14** (Gr 6–8, **Coding from Gr 6**); Secondary = **14–18** (Gr 9–12).'],
          ['"A reliable test is always valid"', '**FALSE!** Reversed logic! A **valid** test is always reliable, but a **reliable** test (consistent) can still be invalid (measuring the wrong construct).'],
          ['"Integrated education and Inclusive education mean the same thing"', '**FALSE!** In **Integrated** education, the child adjusts to the existing school; in **Inclusive** education, the **school system adapts** (curriculum, UDL, infrastructure) to every learner.'],
          ['"RTE Act 2009 covers free education up to age 18"', '**FALSE!** **RTE Act 2009** covers ages **6–14** (Classes 1–8); **RPwD Act 2016** extends free education up to **age 18** for children with benchmark disabilities (≥ 40%).']
        ] },
        { t: 'callout', kind: 'recognise', title: 'How to Spot Bihar STET Pedagogy Questions in 5 Seconds', text: 'See **"remove chore to increase study"** → **Negative Reinforcement**. See **"with help from teacher/peer, then fade support"** → **Vygotsky ZPD + Scaffolding**. See **"modify old mental model"** → **Piaget Accommodation**. See **"storm and stress"** → **Stanley Hall**; **"Identity vs Role Confusion"** → **Erikson**. See **"examples first → rule"** → **Inductive**; **"I find out"** → **Heuristic (Armstrong)**; **"purposeful social project"** → **Kilpatrick**. See **"pinpoint root error before re-teaching"** → **Diagnostic → Remedial**. See **"21 disabilities / 4% / 5%"** → **RPwD 2016**; **"25% private / Art 21A / Sec 17"** → **RTE 2009**; **"5+3+3+4 / PARAKH / NIPUN / Grade 6 coding"** → **NEP 2020**.' },
        { t: 'h', text: 'High-Yield Chronological & Numerical Fact Sheet' },
        { t: 'list', items: [
          '**Key Theorist Pairings:** Classical Conditioning (**Pavlov**), Operant Conditioning (**Skinner**), Trial & Error + 3 Laws (**Thorndike**), 4 Cognitive Stages (**Piaget**), ZPD & Social Constructivism (**Vygotsky**), Discovery & Spiral Curriculum (**Bruner**), 8 Multiple Intelligences (**Gardner**), 5-Level Hierarchy of Needs (**Maslow**), Project Method (**Kilpatrick / Dewey**), Heuristic Method (**H.E. Armstrong**), 5-Step Lesson Plan (**Herbart**), 5E Model (**Bybee**), Cone of Experience (**Edgar Dale**), Revised Bloom (**Anderson & Krathwohl, 2001**).',
          '**Key Indian Policy Dates & Numbers:** **NPE 1968** (1st) → **NPE 1986** (2nd, modified 1992) → **86th Amendment (2002, Art 21A)** → **NCF 2005** → **RTE Act 2009** (enforced **1 April 2010**; ages **6–14**, **25%** EWS, **30:1 / 35:1** PTR, **Sec 17** no corporal punishment) → **RPwD Act 2016** (**21** disabilities, **4%** jobs, **5%** higher ed, **40%** benchmark, free ed up to **18**) → **SWAYAM (2017)** (**3** principles, **4** quadrants, **9** coordinators) → **NEP 2020** (29 July 2020, **Kasturirangan**, **5+3+3+4**, **Grade 5** mother tongue, **Grade 6** coding, **50 hrs/yr** CPD, **100%** school GER by **2030**, **50%** higher-ed GER by **2035**, **6% GDP**).'
        ] },
        { t: 'h', text: '3-Pass Revision Strategy for 26+ / 30 in Bihar STET Paper II' },
        { t: 'list', items: [
          '**Pass 1 — Concept & Diagram Anchor (Day 1–2):** Redraw all five core visuals from memory on one blank page: Piaget 4 stages + Vygotsky ZPD, Maslow\'s 5-level pyramid, Revised Bloom\'s 6-level pyramid, Herbart\'s 5 steps, and NEP 2020\'s 5+3+3+4 structure. If you can sketch those five cleanly, 60% of PED.1–PED.3 is locked in.',
          '**Pass 2 — Scenario Discrimination Drill (Day 3–4):** Solve the 38 practice MCQs below under a 25-minute timer. For every wrong answer, write a 1-line "why I fell for the trap" note (especially on Reinforcement vs Punishment, Formative vs Diagnostic, and Piaget vs Vygotsky). Remember: in scenario MCQs, **eliminate authoritarian, rote-memorisation, labelling or punitive options immediately** — Indian pedagogy keys almost always favour learner-centred, inclusive, constructivist and empathetic responses.',
          '**Pass 3 — Rapid-Fire Statutory & Theorist Flashcards (Exam Week):** Spend 10 minutes daily flipping the 18 flashcards at the bottom of this chapter so statutory numbers (21, 4%, 5%, 25%, 30:1, 35:1, 1 April 2010, 5+3+3+4, 4 quadrants) become instant reflex.'
        ] },
        { t: 'callout', kind: 'shortcut', title: 'The "Golden Elimination Rule" for STET Scenario MCQs', text: 'When a STET question asks *"What should a teacher do if a student..."*, immediately reject any option that involves **punishing/scolding**, **ignoring the student**, **complaining to the principal/parents as Step 1**, **segregating the child**, or **forcing rote memorisation**. Prefer options that **diagnose the root cause**, **scaffold / differentiate**, **give constructive private feedback**, **involve active participation**, or **ensure inclusion and safety**.' },
        { t: 'hinglish', text: '**Hinglish recap:** Bihar STET Paper II mein Pedagogy ke **30 marks** sabse tez aur bharosemand score dilate hain. Bas 5 diagrams (Piaget-Vygotsky, Maslow, Revised Bloom, Herbart, NEP 5+3+3+4), 8 classic traps (khaaskar Negative Reinforcement ≠ Punishment aur Create = Revised Bloom Top), aur "Golden Elimination Rule" (dand/ratta/ignore hatao, diagnosis/scaffolding/inclusion chuno) pakka kar lo — 26+ marks aaram se nikal jaayenge!' }
      ]
    }
  ],
  summary: {
    points: [
      'Growth is quantitative and stops at maturity (~18–21 yrs); Development is qualitative, continuous (womb to tomb), follows cephalocaudal (head-to-toe) and proximodistal (centre-to-periphery) principles, and equals Heredity × Environment.',
      'Adolescence (12–18 yrs, Class 11–12) is Stanley Hall\'s "storm and stress" and Erikson\'s Identity vs Role Confusion stage — requiring respect, peer collaboration and educational, vocational and personal guidance.',
      'Behaviourism: Pavlov (Classical Conditioning: UCS/UCR/CS/CR), Skinner (Operant Conditioning: Positive/Negative Reinforcement INCREASES behaviour; Punishment DECREASES behaviour), Thorndike (Trial & Error + Laws of Readiness, Exercise, Effect).',
      'Constructivism: Piaget (4 stages: Sensorimotor 0–2, Preoperational 2–7, Concrete 7–11, Formal 11+; Assimilation/Accommodation), Vygotsky (ZPD, Scaffolding, MKO, Private Speech), Bruner (Discovery, Enactive/Iconic/Symbolic, Spiral Curriculum).',
      'Gardner proposed 8 Multiple Intelligences; Maslow built a 5-level Hierarchy of Needs (Physiological → Safety → Belonging → Esteem → Self-Actualization); intrinsic motivation outperforms extrinsic rewards.',
      'Methods & Planning: Kilpatrick (Project), Armstrong (Heuristic), Inductive (examples → rule) vs Deductive (rule → examples), Herbart\'s 5 steps (Preparation → Presentation → Association → Generalisation → Application), Revised Bloom\'s 6 levels (Remember → Understand → Apply → Analyze → Evaluate → Create).',
      'TLM & ICT: Edgar Dale\'s Cone (concrete base to abstract apex), SWAYAM (4 quadrants: Video, Reading Material, Self-Assessment, Discussion Forum), DIKSHA (QR-code textbooks), PM e-VIDYA, Pair Programming and CS Unplugged.',
      'Assessment & Inclusion: Formative (for learning) vs Summative (of learning) vs Diagnostic (gaps → Remedial); CCE (scholastic + co-scholastic); Valid tests are always reliable (not vice versa); RPwD 2016 (21 disabilities, 4% jobs, 5% higher ed, free ed to 18); RTE 2009 (Art 21A, 6–14 yrs, 25% EWS, Sec 17 no corporal punishment); NEP 2020 (5+3+3+4, NIPUN Bharat FLN, PARAKH, mother tongue to Gr 5, coding from Gr 6).'
    ],
    terms: [
      ['Cephalocaudal / Proximodistal', 'Head-to-toe (vertical) vs centre-to-periphery (outward) directional principles of physical development.'],
      ['Negative Reinforcement', 'Strengthening (increasing) a desired behaviour by removing an unpleasant/aversive stimulus — NOT punishment.'],
      ['ZPD & Scaffolding', 'Vygotsky\'s gap between independent and assisted ability (ZPD), bridged by temporary fading support (Scaffolding) from an MKO.'],
      ['Assimilation vs Accommodation', 'Fitting new info into an existing schema (Assimilation) vs modifying/creating a schema (Accommodation) in Piaget\'s theory.'],
      ['Revised Bloom\'s Taxonomy', 'Anderson & Krathwohl (2001) cognitive verb hierarchy: Remember → Understand → Apply → Analyze → Evaluate → Create.'],
      ['Formative vs Summative', 'Ongoing low-stakes Assessment *for* Learning (feedback) vs end-term high-stakes Assessment *of* Learning (grading).'],
      ['Reliability vs Validity', 'Consistency of test scores (Reliability) vs accuracy in measuring the intended construct (Validity; valid implies reliable).'],
      ['Inclusive Education', 'Adapting the school\'s curriculum, pedagogy and environment (UDL/IEP) so all children including CWSN learn together.'],
      ['SWAYAM 4 Quadrants', 'Video lectures, downloadable reading material, self-assessment tests/quizzes, and online discussion forum.'],
      ['NEP 2020 5+3+3+4', 'Foundational (3–8), Preparatory (8–11), Middle (11–14, coding from Gr 6), and Secondary (14–18) curricular stages.']
    ],
    mistakes: [
      'Confusing Negative Reinforcement with Punishment (negative reinforcement ALWAYS increases a desired behaviour).',
      'Selecting Evaluation instead of Create as the apex of Revised Bloom\'s Taxonomy (Anderson & Krathwohl, 2001).',
      'Mixing up Piaget (thought precedes language; egocentric speech) with Vygotsky (language drives thought; private speech).',
      'Confusing Formative Assessment (for learning), Summative Assessment (of learning) and Diagnostic Assessment (finding root gaps).',
      'Thinking a reliable test is automatically valid — validity requires reliability, but reliability does NOT guarantee validity.',
      'Confusing RTE Act 2009 (free education ages 6–14) with RPwD Act 2016 (free education up to age 18 for benchmark disabilities).',
      'Thinking NEP 2020\'s 5+3+3+4 starts at age 6 (it starts at age 3 with 3 years of ECCE/Balvatika + Grades 1–2).'
    ]
  },
  formulaSheet: [
    ['Development interaction', 'Development = Heredity × Environment (interactive product)'],
    ['Intelligence Quotient (IQ)', 'IQ = (Mental Age / Chronological Age) × 100'],
    ['Operant 2 × 2 Rule', 'Positive = Add (+), Negative = Remove (−); Reinforcement = Increase ↑, Punishment = Decrease ↓'],
    ['Piaget 4 Stages', 'Sensorimotor (0–2) → Preoperational (2–7) → Concrete Operational (7–11) → Formal Operational (11+)'],
    ['Herbart\'s 5 Steps (PPAGA)', 'Preparation → Presentation → Association/Comparison → Generalisation → Application'],
    ['Revised Bloom (2001)', 'Remember → Understand → Apply → Analyze → Evaluate → Create (LOTS: 1–3, HOTS: 4–6)'],
    ['SWAYAM 4 Quadrants', '1. Video Lectures  2. Downloadable Reading  3. Self-Assessment Quizzes  4. Discussion Forum'],
    ['Validity vs Reliability', 'Valid ⇒ Reliable (always);  Reliable ⇏ Valid (not necessarily)'],
    ['RTE Act 2009 Numbers', 'Art 21A | Enforced 1 Apr 2010 | Ages 6–14 | 25% EWS | PTR 30:1 (Pri), 35:1 (UP) | Sec 17 No Punishment'],
    ['RPwD Act 2016 Numbers', '21 Disabilities | ≥ 40% Benchmark | 4% Govt Jobs | 5% Higher Ed | Free Ed up to Age 18'],
    ['NEP 2020 5+3+3+4', 'Foundational 5 (3–8) | Preparatory 3 (8–11) | Middle 3 (11–14, Coding Gr 6) | Secondary 4 (14–18)']
  ],
  exam: {
    focus: [
      'Scenario-based MCQs testing Negative Reinforcement vs Punishment, Piaget\'s stages/Assimilation-Accommodation, and Vygotsky\'s ZPD/Scaffolding.',
      'Direct attribution of theorists: Stanley Hall, Erikson, Pavlov, Skinner, Thorndike, Gardner, Maslow, Kilpatrick, Armstrong, Herbart, Dale, Anderson & Krathwohl.',
      'Classifying classroom tasks on Revised Bloom\'s Taxonomy (Remember → Create) and selecting Formative, Summative or Diagnostic/Remedial assessment.',
      'Exact statutory facts and numbers from RTE Act 2009, RPwD Act 2016, NEP 2020 (5+3+3+4, NIPUN Bharat, PARAKH, Grade 6 coding) and ICT platforms (SWAYAM 4 quadrants, DIKSHA, PM e-VIDYA).',
      'Child-centred, democratic and inclusive classroom decision-making (eliminating punitive, rote or segregating distractors).'
    ],
    note: 'No official Bihar STET PYQ texts are reproduced verbatim because verified official papers with final keys are not stored in the repository; all 38 practice MCQs below are original, syllabus-aligned AI-generated practice questions (labelled).'
  },
  sources: [
    { label: 'Ministry of Education, Government of India — National Education Policy (NEP) 2020' },
    { label: 'NCERT — National Curriculum Framework (NCF) 2005 & Class 11–12 Psychology Textbooks' },
    { label: 'The Right of Children to Free and Compulsory Education (RTE) Act, 2009 (Gazette of India)' },
    { label: 'The Rights of Persons with Disabilities (RPwD) Act, 2016 (Ministry of Social Justice & Empowerment)' },
    { label: 'Anita Woolfolk — Educational Psychology, 14th ed.; S.K. Mangal — Advanced Educational Psychology' },
    { label: 'L.W. Anderson & D.R. Krathwohl (2001) — A Taxonomy for Learning, Teaching, and Assessing' }
  ],
  practice: [
    { id: 'p1', type: 'mcq', difficulty: 'E', q: 'Which statement accurately distinguishes growth from development?', options: ['Growth is lifelong while development stops at age 18', 'Growth is quantitative and stops at maturity, whereas development is qualitative and continuous throughout life', 'Growth covers emotional maturity while development covers only height and weight', 'Growth and development are identical synonyms in educational psychology'], answer: 1, explain: 'Growth refers to measurable quantitative physical changes that stop at maturity; development is a broader, qualitative, lifelong process.', label: 'AI-generated practice' },
    { id: 'p2', type: 'mcq', difficulty: 'E', q: 'An infant gains control over neck and head muscles before sitting up and walking. This illustrates the:', options: ['Proximodistal principle', 'Cephalocaudal principle', 'Spiral advancement principle', 'Principle of discontinuity'], answer: 1, explain: 'Cephalocaudal (head-to-toe) development progresses downward from the head to the trunk and legs.', label: 'AI-generated practice' },
    { id: 'p3', type: 'mcq', difficulty: 'M', q: 'A child learns to wave the whole arm before mastering fine finger movements needed to type or hold a pen. Which principle applies?', options: ['Cephalocaudal principle', 'Proximodistal principle', 'Specific-to-general principle', 'Uniform rate principle'], answer: 1, explain: 'Proximodistal (centre-to-periphery) control moves outward from the spine/torso to arms and finally fingertips.', label: 'AI-generated practice' },
    { id: 'p4', type: 'mcq', difficulty: 'E', q: 'Who famously described adolescence as a period of "storm and stress"?', options: ['Jean Piaget', 'G. Stanley Hall', 'B.F. Skinner', 'Howard Gardner'], answer: 1, explain: 'G. Stanley Hall coined the phrase "storm and stress" to capture the biological and emotional turbulence of adolescence.', label: 'AI-generated practice' },
    { id: 'p5', type: 'mcq', difficulty: 'E', q: 'According to Erik Erikson, the primary psychosocial crisis faced by Class 11–12 adolescents (ages 12–18) is:', options: ['Trust vs Mistrust', 'Industry vs Inferiority', 'Identity vs Role Confusion', 'Intimacy vs Isolation'], answer: 2, explain: 'Stage 5 of Erikson\'s theory (ages 12–18) is Identity vs Role Confusion, centred on personal and vocational identity.', label: 'AI-generated practice' },
    { id: 'p6', type: 'mcq', difficulty: 'M', q: 'In Pavlov\'s classical conditioning experiment, once the dog salivates to the ringing bell alone, the bell is called the:', options: ['Unconditioned Stimulus (UCS)', 'Unconditioned Response (UCR)', 'Conditioned Stimulus (CS)', 'Neutral Response (NR)'], answer: 2, explain: 'Before pairing, the bell is a Neutral Stimulus; after repeated pairing with food, it becomes the Conditioned Stimulus (CS).', label: 'AI-generated practice' },
    { id: 'p7', type: 'mcq', difficulty: 'H', q: 'A teacher excuses students from extra weekend drill sheets whenever they submit bug-free lab programs on time. This is an example of:', options: ['Positive Reinforcement', 'Negative Reinforcement', 'Positive Punishment', 'Negative Punishment'], answer: 1, explain: 'Removing an aversive obligation (extra drill) to INCREASE a desired behaviour (timely bug-free submission) is Negative Reinforcement.', label: 'AI-generated practice' },
    { id: 'p8', type: 'mcq', difficulty: 'M', q: 'Taking away 15 minutes of a student\'s favourite free-coding lab time because they deliberately unplugged a classmate\'s keyboard is:', options: ['Negative Reinforcement', 'Positive Reinforcement', 'Positive Punishment', 'Negative Punishment'], answer: 3, explain: 'Removing a pleasant stimulus (free-coding time) to DECREASE an undesired behaviour is Negative Punishment.', label: 'AI-generated practice' },
    { id: 'p9', type: 'mcq', difficulty: 'E', q: 'Which of the following is NOT one of Edward Thorndike\'s three Primary Laws of Learning?', options: ['Law of Readiness', 'Law of Exercise', 'Law of Effect', 'Law of Equilibration'], answer: 3, explain: 'Thorndike\'s three primary laws are Readiness, Exercise and Effect; Equilibration belongs to Jean Piaget.', label: 'AI-generated practice' },
    { id: 'p10', type: 'mcq', difficulty: 'M', q: 'Which schedule of reinforcement in Skinner\'s operant conditioning produces the highest, steadiest response rate and greatest resistance to extinction?', options: ['Continuous reinforcement', 'Fixed Interval (FI)', 'Fixed Ratio (FR)', 'Variable Ratio (VR)'], answer: 3, explain: 'Variable Ratio (reward after an unpredictable number of responses) produces the highest response rate and resists extinction longest.', label: 'AI-generated practice' },
    { id: 'p11', type: 'mcq', difficulty: 'E', q: 'In Piaget\'s cognitive development theory, Object Permanence develops during which stage?', options: ['Sensorimotor (0–2 yrs)', 'Preoperational (2–7 yrs)', 'Concrete Operational (7–11 yrs)', 'Formal Operational (11+ yrs)'], answer: 0, explain: 'Infants develop Object Permanence — understanding that hidden objects still exist — during the Sensorimotor stage.', label: 'AI-generated practice' },
    { id: 'p12', type: 'mcq', difficulty: 'M', q: 'Abstract reasoning and hypothetical-deductive thinking required for Class 11–12 algorithms and proofs emerge in Piaget\'s:', options: ['Sensorimotor stage', 'Preoperational stage', 'Concrete Operational stage', 'Formal Operational stage'], answer: 3, explain: 'The Formal Operational stage (11+ years) enables abstract, hypothetical-deductive and systematic logical reasoning.', label: 'AI-generated practice' },
    { id: 'p13', type: 'mcq', difficulty: 'H', q: 'A student assumes Python tuples support `.append()` because lists do, gets a `TypeError`, and then revises her mental model to separate mutable and immutable sequences. Piaget calls this revision:', options: ['Assimilation', 'Accommodation', 'Conservation', 'Centration'], answer: 1, explain: 'Modifying an existing schema (or creating a new one) to resolve disequilibrium is Accommodation.', label: 'AI-generated practice' },
    { id: 'p14', type: 'mcq', difficulty: 'E', q: 'In Lev Vygotsky\'s sociocultural theory, the Zone of Proximal Development (ZPD) is the gap between:', options: ['IQ and EQ scores', 'What a learner can do independently and what they can do with guidance from an MKO', 'Biological age and chronological age', 'Intrinsic and extrinsic motivation'], answer: 1, explain: 'ZPD represents the distance between actual independent performance and potential performance under guidance from a More Knowledgeable Other.', label: 'AI-generated practice' },
    { id: 'p15', type: 'mcq', difficulty: 'H', q: 'How do Piaget and Vygotsky differ regarding young children talking aloud to themselves during tasks?', options: ['Both view it as a sign of language delay', 'Piaget calls it egocentric speech (immature), whereas Vygotsky calls it private speech that aids self-regulation', 'Vygotsky calls it egocentric speech, whereas Piaget calls it social scaffolding', 'Both view it strictly as conditioned operant behaviour'], answer: 1, explain: 'Piaget saw self-talk as immature egocentric speech; Vygotsky saw private speech as a vital cognitive tool that becomes inner speech.', label: 'AI-generated practice' },
    { id: 'p16', type: 'mcq', difficulty: 'M', q: 'Jerome Bruner\'s three modes of cognitive representation in order from most concrete to most abstract are:', options: ['Symbolic → Iconic → Enactive', 'Iconic → Enactive → Symbolic', 'Enactive → Iconic → Symbolic', 'Sensorimotor → Concrete → Formal'], answer: 2, explain: 'Bruner proposed Enactive (action-based), Iconic (image-based), and Symbolic (language/code-based) modes, along with the Spiral Curriculum.', label: 'AI-generated practice' },
    { id: 'p17', type: 'mcq', difficulty: 'E', q: 'A student who excels at understanding classmates\' emotions, mediating conflicts and leading group projects shows high:', options: ['Intrapersonal intelligence', 'Interpersonal intelligence', 'Spatial intelligence', 'Naturalistic intelligence'], answer: 1, explain: 'Interpersonal intelligence (Gardner) is the ability to understand and interact effectively with other people; Intrapersonal is self-understanding.', label: 'AI-generated practice' },
    { id: 'p18', type: 'mcq', difficulty: 'E', q: 'In Abraham Maslow\'s 5-level Hierarchy of Needs, which level sits at the very apex (the Growth need)?', options: ['Esteem needs', 'Safety needs', 'Love and Belongingness', 'Self-Actualization'], answer: 3, explain: 'Maslow\'s pyramid rises from Physiological → Safety → Love & Belonging → Esteem (Deficiency needs) to Self-Actualization (Growth need).', label: 'AI-generated practice' },
    { id: 'p19', type: 'mcq', difficulty: 'M', q: 'Which scenario is the clearest example of Intrinsic Motivation?', options: ['A student codes a Python quiz app purely to win a Rs 500 cash prize', 'A student memorises SQL syntax only to avoid being scolded by parents', 'A student stays back after class to explore recursion because she finds the logic fascinating', 'A student completes homework solely to earn 5 bonus internal marks'], answer: 2, explain: 'Intrinsic motivation stems from internal curiosity, enjoyment and mastery of the task itself, without external rewards or threats.', label: 'AI-generated practice' },
    { id: 'p20', type: 'mcq', difficulty: 'E', q: 'The Project Method of teaching was formally developed by:', options: ['H.E. Armstrong', 'William Heard Kilpatrick', 'J.F. Herbart', 'Edgar Dale'], answer: 1, explain: 'W.H. Kilpatrick (a disciple of John Dewey) propounded the Project Method; H.E. Armstrong propounded the Heuristic Method.', label: 'AI-generated practice' },
    { id: 'p21', type: 'mcq', difficulty: 'E', q: 'The Heuristic Method ("I find out" / placing the learner in the role of a discoverer) was propounded by:', options: ['H.E. Armstrong', 'B.F. Skinner', 'Benjamin Bloom', 'Kurt Lewin'], answer: 0, explain: 'Professor Henry Edward Armstrong developed the Heuristic Method from the Greek word heurisko ("to discover").', label: 'AI-generated practice' },
    { id: 'p22', type: 'mcq', difficulty: 'M', q: 'A teacher presents five specific examples of Python list slicing first and guides students to deduce the general `[start:stop:step]` rule. This method is:', options: ['Deductive method', 'Inductive method', 'Lecture method', 'Synthetic method'], answer: 1, explain: 'Moving from specific instances (Particular/Concrete) to a general rule is the Inductive method.', label: 'AI-generated practice' },
    { id: 'p23', type: 'mcq', difficulty: 'E', q: 'Which of the following is the correct sequence of Herbart\'s Five Formal Steps of lesson planning?', options: ['Presentation → Preparation → Generalisation → Association → Application', 'Preparation → Presentation → Association/Comparison → Generalisation → Application', 'Preparation → Application → Presentation → Generalisation → Association', 'Engage → Explore → Explain → Elaborate → Evaluate'], answer: 1, explain: 'Herbart\'s five formal steps follow PPAGA: Preparation, Presentation, Association/Comparison, Generalisation and Application.', label: 'AI-generated practice' },
    { id: 'p24', type: 'mcq', difficulty: 'M', q: 'In Anderson & Krathwohl\'s Revised Bloom\'s Taxonomy (2001), what is the highest level of the Cognitive Domain?', options: ['Evaluation', 'Synthesis', 'Analyze', 'Create'], answer: 3, explain: 'Revised Bloom\'s Taxonomy renamed Synthesis to Create and placed Create at Level 6 above Evaluate (Level 5).', label: 'AI-generated practice' },
    { id: 'p25', type: 'mcq', difficulty: 'H', q: 'A CS teacher asks Class 12 students to inspect two working sorting functions and identify why Algorithm A degrades on reverse-sorted input while Algorithm B does not. Which Revised Bloom level is targeted?', options: ['Remember', 'Understand', 'Analyze', 'Create'], answer: 2, explain: 'Breaking algorithms apart, comparing structure and diagnosing causal differences targets Level 4: Analyze (HOTS).', label: 'AI-generated practice' },
    { id: 'p26', type: 'mcq', difficulty: 'E', q: 'Which domain of Bloom\'s Taxonomy deals with attitudes, values, appreciation and emotional responsiveness?', options: ['Cognitive domain', 'Affective domain', 'Psychomotor domain', 'Metacognitive domain'], answer: 1, explain: 'The Affective domain (Krathwohl, 1964) covers feelings, values and attitudes (Receiving → Characterising).', label: 'AI-generated practice' },
    { id: 'p27', type: 'mcq', difficulty: 'M', q: 'At the widest, most concrete base of Edgar Dale\'s Cone of Experience lie:', options: ['Verbal symbols (reading text)', 'Visual symbols (charts and graphs)', 'Direct purposeful experiences (doing the real task)', 'Audio recordings and radio'], answer: 2, explain: 'Dale\'s Cone moves from Direct Purposeful Experiences (most concrete, base) up to Verbal Symbols (most abstract, apex).', label: 'AI-generated practice' },
    { id: 'p28', type: 'mcq', difficulty: 'M', q: 'Which of the following is NOT one of the four official quadrants of a SWAYAM course?', options: ['Video lectures (e-Tutorial)', 'Downloadable / printable reading material (e-Content)', 'Self-assessment tests and quizzes', 'Mandatory daily biometric classroom attendance'], answer: 3, explain: 'SWAYAM\'s four quadrants are Video lectures, Specially prepared reading material, Self-assessment tests, and an Online Discussion Forum.', label: 'AI-generated practice' },
    { id: 'p29', type: 'mcq', difficulty: 'E', q: 'Which Government of India platform powers QR-coded "Energised Textbooks" and teacher training (NISHTHA) for school education?', options: ['DIKSHA', 'NPTEL', 'PARAKH', 'Academic Bank of Credits'], answer: 0, explain: 'DIKSHA (Digital Infrastructure for Knowledge Sharing) is the national school platform powering QR-coded Energised Textbooks and NISHTHA.', label: 'AI-generated practice' },
    { id: 'p30', type: 'mcq', difficulty: 'M', q: 'In Pair Programming inside a school CS lab, the two rotating student roles are:', options: ['Coder and Grader', 'Driver and Navigator', 'Sender and Decoder', 'Lecturer and Listener'], answer: 1, explain: 'The Driver types code at the keyboard while the Navigator reviews logic, spots bugs and thinks ahead; they switch roles regularly.', label: 'AI-generated practice' },
    { id: 'p31', type: 'mcq', difficulty: 'E', q: 'Which classroom management style combines clear, fair expectations with warmth, open dialogue and mutual respect?', options: ['Authoritarian', 'Laissez-Faire', 'Democratic (Authoritative)', 'Punitive'], answer: 2, explain: 'A Democratic (Authoritative) style fosters self-discipline, intrinsic motivation, psychological safety and higher learning.', label: 'AI-generated practice' },
    { id: 'p32', type: 'mcq', difficulty: 'M', q: 'When a teacher uses dense unexplained English technical jargon in a bilingual rural classroom, students fail to grasp the lesson. This is primarily a:', options: ['Physical barrier', 'Semantic / Linguistic barrier', 'Physiological barrier', 'Mechanical barrier'], answer: 1, explain: 'Unfamiliar jargon, ambiguous words or language mismatch creates a Semantic / Linguistic barrier to communication.', label: 'AI-generated practice' },
    { id: 'p33', type: 'mcq', difficulty: 'E', q: 'Formative Assessment is best described as:', options: ['Assessment of Learning conducted at the end of a semester', 'Assessment for Learning conducted during instruction to give ongoing feedback', 'A high-stakes ranking exam for university admission', 'A purely numerical score without feedback'], answer: 1, explain: 'Formative Assessment is Assessment for Learning — ongoing, low-stakes checks used to improve teaching and learning in real time.', label: 'AI-generated practice' },
    { id: 'p34', type: 'mcq', difficulty: 'M', q: 'Before conducting Remedial Teaching for a struggling student, a teacher must first administer a:', options: ['Summative board exam', 'Diagnostic test to pinpoint specific learning gaps', 'Norm-referenced competitive rank test', 'Standardised IQ test'], answer: 1, explain: 'Diagnostic testing identifies the exact root misconception or gap so that subsequent Remedial Teaching targets it directly.', label: 'AI-generated practice' },
    { id: 'p35', type: 'mcq', difficulty: 'H', q: 'Which logical statement about test Reliability and Validity is ALWAYS true?', options: ['A reliable test is always valid', 'A valid test is always reliable, but a reliable test is not necessarily valid', 'Reliability and validity are completely independent qualities', 'A test can be highly valid even if it produces random, inconsistent scores'], answer: 1, explain: 'Validity requires consistency (reliability), so every valid test is reliable; however, a consistently biased test can be reliable yet invalid.', label: 'AI-generated practice' },
    { id: 'p36', type: 'mcq', difficulty: 'E', q: 'A student with normal intelligence who faces persistent difficulty specifically with number sense, arithmetic calculations and place value is most likely experiencing:', options: ['Dyslexia', 'Dysgraphia', 'Dyscalculia', 'Dyspraxia'], answer: 2, explain: 'Dyscalculia is a Specific Learning Disability affecting mathematical reasoning and calculations (Dyslexia = reading; Dysgraphia = writing).', label: 'AI-generated practice' },
    { id: 'p37', type: 'mcq', difficulty: 'M', q: 'Under the RPwD Act 2016, how many disabilities are recognised, and what are the reservation percentages for government jobs and higher education?', options: ['7 disabilities; 3% jobs and 3% higher education', '21 disabilities; 4% government jobs and 5% higher education', '14 disabilities; 5% government jobs and 4% higher education', '21 disabilities; 10% government jobs and 10% higher education'], answer: 1, explain: 'RPwD Act 2016 expanded recognised disabilities from 7 to 21, raising reservations to 4% in government jobs and 5% in higher education.', label: 'AI-generated practice' },
    { id: 'p38', type: 'mcq', difficulty: 'M', q: 'Under NEP 2020, what are the age groups of the 5+3+3+4 structure, and from which grade is coding introduced?', options: ['Ages 6–11, 11–14, 14–16, 16–18; coding from Grade 9', 'Ages 3–8, 8–11, 11–14, 14–18; coding from Grade 6', 'Ages 3–6, 6–10, 10–14, 14–18; coding from Grade 8', 'Ages 5–10, 10–13, 13–16, 16–20; coding from Grade 6'], answer: 1, explain: 'NEP 2020\'s 5+3+3+4 spans Foundational (3–8), Preparatory (8–11), Middle (11–14, where Coding starts in Grade 6), and Secondary (14–18).', label: 'AI-generated practice' }
  ],
  flashcards: [
    { q: 'Growth vs Development in one line?', a: 'Growth = quantitative physical change that stops at maturity; Development = qualitative, continuous lifelong change (Heredity × Environment).' },
    { q: 'Cephalocaudal vs Proximodistal direction?', a: 'Cephalocaudal = head-to-toe (vertical); Proximodistal = centre/spine outward to fingers (horizontal).' },
    { q: 'Stanley Hall & Erikson on Adolescence (12–18 yrs)?', a: 'Stanley Hall: "Storm and Stress"; Erik Erikson: Identity vs Role Confusion (Stage 5).' },
    { q: 'Why is Negative Reinforcement NOT punishment?', a: 'Negative reinforcement INCREASES a desired behaviour by removing an unpleasant stimulus; Punishment DECREASES an undesired behaviour.' },
    { q: 'Thorndike\'s Three Primary Laws of Learning?', a: 'Law of Readiness, Law of Exercise (Use/Disuse), and Law of Effect.' },
    { q: 'Piaget\'s 4 Cognitive Stages with ages?', a: 'Sensorimotor (0–2), Preoperational (2–7), Concrete Operational (7–11), Formal Operational (11+).' },
    { q: 'Piaget: Assimilation vs Accommodation?', a: 'Assimilation = fitting new info into an existing schema; Accommodation = modifying or creating a schema to resolve disequilibrium.' },
    { q: 'Vygotsky: ZPD, MKO and Scaffolding?', a: 'ZPD = gap between solo and assisted ability; MKO = More Knowledgeable Other; Scaffolding = temporary support gradually faded.' },
    { q: 'Piaget vs Vygotsky on child self-talk?', a: 'Piaget called it egocentric speech (immature); Vygotsky called it private speech (a vital self-regulation tool).' },
    { q: 'Bruner\'s 3 modes of representation & curriculum model?', a: 'Enactive (action) → Iconic (image) → Symbolic (language/code); Spiral Curriculum & Discovery Learning.' },
    { q: 'Maslow\'s 5-level Hierarchy of Needs (bottom to top)?', a: 'Physiological → Safety → Love & Belonging → Esteem (4 Deficiency needs) → Self-Actualization (Growth need).' },
    { q: 'Who propounded the Project Method and the Heuristic Method?', a: 'Project Method = W.H. Kilpatrick (rooted in Dewey); Heuristic Method = H.E. Armstrong.' },
    { q: 'Herbart\'s Five Formal Steps of Lesson Planning?', a: 'Preparation → Presentation → Association/Comparison → Generalisation → Application (PPAGA).' },
    { q: 'Revised Bloom\'s Taxonomy (Anderson & Krathwohl, 2001) 6 levels?', a: 'Remember → Understand → Apply → Analyze → Evaluate → Create (LOTS: 1–3; HOTS: 4–6; Create is top).' },
    { q: 'SWAYAM\'s 3 principles and 4 quadrants?', a: 'Principles: Access, Equity, Quality. Quadrants: Video lectures, Downloadable reading material, Self-assessment quizzes, Discussion forum.' },
    { q: 'Formative vs Summative vs Diagnostic Assessment?', a: 'Formative = Assessment for Learning (ongoing feedback); Summative = Assessment of Learning (end-term grade); Diagnostic = pinpoints root gaps before Remedial Teaching.' },
    { q: 'Key numbers of RTE Act 2009 and RPwD Act 2016?', a: 'RTE 2009 (Art 21A, 1 Apr 2010): ages 6–14, 25% EWS, PTR 30:1/35:1, Sec 17 no punishment. RPwD 2016: 21 disabilities, 4% jobs, 5% higher ed, free ed to 18.' },
    { q: 'NEP 2020 5+3+3+4 ages, FLN mission, assessment body & coding grade?', a: '5 (3–8) + 3 (8–11) + 3 (11–14) + 4 (14–18); FLN = NIPUN Bharat; Assessment centre = PARAKH; Mother tongue to Gr 5; Coding from Grade 6.' }
  ]
});
})();
