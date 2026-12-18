/* Content validator and quality scorer.
   Boots the real app in jsdom (same as audit.js), opens every chapter through BEA.getLesson, then:
     1. checks content rules (answers in range, explanations, worked examples with steps, no placeholders, ...)
     2. scores each chapter on the 100-point rubric in docs/CONTENT_QUALITY_STANDARD.md (automated proxy)
     3. checks content/index/official-syllabus.js against the live catalogue (every mapped id must exist)
   Writes docs/CONTENT_VALIDATION_REPORT.md and docs/curriculum-matrix.json.
   Run (dev machine only; the app needs no Node):
     NODE_PATH=<dir with jsdom> node scripts/dev/validate-content.js
   Needs the repo served over http (see scripts/dev/README.md). */
const fs = require('fs'), path = require('path');
const { open, until, ROOT } = require('./harness');

const strip = s => String(s == null ? '' : s).replace(/<[^>]+>/g, ' ');
function words(x) {
  let n = 0;
  (function walk(v) {
    if (v == null) return;
    if (typeof v === 'string') { n += (strip(v).match(/[\p{L}\p{N}]+/gu) || []).length; return; }
    if (Array.isArray(v)) return v.forEach(walk);
    if (typeof v === 'object') for (const k in v) { if (['svg', 'html', 'id', 't', 'kind', 'lab', 'preset', 'procs', 'algo'].includes(k)) continue; walk(v[k]); }
  })(x);
  return n;
}
const PLACEHOLDER = { test: s => /\bTODO\b|\bTBD\b/.test(s) || /lorem ipsum|coming soon|not written yet|content to be added/i.test(s) };
const BANDS = [[90, 'Exceptional'], [75, 'Good'], [60, 'Usable, needs work'], [40, 'Weak'], [0, 'Not acceptable']];
const band = s => BANDS.find(b => s >= b[0])[1];

(async () => {
  const { win, errors } = open('index.html');
  await until(() => win.BEA && win.BEA.cat && win.document.querySelector('#main .page, #main .ob, #main h1'), 20000);
  const BEA = win.BEA, cat = BEA.cat;
  await BEA.loadAll(['content/index/official-syllabus.js']);
  const OS = BEA.data['official-syllabus'];
  const chapters = Object.values(cat.chapters);
  const rows = [], issues = [];
  const issue = (sev, ch, msg) => issues.push({ sev, ch, msg });

  for (const c of chapters) {
    let L;
    try { L = await BEA.getLesson(c.id); } catch (e) { issue('error', c.id, 'Lesson failed to open: ' + e.message); continue; }
    const topics = L.topics || [];
    const blocks = topics.flatMap(t => t.blocks || []);
    const by = t => blocks.filter(b => b.t === t);
    const callouts = k => blocks.filter(b => b.t === 'callout' && b.kind === k).length;
    const examples = by('example');
    const probItems = by('practice').flatMap(b => b.items || []);
    const pr = L.practice || [];
    const numerical = !!c.numerical || examples.length > 0 && c.academy === 'cs';

    // ---- rule checks
    topics.forEach(t => { const w = words(t.blocks); if (w < 40) issue('warn', c.id, `Topic "${t.title}" has only ${w} words`); });
    if (L.intro && L.intro.prereq && !Array.isArray(L.intro.prereq)) issue('error', c.id, 'intro.prereq must be a list (the reader calls .map on it)');
    if (PLACEHOLDER.test(JSON.stringify(L))) issue('error', c.id, 'Placeholder wording found (TODO / coming soon / not written)');
    examples.forEach((e, i) => {
      if (!(e.steps && e.steps.length)) issue('error', c.id, `Worked example ${e.n || i + 1} has no steps`);
      if (!e.answer) issue('error', c.id, `Worked example ${e.n || i + 1} has no final answer`);
    });
    probItems.forEach((p, i) => { if (p.answer && !(p.steps && p.steps.length)) issue('error', c.id, `Practice problem ${i + 1} gives an answer without steps`); });
    const ids = new Set();
    pr.forEach((q, i) => {
      const tag = q.id || ('#' + (i + 1));
      if (q.id) { if (ids.has(q.id)) issue('error', c.id, `Duplicate question id ${q.id}`); ids.add(q.id); }
      if (q.type === 'mains') return;
      if (q.type === 'short') { if (!q.modelAnswer) issue('error', c.id, `Short question ${tag} has no model answer`); return; }
      if (q.type === 'tf') { if (typeof q.answer !== 'boolean') issue('error', c.id, `True/false question ${tag} has no true/false answer`); if (!q.explain) issue('warn', c.id, `Question ${tag} has no explanation`); return; }
      if (!Array.isArray(q.options) || q.options.length < 2) { issue('error', c.id, `Question ${tag} has fewer than 2 options`); return; }
      const ans = Array.isArray(q.answer) ? q.answer : [q.answer];
      if (!ans.length || ans.some(a => typeof a !== 'number' || a < 0 || a >= q.options.length)) issue('error', c.id, `Question ${tag} answer index out of range`);
      if (new Set(q.options.map(o => String(o).trim().toLowerCase())).size < q.options.length) issue('warn', c.id, `Question ${tag} has repeated options`);
      if (!q.explain && !(q.why && q.why.length) && !(q.steps && q.steps.length)) issue('warn', c.id, `Question ${tag} has no explanation`);
    });
    if (!(L.exam && L.exam.pyqIds && L.exam.pyqIds.length)) issue('info', c.id, 'No linked PYQs (PYQ tab will be empty)');

    // ---- rubric (automated proxy). Each part: [earned, possible]; non-applicable parts are dropped and the total rescaled.
    const goodTopics = topics.filter(t => words(t.blocks) >= 80).length;
    const wpt = topics.length ? words(topics.map(t => t.blocks)) / topics.length : 0;
    const diagrams = by('svg').length + by('tree').length + by('flow').length + by('bars').length + by('gantt').length;
    const diff = new Set(pr.map(q => q.difficulty).filter(Boolean));
    const explained = pr.filter(q => q.type === 'mains' || q.modelAnswer || q.explain || (q.why && q.why.length) || (q.steps && q.steps.length)).length;
    const nWorked = examples.filter(e => e.steps && e.steps.length).length + probItems.filter(p => p.steps && p.steps.length).length;
    const numTopics = Math.max(1, (c.topics || []).filter(t => /N/.test(t.types || '')).length || Math.ceil(topics.length / 2));
    const parts = {
      syllabus: [topics.length ? 20 * goodTopics / topics.length : 0, 20],
      theory: [20 * Math.min(1, wpt / 600), 20],
      beginner: [(L.intro && L.intro.prereq ? 2 : 0) + (topics.some(t => t.level === 1) ? 2 : 0) + (by('hinglish').length ? 3 : 0) + (callouts('analogy') ? 3 : 0), 10],
      numerical: numerical ? [15 * Math.min(1, nWorked / (numTopics * 2)), 15] : null,
      examples: [10 * Math.min(1, (examples.length + callouts('example') + by('table').length) / Math.max(1, topics.length)), 10],
      practice: [(pr.length >= 15 ? 4 : 4 * pr.length / 15) + (pr.length ? 3 * explained / pr.length : 0) + (diff.size >= 3 ? 3 : diff.size), 10],
      accuracy: [((L.sources || []).length ? 3 : 0) + (L.verifiedNote ? 2 : 0), 5],
      diagrams: [5 * Math.min(1, diagrams / Math.max(1, Math.min(3, Math.ceil(topics.length / 2)))), 5],
      revision: [(L.summary && L.summary.points && L.summary.points.length ? 2 : 0) + ((L.flashcards || []).length >= 10 ? 2 : (L.flashcards || []).length / 5) + ((L.formulaSheet || []).length || (L.summary && L.summary.terms && L.summary.terms.length) ? 1 : 0), 5]
    };
    let got = 0, max = 0; const sc = {};
    for (const k in parts) { if (!parts[k]) { sc[k] = 'n/a'; continue; } got += parts[k][0]; max += parts[k][1]; sc[k] = Math.round(parts[k][0] * 10) / 10; }
    const score = Math.round(100 * got / max);
    rows.push({ id: c.id, title: c.title, academy: c.academy, subject: c.subjectName, kind: c.kind, exams: c.exams, topics: topics.length, words: words(topics.map(t => t.blocks)),
      examples: examples.length, workedWithSteps: nWorked, practice: pr.length, flashcards: (L.flashcards || []).length, diagrams, hinglish: by('hinglish').length,
      pyqIds: (L.exam && L.exam.pyqIds || []).length, plus: !!c.plus, score, band: band(score), parts: sc, numerical });
  }

  // ---- official syllabus mapping
  const subjByCode = {}; cat.academies.forEach(a => a.subjects.forEach(s => { if (s.code) subjByCode[s.code] = s; subjByCode[s.id.replace(/^S-/, '')] = s; }));
  const topicIndex = {}; chapters.forEach(ch => (ch.topics || []).forEach(t => topicIndex[t.id] = ch.id));
  const resolve = id => {
    if (id === 'current-affairs') return { kind: 'ca', chapters: [] };
    if (cat.chapters[id]) return { kind: 'chapter', chapters: [id] };
    if (topicIndex[id]) return { kind: 'topic', chapters: [topicIndex[id]] };
    if (subjByCode[id]) return { kind: 'subject', chapters: subjByCode[id].chapters.map(x => x.id) };
    return null;
  };
  const scoreOf = {}; rows.forEach(r => scoreOf[r.id] = r);
  const matrix = { generated: new Date().toISOString(), researched: OS.researched, rubric: 'automated proxy, see docs/CONTENT_QUALITY_STANDARD.md', papers: [] };
  for (const p of OS.papers) {
    const P = { id: p.id, exam: p.exam, name: p.name, sourceStatus: p.status, source: p.source, units: [] };
    for (const u of p.units) {
      const chs = new Set();
      (u.maps || []).forEach(m => { const r = resolve(m); if (!r) issue('error', p.id, `Unit ${u.n} maps to unknown id "${m}"`); else r.chapters.forEach(x => chs.add(x)); });
      const list = [...chs].map(id => scoreOf[id]).filter(Boolean);
      const avg = list.length ? Math.round(list.reduce((s, r) => s + r.score, 0) / list.length) : null;
      P.units.push({ n: u.n, name: u.name, coverage: u.coverage, gaps: u.gaps, chapters: list.map(r => ({ id: r.id, kind: r.kind, score: r.score, band: r.band })), avgScore: avg });
    }
    matrix.papers.push(P);
  }
  matrix.chapters = rows;

  // ---- write outputs
  fs.writeFileSync(path.join(ROOT, 'docs', 'curriculum-matrix.json'), JSON.stringify(matrix, null, 1));
  const n = s => issues.filter(i => i.sev === s).length;
  const kinds = {}; rows.forEach(r => { const k = kinds[r.kind] = kinds[r.kind] || { n: 0, sum: 0, bands: {} }; k.n++; k.sum += r.score; k.bands[r.band] = (k.bands[r.band] || 0) + 1; });
  const md = [];
  md.push('# Content validation report', '',
    `Generated by \`scripts/dev/validate-content.js\` on ${new Date().toISOString().slice(0, 10)}. Do not edit by hand; run the script again.`, '',
    '**Scores are an automated proxy** computed from the lesson data (words per topic, worked examples with steps, practice with explanations, diagrams, revision material, sources). They show where content is thin. They do not judge correctness; a high proxy score still needs a human or AI review against the rubric in CONTENT_QUALITY_STANDARD.md.', '',
    '## Summary', '',
    `- Chapters checked: ${rows.length}; boot errors: ${errors.length}`,
    `- Rule errors: ${n('error')}; warnings: ${n('warn')}; notes: ${n('info')}`, '',
    '| Kind | Chapters | Average score | Bands |', '|---|---|---|---|',
    ...Object.entries(kinds).map(([k, v]) => `| ${k} | ${v.n} | ${Math.round(v.sum / v.n)} | ${Object.entries(v.bands).map(([b, c]) => b + ' ' + c).join(', ')} |`), '',
    '## Official syllabus coverage', '');
  for (const P of matrix.papers) {
    md.push(`### ${P.name}`, `Source status: **${P.sourceStatus}**. ${P.source}`, '', '| # | Unit | Coverage | Chapters | Avg score | Gaps |', '|---|---|---|---|---|---|');
    P.units.forEach(u => md.push(`| ${u.n} | ${u.name} | ${u.coverage} | ${u.chapters.length} | ${u.avgScore == null ? '—' : u.avgScore} | ${(u.gaps || []).join('; ') || '—'} |`));
    md.push('');
  }
  md.push('## Chapter scores (lowest first)', '', '| Chapter | Kind | Words | Worked | Practice | Score | Band |', '|---|---|---|---|---|---|---|');
  rows.slice().sort((a, b) => a.score - b.score).forEach(r => md.push(`| ${r.id} ${r.title.replace(/\|/g, '/')} | ${r.kind} | ${r.words} | ${r.workedWithSteps} | ${r.practice} | ${r.score} | ${r.band} |`));
  md.push('', '## Rule errors', '');
  const errs = issues.filter(i => i.sev === 'error');
  md.push(errs.length ? errs.map(i => `- ${i.ch}: ${i.msg}`).join('\n') : 'None.');
  md.push('', '## Warnings (first 150)', '');
  const w = issues.filter(i => i.sev === 'warn');
  md.push(w.length ? w.slice(0, 150).map(i => `- ${i.ch}: ${i.msg}`).join('\n') + (w.length > 150 ? `\n- … and ${w.length - 150} more (see docs/curriculum-matrix.json)` : '') : 'None.');
  md.push('', `Chapters with no linked PYQs: ${n('info')}.`, '');
  fs.writeFileSync(path.join(ROOT, 'docs', 'CONTENT_VALIDATION_REPORT.md'), md.join('\n'));
  matrix.issues = issues;
  fs.writeFileSync(path.join(ROOT, 'docs', 'curriculum-matrix.json'), JSON.stringify(matrix, null, 1));
  console.log('chapters', rows.length, 'errors', n('error'), 'warn', n('warn'), 'info', n('info'), 'bootErrors', errors.length);
  console.log(Object.entries(kinds).map(([k, v]) => k + ' avg ' + Math.round(v.sum / v.n) + ' ' + JSON.stringify(v.bands)).join('\n'));
  console.log(rows.filter(r => r.kind === 'full' || r.plus).map(r => r.id + ' ' + r.score + ' ' + JSON.stringify(r.parts)).join('\n'));
  console.log(errs.slice(0, 20).map(i => i.ch + ': ' + i.msg).join('\n'));
  process.exit(errs.length ? 2 : 0);
})().catch(e => { console.error(e); process.exit(1); });
