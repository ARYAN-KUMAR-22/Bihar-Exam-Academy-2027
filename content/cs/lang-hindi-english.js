/* FULL CHAPTER — BPSC TRE Part I Qualifying Language Paper (Hindi Vyakaran & English Grammar):
   Hindi Sandhi (Swar, Vyanjan, Visarga); Hindi Samas (6 types & Karmadharaya vs Bahuvrihi);
   Hindi Vocabulary (Paryayvachi, Vilom, Anek Shabdon ke liye Ek Shabd, Tadbhav-Tatsam);
   Hindi Muhavare, Lokoktiyan, Upsarg-Pratyay, Karak, Ling-Vachan, Shuddh-Ashuddh & Comprehension;
   English Parts of Speech, Articles (sound-based a/an/the, zero article) & Determiners;
   English 12 Tenses & Subject-Verb Agreement; Active-Passive Voice & Direct-Indirect Narration;
   Prepositions, Phrasal Verbs & Error Spotting; English Vocabulary (Synonyms, Antonyms, OWS, Idioms)
   & Reading Comprehension; BPSC TRE Qualifying Language Paper Strategy (30% threshold, time plan, traps).
   Covers syllabus chapter LANG.1 (BPSC TRE Part I Qualifying Language Paper).
   Written for Bihar Exam Academy 2027 (original explanations).
   Practice questions are AI-generated (labelled). */
(function () {
var S = 'font-family:var(--sans)';
function t(x, y, s, o) { o = o || {}; return '<text x="' + x + '" y="' + y + '" font-size="' + (o.size || 13) + '"' + (o.anchor ? ' text-anchor="' + o.anchor + '"' : '') + (o.bold ? ' font-weight="700"' : '') + (o.mono ? ' font-family="var(--mono)"' : '') + ' fill="' + (o.fill || 'var(--ink)') + '">' + s + '</text>'; }
function rect(x, y, w, h, fill, rx, stroke) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (rx == null ? 4 : rx) + '" fill="' + fill + '" stroke="' + (stroke || 'var(--line)') + '"/>'; }
function line(x1, y1, x2, y2, col, w, dash) { return '<path d="M' + x1 + ',' + y1 + ' L' + x2 + ',' + y2 + '" stroke="' + (col || 'var(--ink2)') + '" stroke-width="' + (w || 1.4) + '" fill="none"' + (dash ? ' stroke-dasharray="5 4"' : '') + '/>'; }
function head(x1, y1, x2, y2, col) { var a = Math.atan2(y2 - y1, x2 - x1), h = 7; return '<path d="M' + x2 + ',' + y2 + ' L' + (x2 - h * Math.cos(a - 0.4)).toFixed(1) + ',' + (y2 - h * Math.sin(a - 0.4)).toFixed(1) + ' L' + (x2 - h * Math.cos(a + 0.4)).toFixed(1) + ',' + (y2 - h * Math.sin(a + 0.4)).toFixed(1) + ' Z" fill="' + (col || 'var(--ink2)') + '"/>'; }
function arrow(x1, y1, x2, y2, col, dash) { return line(x1, y1, x2, y2, col, col ? 2 : 1.4, dash) + head(x1, y1, x2, y2, col); }
var HI = 'var(--accent-soft, #fde8c8)', DIM = 'var(--surface2, #eef0f3)', OK = 'var(--ok-soft, #d8f0dc)', ACC = 'var(--accent, #c2410c)';

/* SVG 1: Hindi Sandhi 3-Branch Classification Tree */
var sandhiSvg = (function () {
  var o = '<svg viewBox="0 0 680 310" role="img" aria-label="Three-branch classification tree of Hindi Sandhi: Swar Sandhi with its five subtypes (Dirgha, Guna, Vriddhi, Yan, Ayadi), Vyanjan Sandhi, and Visarga Sandhi." style="' + S + ';max-width:680px;width:100%">';
  // Root
  o += rect(240, 12, 200, 38, HI, 8, ACC);
  o += t(340, 35, 'संधि (Sandhi — 3 भेद)', { anchor: 'middle', size: 14, bold: true });
  // Branches from root
  o += arrow(290, 50, 165, 86, ACC);
  o += arrow(340, 50, 445, 86, ACC);
  o += arrow(390, 50, 590, 86, ACC);
  // 3 Main nodes
  o += rect(20, 88, 290, 44, OK, 7, ACC);
  o += t(165, 108, '1. स्वर संधि (Swar Sandhi)', { anchor: 'middle', size: 13, bold: true });
  o += t(165, 124, 'स्वर + स्वर (Vowel + Vowel)', { anchor: 'middle', size: 11, fill: 'var(--ink2)' });

  o += rect(355, 88, 175, 44, DIM, 7);
  o += t(442, 108, '2. व्यंजन संधि (Vyanjan)', { anchor: 'middle', size: 12, bold: true });
  o += t(442, 124, 'व्यंजन + स्वर/व्यंजन', { anchor: 'middle', size: 11, fill: 'var(--ink2)' });

  o += rect(545, 88, 120, 44, DIM, 7);
  o += t(605, 108, '3. विसर्ग संधि', { anchor: 'middle', size: 12, bold: true });
  o += t(605, 124, 'विसर्ग (:) + वर्ण', { anchor: 'middle', size: 11, fill: 'var(--ink2)' });

  // 5 Swar subtypes
  var swar = [
    ['दीर्घ (Dirgha)', 'आ, ई, ऊ', 'विद्या+आलय'],
    ['गुण (Guna)', 'ए, ओ, अर्', 'देव+इन्द्र'],
    ['वृद्धि (Vriddhi)', 'ऐ, औ', 'सदा+एव'],
    ['यण् (Yan)', 'य्, व्, र्', 'अति+अधिक'],
    ['अयादि (Ayadi)', 'अय्, आय्, अव्', 'ने+अन']
  ];
  o += line(165, 132, 165, 152, ACC, 1.6);
  o += line(44, 152, 286, 152, ACC, 1.6);
  swar.forEach(function (s, i) {
    var x = 14 + i * 61;
    var cx = x + 28;
    o += arrow(cx, 152, cx, 172, ACC);
    o += rect(x, 174, 57, 118, 'var(--surface)', 6);
    o += t(cx, 194, s[0].split(' ')[0], { anchor: 'middle', size: 11, bold: true, fill: ACC });
    o += t(cx, 210, s[0].split(' ')[1], { anchor: 'middle', size: 9, fill: 'var(--ink2)' });
    o += line(x + 6, 218, x + 51, 218, 'var(--line)', 1);
    o += t(cx, 236, s[1], { anchor: 'middle', size: 10, bold: true });
    o += t(cx, 260, 'उदाहरण:', { anchor: 'middle', size: 9, fill: 'var(--ink2)' });
    o += t(cx, 276, s[2], { anchor: 'middle', size: 9 });
  });

  // Vyanjan details box
  o += arrow(442, 132, 442, 172, 'var(--ink2)');
  o += rect(355, 174, 175, 118, 'var(--surface)', 6);
  o += t(442, 196, 'प्रमुख नियम (Key Rules)', { anchor: 'middle', size: 11, bold: true, fill: ACC });
  o += t(365, 218, '• 1st → 3rd (दिक्+गज = दिग्गज)', { size: 10 });
  o += t(365, 238, '• 1st → 5th (वाक्+मय = वाङ्मय)', { size: 10 });
  o += t(365, 258, '• त् नियम (उत्+चारण = उच्चारण)', { size: 10 });
  o += t(365, 278, '• म् → अनुस्वार (सम्+तोष = संतोष)', { size: 10 });

  // Visarga details box
  o += arrow(605, 132, 605, 172, 'var(--ink2)');
  o += rect(545, 174, 120, 118, 'var(--surface)', 6);
  o += t(605, 196, 'विसर्ग परिवर्तन', { anchor: 'middle', size: 11, bold: true, fill: ACC });
  o += t(553, 218, '• ओ (मनः+रथ)', { size: 10 });
  o += t(553, 238, '• र् (निः+धन)', { size: 10 });
  o += t(553, 258, '• श्/ष्/स् (निः+छल)', { size: 10 });
  o += t(553, 278, '• लोप (अतः+एव)', { size: 10 });

  return o + '</svg>';
})();

/* SVG 2: Hindi Samas 6-Type Decision Guide */
var samasSvg = (function () {
  var o = '<svg viewBox="0 0 680 290" role="img" aria-label="Decision guide for the six types of Hindi Samas based on which constituent word (pad) is predominant: Avyayibhav, Tatpurush, Karmadharaya, Dvigu, Dvandva, and Bahuvrihi." style="' + S + ';max-width:680px;width:100%">';
  o += rect(210, 10, 260, 36, HI, 8, ACC);
  o += t(340, 33, 'समास पहचान मार्गदर्शिका (6 भेद)', { anchor: 'middle', size: 14, bold: true });

  var cols = [
    { x: 14, w: 152, title: 'पूर्वपद प्रधान', sub: '(1st word main)', fill: OK, items: [['1. अव्ययीभाव', 'उपसर्ग / अव्यय', 'यथाशक्ति, प्रतिदिन']] },
    { x: 180, w: 180, title: 'उत्तरपद प्रधान', sub: '(2nd word main)', fill: HI, items: [
      ['2. तत्पुरुष', 'कारक चिह्न लोप', 'राजपुत्र, रसोईघर'],
      ['3. कर्मधारय', 'विशेषण + विशेष्य', 'नीलकमल, महादेव'],
      ['4. द्विगु', 'पहला पद संख्या', 'चौराहा, त्रिफला']
    ] },
    { x: 374, w: 142, title: 'दोनों पद प्रधान', sub: '(Both words main)', fill: DIM, items: [['5. द्वंद्व', 'और / या का लोप', 'माता-पिता, दिन-रात']] },
    { x: 530, w: 136, title: 'अन्य पद प्रधान', sub: '(3rd meaning!)', fill: OK, items: [['6. बहुव्रीहि', 'विशेष तीसरा अर्थ', 'दशानन, लंबोदर']] }
  ];

  cols.forEach(function (c) {
    var cx = c.x + c.w / 2;
    o += arrow(340, 46, cx, 70, ACC);
    o += rect(c.x, 72, c.w, 42, c.fill, 6, ACC);
    o += t(cx, 91, c.title, { anchor: 'middle', size: 12, bold: true });
    o += t(cx, 106, c.sub, { anchor: 'middle', size: 10, fill: 'var(--ink2)' });
    var y = 124;
    c.items.forEach(function (it) {
      var h = c.items.length === 1 ? 148 : 48;
      o += rect(c.x, y, c.w, h, 'var(--surface)', 6);
      if (c.items.length === 1) {
        o += t(cx, y + 34, it[0], { anchor: 'middle', size: 13, bold: true, fill: ACC });
        o += t(cx, y + 66, it[1], { anchor: 'middle', size: 11, bold: true });
        o += t(cx, y + 96, 'उदाहरण:', { anchor: 'middle', size: 10, fill: 'var(--ink2)' });
        o += t(cx, y + 118, it[2], { anchor: 'middle', size: 11 });
      } else {
        o += t(c.x + 8, y + 17, it[0] + ' — ' + it[1], { size: 10, bold: true, fill: ACC });
        o += t(c.x + 8, y + 36, 'उदा: ' + it[2], { size: 10, fill: 'var(--ink2)' });
      }
      y += h + 6;
    });
  });
  return o + '</svg>';
})();

/* SVG 3: English 12-Tense Timeline Grid */
var tensesSvg = (function () {
  var o = '<svg viewBox="0 0 680 300" role="img" aria-label="Grid of all 12 English tenses organized by time (Past, Present, Future) across columns and aspect (Simple, Continuous, Perfect, Perfect Continuous) across rows." style="' + S + ';max-width:680px;width:100%">';
  var colX = [125, 310, 495], colW = 178;
  var times = ['PAST (भूतकाल)', 'PRESENT (वर्तमान)', 'FUTURE (भविष्य)'];
  o += rect(10, 12, 108, 34, DIM, 5) + t(64, 33, 'Aspect \\ Time', { anchor: 'middle', size: 11, bold: true });
  times.forEach(function (tm, i) {
    o += rect(colX[i], 12, colW, 34, i === 1 ? HI : OK, 5, ACC);
    o += t(colX[i] + colW / 2, 33, tm, { anchor: 'middle', size: 12, bold: true });
  });

  var rows = [
    ['Simple', ['V2 (wrote)', 'did + V1'], ['V1 / V1+s (writes)', 'do/does + V1'], ['will/shall + V1', 'will write']],
    ['Continuous', ['was/were + V-ing', 'was writing'], ['is/am/are + V-ing', 'is writing'], ['will be + V-ing', 'will be writing']],
    ['Perfect', ['had + V3', 'had written'], ['has/have + V3', 'has written'], ['will have + V3', 'will have written']],
    ['Perfect Cont.', ['had been + V-ing', 'since / for'], ['has/have been + V-ing', 'since / for'], ['will have been + V-ing', 'by + time + for']]
  ];

  rows.forEach(function (r, ri) {
    var y = 54 + ri * 59;
    o += rect(10, y, 108, 52, DIM, 5);
    o += t(64, y + 30, r[0], { anchor: 'middle', size: 11, bold: true, fill: ACC });
    for (var ci = 0; ci < 3; ci++) {
      o += rect(colX[ci], y, colW, 52, 'var(--surface)', 5);
      o += t(colX[ci] + colW / 2, y + 22, r[ci + 1][0], { anchor: 'middle', size: 11, bold: true, mono: true });
      o += t(colX[ci] + colW / 2, y + 41, r[ci + 1][1], { anchor: 'middle', size: 10, fill: 'var(--ink2)' });
    }
  });
  return o + '</svg>';
})();

/* SVG 4: Subject-Verb Agreement Decision Flowchart */
var svaSvg = (function () {
  var o = '<svg viewBox="0 0 680 270" role="img" aria-label="Decision flowchart for English Subject-Verb Agreement covering Neither/Nor proximity rule, As Well As first-subject rule, Each/Every/One-of-the singular rule, and collective noun unity vs division." style="' + S + ';max-width:680px;width:100%">';
  o += rect(210, 10, 260, 36, HI, 8, ACC);
  o += t(340, 32, 'Subject–Verb Agreement (SVA) Decision', { anchor: 'middle', size: 13, bold: true });

  var boxes = [
    { x: 14, q: 'either...or / neither...nor', q2: 'not only...but also', res: 'Match NEAREST Subject', ex: 'Neither he nor they ARE', fill: OK },
    { x: 180, q: 'as well as / along with', q2: 'together with / besides', res: 'Match FIRST Subject', ex: 'The teacher, with pupils, IS', fill: HI },
    { x: 346, q: 'each / every / someone', q2: 'one of the + Plural Noun', res: 'ALWAYS Singular Verb', ex: 'One of the boys HAS won', fill: OK },
    { x: 512, q: 'Collective Noun', q2: '(jury, team, committee)', res: 'Unit → Sing | Split → Plur', ex: 'Jury IS united / ARE divided', fill: DIM }
  ];

  boxes.forEach(function (b) {
    var cx = b.x + 77;
    o += arrow(340, 46, cx, 72, ACC);
    o += rect(b.x, 74, 154, 58, 'var(--surface)', 6);
    o += t(cx, 96, b.q, { anchor: 'middle', size: 10, bold: true });
    o += t(cx, 114, b.q2, { anchor: 'middle', size: 10, fill: 'var(--ink2)' });
    o += arrow(cx, 132, cx, 160, ACC);
    o += rect(b.x, 162, 154, 92, b.fill, 7, ACC);
    o += t(cx, 188, b.res, { anchor: 'middle', size: 10, bold: true, fill: ACC });
    o += line(b.x + 12, 200, b.x + 142, 200, 'var(--line)', 1);
    o += t(cx, 222, 'Example:', { anchor: 'middle', size: 9, fill: 'var(--ink2)' });
    o += t(cx, 240, b.ex, { anchor: 'middle', size: 9, bold: true });
  });
  return o + '</svg>';
})();

/* SVG 5: Active-to-Passive Voice Transformation Diagram */
var voiceSvg = (function () {
  var o = '<svg viewBox="0 0 680 230" role="img" aria-label="Diagram showing Active-to-Passive voice transformation: the active object becomes the passive subject, the main verb transforms into auxiliary be plus past participle V3, and the active subject moves to the end as by plus agent." style="' + S + ';max-width:680px;width:100%">';
  // Active Row
  o += t(18, 46, 'ACTIVE:', { size: 12, bold: true, fill: ACC });
  o += rect(92, 22, 160, 44, HI, 7, ACC);
  o += t(172, 42, 'Subject (Doer)', { anchor: 'middle', size: 12, bold: true });
  o += t(172, 58, 'Riya (Subject)', { anchor: 'middle', size: 11, fill: 'var(--ink2)' });

  o += rect(278, 22, 160, 44, DIM, 7);
  o += t(358, 42, 'Transitive Verb', { anchor: 'middle', size: 12, bold: true });
  o += t(358, 58, 'wrote (Simple Past)', { anchor: 'middle', size: 11, fill: 'var(--ink2)' });

  o += rect(464, 22, 184, 44, OK, 7, ACC);
  o += t(556, 42, 'Object (Receiver)', { anchor: 'middle', size: 12, bold: true });
  o += t(556, 58, 'a letter (Object)', { anchor: 'middle', size: 11, fill: 'var(--ink2)' });

  // Crossing arrows
  o += arrow(556, 66, 185, 148, ACC);
  o += arrow(358, 66, 358, 148, 'var(--ink2)');
  o += arrow(172, 66, 540, 148, ACC, true);

  // Mid labels
  o += rect(272, 92, 172, 26, 'var(--surface)', 5, ACC);
  o += t(358, 109, 'Verb → be (tense) + V3', { anchor: 'middle', size: 11, bold: true, fill: ACC });

  // Passive Row
  o += t(18, 176, 'PASSIVE:', { size: 12, bold: true, fill: ACC });
  o += rect(92, 152, 160, 44, OK, 7, ACC);
  o += t(172, 172, 'New Subject', { anchor: 'middle', size: 12, bold: true });
  o += t(172, 188, 'A letter', { anchor: 'middle', size: 11, fill: 'var(--ink2)' });

  o += rect(278, 152, 160, 44, DIM, 7);
  o += t(358, 172, 'be + V3 (Past Part.)', { anchor: 'middle', size: 12, bold: true });
  o += t(358, 188, 'was written', { anchor: 'middle', size: 11, fill: 'var(--ink2)' });

  o += rect(464, 152, 184, 44, HI, 7, ACC);
  o += t(556, 172, 'by + Agent (Object case)', { anchor: 'middle', size: 12, bold: true });
  o += t(556, 188, 'by Riya', { anchor: 'middle', size: 11, fill: 'var(--ink2)' });

  o += t(340, 218, 'Rule: Tense NEVER changes in Voice conversion — only the verb form changes to [be + V3].', { anchor: 'middle', size: 11, bold: true, fill: 'var(--ink2)' });
  return o + '</svg>';
})();

BEA.reg.lesson({
  id: 'cs-lang-hindi-english',
  title: 'BPSC TRE Language Paper: Hindi Vyakaran and English Grammar Mastery',
  kind: 'full',
  verifiedNote: 'Hindi grammar rules follow standard NCERT Hindi Vyakaran, Kamta Prasad Guru (Hindi Vyakaran), and Vasudevanandan Prasad (Adhunik Hindi Vyakaran aur Rachna). English grammar rules follow Wren & Martin (High School English Grammar and Composition) and Raymond Murphy (English Grammar in Use). Syllabus structure aligns with BPSC TRE Part I Qualifying Language Paper (30 marks, 30% qualifying threshold). Practice questions are AI-generated (labelled).',
  intro: {
    about: 'A complete, textbook-standard preparation chapter for syllabus unit LANG.1 — the BPSC TRE Part I Qualifying Language Paper. It systematically covers Hindi Vyakaran (Sandhi, Samas, Paryayvachi, Vilom, One-Word Substitutions, Tadbhav-Tatsam, Muhavare-Lokoktiyan, Upsarg-Pratyay, Karak, Ling-Vachan, Shuddh-Ashuddh, and Hindi Comprehension) alongside English Grammar (Parts of Speech, Articles, Determiners, 12 Tenses, Subject-Verb Agreement, Active-Passive Voice, Direct-Indirect Narration, Prepositions, Phrasal Verbs, Error Spotting, Vocabulary, and English Comprehension), concluding with a pragmatic exam-hall strategy to clear the 30% qualifying cut-off comfortably in 15–20 minutes.',
    why: 'In BPSC TRE (Primary, Middle, Secondary, and Higher Secondary Computer Science), Part I Language is a mandatory qualifying gate: if a candidate fails to score at least 30% (9 out of 30 marks), the main Subject and General Studies paper is not even evaluated — regardless of how high the CS score is. Mastering high-yield Hindi and English rules guarantees a stress-free 18–24/30 score while saving precious minutes for the merit-deciding CS section.',
    outcomes: [
      'Split and join Hindi words accurately across all five Swar Sandhi types, Vyanjan Sandhi, and Visarga Sandhi.',
      'Identify all six Hindi Samas types and resolve high-frequency exam overlaps such as Karmadharaya vs Bahuvrihi and Dvigu vs Bahuvrihi.',
      'Recall high-frequency Hindi vocabulary (Paryayvachi, Vilom, Anek Shabdon ke liye Ek Shabd, Tadbhav-Tatsam), Muhavare-Lokoktiyan, Upsarg-Pratyay, Karak, and sentence correction rules.',
      'Apply sound-based English article rules (a/an/the/zero article), determiners, all 12 tense structures, and tricky Subject-Verb Agreement rules.',
      'Convert sentences cleanly between Active and Passive voice and between Direct and Indirect speech, including interrogatives and imperatives.',
      'Solve English preposition, phrasal verb, error spotting, vocabulary, and comprehension questions rapidly, and execute a 15–20 minute BPSC TRE Part I time-allocation strategy.'
    ],
    prereq: [
      'Basic reading familiarity with Devanagari script (Hindi) and everyday school-level English sentences',
      'Awareness of the BPSC TRE single-paper structure (Part I Language: 30 marks qualifying; Part II GS + Part III Subject: merit-deciding)'
    ]
  },
  topics: [
    {
      id: 't1',
      title: '1. Hindi Sandhi (संधि): Swar, Vyanjan and Visarga Sandhi',
      level: 1,
      blocks: [
        { t: 'p', text: 'In Hindi Vyakaran, **संधि (Sandhi)** literally means *मेल* (joining or union). Specifically, when two adjacent phonetic units (**वर्ण — varna**) meet and produce a phonetic modification (**विकार — vikar**), that sound change is called **Sandhi**. Crucially, Sandhi occurs between **sounds (वर्ण)**, not whole words — if two words simply sit side by side without phonetic alteration (for example, *पान + वाला = पानवाला*), that is **संयोग (Sanyog)**, not Sandhi. Reversing a joined word back into its original constituent parts is called **संधि-विच्छेद (Sandhi-Vichchhed)**, which is the most heavily tested format in BPSC TRE Hindi questions.' },
        { t: 'p', text: 'Based on the nature of the first sound at the junction (the ending sound of the first word), Sandhi is divided into exactly **three primary branches**: **स्वर संधि (Swar Sandhi)** when a vowel meets a vowel; **व्यंजन संधि (Vyanjan Sandhi)** when a consonant meets a vowel or another consonant; and **विसर्ग संधि (Visarga Sandhi)** when a visarga (`:`) meets a vowel or consonant. In BPSC TRE papers, roughly 65–70% of Sandhi questions come from Swar Sandhi, 20% from Vyanjan Sandhi, and 10–15% from Visarga Sandhi.' },
        { t: 'svg', svg: sandhiSvg, title: 'Three-branch tree of Hindi Sandhi', caption: 'Swar Sandhi splits into five systematic vowel-fusion rules; Vyanjan and Visarga Sandhi follow consonant assimilation and visarga-transformation rules.' },
        { t: 'h', text: 'A. स्वर संधि (Swar Sandhi) — The Five Subtypes' },
        { t: 'p', text: 'When two vowels (**स्वर**) meet directly, they fuse according to five classical Panini-derived patterns. Memorising the **resultant sound marker** (पहचान चिह्न) lets you identify the Sandhi type in under three seconds during the exam.' },
        { t: 'table', title: 'The five subtypes of Swar Sandhi with rules and examples', head: ['Subtype', 'Exact Formula', 'Visual Marker', 'Examples (विच्छेद = संधि)'], rows: [
          ['1. दीर्घ संधि (Dirgha)', 'अ/आ + अ/आ → आ; इ/ई + इ/ई → ई; उ/ऊ + उ/ऊ → ऊ', 'बड़ी मात्रा (आ, ई, ऊ)', 'विद्या + आलय = विद्यालय (*Vidyalaya*); कपि + ईश = कपीश (*Kapish*); भानु + उदय = भानूदय (*Bhanuday*)'],
          ['2. गुण संधि (Guna)', 'अ/आ + इ/ई → ए; अ/आ + उ/ऊ → ओ; अ/आ + ऋ → अर्', 'एक मात्रा (ए, ओ) या अर्', 'देव + इन्द्र = देवेन्द्र (*Devendra*); सूर्य + उदय = सूर्योदय (*Suryoday*); महा + ऋषि = महर्षि (*Maharshi*)'],
          ['3. वृद्धि संधि (Vriddhi)', 'अ/आ + ए/ऐ → ऐ; अ/आ + ओ/औ → औ', 'दो मात्राएँ (ऐ, औ)', 'एक + एक = एकैक (*Ekaik*); सदा + एव = सदैव (*Sadaiv*); महा + औषध = महौषध (*Mahaushadh*)'],
          ['4. यण् संधि (Yan)', 'इ/ई + भिन्न स्वर → य्; उ/ऊ + भिन्न स्वर → व्; ऋ + भिन्न स्वर → र्', 'य, व, र से पहले आधा अक्षर', 'अति + अधिक = अत्यधिक (*Atyadhik*); सु + आगत = स्वागत (*Swagat*); पितृ + आज्ञा = पित्राज्ञा (*Pitragya*)'],
          ['5. अयादि संधि (Ayadi)', 'ए → अय्; ऐ → आय्; ओ → अव्; औ → आव् (+ भिन्न स्वर)', 'तीन अक्षर, बीच में य/व, कोई बड़ी मात्रा नहीं', 'ने + अन = नयन (*Nayan*); गै + अक = गायक (*Gayak*); पो + अन = पवन (*Pavan*); पौ + अक = पावक (*Pavak*)']
        ] },
        { t: 'callout', kind: 'shortcut', title: '5-second Swar Sandhi recognition trick', text: 'Look right at the joint of the word: **आ / ई / ऊ** → *Dirgha*; **single matra ए / ओ** or **अर्** → *Guna*; **double matra ऐ / औ** → *Vriddhi*; **half consonant right before य or व** (like *अत्यधिक*, *स्वागत*, *प्रत्येक*) → *Yan*; **simple 3-letter word with य/व in the middle and no half letter** (*नयन, पवन, गायक, पावक, नाविक*) → *Ayadi*.' },
        { t: 'h', text: 'B. व्यंजन संधि (Vyanjan Sandhi) — High-Yield Exam Rules' },
        { t: 'p', text: 'When the first word ends in a **halant consonant** (like `क्, च्, ट्, त्, प्, म्`) and meets a vowel or consonant, assimilation occurs. Four rules cover over 90% of BPSC TRE Vyanjan Sandhi questions:' },
        { t: 'list', items: [
          '**Rule 1 (वर्ग के पहले वर्ण का तीसरे वर्ण में परिवर्तन — 1st → 3rd):** When `क्, च्, ट्, त्, प्` is followed by a vowel, a 3rd/4th consonant, or `य, र, ल, व`, it turns into the 3rd consonant of its own varga (`ग्, ज्, ड्, द्, ब्`). Examples: *दिक् + गज = दिग्गज* (*Diggaj*), *वाक् + ईश = वागीश* (*Vagish*), *अच् + अंत = अजंत* (*Ajant*), *षट् + आनन = षडानन* (*Shadanan*), *सत् + भावना = सद्भावना* (*Sadbhavna*).',
          '**Rule 2 (पहले वर्ण का पाँचवें वर्ण में परिवर्तन — 1st → 5th):** When `क्, च्, ट्, त्, प्` is followed by a nasal (`न` or `म`), it turns into its own 5th nasal (`ङ्, ञ्, ण्, न्, म्`). Examples: *वाक् + मय = वाङ्मय* (*Vangmay*), *उत् + मत्त = उन्मत्त* (*Unmatt*), *जगत् + नाथ = जगन्नाथ* (*Jagannath*), *षट् + मास = षण्मास* (*Shanmas*).',
          '**Rule 3 (त् संबंधी नियम — Rules of त्):** Before `च/छ`, `त्` becomes `च्` (*उत् + चारण = उच्चारण*); before `ज/झ`, `त्` becomes `ज्` (*सत् + जन = सज्जन*); before `ल`, `त्` becomes `ल्` (*उत् + लास = उल्लास*); before `श`, `त् + श` becomes `च्छ` (*उत् + श्वास = उच्छ्वास*); before `ह`, `त् + ह` becomes `द्ध` (*उत् + हार = उद्धार*, *तत् + हित = तद्धित*).',
          '**Rule 4 (म् संबंधी नियम — Rules of म्):** When `म्` is followed by any Sparsh consonant (`क` to `म`) or `य, र, ल, व, श, ष, स, ह`, it turns into **अनुस्वार (ं)**. Examples: *सम् + तोष = संतोष* (*Santosh*), *सम् + विधान = संविधान* (*Samvidhan*), *सम् + सार = संसार* (*Sansar*), *सम् + योग = संयोग* (*Sanyog*).'
        ] },
        { t: 'h', text: 'C. विसर्ग संधि (Visarga Sandhi) — High-Yield Exam Rules' },
        { t: 'p', text: 'When a **विसर्ग (`:`)** is followed by a vowel or consonant, it transforms into **ओ, र्, श्, ष्, स्**, or disappears (**लोप**). Memorise these five classic exam patterns:' },
        { t: 'list', items: [
          '**विसर्ग का ओ (Visarga → ओ):** If `:` is preceded by `अ` and followed by `अ`, a 3rd/4th/5th consonant, or `य, र, ल, व, ह`, then `अ:` becomes `ओ`. Examples: *मनः + रथ = मनोरथ* (*Manorath*), *मनः + अनुकूल = मनोनुकूल*, *तपः + बल = तपोबल* (*Tapobal*), *यशः + दा = यशोदा* (*Yashoda*), *पयः + द = पयोद* (*Payod*).',
          '**विसर्ग का र् (Visarga → र्):** If `:` is preceded by a vowel other than `अ/आ` (usually `इ` or `उ`) and followed by a vowel or soft consonant, `:` becomes `र्`. Examples: *निः + धन = निर्धन* (*Nirdhan*), *निः + आशा = निराशा* (*Nirasha*), *दुः + गुण = दुर्गुण* (*Durgun*), *आशीः + वाद = आशीर्वाद* (*Ashirvad*).',
          '**विसर्ग का श् / ष् / स् (Sibilant rules):** Before `च/छ/श` → `श्` (*निः + छल = निश्छल*, *दुः + शासन = दुःशासन/दुश्शासन*); before `क/ख/ट/ठ/प/फ` (with `इ/उ` before `:`) → `ष्` (*निः + कपट = निष्कपट*, *धनुः + टंकार = धनुष्टंकार*); before `त/थ/स` → `स्` (*नमः + ते = नमस्ते*, *निः + संतान = निस्संतान*).',
          '**विसर्ग का लोप व पूर्व स्वर दीर्घ:** Before `र`, the visarga drops and `इ/उ` lengthens to `ई/ऊ`. Examples: *निः + रोग = नीरोग* (*Nirog*), *निः + रस = नीरस* (*Niras*). Note also *अतः + एव = अतएव* (*Ataev*).'
        ] },
        { t: 'callout', kind: 'trap', title: 'The "मनोरथ" and "सज्जन" exam traps', text: 'Students often mistake **मनोरथ** (*Manorath*) or **यशोदा** (*Yashoda*) for *Guna Sandhi* because they see the `ओ` matra! Always test the split: *मन + उरथ* makes no sense, whereas **मनः + रथ** (*Manah + Rath*) is meaningful → **Visarga Sandhi**. Similarly, **उज्ज्वल** (*Ujjwal*) splits as **उत् + ज्वल** (not *उज् + ज्वल*) and is a favourite spelling + Sandhi combo question.' },
        { t: 'example', n: '1.1', level: 1, title: 'Sandhi-Vichchhed and Identification (Swar Sandhi)', problem: 'Perform the Sandhi-Vichchhed and name the Sandhi type for: (a) **प्रत्येक** (*Pratyek*), (b) **पावक** (*Pavak*), and (c) **महोत्सव** (*Mahotsav*).', recognise: 'Check the joint: half letter + य → Yan; 3 letters with व and आ sound → Ayadi; single ओ matra with meaningful उ second word → Guna.', method: 'Apply the inverse of the Swar Sandhi rules and verify both resulting words are valid Hindi/Sanskrit roots.', steps: [
          '(a) **प्रत्येक**: Half `त्` before `य` with `ए` matra signals **यण् संधि**. Reverse `य् ← इ`: `प्रति + एक`. Both *प्रति* and *एक* are valid words.',
          '(b) **पावक**: Contains `आव्` (`प् + आव् + अ + क`). Reverse `आव् ← औ` under **अयादि संधि**: `पौ + अक`.',
          '(c) **महोत्सव**: Single `ओ` matra (`ह् + ओ`). Reverse `ओ ← आ + उ` under **गुण संधि**: `महा + उत्सव`.'
        ], answer: '(a) प्रति + एक (यण् संधि); (b) पौ + अक (अयादि संधि); (c) महा + उत्सव (गुण संधि).', verify: 'Re-join each: इ + ए = ये (प्रत्येक); औ + अ = आव (पावक); आ + उ = ओ (महोत्सव). Every split is exact.' },
        { t: 'example', n: '1.2', level: 2, title: 'Vyanjan vs Visarga Sandhi Disambiguation', problem: 'Split and identify the Sandhi of: (a) **जगदीश** (*Jagadish*), (b) **नमस्ते** (*Namaste*), and (c) **निष्फल** (*Nishphal*).', recognise: 'Check for 3rd-consonant voicing (`द ← त्`) for Vyanjan Sandhi, and `स् / ष्` before `त / फ` for Visarga Sandhi.', method: 'Restore the original halant consonant or visarga and verify standard Sanskrit prefixes (*जगत्, नमः, निः*).', steps: [
          '(a) **जगदीश**: `द्` is the 3rd consonant of `त`-varga followed by vowel `ई`. Restore 1st consonant `त्`: `जगत् + ईश` → **व्यंजन संधि**.',
          '(b) **नमस्ते**: Half `स्` before `त` comes from a visarga. Restore `:`: `नमः + ते` → **विसर्ग संधि**.',
          '(c) **निष्फल**: Half `ष्` after `इ` and before `फ` comes from a visarga. Restore `:`: `निः + फल` → **विसर्ग संधि**.'
        ], answer: '(a) जगत् + ईश (व्यंजन); (b) नमः + ते (विसर्ग); (c) निः + फल (विसर्ग).', verify: 'Never omit the halant in `जगत्` — `जगत + ईश` without halant is technically incorrect in strict Vyakaran options.' },
        { t: 'hinglish', text: '**Hinglish recap:** Sandhi mein do *varna* (sounds) milte hain. Swar Sandhi ke 5 shortcuts yaad rakho: badi matra (आ/ई/ऊ) = **Dirgha**, ek matra (ए/ओ) = **Guna**, do matra (ऐ/औ) = **Vriddhi**, य/व se pehle aadha akshar = **Yan**, aur *नयन/पवन/गायक/पावक* jaise 3-akshar shabd = **Ayadi**. Bas *मनोरथ, तपोबल, यशोदा* mein ओ dekh kar Guna mat maar dena — woh **Visarga Sandhi** hain!' }
      ]
    },
    {
      id: 't2',
      title: '2. Hindi Samas (समास): Six Types, Vigrah and Karmadharaya vs Bahuvrihi',
      level: 1,
      blocks: [
        { t: 'p', text: 'Whereas **Sandhi** joins two *sounds (वर्ण)*, **समास (Samas)** means *संक्षिप्तीकरण* (compounding/compression) — it joins two or more **meaningful words (पद)** by dropping intermediate case markers (*विभक्ति चिह्न*) or conjunctions to form a single compact word called a **समस्तपद (Samastpad)** or **सामासिक पद**. Expanding a compound word back into its full explanatory phrase is called **समास-विग्रह (Samas-Vigrah)**. Every compound has two parts: the first word (**पूर्वपद — Purvapad**) and the second word (**उत्तरपद — Uttarpad**).' },
        { t: 'p', text: 'Classical Hindi grammar classifies Samas into **six types** based on **पदों की प्रधानता (which part carries the main meaning)**: (1) **अव्ययीभाव** (first word predominant), (2) **तत्पुरुष** (second word predominant), (3) **कर्मधारय** (second word predominant, modifier-noun relation), (4) **द्विगु** (second word predominant, first word is a number), (5) **द्वंद्व** (both words equally predominant), and (6) **बहुव्रीहि** (neither word is predominant — together they point to a *third* special meaning).' },
        { t: 'svg', svg: samasSvg, title: 'Six-type decision guide for Hindi Samas', caption: 'Classify any Hindi compound by asking one question: which word dominates the meaning — the first, the second, both, or an implied third entity?' },
        { t: 'table', title: 'Complete reference of all six Hindi Samas types', head: ['Samas Type', 'Predominant Pad', 'Identification Rule', 'Classic Examples with Vigrah'], rows: [
          ['1. अव्ययीभाव (Avyayibhav)', 'पूर्वपद (1st)', 'Starts with an indeclinable/prefix (*यथा, प्रति, आ, भर, अनु, बे, हर*) or repeated word (*रातोंरात, धीरे-धीरे*).', '**यथाशक्ति** (शक्ति के अनुसार), **प्रतिदिन** (प्रत्येक दिन), **आजन्म** (जन्म से लेकर), **भरपेट** (पेट भरकर), **हाथोंहाथ** (हाथ ही हाथ में)'],
          ['2. तत्पुरुष (Tatpurush)', 'उत्तरपद (2nd)', 'Vigrah reveals a **Karak vibhakti** (*को, से, के लिए, से अलग, का/के/की, में/पर*) — six subtypes (कर्म से अधिकरण तक).', '**गगनचुंबी** (गगन को चूमने वाला — कर्म), **हस्तलिखित** (हस्त से लिखित — करण), **रसोईघर** (रसोई के लिए घर — संप्रदान), **देशनिकाला** (देश से निकाला — अपादान), **राजपुत्र** (राजा का पुत्र — संबंध), **आपबीती** (आप पर बीती — अधिकरण)'],
          ['3. कर्मधारय (Karmadharaya)', 'उत्तरपद (2nd)', 'First word is **विशेषण** (adjective) and second is **विशेष्य** (noun), OR **उपमान–उपमेय** (metaphor/simile — *है जो* / *के समान*).', '**नीलकमल** (नीला है जो कमल), **महापुरुष** (महान है जो पुरुष), **चंद्रमुख** (चंद्र के समान मुख), **चरणकमल** (कमल के समान चरण), **लालमणि** (लाल है जो मणि)'],
          ['4. द्विगु (Dvigu)', 'उत्तरपद (2nd)', 'First word is a **संख्यावाचक विशेषण** (number) and the whole compound denotes a **समूह / समाहार** (group).', '**चौराहा** (चार राहों का समूह), **त्रिफला** (तीन फलों का समाहार), **नवरत्न** (नौ रत्नों का समूह), **सप्ताह** (सात दिनों का समूह), **दोपहर** (दो पहरों का समाहार)'],
          ['5. द्वंद्व (Dvandva)', 'दोनों पद (Both)', 'Both words are equally important; Vigrah inserts **और, एवं, या, अथवा**. Often paired with a hyphen (`-`) or antonyms.', '**माता-पिता** (माता और पिता), **पाप-पुण्य** (पाप या पुण्य), **दाल-रोटी** (दाल और रोटी), **राधा-कृष्ण** (राधा और कृष्ण), **सुख-दुःख** (सुख और दुःख)'],
          ['6. बहुव्रीहि (Bahuvrihi)', 'अन्य पद (3rd)', 'Neither word is literal; the compound acts as a title/epithet for a **specific third person/deity/thing** (*जिसका / जिसके / जो*).', '**दशानन** (दस हैं आनन जिसके — रावण), **लंबोदर** (लंबा है उदर जिसका — गणेश), **पीतांबर** (पीला है अंबर जिसका — श्रीकृष्ण/विष्णु), **चक्रपाणि** (चक्र है पाणि में जिसके — विष्णु), **वीणापाणि** (सरस्वती)']
        ] },
        { t: 'h', text: 'Critical Exam Distinctions: Resolving Overlap Questions' },
        { t: 'p', text: 'BPSC TRE examiners love ambiguous compounds that appear to fit two categories at once. Follow these three strict tie-breaking rules:' },
        { t: 'list', items: [
          '**Rule A — कर्मधारय vs बहुव्रीहि (Karmadharaya vs Bahuvrihi):** Look at the *Vigrah* if given, or the options if only the word is given. For **पीतांबर**: if the Vigrah is *पीला है जो अंबर* (yellow cloth) → **कर्मधारय**; if it is *पीला है अंबर जिसका (विष्णु/कृष्ण)* → **बहुव्रीहि**. When **no Vigrah is given** and both Karmadharaya and Bahuvrihi appear in the options for a famous epithet like *पीतांबर, नीलकंठ, महावीर, कमलनयन*, standard Hindi exam convention **always prefers बहुव्रीहि**.',
          '**Rule B — द्विगु vs बहुव्रीहि (Dvigu vs Bahuvrihi):** Words starting with a number like **दशानन** (*ten-headed* = Ravan), **त्रिनेत्र** (*three-eyed* = Shiva), **चतुर्भुज** (*four-armed* = Vishnu), and **पंजाब** (*land of five rivers*) are **बहुव्रीहि**, NOT Dvigu, because they denote a specific individual/entity rather than a generic collection. By contrast, **चौराहा** (any four-way crossing), **तिराहा**, **नवरत्न**, and **शताब्दी** denote groups → **द्विगु**.',
          '**Rule C — अव्ययीभाव vs द्वंद्व (Hyphen Trap!):** Do NOT blindly mark every hyphenated word as Dvandva! If the **same word is repeated** (*दिनों-दिन, रातों-रात, धीरे-धीरे, हाथों-हाथ, गली-गली*), it is **अव्ययीभाव**, NOT Dvandva. Dvandva requires two *distinct* words (*दिन-रात, लाभ-हानि, भाई-बहन*). Also note **नञ् तत्पुरुष (Nanj Tatpurush)** for negative prefixes *अ / अन् / न* (*अधर्म = न धर्म, अनपढ़ = न पढ़ा हुआ, असंभव = न संभव*).'
        ] },
        { t: 'callout', kind: 'mistake', title: 'Hyphen ≠ automatic Dvandva Samas', text: 'In *रातों-रात* (overnight) or *धीरे-धीरे* (slowly), students see the hyphen (`-`) and immediately tick **द्वंद्व समास**. That is a classic trap! Repeated words (*पुनरुक्ति*) are always **अव्ययीभाव समास**. Check whether the two halves are different words (*दिन-रात* → Dvandva) or the same word repeated (*दिनों-दिन* → Avyayibhav).' },
        { t: 'example', n: '2.1', level: 1, title: 'Identifying Samas via Vigrah', problem: 'Identify the Samas and write the Vigrah for: (a) **रसोईघर**, (b) **यथासंभव**, and (c) **त्रिभुज**.', recognise: 'Check for case marker (*के लिए*), prefix (*यथा*), and number + group (*त्रि*).', method: 'Expand each compound into its natural Hindi phrase first, then match against the 6-type table.', steps: [
          '(a) **रसोईघर** = *रसोई के लिए घर* (kitchen). The case marker `के लिए` belongs to संप्रदान कारक → **संप्रदान तत्पुरुष समास**.',
          '(b) **यथासंभव** = *जैसा संभव हो*. The first pad `यथा` is an अव्यय (indeclinable) → **अव्ययीभाव समास**.',
          '(c) **त्रिभुज** = *तीन भुजाओं का समाहार* (triangle). First pad is a number (`तीन`) denoting a geometric group → **द्विगु समास**.'
        ], answer: '(a) संप्रदान तत्पुरुष; (b) अव्ययीभाव; (c) द्विगु समास.', verify: 'In all three, the Vigrah cleanly exposes the hidden grammatical relationship without forcing a third-party meaning.' },
        { t: 'example', n: '2.2', level: 2, title: 'Resolving Karmadharaya, Dvigu and Bahuvrihi Overlaps', problem: 'Classify (a) **नीलकंठ** (*Nilkanth*), (b) **नीलगाय** (*Nilgai*), and (c) **दशानन** (*Dashanan*) when all four major Samas types are in the options.', recognise: 'Test whether the word names a specific deity/person (Bahuvrihi) or literally describes a noun/group (Karmadharaya/Dvigu).', method: 'Apply Tie-Breaking Rules A and B.', steps: [
          '(a) **नीलकंठ**: Literally "blue throat", universally refers to **Lord Shiva** (*नीला है कंठ जिसका — शिव*) → **बहुव्रीहि समास**.',
          '(b) **नीलगाय**: Literally "blue-grey cow/antelope" (*नीली है जो गाय*); no third mythological referent → **कर्मधारय समास**.',
          '(c) **दशानन**: Starts with number `दस` (ten), tempting Dvigu, but specifically names **Ravan** (*दस हैं आनन जिसके — रावण*) → **बहुव्रीहि समास**.'
        ], answer: '(a) बहुव्रीहि; (b) कर्मधारय; (c) बहुव्रीहि.', verify: 'Whenever a compound points to a famous third entity (Shiva, Vishnu, Ganesh, Ravan, Saraswati), Bahuvrihi wins over both Karmadharaya and Dvigu.' },
        { t: 'hinglish', text: '**Hinglish recap:** Samas ko bas 4 sawalon se pakdo: shuru mein *यथा, प्रति, आ, भर* ya same word repeat (*रातों-रात*) = **Avyayibhav**; beech mein *को, से, के लिए, का, में, पर* chhupa ho = **Tatpurush**; pehla shabd visheshan (*नीलकमल*) = **Karmadharaya**, pehla shabd number + group (*चौराहा*) = **Dvigu**; dono barabar (*माता-पिता*) = **Dvandva**; aur agar kisi teesre bhagwan/vyakti ka naam nikle (*दशानन, पीतांबर, लंबोदर*) = **Bahuvrihi**!' }
      ]
    },
    {
      id: 't3',
      title: '3. Hindi Vocabulary: Paryayvachi, Vilom, One-Word Substitutions & Tadbhav-Tatsam',
      level: 2,
      blocks: [
        { t: 'p', text: 'In the 22-mark Hindi section of BPSC TRE Part I, **vocabulary (शब्द-भंडार)** consistently accounts for **6 to 8 direct questions** — nearly one-third of the entire Hindi score. Because these questions require zero calculation and take 10–15 seconds each, building a rock-solid command of four high-frequency tables — **पर्यायवाची (Synonyms)**, **विलोम (Antonyms)**, **अनेक शब्दों के लिए एक शब्द (One-Word Substitutions)**, and **तद्भव–तत्सम (Native vs Sanskrit-origin words)** — gives you guaranteed marks.' },
        { t: 'h', text: 'A. पर्यायवाची शब्द (High-Frequency Synonyms)' },
        { t: 'p', text: 'BPSC and Bihar state exams repeatedly test nature elements, deities, and classical poetic nouns. Notice the root-word trick for **जल (water), कमल (lotus), बादल (cloud), and समुद्र (ocean)**: adding **ज** (*born in*) to water synonyms gives *lotus* (*जलज, नीरज, पंकज, वारिज*); adding **द** (*giver of*) gives *cloud* (*जलद, नीरद, वारिद, पयोद*); and adding **धि / निधि** (*holder of*) gives *ocean* (*जलधि, नीरधि, वारिधि, पयोधि*). That single trick unlocks 30+ synonyms effortlessly!' },
        { t: 'table', title: 'High-frequency Hindi Paryayvachi (Synonyms) for BPSC TRE', head: ['शब्द (Word)', 'प्रमुख पर्यायवाची (Key Exam Synonyms)'], rows: [
          ['अग्नि (Fire)', 'आग, अनल, पावक, दहन, हुताशन, कृशानु, वैश्वानर'],
          ['कमल (Lotus)', 'पंकज, जलज, नीरज, सरोज, अरविंद, राजीव, उत्पल, पुंडरीक'],
          ['बादल (Cloud)', 'मेघ, घन, जलद, नीरद, वारिद, पयोद, अंबुद, जलधर'],
          ['समुद्र (Ocean)', 'सागर, जलधि, सिंधु, रत्नाकर, पयोधि, वारिधि, उदधि, पारावार'],
          ['सूर्य (Sun)', 'रवि, भानु, दिनकर, दिवाकर, भास्कर, प्रभाकर, आदित्य, मार्तंड'],
          ['चंद्रमा (Moon)', 'शशि, राकेश, इंदु, मयंक, सुधांशु, हिमांशु, निशाकर, रजनीश'],
          ['पृथ्वी (Earth)', 'धरा, धरती, वसुधा, वसुंधरा, भू, भूमि, अचला, अवनि, मही'],
          ['वायु (Wind)', 'पवन, समीर, अनिल, हवा, मारुत, बयार, वात, प्रभंजन'],
          ['अमृत (Nectar)', 'सुधा, पीयूष, सोम, अमी, अमिय, सुरभोग, जीवनोदक'],
          ['आँख (Eye)', 'नयन, नेत्र, लोचन, चक्षु, दृग, अक्षि, विलोचन'],
          ['पर्वत (Mountain)', 'पहाड़, गिरि, शैल, नग, अचल, भूधर, महिधर, तुंग'],
          ['नदी (River)', 'सरिता, तटिनी, तरंगिणी, निर्झरिणी, प्रवाहिनी, आपगा'],
          ['घर (House)', 'गृह, सदन, भवन, आवास, निकेतन, आलय, गेह, धाम'],
          ['अश्व (Horse)', 'घोड़ा, घोटक, हय, बाजि, तुरंग, सैंधव, रविपुत्र'],
          ['इंद्र (Indra)', 'देवराज, सुरपति, सुरेश, देवेंद्र, पुरंदर, शचीपति, वज्रपाणि']
        ] },
        { t: 'callout', kind: 'trap', title: 'अनल (Fire) vs अनिल (Wind)', text: 'This pair is an all-time BPSC favourite! Remember: **अनल (Anal)** = *अग्नि (Fire)*; **अनिल (Anil)** = *वायु (Wind/Air)*. Similarly, **तरणि** (short *i*) = *सूर्य (Sun)*, while **तरणी** (long *ee*) = *नाव (Boat)*; **अंबुज** = *कमल*, **अंबुद** = *बादल*, **अंबुधि** = *समुद्र*.' },
        { t: 'h', text: 'B. विलोम शब्द (High-Frequency Antonyms)' },
        { t: 'p', text: 'An important grammatical rule for Hindi **विलोम शब्द** is **सजातीयता (same register/category)**: a **तत्सम** word must take a **तत्सम** antonym (*रात्रि ↔ दिवस*), and a **तद्भव** word must take a **तद्भव** antonym (*रात ↔ दिन*). Likewise, a noun takes a noun and an adjective takes an adjective.' },
        { t: 'table', title: 'High-frequency Hindi Vilom (Antonyms)', head: ['शब्द ↔ विलोम', 'शब्द ↔ विलोम', 'शब्द ↔ विलोम'], rows: [
          ['अथ ↔ इति', 'अनुराग ↔ विराग', 'अमृत ↔ विष'],
          ['अर्वाचीन ↔ प्राचीन', 'आकर्षण ↔ विकर्षण', 'आदान ↔ प्रदान'],
          ['आलोक ↔ तिमिर/अंधकार', 'आविर्भाव ↔ तिरोभाव', 'आस्तिक ↔ नास्तिक'],
          ['इहलोक ↔ परलोक', 'उत्कर्ष ↔ अपकर्ष', 'उत्थान ↔ पतन'],
          ['उदार ↔ अनुदार/कृपण', 'उन्नति ↔ अवनति', 'ऋजु ↔ वक्र'],
          ['कनिष्ठ ↔ ज्येष्ठ', 'कृत्रिम ↔ प्राकृत/नैसर्गिक', 'कृतज्ञ ↔ कृतघ्न'],
          ['जंगम ↔ स्थावर', 'जटिल ↔ सरल', 'तटस्थ ↔ पक्षपाती'],
          ['तिमिर ↔ आलोक', 'दक्षिण ↔ वाम/उत्तर', 'नूतन ↔ पुरातन'],
          ['प्रत्यक्ष ↔ परोक्ष', 'बंधन ↔ मोक्ष/मुक्ति', 'मूक ↔ वाचाल'],
          ['लौकिक ↔ अलौकिक', 'व्याष्टि ↔ समष्टि', 'संक्षेप ↔ विस्तार'],
          ['सगुण ↔ निर्गुण', 'सजल ↔ निर्जल', 'सम्मुख ↔ विमुख'],
          ['सृष्टि ↔ प्रलय', 'हर्ष ↔ विषाद', 'क्षणिक ↔ शाश्वत']
        ] },
        { t: 'h', text: 'C. अनेक शब्दों के लिए एक शब्द (One-Word Substitutions)' },
        { t: 'table', title: 'Must-know Hindi One-Word Substitutions', head: ['वाक्यांश (Phrase)', 'एक शब्द (One Word)'], rows: [
          ['जिसके समान कोई दूसरा न हो', '**अद्वितीय** (*Advitiya*)'],
          ['जो कभी न मरे / जो कभी बूढ़ा न हो', '**अमर** (*Amar*) / **अजर** (*Ajar*)'],
          ['जो आँखों के सामने हो / जो आँखों से परे हो', '**प्रत्यक्ष** (*Pratyaksh*) / **परोक्ष** (*Paroksh*)'],
          ['किए गए उपकार को मानने वाला / न मानने वाला', '**कृतज्ञ** (*Kritagya*) / **कृतघ्न** (*Kritaghna*)'],
          ['जिसे जीता न जा सके', '**अजेय** (*Ajey*)'],
          ['जो सब कुछ जानता हो / जो बहुत कम जानता हो', '**सर्वज्ञ** (*Sarvagya*) / **अल्पज्ञ** (*Alpagya*)'],
          ['जिसकी उपमा न दी जा सके', '**अनुपम** (*Anupam*)'],
          ['जिसका कोई शत्रु न जन्मा हो', '**अजातशत्रु** (*Ajatshatru*)'],
          ['जो बहुत बोलता हो / जो कम बोलता हो', '**वाचाल** (*Vachal*) / **मितभाषी** (*Mitbhashi*)'],
          ['गोद लिया हुआ पुत्र', '**दत्तक** (*Dattak*)'],
          ['जंगल में लगने वाली आग / पेट की आग / समुद्र की आग', '**दावानल** / **जठराग्नि** / **बड़वानल**'],
          ['जिस स्त्री का पति जीवित हो / जिसका पति मर गया हो', '**सधवा** (*Sadhva*) / **विधवा** (*Vidhva*)'],
          ['जानने की इच्छा रखने वाला', '**जिज्ञासु** (*Jigyasu*)'],
          ['संध्या और रात के बीच का समय', '**गोधूलि** (*Godhuli*)']
        ] },
        { t: 'h', text: 'D. तत्सम एवं तद्भव शब्द (Tatsam vs Tadbhav)' },
        { t: 'p', text: '**तत्सम (तत् + सम = उसके समान)** words are pure Sanskrit words used unchanged in Hindi (*अग्नि, दुग्ध, कर्ण, क्षीर*). **तद्भव (तत् + भव = उससे उत्पन्न)** words evolved from Sanskrit via Prakrit/Apabhramsha into modern Hindi (*आग, दूध, कान, खीर*). Five phonetic rules let you spot Tatsam vs Tadbhav instantly:' },
        { t: 'list', items: [
          '**क्ष (Tatsam) → ख या छ (Tadbhav):** *क्षीर → खीर*, *क्षेत्र → खेत*, *अक्षि → आँख*, *परीक्षा → परख*, *अक्षर → आखर*.',
          '**व (Tatsam) → ब (Tadbhav):** *वणिक → बनिया*, *वर्षा → बरसात*, *विवाह → ब्याह*, *वानर → बंदर*, *विद्युत → बिजली*.',
          '**श / ष (Tatsam) → स (Tadbhav):** *श्यामल → साँवला*, *श्वसुर → ससुर*, *शुक → सुआ*, *आशीष → असीस*, *कृषक → किसान*.',
          '**ऋ / त्र / ज्ञ / ण (Tatsam) → त / ज / न (Tadbhav):** *रात्रि → रात*, *पुत्र → पूत*, *घृत → घी*, *कर्ण → कान*, *चूर्ण → चूरन*.',
          '**चंद्रबिंदु (ँ) is almost always Tadbhav:** *अँधेरा* (तत्सम: *अंधकार*), *चाँद* (तत्सम: *चंद्र*), *गाँव* (तत्सम: *ग्राम*), *गेहूँ* (तत्सम: *गोधूम*), *आँसू* (तत्सम: *अश्रु*).'
        ] },
        { t: 'table', title: 'High-frequency Tatsam–Tadbhav pairs for BPSC TRE', head: ['तत्सम → तद्भव', 'तत्सम → तद्भव', 'तत्सम → तद्भव'], rows: [
          ['अग्नि → आग', 'अश्रु → आँसू', 'अक्षि → आँख'],
          ['उष्ट्र → ऊँट', 'कर्पूर → कपूर', 'कर्म → काम'],
          ['काष्ठ → काठ', 'कोकिल → कोयल', 'गोधूम → गेहूँ'],
          ['ग्राम → गाँव', 'घृत → घी', 'चंचु → चोंच'],
          ['तैल → तेल', 'दधि → दही', 'दुग्ध → दूध'],
          ['नासिका → नाक', 'नारिकेल → नारियल', 'पर्ण → पत्ता/पान'],
          ['प्रस्तर → पत्थर', 'भ्रमर → भँवरा', 'मक्षिका → मक्खी'],
          ['मस्तक → माथा', 'मृत्यु → मौत', 'लवण → नोन/नमक'],
          ['शृंगार → सिंगार', 'सर्प → साँप', 'स्वर्ण → सोना'],
          ['हस्त → हाथ', 'हस्ति → हाथी', 'हरिद्रा → हल्दी']
        ] },
        { t: 'example', n: '3.1', level: 1, title: 'Applying Tatsam-Tadbhav and Synonym Rules', problem: 'Solve: (a) Which of *गोधूम, हल्दी, गेहूँ, दही* is a **तत्सम** word? (b) Identify the odd synonym out among *अंबुज, पंकज, जलद, सरोज*.', recognise: '(a) Check for Sanskritic structure vs Tadbhav chandrabindu/simplified forms. (b) Apply the ज (lotus) vs द (cloud) suffix rule.', method: 'Eliminate using phonetic rules rather than guesswork.', steps: [
          '(a) *गेहूँ* has चंद्रबिंदु (Tadbhav), *हल्दी* comes from *हरिद्रा* (Tadbhav), *दही* comes from *दधि* (Tadbhav). **गोधूम** is the original Sanskrit **तत्सम** word for wheat.',
          '(b) *अंबुज, पंकज, सरोज* all end in `ज` (born in water/mud) = **कमल (lotus)**. **जलद** ends in `द` (giver of water) = **बादल (cloud)**.'
        ], answer: '(a) गोधूम (Tatsam); (b) जलद (means cloud, not lotus).', verify: 'Remember: ज = कमल, द = बादल, धि = समुद्र; चंद्रबिंदु (ँ) = तद्भव.' },
        { t: 'hinglish', text: '**Hinglish recap:** Vocabulary mein 4 tricks gold hain: (1) paani ke paryayvachi mein **ज** jodo = *kamal*, **द** jodo = *badal*, **धि** jodo = *samudra*; (2) **अनल** = aag aur **अनिल** = hawa; (3) Vilom hamesha same category (Tatsam ka Tatsam, jaise *तिमिर ↔ आलोक*, *जंगम ↔ स्थावर*); aur (4) **क्ष, त्र, ज्ञ, ऋ, व, श** wale shabd aam taur par **Tatsam** aur **चंद्रबिंदु (ँ)** wale **Tadbhav** hote hain!' }
      ]
    },
    {
      id: 't4',
      title: '4. Hindi Muhavare, Lokoktiyan, Upsarg–Pratyay, Karak, Ling–Vachan & Shuddh-Ashuddh',
      level: 2,
      blocks: [
        { t: 'p', text: 'Beyond Sandhi, Samas, and Vocabulary, the remaining half of BPSC TRE Hindi tests applied grammar: **मुहावरे एवं लोकोक्तियाँ (Idioms & Proverbs)**, **उपसर्ग–प्रत्यय (Prefixes & Suffixes)**, **कारक (Case markers)**, **लिंग–वचन (Gender & Number)**, **वर्तनी एवं वाक्य शुद्धि (Spelling & Sentence Correction)**, and **अपठित गद्यांश (Unseen Passage)**. Each of these follows crisp, predictable patterns.' },
        { t: 'h', text: 'A. मुहावरे बनाम लोकोक्तियाँ (Idioms vs Proverbs)' },
        { t: 'p', text: 'Know the structural difference — BPSC often asks it directly as a theory MCQ! A **मुहावरा (Idiom)** is a *वाक्यांश* (phrase, not a complete sentence), almost always ends with the infinitive **ना** (*आँख दिखाना, नौ दो ग्यारह होना*), and changes form with tense/gender inside a sentence. A **लोकोक्ति / कहावत (Proverb)** is a *पूर्ण वाक्य* (complete, independent saying) rooted in folk experience (*नाच न जाने आँगन टेढ़ा*) and is used unchanged.' },
        { t: 'table', title: 'High-frequency Muhavare & Lokoktiyan with exact meanings', head: ['मुहावरा / लोकोक्ति', 'सटीक अर्थ (Exact Meaning)'], rows: [
          ['अंगूठा दिखाना', 'साफ मना कर देना (to refuse flatly)'],
          ['आँख का तारा / अंधे की लाठी', 'अत्यंत प्रिय / एकमात्र सहारा'],
          ['ईद का चाँद होना', 'बहुत दिनों बाद दिखाई देना'],
          ['ऊँट के मुँह में जीरा', 'बहुत अधिक आवश्यकता में बहुत कम मिलना'],
          ['कान भरना / कान कतरना', 'चुगली करना / बहुत चालाक होना'],
          ['गागर में सागर भरना', 'थोड़े शब्दों में बहुत अधिक बात कह देना'],
          ['घी के दीये जलाना', 'बहुत अधिक खुशियाँ मनाना'],
          ['दाँत खट्टे करना', 'बुरी तरह हरा देना'],
          ['नौ दो ग्यारह होना', 'भाग जाना (to flee)'],
          ['लोहे के चने चबाना', 'बहुत कठिन कार्य करना'],
          ['श्रीगणेश करना / इतिश्री करना', 'कार्य आरंभ करना / कार्य समाप्त करना'],
          ['अधजल गगरी छलकत जाए (लोकोक्ति)', 'अल्पज्ञानी व्यक्ति अधिक दिखावा करता है'],
          ['आ बैल मुझे मार (लोकोक्ति)', 'जानबूझकर मुसीबत मोल लेना'],
          ['काला अक्षर भैंस बराबर (लोकोक्ति)', 'बिल्कुल अनपढ़ होना'],
          ['खोदा पहाड़ निकली चुहिया (लोकोक्ति)', 'अधिक परिश्रम के बाद बहुत कम फल मिलना'],
          ['नाच न जाने आँगन टेढ़ा (लोकोक्ति)', 'अपनी अयोग्यता का दोष दूसरों/साधन पर मढ़ना']
        ] },
        { t: 'h', text: 'B. उपसर्ग एवं प्रत्यय (Upsarg & Pratyay)' },
        { t: 'p', text: '**उपसर्ग (Prefix)** attaches *before* the root word (*मूल शब्द*) to alter its meaning (*प्र + हार = प्रहार*, *अति + रिक्त = अतिरिक्त*, *निर् + दोष = निर्दोष*). **प्रत्यय (Suffix)** attaches *after* the root word (*समाज + इक = सामाजिक*, *लिख + आवट = लिखावट*). There are two kinds of Pratyay: **कृत प्रत्यय** (attached to verb roots/धातु, forming *कृदंत* like *पढ़ + आई = पढ़ाई*, *घूम + अक्कड़ = घुमक्कड़*) and **तद्धित प्रत्यय** (attached to nouns/adjectives/pronouns, like *मानव + ता = मानवता*, *मीठा + आस = मिठास*).' },
        { t: 'callout', kind: 'trap', title: 'The "इक (ik)" Pratyay vowel-strengthening rule', text: 'When **इक** is added to a word, the *first vowel* strengthens (`अ → आ`, `इ/ए → ऐ`, `उ/ओ → औ`): *समाज + इक = सामाजिक* (NOT *समाजिक*), *इतिहास + इक = ऐतिहासिक*, *भूगोल + इक = भौगोलिक*, *उद्योग + इक = औद्योगिक*, *सप्ताह + इक = साप्ताहिक*. This rule simultaneously solves Pratyay AND Spelling Correction questions!' },
        { t: 'h', text: 'C. कारक के आठ भेद (The 8 Karak & Vibhakti Chips)' },
        { t: 'table', title: 'Eight Hindi Karak with Vibhakti markers and key exam distinctions', head: ['कारक (Case)', 'विभक्ति चिह्न', 'उदाहरण एवं विशेष पहचान'], rows: [
          ['1. कर्ता (Nominative)', 'ने (या शून्य)', '**राम ने** पुस्तक पढ़ी।'],
          ['2. कर्म (Accusative)', 'को', 'पुलिस ने चोर **को** पकड़ा।'],
          ['3. करण (Instrumental)', 'से, के द्वारा (साधन)', 'वह कलम **से** लिखता है। (साधन का बोध)'],
          ['4. संप्रदान (Dative)', 'को, के लिए (देने का भाव)', 'राजा ने गरीब **को** कंबल दिया। (**दान/देना = संप्रदान**, कर्म नहीं!)'],
          ['5. अपादान (Ablative)', 'से (अलग होना / डर / तुलना)', 'पेड़ **से** पत्ता गिरा। वह साँप **से** डरता है। राम श्याम **से** बड़ा है।'],
          ['6. संबंध (Genitive)', 'का, के, की, रा, रे, री', 'यह **मोहन का** घर है।'],
          ['7. अधिकरण (Locative)', 'में, पर', 'पुस्तक मेज **पर** है। चिड़िया पेड़ **पर** बैठी है।'],
          ['8. संबोधन (Vocative)', 'हे!, अरे!, ओ!', '**हे राम!** रक्षा करो।']
        ] },
        { t: 'h', text: 'D. लिंग–वचन (Ling–Vachan) & वर्तनी–वाक्य शुद्धि (Shuddh–Ashuddh)' },
        { t: 'p', text: 'Hindi has only **two genders** (पुल्लिंग and स्त्रीलिंग) and **two numbers** (एकवचन and बहुवचन). Always test gender by placing an adjective or verb with the noun (*अच्छा/अच्छी*, *मेरा/मेरी*): *दही खट्टा है* (पुल्लिंग!), *मोती चमकता है* (पुल्लिंग), *आत्मा अमर है* (स्त्रीलिंग), *पुस्तक अच्छी है* (स्त्रीलिंग). For **वचन**, memorise the **सदैव बहुवचन (always plural)** words heavily tested by BPSC: **प्राण, आँसू, दर्शन, हस्ताक्षर, बाल, होश, लोग** (e.g., *उसके प्राण निकल गए*, *मैंने हस्ताक्षर कर दिए*). Conversely, **जनता, वर्षा, पानी, दूध, सोना, चाँदी, भीड़** are **सदैव एकवचन**.' },
        { t: 'table', title: 'Top 12 BPSC Spelling (वर्तनी शुद्धि) Traps', head: ['अशुद्ध (Wrong)', 'शुद्ध (Correct)', 'अशुद्ध (Wrong)', 'शुद्ध (Correct)'], rows: [
          ['कवियत्री / कवयित्री', '**कवयित्री**', 'उज्वल / उज्जवल', '**उज्ज्वल** (दो आधे ज्)'],
          ['आशिर्वाद / आर्शीवाद', '**आशीर्वाद** (वा पर रेफ)', 'श्रृंगार', '**शृंगार** (केवल एक रेखा)'],
          ['संसारिक / समाजिक', '**सांसारिक / सामाजिक**', 'अनाधिकार', '**अनधिकार** (अन् + अधिकार)'],
          ['अहिल्या', '**अहल्या**', 'द्वारिका', '**द्वारका**'],
          ['पूज्यनीय / पुजनीय', '**पूजनीय** या **पूज्य**', 'अत्याधिक', '**अत्यधिक** (अति + अधिक)'],
          ['हिरण्यकश्यप', '**हिरण्यकशिपु**', 'अंताक्षरी', '**अंत्याक्षरी** (अंत्य + अक्षरी)']
        ] },
        { t: 'h', text: 'E. Hindi Reading Comprehension (अपठित गद्यांश) Strategy' },
        { t: 'p', text: 'BPSC TRE Hindi almost always includes 1 short unseen passage (4–5 questions). Never read the passage slowly word-by-word first. Instead: **(1)** scan the 4–5 questions in 20 seconds to lock onto keywords; **(2)** read the passage once actively, underlining matching lines; **(3)** answer **strictly from the passage** (never bring outside opinions into inference questions); and **(4)** for **शीर्षक (Title)** questions, pick the concise phrase that captures the **central theme** of the opening and closing sentences, not a minor side example.' },
        { t: 'example', n: '4.1', level: 2, title: 'Karak & Shuddh-Ashuddh Identification', problem: 'Solve: (a) Identify the Karak in *"हिमालय से गंगा निकलती है।"* (b) Correct the sentence: *"मेरे को अनेकों बार यह बात कही गई है।"*', recognise: '(a) `से` showing origin/separation = Apadan, not Karan. (b) `मेरे को` is colloquial (use `मुझे`); `अनेक` is already plural (`अनेकों` is always wrong!).', method: 'Check Karak semantics (instrument vs separation) and apply standard Hindi syntax rules.', steps: [
          '(a) Ganga originates and separates from the Himalayas (`उद्गम / अलगाव`). Therefore `से` marks **अपादान कारक**.',
          '(b) Replace non-standard `मेरे को` with `मुझे`, and replace redundant plural `अनेकों` with `अनेक` (*एक* का बहुवचन *अनेक* होता है).',
          'Corrected sentence: **"मुझे अनेक बार यह बात कही गई है।"**'
        ], answer: '(a) अपादान कारक; (b) "मुझे अनेक बार यह बात कही गई है।"', verify: 'Remember two golden BPSC sentence-correction rules: *अनेकों* is NEVER correct (always *अनेक*), and *प्रत्येक* always takes a singular verb.' },
        { t: 'hinglish', text: '**Hinglish recap:** Muhavara adhoora vakyaansh hota hai (aakhir mein *ना*), jabki Lokokti poora vakya hoti hai. Karak mein *दान/देने* ke liye **संप्रदान** aur *अलग होने / डर / तुलना / उद्गम* ke liye **अपादान** lagta hai. Vachan mein **प्राण, आँसू, दर्शन, हस्ताक्षर, होश** hamesha bahuvachan hote hain, aur spelling mein **कवयित्री, उज्ज्वल, आशीर्वाद, अनधिकार, पूजनीय** bilkul rat lo!' }
      ]
    },
    {
      id: 't5',
      title: '5. English Parts of Speech, Articles (a / an / the) & Determiners',
      level: 1,
      blocks: [
        { t: 'p', text: 'English grammar begins with the **eight Parts of Speech** — the functional roles words play inside a sentence. Notice that in English, a word’s part of speech depends on its **function in context**, not its spelling alone: in *"He runs **fast**"* (*fast* = Adverb), in *"He is a **fast** runner"* (*fast* = Adjective), in *"She kept a **fast**"* (*fast* = Noun), and in *"Muslims **fast** in Ramadan"* (*fast* = Verb). Recognising functional roles is the foundation of error spotting and sentence completion in BPSC TRE.' },
        { t: 'table', title: 'The Eight Parts of Speech at a glance', head: ['Part of Speech', 'Core Function', 'Examples & Exam Watch-Out'], rows: [
          ['1. Noun', 'Names a person, place, thing, quality, or idea', '*Patna, honesty, team, water* — watch uncountable nouns (*advice, furniture, luggage, information, news, scenery*: NO `-s`, take singular verb!)'],
          ['2. Pronoun', 'Replaces a noun to avoid repetition', '*he, they, who, whom, myself, each other* — watch **Objective case after prepositions** (*between you and **me***, never *between you and I*)'],
          ['3. Verb', 'Expresses action, occurrence, or state of being', '*write, seem, have, must* — transitive (takes object) vs intransitive (no object; cannot be made passive)'],
          ['4. Adjective', 'Modifies a noun or pronoun', '*honest, taller, elder, senior* — Latin comparatives (*senior, junior, superior, inferior, prior, prefer*) take **to**, never *than*'],
          ['5. Adverb', 'Modifies a verb, adjective, or another adverb', '*quickly, very, seldom, hardly* — *hardly, scarcely, barely, seldom* are already negative (never pair with *not*)'],
          ['6. Preposition', 'Shows relation of noun/pronoun to time, place, or direction', '*in, on, at, since, between, beside* — always followed by a noun/pronoun/gerund (`V-ing`)'],
          ['7. Conjunction', 'Joins words, phrases, or clauses', '*and, but, although...yet, neither...nor, no sooner...than, hardly...when* — watch exact correlative pairs!'],
          ['8. Interjection', 'Expresses sudden emotion or exclamation', '*Alas!, Bravo!, Hurrah!, Oh!* — grammatically independent of the rest of the sentence']
        ] },
        { t: 'h', text: 'Articles: a, an, the — The Sound-Based Rule (Not Letter-Based!)' },
        { t: 'p', text: 'Articles are specialised determiners placed before nouns. **Indefinite articles (`a` / `an`)** are used before **singular countable nouns** when the listener does not know which specific one is meant. The #1 rule tested in every Indian competitive exam is that choosing between `a` and `an` depends **100% on the initial spoken SOUND (phoneme)**, NOT the written first letter (`a, e, i, o, u`)!' },
        { t: 'list', items: [
          '**Use `an` before a VOWEL SOUND (अ, आ, इ, ई, उ, ऊ, ए, ऐ, ओ, औ):** *an apple*, *an umbrella*, **an honest man** (silent *h*, starts with *o* sound), **an hour**, **an heir**, **an honour**, **an M.A. / an M.L.A. / an S.P. / an F.I.R. / an X-ray** (letter names start with *em, es, ef, eks* — vowel sounds!).',
          '**Use `a` before a CONSONANT SOUND:** *a book*, **a university** (starts with */juː/* = *य* sound!), **a European** (*य* sound), **a useful tool**, **a uniform**, **a one-rupee note** (starts with */w/* = *व* sound!), **a one-eyed man**, **a B.A. / a U.S. citizen**.'
        ] },
        { t: 'h', text: 'Definite Article (`the`) and Zero Article (No Article)' },
        { t: 'p', text: 'Use **the** when the noun is specific, already mentioned, or unique. High-frequency mandatory uses of **the** include: **(1)** unique objects (*the sun, the earth, the equator*); **(2)** superlatives (*the best teacher*) and ordinals (*the first rank*); **(3)** rivers, seas, oceans, mountain ranges, and island groups (*the Ganga, the Himalayas, the Andamans* — NOT single peaks like *Mount Everest*!); **(4)** holy books, newspapers, and musical instruments (*the Gita, the Hindu, she plays the sitar*); **(5)** countries with plural/political nouns (*the USA, the UK, the Netherlands*, NOT *the India*); **(6)** *the + adjective* representing a whole class (*The rich should help the poor* — takes a plural verb!).' },
        { t: 'p', text: '**Zero Article (Omission of Article)** is equally tested. Do **NOT** use an article before: **(1)** proper nouns (*Patna, Shakespeare* — unless used metaphorically: *Kalidas is **the** Shakespeare of India*); **(2)** material and abstract nouns in a general sense (*Gold is precious*, *Honesty is the best policy* — unless specified: ***The** gold of this ring is pure*); **(3)** languages, academic subjects, games, and meals (*She speaks Hindi*, *He plays cricket*, *Breakfast is ready*); and **(4)** institutions (`school, college, hospital, temple, bed, prison`) when visited for their **primary purpose** (*He goes to school daily* vs *His father went to **the** school to meet the principal*).' },
        { t: 'h', text: 'Key Determiners: Few / Little / Some / Any / Each / Every' },
        { t: 'table', title: 'High-frequency English Determiners tested in BPSC TRE', head: ['Determiner Pair', 'Countable / Uncountable', 'Exact Meaning & Example'], rows: [
          ['few / a few / the few', 'Plural **Countable**', '**few** = almost none (negative); **a few** = some (positive); **the few** = all that exist (*A few students attended*; *The few friends he had left him*).'],
          ['little / a little / the little', '**Uncountable**', '**little** = almost none (negative); **a little** = some (positive); **the little** = all available (*A little knowledge is dangerous*).'],
          ['some / any', 'Both', '**some** in affirmative sentences & polite offers (*Would you like some tea?*); **any** in negative sentences & general questions (*Do you have any pen?*).'],
          ['much / many', 'Uncountable / Countable', '**much** + uncountable (*much water, much time*); **many** + plural countable (*many books*).'],
          ['each / every', 'Singular Countable', '**each** = 2 or more, individual focus; **every** = 3 or more, group focus. Both take a **singular verb**.']
        ] },
        { t: 'callout', kind: 'analogy', title: 'Hindi-sound check for `a` vs `an`', text: 'Say the word aloud in Hindi! If the first sound is a Hindi **स्वर** (*अ, आ, इ, ए, ओ* — like *ऑनेस्ट, आवर, एम.ए., एफ.आई.आर.*), use **an**. If the first sound is a Hindi **व्यंजन** (*य, व, क, ब* — like *यूनिवर्सिटी, यूरोपियन, वन-रुपी नोट*), use **a**. This 2-second test has a 100% accuracy rate.' },
        { t: 'example', n: '5.1', level: 1, title: 'Article Fill-in with Sound & Zero-Article Traps', problem: 'Fill in `a`, `an`, `the`, or `×` (zero article): (1) He is ___ M.P. from Bihar. (2) She bought ___ one-way ticket to ___ Delhi. (3) ___ honest person always speaks ___ truth.', recognise: 'Apply the Hindi-sound test for M.P. (*एम.पी.*) and one-way (*वन-वे*), zero article for city names, and fixed phrase *speak the truth*.', method: 'Evaluate each blank independently.', steps: [
          '(1) `M.P.` starts with vowel sound *एम* (`/em/`) → **an M.P.**',
          '(2) `one-way` starts with consonant sound *व* (`/wʌn/`) → **a one-way ticket**. `Delhi` is a proper city name → **× (no article)**.',
          '(3) `honest` has silent `h`, starts with vowel sound *ऑ* → **An honest person**. Fixed idiom: *speak **the** truth* (whereas *tell **a** lie*).'
        ], answer: '(1) an; (2) a, ×; (3) An, the.', verify: 'Check every blank: *an M.P.*, *a one-way ticket*, *Delhi* (no article), *An honest person*, *the truth*.' },
        { t: 'example', n: '5.2', level: 2, title: 'Determiner Selection (`few / a few / little / a little`)', problem: 'Choose the correct determiner: (a) There is ___ hope of his recovery; the doctors have almost given up. (b) He spent ___ money he had saved on his mother’s treatment.', recognise: 'Check countable vs uncountable (*hope, money* = uncountable → *little* family) and negative vs "all available".', method: 'Match meaning to *little* (almost none) vs *the little* (all that was available).', steps: [
          '(a) *Hope* is uncountable, and "doctors have almost given up" signals a negative meaning ("almost none") → **little**.',
          '(b) *Money* is uncountable, and "he had saved" specifies the entire available amount → **the little**.'
        ], answer: '(a) little; (b) the little.', verify: 'Never use *few* with uncountable nouns (*money, hope, water, milk*) and never use *little* with plural countables (*boys, books*).' },
        { t: 'hinglish', text: '**Hinglish recap:** `a` ya `an` spelling dekh kar nahi, **awaaz (sound)** sun kar lagao — *an honest, an hour, an M.A., an F.I.R.* (swar sound) aur *a university, a European, a one-rupee note* (vyanjan sound). Uncountable nouns (*advice, furniture, luggage, information, news*) mein kabhi `-s` mat lagana, aur *few/a few* ginti wale nouns ke saath, jabki *little/a little* bina ginti wale nouns ke saath lagta hai.' }
      ]
    },
    {
      id: 't6',
      title: '6. English Tenses (All 12 Forms) & Subject–Verb Agreement (SVA)',
      level: 2,
      blocks: [
        { t: 'p', text: '**Tenses** locate an action in time (**Past, Present, Future**) and show its aspect (**Simple, Continuous, Perfect, Perfect Continuous**), yielding **3 × 4 = 12 tense forms**. Alongside Tenses, **Subject–Verb Agreement (SVA)** — ensuring a singular subject takes a singular verb (`writes, is, has, was`) and a plural subject takes a plural verb (`write, are, have, were`) — is the single most frequent source of English error-spotting and fill-in-the-blank questions in BPSC TRE.' },
        { t: 'svg', svg: tensesSvg, title: 'Complete 12-Tense Matrix (Time × Aspect)', caption: 'Every English verb form combines one Time axis (Past, Present, Future) with one Aspect axis (Simple, Continuous, Perfect, Perfect Continuous).' },
        { t: 'h', text: 'High-Frequency Tense Signal Words & Core Exam Rules' },
        { t: 'table', title: 'Tense signal words and exam-critical usage rules', head: ['Tense', 'Signal Words / Triggers', 'Core Exam Rule & Example'], rows: [
          ['Simple Present', '*always, daily, usually, seldom, every day, universal truths*', 'Universal truths & habits stay in Simple Present: *The sun **rises** in the east.*'],
          ['Present Continuous', '*now, at present, at this moment, Look!, Listen!*', 'Action happening right now. **Stative verbs** (*know, love, believe, own, seem, resemble*) normally avoid `-ing` (*I **know** him*, NOT *I am knowing him*).'],
          ['Present Perfect', '*just, already, yet, ever, never, so far, recently*', 'Past action with present relevance. **NEVER pair with a finished past time word** like *yesterday* (*I **saw** him yesterday*, NOT *I have seen him yesterday*).'],
          ['Present Perfect Cont.', '*since + point of time; for + duration* (still ongoing)', 'Action started in past and continues now: *She **has been teaching** here since 2019.*'],
          ['Simple Past', '*yesterday, ago, last night/year, in 1947, It is high time*', 'Completed past action at a specific time. After *It is time / It is high time + subject*, always use **V2** (*It is high time we **started** studying*).'],
          ['Past Continuous', '*while, when + past action*', 'Longer background action interrupted by a shorter Simple Past action: *I **was reading** when the lights **went** out.*'],
          ['Past Perfect', '*before, after, by the time* (two past actions)', 'For TWO past actions, the **earlier** action takes **had + V3**, and the **later** action takes **V2**: *The train **had left** before we **reached** the station.*'],
          ['Future Perfect', '*by tomorrow, by next year, by 2027*', 'Action completed before a future deadline: *By December 2027, we **will have completed** the syllabus.*']
        ] },
        { t: 'callout', kind: 'exam', title: 'Conditional Sentences (The 3 Exam Formulas)', text: 'BPSC loves conditional blanks! Memorise all three: **(1) Type 1 (Real):** `If + Simple Present, will + V1` (*If you **work** hard, you **will pass**.*); **(2) Type 2 (Unreal/Imaginary):** `If + Simple Past (or were), would + V1` (*If I **were** a bird, I **would fly**.*); **(3) Type 3 (Past Regret):** `If + had + V3, would have + V3` (*If he **had studied**, he **would have passed**.*). Never put `will` or `would` inside the `If`-clause!' },
        { t: 'h', text: 'Subject–Verb Agreement (SVA): The 8 Tricky Rules' },
        { t: 'p', text: 'Simple SVA (*He plays*, *They play*) is easy; exams test the **eight structural traps** where the grammatical subject is disguised by intervening phrases or correlative conjunctions.' },
        { t: 'svg', svg: svaSvg, title: 'Subject-Verb Agreement (SVA) Decision Flowchart', caption: 'Use this four-branch decision check to identify the true controlling subject in complex English sentences.' },
        { t: 'list', items: [
          '**Rule 1 (`either...or`, `neither...nor`, `not only...but also` — Proximity Rule):** The verb agrees with the **nearest subject**. *Neither the teacher nor the **students were** present.* vs *Neither the students nor the **teacher was** present.*',
          '**Rule 2 (`as well as`, `along with`, `together with`, `in addition to`, `besides`, `like` — First-Subject Rule):** Ignore the parenthetical phrase; the verb agrees strictly with the **first subject**. ***The captain**, along with his players, **was** felicitated.*',
          '**Rule 3 (`each`, `every`, `either`, `neither`, `everyone`, `someone`, `nobody`, `nothing`):** Always take a **singular verb**, even when joined by `and` (*Each boy and each girl **has** a book*; *Neither of the two answers **is** correct*).',
          '**Rule 4 (`One of the + Plural Noun + Singular Verb`):** The subject is *one*, not the plural noun! *One of the **boys has** won the prize.* (**Exception:** when a relative pronoun `who/which/that` refers to the plural noun: *He is one of those players who **work** hard.*)',
          '**Rule 5 (`A number of` vs `The number of`):** **A number of** (= many) takes a **plural verb** (*A number of students **are** absent*); **The number of** (= the count) takes a **singular verb** (*The number of applicants **is** rising*).',
          '**Rule 6 (Collective Nouns — `jury, committee, team, audience, police`):** Singular verb when acting as **one united body** (*The jury **has** given its verdict*); plural verb when **divided / acting as individuals** (*The jury **were** divided in their opinions*). Note: **police, cattle, people, poultry** are *always plural* (*The police **have** arrived*).',
          '**Rule 7 (Single Idea / Pair / Measure Units):** Two nouns expressing one single idea take a singular verb (*Bread and butter **is** his breakfast*; *Slow and steady **wins** the race*). Fixed sums of money, distance, or time as a single unit take a singular verb (*Ten kilometres **is** a long walk*; *Five thousand rupees **is** a fair price*). Also watch **Article repetition**: *The poet and philosopher **is** dead* (1 person) vs *The poet and **the** philosopher **are** dead* (2 people).',
          '**Rule 8 (Plural-looking Singular Nouns):** Subjects (*Mathematics, Physics, Economics, Politics*), diseases (*measles, mumps, rickets*), games (*billiards, darts*), and **news** end in `-s` but are **singular** (*Mathematics **is** my favourite subject*; *No news **is** good news*).'
        ] },
        { t: 'example', n: '6.1', level: 2, title: 'Spotting SVA Errors in Compound Subjects', problem: 'Find and correct the error in each sentence: (a) *Neither the principal nor the teachers was informed about the circular.* (b) *The manager, as well as his assistants, have arrived for the meeting.* (c) *One of my friend live in Patna.*', recognise: '(a) `neither...nor` → nearest subject; (b) `as well as` → first subject; (c) `one of + plural noun + singular verb`.', method: 'Apply SVA Rules 1, 2, and 4 step by step.', steps: [
          '(a) Nearest subject to the verb is **the teachers** (plural), so replace `was` with **were**.',
          '(b) With `as well as`, the controlling subject is the first noun **The manager** (singular), so replace `have` with **has**.',
          '(c) `One of` must be followed by a **plural noun** (`friends`) and a **singular verb** (`lives`) → *One of my **friends lives** in Patna.*'
        ], answer: '(a) were informed; (b) has arrived; (c) friends lives.', verify: 'Notice sentence (c) had TWO linked errors — always check both the noun after *one of* (plural) and the verb (singular).' },
        { t: 'example', n: '6.2', level: 2, title: 'Past Perfect & Conditional Tense Selection', problem: 'Fill in the correct verb forms: (a) The patient ___ (die) before the doctor ___ (arrive). (b) If she ___ (invite) me, I would have attended the seminar.', recognise: '(a) Two sequential past actions (`before`); (b) Type-3 conditional (`would have + V3` in main clause).', method: 'Put the earlier past action in Past Perfect (`had + V3`) and match Type-3 conditional (`had + V3`).', steps: [
          '(a) Dying happened *before* the doctor arrived → earlier action = **had died**, later action = **arrived**.',
          '(b) Main clause has `would have attended` (Type-3 conditional) → `If`-clause requires **had invited**.'
        ], answer: '(a) had died, arrived; (b) had invited.', verify: 'Never use `had + V3` in both halves of a `before/after` sentence — only the earlier action takes Past Perfect.' },
        { t: 'hinglish', text: '**Hinglish recap:** Tense mein do gold rules: (1) *yesterday/ago* ke saath hamesha **Simple Past (V2)**, kabhi *has/have* nahi; (2) do past actions mein jo kaam **pehle** hua usmein **had + V3**, jo baad mein hua usmein **V2**. SVA mein bas 4 rules pakke kar lo: `neither...nor` = paas wala subject; `as well as / along with` = pehla subject; `each / every / one of the` = singular verb; aur `the number of` = singular, `a number of` = plural!' }
      ]
    },
    {
      id: 't7',
      title: '7. Active–Passive Voice & Direct–Indirect Narration',
      level: 3,
      blocks: [
        { t: 'p', text: '**Voice** and **Narration** are pure rule-based transformations — once you know the conversion tables, they deliver 100% accuracy in BPSC TRE English. Keep the golden contrast straight from the start: in **Active–Passive Voice**, the **tense NEVER changes** (only the verb shifts to `be + V3`); in **Direct–Indirect Narration**, when the reporting verb is in the past (*said, told, asked*), the **tense shifts one step backward into the past**.' },
        { t: 'h', text: 'A. Active to Passive Voice Transformation' },
        { t: 'p', text: 'Only **transitive verbs** (verbs that take a direct object) can be converted into Passive Voice; intransitive sentences like *"He sleeps"* or *"Birds fly"* have no passive form. Follow the three-step mechanical swap shown below: **(1)** move the Object to Subject position (converting `me→I, him→he, her→she, us→we, them→they`); **(2)** replace the main verb with the **exact same tense of `be` + Past Participle (`V3`)**; and **(3)** move the original Subject after **by** (converting `I→me, he→him, she→her, we→us, they→them`).' },
        { t: 'svg', svg: voiceSvg, title: 'Active-to-Passive Voice Transformation', caption: 'The object promotes to subject, the verb becomes [be + V3] in the same tense, and the original subject moves to [by + agent].' },
        { t: 'table', title: 'Complete Active → Passive Tense Conversion Table (8 Convertible Tenses)', head: ['Tense / Form', 'Active Structure', 'Passive Structure (`be + V3`)'], rows: [
          ['Simple Present', 'V1 / V1+s (*writes*)', '**is / am / are + V3** (*is written*)'],
          ['Present Continuous', 'is/am/are + V-ing (*is writing*)', '**is / am / are + being + V3** (*is being written*)'],
          ['Present Perfect', 'has/have + V3 (*has written*)', '**has / have + been + V3** (*has been written*)'],
          ['Simple Past', 'V2 (*wrote*)', '**was / were + V3** (*was written*)'],
          ['Past Continuous', 'was/were + V-ing (*was writing*)', '**was / were + being + V3** (*was being written*)'],
          ['Past Perfect', 'had + V3 (*had written*)', '**had + been + V3** (*had been written*)'],
          ['Simple Future', 'will/shall + V1 (*will write*)', '**will / shall + be + V3** (*will be written*)'],
          ['Future Perfect', 'will have + V3 (*will have written*)', '**will have + been + V3** (*will have been written*)'],
          ['Modals (can/may/must/should)', 'Modal + V1 (*must follow*)', '**Modal + be + V3** (*must be followed*)']
        ] },
        { t: 'p', text: '**Four tenses have NO standard passive:** Future Continuous and all three Perfect Continuous tenses. For special sentence types: **(1) Imperatives** (orders/requests): *"Open the door"* → **"Let the door be opened"** (or *"You are ordered/requested to open the door"* for `Please...`); **(2) Who-questions**: *"Who wrote this book?"* → **"By whom was this book written?"**; **(3) Non-`by` prepositions**: *known **to*** (never *known by*), *surprised/astonished **at***, *satisfied/pleased **with***, *contained **in***.' },
        { t: 'callout', kind: 'mistake', title: 'Changing the tense during Voice conversion', text: 'In *"She is singing a song"*, students often pick *"A song was sung by her"*. Wrong! Continuous active MUST stay continuous passive using **being**: **"A song is being sung by her."** Quick check: `-ing` in Active → **being** in Passive; `has/have/had` in Active → **been** in Passive.' },
        { t: 'h', text: 'B. Direct to Indirect (Reported) Narration' },
        { t: 'p', text: 'When converting Direct Speech (`He said, "..."`) to Indirect Speech, check the **reporting verb** first. If the reporting verb is in the **Present or Future** (*says, will say*), or if the quoted statement is a **universal truth / proverb** (*"The earth moves round the sun"*), the **tense inside does NOT change**. When the reporting verb is in the **Past** (*said, told, asked*), apply three systematic shifts: **(1) Tense backshift**, **(2) Pronoun change (SON rule: 1st person → Subject, 2nd person → Object, 3rd person → No change)**, and **(3) Time/Place word shifts**.' },
        { t: 'table', title: 'Direct → Indirect Tense Backshift & Time-Word Table', head: ['Direct Speech', 'Indirect Speech (Past Reporting Verb)', 'Time / Place Shift'], rows: [
          ['Simple Present (`writes`)', 'Simple Past (`wrote`)', '`now` → **then**; `today` → **that day**'],
          ['Present Continuous (`is writing`)', 'Past Continuous (`was writing`)', '`tonight` → **that night**'],
          ['Present Perfect (`has written`)', 'Past Perfect (`had written`)', '`yesterday` → **the previous day / the day before**'],
          ['Simple Past (`wrote`)', 'Past Perfect (`had written`)', '`tomorrow` → **the next day / the following day**'],
          ['Past Continuous (`was writing`)', 'Past Perfect Continuous (`had been writing`)', '`last night` → **the previous night**'],
          ['`will / shall / can / may`', '**would / should / could / might**', '`here` → **there**; `this/these` → **that/those**'],
          ['Past Perfect / `would, could, should, might`', '**No change**', '`ago` → **before**; `thus` → **so**']
        ] },
        { t: 'list', items: [
          '**Assertive sentences:** `said to` → `told` (never *told to*!), join with **that**. *He said to me, "I am busy today."* → *He told me that he was busy that day.*',
          '**Interrogative (Yes/No questions):** `said to` → `asked`, join with **if / whether** (never *that*!), and **convert question word order into statement order (`Subject + Verb`)**! *She said to him, "Are you ready?"* → *She asked him **if he was** ready.* (NOT *if was he ready*!).',
          '**Interrogative (Wh-questions):** Keep the `Wh`-word as the connector (no `that/if`) and switch to statement order. *He said to me, "Where do you live?"* → *He asked me **where I lived**.*',
          '**Imperative sentences (Orders/Requests/Advice):** `said to` → `ordered / requested / advised / forbade`, join with **to + V1** (or **not to + V1** for `Don’t`). *The teacher said to the boys, "Don’t make a noise."* → *The teacher ordered the boys **not to make** a noise.* (or *forbade the boys **to make** a noise* — never *forbade + not*!).'
        ] },
        { t: 'example', n: '7.1', level: 2, title: 'Active to Passive (Continuous, Modal & Who-Question)', problem: 'Convert to Passive Voice: (a) *The police are investigating the case.* (b) *Who broke this window?* (c) *I know him well.*', recognise: '(a) Present Continuous → `is/are being + V3`; (b) `Who` → `By whom`; (c) `know` takes `to`, not `by`.', method: 'Keep the exact tense and swap Subject ↔ Object.', steps: [
          '(a) Object `the case` (singular) + Present Continuous passive (`is being investigated`) + `by the police` → **The case is being investigated by the police.**',
          '(b) `Who` → `By whom`, Simple Past (`broke`) → `was ... broken` → **By whom was this window broken?**',
          '(c) `him` → `He`, Simple Present (`know`) → `is known`, fixed preposition `to` → **He is well known to me.**'
        ], answer: '(a) The case is being investigated by the police. (b) By whom was this window broken? (c) He is well known to me.', verify: 'Check tense preservation: Continuous stayed Continuous (`is being`), Simple Past stayed Simple Past (`was broken`), Simple Present stayed Simple Present (`is known`).' },
        { t: 'example', n: '7.2', level: 3, title: 'Direct to Indirect Narration (Interrogative, Imperative & Universal Truth)', problem: 'Convert to Indirect Speech: (a) *He said to me, "Did you finish the work yesterday?"* (b) *The teacher said, "Honesty is the best policy."* (c) *She said to her brother, "Please help me."*', recognise: '(a) Yes/No question in Simple Past → `if` + Past Perfect + statement order; (b) Universal truth → no tense change; (c) Polite request → `requested ... to`.', method: 'Apply reporting verb, connector, SON pronoun rule, tense backshift, and time-word shift.', steps: [
          '(a) `said to` → `asked`, connector `if`, `you` (2nd person → Object `me` → `I`), Simple Past (`Did finish`) → Past Perfect (`had finished`), `yesterday` → `the previous day` → **He asked me if I had finished the work the previous day.**',
          '(b) Universal truth stays in Simple Present → **The teacher said that honesty is the best policy.**',
          '(c) `Please` signals `requested` (drop `Please`!), connector `to`, `me` (1st person → Subject `She` → `her`) → **She requested her brother to help her.**'
        ], answer: '(a) He asked me if I had finished the work the previous day. (b) The teacher said that honesty is the best policy. (c) She requested her brother to help her.', verify: 'Check (a): no `that` before `if`, and statement word order (`I had finished`, not `had I finished`).' },
        { t: 'hinglish', text: '**Hinglish recap:** Voice aur Narration ka sabse bada antar: **Voice mein tense KABHI nahi badalta** (bas `be + V3` lagta hai — `-ing` ho toh `being`, `has/have/had` ho toh `been`); jabki **Narration mein past reporting verb (`said`) hone par tense ek kadam peeche chala jata hai** (universal truth ko chhod kar). Question wale Narration mein `that` mat lagao aur sentence ko seedha (`if he was`, na ki `if was he`) banao!' }
      ]
    },
    {
      id: 't8',
      title: '8. Prepositions, Phrasal Verbs & Systematic Error Spotting',
      level: 2,
      blocks: [
        { t: 'p', text: '**Prepositions** are short words (`in, on, at, by, for, since, of, from, to, into, between, among`) that link nouns or pronouns to the rest of the sentence. Because Hindi postpositions (*में, पर, से, को*) do not map one-to-one onto English prepositions, preposition fill-ins and error-spotting items trip up more BPSC TRE candidates than any other grammar topic. Mastering the **three-tier time/place pyramid**, **confusing pairs**, and **25 fixed prepositions** eliminates almost all errors.' },
        { t: 'h', text: 'A. The `at / on / in` Pyramid (Time and Place)' },
        { t: 'table', title: 'Exact distinction between `at`, `on`, and `in`', head: ['Preposition', 'Time Usage', 'Place Usage', 'Examples'], rows: [
          ['**at** (Specific point)', 'Exact clock time, festivals, night/noon', 'Exact address, small spot, specific point', '*at 7 a.m., at noon, at night, at Diwali*; *at the bus stop, at 42 Boring Road*'],
          ['**on** (Surface / Day)', 'Specific days and dates', 'Touching a surface, floors, streets', '*on Monday, on 15th August, on my birthday*; *on the table, on the second floor*'],
          ['**in** (Enclosed / Long span)', 'Months, years, seasons, centuries, morning/evening', 'Cities, countries, enclosed spaces', '*in January, in 2027, in summer, in the morning*; *in Patna, in Bihar, in the room*']
        ] },
        { t: 'h', text: 'B. Six High-Frequency Confusing Preposition Pairs' },
        { t: 'list', items: [
          '**`since` vs `for`:** **since** = exact starting **point** of time (*since Monday, since 2020, since morning, since childhood*); **for** = **duration/length** of time (*for two hours, for five days, for a long time*).',
          '**`between` vs `among`:** **between** = two persons/things (or reciprocal relations among distinct named entities: *treaty between India, Nepal, and Bhutan*); **among** = more than two persons/things in a group (*Distribute the sweets among the students*).',
          '**`beside` vs `besides`:** **beside** = *by the side of* (*Sit beside me*); **besides** = *in addition to / apart from* (*Besides Hindi, she knows English*).',
          '**`in` vs `into` (and `on` vs `onto`):** **in / on** show static position (*The frog is **in** the well*; *The cat is **on** the wall*); **into / onto** show **motion from outside to inside/surface** (*The frog jumped **into** the well*; *The cat jumped **onto** the table*).',
          '**`by` vs `with`:** **by** = the **doer/agent** (*The tiger was killed **by** the hunter*); **with** = the **instrument/tool** (*...**with** a rifle*). Also *travel **by** train/bus/car*, but ***on** foot*!',
          '**`die of` vs `die from`:** **die of** = a disease/hunger/thirst (*He died **of** malaria*); **die from** = an external cause/wound/overwork (*He died **from** a road accident / overwork*).'
        ] },
        { t: 'h', text: 'C. Fixed Prepositions & Zero-Preposition Verbs (BPSC Favourites)' },
        { t: 'table', title: 'High-frequency Fixed Prepositions', head: ['Expression + Fixed Preposition', 'Meaning / Example', 'Expression + Fixed Preposition', 'Meaning / Example'], rows: [
          ['**abide by**', 'follow rules (*abide by the law*)', '**accused of**', 'charged with (*accused of theft*)'],
          ['**agree with** (person) / **agree to** (proposal)', '*I agree with you / agree to your plan*', '**angry with** (person) / **angry at** (thing)', '*angry with him / angry at his conduct*'],
          ['**avail oneself of**', 'make use of (*avail yourself of this chance*)', '**beware of**', 'be cautious of (*Beware of dogs*)'],
          ['**comply with**', 'obey (*comply with the order*)', '**congratulate on**', '*congratulated him on his success*'],
          ['**consist of** / **comprise (no of!)**', '*The class consists of 40 students* (= *comprises 40*)', '**deal in** (goods) / **deal with** (person/issue)', '*deals in rice / deals with customers*'],
          ['**different from**', '(never *different than*)', '**fond of** / **afraid of** / **proud of**', '*fond of music; afraid of snakes*'],
          ['**good at** / **weak in**', '*good at Maths; weak in English*', '**insist on** / **prevent from** (+ V-ing)', '*prevented him from going*'],
          ['**prefer X to Y**', '(never *prefer than*)', '**senior / junior / superior / inferior to**', '*She is senior to me*']
        ] },
        { t: 'callout', kind: 'trap', title: 'Zero-Preposition Verbs (Never insert extra prepositions!)', text: 'Do NOT translate Hindi prepositions literally into English for these verbs: **discuss** (NOT *discuss about*), **enter** a room (NOT *enter into* a room — *enter into* is only for agreements), **order** tea (NOT *order for* tea), **resemble** (NOT *resemble with/to*), **investigate** (NOT *investigate into*), **comprise** (NOT *comprise of*), **await** (= wait for; NOT *await for*), **despite** (= in spite of; NOT *despite of*).' },
        { t: 'h', text: 'D. Essential Phrasal Verbs & Error-Spotting Checklist' },
        { t: 'p', text: 'A **phrasal verb** (`Verb + Preposition/Adverb`) carries an idiomatic meaning different from the base verb. Top BPSC phrasal verbs: **call off** (*cancel*), **carry on** (*continue*), **give up** (*quit/surrender*), **look after** (*take care of*), **look for** (*search*), **look into** (*investigate*), **put off** (*postpone*), **put out** (*extinguish fire*), **break down** (*stop working / lose emotional control*), **run out of** (*exhaust supply*), **turn down** (*reject*), and **make up one’s mind** (*decide*).' },
        { t: 'p', text: 'When tackling an **Error Spotting** question (`(A) ... / (B) ... / (C) ... / (D) No error`), scan in this exact 5-point order: **(1) Subject–Verb Agreement**; **(2) Tense consistency & conditional pair**; **(3) Article / Uncountable noun (`advices, furnitures, informations`)**; **(4) Preposition / Zero-preposition verb (`despite of, senior than, discuss about`)**; and **(5) Correlative conjunctions (`no sooner...than`, `hardly/scarcely...when`, `although...yet`, `lest...should`, `unless` without `not`)**.' },
        { t: 'example', n: '8.1', level: 2, title: 'Preposition & Phrasal Verb Fill-in', problem: 'Fill in the blanks: (a) He has been living in Patna ___ 2018. (b) The meeting was ___ (cancelled) due to heavy rain. (c) She is senior ___ me ___ two years.', recognise: '(a) Starting point → `since`; (b) phrasal verb for *cancel* → `called off`; (c) Latin comparative `senior` → `to`, margin of difference → `by`.', method: 'Apply the exact preposition/phrasal verb rules.', steps: [
          '(a) `2018` is a specific starting point → **since**.',
          '(b) Passive of *call off* (cancel) → **called off** (note: *put off* means *postpone*, not *cancel*).',
          '(c) `senior` always takes **to**, and difference in age/rank takes **by** → **to**, **by**.'
        ], answer: '(a) since; (b) called off; (c) to, by.', verify: 'Check: *since 2018* (point), *called off* (cancelled), *senior to me by two years*.' },
        { t: 'example', n: '8.2', level: 3, title: 'Multi-Rule Error Spotting', problem: 'Spot and fix the error in: (a) *Despite of working hard, he could not clear the test.* (b) *No sooner did the bell rang than the students rushed out.* (c) *Walk carefully lest you may fall.*', recognise: '(a) Zero-preposition trap (`despite`); (b) `did + V1` rule; (c) `lest` always pairs with `should`.', method: 'Run the 5-point error-spotting checklist.', steps: [
          '(a) `Despite` already means *in spite of*; remove `of` → **Despite working hard...**',
          '(b) After `did`, always use base verb **V1** (`ring`), never V2 (`rang`) → **No sooner did the bell ring than...**',
          '(c) `Lest` (= for fear that) is always followed by **should** (never `may/will/not`) → **Walk carefully lest you should fall.**'
        ], answer: '(a) Remove `of`; (b) `rang` → `ring`; (c) `may` → `should`.', verify: 'All three are classic recurring BPSC / SSC error-spotting templates.' },
        { t: 'hinglish', text: '**Hinglish recap:** Preposition mein `at` = exact time/point, `on` = day/date/surface, `in` = month/year/city. `since` = shuruat ka point, `for` = total duration. `between` = do ke beech, `among` = do se zyada. Aur in shabdon ke saath extra preposition KABHI mat lagana: *discuss, enter (room), order, resemble, comprise, despite, await*. Error spotting mein hamesha SVA → Tense → Preposition → Conjunction pair (`no sooner...than`, `hardly...when`, `lest...should`) check karo!' }
      ]
    },
    {
      id: 't9',
      title: '9. English Vocabulary (Synonyms, Antonyms, OWS, Idioms) & Reading Comprehension',
      level: 2,
      blocks: [
        { t: 'p', text: 'In the 8-mark English section of BPSC TRE Part I, **2 to 3 marks** typically come from vocabulary (Synonyms, Antonyms, One-Word Substitutions, or Idioms) and **2 to 3 marks** from a short Reading Comprehension passage or cloze/fill-in. Even if you encounter an unfamiliar English word, you can decode it reliably using **Latin/Greek root words, prefixes, suffixes, and sentence context clues**.' },
        { t: 'h', text: 'A. Root-Word & Prefix Decoding Strategy' },
        { t: 'p', text: 'Knowing just ten high-yield roots unlocks hundreds of competitive-exam words: **bene-** (*good*: *benevolent, benefit*), **mal-** (*bad*: *malicious, malfunction*), **omni-** (*all*: *omnipotent, omnipresent, omniscient*), **phil-** (*love*: *philanthropist, bibliophile*), **mis-** (*hate*: *misanthrope, misogynist*), **chron-** (*time*: *chronology, chronic*), **cred-** (*believe*: *credible, incredulous*), **loqu-/loc-** (*speak*: *eloquent, loquacious*), **pan-** (*all*: *panacea, pandemic*), and **a-/an-/in-/im-/un-** (*not/without*: *atheist, anonymous, invincible*).' },
        { t: 'h', text: 'B. High-Frequency Synonyms & Antonyms Table' },
        { t: 'table', title: 'High-frequency English Synonyms & Antonyms for BPSC TRE', head: ['Word', 'Synonym (Similar)', 'Antonym (Opposite)'], rows: [
          ['Abundant', 'Plentiful, ample, copious', 'Scarce, meagre, sparse'],
          ['Adversity', 'Misfortune, hardship, calamity', 'Prosperity, good fortune'],
          ['Benevolent', 'Kind, generous, charitable', 'Malevolent, cruel, selfish'],
          ['Candid', 'Frank, honest, outspoken', 'Deceitful, evasive, guarded'],
          ['Diligent', 'Hardworking, industrious, assiduous', 'Lazy, indolent, negligent'],
          ['Ephemeral', 'Short-lived, transient, fleeting', 'Permanent, eternal, enduring'],
          ['Frugal', 'Economical, thrifty, sparing', 'Extravagant, lavish, prodigal'],
          ['Gregarious', 'Sociable, outgoing, convivial', 'Introverted, solitary, aloof'],
          ['Lucid', 'Clear, intelligible, transparent', 'Obscure, vague, ambiguous'],
          ['Mitigate', 'Lessen, alleviate, ease', 'Aggravate, intensify, worsen'],
          ['Obsolete', 'Outdated, archaic, outmoded', 'Modern, current, contemporary'],
          ['Pragmatic', 'Practical, realistic, sensible', 'Idealistic, impractical'],
          ['Reluctant', 'Unwilling, hesitant, averse', 'Eager, willing, enthusiastic'],
          ['Verbose', 'Wordy, long-winded, garrulous', 'Concise, brief, taciturn']
        ] },
        { t: 'h', text: 'C. High-Frequency One-Word Substitutions (OWS) & Idioms' },
        { t: 'table', title: 'Essential English One-Word Substitutions', head: ['Phrase', 'One Word', 'Phrase', 'One Word'], rows: [
          ['One who knows everything', '**Omniscient**', 'One who is present everywhere', '**Omnipresent**'],
          ['One who does not believe in God', '**Atheist**', 'One who believes in God', '**Theist**'],
          ['A remedy for all diseases', '**Panacea**', 'A life history written by oneself', '**Autobiography**'],
          ['One who loves mankind', '**Philanthropist**', 'One who hates mankind', '**Misanthrope**'],
          ['Cannot be read / Cannot be corrected', '**Illegible** / **Incorrigible**', 'That which cannot be conquered', '**Invincible**'],
          ['A person who speaks many languages', '**Polyglot**', 'A speech given without preparation', '**Extempore**'],
          ['Government by the people / by one ruler', '**Democracy** / **Autocracy**', 'One who looks at the bright / dark side', '**Optimist** / **Pessimist**']
        ] },
        { t: 'table', title: 'Essential English Idioms & Phrases', head: ['Idiom', 'Exact Meaning', 'Idiom', 'Exact Meaning'], rows: [
          ['**A piece of cake**', 'Very easy task', '**Once in a blue moon**', 'Very rarely'],
          ['**Burn the midnight oil**', 'Work/study late into the night', '**Beat around the bush**', 'Avoid coming to the main point'],
          ['**Break the ice**', 'Start a conversation to ease tension', '**By leaps and bounds**', 'Very rapidly'],
          ['**At the eleventh hour**', 'At the very last moment', '**Cry over spilt milk**', 'Regret something that cannot be undone'],
          ['**A white elephant**', 'Costly but useless possession', '**Spill the beans**', 'Reveal a secret'],
          ['**Bite the bullet**', 'Face a difficult situation bravely', '**Under the weather**', 'Feeling slightly unwell']
        ] },
        { t: 'h', text: 'D. Reading Comprehension Strategy (Skimming, Scanning & Context Clues)' },
        { t: 'p', text: 'BPSC TRE English passages are short (120–220 words) and straightforward. Use the **3-step Q-S-V method**: **(1) Questions first** (15 sec) — note whether questions ask for a *fact*, a *vocabulary synonym in context*, or the *main idea*; **(2) Skim & Scan** (60 sec) — read the first and last sentences of each paragraph carefully for the main idea, and scan the middle for exact keywords/dates/names; **(3) Verify & Eliminate** — eliminate extreme options containing *always, never, only, completely* unless explicitly stated in the passage, and for vocabulary-in-context questions, plug each option back into the original sentence to check tone and grammar.' },
        { t: 'callout', kind: 'recognise', title: 'Context-clue types in unseen passages', text: 'When a passage asks for the meaning of an unfamiliar word, check the immediate sentence for four clues: **Definition/Appositive** (*X, that is, ...*), **Contrast** (*Although X, he was very generous* → X means stingy), **Cause-Effect** (*Because of the dearth of rain, crops dried up* → dearth = scarcity), and **Example** (*celestial bodies such as stars and planets*).' },
        { t: 'example', n: '9.1', level: 2, title: 'Mini English Reading Comprehension & Context Clue', problem: 'Read the short extract: *"Digital literacy in rural Bihar has grown by leaps and bounds over the past five years. Although initial infrastructure was meagre, community study centres and affordable mobile data have enabled thousands of aspiring teachers to access quality material online."* Questions: (a) What does **meagre** most nearly mean here? (b) What does **by leaps and bounds** mean?', recognise: '(a) Contrast clue `Although` paired with rapid growth signals small/scarce; (b) standard idiom.', method: 'Use the contrast conjunction `Although` and standard idiom knowledge.', steps: [
          '(a) `Although initial infrastructure was meagre, ... enabled thousands` sets up a contrast between limited starting resources and strong later growth → **meagre** = **scarce / scanty / very small**.',
          '(b) **By leaps and bounds** is a standard idiom meaning **very rapidly / swiftly**.'
        ], answer: '(a) Scarce / very small; (b) Very rapidly.', verify: 'Substitute back: "Although initial infrastructure was scarce..." and "...has grown very rapidly..." — both fit the logic and tone seamlessly.' },
        { t: 'hinglish', text: '**Hinglish recap:** English vocabulary mein root words (`omni-` = sab, `bene-` = achha, `mal-` = bura, `phil-` = pyaar, `mis-` = nafrat) yaad kar lo toh naye words bhi guess ho jaate hain. Comprehension mein pehle questions dekho, phir passage scan karo, aur *always/never/only* wale extreme options se savdhaan raho!' }
      ]
    },
    {
      id: 't10',
      title: '10. BPSC TRE Qualifying Language Paper Strategy (30% Threshold, Time Plan & Traps)',
      level: 3,
      blocks: [
        { t: 'p', text: 'Understanding the **exam architecture** of BPSC TRE Part I (Language) is just as important as knowing Sandhi or Subject–Verb Agreement. In the composite BPSC TRE examination (150 total questions, 150 marks, 2 hours 30 minutes = 150 minutes), **Part I (Language)** carries **30 questions for 30 marks** — split into **8 English questions** (compulsory for all candidates) and **22 Hindi (or Urdu/Bangla) questions**. Part I is strictly **qualifying in nature**: its marks are **NOT added to the final merit list**, yet you MUST score at least **30% = 9 marks out of 30** combined across English and Hindi.' },
        { t: 'p', text: 'Notice two decisive strategic implications of this design: **(1) Combined 9/30 threshold** — there is no separate sectional cut-off between English and Hindi, meaning a strong Hindi score alone can clear the threshold, while scoring 4–6 in English provides an ironclad safety buffer; and **(2) Opportunity cost of time** — spending 35–40 minutes polishing Part I to score 29/30 actually *hurts* your final rank because those extra 20 minutes are stolen from Part II (General Studies, 40 marks) and Part III (Computer Science, 80 marks), which determine your actual selection!' },
        { t: 'table', title: 'BPSC TRE Part I (Language) Blueprint & Optimal 18-Minute Time Plan', head: ['Component', 'Questions', 'Target Score', 'Time Budget', 'Execution Strategy'], rows: [
          ['**Hindi Grammar & Vocab** (Sandhi, Samas, Vocab, Muhavare, Karak, Spelling)', '16–17 Qs', '13–15', '8 minutes', 'Attempt first; 25–30 sec per MCQ; lock in 12+ marks immediately to cross the 9-mark qualifying bar safely.'],
          ['**Hindi Unseen Passage** (अपठित गद्यांश)', '5–6 Qs', '4–5', '4 minutes', 'Questions first → scan passage → mark directly from text.'],
          ['**English Grammar & Vocab** (Articles, SVA, Voice, Narration, Prepositions, Vocab)', '5–6 Qs', '3–5', '4 minutes', 'Apply rules (sound test, SVA flowchart, `be+V3`, fixed prepositions) without overthinking.'],
          ['**English Passage / Cloze**', '2–3 Qs', '1–2', '2 minutes', 'Quick scan for factual/vocab answers; skip time-consuming inference riddles if tight on time.'],
          ['**Total Part I (Qualifying)**', '**30 Qs**', '**21–25 / 30** *(Safe buffer over 9)*', '**18 minutes** *(Max 20 min)*', 'Leaves **130+ full minutes** for the 120 merit-deciding GS + CS questions!']
        ] },
        { t: 'h', text: 'The 5-Option Trap in BPSC TRE (Options D & E)' },
        { t: 'p', text: 'BPSC is famous for its **five-option MCQ format**, where Option (D) is **"More than one of the above" (उपर्युक्त में से एक से अधिक)** and Option (E) is **"None of the above" (उपर्युक्त में से कोई नहीं)**. In the Language paper, this format creates specific traps:' },
        { t: 'list', items: [
          '**Trap 1 — Stopping at Option (A):** In Paryayvachi or Samas questions, Option (A) and Option (C) may *both* be valid synonyms of *कमल* (e.g., *पंकज* and *सरोज*). Always check all three choices (A, B, C) before bubbling — if two are right, the answer is **(D) उपर्युक्त में से एक से अधिक**!',
          '**Trap 2 — False confidence on Option (E):** In Sandhi-Vichchhed or Spelling questions, all three options (A, B, C) may have subtle halant or matra errors (e.g., *उज्वल, उज्जवल, उज्व्वल*). When none matches the exact rule (*उज्ज्वल*), confidently choose **(E) उपर्युक्त में से कोई नहीं**.',
          '**Trap 3 — No Negative Marking (Verify Current Notification):** In recent BPSC TRE cycles (TRE 1.0, 2.0, 3.0), there was **no negative marking**, meaning you should **never leave any of the 30 Language questions blank** — always verify the current exam admit card/instruction booklet on exam day before applying intelligent guessing.',
          '**Trap 4 — OMR Bubbling Sequence:** Bubble Part I (Q1–Q30) immediately at minute 18–20 before moving to Part II/III. Never leave OMR filling for the last 5 minutes when panic causes row-shift errors.'
        ] },
        { t: 'callout', kind: 'shortcut', title: 'The 7-Day Pre-Exam Revision Sprint for LANG.1', text: 'Do NOT buy a 600-page Hindi/English textbook in the final month. Spend just **20 minutes daily for 7 days** revising this chapter: **Day 1:** Swar, Vyanjan, Visarga Sandhi + 20 splits; **Day 2:** 6 Samas + Karmadharaya/Bahuvrihi overlaps; **Day 3:** Hindi Paryayvachi, Vilom, OWS, Tatsam-Tadbhav tables; **Day 4:** Muhavare, Karak, Spelling traps; **Day 5:** English Articles, Determiners, 12 Tenses, SVA flowchart; **Day 6:** Voice, Narration, Fixed Prepositions & Phrasal Verbs; **Day 7:** One timed 30-question mock in 18 minutes.' },
        { t: 'example', n: '10.1', level: 3, title: 'Handling BPSC 5-Option (D/E) Language Traps', problem: 'Evaluate this BPSC-style 5-option MCQ: *"निम्नलिखित में से कौन-सा शब्द \'सूर्य\' का पर्यायवाची है?"* (A) दिवाकर (B) भास्कर (C) शशि (D) उपर्युक्त में से एक से अधिक (E) उपर्युक्त में से कोई नहीं.', recognise: 'Check EVERY option (A, B, C) independently — do not stop after seeing (A) दिवाकर is correct!', method: 'Verify each word against the Paryayvachi table.', steps: [
          '(A) **दिवाकर** = सूर्य (Correct).',
          '(B) **भास्कर** = सूर्य (Also Correct!).',
          '(C) **शशि** = चंद्रमा (Incorrect).',
          'Since BOTH (A) and (B) are synonyms of *सूर्य*, the BPSC answer is **(D) उपर्युक्त में से एक से अधिक**.'
        ], answer: '(D) उपर्युक्त में से एक से अधिक.', verify: 'Stopping at (A) is the #1 reason well-prepared students lose easy marks in BPSC papers.' },
        { t: 'hinglish', text: '**Hinglish recap:** TRE Language paper mein 30 mein se bas **9 marks (30%)** qualifying chahiye, lekin target **20+ marks in 18 minutes** rakho taaki dimaag bilkul tension-free rahe aur poora 130 minute merit-banane wale GS + Computer Science paper ko mile! Bas BPSC ke **Option D (एक से अधिक)** aur **Option E (कोई नहीं)** par nazar rakhna — A sahi dikhe toh bhi B aur C zaroor padhna!' }
      ]
    }
  ],
  summary: {
    points: [
      'Hindi Sandhi has 3 types: Swar (Dirgha, Guna, Vriddhi, Yan, Ayadi), Vyanjan (1st→3rd, 1st→5th, त् rules, म्→अनुस्वार), and Visarga (ओ, र्, श्/ष्/स्, लोप).',
      'Hindi Samas has 6 types by Pad dominance: Avyayibhav (1st), Tatpurush/Karmadharaya/Dvigu (2nd), Dvandva (both), Bahuvrihi (3rd special meaning — wins over Karmadharaya/Dvigu for deity/person epithets).',
      'Hindi Vocabulary shortcut: water synonyms + ज = कमल, + द = बादल, + धि = समुद्र; चंद्रबिंदु (ँ) signals Tadbhav; क्ष/त्र/ज्ञ/ऋ/व signal Tatsam.',
      'In Hindi Karak, giving/charity uses संप्रदान (`को/के लिए`), while separation/origin/fear/comparison uses अपादान (`से`). Always plural nouns: प्राण, आँसू, दर्शन, हस्ताक्षर, बाल, होश.',
      'English Articles `a/an` depend strictly on spoken sound (`an honest man`, `an M.A.`, `a university`, `a one-rupee note`); omit articles before general uncountable/abstract nouns, languages, meals, and primary-purpose institutions.',
      'SVA key rules: `neither...nor` matches nearest subject; `as well as / along with` matches first subject; `each / every / one of the + plural noun` takes a singular verb; `the number of` is singular while `a number of` is plural.',
      'Voice preserves tense (`be + V3`: Continuous adds `being`, Perfect adds `been`); Narration with a past reporting verb shifts tenses one step back (except universal truths) and converts questions to statement word order.',
      'Prepositions: `at` (point/clock), `on` (day/surface), `in` (month/year/city); `since` (point) vs `for` (duration); `between` (2) vs `among` (3+); no preposition after `discuss, enter (room), order, comprise, despite, resemble`.',
      'BPSC TRE Part I (Language) requires 30% (9/30 combined marks) to qualify; aim for 20+ marks in 15–20 minutes and always check all options against BPSC Options (D) and (E).'
    ],
    terms: [
      ['संधि बनाम समास', 'Sandhi joins two sounds (वर्ण) with phonetic change; Samas compounds two or more words (पद) by dropping connectors/case markers.'],
      ['तत्सम बनाम तद्भव', 'Tatsam = original Sanskrit words used unchanged in Hindi (अग्नि, दुग्ध); Tadbhav = evolved Hindi forms (आग, दूध).'],
      ['मुहावरा बनाम लोकोक्ति', 'Muhavara is a dependent phrase usually ending in ना; Lokokti is a complete, independent proverb.'],
      ['Zero Article', 'Intentional omission of a/an/the before proper nouns, languages, meals, and general uncountable/abstract nouns.'],
      ['Stative Verb', 'Verb expressing state/possession/thought (know, love, own, seem) that normally does not take continuous -ing forms.'],
      ['SON Rule (Narration)', 'Pronoun change in Indirect Speech: 1st person → Subject, 2nd person → Object, 3rd person → No change.'],
      ['Phrasal Verb', 'Verb + preposition/adverb whose combined meaning is idiomatic (e.g., call off = cancel, put off = postpone).'],
      ['Qualifying Threshold', 'Minimum 30% (9/30 marks) required in BPSC TRE Part I so that Part II & Part III are evaluated.']
    ],
    mistakes: [
      'Marking मनोरथ, यशोदा, or तपोबल as Guna Sandhi instead of Visarga Sandhi (मनः + रथ).',
      'Marking repeated hyphenated words like रातों-रात or धीरे-धीरे as Dvandva instead of Avyayibhav Samas.',
      'Writing *अनेकों* (always wrong; use *अनेक*) or misspelling *कवयित्री*, *उज्ज्वल*, and *आशीर्वाद*.',
      'Using `an` before *university/European/one-rupee note* or `a` before *honest/hour/M.A./F.I.R.* by looking at spelling instead of sound.',
      'Using a plural verb after `one of the + plural noun`, `as well as` (when 1st subject is singular), or `the number of`.',
      'Changing the tense during Active–Passive conversion, or keeping inverted question order (`asked if was he`) in Indirect Speech.',
      'Adding redundant prepositions (*despite of*, *discuss about*, *comprise of*, *senior than*, *return back*).'
    ]
  },
  formulaSheet: [
    ['Swar Sandhi 5-Marker Code', 'आ/ई/ऊ = दीर्घ | ए/ओ/अर् = गुण | ऐ/औ = वृद्धि | आधा अक्षर+य/व = यण् | 3-अक्षर अय्/आव् = अयादि'],
    ['Samas Pad Dominance', 'पूर्वपद = अव्ययीभाव | उत्तरपद = तत्पुरुष/कर्मधारय/द्विगु | दोनों = द्वंद्व | अन्य = बहुव्रीहि'],
    ['Water Suffix Shortcut', 'जल/नीर/अंबु + ज = कमल | + द = बादल | + धि = समुद्र'],
    ['Article Sound Rule', 'Vowel sound (अ-औ) → an (an honest, an M.A.) | Consonant sound (य, व, क-ह) → a (a university, a one-way)'],
    ['SVA Core Triggers', 'neither...nor → nearest | as well as → 1st | each/every/one of the + plural N → singular V'],
    ['Conditional 3 Formulas', 'If + V1 → will+V1 | If + V2/were → would+V1 | If + had+V3 → would have+V3'],
    ['Active → Passive Core', 'Same tense of [be] + V3 (Cont. → being+V3; Perf. → been+V3; Modal → be+V3)'],
    ['Narration Pronoun Rule', 'SON: 1st → Subject, 2nd → Object, 3rd → No change; Past reporting verb → 1 step tense backshift'],
    ['TRE Part I Qualifying', '30 Qs (8 Eng + 22 Hindi) | Qualifying = 30% (9/30) | Optimal time = 15–20 min']
  ],
  exam: {
    focus: [
      'Hindi Sandhi-Vichchhed (especially Yan, Ayadi, Vyanjan `उत्+ज्वल`, and Visarga `मनः+रथ`, `निः+छल`).',
      'Hindi Samas identification and Karmadharaya vs Bahuvrihi / Dvigu vs Bahuvrihi tie-breakers.',
      'High-frequency Hindi Paryayvachi, Vilom, One-Word Substitutions, Tadbhav-Tatsam, Muhavare, Karak, and Spelling Correction.',
      'English sound-based Articles (`a/an/the`), tricky SVA (`neither...nor`, `as well as`, `one of the`), Conditionals, and Past Perfect.',
      'Active-Passive Voice (`being`/`been`/`By whom`/`known to`), Direct-Indirect Narration (interrogative/imperative), Fixed Prepositions, and Error Spotting.',
      'BPSC 5-option awareness (checking all choices for Option D "More than one" and Option E "None").'
    ],
    note: 'No official BPSC TRE PYQ texts are reproduced verbatim because verified official papers with keys are not bundled in this repository; all 38 practice MCQs below are original and AI-generated (labelled).'
  },
  sources: [
    { label: 'NCERT Hindi Vyakaran (Classes 9–12) & Kamta Prasad Guru, Hindi Vyakaran' },
    { label: 'Vasudevanandan Prasad, Adhunik Hindi Vyakaran aur Rachna (Bharati Bhawan, Patna)' },
    { label: 'P. C. Wren & H. Martin, High School English Grammar and Composition' },
    { label: 'Raymond Murphy, English Grammar in Use (Cambridge University Press)' },
    { label: 'BPSC TRE Official Syllabus Structure — Part I Qualifying Language Paper (30 Marks)' }
  ],
  practice: [
    { id: 'p1', type: 'mcq', difficulty: 'E', q: '‘विद्यालय’ शब्द में कौन-सी संधि है?', options: ['दीर्घ स्वर संधि', 'गुण स्वर संधि', 'वृद्धि स्वर संधि', 'यण् स्वर संधि'], answer: 0, explain: 'विद्या + आलय = विद्यालय (आ + आ = आ), जो दीर्घ स्वर संधि का उदाहरण है।', label: 'AI-generated practice' },
    { id: 'p2', type: 'mcq', difficulty: 'E', q: '‘सदैव’ का सही संधि-विच्छेद क्या है?', options: ['सद + एव', 'सदा + एव', 'सदै + व', 'सत् + एव'], answer: 1, explain: 'सदा + एव = सदैव (आ + ए = ऐ), यह वृद्धि स्वर संधि है।', label: 'AI-generated practice' },
    { id: 'p3', type: 'mcq', difficulty: 'M', q: '‘स्वागत’ शब्द का सही संधि-विच्छेद और संधि का नाम चुनिए:', options: ['स्व + आगत (दीर्घ)', 'सु + आगत (यण्)', 'स + आगत (गुण)', 'सु + गत् (व्यंजन)'], answer: 1, explain: 'सु + आगत में उ + आ = वा बनता है; यह यण् स्वर संधि है।', label: 'AI-generated practice' },
    { id: 'p4', type: 'mcq', difficulty: 'M', q: '‘पावक’ का सही संधि-विच्छेद है:', options: ['प + आवक', 'पो + अक', 'पौ + अक', 'पा + वक'], answer: 2, explain: 'अयादि संधि के नियम से औ + अ = आव् बनता है, अतः पौ + अक = पावक।', label: 'AI-generated practice' },
    { id: 'p5', type: 'mcq', difficulty: 'M', q: '‘मनोरथ’ में कौन-सी संधि है?', options: ['गुण स्वर संधि', 'वृद्धि स्वर संधि', 'व्यंजन संधि', 'विसर्ग संधि'], answer: 3, explain: 'मनः + रथ = मनोरथ; यहाँ विसर्ग (:) का ‘ओ’ में परिवर्तन हुआ है, अतः विसर्ग संधि है।', label: 'AI-generated practice' },
    { id: 'p6', type: 'mcq', difficulty: 'H', q: '‘उज्ज्वल’ का शुद्ध संधि-विच्छेद क्या होगा?', options: ['उज् + ज्वल', 'उत् + ज्वल', 'उत् + जल', 'उद् + ज्वल'], answer: 1, explain: 'व्यंजन संधि के नियम से ‘त्’ के बाद ‘ज’ आने पर ‘त्’ भी ‘ज्’ में बदल जाता है: उत् + ज्वल = उज्ज्वल।', label: 'AI-generated practice' },
    { id: 'p7', type: 'mcq', difficulty: 'E', q: '‘यथाशक्ति’ में कौन-सा समास है?', options: ['तत्पुरुष', 'अव्ययीभाव', 'कर्मधारय', 'द्विगु'], answer: 1, explain: 'यथाशक्ति (शक्ति के अनुसार) में पूर्वपद ‘यथा’ एक अव्यय है, अतः अव्ययीभाव समास है।', label: 'AI-generated practice' },
    { id: 'p8', type: 'mcq', difficulty: 'E', q: '‘चौराहा’ शब्द में कौन-सा समास है?', options: ['द्वंद्व', 'अव्ययीभाव', 'द्विगु', 'तत्पुरुष'], answer: 2, explain: 'चौराहा (चार राहों का समूह) में पूर्वपद संख्यावाचक है और समूह का बोध होता है, अतः द्विगु समास है।', label: 'AI-generated practice' },
    { id: 'p9', type: 'mcq', difficulty: 'M', q: '‘दशानन’ (दस हैं आनन जिसके — रावण) में प्रमुखतः कौन-सा समास माना जाता है?', options: ['द्विगु', 'कर्मधारय', 'बहुव्रीहि', 'द्वंद्व'], answer: 2, explain: 'यद्यपि पहला पद संख्या है, किंतु यह एक विशेष व्यक्ति (रावण) का बोध कराता है, इसलिए बहुव्रीहि समास है।', label: 'AI-generated practice' },
    { id: 'p10', type: 'mcq', difficulty: 'H', q: '‘रातों-रात’ शब्द में कौन-सा समास है?', options: ['द्वंद्व समास', 'अव्ययीभाव समास', 'तत्पुरुष समास', 'कर्मधारय समास'], answer: 1, explain: 'एक ही शब्द की पुनरुक्ति (रात ही रात में) होने पर द्वंद्व नहीं, बल्कि अव्ययीभाव समास होता है।', label: 'AI-generated practice' },
    { id: 'p11', type: 'mcq', difficulty: 'E', q: 'निम्नलिखित में से कौन-सा शब्द ‘कमल’ का पर्यायवाची नहीं है?', options: ['पंकज', 'नीरज', 'जलद', 'सरोज'], answer: 2, explain: 'पंकज, नीरज और सरोज ‘कमल’ के पर्यायवाची हैं; ‘जलद’ (जल देने वाला) ‘बादल’ का पर्यायवाची है।', label: 'AI-generated practice' },
    { id: 'p12', type: 'mcq', difficulty: 'M', q: '‘अनिल’ और ‘अनल’ शब्द-युग्म का सही अर्थ-भेद है:', options: ['अग्नि — वायु', 'वायु — अग्नि', 'जल — अग्नि', 'वायु — जल'], answer: 1, explain: '‘अनिल’ का अर्थ वायु (हवा) और ‘अनल’ का अर्थ अग्नि (आग) होता है।', label: 'AI-generated practice' },
    { id: 'p13', type: 'mcq', difficulty: 'M', q: '‘जंगम’ शब्द का सही विलोम क्या है?', options: ['अगम', 'दुर्गम', 'स्थावर', 'चंचल'], answer: 2, explain: '‘जंगम’ (जो चल सकता हो) का सटीक तत्सम विलोम ‘स्थावर’ (जो एक स्थान पर स्थिर रहे) है।', label: 'AI-generated practice' },
    { id: 'p14', type: 'mcq', difficulty: 'E', q: '‘किए गए उपकार को मानने वाला’ वाक्यांश के लिए एक शब्द है:', options: ['कृतघ्न', 'कृतज्ञ', 'अल्पज्ञ', 'सर्वज्ञ'], answer: 1, explain: 'उपकार मानने वाला = कृतज्ञ; उपकार न मानने वाला = कृतघ्न।', label: 'AI-generated practice' },
    { id: 'p15', type: 'mcq', difficulty: 'M', q: 'निम्नलिखित में से कौन-सा शब्द ‘तत्सम’ है?', options: ['आँसू', 'गेहूँ', 'गोधूम', 'दही'], answer: 2, explain: '‘गोधूम’ संस्कृत का तत्सम शब्द है, जिसका तद्भव रूप ‘गेहूँ’ है। आँसू (अश्रु) और दही (दधि) तद्भव हैं।', label: 'AI-generated practice' },
    { id: 'p16', type: 'mcq', difficulty: 'E', q: '‘गागर में सागर भरना’ मुहावरे का सही अर्थ क्या है?', options: ['व्यर्थ परिश्रम करना', 'थोड़े शब्दों में बहुत अधिक कहना', 'अपनी प्रशंसा स्वयं करना', 'असंभव कार्य करना'], answer: 1, explain: '‘गागर में सागर भरना’ का अर्थ संक्षिप्त शब्दों में गहन या विस्तृत भाव व्यक्त करना है।', label: 'AI-generated practice' },
    { id: 'p17', type: 'mcq', difficulty: 'M', q: '‘पेड़ से पत्ता गिरा’ वाक्य में ‘पेड़ से’ में कौन-सा कारक है?', options: ['करण कारक', 'संप्रदान कारक', 'अपादान कारक', 'अधिकरण कारक'], answer: 2, explain: 'जब ‘से’ चिह्न से अलग होने (अलगाव) का भाव प्रकट हो, तो वहाँ अपादान कारक होता है।', label: 'AI-generated practice' },
    { id: 'p18', type: 'mcq', difficulty: 'H', q: 'निम्नलिखित में से किस शब्द की वर्तनी शुद्ध है?', options: ['कवियत्री', 'कवयित्री', 'कवयीत्री', 'कवियित्री'], answer: 1, explain: '‘कवि’ का शुद्ध स्त्रीलिंग रूप और वर्तनी ‘कवयित्री’ है।', label: 'AI-generated practice' },
    { id: 'p19', type: 'mcq', difficulty: 'M', q: 'निम्नलिखित में से कौन-सा शब्द सदैव बहुवचन में प्रयुक्त होता है?', options: ['जनता', 'वर्षा', 'हस्ताक्षर', 'सोना'], answer: 2, explain: 'हस्ताक्षर, प्राण, आँसू, दर्शन और होश हिंदी में सदैव बहुवचन में प्रयुक्त होते हैं।', label: 'AI-generated practice' },
    { id: 'p20', type: 'mcq', difficulty: 'E', q: 'Choose the correct article: "He is ___ university professor and ___ honest citizen."', options: ['an, a', 'a, an', 'an, an', 'a, a'], answer: 1, explain: '‘University’ starts with a consonant sound /juː/ (→ a); ‘honest’ has a silent h and starts with a vowel sound (→ an).', label: 'AI-generated practice' },
    { id: 'p21', type: 'mcq', difficulty: 'E', q: 'Fill in the blank: "My sister is ___ M.A. in History from Patna University."', options: ['a', 'an', 'the', 'no article'], answer: 1, explain: 'The abbreviation ‘M.A.’ begins with the spoken vowel sound /em/, so it takes ‘an’.', label: 'AI-generated practice' },
    { id: 'p22', type: 'mcq', difficulty: 'M', q: 'Choose the correct option: "___ Ganga is considered ___ sacred river in India."', options: ['A, the', 'The, a', 'No article, a', 'The, the'], answer: 1, explain: 'Names of rivers take ‘the’ (The Ganga), while ‘a sacred river’ introduces a general singular countable noun.', label: 'AI-generated practice' },
    { id: 'p23', type: 'mcq', difficulty: 'M', q: 'Choose the right determiner: "___ knowledge is a dangerous thing."', options: ['Few', 'A few', 'A little', 'Many'], answer: 2, explain: '‘Knowledge’ is uncountable, and the proverb uses ‘A little’ (a small positive amount).', label: 'AI-generated practice' },
    { id: 'p24', type: 'mcq', difficulty: 'E', q: 'Choose the correct verb: "Neither the teacher nor the students ___ ready for the sudden test."', options: ['was', 'is', 'were', 'has been'], answer: 2, explain: 'With ‘neither...nor’, the verb agrees with the nearest subject (‘the students’, plural → were).', label: 'AI-generated practice' },
    { id: 'p25', type: 'mcq', difficulty: 'M', q: 'Choose the correct verb: "The principal, along with all teachers, ___ attending the workshop."', options: ['are', 'were', 'is', 'have been'], answer: 2, explain: 'With ‘along with’, the verb agrees with the first subject (‘The principal’, singular → is).', label: 'AI-generated practice' },
    { id: 'p26', type: 'mcq', difficulty: 'M', q: 'Choose the correct verb: "One of the players ___ injured during practice yesterday."', options: ['were', 'are', 'was', 'have been'], answer: 2, explain: '‘One of the + plural noun’ always takes a singular verb; ‘yesterday’ confirms Simple Past (‘was’).', label: 'AI-generated practice' },
    { id: 'p27', type: 'mcq', difficulty: 'H', q: 'Fill in the blanks: "The number of candidates ___ increased, while a number of seats ___ still vacant."', options: ['have, is', 'has, are', 'have, are', 'has, is'], answer: 1, explain: '‘The number of’ takes a singular verb (has), whereas ‘a number of’ (= many) takes a plural verb (are).', label: 'AI-generated practice' },
    { id: 'p28', type: 'mcq', difficulty: 'M', q: 'Fill in the blank: "The train ___ before we reached the platform."', options: ['left', 'has left', 'had left', 'was leaving'], answer: 2, explain: 'Between two past actions, the earlier action takes Past Perfect (had left) and the later takes Simple Past (reached).', label: 'AI-generated practice' },
    { id: 'p29', type: 'mcq', difficulty: 'H', q: 'Choose the correct verb: "If he ___ harder, he would have qualified for the interview."', options: ['worked', 'has worked', 'had worked', 'would work'], answer: 2, explain: 'Type-3 conditional pairs ‘would have + V3’ in the main clause with Past Perfect (‘had worked’) in the If-clause.', label: 'AI-generated practice' },
    { id: 'p30', type: 'mcq', difficulty: 'M', q: 'Convert to Passive Voice: "They are building a new bridge across the river."', options: ['A new bridge is built across the river.', 'A new bridge was being built across the river.', 'A new bridge is being built across the river.', 'A new bridge has been built across the river.'], answer: 2, explain: 'Present Continuous Active (are building) converts to Present Continuous Passive (is being built).', label: 'AI-generated practice' },
    { id: 'p31', type: 'mcq', difficulty: 'H', q: 'Convert to Passive Voice: "Who taught you English?"', options: ['By whom were you taught English?', 'Who was taught English by you?', 'By whom are you taught English?', 'By whom had you been taught English?'], answer: 0, explain: '‘Who’ becomes ‘By whom’, and Simple Past ‘taught’ converts to ‘were you taught’.', label: 'AI-generated practice' },
    { id: 'p32', type: 'mcq', difficulty: 'M', q: 'Convert to Indirect Speech: She said to me, "Are you preparing for BPSC TRE?"', options: ['She asked me that I was preparing for BPSC TRE.', 'She asked me if was I preparing for BPSC TRE.', 'She asked me if I was preparing for BPSC TRE.', 'She told me whether I am preparing for BPSC TRE.'], answer: 2, explain: 'Yes/No questions take ‘asked + if/whether’, backshift tense (are → was), and use statement word order (I was).', label: 'AI-generated practice' },
    { id: 'p33', type: 'mcq', difficulty: 'M', q: 'Convert to Indirect Speech: The teacher said, "The sun rises in the east."', options: ['The teacher said that the sun rose in the east.', 'The teacher said that the sun rises in the east.', 'The teacher told that the sun rises in the east.', 'The teacher asked if the sun rises in the east.'], answer: 1, explain: 'Universal truths do not change tense in Indirect Speech, and ‘said’ without an object stays ‘said’.', label: 'AI-generated practice' },
    { id: 'p34', type: 'mcq', difficulty: 'E', q: 'Choose the correct preposition: "She has been working in this school ___ 2021."', options: ['for', 'from', 'since', 'by'], answer: 2, explain: '‘Since’ is used with an exact starting point of time (2021) in Perfect Continuous tenses.', label: 'AI-generated practice' },
    { id: 'p35', type: 'mcq', difficulty: 'M', q: 'Choose the correct preposition: "He is senior ___ me in service, and he is very good ___ Mathematics."', options: ['than, in', 'to, at', 'to, in', 'than, at'], answer: 1, explain: 'Latin comparatives (senior, junior) always take ‘to’; proficiency takes ‘good at’.', label: 'AI-generated practice' },
    { id: 'p36', type: 'mcq', difficulty: 'M', q: 'Identify the part containing an error: "(A) Despite of his illness / (B) he attended / (C) the entire seminar / (D) No error."', options: ['Part (A)', 'Part (B)', 'Part (C)', 'No error'], answer: 0, explain: '‘Despite’ is never followed by ‘of’ (use either ‘Despite his illness’ or ‘In spite of his illness’).', label: 'AI-generated practice' },
    { id: 'p37', type: 'mcq', difficulty: 'E', q: 'Choose the synonym of "Diligent":', options: ['Lazy', 'Hardworking', 'Careless', 'Fragile'], answer: 1, explain: '‘Diligent’ means showing steady, earnest effort — synonymous with ‘hardworking’ or ‘industrious’.', label: 'AI-generated practice' },
    { id: 'p38', type: 'mcq', difficulty: 'M', q: 'What is the qualifying requirement and optimal time budget for BPSC TRE Part I (Language, 30 marks)?', options: ['50% (15 marks) in 45 minutes', '30% (9 marks) combined in 15–20 minutes', '40% (12 marks) separately in Hindi and English', '30% (9 marks) counted directly into final merit'], answer: 1, explain: 'Part I requires 30% (9/30 combined marks) to qualify; marks do not enter the merit list, so 15–20 minutes is optimal.', label: 'AI-generated practice' }
  ],
  flashcards: [
    { q: 'Five subtypes of Hindi Swar Sandhi and their 1-second visual markers?', a: 'Dirgha (आ/ई/ऊ), Guna (ए/ओ/अर्), Vriddhi (ऐ/औ), Yan (half letter + य/व), Ayadi (3 letters with अय्/आव् like नयन/पावक).' },
    { q: 'Why is मनोरथ (Manorath) Visarga Sandhi and not Guna Sandhi?', a: 'It splits as मनः + रथ (Manah + Rath), where visarga turns into ओ; मन + उरथ is meaningless.' },
    { q: 'Exact Sandhi-Vichchhed of उज्ज्वल, जगदीश, and नमस्ते?', a: 'उत् + ज्वल (व्यंजन), जगत् + ईश (व्यंजन), नमः + ते (विसर्ग).' },
    { q: 'Which Pad is predominant in each of the 6 Hindi Samas?', a: 'Avyayibhav (1st), Tatpurush/Karmadharaya/Dvigu (2nd), Dvandva (both), Bahuvrihi (3rd special meaning).' },
    { q: 'How do you resolve Karmadharaya/Dvigu vs Bahuvrihi (e.g., दशानन, पीतांबर)?', a: 'If the compound names a specific deity/person (Ravan, Vishnu, Shiva), Bahuvrihi wins.' },
    { q: 'Why is रातों-रात Avyayibhav Samas and not Dvandva?', a: 'Repeated words (पुनरुक्ति) are always Avyayibhav; Dvandva requires two distinct words (दिन-रात).' },
    { q: 'Water-root synonym trick for कमल, बादल, and समुद्र?', a: 'Add ज = कमल (जलज, नीरज); add द = बादल (जलद, नीरद); add धि = समुद्र (जलधि, वारिधि).' },
    { q: 'Difference between अनल and अनिल?', a: 'अनल = अग्नि (Fire); अनिल = वायु (Wind).' },
    { q: 'Five Hindi nouns that are always plural (सदैव बहुवचन)?', a: 'प्राण, आँसू, दर्शन, हस्ताक्षर, होश (and बाल, लोग).' },
    { q: 'Correct spellings of कवियत्री, उज्वल, आशिर्वाद, अनाधिकार?', a: 'कवयित्री, उज्ज्वल, आशीर्वाद, अनधिकार.' },
    { q: 'Why do we write "a university" and "an honest man"?', a: 'Articles a/an follow spoken SOUND, not letter: university starts with /juː/ (consonant sound); honest starts with silent h (vowel sound).' },
    { q: 'Difference between few / a few / the few and little / a little / the little?', a: 'Few-family = countable; little-family = uncountable. Bare = almost none (negative); a = some (positive); the = all available.' },
    { q: 'SVA rule for neither...nor vs as well as?', a: 'neither...nor matches the NEAREST subject; as well as / along with matches the FIRST subject.' },
    { q: 'SVA rule for "A number of" vs "The number of"?', a: 'A number of = plural verb; The number of = singular verb.' },
    { q: 'How do Continuous and Perfect tenses change in Passive Voice?', a: 'Tense stays the same: Continuous adds [being + V3]; Perfect adds [been + V3].' },
    { q: 'Three rules for converting a Yes/No question to Indirect Speech?', a: 'Use asked + if/whether (no "that"), backshift the tense (if reporting verb is past), and use statement word order (Subject + Verb).' },
    { q: 'Difference between since/for, between/among, and beside/besides?', a: 'since = point, for = duration; between = 2, among = 3+; beside = next to, besides = in addition to.' },
    { q: 'BPSC TRE Part I (Language) qualifying score and recommended time limit?', a: '30% = 9 out of 30 marks combined (qualifying only, not in merit); finish in 15–20 minutes.' }
  ]
});
})();
