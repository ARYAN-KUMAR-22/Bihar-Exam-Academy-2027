/* Phase 3 checks: lesson tabs never empty, Visualize/Methods tabs, reading time, saved position,
   arrow keys, chapter prev/next, code highlighting, five centre pages, and every route still renders.
   Run: NODE_PATH=<dir with jsdom> node scripts/dev/test-reader.js   (repo served on :5190) */
const { open, until, sleep } = require('./harness');
let pass = 0, fail = 0;
const ok = (c, msg) => { if (c) pass++; else { fail++; console.log('FAIL', msg); } };

(async () => {
  const { win, errors } = open('index.html');
  await until(() => win.BEA && win.BEA.cat && win.document.querySelector('#main .page, #main .ob, #main h1'), 20000);
  const BEA = win.BEA, doc = win.document;
  const before = JSON.stringify(BEA.state.progress['DB.5'] || null);
  const go = async (h) => { win.location.hash = h; await sleep(20); await until(() => !doc.querySelector('#main .loading'), 20000); await sleep(120); return doc.getElementById('main'); };
  const tabs = () => [...doc.querySelectorAll('.tabs a')].map(a => a.textContent);

  // 1. every tab of every chapter renders something (no empty tabs)
  let emptyTabs = [], checked = 0;
  for (const c of (process.env.QUICK ? [] : Object.values(BEA.cat.chapters))) {
    await go('#/learn/' + encodeURIComponent(c.id) + '?t=0');
    if (!doc.querySelector('.tabs a')) { emptyTabs.push(c.id + ' (no tabs: ' + doc.getElementById('main').textContent.slice(0, 80) + ')'); continue; }
    const views = [...doc.querySelectorAll('.tabs a')].map(a => new URL(a.href, 'http://x/').hash || a.getAttribute('href'));
    for (const h of views) {
      if (/view=learn|view=notes/.test(h)) continue;
      const m = await go(h); checked++;
      const body = m.querySelector('#lessonEl'); const txt = body ? body.textContent.replace(/\s+/g, ' ') : '';
      const header = body && body.querySelector('header') ? body.querySelector('header').textContent.length : 0;
      if (txt.length - header < 60 || /No practice questions in this chapter yet|no auto-scorable questions/.test(txt)) emptyTabs.push(h);
    }
  }
  ok(emptyTabs.length === 0, 'empty tabs: ' + emptyTabs.slice(0, 10).join(', '));
  console.log('tabs checked', checked);

  // 2. benchmark tabs
  await go('#/learn/DB.5?t=0');
  const t = tabs();
  ok(t.includes('Visualize') && t.includes('Methods') && t.includes('Assessment') && t.includes('Revise'), 'DB.5 tabs: ' + t.join('|'));
  let m = await go('#/learn/DB.5?view=visual');
  ok(/Closure, candidate key/.test(m.textContent) && /Decomposition checker/.test(m.textContent), 'DB.5 visualize lists its labs');
  m = await go('#/learn/DB.5?view=methods');
  ok(m.querySelectorAll('.formula, .steps, .callout').length > 3, 'DB.5 methods has formulas/steps/callouts');
  m = await go('#/learn/OS.2?view=visual');
  ok(/CPU scheduling simulator/.test(m.textContent), 'OS.2 visualize links CPU lab');
  // CPU Scheduling benchmark chapter: Gantt charts drawn by the engine appear in the lesson and in Visualize
  ok(m.querySelectorAll('.gantt-fig .gantt').length >= 15 && !/could not be drawn/.test(m.textContent), 'OS.2 visualize shows engine-drawn Gantt charts: ' + m.querySelectorAll('.gantt-fig').length);
  m = await go('#/learn/OS.2?t=6');
  ok(/Example 7.2/.test(m.textContent) && m.querySelectorAll('.gantt-fig').length >= 3 && /Average WT 3\b/.test(m.textContent), 'OS.2 topic 7 shows SRTF chart with average WT 3');
  const presetNames = [...new Set((await BEA.getLesson('OS.2')).topics.flatMap(t => t.blocks).filter(b => b.t === 'lab').map(b => b.preset))];
  for (const p of presetNames) { m = await go('#/labs/cpu?preset=' + encodeURIComponent(p)); ok(m.querySelector('.gantt') && !/Unknown|Error/.test(m.querySelector('.gantt').textContent), 'CPU lab preset loads and runs: ' + p); }
  m = await go('#/labs/cpu'); ok(/HRRN/.test(m.textContent) && /LRTF/.test(m.textContent), 'CPU lab offers HRRN, LJF and LRTF');

  // Mauryan Empire benchmark extension: sections A–I appended to the imported lesson
  const LM = await BEA.getLesson('anc-mauryas');
  ok(LM.topics.length >= 16 && LM.topics.some(x => /^I\. What BPSC has asked/.test(x.title)) && LM.intro.prereq, 'anc-mauryas extended (topics ' + LM.topics.length + ', prereq set)');
  m = await go('#/learn/anc-mauryas?t=0');
  ok(tabs().includes('Solved examples') && tabs().includes('Methods') && /Before you start:/.test(m.textContent), 'anc-mauryas opens at topic 1 with Before-you-start line and new tabs: ' + tabs().join('|'));
  m = await go('#/learn/anc-mauryas?view=visual');
  ok(m.querySelectorAll('.svg-fig svg, .tree-fig, figure.flow').length >= 4, 'anc-mauryas visualize shows city-board SVG, trees and dynasty flow');
  m = await go('#/learn/anc-mauryas?t=' + LM.topics.findIndex(x => /^I\./.test(x.title)));
  ok(/63rd \(2018\) Q52/.test(m.textContent) && /No official key in library/.test(m.textContent) && m.querySelectorAll('.example').length === 3, 'anc-mauryas section I lists real BPSC questions with key status');
  m = await go('#/learn/anc-mauryas?view=mains');
  ok(/highly centralised bureaucracy/.test(m.textContent) && /Dhamma the same as Buddhism/.test(m.textContent), 'anc-mauryas answer-writing tab has the Mains questions');
  m = await go('#/learn/anc-mauryas?view=revision');
  ok(/Lauriya Nandangarh, Lauriya Araraj, Rampurwa/.test(m.textContent), 'anc-mauryas revision includes extension summary points');

  // Bihar Rivers benchmark: checked figures and the new worked examples render
  const LB = await BEA.getLesson('bih-rivers');
  m = await go('#/learn/bih-rivers?t=' + LB.topics.findIndex(x => /^5\./.test(x.title)));
  ok(/Gogabil/.test(m.textContent) && /Udaipur Jheel/.test(m.textContent) && /6 sites/.test(m.textContent), 'bih-rivers lists the six Ramsar sites');
  m = await go('#/learn/bih-rivers?t=' + LB.topics.findIndex(x => /^7\./.test(x.title)));
  ok(/6,282\.32 crore/.test(m.textContent) && /2,10,516 ha/.test(m.textContent) && m.querySelectorAll('.example').length === 1, 'bih-rivers section 7 shows the PIB Kosi–Mechi figures and a solved example');
  ok(!/verify the latest number|\(verify\)/.test(JSON.stringify(LB)), 'bih-rivers has no unchecked "verify" figures left');

  // DBMS review: new diagrams (decomposition, dependency diagram, nested normal forms) and the 1NF / denormalization examples
  await go('#/learn/DB.5?t=0'); const LD = BEA.lessons['cs-dbms-normalization'];
  m = await go('#/learn/DB.5?view=visual');
  ok(m.querySelectorAll('.svg-fig svg').length >= 3 && /Dependency diagram of ENROLMENT/.test(m.textContent) && /Normal forms are nested/.test(m.textContent), 'DB.5 visualize shows the three new diagrams');
  m = await go('#/learn/DB.5?t=1');
  ok(/four tables/.test(m.textContent) && /TEACHER/.test(m.textContent), 'DB.5 section 2 uses the four-table design');
  ok(LD.topics[8].blocks.some(b => b.t === 'example') && LD.topics[15].blocks.some(b => b.t === 'example'), 'DB.5 1NF and denormalization sections have solved examples');
  // Answer-position balance (P8-01): options are shuffled per question id, and the right option text still scores
  m = await go('#/learn/OS.2?view=practice');
  const card = [...m.querySelectorAll('.qcard')].find(c => /Average waiting time under FCFS/.test(c.textContent));
  const labels = card ? [...card.querySelectorAll('.opt')] : [];
  const pick = labels.find(l => /^\s*[A-E]\s*5\.75\s*$/.test(l.textContent));
  if (pick) { pick.querySelector('input').checked = true; card.querySelector('[data-qc="check"]').click(); }
  ok(card && pick && /Correct/.test(card.querySelector('.qc-fb').textContent) && labels.map(l => l.textContent.trim().slice(1)).join('|') !== '4.50|5.75|6.25|11.25', 'shuffled practice question still marks 5.75 correct (order ' + labels.map(l => l.textContent.trim().slice(1)).join('|') + ')');
  const a1 = BEA.shuffleQ({ id: 'x1', q: 'q', options: ['p', 'q', 'r', 's'], answer: 2 }), a2 = BEA.shuffleQ({ id: 'x1', q: 'q', options: ['p', 'q', 'r', 's'], answer: 2 });
  const keep = BEA.shuffleQ({ id: 'x2', q: 'q', options: ['1 only', '2 only', 'Both 1 and 2', 'Neither 1 nor 2'], answer: 2 });
  const pyq = BEA.shuffleQ({ id: 'pyq:x', src: 'pyq', q: 'q', options: ['a', 'b', 'c', 'd'], answer: 1 });
  ok(a1.options.join() === a2.options.join() && a1.options[a1.answer] === 'r' && keep.options.join() === '1 only,2 only,Both 1 and 2,Neither 1 nor 2' && pyq.options.join() === 'a,b,c,d', 'shuffle is stable, keeps cross-referencing options and PYQ order');
  // Syllabus page: official units with coverage, gaps and chapter links (P3-05)
  m = await go('#/syllabus?exam=STET');
  await until(() => !/Loading the official syllabus/.test(doc.getElementById('main').textContent), 10000);
  ok(/Official syllabus units/.test(m.textContent) && /Digital Logic/.test(m.textContent) && /A\/D and D\/A conversion/.test(m.textContent) && m.querySelectorAll('#offUnits a[href^="#/learn/"]').length > 20, 'syllabus page lists STET official units with gaps and chapter links');
  m = await go('#/syllabus?exam=CCE');
  await until(() => !/Loading the official syllabus/.test(doc.getElementById('main').textContent), 10000);
  ok(/Read from an official document/.test(m.textContent) && /Not covered yet/.test(m.textContent), 'syllabus page shows CCE units, source status and missing units honestly');
  // Fundamental Rights benchmark extension (sections E–I) and the PYQ review-flag overlay
  const LF = await BEA.getLesson('pol-fr');
  ok(LF.topics.length >= 17 && LF.topics.some(x => /^I\. What BPSC has asked/.test(x.title)) && Array.isArray(LF.intro.prereq) && LF.exam.pyqIds.length >= 8, 'pol-fr extended (topics ' + LF.topics.length + ', prereq list, pyqIds ' + (LF.exam.pyqIds || []).length + ')');
  m = await go('#/learn/pol-fr?t=0');
  ok(tabs().includes('Solved examples') && tabs().includes('Methods') && /Before you start:/.test(m.textContent), 'pol-fr opens with Before-you-start line and Solved/Methods tabs: ' + tabs().join('|'));
  m = await go('#/learn/pol-fr?t=' + LF.topics.findIndex(x => /^I\./.test(x.title)));
  ok(/Key under review/.test(m.textContent) && /71st \(2025\) Q63/.test(m.textContent) && m.querySelectorAll('.example').length === 3, 'pol-fr section I lists real BPSC questions with key status and 3 solved examples');
  m = await go('#/learn/pol-fr?t=' + LF.topics.findIndex(x => /^H\./.test(x.title)));
  ok(m.querySelector('.svg-fig svg') && /Prohibition/.test(m.textContent), 'pol-fr writ chooser SVG renders');
  await BEA.loadPyq();
  const keyedIds = BEA.pyqQuestions().map(x => x.id);
  ok(!keyedIds.includes('pyq:60th62ndcceprelims-q126') && !keyedIds.includes('pyq:65thcceprelims-q7') && keyedIds.includes('pyq:60th62ndcceprelims-q125'), 'flagged PYQs are not scored; unflagged ones still are');
  m = await go('#/learn/pol-fr?view=pyq');
  await until(() => !/Loading questions/.test(doc.getElementById('main').textContent), 10000);
  ok((m.textContent.match(/Answer key under review/g) || []).length === 2 && /key under review\)/.test(m.textContent), 'pol-fr PYQ tab shows both flagged questions with the review note');
  m = await go('#/pyq?f=postmortem');
  ok(/Answer key under review/.test(m.textContent), 'PYQ bank shows the review note for the flagged writ question');

  // 3. reading time
  m = await go('#/learn/DB.5?t=2');
  ok(/reading ≈ \d+ min/.test(m.textContent) && /Topic 3 of \d+ · ≈ \d+ min/.test(m.textContent), 'reading time shown');

  // 4. saved position: open topic 4, then the bare chapter link resumes there
  await go('#/learn/DB.5?t=4');
  m = await go('#/library');
  m = await go('#/learn/DB.5');
  const on = doc.querySelector('.r-nav a.on');
  const L5 = await BEA.getLesson('DB.5');
  ok(on && on.textContent.indexOf(L5.topics[4].title) === 0, 'resume at topic 5, got: ' + (on && on.textContent));

  // 5. arrow keys
  await go('#/learn/DB.5?t=1');
  doc.dispatchEvent(new win.KeyboardEvent('keydown', { key: 'ArrowRight', bubbles: true })); await sleep(50);
  await until(() => /t=2/.test(win.location.hash), 3000).catch(() => {});
  ok(/t=2/.test(win.location.hash), 'ArrowRight goes to next topic: ' + win.location.hash);
  await go(win.location.hash);
  doc.dispatchEvent(new win.KeyboardEvent('keydown', { key: 'ArrowLeft', bubbles: true })); await sleep(50);
  await until(() => /t=1/.test(win.location.hash), 3000).catch(() => {});
  ok(/t=1/.test(win.location.hash), 'ArrowLeft goes back: ' + win.location.hash);

  // 6. chapter prev/next in the side nav
  m = await go('#/learn/OS.2?t=0');
  ok(/Previous chapter/.test(m.querySelector('.r-nav').textContent) && /Next chapter/.test(m.querySelector('.r-nav').textContent), 'OS.2 has prev/next chapter links');

  // 7. code highlighting
  const h = BEA.highlight('int x = 5; // c', 'c');
  ok(/tk-k">int</.test(h) && /tk-n">5</.test(h) && /tk-c">\/\/ c</.test(h), 'highlighter');
  ok(BEA.highlight('<b>', 'unknown') === '&lt;b&gt;', 'unknown language is escaped only');

  // 8. centres and route sweep
  for (const id of ['study', 'library', 'problems', 'exam', 'progress']) {
    m = await go('#/centre/' + id);
    ok(m.querySelectorAll('.centre-tools a').length >= 2 && doc.querySelector('.nav a.on'), 'centre ' + id);
  }
  const navLinks = [...doc.querySelectorAll('#side a[href^="#/"]')].map(a => a.getAttribute('href'));
  for (const r of navLinks) {
    m = await go(r);
    const txt = m.textContent;
    ok(!/Page not found|Something went wrong|\bundefined\b|\bNaN\b/.test(txt) && txt.length > 80, 'route ' + r);
  }
  ok(errors.length === 0, 'JS errors: ' + errors.slice(0, 5).join(' | '));
  console.log('progress before test (DB.5):', before === 'null' ? 'none' : 'existing');
  // Phase 5 (P2-03): Data Converters and Logic Families chapter, its lab, and the Syllabus page no longer listing those gaps
  m = await go('#/learn/cs-dl-converters?t=0');
  ok(/Data Converters/.test(m.textContent) && tabs().includes('Visualize') && tabs().includes('Solved examples'), 'converters chapter renders with tabs: ' + tabs().join('|'));
  m = await go('#/learn/cs-dl-converters?view=visual');
  ok(m.querySelectorAll('svg').length >= 4 && /D\/A and A\/D converter calculator/.test(m.textContent), 'converters visualize shows diagrams and its lab');
  const dlSub = Object.values(BEA.cat.subjects).find(s => s.code === 'DL');
  ok(dlSub && dlSub.chapters[dlSub.chapters.length - 1].id === 'cs-dl-converters', 'converters chapter sits at the end of Digital Logic');
  m = await go('#/labs/converter');
  ok(/V_out = 6.25 V/.test(m.textContent) && /1010/.test(m.textContent) && /255 clocks|15 clocks/.test(m.textContent), 'converter lab computes the default sample');
  m = await go('#/syllabus?exam=STET');
  await sleep(400);
  ok(!/A\/D and D\/A conversion \(resolution/.test(m.textContent), 'syllabus page no longer lists the converters gap');

  // Phase 5 (P2-03): ALU Design and Microcontrollers chapter (STET unit 2 gaps), its lab and the Syllabus page
  m = await go('#/learn/cs-coa-alu-mcu?t=0');
  ok(/ALU Design and Microcontrollers/.test(m.textContent) && tabs().includes('Visualize') && tabs().includes('Solved examples'), 'ALU chapter renders with tabs: ' + tabs().join('|'));
  m = await go('#/learn/cs-coa-alu-mcu?view=visual');
  ok(m.querySelectorAll('svg').length >= 4 && /ALU and 8051 calculator/.test(m.textContent), 'ALU visualize shows diagrams and its lab');
  const coaSub = Object.values(BEA.cat.subjects).find(s => s.code === 'COA');
  ok(coaSub && coaSub.chapters[coaSub.chapters.length - 1].id === 'cs-coa-alu-mcu', 'ALU chapter sits at the end of Computer Organisation');
  m = await go('#/labs/alu');
  ok(/F = 0011/.test(m.textContent) && /FC18H/.test(m.textContent) && /TH1 = 253 = FDH/.test(m.textContent), 'ALU lab computes the default sample');
  m = await go('#/syllabus?exam=STET');
  await sleep(400);
  ok(!/Microcontrollers \(8051 overview/.test(m.textContent) && !/ALU design \(arithmetic/.test(m.textContent), 'syllabus page no longer lists the ALU and microcontroller gaps');

  // Phase 5 (P2-03): Protection, Security and Recovery chapter (STET unit 5 gap), its lab and the Syllabus page
  m = await go('#/learn/cs-os-protection?t=0');
  ok(/Protection, Security and Recovery/.test(m.textContent) && tabs().includes('Visualize') && tabs().includes('Solved examples'), 'protection chapter renders with tabs: ' + tabs().join('|'));
  m = await go('#/learn/cs-os-protection?view=visual');
  ok(m.querySelectorAll('svg').length >= 5 && /Protection and security calculator/.test(m.textContent), 'protection visualize shows diagrams and its lab');
  const osSub = Object.values(BEA.cat.subjects).find(s => s.code === 'OS');
  ok(osSub && osSub.chapters[osSub.chapters.length - 1].id === 'cs-os-protection', 'protection chapter sits at the end of Operating Systems');
  m = await go('#/labs/protection');
  ok(/rwxr-xr--/.test(m.textContent) && /644/.test(m.textContent) && /denied/.test(m.textContent) && /456,976|4,56,976/.test(m.textContent), 'protection lab computes the default sample');
  m = await go('#/syllabus?exam=STET');
  await sleep(400);
  ok(!/OS protection \(domains, access matrix/.test(m.textContent), 'syllabus page no longer lists the OS protection gap');

  // Phase 5 (P2-03): Internet of Things chapter (STET unit 12 gap), its lab and the Syllabus page
  m = await go('#/learn/cs-iot?t=0');
  ok(/Internet of Things: Architecture/.test(m.textContent) && tabs().includes('Visualize') && tabs().includes('Solved examples'), 'IoT chapter renders with tabs: ' + tabs().join('|'));
  m = await go('#/learn/cs-iot?view=visual');
  ok(m.querySelectorAll('svg').length >= 4 && /IoT design calculator/.test(m.textContent), 'IoT visualize shows diagrams and its lab');
  const emgSub = Object.values(BEA.cat.subjects).find(s => s.code === 'EMG');
  const emgIds = emgSub ? emgSub.chapters.map(c => c.id) : [];
  ok(emgIds.indexOf('cs-iot') === emgIds.indexOf('EMG.2') + 1, 'IoT chapter sits right after EMG.2 (Cloud, data and IoT): ' + emgIds.join(','));
  m = await go('#/labs/iot');
  ok(/7,20,000|720,000/.test(m.textContent) && /36(\.00)? MB/.test(m.textContent) && /20 packets/.test(m.textContent) && /5\.27 years/.test(m.textContent), 'IoT lab computes the default sample');
  m = await go('#/syllabus?exam=STET');
  await sleep(400);
  ok(!/IoT architecture layers/.test(m.textContent), 'syllabus page no longer lists the IoT gaps');

  // Phase 5 (P2-03): AI chapter (STET unit 13 gaps), its lab and the Syllabus page
  m = await go('#/learn/cs-ai-search?t=0');
  ok(/Artificial Intelligence: Search, Game Playing/.test(m.textContent) && tabs().includes('Visualize') && tabs().includes('Solved examples'), 'AI chapter renders with tabs: ' + tabs().join('|'));
  m = await go('#/learn/cs-ai-search?view=visual');
  ok(m.querySelectorAll('svg').length >= 5 && /AI search, game-tree and Bayes lab/.test(m.textContent), 'AI visualize shows diagrams and its lab');
  const emgIds2 = Object.values(BEA.cat.subjects).find(s => s.code === 'EMG').chapters.map(c => c.id);
  ok(emgIds2.indexOf('cs-ai-search') === emgIds2.indexOf('EMG.1') + 1, 'AI chapter sits right after EMG.1: ' + emgIds2.join(','));
  m = await go('#/labs/ai-search');
  ok(/S, A, C, G/.test(m.textContent) && /cost 4/.test(m.textContent) && /2 pruned/.test(m.textContent) && /10\.2 %/.test(m.textContent), 'AI lab computes the default sample');
  m = await go('#/syllabus?exam=STET');
  await sleep(400);
  ok(!/Knowledge representation \(semantic nets/.test(m.textContent), 'syllabus page no longer lists the AI gaps');

  // Phase 5 (P2-03): E-Commerce chapter (STET unit 14, missing until now), its lab and the Syllabus page
  m = await go('#/learn/cs-ecommerce?t=0');
  ok(/Fundamentals of E-Commerce: Framework/.test(m.textContent) && tabs().includes('Visualize') && tabs().includes('Solved examples'), 'E-Commerce chapter renders with tabs: ' + tabs().join('|'));
  m = await go('#/learn/cs-ecommerce?view=visual');
  ok(m.querySelectorAll('svg').length >= 6 && /E-commerce calculator lab/.test(m.textContent), 'E-Commerce visualize shows diagrams and its lab');
  const webIds = Object.values(BEA.cat.subjects).find(s => s.code === 'WEB').chapters.map(c => c.id);
  ok(webIds.indexOf('cs-ecommerce') === webIds.indexOf('WEB.3') + 2 && webIds.indexOf('cs-web-server-tools') === webIds.indexOf('WEB.3') + 1, 'E-Commerce chapter follows WEB.3 and the web tools chapter: ' + webIds.join(','));
  m = await go('#/labs/ecommerce');
  ok(/1\.5 %/.test(m.textContent) && /1,949\.26/.test(m.textContent) && /= m ✓/.test(m.textContent) && /1\.25/.test(m.textContent) && /8 cuboids/.test(m.textContent), 'E-commerce lab computes the default sample');
  m = await go('#/syllabus?exam=STET');
  await sleep(400);
  ok(!/No E-Commerce chapter/.test(m.textContent), 'syllabus page no longer lists the E-Commerce gap');

  // Phase 5 (P2-03): Multimedia chapter (STET unit 15 gaps: audio, text, animation, video, project design, tools), its lab and the Syllabus page
  m = await go('#/learn/cs-multimedia?t=0');
  ok(/Multimedia: Text, Audio, Images/.test(m.textContent) && tabs().includes('Visualize') && tabs().includes('Solved examples'), 'Multimedia chapter renders with tabs: ' + tabs().join('|'));
  m = await go('#/learn/cs-multimedia?view=visual');
  ok(m.querySelectorAll('svg').length >= 5 && /Multimedia size calculator/.test(m.textContent), 'Multimedia visualize shows diagrams and its lab');
  const mmEmgIds = Object.values(BEA.cat.subjects).find(s => s.code === 'EMG').chapters.map(c => c.id);
  ok(mmEmgIds.indexOf('cs-multimedia') === mmEmgIds.indexOf('EMG.3') + 1, 'Multimedia chapter sits right after EMG.3: ' + mmEmgIds.join(','));
  m = await go('#/labs/multimedia');
  ok(/1411\.2 kbit\/s/.test(m.textContent) && /3,000 Hz/.test(m.textContent) && /1244\.16 Mbit\/s/.test(m.textContent) && /12W1B12W3B/.test(m.textContent) && /20, 30, 40, 50, 60, 70, 80/.test(m.textContent), 'Multimedia lab computes the default sample');
  m = await go('#/syllabus?exam=STET');
  await sleep(400);
  ok(!/Multimedia project design and authoring tools/.test(m.textContent), 'syllabus page no longer lists the Multimedia gaps');

  // Phase 5 (P2-03): Theory of Computation extras (STET unit 11 gaps: CFG normal forms, recursive vs RE, halting problem), its lab and the Syllabus page
  m = await go('#/learn/cs-toc-cfg-tm?t=0');
  ok(/Grammars, Normal Forms, Pushdown Automata/.test(m.textContent) && tabs().includes('Visualize') && tabs().includes('Solved examples'), 'TOC chapter renders with tabs: ' + tabs().join('|'));
  m = await go('#/learn/cs-toc-cfg-tm?view=visual');
  ok(m.querySelectorAll('svg').length >= 5 && /Grammar, PDA and Turing machine lab/.test(m.textContent), 'TOC visualize shows diagrams and its lab');
  const tocIds = Object.values(BEA.cat.subjects).find(s => s.code === 'TOC').chapters.map(c => c.id);
  ok(tocIds.indexOf('cs-toc-cfg-tm') === tocIds.indexOf('TOC.2') + 1, 'TOC chapter sits right after TOC.2: ' + tocIds.join(','));
  m = await go('#/labs/toc');
  ok(/Chomsky normal form:\s*yes/.test(m.textContent) && /Top cell \{A, C, S\}: accepted/.test(m.textContent) && /\(qf, ε, Z\)/.test(m.textContent) && /1\[qa\]100/.test(m.textContent) && /Match/.test(m.textContent), 'TOC lab computes the default sample');
  m = await go('#/syllabus?exam=STET');
  await sleep(400);
  ok(!/more than an idea|Normal forms of CFG \(Chomsky and Greibach\)/.test(m.textContent), 'syllabus page no longer lists the TOC gaps');

  // Phase 5 (P2-03): server-side web tools (STET unit 10 gaps: Node.js, Git, PHP with MySQL, sessions, XML DOM), its lab and the Syllabus page
  m = await go('#/learn/cs-web-server-tools?t=0');
  ok(/Server-Side Web Development: Forms, Node\.js/.test(m.textContent) && tabs().includes('Visualize') && tabs().includes('Solved examples'), 'Web tools chapter renders with tabs: ' + tabs().join('|'));
  m = await go('#/learn/cs-web-server-tools?view=visual');
  ok(m.querySelectorAll('svg').length >= 6 && /Web tools calculator/.test(m.textContent), 'Web tools visualize shows diagrams and its lab');
  m = await go('#/learn/cs-web-server-tools?t=10');
  ok(m.querySelectorAll('pre code, .code').length >= 1 && /bind_param/.test(m.textContent), 'Web tools PHP topic shows its code blocks');
  m = await go('#/labs/webtools');
  ok(/POST \/login\.php HTTP\/1\.1/.test(m.textContent) && /Content-Length: 23/.test(m.textContent) && /allowed/.test(m.textContent) && /merge commit C4 \(parents C3, C2\)/.test(m.textContent) && /LIMIT 10 OFFSET 40/.test(m.textContent) && /01:30:00/.test(m.textContent) && /Python &amp; You|Python & You/.test(m.textContent), 'Web tools lab computes the default sample');
  m = await go('#/syllabus?exam=STET');
  await sleep(400);
  ok(!/Node\.js beyond a one-line overview|Sessions and cookies, GET vs POST form handling/.test(m.textContent), 'syllabus page no longer lists the web tools gaps');

  // Phase 5 (P5-01): CN.4 network layer is now a full chapter (same id), with the subnet lab and the new network layer planner
  m = await go('#/learn/CN.4?t=0');
  ok(/The Network Layer: IPv4 Addressing, Subnetting/.test(m.textContent) && tabs().includes('Visualize') && tabs().includes('Solved examples'), 'CN.4 renders as a full chapter with tabs: ' + tabs().join('|'));
  m = await go('#/learn/CN.4?view=visual');
  ok(m.querySelectorAll('svg').length >= 7 && /Network layer planner/.test(m.textContent) && /Subnetting & CIDR calculator|Subnetting &amp; CIDR calculator/.test(m.textContent), 'CN.4 visualize shows diagrams and both labs');
  m = await go('#/learn/CN.4?t=5');
  ok(/192\.168\.1\.191/.test(m.textContent) && /172\.20\.79\.255/.test(m.textContent), 'CN.4 host-range topic shows its worked answers');
  m = await go('#/labs/iproute');
  ok(/192\.168\.10\.224/.test(m.textContent) && /192\.168\.1\.228\/30/.test(m.textContent) && /172\.16\.12\.0\/22/.test(m.textContent) && /2001:db8::ff00:42:8329/.test(m.textContent) && /Send to R3/.test(m.textContent.replace(/\s+/g, ' ')) && /A: 2 \+ 0|B: 2 \+ 1 = 3/.test(m.textContent), 'Network layer planner computes the default sample');
  const cnIds = Object.values(BEA.cat.subjects).find(s => s.code === 'CN').chapters.map(c => c.id);
  ok(cnIds.filter(id => id === 'CN.4').length === 1 && !cnIds.includes('cs-cn-network-layer'), 'CN.4 is upgraded in place, not added twice: ' + cnIds.join(','));

  // Phase 5 (P5-01): DL.1 number systems is now a full chapter (same id), with the converter, complements and IEEE 754 labs
  m = await go('#/learn/DL.1?t=0');
  ok(/Number Systems: Conversions, Binary Arithmetic/.test(m.textContent) && tabs().includes('Visualize') && tabs().includes('Solved examples'), 'DL.1 renders as a full chapter with tabs: ' + tabs().join('|'));
  m = await go('#/learn/DL.1?view=visual');
  ok(m.querySelectorAll('svg').length >= 5 && /Binary arithmetic and IEEE 754 lab/.test(m.textContent) && /Number system converter/.test(m.textContent), 'DL.1 visualize shows diagrams and the three labs');
  m = await go('#/learn/DL.1?t=10');
  ok(/C15A0000/.test(m.textContent) && /42AA4000/.test(m.textContent), 'DL.1 IEEE 754 topic shows its worked answers');
  m = await go('#/labs/ieee754');
  ok(/1010 − 0111 = 0011/.test(m.textContent) && /Check in decimal: 10 − 7 = 3/.test(m.textContent), 'IEEE 754 lab computes the default sample: ' + m.textContent.replace(/\s+/g, ' ').slice(0, 300));
  { const btns = [...m.querySelectorAll('[data-sample]')], outs = []; for (const b of btns) { b.click(); await sleep(30); const o = m.querySelector('.out'); outs.push(o.querySelector('.err') ? 'ERR ' + o.textContent.slice(0, 80) : o.textContent.replace(/\s+/g, ' ')); }
    ok(btns.length === 9 && !outs.some(o => o.startsWith('ERR')) && /Overflow/.test(outs[3]) && /1000001/.test(outs[4]) && /quotient 101/.test(outs[5]) && /C15A0000/.test(outs[6]) && /3DCCCCCD/.test(outs[7]) && /Not exact/.test(outs[7]) && /−13\.625/.test(outs[8]), 'IEEE 754 lab: all 9 samples compute: ' + btns.length + ' ' + outs.map(o => o.slice(0, 160)).join(' || ')); }
  const dlIds = Object.values(BEA.cat.subjects).find(s => s.code === 'DL').chapters.map(c => c.id);
  ok(dlIds.filter(id => id === 'DL.1').length === 1 && !dlIds.includes('cs-dl-number-systems'), 'DL.1 is upgraded in place, not added twice: ' + dlIds.join(','));

  // Phase 5 (P5-01): DL.3 logic gates and Boolean algebra is now a full chapter (same id), with the K-map lab and the new Boolean expression lab
  m = await go('#/learn/DL.3?t=0');
  ok(/Logic Gates and Boolean Algebra: Laws, De Morgan/.test(m.textContent) && tabs().includes('Visualize') && tabs().includes('Solved examples'), 'DL.3 renders as a full chapter with tabs: ' + tabs().join('|'));
  m = await go('#/learn/DL.3?view=visual');
  ok(m.querySelectorAll('svg').length >= 5 && /Boolean expression lab/.test(m.textContent) && /K-map/.test(m.textContent), 'DL.3 visualize shows diagrams and both labs');
  m = await go('#/learn/DL.3?t=7');
  ok(/B′C′ \+ B′D′ \+ A′C′D/.test(m.textContent) && /A′C′ \+ BC/.test(m.textContent), 'DL.3 K-map topic shows its worked answers');
  m = await go('#/labs/boolean');
  ok(/Σm\(1, 3, 4, 5, 7\)/.test(m.textContent) && /\(A \+ C\)\(B' \+ C\)/.test(m.textContent), 'Boolean expression lab computes the default sample: ' + m.textContent.replace(/\s+/g, ' ').slice(0, 200));
  { const btns = [...m.querySelectorAll('[data-sample]')], outs = []; for (const b of btns) { b.click(); await sleep(30); const o = m.querySelector('.out'); outs.push(o.querySelector('.err') ? 'ERR ' + o.textContent.slice(0, 80) : o.textContent.replace(/\s+/g, ' ')); }
    ok(btns.length === 6 && !outs.some(o => o.startsWith('ERR')) && /Yes\. F and G/.test(outs[1]) && /No\. They differ in 2 row/.test(outs[2]) && /Yes\. F and G/.test(outs[3]) && /Σm\(1, 2, 4, 7\)/.test(outs[4]) && /B \+ AC|AC \+ B/.test(outs[5]), 'Boolean expression lab: all 6 samples compute: ' + outs.map(o => o.slice(0, 120)).join(' || ')); }
  const dl3Ids = Object.values(BEA.cat.subjects).find(s => s.code === 'DL').chapters.map(c => c.id);
  ok(dl3Ids.filter(id => id === 'DL.3').length === 1 && !dl3Ids.includes('cs-dl-boolean-algebra'), 'DL.3 is upgraded in place, not added twice: ' + dl3Ids.join(','));

  // Phase 5 (P5-01): DL.4 combinational circuits is now a full chapter (same id), with the new combinational circuits lab and the ALU lab
  m = await go('#/learn/DL.4?t=0');
  ok(/Combinational Circuits: Adders, Subtractors, MUX/.test(m.textContent) && tabs().includes('Visualize') && tabs().includes('Solved examples'), 'DL.4 renders as a full chapter with tabs: ' + tabs().join('|'));
  m = await go('#/learn/DL.4?view=visual');
  ok(m.querySelectorAll('svg').length >= 6 && /Combinational circuits lab/.test(m.textContent) && /ALU/.test(m.textContent), 'DL.4 visualize shows diagrams and both labs');
  m = await go('#/learn/DL.4?t=6');
  ok(/I0 = C, I1 = C, I2 = C, I3 = C′/.test(m.textContent) && /5 MUXes/.test(m.textContent), 'DL.4 MUX topic shows its worked answers');
  m = await go('#/labs/combo');
  ok(/1 0001/.test(m.textContent) && /Carry out/.test(m.textContent), 'Combinational circuits lab computes the default sample: ' + m.textContent.replace(/\s+/g, ' ').slice(0, 200));
  { const btns = [...m.querySelectorAll('[data-sample]')], outs = []; for (const b of btns) { b.click(); await sleep(30); const o = m.querySelector('.out'); outs.push(o.querySelector('.err') ? 'ERR ' + o.textContent.slice(0, 80) : o.textContent.replace(/\s+/g, ' ')); }
    ok(btns.length === 10 && !outs.some(o => o.startsWith('ERR')) && /0001 0010 0101/.test(outs[1]) && /I3\s*C′/.test(outs[2]) && /D5/.test(outs[3]) && /101/.test(outs[4]) && /A > B/.test(outs[5]) && /1110/.test(outs[6]) && /1000 1100/.test(outs[7]) && /a, b, d, e, g/.test(outs[8]) && /Parity bit to send: 0/.test(outs[9]), 'Combinational circuits lab: all 10 samples compute: ' + outs.map(o => o.slice(0, 120)).join(' || ')); }
  const dl4Ids = Object.values(BEA.cat.subjects).find(s => s.code === 'DL').chapters.map(c => c.id);
  ok(dl4Ids.filter(id => id === 'DL.4').length === 1 && !dl4Ids.includes('cs-dl-combinational'), 'DL.4 is upgraded in place, not added twice: ' + dl4Ids.join(','));

  // Phase 5 (P5-01): OS.3 synchronization and deadlock is now a full chapter (same id), with the new synchronization lab and the Banker's lab
  m = await go('#/learn/OS.3?t=0');
  ok(/Process Synchronization and Deadlock/.test(m.textContent) && tabs().includes('Visualize') && tabs().includes('Solved examples'), 'OS.3 renders as a full chapter with tabs: ' + tabs().join('|'));
  m = await go('#/learn/OS.3?view=visual');
  ok(m.querySelectorAll('svg').length >= 6 && /Synchronization and deadlock lab/.test(m.textContent) && /Banker/.test(m.textContent), 'OS.3 visualize shows diagrams and both labs');
  m = await go('#/learn/OS.3?t=3');
  ok(/S = −2; 2 processes are blocked/.test(m.textContent) && /Initial value 7/.test(m.textContent), 'OS.3 semaphore topic shows its worked answers');
  m = await go('#/learn/OS.3?t=10');
  ok(/⟨P1, P3, P4, P0, P2⟩/.test(m.textContent) && /Unsafe/.test(m.textContent), 'OS.3 Banker topic shows the safe sequence and the unsafe example');
  m = await go('#/labs/sync');
  ok(/Possible final values: 4, 5, 6/.test(m.textContent), 'Synchronization lab computes the default sample: ' + m.textContent.replace(/\s+/g, ' ').slice(0, 200));
  { const btns = [...m.querySelectorAll('[data-sample]')], outs = []; for (const b of btns) { b.click(); await sleep(30); const o = m.querySelector('.out'); outs.push(o.querySelector('.err') ? 'ERR ' + o.textContent.slice(0, 80) : o.textContent.replace(/\s+/g, ' ')); }
    ok(btns.length === 8 && !outs.some(o => o.startsWith('ERR')) && /4, 5, 6/.test(outs[0]) && /Final value: 8/.test(outs[1]) && /Blocked at the end:\s*2/.test(outs[2]) && /Cycle found/.test(outs[3]) && /No cycle/.test(outs[4]) && /No deadlock/.test(outs[5]) && /Deadlock: P1, P2, P3, P4/.test(outs[6]) && /Minimum units: 7/.test(outs[7]), 'Synchronization lab: all 8 samples compute: ' + outs.map(o => o.slice(0, 120)).join(' || ')); }
  const os3Ids = Object.values(BEA.cat.subjects).find(s => s.code === 'OS').chapters.map(c => c.id);
  ok(os3Ids.filter(id => id === 'OS.3').length === 1 && !os3Ids.includes('cs-os-synchronization-deadlock'), 'OS.3 is upgraded in place, not added twice: ' + os3Ids.join(','));

  // Phase 5 (P5-01): OS.4 memory management is now a full chapter (same id), with the new memory lab and the page-replacement simulator
  m = await go('#/learn/OS.4?t=0');
  ok(/Memory Management and Virtual Memory/.test(m.textContent) && tabs().includes('Visualize') && tabs().includes('Solved examples'), 'OS.4 renders as a full chapter with tabs: ' + tabs().join('|'));
  m = await go('#/learn/OS.4?view=visual');
  ok(m.querySelectorAll('svg').length >= 7 && /Memory management lab/.test(m.textContent) && /Page replacement/.test(m.textContent), 'OS.4 visualize shows diagrams and both labs');
  m = await go('#/learn/OS.4?t=4');
  ok(/5 × 1024 \+ 452 = 5120 \+ 452 = 5572/.test(m.textContent) && /page fault/i.test(m.textContent), 'OS.4 paging topic shows its worked translations');
  m = await go('#/learn/OS.4?t=10');
  ok(/15 page faults/.test(m.textContent) && /12 page faults/.test(m.textContent) && /9 page faults/.test(m.textContent), 'OS.4 replacement topic shows FIFO 15, LRU 12 and OPT 9');
  m = await go('#/labs/memory');
  ok(/Every request placed by:\s*best fit/.test(m.textContent), 'Memory lab computes the default sample: ' + m.textContent.replace(/\s+/g, ' ').slice(0, 200));
  { const btns = [...m.querySelectorAll('[data-sample]')], outs = []; for (const b of btns) { b.click(); await sleep(30); const o = m.querySelector('.out'); outs.push(o.querySelector('.err') ? 'ERR ' + o.textContent.slice(0, 80) : o.textContent.replace(/\s+/g, ' ')); }
    ok(btns.length === 9 && !outs.some(o => o.startsWith('ERR')) && /best fit/.test(outs[0]) && /best fit/.test(outs[1]) && /Physical address 5572/.test(outs[2]) && /page fault/.test(outs[3]) && /20-bit page number/.test(outs[4]) && /EAT = 140 ns/.test(outs[5]) && /EAT = 8199\.8 ns/.test(outs[6]) && /Trap/.test(outs[7]) && /\{1, 2, 5, 6, 7\}/.test(outs[8]), 'Memory lab: all 9 samples compute: ' + outs.map(o => o.slice(0, 120)).join(' || ')); }
  const os4Ids = Object.values(BEA.cat.subjects).find(s => s.code === 'OS').chapters.map(c => c.id);
  ok(os4Ids.filter(id => id === 'OS.4').length === 1 && !os4Ids.includes('cs-os-memory-management'), 'OS.4 is upgraded in place, not added twice: ' + os4Ids.join(','));


  // Phase 5 (P5-01): CN.3 data link layer is now a full chapter (same id), with the new data link lab and the CRC and Hamming labs
  m = await go('#/learn/CN.3?t=0');
  ok(/The Data Link Layer: Framing, Error Detection/.test(m.textContent) && tabs().includes('Visualize') && tabs().includes('Solved examples'), 'CN.3 renders as a full chapter with tabs: ' + tabs().join('|'));
  m = await go('#/learn/CN.3?view=visual');
  ok(m.querySelectorAll('svg').length >= 7 && /Data link layer lab/.test(m.textContent) && /CRC calculator/.test(m.textContent), 'CN.3 visualize shows diagrams and the labs');
  m = await go('#/learn/CN.3?t=5');
  ok(/11010110111110/.test(m.textContent) && /remainder 1110/i.test(m.textContent), 'CN.3 CRC topic shows the transmitted frame');
  m = await go('#/learn/CN.3?t=10');
  ok(/About 135 frames per second/.test(m.textContent) && /36\.8 percent/.test(m.textContent), 'CN.3 ALOHA topic shows its worked answers');
  m = await go('#/labs/datalink');
  ok(/Sent: 011011111011111011111010010/.test(m.textContent), 'Data link lab computes the default sample: ' + m.textContent.replace(/\s+/g, ' ').slice(0, 200));
  { const btns = [...m.querySelectorAll('[data-sample]')], outs = []; for (const b of btns) { b.click(); await sleep(30); const o = m.querySelector('.out'); outs.push(o.querySelector('.err') ? 'ERR ' + o.textContent.slice(0, 80) : o.textContent.replace(/\s+/g, ' ')); }
    ok(btns.length === 13 && !outs.some(o => o.startsWith('ERR')) && /Sent: 011011111011111011111010010/.test(outs[0]) && /Data: 011011111111111111110010/.test(outs[1]) && /FLAG A ESC FLAG B ESC ESC C FLAG/.test(outs[2]) && /dmin = 3: detects 2, corrects 1/.test(outs[3]) && /Parity row 01010101/.test(outs[4]) && /row 2, column 4/.test(outs[5]) && /Checksum 01110000/.test(outs[6]) && /11111111/.test(outs[7]) && /10011/.test(outs[8]) && /Efficiency 3\.22/.test(outs[9]) && /8 sequence numbers/.test(outs[10]) && /135 frames per second/.test(outs[11]) && /Minimum frame 250 bits/.test(outs[12]) && /0 to 7/.test(outs[12]), 'Data link lab: all 13 samples compute: ' + outs.map(o => o.slice(0, 120)).join(' || ')); }
  const cn3Ids = Object.values(BEA.cat.subjects).find(s => s.code === 'CN').chapters.map(c => c.id);
  ok(cn3Ids.filter(id => id === 'CN.3').length === 1 && !cn3Ids.includes('cs-cn-data-link-layer'), 'CN.3 is upgraded in place, not added twice: ' + cn3Ids.join(','));

  m = await go('#/learn/COA.3?t=6');
  ok(/20 ns and 19 ns/.test(m.textContent) && /Penalty 34; AMAT 2\.7 cycles/.test(m.textContent), 'COA.3 access-time topic shows its worked answers');
  m = await go('#/learn/COA.3?t=8');
  ok(/Line 34, tag 3, offset 11/.test(m.textContent) && /73,728 bits/.test(m.textContent), 'COA.3 direct-mapping topic shows its worked answers');
  m = await go('#/labs/memorg');
  ok(/16\s*address lines,\s*8\s*data lines/.test(m.textContent), 'Memory organization lab computes the default sample: ' + m.textContent.replace(/\s+/g, ' ').slice(0, 200));
  { const btns = [...m.querySelectorAll('[data-sample]')], outs = []; for (const b of btns) { b.click(); await sleep(30); const o = m.querySelector('.out'); outs.push(o.querySelector('.err') ? 'ERR ' + o.textContent.slice(0, 80) : o.textContent.replace(/\s+/g, ' ')); }
    ok(btns.length === 15 && !outs.some(o => o.startsWith('ERR')) && /16 address lines/.test(outs[0]) && /16 chips: 16 rows of 1/.test(outs[1]) && /4 × 16/.test(outs[1]) && /8 chips: 4 rows of 2/.test(outs[2]) && /13\s*1\s*3/.test(outs[3]) && /37\s*2\s*5/.test(outs[4]) && /Hierarchical 20, simultaneous 19/.test(outs[5]) && /h = 0\.9 \(hierarchical\)/.test(outs[6]) && /Miss penalty 80, AMAT 5/.test(outs[7]) && /AMAT 2\.5/.test(outs[8]) && /Line 34, tag 3, offset 11/.test(outs[9]) && /Set 30, tag 1, offset 8/.test(outs[10]) && /1 hit, 4 misses/.test(outs[11]) && /3 hits, 9 misses/.test(outs[12]) && /Write-through 36, write-back 23/.test(outs[13]) && /0\.002523077/.test(outs[14]), 'Memory organization lab: all 15 samples compute: ' + outs.map(o => o.slice(0, 120)).join(' || ')); }
  const coa3Ids = Object.values(BEA.cat.subjects).find(s => s.code === 'COA').chapters.map(c => c.id);
  ok(coa3Ids.filter(id => id === 'COA.3').length === 1 && !coa3Ids.includes('cs-coa-memory-organization'), 'COA.3 is upgraded in place, not added twice: ' + coa3Ids.join(','));

  m = await go('#/learn/COA.5?t=1');
  ok(/1030 ns and 4000 ns/.test(m.textContent) && /14 cycles; S ≈ 3\.57/.test(m.textContent), 'COA.5 pipeline-timing topic shows its worked answers');
  m = await go('#/learn/COA.5?t=12');
  ok(/12345H/.test(m.textContent) && /00000H/.test(m.textContent), 'COA.5 8086 topic shows its worked answers');
  m = await go('#/labs/pipeline');
  ok(/Speed-up 3\.8834951/.test(m.textContent), 'Pipelining lab computes the default sample: ' + m.textContent.replace(/\s+/g, ' ').slice(0, 200));
  { const btns = [...m.querySelectorAll('[data-sample]')], outs = []; for (const b of btns) { b.click(); await sleep(30); const o = m.querySelector('.out'); outs.push(o.querySelector('.err') ? 'ERR ' + o.textContent.slice(0, 80) : o.textContent.replace(/\s+/g, ' ')); }
    ok(btns.length === 15 && !outs.some(o => o.startsWith('ERR')) && /pipelined 1030 vs 4000/.test(outs[0]) && /Speed-up 3\.5714286/.test(outs[1]) && /pipelined 927 vs 2600/.test(outs[2]) && /Speed-up 3\.9840637/.test(outs[3]) && /8 cycles/.test(outs[4]) && /18 cycles, time 36/.test(outs[5]) && /CPI 1\.6, speed-up 3\.125/.test(outs[6]) && /CPI 1\.325/.test(outs[7]) && /CPI 1\.36/.test(outs[8]) && /2 RAW, 2 WAR, 1 WAW/.test(outs[9]) && /2 RAW/.test(outs[10]) && /Speed-up 5\.2631579/.test(outs[11]) && /f = 0\.88888889/.test(outs[12]) && /Physical address 12345H/.test(outs[13]) && /4 ms, 250 MIPS/.test(outs[14]), 'Pipelining lab: all 15 samples compute: ' + outs.map(o => o.slice(0, 120)).join(' || ')); }
  const coa5Ids = Object.values(BEA.cat.subjects).find(s => s.code === 'COA').chapters.map(c => c.id);
  ok(coa5Ids.filter(id => id === 'COA.5').length === 1 && !coa5Ids.includes('cs-coa-pipelining-parallel'), 'COA.5 is upgraded in place, not added twice: ' + coa5Ids.join(','));

  m = await go('#/learn/ALG.1?t=1');
  ok(/55; Θ\(n²\)/.test(m.textContent) && /32 calls; Θ\(n log n\)/.test(m.textContent), 'ALG.1 loop-counting topic shows its worked answers');
  m = await go('#/learn/ALG.1?t=9');
  ok(/Θ\(n\^2\.807\) and Θ\(n\^1\.585\)/.test(m.textContent) && /Θ\(n log² n\) by the extended form/.test(m.textContent), 'ALG.1 Master theorem topic shows its worked answers');
  m = await go('#/labs/complexity');
  ok(/runs 5 times/.test(m.textContent), 'Complexity lab computes the default sample: ' + m.textContent.replace(/\s+/g, ' ').slice(0, 200));
  { const btns = [...m.querySelectorAll('[data-sample]')], outs = []; for (const b of btns) { b.click(); await sleep(30); const o = m.querySelector('.out'); outs.push(o.querySelector('.err') ? 'ERR ' + o.textContent.slice(0, 80) : o.textContent.replace(/\s+/g, ' ')); }
    ok(btns.length === 17 && !outs.some(o => o.startsWith('ERR')) && /runs 5 times/.test(outs[0]) && /runs 55 times/.test(outs[1]) && /runs 32 times/.test(outs[2]) && /log n < sqrt n < n log n < n\^2 < n\^3 < 2\^n < n!/.test(outs[3]) && /f = o\(g\)/.test(outs[4]) && /n₀ = 2/.test(outs[5]) && /n₀ = 5/.test(outs[6]) && /Θ\(n log n\) \(Case 2\)/.test(outs[7]) && /Θ\(n\^2\.807\) \(Case 1\)/.test(outs[8]) && /Θ\(n log\^2 n\) \(Case 2, extended form\)/.test(outs[9]) && /T\(8\) = 960/.test(outs[10]) && /T\(10\) = 1023/.test(outs[11]) && /Largest n = 26/.test(outs[12]) && /0\.19931569 seconds/.test(outs[13]) && /From n = 44/.test(outs[14]) && /Average 50\.5/.test(outs[15]) && /Amortized cost 2\.8235294/.test(outs[16]), 'Complexity lab: all 17 samples compute: ' + outs.map(o => o.slice(0, 120)).join(' || ')); }
  const alg1Ids = Object.values(BEA.cat.subjects).find(s => s.code === 'ALG').chapters.map(c => c.id);
  ok(alg1Ids.filter(id => id === 'ALG.1').length === 1 && !alg1Ids.includes('cs-alg-analysis'), 'ALG.1 is upgraded in place, not added twice: ' + alg1Ids.join(','));
  m = await go('#/learn/ALG.2?t=1');
  ok(/Found at index 6 after 4 comparisons/.test(m.textContent) && /Maximum 4, average 2\.9/.test(m.textContent), 'ALG.2 binary search topic shows its worked answers');
  m = await go('#/learn/ALG.2?t=9');
  ok(/pivot 4 at index 3/.test(m.textContent) && /10 comparisons: Θ\(n²\)/.test(m.textContent), 'ALG.2 quick sort topic shows its worked answers');
  m = await go('#/labs/sort');
  { const btns = [...m.querySelectorAll('[data-sample]')], outs = []; for (const b of btns) { b.click(); await sleep(30); const o = m.querySelector('.out'); outs.push(o.querySelector('.err') ? 'ERR ' + o.textContent.slice(0, 80) : o.textContent.replace(/\s+/g, ' ')); }
    ok(btns.length === 16 && !outs.some(o => o.startsWith('ERR')) && /Comparisons = 9 · swaps = 4/.test(outs[0]) && /Comparisons = 10 · swaps = 3/.test(outs[1]) && /Comparisons = 9 · shifts = 7/.test(outs[2]) && /Comparisons = 19 · moves = 7/.test(outs[3]) && /total comparisons = 14/.test(outs[4]) && /comparisons = 14 · swaps = 7/.test(outs[5]) && /partitions = 5 · comparisons = 27/.test(outs[6]) && /Heap : 10 5 3 4 1/.test(outs[7]) && /from the right\): 0 0 2 2 3 3 3 5/.test(outs[8]) && /2 24 45 66 75 90 170 802/.test(outs[9]) && /Sorted: 0\.12 0\.17 0\.21 0\.23 0\.26 0\.39 0\.68 0\.72 0\.78 0\.94/.test(outs[10]) && /Inversions = 5/.test(outs[11]) && /Found at index 6 after 4 comparisons/.test(outs[12]) && /Found at index 3 after 4 comparisons/.test(outs[13]) && /Found at index 6 after 3 probes/.test(outs[14]) && /Found at index 10 after 6 comparisons in all/.test(outs[15]), 'Sorting and searching lab: all 16 samples compute: ' + outs.map(o => o.slice(0, 120)).join(' || ')); }
  const alg2Ids = Object.values(BEA.cat.subjects).find(s => s.code === 'ALG').chapters.map(c => c.id);
  ok(alg2Ids.filter(id => id === 'ALG.2').length === 1 && !alg2Ids.includes('cs-alg-search-sort'), 'ALG.2 is upgraded in place, not added twice: ' + alg2Ids.join(','));
  m = await go('#/learn/DS.4?t=3');
  ok(/Postorder D E B F G C A; level order A B C D E F G/.test(m.textContent), 'DS.4 traversals topic shows its worked answers');
  m = await go('#/learn/DS.4?t=8');
  ok(/Rotations RR, RR, RL; preorder 30 20 10 25 40 50/.test(m.textContent), 'DS.4 AVL topic shows its worked answers');
  m = await go('#/learn/DS.4?t=13');
  ok(/224 bits \(2\.24 bits per character\)/.test(m.textContent), 'DS.4 Huffman topic shows its worked answers');
  m = await go('#/labs/tree');
  { const btns = [...m.querySelectorAll('[data-sample]')], outs = []; for (const b of btns) { b.click(); await sleep(30); const o = m.querySelector('.out'); outs.push(o.querySelector('.err') ? 'ERR ' + o.textContent.slice(0, 80) : o.textContent.replace(/\s+/g, ' ')); }
    ok(btns.length === 14 && !outs.some(o => o.startsWith('ERR')) && /50 30 20 40 70 60 80/.test(outs[0]) && /RL case/.test(outs[1]) && /30 20 10 25 40 50/.test(outs[1]) && /60 30 20 40 70 80/.test(outs[2]) && /40 30 20 70 60 80/.test(outs[3]) && /D E B F G C A/.test(outs[4]) && /1 2 4 5 3 7 6 8/.test(outs[5]) && /- \* \+ a b c \/ d e/.test(outs[6]) && /value = 12/.test(outs[7]) && /Level 1: \[4\]/.test(outs[8]) && /4 splits/.test(outs[8]) && /Level 1: \[17\]/.test(outs[9]) && /6 splits/.test(outs[9]) && /\[15, 10, 5\]/.test(outs[10]) && /\[3, 7, 9\]/.test(outs[11]) && /Total = 224/.test(outs[12]) && /429/.test(outs[13]) && /2162160/.test(outs[13]), 'Tree lab: all 14 samples compute: ' + outs.map(o => o.slice(0, 120)).join(' || ')); }
  const ds4Ids = Object.values(BEA.cat.subjects).find(s => s.code === 'DS').chapters.map(c => c.id);
  ok(ds4Ids.filter(id => id === 'DS.4').length === 1 && !ds4Ids.includes('cs-ds-trees'), 'DS.4 is upgraded in place, not added twice: ' + ds4Ids.join(','));
  m = await go('#/learn/DS.1?t=3');
  ok(/A\[4\]\[6\] at 4130; last element at 4398/.test(m.textContent), 'DS.1 two-dimensional arrays topic shows its worked answers');
  m = await go('#/learn/DS.1?t=6');
  ok(/Position 149; 298 cells/.test(m.textContent), 'DS.1 special matrices topic shows its worked answers');
  m = await go('#/learn/DS.1?t=7');
  ok(/18 cells; sparsity 75%/.test(m.textContent) && m.querySelector('a[href="#/labs/array"]'), 'DS.1 sparse matrices topic shows its worked answers and links the array lab');
  m = await go('#/labs/array');
  { const btns = [...m.querySelectorAll('[data-sample]')], outs = [], hid = []; for (const b of btns) { b.click(); await sleep(30); const o = m.querySelector('.out'); outs.push(o.querySelector('.err') ? 'ERR ' + o.textContent.slice(0, 80) : o.textContent.replace(/\s+/g, ' ')); hid.push(m.querySelector('[data-m="addr"]').style.display); }
    ok(btns.length === 8 && !outs.some(o => o.startsWith('ERR')) && /= 234/.test(outs[0]) && /= 248/.test(outs[1]) && /= 1264/.test(outs[2]) && /= 2112/.test(outs[3]) && /would be at 2108/.test(outs[3]) && /Final array: 10 15 20 40 50; total shifts 6/.test(outs[4]) && /\(from 1\) ?25/.test(outs[5]) && /\(from 1\) ?149/.test(outs[6]) && /= 18 cells/.test(outs[7]) && /Sparsity 75%/.test(outs[7]) && hid[0] === '' && hid[4] === 'none', 'Array lab: all 8 samples compute and show only their fields: ' + outs.map(o => o.slice(0, 120)).join(' || ')); }
  const ds1Ids = Object.values(BEA.cat.subjects).find(s => s.code === 'DS').chapters.map(c => c.id);
  ok(ds1Ids.filter(id => id === 'DS.1').length === 1 && !ds1Ids.includes('cs-ds-arrays'), 'DS.1 is upgraded in place, not added twice: ' + ds1Ids.join(','));
  m = await go('#/learn/DS.2?t=2');
  ok(/5 → 10 → 20 → 30 → 40 → 50 → 60 after 9 comparisons/.test(m.textContent), 'DS.2 insertion topic shows its worked answers');
  m = await go('#/learn/DS.2?t=5');
  ok(/Loop found; meeting point 8; loop starts at node 4; loop length 7/.test(m.textContent), 'DS.2 pointer-tricks topic shows its worked answers');
  m = await go('#/learn/DS.2?t=9');
  ok(/x³ − 1/.test(m.textContent) && m.querySelector('a[href="#/labs/linkedlist"]'), 'DS.2 applications topic shows its worked answers and links the linked list lab');
  m = await go('#/labs/linkedlist');
  { const btns = [...m.querySelectorAll('[data-sample]')], outs = [], hid = []; for (const b of btns) { b.click(); await sleep(30); const o = m.querySelector('.out'); outs.push(o.querySelector('.err') ? 'ERR ' + o.textContent.slice(0, 80) : o.textContent.replace(/\s+/g, ' ')); hid.push(m.querySelector('[data-m="poly"]').style.display); }
    ok(btns.length === 9 && !outs.some(o => o.startsWith('ERR')) && /Final list: 5 → 10 → 15 → 20 → 40 → 50\. Total moves 12, comparisons 10/.test(outs[0]) && /Final list: 10 ⇄ 30 ⇄ 40\. Total moves 0/.test(outs[1]) && /Total moves 2/.test(outs[2]) && /head = 4/.test(outs[3]) && /9 at node 4/.test(outs[4]) && /4 at node 5/.test(outs[4]) && /8 after 7 steps/.test(outs[5]) && /Survivor: 4/.test(outs[6]) && /3x\^4 \+ 5x\^3 \+ 4x \+ 1/.test(outs[7]) && /x\^3 − 1/.test(outs[8]) && hid[0] === 'none' && hid[7] === '', 'Linked list lab: all 9 samples compute and show only their fields: ' + outs.map(o => o.slice(0, 120)).join(' || ')); }
  const ds2Ids = Object.values(BEA.cat.subjects).find(s => s.code === 'DS').chapters.map(c => c.id);
  ok(ds2Ids.filter(id => id === 'DS.2').length === 1 && !ds2Ids.includes('cs-ds-linked-lists'), 'DS.2 is upgraded in place, not added twice: ' + ds2Ids.join(','));
  m = await go('#/learn/DS.3?t=4');
  ok(/A B C \+ \* D \/ E −/.test(m.textContent) && m.querySelector('a[href="#/labs/stack"]'), 'DS.3 infix-to-postfix topic shows its worked answers and links the stack and queue lab');
  m = await go('#/learn/DS.3?t=7');
  ok(/4 1 3 2 is impossible; 14 of the 24 orders are possible/.test(m.textContent), 'DS.3 stack applications topic shows its worked answers');
  m = await go('#/learn/DS.3?t=9');
  ok(/No overflow; front = 3, rear = 1; the queue holds 40, 50, 60, 70/.test(m.textContent), 'DS.3 circular queue topic shows its worked answers');
  m = await go('#/labs/stack');
  { const btns = [...m.querySelectorAll('[data-sample]')], outs = [], hid = []; for (const b of btns) { b.click(); await sleep(30); const o = m.querySelector('.out'); outs.push(o.querySelector('.err') ? 'ERR ' + o.textContent.slice(0, 80) : o.textContent.replace(/\s+/g, ' ')); hid.push(m.querySelector('[data-m="hanoi"]').style.display); }
    ok(btns.length === 11 && !outs.some(o => o.startsWith('ERR')) && /Postfix: A B C \* \+ D E \/ -/.test(outs[0]) && /Prefix: - \+ A \* B C \/ D E/.test(outs[0]) && /Value = 9/.test(outs[0]) && /Prefix value = 4/.test(outs[0]) && /Postfix: A B \+ C D - E F \^ \^ \*/.test(outs[1]) && /Value = 52/.test(outs[1]) && /Final stack: 10, 20; top = 1\. Popped: 30, 50, 40\. Overflows 1/.test(outs[2]) && /top1 = 2, top2 = 3, free cells 0, overflows 1/.test(outs[3]) && /Balanced\. Deepest stack: 3/.test(outs[4]) && /Impossible\./.test(outs[5]) && /14 of 24/.test(outs[5]) && /40, 50, 60, 70; front = 3, rear = 1, count 4 of 5/.test(outs[6]) && /Deleted: 3, 4; left: 1, 2/.test(outs[7]) && /Served: B, D, E; still waiting: A, C/.test(outs[8]) && /Pushes 8, pops 8 \(16 stack operations\), transfers 2/.test(outs[9]) && /Moves = 2\^3 − 1 = 7/.test(outs[10]) && /2·F\(6\) − 1 = 15/.test(outs[10]) && hid[0] === 'none' && hid[10] === '', 'Stack and queue lab: all 11 samples compute and show only their fields: ' + outs.map(o => o.slice(0, 120)).join(' || ')); }
  const ds3Ids = Object.values(BEA.cat.subjects).find(s => s.code === 'DS').chapters.map(c => c.id);
  ok(ds3Ids.filter(id => id === 'DS.3').length === 1 && !ds3Ids.includes('cs-ds-stacks-queues'), 'DS.3 is upgraded in place, not added twice: ' + ds3Ids.join(','));
  m = await go('#/learn/DB.1?t=0');
  ok(/2,400,000 bytes stored, 600,000 needed, 1,800,000 \(75%\) wasted/.test(m.textContent), 'DB.1 opens the DBMS introduction and ER chapter with its worked answers');
  m = await go('#/learn/DB.2?t=10');
  ok(/6 tables: Employee\(eid, first, last, dob, salary, dno\)/.test(m.textContent) && m.querySelector('a[href="#/labs/er"]'), 'DB.2 ER-to-table topic shows its worked answers and links the ER design lab');
  m = await go('#/labs/er');
  { const btns = [...m.querySelectorAll('[data-sample]')], outs = []; for (const b of btns) { b.click(); await sleep(30); const o = m.querySelector('.out'); outs.push(o.querySelector('.err') ? 'ERR ' + o.textContent.slice(0, 80) : o.textContent.replace(/\s+/g, ' ')); }
    ok(btns.length === 3 && !outs.some(o => o.startsWith('ERR')) && /6 tables/.test(outs[0]) && /Smallest 10, largest 10/.test(outs[0]) && /4 tables, allowed/.test(outs[0]) && /TRUNCATE TABLE result_2026\s*DDL/.test(outs[0]) && /^\s*1 table(?!s)/.test(outs[1]) && /Smallest 5, largest 15/.test(outs[1]) && /not allowed/.test(outs[1]) && /5 tables/.test(outs[2]) && /Impossible/.test(outs[2]) && /supervises_eid/.test(outs[2]), 'ER design lab: 3 samples give tables, pairs, specialisation and SQL groups: ' + outs.map(o => o.slice(0, 60)).join(' || ')); }
  const dbIds = Object.values(BEA.cat.subjects).find(s => s.code === 'DB').chapters.map(c => c.id);
  ok(dbIds.filter(id => id === 'DB.1' || id === 'DB.2').length === 2 && !dbIds.includes('cs-dbms-intro-er'), 'DB.1 and DB.2 are upgraded in place, not added twice: ' + dbIds.join(','));
  m = await go('#/learn/DB.3?t=0');
  ok(/Student 3 and 5; Course 3 and 4; Enrol 2 and 6/.test(m.textContent), 'DB.3 opens the relational model chapter with its worked answers');
  m = await go('#/learn/DB.3?t=8');
  ok(/\{Kunal\}/.test(m.textContent) && m.querySelector('a[href="#/labs/relalg"]'), 'DB.3 query-writing topic shows its worked answers and links the relational algebra lab');
  m = await go('#/labs/relalg');
  { const btns = [...m.querySelectorAll('[data-sample]')], outs = []; for (const b of btns) { b.click(); await sleep(30); const o = m.querySelector('.out'); outs.push(o.querySelector('.err') ? 'ERR ' + o.textContent.slice(0, 80) : o.textContent.replace(/\s+/g, ' ')); }
    ok(btns.length === 3 && !outs.some(o => o.startsWith('ERR') || /Query error/.test(o)) && /degree 1, cardinality 2/.test(outs[0]) && /Super keys: 12 of the 15/.test(outs[0]) && /Rows: from 20 to 20/.test(outs[0]) && /Deleted: 2, 4, 5/.test(outs[0]) && /degree 1, cardinality 2/.test(outs[1]) && /Candidate keys: AB, BC, BD/.test(outs[1]) && /mgr set to NULL for 2, 3/.test(outs[1]) && /degree 2, cardinality 8/.test(outs[2]) && /Super keys: 14 of the 31/.test(outs[2]) && /Rows: from 600 to 600/.test(outs[2]) && /Rejected: employee 5/.test(outs[2]), 'relational algebra lab samples run the query, super-key, bounds and referential-action engines: ' + outs.map(o => o.slice(0, 60)).join(' || ')); }
  const dbIds3 = Object.values(BEA.cat.subjects).find(s => s.code === 'DB').chapters.map(c => c.id);
  ok(dbIds3.includes('DB.3') && !dbIds3.includes('cs-dbms-relational-model'), 'DB.3 is upgraded in place, not added twice');
  m = await go('#/learn/DB.4?t=0');
  ok(/Largest 99999\.99/.test(m.textContent) && /\(Asha, 82\), \(Meena, 91\), \(Neha, 74\)/.test(m.textContent), 'DB.4 opens the SQL chapter with its worked answers');
  m = await go('#/learn/DB.4?t=7');
  ok(/Anil, Priya, Mohan, Geeta/.test(m.textContent) && /NOT IN/.test(m.textContent) && !/&lt;|&gt;/.test(m.textContent), 'DB.4 subquery topic shows the NOT IN trap and its worked answers');
  m = await go('#/learn/DB.4?t=11');
  ok(/Ravi \(EE, 67\), Meena \(CS, 91\), Pooja \(ME, 88\)/.test(m.textContent) && m.querySelector('a[href="#/labs/sql"]'), 'DB.4 query-method topic shows its worked answers and links the SQL lab');
  m = await go('#/labs/sql');
  { const btns = [...m.querySelectorAll('[data-sample]')], outs = []; for (const b of btns) { b.click(); await sleep(30); const o = m.querySelector('.out'); outs.push(o.querySelector('.err') ? 'ERR ' + o.textContent.slice(0, 80) : o.textContent.replace(/\s+/g, ' ')); }
    ok(btns.length === 3 && !outs.some(o => o.startsWith('ERR')) && /2 statements run, all succeeded/.test(outs[0]) && /DBMS\s*3/.test(outs[0]) && /Ethics\s*0/.test(outs[0]) && /CS\s*3\s*82\.3333/.test(outs[0]) && /3 statements run, all succeeded/.test(outs[1]) && /60000/.test(outs[1]) && /Empty result/.test(outs[1]) && /Anil/.test(outs[1]) && /8 statements run, 2 failed \(number 3, 6\)/.test(outs[2]) && /1\s*5000\s*2\s*1000/.test(outs[2]), 'SQL lab samples run joins, subqueries, constraints and a rolled-back transaction: ' + outs.map(o => o.slice(0, 60)).join(' || ')); }
  const dbIds4 = Object.values(BEA.cat.subjects).find(s => s.code === 'DB').chapters.map(c => c.id);
  ok(dbIds4.includes('DB.4') && !dbIds4.includes('cs-dbms-sql'), 'DB.4 is upgraded in place, not added twice');
  m = await go('#/learn/DB.6?t=0');
  ok(/A = 1500, B = 3000/.test(m.textContent) && /Atomicity/.test(m.textContent), 'DB.6 opens the transactions chapter with its worked answers');
  m = await go('#/learn/DB.6?t=4');
  ok(/T2 → T1 → T3/.test(m.textContent) && /T3 → T1 → T2/.test(m.textContent) && m.querySelector('a[href="#/labs/txn"]') && m.querySelector('svg') && !/&lt;|&gt;/.test(m.textContent), 'DB.6 conflict-serializability topic shows its precedence graph, worked answers and the transactions lab link');
  m = await go('#/learn/DB.6?t=11');
  ok(/Ignore T1, undo T2, redo T3/.test(m.textContent) && /A = 80, B = 100, C = 40/.test(m.textContent) && m.querySelector('a[href="#/labs/txn"]'), 'DB.6 recovery topic shows its checkpoint worked answers and links the transactions lab');
  m = await go('#/labs/txn');
  { const btns = [...m.querySelectorAll('[data-sample]')], outs = []; for (const b of btns) { b.click(); await sleep(30); const o = m.querySelector('.out'); outs.push(o.textContent.replace(/\s+/g, ' ')); }
    ok(btns.length === 3 && /Not conflict serializable: cycle T3 → T2 → T3/.test(outs[0]) && /Redo: T1/.test(outs[0]) && /Undo: T2/.test(outs[0]) && /All schedules: 6/.test(outs[0]) && /View serializable, equivalent to T1 → T2 → T3/.test(outs[1]) && /Blind writes by T2, T3/.test(outs[1]) && /Strict, not rigorous/.test(outs[1]) && /Discarded: T2/.test(outs[1]) && /All schedules: 35/.test(outs[1]) && /recoverable but not cascadeless/.test(outs[2]) && /Not 2PL/.test(outs[2]) && /Undo: T2, T4/.test(outs[2]) && /Ignored \(committed before the checkpoint\): T1/.test(outs[2]) && /All schedules: 1680/.test(outs[2]), 'Transactions lab samples run serializability, recoverability, timestamps, 2PL, recovery and counting', outs.map(o => o.slice(0, 160)).join(' || ')); }
  const dbIds6 = Object.values(BEA.cat.subjects).find(s => s.code === 'DB').chapters.map(c => c.id);
  ok(dbIds6.includes('DB.6') && !dbIds6.includes('cs-dbms-transactions'), 'DB.6 is upgraded in place, not added twice');
  m = await go('#/learn/CN.1?t=0');
  ok(/Simplex/.test(m.textContent) && /Syntax, \(b\) semantics, \(c\) timing/.test(m.textContent), 'CN.1 opens the data communication chapter with its worked answers');
  m = await go('#/learn/CN.1?t=4');
  ok(/6000 bps/.test(m.textContent) && /Use about 4 Mbps with 4 signal levels/.test(m.textContent) && m.querySelector('a[href="#/labs/datacomm"]') && !/&lt;|&gt;/.test(m.textContent), 'CN.1 Nyquist and Shannon topic shows its worked answers and the data communication lab link');
  m = await go('#/learn/CN.1?t=6');
  ok(/\+ 0 − \+ 0 0 0 −/.test(m.textContent) && m.querySelector('svg') && m.querySelector('a[href="#/labs/datacomm"]'), 'CN.1 line coding topic shows its diagram, AMI answer and the lab link');
  m = await go('#/learn/CN.1?t=11');
  ok(/Message switching 24 ms; packet switching 10 ms/.test(m.textContent) && /0\.511 s/.test(m.textContent) && m.querySelector('a[href="#/labs/datacomm"]'), 'CN.1 switching topic shows its delay worked answers and links the lab');
  m = await go('#/labs/datacomm');
  { const btns = [...m.querySelectorAll('[data-sample]')], outs = []; for (const b of btns) { b.click(); await sleep(30); const o = m.querySelector('.out'); outs.push(o.textContent.replace(/\s+/g, ' ')); }
    ok(btns.length === 3 && /Nyquist maximum bit rate\s*6000 bps/.test(outs[0]) && /\+ - \+ \+ - - - \+/.test(outs[0]) && /64000 bps/.test(outs[0]) && /100000 Hz/.test(outs[0]) && /Message\s*0\.024 s/.test(outs[0]) && /\+ 0 - \+ 0 0 0 -/.test(outs[1]) && /540000 Hz/.test(outs[1]) && /0\.017 s/.test(outs[1]) && /1544000 bps/.test(outs[2]) && /193 bits/.test(outs[2]), 'Data communication lab samples run rate limits, line codes, PCM, modulation, multiplexing and switching', outs.map(o => o.slice(0, 200)).join(' || ')); }
  const cn1Ids = Object.values(BEA.cat.subjects).find(s => s.code === 'CN').chapters.map(c => c.id);
  ok(cn1Ids.includes('CN.1') && !cn1Ids.includes('cs-cn-data-communication'), 'CN.1 is upgraded in place, not added twice');
  m = await go('#/learn/DS.1?t=6');
  ok(/a74/.test(m.textContent) && m.querySelector('sub') && !/&lt;|&gt;|<sub>/.test(m.textContent), 'chapter text shows subscripts and < signs, not raw markup (DS.1 special matrices)');
  console.log(`PASS ${pass} / ${pass + fail}`);
  process.exit(fail ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
