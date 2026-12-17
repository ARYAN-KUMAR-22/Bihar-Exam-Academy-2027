/* Phase-1 audit: boots the real app in jsdom, measures every chapter, checks PYQ data and sweeps routes.
   Writes scripts/dev/out/audit.json. Dev tool only; the app itself needs no Node. */
const fs = require('fs'), path = require('path');
const { open, until, sleep, ROOT } = require('./harness');

function words(x) {
  let n = 0;
  (function walk(v) {
    if (v == null) return;
    if (typeof v === 'string') { n += (v.replace(/<[^>]+>/g, ' ').match(/[\p{L}\p{N}]+/gu) || []).length; return; }
    if (Array.isArray(v)) return v.forEach(walk);
    if (typeof v === 'object') for (const k in v) { if (k === 'svg' || k === 'html' || k === 'id' || k === 't' || k === 'kind') continue; walk(v[k]); }
  })(x);
  return n;
}
(async () => {
  const { win, errors } = open('index.html');
  await until(() => win.BEA && win.BEA.cat && win.document.querySelector('#main .page, #main .ob, #main h1'), 20000);
  const BEA = win.BEA, cat = BEA.cat;
  const out = { when: new Date().toISOString(), bootErrors: errors.slice(), academies: {}, kinds: {}, chapters: [], routes: [], pyq: {} };
  const chs = Object.values(cat.chapters);
  for (const a of cat.academies) out.academies[a.id] = { subjects: a.subjects.length, chapters: a.subjects.reduce((s, x) => s + x.chapters.length, 0) };
  chs.forEach(c => out.kinds[c.kind] = (out.kinds[c.kind] || 0) + 1);
  // measure each chapter
  for (const c of chs) {
    let L;
    try { L = await BEA.getLesson(c.id); } catch (e) { out.chapters.push({ id: c.id, error: e.message }); continue; }
    const blocks = L.topics.flatMap(t => t.blocks || []);
    const bt = {}; blocks.forEach(b => bt[b.t] = (bt[b.t] || 0) + 1);
    const nEx = blocks.filter(b => b.t === 'example').length + blocks.filter(b => b.t === 'practice').reduce((s, b) => s + (b.items || []).length, 0);
    const pr = L.practice || [];
    const diff = {}; pr.forEach(q => diff[q.difficulty || '?'] = (diff[q.difficulty || '?'] || 0) + 1);
    const noExplain = pr.filter(q => !q.explain && !(q.why && q.why.length) && !(q.steps && q.steps.length) && q.type !== 'mains').length;
    out.chapters.push({
      id: c.id, title: c.title, academy: c.academy, subject: c.subjectName, kind: c.kind, exams: c.exams, numerical: !!c.numerical,
      topics: L.topics.length, words: words(L.topics.map(t => t.blocks)), wordsAll: words(L),
      blockTypes: bt, examples: nEx, practice: pr.length, practiceByDiff: diff, practiceNoExplain: noExplain,
      flashcards: (L.flashcards || []).length, pyqIds: (L.exam && L.exam.pyqIds || []).length,
      hasSummary: !!(L.summary && L.summary.points && L.summary.points.length), formulaSheet: (L.formulaSheet || []).length,
      sources: (L.sources || []).length, hinglish: bt.hinglish || 0, diagrams: (bt.svg || 0) + (bt.tree || 0) + (bt.flow || 0) + (bt.bars || 0),
      emptyTopics: L.topics.filter(t => !(t.blocks || []).some(b => b.t !== 'callout' || !/Not written/.test(b.title || ''))).length
    });
  }
  // PYQ data
  await BEA.loadAll(['data/pyqs/bpsc-prelims.js', 'data/pyqs/bpsc-mains.js', 'data/pyqs/bpsc-pyq-chapters.js', 'data/pyqs/stet-tre-tally.js']);
  const P = BEA.data['pyq-prelims'] || [], M = BEA.data['pyq-mains'] || [], map = (BEA.data['pyq-chapters'] || {}).map || {};
  const byExam = {}, status = {}, key = {}, subj = {};
  P.forEach(p => { byExam[p.exam] = (byExam[p.exam] || 0) + 1; status[p.status || 'none'] = (status[p.status || 'none'] || 0) + 1; key[p.keyType || 'none'] = (key[p.keyType || 'none'] || 0) + 1; subj[p.subject || '?'] = (subj[p.subject || '?'] || 0) + 1; });
  const norm = s => String(s).toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
  const seen = {}, dups = [];
  P.forEach(p => { const k = norm(p.q); if (seen[k]) dups.push([seen[k], p.id]); else seen[k] = p.id; });
  const unmapped = P.filter(p => !map[p.id]).length, badMap = Object.entries(map).filter(([k, v]) => !cat.chapters[v]).length;
  const answered = P.filter(p => typeof p.answer === 'number' && (!p.status || p.status === 'ok')).length;
  const optCount = {}; P.forEach(p => optCount[p.options.length] = (optCount[p.options.length] || 0) + 1);
  const ansOutOfRange = P.filter(p => typeof p.answer === 'number' && (p.answer < 0 || p.answer >= p.options.length)).map(p => p.id);
  out.pyq = { prelims: P.length, mains: M.length, byExam, status, keyType: key, answeredScorable: answered, subjects: subj, duplicates: dups.length, dupSample: dups.slice(0, 15), mapped: P.length - unmapped, unmapped, mapToUnknownChapter: badMap, optionCounts: optCount, ansOutOfRange,
    mainsByExam: M.reduce((o, m) => (o[m.exam] = (o[m.exam] || 0) + 1, o), {}), tally: BEA.data['stet-tre-tally'] ? Object.keys(BEA.data['stet-tre-tally']) : null };
  out.pyqSample = P.slice(0, 2);
  // routes
  const routes = ['#/', '#/planner', '#/revision', '#/library', '#/library?all=1', ...cat.academies.map(a => '#/library/' + a.id + '?all=1'), '#/labs', '#/practice', '#/pyq', '#/tests', '#/tests/new', '#/mains', '#/analytics', '#/syllabus', '#/current-affairs', '#/recruitment', '#/notes', '#/settings', '#/search?q=subnet', '#/nonexistent'];
  for (const r of routes) {
    win.location.hash = r; await sleep(30);
    await until(() => !win.document.querySelector('#main .loading'), 20000);
    await sleep(100);
    const t = win.document.getElementById('main').textContent;
    out.routes.push({ route: r, chars: t.length, h1: (win.document.querySelector('#main h1') || {}).textContent, undefined: /\bundefined\b/.test(t), NaN: /\bNaN\b/.test(t), errorBox: /Something went wrong|Could not load|Page not found/.test(t) });
  }
  out.errorsAfter = errors.slice();
  fs.mkdirSync(path.join(__dirname, 'out'), { recursive: true });
  fs.writeFileSync(path.join(__dirname, 'out', 'audit.json'), JSON.stringify(out, null, 1));
  console.log('kinds', out.kinds, 'academies', out.academies);
  console.log('pyq', JSON.stringify(out.pyq).slice(0, 1500));
  console.log('routes with problems', out.routes.filter(r => r.undefined || r.NaN || r.errorBox || r.chars < 100));
  console.log('errors', errors.slice(0, 20));
  process.exit(0);
})().catch(e => { console.error(e); process.exit(1); });
